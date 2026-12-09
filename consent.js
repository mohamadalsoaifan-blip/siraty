/* Yallavo: Google Analytics 4, loaded only after the visitor agrees. Built into /consent.js by build.py
   only when SEO/ga_id.txt holds a measurement ID; otherwise no analytics code is published at all. */
(function () {
  var ID = 'G-CF2J8ZCSV2', KEY = 'yv_ga';
  var T = {
    ar: ['نستخدم Google Analytics لمعرفة الصفحات المفيدة للزوار، بعد موافقتك فقط. لا نستخدمه للإعلانات.', 'موافق', 'لا، شكراً', 'سياسة الخصوصية'],
    en: ['We use Google Analytics to learn which pages help visitors, only if you agree. We do not use it for ads.', 'Accept', 'No, thanks', 'Privacy policy'],
    ur: ['ہم آپ کی اجازت سے ہی Google Analytics استعمال کرتے ہیں تاکہ معلوم ہو کون سے صفحات مفید ہیں۔ اشتہارات کے لیے نہیں۔', 'منظور', 'نہیں، شکریہ', 'رازداری کی پالیسی'],
    hi: ['आपकी अनुमति से ही हम Google Analytics इस्तेमाल करते हैं, ताकि पता चले कौन से पेज उपयोगी हैं। विज्ञापनों के लिए नहीं।', 'स्वीकार', 'नहीं, धन्यवाद', 'गोपनीयता नीति']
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
    function set(x) { try { localStorage.setItem(KEY, x); } catch (e) {} b.remove(); if (x === '1') load(); }
    b.querySelector('.yv-ok').onclick = function () { set('1'); };
    b.querySelector('.yv-no').onclick = function () { set('0'); };
    var st = b.style; st.position = 'fixed'; st.left = '12px'; st.right = '12px'; st.bottom = '12px'; st.zIndex = '9999';
    st.background = '#0b3b3c'; st.color = '#fff'; st.borderRadius = '14px'; st.padding = '14px 16px'; st.maxWidth = '560px'; st.margin = '0 auto';
    st.boxShadow = '0 6px 24px rgba(0,0,0,.25)'; st.border = '1px solid rgba(255,255,255,.4)'; st.font = '15px/1.6 inherit'; st.fontFamily = 'inherit';
    var p = b.querySelector('p'); p.style.margin = '0 0 10px'; p.style.color = '#fff';
    var row = b.querySelector('div'); row.style.display = 'flex'; row.style.gap = '10px'; row.style.flexWrap = 'wrap';
    [b.querySelector('.yv-ok'), b.querySelector('.yv-no')].forEach(function (x, i) {
      var y = x.style; y.minHeight = '44px'; y.padding = '0 18px'; y.borderRadius = '10px'; y.font = 'inherit'; y.fontWeight = '700'; y.cursor = 'pointer';
      y.border = i ? '1px solid #fff' : '0'; y.background = i ? 'transparent' : '#fff'; y.color = i ? '#fff' : '#0b3b3c';
    });
    document.body.appendChild(b);
  }
  if (document.body) banner(); else document.addEventListener('DOMContentLoaded', banner);
})();
