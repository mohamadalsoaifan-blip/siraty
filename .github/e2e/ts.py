"""Turnstile check on the live payment step. Stops before the pay button, so no order is created."""
import json
from playwright.sync_api import sync_playwright
U = 'https://yallavo.com/'
out = {}
st = {"field":"acc","title":"Accountant","name":"Ahmad Test","email":"delivered@resend.dev","pnum":"501234567","pcode":"971","city":"Dubai","sk":"pay","deg":"Bachelor's Degree","uni":"Al-Furat University","gy":"2014","major":"Accounting","skills":["Oracle"],"langs":[{"l":"Arabic","lv":"Native"}],"noexp":True,"jobs":[],"tpl":"classic"}
with sync_playwright() as pw:
    for mode in ['headed', 'mobile']:
        b = pw.chromium.launch(headless=False, args=['--disable-blink-features=AutomationControlled'])
        kw = dict(viewport={'width': 390, 'height': 844}, locale='ar-AE')
        if mode == 'mobile': kw.update(user_agent='Mozilla/5.0 (Linux; Android 14; SM-A546E) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36', is_mobile=True, has_touch=True, device_scale_factor=2)
        c = b.new_context(**kw)
        c.add_init_script("if(!sessionStorage.x){sessionStorage.x=1;localStorage.setItem('cvpro3',%s);localStorage.setItem('cvui','ar')}" % json.dumps(json.dumps(st)))
        pg = c.new_page(); logs = []
        pg.on('console', lambda m: logs.append(m.type + ': ' + m.text[:220]))
        pg.on('pageerror', lambda e: logs.append('pageerror: ' + str(e)[:220]))
        pg.on('requestfailed', lambda r: logs.append('failed: ' + r.url[:120] + ' ' + str(r.failure)))
        pg.on('response', lambda r: logs.append(f'resp {r.status}: {r.url[:120]}') if 'challenges.cloudflare.com' in r.url and r.status >= 400 else None)
        pg.goto(U + '#build'); ok = False
        for i in range(40):
            ok = pg.evaluate("(()=>{const i=document.querySelector('#tsw input[name=cf-turnstile-response]');return !!(i&&i.value)})()")
            if ok is True: break
            pg.wait_for_timeout(1000)
        out[mode] = {'token': ok, 'iframes': pg.locator('#tsw iframe').count(), 'turnstile_loaded': pg.evaluate("!!window.turnstile"),
                     'tsw_html': pg.evaluate("(document.getElementById('tsw')||{}).outerHTML||''")[:300], 'logs': logs[:25]}
        pg.screenshot(path=f'shots/ts_{mode}.png'); b.close()
print(json.dumps(out, ensure_ascii=False, indent=1))
