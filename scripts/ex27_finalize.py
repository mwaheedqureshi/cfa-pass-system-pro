"""Reconcile private visual reviews in inventory order. Never auto-approve OCR."""
import base64
import collections
import hashlib
import io
import json
import re
from ex27_import import audit
from ex27_scan import out


def read(name):
    return json.loads((out / (name + '.json')).read_bytes())


def put(name, data):
    dest = out / (name + '.json')
    temp = dest.with_suffix('.partial')
    temp.write_text(json.dumps(data, ensure_ascii=False), encoding='utf8')
    temp.replace(dest)


def reconcile(rows, regions, prior, batches):
    ids = [q['id'] for q in rows]
    if len(set(ids)) != len(ids) or ids != [r['id'] for r in regions]:
        raise ValueError('Inventory mismatch')
    if set(prior) != {q['id'] for q in rows if q['status'] == 'Verified'}:
        raise ValueError('Baseline mismatch')
    pending = [i for i, q in enumerate(rows) if q['id'] not in prior]
    reviews = {}
    for start in range(0, len(pending), 12):
        keys, notes = batches[str(start // 12)]
        for i, key in zip(pending[start:start+12], keys, strict=True):
            if key not in 'ABC?':
                raise ValueError('Invalid review')
            reviews[i] = (key, notes)
    return reviews


def scans(i, side, parts, rotate):
    result = []
    for k in range(len(parts)):
        name = f'{i}-{side}{k}'
        data = (out / 'paired' / (name + '.webp')).read_bytes()
        if name in rotate:
            from PIL import Image
            buf = io.BytesIO()
            Image.open(io.BytesIO(data)).rotate(180).save(buf, 'WEBP', lossless=True)
            data = buf.getvalue()
        if data[8:12] != b'WEBP':
            raise ValueError(name)
        result.append('data:image/webp;base64,' + base64.b64encode(data).decode())
    return result


def build():
    rows = read('backup-v1.12.0/candidates')
    prior = {q['id']: q for q in read('backup-v1.12.0/bank')['questions']}
    regions = read('paired/regions')
    decisions = read('decisions')
    refs = read('paired/references')
    reviews = reconcile(rows, regions, prior, read('reviews'))
    pairs = audit(rows)
    bank = list(prior.values())
    ledger, issues, rejected = [], [], []
    counts = collections.defaultdict(collections.Counter)
    images, scenarios, shapes = {}, {}, {}
    matches = []
    for i, (q, r) in enumerate(zip(rows, regions, strict=True)):
        uid = q['id']
        old = uid in prior
        key, notes = reviews.get(i, ('ABC'[prior[uid]['key']] if old else '', 'Baseline approval'))
        reason = decisions['reasons'].get(str(i))
        correction = decisions['notes'].get(str(i))
        if (key == '?') != bool(reason) or (key != r['key'] and not (reason or correction)):
            raise ValueError(f'Unresolved key at {i}')
        pages, answers = ([part[0] for part in r[field]] for field in ('question', 'answer'))
        if not pages or not answers or pages[0] != q['page']:
            raise ValueError(f'Check pages at {i}')
        missing = ['stem'] if reason and not q['stem'].strip() else []
        if not r['key']:
            missing.extend(['publisher key', 'publisher explanation'])
        mode = 'hybrid' if old else 'image'
        state = ('Quarantined — ' + ('incomplete question' if missing else 'unresolved discrepancy')
                 if reason else 'Verified — ' + mode)
        row = dict(**r, topic=q['topic'], originalNumber=q['number'], document=q['document'],
                   questionPage=pages[0], answerPage=answers[0], exhibitPages=pages,
                   explanationPages=answers if r['key'] else [], missingFields=missing,
                   extraction='incomplete' if 'stem' in missing else mode,
                   verification='quarantined' if reason else 'verified', disposition=state,
                   attempts=['legacy OCR', 'baseline visual review' if old else 'paired visual review']
                   + (['300 DPI PSM6', '400 DPI PSM11'] if r['before'] in ('Incomplete','Source discrepancy') else []),
                   batchNotes=notes, curriculumLookup=refs.get(uid), reason=reason,
                   publisherKey=r['key'] or None, independentKey=None if reason else key,
                   correction=correction, discrepancy='unresolved' if reason and not missing else
                   'corrected' if correction and r['key'] else 'absent' if not r['key'] else 'none')
        ledger.append(row)
        if row['discrepancy'] != 'none':
            issues.append(row)
        for label in (q['topic'], q['document']):
            c = counts[label]
            c['positions'] += 1
            c['previous'] += int(old)
            c['recovered'] += int(not old and not reason)
            c['verified'] += int(not reason)
            c['quarantined'] += int(bool(reason))
        for table, token, kind in [
            (scenarios, tuple(re.findall(r'\d+(?:\.\d+)?', q['stem'])), 'numbers'),
            (shapes, re.sub(r'\d+', '#', q['stem'].lower().strip()), 'shape')
        ]:
            if len(token) >= (4 if kind == 'numbers' else 24) and table.setdefault(token, uid) != uid:
                matches.append([table[token], uid, kind])
        if reason:
            rejected.append(row)
            continue
        if old:
            item = prior[uid]
        else:
            exhibits = scans(i, 'q', pages, decisions['rotate'])
            solutions = scans(i, 'a', answers, decisions['rotate'])
            item = {field:q[field] for field in ('id','provider','document','year','number','topic','module')}
            item.update(stem=f"{q['topic']} · {q['module']} · #{q['number']}", options=list('ABC'),
                        status='Verified', key='ABC'.index(key), mode=mode, page=pages[0],
                        pages=pages, answerPages=answers, answerPage=answers[0],
                        publisherKey='ABC'.index(r['key']) if r['key'] else None,
                        confidence=round(r['ocr']/100, 4), exhibits=exhibits, solutions=solutions,
                        provenance='Publisher scan' if r['key'] else 'Application-authored solution')
            if correction:
                item['correction'] = correction
            bank.append(item)
        digest = hashlib.sha256(''.join(item.get('exhibits') or [item['exhibit']]).encode()).hexdigest()
        if digest in images:
            matches.append([images[digest], uid, 'image'])
        images[digest] = uid
        if not old:
            item['group'] = q.get('group') or digest
        row['group'] = item['group']
    if len(bank)+len(rejected) != len(rows) or len({q['group'] for q in bank}) != len(bank) or len(images)!=len(bank):
        raise ValueError('Reconcile groups before publication')
    summary = dict(positions=len(rows), previous=len(prior), verified=len(bank), quarantined=len(rejected),
                   remaining=0, books=read('report'), counts=counts,
                   images=sum(sum(len(q.get(f, [])) for f in ('exhibits','solutions')) +
                              sum(bool(q.get(f)) for f in ('exhibit','solution')) for q in bank))
    put('duplicate-audit', dict(pairs=pairs, findings=decisions['similar'], candidates=matches))
    put('topic-distribution', {k:v for k,v in counts.items() if not k.endswith('.pdf')})
    put('source-discrepancies', issues)
    put('question-position-ledger', ledger)
    put('unresolved-questions', rejected)
    put('verification-summary', summary)
    put('recovery-audit-v1.12.1', dict(summary=summary, ledger=ledger))
    put('bank', dict(version=1, questions=bank))
    print(len(bank), summary['images'], (out/'bank.json').stat().st_size, len(matches), len(pairs))


if __name__ == '__main__':
    build()
