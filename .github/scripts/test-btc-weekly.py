import datetime as dt
import importlib.util
import unittest
from pathlib import Path
from unittest.mock import patch

spec = importlib.util.spec_from_file_location("prices", Path(__file__).with_name("update-btc-weekly.py"))
m = importlib.util.module_from_spec(spec)
spec.loader.exec_module(m)

def stamp(date):
    return (date - dt.date(1970, 1, 1)).days * 86400

class Outage(unittest.TestCase):
    today = dt.date(2026, 12, 20)
    def setUp(self):
        self.saved = dict(firstWeek="2010-08-22", weekly=[100.0]*852, updated="2026-12-18",
                          latest=dict(date="2026-12-18",price=100), provisionalFrom="2026-12-10")
        self.cb = [[stamp(self.today - i*m.DAY),0,0,100] for i in (1,0)]
        self.kr = [[row[0],101] for row in self.cb]
    def outage(self):
        with patch('builtins.print'), patch.object(m,'fetch',side_effect=[OSError("502"),self.cb,{"result":{"XXBTZUSD":self.kr}}]):
            return m.rebuild(self.today,self.saved)
    def test_sunday(self):
        out=self.outage()
        self.assertEqual(out['weekly'],self.saved['weekly']+[100.5])
        self.assertEqual(out['updated'],'2026-12-20')
        self.assertEqual(out['provisionalFrom'],'2026-12-10')
    def test_conflict(self):
        self.kr[0][1]=110
        self.assertRaises(SystemExit,self.outage)
    def test_gap(self):
        self.cb.pop(0)
        self.assertRaises(SystemExit,self.outage)
    def test_bad_baseline(self):
        self.saved['weekly'].pop()
        self.assertRaises(SystemExit,self.outage)
    def test_recovery(self):
        rows=[dict(x=stamp(m.FIRST+i*m.DAY),y=99) for i in range((self.today-m.FIRST).days+1)]
        with patch.object(m,'fetch',return_value={'values':rows}):
            out=m.rebuild(self.today,self.saved)
            self.assertNotIn('provisionalFrom',out)
            self.assertEqual(out['weekly'][-1],99)
            del rows[1]
            self.assertRaises(SystemExit,m.rebuild,self.today,self.saved)

if __name__=='__main__':
    unittest.main()
