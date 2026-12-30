"""Build private paired review sheets from the legacy OCR coordinates."""
import sys, json, hashlib, statistics, functools, os, subprocess, concurrent.futures
from pathlib import Path
from ex27_scan import root,out,pdf
sys.path.insert(0,str(out/'lib'))
from PIL import Image,ImageOps,ImageDraw,ImageFilter
cache=out/'paired'
cache.mkdir(exist_ok=True)
def read(name):
    return json.loads((out/(name+'.json')).read_bytes())
def put(name,obj):
    file=out/(name+'.json')
    tmp=file.with_suffix('.partial')
    tmp.write_text(json.dumps(obj,ensure_ascii=False),encoding='utf8')
    tmp.replace(file)
def image(page,clip,dpi):
    pix=page.get_pixmap(dpi=dpi,colorspace=pdf.csGRAY,clip=pdf.Rect(*clip))
    return Image.frombytes('L',(pix.width,pix.height),pix.samples)
def retry(task):
    path,im,psm=task
    import io
    buf=io.BytesIO()
    im.save(buf,'PNG')
    r=subprocess.run([os.environ.get('TESSERACT',r'C:\Program Files\Tesseract-OCR\tesseract.exe'),'stdin','stdout','-l','eng','--psm',str(psm)],input=buf.getvalue(),stdout=subprocess.PIPE,check=True)
    path.write_bytes(r.stdout)
def bounds(im):
    w,h=im.size
    avg=im.crop((50,0,w-50,h)).resize((1,h),Image.Resampling.BOX)
    lines=[y for y,v in enumerate(avg.get_flattened_data()) if v<115]
    top=0
    bottom=h
    # Keep margins on continuation pages. A line in a table can resemble a rule.
    if lines and lines[0]<h*.12:top=max(0,lines[0]-8)
    if lines and lines[-1]>h*.88:bottom=min(h,lines[-1]+8)
    return top,bottom
def ranges(start,stop,pageinfo):
    for n in range(start[0],stop[0]+1):
        if n==stop[0] and stop[1]==0:break
        im,(t,b),words=pageinfo(n)
        y=max(0,start[1]-5) if n==start[0] and start[1] else t
        z=stop[1]-5 if n==stop[0] else b
        if z-y<6:continue
        region=im.crop((20,int(y*2),im.width-18,int(z*2)))
        box=region.point(lambda c:255 if c<140 else 0).getbbox()
        if not box or box[3]-box[1]<10:continue
        if n!=start[0] and n!=stop[0] and not any(y<wy<z and len(word)>2 and conf>30 for wy,word,conf in words):continue
        yield [n,round(max(y,y+box[1]/2-3),1),round(min(z,y+box[3]/2+3),1)]
def prepare():
    rows=read('backup-v1.12.0/candidates')
    ev=read('evidence')
    books=read('books')
    fixes=read('layout')
    records=[]
    with concurrent.futures.ThreadPoolExecutor(5) as pool:
        jobs=[]
        for j,r in enumerate(read('report')):
            book=r['path']
            assert hashlib.sha256((root/book).read_bytes()).hexdigest()==r['sha']
            doc=pdf.open(root/book)
            @functools.lru_cache(maxsize=10)
            def pageinfo(n):
                im=image(doc[n-1],doc[n-1].rect,144)
                t,b=bounds(im)
                words=[]
                for l in (out/r['sha']/f'{n}.tsv').read_text(encoding='utf8').splitlines():
                    c=l.split('\t')
                    if c[0]=='5':words.append((int(c[7])/2.5,c[-1],float(c[10])))
                return im,(t/2,b/2),words
            sections=books[book]['sections']
            for m,s in enumerate(sections):
                positions=[i for i,x in enumerate(rows) if x['document']==book and x['topic']==s['topic'] and x['module']==s['module']]
                q,a=ev[f'{book}#{m}']
                qs={n:(b['page'],b['y']/2.5) for n,b in q}
                ans={n:(b['page'],b['y']/2.5,b['key']) for n,b in reversed(a)}
                end=sections[m+1]['q'] if m+1<len(sections) else len(doc)+1
                for i in positions:
                    x=rows[i]
                    if str(i) in fixes:ans[x['number']]=fixes[str(i)]
                    if x['number'] not in qs:qs[x['number']]=(x['page'],read('approved')[x['id']]['exhibit'][1]+5)
                for i in positions:
                    x=rows[i]
                    n=x['number']
                    question=list(ranges(qs[n],qs.get(n+1,(s['a'],0)),pageinfo))
                    answer=list(ranges(ans[n],ans.get(n+1,(max(end,ans[n][0]+1),0)),pageinfo))
                    if n==len(positions):
                        answer=[v for v in answer if v[0]==ans[n][0] or len([w for _,w,c in pageinfo(v[0])[2] if c>40 and len(w)>1])>6]
                    if not n-1 and (qs[n][0]>s['q']+2 or qs[n][1]>140):
                        pre=list(ranges((s['q']+2,0),qs[n],pageinfo))
                        if pre:print('context',i,pre,flush=True)
                    entry=dict(index=i,id=x['id'],book=j,module=m,question=question,answer=answer,key=ans[n][2],before=x['status'])
                    conf=[v for page,y,z in question+answer for wy,w,v in pageinfo(page)[2] if y<=wy<=z and len(w)>1]
                    entry['ocr']=round(statistics.mean(conf),2) if conf else None
                    records.append(entry)
                    if x['status']=='Verified':continue
                    for side,parts in [('q',question),('a',answer)]:
                        for k,(page,y,z) in enumerate(parts):
                            dest=cache/f'{i}-{side}{k}.webp'
                            if not dest.exists():
                                im=pageinfo(page)[0]
                                im.crop((10,int(y*2),im.width-10,int(z*2))).save(dest,quality=87,method=2)
                            if x['status']=='Pending verification':continue
                            for dpi,psm in [(300,6),(400,11)]:
                                path=out/'recovery'/f'{i}-{side}{k}-{dpi}.txt'
                                path.parent.mkdir(exist_ok=True)
                                if path.exists():continue
                                area=image(doc[page-1],(13,y,doc[page-1].rect.width-7,z),dpi)
                                area=ImageOps.autocontrast(area,cutoff=(0,2))
                                if dpi>300:area=area.filter(ImageFilter.SHARPEN)
                                jobs.append(pool.submit(retry,(path,area,psm)))
                                if len(jobs)>18:jobs.pop(0).result()
            put(f'paired/book{j}',[e for e in records if e['book']==j])
            doc.close()
        for job in jobs:job.result()
    assert [r['id'] for r in records]==[x['id'] for x in rows]
    put('paired/regions',records)
if __name__=='__main__':prepare()
