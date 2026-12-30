import pymupdf as pdf, pathlib, os, subprocess, hashlib, json, concurrent.futures
P=pathlib.Path
root=P('../CFA/2027')
out=P('.local-research/ex27')
out.mkdir(parents=True,exist_ok=True)
os.environ['OMP_THREAD_LIMIT']='1'
def scan(task):
    path,data=task
    r=subprocess.run([os.environ.get('TESSERACT',r'C:\Program Files\Tesseract-OCR\tesseract.exe'),'stdin','stdout','--psm','6','tsv'],input=data,stdout=subprocess.PIPE,check=True)
    path.write_bytes(r.stdout)
def inventory():
    if not root.is_dir():raise FileNotFoundError(root)
    records=[]
    for f in sorted(root.rglob('*')):
        if not f.is_file():continue
        sha=hashlib.sha256(f.read_bytes()).hexdigest()
        rec=dict(path=f.relative_to(root).as_posix(),size=f.stat().st_size,sha=sha,type=f.suffix,rights='unknown',category='unsupported')
        records.append(rec)
        try:d=pdf.open(f)
        except Exception:continue
        rec.update(pages=len(d),text=sum(bool(p.get_text().strip()) for p in d),images=sum(len(p.get_images()) for p in d))
        folder=out/sha
        folder.mkdir(exist_ok=True)
        for i,p in enumerate(d,1):
            path=folder/f'{i}.tsv'
            if path.exists():continue
            if p.get_text().strip():
                lines=['native text']
                for block in p.get_text('dict',sort=True)['blocks']:
                    for line in block.get('lines',[]):
                        lines.append('native\t'+str(int(line['bbox'][1]*2.5))+'\t'+''.join(span['text'] for span in line['spans']))
                path.write_text('\n'.join(lines),encoding='utf8')
            else:
                yield path,p.get_pixmap(matrix=pdf.Matrix(2.5,2.5),colorspace=pdf.csGRAY).tobytes('pnm')
    (out/'inventory.json').write_text(json.dumps(records,indent=2))
if __name__=='__main__':
    with concurrent.futures.ThreadPoolExecutor(8) as pool:
        jobs=[]
        for task in inventory():
            jobs.append(pool.submit(scan,task))
            if len(jobs)>18:jobs.pop(0).result()
        for job in jobs:job.result()
