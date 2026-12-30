"""Build a private bank from indexed topic books. OCR alone never grants approval."""
import base64, json, re, hashlib, difflib, collections
from ex27_scan import out, root, pdf

def read(name, default):
    path=out/(name+'.json')
    return json.loads(path.read_text(encoding='utf-8-sig')) if path.exists() else default

def write(name,value):
    (out/(name+'.json')).write_text(json.dumps(value,ensure_ascii=False,indent=2),encoding='utf8')

def lines(folder, start, end):
    for page in range(start,end):
        path=folder/f'{page}.tsv'
        if not path.exists(): continue
        words=[]
        for row in path.read_text(encoding='utf8').splitlines()[1:]:
            cols=row.split('\t')
            if cols[0]=='native':
                yield page,int(cols[1]),cols[2]
                continue
            if cols[0]=='1':height=int(cols[9])
            if cols[0]=='4':
                if words:yield page,y,' '.join(words)
                y=int(cols[7])
                words=[]
            if cols[0]=='5' and (int(cols[6])>19 or cols[-1].lower() in ("answer","question")) and 0.017*height<y<0.935*height:
                words.append(cols[-1])
        if words:yield page,y,' '.join(words)

def split(rows,answer=False):
    pattern=r'\bAnswer\s*(\d+)\s*[-–—.:=]*\s*([ABC])?' if answer else r'\bQuestion\s*(\d+)'
    current=None
    for page,y,text in rows:
        hit=re.search(pattern,text,re.I)
        if hit:
            if current:current['bottom']=y if page==current['last'] else None
            current=dict(page=page,last=page,y=y,body=[],key=(hit[2] or '').upper() if answer else '')
            yield int(hit[1]),current
            text=text[hit.end():].strip(' @®©.')
        if current and text:
            current['body'].append(text)
            current['last']=page

def options(text):
    return [s.strip() for s in re.split(r'(?m)^\s*[ABC][.)]\s*',text)]

def norm(s):return re.sub(r'\s+','',s.casefold())
def digest(s):return hashlib.sha256(s.encode()).hexdigest()
def audit(items):
    seen=collections.defaultdict(list)
    pairs=[]
    for q in items:
        if not q["stem"] or len(q["options"])!=3:continue
        text=[q['stem'],*q['options']]
        parts=list(map(norm,text))
        canonical=json.dumps([parts[0],*sorted(parts[1:])])
        q['group']=digest(canonical)
        shape=re.sub(r'[\d,.]+','#',parts[0])
        for prev in seen[shape[:12]]:
            other=[prev['stem'],*prev['options']]
            if text==other:kind='exact'
            elif parts==list(map(norm,other)):kind='format'
            elif prev['group']==q['group']:kind='reordered'
            elif shape==re.sub(r'[\d,.]+','#',norm(other[0])) and parts[0]!=norm(other[0]):kind='numerical'
            elif difflib.SequenceMatcher(None,parts[0],norm(other[0])).ratio()>.92:kind='similar'
            else:continue
            pairs.append([prev['id'],q['id'],kind])
        seen[shape[:12]].append(q)
    return pairs

def build():
    books=read('books',{})
    approvals=read('approved',{})
    previous={d['path']:d['sha'] for d in read('report',[])}
    report=read('inventory',[])
    allq=[]
    evidence={}
    seen=set()
    for doc in report:
        path=doc['path']
        sha=doc['sha']
        doc.update(change='new' if path not in previous else 'unchanged' if previous[path]==sha else 'updated',duplicate=sha in seen)
        seen.add(sha)
        if path not in books:
            doc['limitation']='Needs section index or reviewed structured import'
            continue
        meta=books[path]
        sections=meta['sections']
        doc.update({k:v for k,v in meta.items() if k!='sections'})
        doc.update(limitation='OCR, shared cases and mathematical notation require visual review',keys=0,questions=0,explanations=0,verified=0)
        for i,s in enumerate(sections):
            end=sections[i+1]['q'] if i+1<len(sections) else doc['pages']+1
            folder=out/sha
            questions=list(split(lines(folder,s['q']+1,s.get('questionEnd',s['a']))))
            answer_doc=next(r for r in report if r['path']==s.get('answerDocument',path))
            answers=list(split(lines(out/answer_doc['sha'],s['a']+1,s.get('answerEnd',end)),True))
            evidence[path+'#'+str(i)]=[questions,answers]
            for n in sorted(set(k for k,_ in questions+answers)):
                qs=[v for k,v in questions if k==n]
                keys=[v for k,v in answers if k==n]
                q=qs[0] if qs else {}
                a=keys[0] if keys else {}
                key=a.get('key','')
                parts=options('\n'.join(q.get('body',[])))
                ident=digest(json.dumps([path,s.get('exam'),s.get('session'),s['topic'],s['module'],n]))[:24]
                item=dict(id=ident,document=path,provider=meta['provider'],year=meta['year'],number=n,stem=parts[0],options=parts[1:],key='ABC'.index(key) if key else None,page=q.get('page'),answerPage=a.get('page'),explanation='\n'.join(a.get('body',[])),provenance='Source scan',status='Pending verification',reason='Visual comparison required',**{k:v for k,v in s.items() if k not in ('q','a')})
                doc['questions']+=1
                doc['keys']+=bool(key)
                doc['explanations']+=bool(item['explanation'])
                if len(qs)!=1 or len(keys)!=1 or not key or len(parts)!=4 or not all(parts):
                    item.update(status='Incomplete',reason=f'{len(qs)} question blocks, {len(keys)} answer blocks, key {key or "missing"}, {len(parts)-1} choices')
                if re.search(r'feedback:\s*incorrect',item['explanation'][:140],re.I):
                    item.update(status='Source discrepancy',discrepancy=True,reason='Explanation rejects keyed choice')
                approval=approvals.get(ident)
                if approval and approval['sha']==sha and approval.get('answerSha',sha)==answer_doc['sha']:
                    item.update(approval['fields'])
                    assert len(item['options'])==3 and item['key'] in range(3) and item['page'] and item['answerPage'] and item['stem'] and all(item['options'])
                    item.update(status='Verified',confidence=1,discrepancy=False)
                    item.pop('reason')
                    doc['verified']+=1
                allq.append(item)
    write('evidence',evidence)
    write('duplicates',audit(allq))
    write('report',report)
    write('candidates',allq)
    verified=[q for q in allq if q['status']=='Verified']
    for q in verified:
        proof=approvals[q['id']]
        with pdf.open(root/q['document']) as d:
            for field in ['exhibit','solution']:
                if field in proof:
                    page,y,bottom=proof[field]
                    source=d if field=='exhibit' or 'answerDocument' not in q else pdf.open(root/q['answerDocument'])
                    pix=source[page-1].get_pixmap(matrix=pdf.Matrix(2,2),clip=pdf.Rect(0,y,650,bottom))
                    q[field]='data:image/jpeg;base64,'+base64.b64encode(pix.tobytes('jpg')).decode()
    write('bank',dict(version=1,questions=verified))
    print(len(allq),len(verified),collections.Counter(q['status'] for q in allq))
if __name__=='__main__':build()
