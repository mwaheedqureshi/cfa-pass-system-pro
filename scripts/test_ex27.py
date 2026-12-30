import unittest
import tempfile
from pathlib import Path
from unittest.mock import patch
import ex27_import as bank
import ex27_scan as scan

class Pipeline(unittest.TestCase):
    def test_inventory(self):
        with tempfile.TemporaryDirectory() as tmp:
            root=Path(tmp)/'sources'
            root.mkdir()
            (root/'unreadable.xyz').write_bytes(b'original fixture')
            with patch.object(scan,'root',root),patch.object(scan,'out',Path(tmp)),patch.object(bank,'out',Path(tmp)):
                list(scan.inventory())
                doc=bank.read('inventory',[])[0]
                self.assertEqual(doc['sha'],bank.digest('original fixture'))
                self.assertEqual(doc['category'],'unsupported')

    def test_multiline(self):
        rows=[(1,100,'Question 2'),(1,140,'Choose a color'),(2,110,'A. pale'),(2,120,'blue'),(2,140,'B. red'),(2,160,'C. gold')]
        q=dict(bank.split(rows))[2]
        self.assertEqual(q['last'],2)
        self.assertEqual(bank.options('\n'.join(q['body']))[1],'pale\nblue')
        self.assertEqual(dict(bank.split([(9,100,'Answer 2-B')],True))[2]['key'],'B')

    def test_duplicates(self):
        rows=[dict(id=str(n),stem=stem,options=opts) for n,(stem,opts) in enumerate([
            ('Choose number 10',list('abc')),('Choose number 10',list('abc')),
            ('Choose number 10',list('bac')),('Choose number 20',list('abc'))])]
        self.assertEqual(set(pair[2] for pair in bank.audit(rows)),{'exact','reordered','numerical'})

if __name__=='__main__':unittest.main()
