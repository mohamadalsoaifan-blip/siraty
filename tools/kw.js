// CV keyword checker. Runs only in the browser: no text leaves the device.
(function(){
var DICT=["electronic medical records", "vital signs monitoring", "preventive maintenance", "knowledge of uae roads", "curriculum development", "social media marketing", "customer relationship", "arabic/english typing", "visual merchandising", "classroom management", "accounts receivable", "cleaning techniques", "financial reporting", "attention to detail", "student assessment", "hand & power tools", "emergency response", "employee relations", "electrical systems", "inventory handling", "forklift operation", "hygiene standards", "office management", "infection control", "safety procedures", "defensive driving", "blueprint reading", "arabic & english", "customer service", "mohre procedures", "document control", "accounts payable", "inventory counts", "site supervision", "google classroom", "sales reporting", "cctv monitoring", "time management", "problem solving", "lead generation", "quality control", "content writing", "lesson planning", "chemical safety", "route planning", "reconciliation", "report writing", "access control", "uae labour law", "advanced excel", "merchandising", "customer care", "guest service", "communication", "payroll / wps", "call handling", "cash handling", "steel fixing", "hair styling", "patient care", "primavera p6", "forecasting", "fire safety", "pos systems", "food safety", "negotiation", "diagnostics", "site safety", "recruitment", "crm systems", "reliability", "salesforce", "scheduling", "wound care", "google ads", "ms project", "patrolling", "javascript", "quickbooks", "data entry", "networking", "budgeting", "b2b sales", "upselling", "opera pms", "primavera", "nail care", "ms office", "first aid", "skin care", "carpentry", "inventory", "forklift", "teamwork", "patience", "power bi", "meta ads", "tagalog", "uae vat", "payroll", "masonry", "english", "autocad", "tableau", "nebosh", "french", "makeup", "oracle", "arabic", "python", "excel", "canva", "scrum", "tally", "revit", "hindi", "cloud", "hris", "ifrs", "acls", "hvac", "urdu", "gaap", "git", "bls", "hse", "sap", "sql", "vat", "crm", "pmp", "seo"];
var AR=document.documentElement.lang==='ar';
var T=AR?{found:'موجودة في سيرتك',miss:'ناقصة من سيرتك',score:'نسبة التطابق',none:'لم أجد كلمات مهارات واضحة في الإعلان. الصق نص الإعلان كاملاً بالإنجليزية.',empty:'الصق إعلان الوظيفة وسيرتك أولاً.',tip:'أضف الكلمات الناقصة فقط إذا كانت عندك فعلاً، وبنفس الكتابة الموجودة في الإعلان.'}
:{found:'Found in your CV',miss:'Missing from your CV',score:'Match',none:'No clear skill keywords were found in the job advert. Paste the full advert in English.',empty:'Paste the job advert and your CV first.',tip:'Add a missing keyword only if you really have that skill, using the same spelling as the advert.'};
var STOP=('a an and are as at be by for from has have in is it its of on or our that the their this to was we will with you your job role team work working experience years year able ability strong good excellent must should including include candidate candidates position company apply applicants based within across using use etc per day days required requirements responsibilities responsible preferred plus minimum least well also other new any all more who what can may not one two three uae dubai abu dhabi sharjah ksa saudi qatar kuwait oman bahrain gulf salary benefits visa full time part').split(' ');
function norm(s){return (' '+s.toLowerCase().replace(/[^a-z0-9+#./ -]+/g,' ').replace(/\s+/g,' ')+' ');}
function has(t,k){var b=k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');return new RegExp('(^|[^a-z0-9])'+b+'(s|es)?([^a-z0-9]|$)').test(t);}
function keywords(jd){
  var t=norm(jd),out=[],seen={};
  DICT.forEach(function(k){if(!seen[k]&&has(t,k)){seen[k]=1;out.push(k);}});
  var ac=jd.match(/\b[A-Z][A-Z0-9&]{1,6}\b/g)||[];
  ac.forEach(function(a){var k=a.toLowerCase();if(!seen[k]&&STOP.indexOf(k)<0){seen[k]=1;out.push(k);}});
  var cnt={};t.split(' ').forEach(function(w){if(w.length>3&&STOP.indexOf(w)<0&&!/^\d+$/.test(w))cnt[w]=(cnt[w]||0)+1;});
  Object.keys(cnt).filter(function(w){return cnt[w]>=2&&!seen[w]&&!out.some(function(k){return k.indexOf(w)>=0;});})
    .sort(function(a,b){return cnt[b]-cnt[a];}).slice(0,12).forEach(function(w){seen[w]=1;out.push(w);});
  return out.slice(0,40);
}
function chip(k,ok){var s=document.createElement('span');s.className='kw '+(ok?'ok':'no');s.textContent=k;s.dir='ltr';return s;}
var btn=document.getElementById('kwgo');if(!btn)return;
btn.addEventListener('click',function(){
  var jd=document.getElementById('kwjd').value,cv=document.getElementById('kwcv').value,r=document.getElementById('kwres');
  r.textContent='';
  if(jd.trim().length<30||cv.trim().length<30){r.textContent=T.empty;return;}
  var ks=keywords(jd);if(!ks.length){r.textContent=T.none;return;}
  var c=norm(cv),f=[],m=[];ks.forEach(function(k){(has(c,k)?f:m).push(k);});
  var p=Math.round(100*f.length/ks.length);
  var h=document.createElement('p');h.className='kwscore';h.textContent=T.score+': '+p+'% ('+f.length+'/'+ks.length+')';r.appendChild(h);
  [[T.miss,m,false],[T.found,f,true]].forEach(function(g){if(!g[1].length)return;var h3=document.createElement('h2');h3.className='kwh';h3.textContent=g[0]+' ('+g[1].length+')';r.appendChild(h3);
    var d=document.createElement('div');d.className='kws';g[1].forEach(function(k){d.appendChild(chip(k,g[2]));});r.appendChild(d);});
  var tp=document.createElement('p');tp.textContent=T.tip;r.appendChild(tp);
  r.focus();
});
})();
