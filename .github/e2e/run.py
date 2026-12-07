"""End-to-end check of the live site in Creem test mode. Run by the e2e workflow (manual only).
Uses made-up data and Resend's test inbox; nothing real is charged."""
import json, re, subprocess, sys, time
from playwright.sync_api import sync_playwright
U = 'https://yallavo.com/'; API = 'https://xbeewdfqzcluinegrlqh.supabase.co/functions/v1/api'
out = {}
def shot(pg, n): pg.screenshot(path=f'shots/{n}.png', full_page=False)
with sync_playwright() as pw:
    b = pw.chromium.launch(headless=False, args=['--disable-blink-features=AutomationControlled'])
    c = b.new_context(viewport={'width': 390, 'height': 844}, accept_downloads=True, locale='ar-AE')
    pg = c.new_page(); pg.set_default_timeout(15000)
    csp = []; pg.on('console', lambda m: csp.append(m.text) if ('Content Security Policy' in m.text or 'Refused' in m.text) else None)
    errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    # 1) server must refuse checkout without a bot-check token
    r = pg.request.post(API + '/checkout', data=json.dumps({'model': {'name': 'X', 'title': 'Y'}}), headers={'content-type': 'application/json', 'origin': 'https://yallavo.com'})
    out['checkout_without_token'] = [r.status, r.text()[:60]]
    # 2) build a CV through the real UI
    pg.goto(U); pg.evaluate("localStorage.clear();localStorage.setItem('cvui','ar')"); pg.reload(); pg.wait_for_timeout(800)
    pg.click('#landing a[href="#build"]:visible >> nth=0'); pg.wait_for_timeout(500)
    pg.select_option('#i_field', 'acc'); pg.wait_for_timeout(1500)
    out['arabic_title_option'] = pg.evaluate("[...document.querySelectorAll('#i_jt option')].map(o=>o.textContent)[2]")
    pg.select_option('#i_jt', 'Accountant'); pg.wait_for_timeout(500); pg.click('#next'); pg.wait_for_timeout(500)
    pg.fill('#j0_comp', 'Gulf Co LLC'); pg.select_option('#j0_city', index=1); pg.select_option('[data-j="0"][data-jk=fm]', 'Jan'); pg.select_option('[data-j="0"][data-jk=fy]', '2020'); pg.check('[data-j="0"][data-jk=cur]'); pg.wait_for_timeout(300)
    out['task_chip_translated'] = pg.locator('[data-jt="0"] .tl').count()
    shot(pg, '1_tasks'); pg.locator('[data-jt="0"]').first.click(); pg.click('#next'); pg.wait_for_timeout(500)
    pg.select_option('#i_ucsel', 'Syria'); pg.wait_for_timeout(1500); pg.select_option('#i_unisel', 'Al-Furat University'); pg.select_option('#i_deg', "Bachelor's Degree"); pg.wait_for_timeout(300); pg.select_option('#i_majsel', 'Accounting'); pg.click('#next'); pg.wait_for_timeout(400)
    pg.locator('[data-sk]').first.click(); pg.click('[data-lang=Arabic]'); pg.wait_for_timeout(200); pg.select_option('[data-ll="0"]', 'Native'); pg.click('#next'); pg.wait_for_timeout(400); pg.click('#next'); pg.wait_for_timeout(400)
    pg.fill('#i_name', 'Ahmad Test'); pg.fill('#i_email', 'delivered@resend.dev'); pg.fill('#i_pnum', '501234567'); pg.select_option('#i_city', index=1); pg.click('#next'); pg.wait_for_timeout(1000)
    # 3) Turnstile on the payment step
    for i in range(30):
        if pg.evaluate("typeof TS_TOK!=='undefined'&&!!TS_TOK"): break
        pg.wait_for_timeout(1000)
    out['turnstile_token'] = pg.evaluate("typeof TS_TOK!=='undefined'&&!!TS_TOK")
    out['turnstile_iframe'] = pg.locator('#tsw iframe').count()
    shot(pg, '2_pay_step')
    # 4) open checkout
    pg.click('#paylive')
    try: pg.wait_for_url(re.compile(r'creem'), timeout=25000)
    except Exception: pass
    out['checkout_url_host'] = pg.url.split('/')[2]; out['paymsg'] = pg.evaluate("document.getElementById('paymsg')&&document.getElementById('paymsg').textContent")
    pg.wait_for_timeout(4000); shot(pg, '3_creem')
    out['creem_inputs'] = pg.evaluate("[...document.querySelectorAll('input')].map(i=>(i.name||i.id||i.placeholder||i.type)).slice(0,20)")
    out['creem_frames'] = [f.url[:80] for f in pg.frames][:10]
    out['console_csp'] = csp[:5]; out['page_errors'] = errs[:5]
print(json.dumps(out, ensure_ascii=False, indent=1))
