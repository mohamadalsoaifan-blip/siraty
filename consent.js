/* Yallavo: Google Analytics 4, loaded only after the visitor agrees. Built into /consent.js by build.py
   only when SEO/ga_id.txt holds a measurement ID; otherwise no analytics code is published at all. */
(function () {
  var ID = 'G-CF2J8ZCSV2', KEY = 'yv_ga';
  var T = {
    ar: ['نستخدم Google Analytics بعد موافقتك فقط، ولا نستخدمه للإعلانات.', 'موافق', 'لا', 'سياسة الخصوصية'],
    en: ['We use Google Analytics only if you agree. Never for ads.', 'Accept', 'No', 'Privacy policy'],
    ur: ['Google Analytics صرف آپ کی اجازت سے، اشتہارات کے لیے نہیں۔', 'منظور', 'نہیں', 'رازداری کی پالیسی'],
    hi: ['हम आपकी अनुमति से ही Google Analytics इस्तेमाल करते हैं, विज्ञापनों के लिए नहीं।', 'स्वीकार', 'नहीं', 'गोपनीयता नीति']
  };
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  var on = false;
  function load() {
    if (on) return; on = true;
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID; document.head.appendChild(s);
    gtag('js', new Date());
    gtag('config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  }
  /* The site calls yvTrack('begin_checkout') and yvTrack('purchase', {...}); nothing is sent without consent. */
  window.yvTrack = function (name, params) { if (on) gtag('event', name, params || {}); };
  window.yvConsentReset = function () { try { localStorage.removeItem(KEY); } catch (e) {} location.reload(); };
  var v = null; try { v = localStorage.getItem(KEY); } catch (e) {}
  if (v === '1') { load(); return; }
  if (v === '0') return;
  function banner() {
    var lang = (document.documentElement.lang || 'ar').slice(0, 2), t = T[lang] || T.ar;
    var b = document.createElement('div'); b.className = 'yv-consent'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', t[3]);
    b.innerHTML = '<p></p><div><button type="button" class="yv-ok"></button><button type="button" class="yv-no"></button></div>';
    b.querySelector('p').textContent = t[0];
    b.querySelector('.yv-ok').textContent = t[1]; b.querySelector('.yv-no').textContent = t[2];
    function set(x) { try { localStorage.setItem(KEY, x); } catch (e) {} b.remove(); document.body.style.paddingBottom = ''; document.documentElement.style.removeProperty('--cbh'); if (x === '1') load(); }
    b.querySelector('.yv-ok').onclick = function () { set('1'); };
    b.querySelector('.yv-no').onclick = function () { set('0'); };
    var st = b.style; st.position = 'fixed'; st.left = '8px'; st.right = '8px'; st.bottom = '8px'; st.zIndex = '9999';
    st.background = '#0b3b3c'; st.color = '#fff'; st.borderRadius = '14px'; st.padding = '8px 10px'; st.display = 'flex'; st.alignItems = 'center'; st.gap = '10px'; st.maxWidth = '560px'; st.margin = '0 auto';
    st.boxShadow = '0 6px 24px rgba(0,0,0,.25)'; st.border = '1px solid rgba(255,255,255,.4)'; st.fontSize = '13px'; st.lineHeight = '1.4'; st.fontFamily = 'inherit';
    var p = b.querySelector('p'); p.style.margin = '0'; p.style.flex = '1'; p.style.color = '#fff';
    var row = b.querySelector('div'); row.style.display = 'flex'; row.style.gap = '10px'; row.style.flexShrink = '0'; row.style.gap = '6px';
    [b.querySelector('.yv-ok'), b.querySelector('.yv-no')].forEach(function (x, i) {
      var y = x.style; y.minHeight = '44px'; y.padding = '0 12px'; y.borderRadius = '10px'; y.fontFamily = 'inherit'; y.fontSize = '14px'; y.fontWeight = '700'; y.cursor = 'pointer';
      y.border = i ? '1px solid #fff' : '0'; y.background = i ? 'transparent' : '#fff'; y.color = i ? '#fff' : '#0b3b3c';
    });
    document.body.appendChild(b);
    /* keep the page's last buttons reachable above the bar */
    document.body.style.paddingBottom = (b.offsetHeight + 16) + 'px'; document.documentElement.style.setProperty('--cbh', (b.offsetHeight + 16) + 'px');
  }
  if (document.body) banner(); else document.addEventListener('DOMContentLoaded', banner);
})();
