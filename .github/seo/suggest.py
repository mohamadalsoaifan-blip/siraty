# Collects Google and Bing autocomplete suggestions for CV-related seed phrases.
# Output: TSV lines "SUG<TAB>engine<TAB>hl<TAB>gl<TAB>seed<TAB>suggestion" printed to the log.
import json, time, urllib.parse, urllib.request
SEEDS = {
 ('ar','ae'): ['سيرة ذاتية','سيرة ذاتية بالانجليزي','نموذج سيرة ذاتية','cv بالانجليزي','عمل سيرة ذاتية','سيرة ذاتية للعمل في','سيرة ذاتية محاسب','سيرة ذاتية لخريج','سيرة ذاتية ats','كيف اكتب سيرة ذاتية','سي في','انشاء سيرة ذاتية','سيرة ذاتية جاهزة','سيرة ذاتية دبي','سيرة ذاتية السعودية'],
 ('ar','sa'): ['سيرة ذاتية','نموذج سيرة ذاتية','سيرة ذاتية بالانجليزي','انشاء سيرة ذاتية','سيرة ذاتية احترافية','cv'],
 ('en','ae'): ['cv maker','cv builder','resume builder','cv format','cv for','resume for','ats cv','ats resume','cv template','dubai cv','uae cv','cv writing'],
 ('en','sa'): ['cv maker','resume builder saudi','cv format saudi','cv for job in'],
 ('en','qa'): ['cv format qatar','cv maker qatar'],
 ('en','kw'): ['cv format kuwait'],
 ('en','om'): ['cv format oman'],
 ('en','bh'): ['cv format bahrain'],
 ('en','in'): ['cv for gulf','cv for dubai job','resume for dubai','gulf job cv'],
 ('en','pk'): ['cv for dubai','cv for saudi','cv format for gulf'],
 ('ur','pk'): ['سی وی','سی وی بنانا'],
 ('hi','in'): ['सीवी','रिज्यूम','बायोडाटा'],
 ('en','ph'): ['resume for dubai','cv for uae'],
}
import os
if os.environ.get('ROUND') == '2':
    occ = ['driver','security guard','nurse','electrician','waiter','cleaner','store keeper','teacher','accountant','civil engineer','mechanical engineer','sales','receptionist','cashier','chef','housekeeping','warehouse','logistics','it support','graphic designer','hr','customer service','pharmacist','admin assistant','barista','technician','plumber','safety officer','fresh graduate','cabin crew']
    occ_ar = ['محاسب','سائق','ممرض','مهندس','معلم','مبيعات','استقبال','خدمة عملاء','حارس امن','فندق','مطعم','كاشير','سكرتير','مستودع','طباخ','صيدلي','مصمم','مبرمج','خريج','طالب']
    SEEDS = {('en','ae'): [o + ' cv' for o in occ] + [o + ' resume' for o in occ[:15]],
             ('en','in'): [o + ' cv for gulf' for o in occ[:15]] + [o + ' cv for dubai' for o in occ[:15]],
             ('en','ph'): [o + ' resume' for o in occ[:12]],
             ('ar','ae'): ['سيرة ذاتية ' + o for o in occ_ar],
             ('ar','sa'): ['سيرة ذاتية ' + o for o in occ_ar[:12]]}
def get(url):
    r = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    return urllib.request.urlopen(r, timeout=15).read().decode('utf-8', 'replace')
seen = set()
for (hl, gl), seeds in SEEDS.items():
    for s in seeds:
        for suffix in ['', ' ']:
            q = s + suffix
            for eng, url in [('google', f'https://suggestqueries.google.com/complete/search?client=firefox&hl={hl}&gl={gl}&q=' + urllib.parse.quote(q)),
                             ] + ([] if os.environ.get('ROUND') == '2' else [('bing', f'https://api.bing.com/osjson.aspx?market={hl}-{gl.upper()}&query=' + urllib.parse.quote(q))]):
                try:
                    data = json.loads(get(url))
                    for sug in data[1]:
                        k = (eng, hl, gl, sug)
                        if k in seen: continue
                        seen.add(k); print('SUG', eng, hl, gl, s, sug, sep='\t')
                except Exception as e:
                    print('ERR', eng, hl, gl, q, repr(e)[:80], sep='\t')
                time.sleep(0.6)
print('TOTAL', len(seen))
