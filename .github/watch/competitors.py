# Weekly competitor watch: public pages only, a few requests per site.
import re, json, urllib.request, datetime
UA = {'User-Agent': 'Mozilla/5.0 (compatible; YallavoWatch/1.0; weekly public-page check)'}
SITES = {
 'zety': ('https://zety.com', 'https://zety.com/pricing'),
 'resume.io': ('https://resume.io', 'https://resume.io/pricing'),
 'novoresume': ('https://novoresume.com', 'https://novoresume.com/pricing'),
 'enhancv': ('https://enhancv.com', 'https://enhancv.com/pricing/'),
 'kickresume': ('https://www.kickresume.com', 'https://www.kickresume.com/en/pricing/'),
 'visualcv': ('https://www.visualcv.com', 'https://www.visualcv.com/pricing/'),
 'resumegenius': ('https://resumegenius.com', 'https://resumegenius.com/pricing'),
 'bayt': ('https://www.bayt.com', None),
}
def get(u, n=3_000_000):
    try:
        with urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=25) as r:
            return r.status, r.read(n).decode('utf-8', 'ignore')
    except Exception as e:
        return getattr(e, 'code', 0) or 0, ''
out = {'date': datetime.date.today().isoformat(), 'sites': {}}
for name, (base, pricing) in SITES.items():
    st, robots = get(base + '/robots.txt', 200_000)
    maps = re.findall(r'(?im)^sitemap:\s*(\S+)', robots)[:3]
    urls = set()
    for m in maps:
        s, x = get(m)
        locs = re.findall(r'<loc>\s*([^<\s]+)', x)
        subs = [l for l in locs if l.endswith('.xml') or 'sitemap' in l.lower()][:15]
        if subs:
            for sm in subs:
                s2, x2 = get(sm); urls.update(re.findall(r'<loc>\s*([^<\s]+)', x2))
        else:
            urls.update(locs)
    rec = {'robots': st, 'sitemaps': maps, 'urls': len(urls),
           'cv_resume_urls': sorted(u for u in urls if re.search(r'(cv|resume)', u, re.I) and re.search(r'(?<![a-z])(uae|dubai|abu-dhabi|saudi|riyadh|jeddah|qatar|doha|gulf|gcc|kuwait|oman|bahrain|middle-east)(?![a-z])', u.lower()))[:60]}
    if pricing:
        ps, ph = get(pricing, 1_500_000)
        rec['pricing_status'] = ps
        rec['prices'] = sorted(set(re.findall(r'(?:US)?\$\s?\d{1,3}(?:\.\d{2})?', re.sub(r'<[^>]+>', ' ', ph))))[:20]
    out['sites'][name] = rec
    print(f"{name}: robots={st} sitemaps={len(maps)} urls={len(urls)} gulf_cv_urls={len(rec['cv_resume_urls'])} prices={rec.get('prices')}")
json.dump(out, open('competitors.json', 'w'), indent=1)
print('JSON ' + json.dumps(out))
