/* UV Studio Gift Store — Telegram Live Chat (Gift Store only)
   Customer message -> Apps Script backend -> Karthik Telegram.
   Karthik replies in Telegram (reply to the bot message) -> shows here.
   Backend: THANI uv-help-chat Apps Script project (order script illa).
   HELP_CHAT_URL-la andha project-oda Web app URL set panna varaikkum
   WhatsApp fallback dhaan kaatum, fake-send aagadhu. */
(function(){
'use strict';
var HELP_CHAT_URL='https://script.google.com/macros/s/AKfycbyADmXQW9cERQju2wXRyXjAuSluLbG9f-QAK4PEiVfLHZkbdfRq-J0cUYLC15sP-nA3sg/exec';/* thani UV Help Chat Apps Script Web app URL inga set pannunga */
var WA='https://wa.me/917010744548?text=From%20Gift%20Store%20%3A%20Hi%20UV%20Studio!%20Live%20Chat-la%20pesanum.';
var LS_S='uvHelpChatSessionV1',LS_N='uvHelpChatNameV1',LS_M='uvHelpChatMsgsV1';

function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function sessionId(){
 var s=store(LS_S);
 if(!s||!/^[A-Za-z0-9_-]{16,64}$/.test(s)){
  var a=new Uint8Array(18);
  if(window.crypto&&crypto.getRandomValues)crypto.getRandomValues(a);
  else for(var i=0;i<a.length;i++)a[i]=Math.floor(Math.random()*256);
  s='hc'+Array.prototype.map.call(a,function(b){return('0'+b.toString(16)).slice(-2)}).join('');
  store(LS_S,s);
 }
 return s;
}
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function linkify(t){return esc(t).replace(/(https?:\/\/[^\s<]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>')}
function timeStr(ts){var d=new Date(ts||Date.now());var h=d.getHours(),ap=h>=12?'PM':'AM';h=h%12||12;return h+':'+String(d.getMinutes()).padStart(2,'0')+' '+ap}

var cbSeq=0;
function qsOf(params){return Object.keys(params).map(function(k){return encodeURIComponent(k)+'='+encodeURIComponent(params[k])}).join('&')}
function fetchOnce(params,timeoutMs){
 return new Promise(function(resolve,reject){
  if(!window.fetch){reject(new Error('no-fetch'));return}
  var ctrl=null,timer=null;
  try{ctrl=new AbortController()}catch(e){}
  if(ctrl)timer=setTimeout(function(){try{ctrl.abort()}catch(e){}},timeoutMs||20000);
  fetch(HELP_CHAT_URL+'?'+qsOf(params)+'&_='+Date.now(),{method:'GET',mode:'cors',credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:ctrl?ctrl.signal:undefined})
   .then(function(r){return r.text()})
   .then(function(txt){
    if(timer)clearTimeout(timer);
    var v;try{v=JSON.parse(txt)}catch(e){reject(new Error('bad-json'));return}
    resolve(v);
   })
   .catch(function(err){if(timer)clearTimeout(timer);reject(err)});
 });
}
function jsonpOnce(params,timeoutMs){
 return new Promise(function(resolve,reject){
  var cb='uvHelpCb'+(++cbSeq)+'_'+Date.now();
  var s=document.createElement('script');
  var done=false;
  var timer=setTimeout(function(){finish(new Error('timeout'))},timeoutMs||20000);
  function finish(err,val){
   if(done)return;done=true;clearTimeout(timer);
   try{delete window[cb]}catch(e){window[cb]=undefined}
   if(s.parentNode)s.parentNode.removeChild(s);
   if(err)reject(err);else resolve(val);
  }
  window[cb]=function(v){finish(null,v)};
  s.onerror=function(){finish(new Error('network'))};
  s.async=true;
  try{s.referrerPolicy='no-referrer'}catch(e){}
  s.src=HELP_CHAT_URL+'?'+qsOf(params)+'&callback='+cb+'&_='+Date.now();
  (document.head||document.documentElement).appendChild(s);
 });
}
function apiOnce(params,timeoutMs){
 return fetchOnce(params,timeoutMs).catch(function(){return jsonpOnce(params,timeoutMs)});
}
function jsonp(params,timeoutMs,retries){
 var left=(retries==null?2:retries);
 function attempt(){
  return apiOnce(params,timeoutMs).catch(function(err){
   if(left<=0)throw err;
   left--;
   return new Promise(function(r){setTimeout(r,1200)}).then(attempt);
  });
 }
 return attempt();
}

function injectCss(){
 if(document.getElementById('uvTelegramChatCss'))return;
 var st=document.createElement('style');st.id='uvTelegramChatCss';
 st.textContent=[
  '.uv-tg-chat{text-align:left}',
  '.uv-tg-status{font-size:12.5px;font-weight:700;color:#bbf7d0;margin:0 0 10px;display:flex;align-items:center;gap:7px}',
  '.uv-tg-status i{width:9px;height:9px;border-radius:50%;background:#4ade80;box-shadow:0 0 8px #4ade80;flex:none}',
  '.uv-tg-status.warn{color:#fde68a}.uv-tg-status.warn i{background:#f59e0b;box-shadow:0 0 8px #f59e0b}',
  '.uv-tg-name{width:100%;box-sizing:border-box;padding:12px 15px;margin:0 0 10px;border-radius:24px 9px;border:1px solid rgba(255,255,255,.45);background:rgba(255,255,255,.12);color:#fff;font:inherit;font-size:14.5px;outline:none}',
  '.uv-tg-name::placeholder{color:#ddd6fe}',
  '.uv-tg-log{display:flex;flex-direction:column;gap:9px;max-height:42dvh;overflow-y:auto;padding:4px 2px 8px}',
  '.uv-tg-msg{max-width:86%;padding:11px 14px;border-radius:22px 9px;font-size:14.5px;line-height:1.5;overflow-wrap:break-word;color:#fff}',
  '.uv-tg-msg.them{align-self:flex-start;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.4)}',
  '.uv-tg-msg.me{align-self:flex-end;background:linear-gradient(135deg,#f59e0b,#ec4899);border:1px solid rgba(255,255,255,.55)}',
  '.uv-tg-msg a{color:#fde68a;font-weight:700;word-break:break-all}',
  '.uv-tg-msg small{display:block;opacity:.85;font-size:10.5px;margin-top:5px;text-align:right;font-weight:700}',
  '.uv-tg-sys{align-self:center;background:rgba(0,0,0,.35);color:#ddd6fe;font-size:12px;padding:6px 12px;border-radius:999px;text-align:center}',
  '.uv-tg-composer{display:flex;gap:9px;align-items:center;margin-top:8px}',
  '.uv-tg-input{flex:1;min-width:0;box-sizing:border-box;padding:14px 16px;border-radius:24px 9px;border:1px solid rgba(255,255,255,.5);background:rgba(255,255,255,.13);color:#fff;font:inherit;font-size:15px;outline:none}',
  '.uv-tg-input::placeholder{color:#ddd6fe}',
  '.uv-tg-send{width:50px;height:50px;flex:0 0 50px;border-radius:24px 9px;border:1px solid rgba(255,255,255,.8);background:linear-gradient(135deg,#38bdf8,#2563eb);display:grid;place-items:center;cursor:pointer;color:#fff;padding:0}',
  '.uv-tg-send svg{width:22px;height:22px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}',
  '.uv-tg-send:disabled{opacity:.45;cursor:default}',
  '.uv-tg-wa{display:inline-flex;margin-top:12px;font-size:13px;font-weight:800;color:#7bf0a8;text-decoration:none}',
  '.uv-tg-note{font-size:12px;color:#c4b5fd;margin:10px 0 0;line-height:1.5}'
 ].join('\n');
 document.head.appendChild(st);
}

var mounted=[];
function mount(container){
 if(!container||container.getAttribute('data-uv-tg-mounted'))return null;
 container.setAttribute('data-uv-tg-mounted','1');
 injectCss();
 var sid=sessionId();
 container.innerHTML=
  '<div class="uv-tg-chat">'+
  '<p class="uv-tg-status"><i></i><span>Connecting…</span></p>'+
  '<input class="uv-tg-name" type="text" maxlength="60" placeholder="Your name (optional)" autocomplete="name">'+
  '<div class="uv-tg-log" aria-live="polite"></div>'+
  '<div class="uv-tg-composer">'+
   '<input class="uv-tg-input" type="text" maxlength="1000" placeholder="Type your message…" aria-label="Type your message">'+
   '<button class="uv-tg-send" type="button" aria-label="Send message"><svg viewBox="0 0 24 24"><path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4z"/></svg></button>'+
  '</div>'+
  '<a class="uv-tg-wa" target="_blank" rel="noopener" href="'+WA+'">Or ask on WhatsApp</a>'+
  '<p class="uv-tg-note">Our Studio Team replies here. You can close this and come back — your chat stays on this phone.</p>'+
  '</div>';
 var statusEl=container.querySelector('.uv-tg-status');
 var statusTxt=statusEl.querySelector('span');
 var nameEl=container.querySelector('.uv-tg-name');
 var logEl=container.querySelector('.uv-tg-log');
 var inputEl=container.querySelector('.uv-tg-input');
 var sendBtn=container.querySelector('.uv-tg-send');
 nameEl.value=store(LS_N)||'';
 nameEl.addEventListener('change',function(){store(LS_N,nameEl.value.trim())});

 var msgs=[];try{msgs=JSON.parse(store(LS_M)||'[]')}catch(e){msgs=[]}
 if(!Array.isArray(msgs))msgs=[];
 var lastSeq=0;msgs.forEach(function(m){if(m.seq>lastSeq)lastSeq=m.seq});
 var ready=!!HELP_CHAT_URL,checking=false,sending=false,polling=false;

 function setStatus(text,warn){
  statusTxt.textContent=text;
  statusEl.classList.toggle('warn',!!warn);
 }
 function render(){
  logEl.innerHTML='';
  var sys=document.createElement('div');sys.className='uv-tg-sys';
  sys.textContent='Connected to UV Studio · replies from our Studio Team';
  logEl.appendChild(sys);
  if(!msgs.length){
   var g=document.createElement('div');g.className='uv-tg-msg them';
   g.innerHTML='Vanakkam! UV Studio Help Desk. Enna help venum?<small>UV Studio</small>';
   logEl.appendChild(g);
  }
  var prevShown=null;
  msgs.forEach(function(m){
   if(prevShown&&prevShown.who===m.who&&prevShown.text===m.text&&Math.abs((m.ts||0)-(prevShown.ts||0))<120000)return;
   prevShown=m;
   var d=document.createElement('div');
   d.className='uv-tg-msg '+(m.who==='admin'?'them':'me');
   d.innerHTML=linkify(m.text)+'<small>'+(m.who==='admin'?'UV Studio':'You')+' · '+timeStr(m.ts)+'</small>';
   logEl.appendChild(d);
  });
  logEl.scrollTop=logEl.scrollHeight;
 }
 function saveMsgs(){store(LS_M,JSON.stringify(msgs.slice(-60)))}
 function merge(incoming){
  if(!Array.isArray(incoming))return false;
  var changed=false;
  incoming.forEach(function(m){
   if(!m||!m.seq||!m.text)return;
   if(m.seq>lastSeq)lastSeq=m.seq;
   var exists=msgs.some(function(x){return x.seq===m.seq});
   if(!exists){msgs.push({seq:m.seq,who:m.who==='admin'?'admin':'customer',text:String(m.text),ts:m.ts||Date.now()});changed=true}
  });
  if(changed){msgs.sort(function(a,b){return a.seq-b.seq});saveMsgs();render()}
  return changed;
 }
 function checkReady(){
  if(!HELP_CHAT_URL){ready=false;sendBtn.disabled=false;setStatus('Live Chat is being set up — please use WhatsApp for now',true);return Promise.resolve(false)}
  if(checking)return Promise.resolve(ready);
  checking=true;setStatus('Connecting…');
  return jsonp({action:'config'},15000,2).then(function(r){
   ready=!!(r&&r.ok&&r.helpChat);
   if(ready)setStatus('Online · Studio Team will reply here');
   else setStatus('Live Chat is being set up — please use WhatsApp for now',true);
   sendBtn.disabled=false;
   return ready;
  }).catch(function(){
   ready=false;sendBtn.disabled=false;
   setStatus('Connection problem — please use WhatsApp for now',true);
   return false;
  }).then(function(v){checking=false;return v});
 }
 function poll(){
  if(polling)return;
  polling=true;
  jsonp({action:'helpChatPoll',session:sid,since:lastSeq},15000,1)
   .then(function(r){if(r&&r.ok){ready=true;setStatus('Online · Studio Team will reply here');merge(r.messages)}})
   .catch(function(){})
   .then(function(){polling=false});
 }
 function send(){
  var text=inputEl.value.trim();
  if(!text||sending)return;
  if(!ready){ready=true;checkReady()}
  sending=true;sendBtn.disabled=true;
  store(LS_N,nameEl.value.trim());
  var seqBefore=lastSeq;
  var clientMsgId='cm'+Date.now()+'_'+Math.floor(Math.random()*1e9);
  function trySend(){
   return jsonp({
    action:'helpChatSend',session:sid,clientMsgId:clientMsgId,name:nameEl.value.trim(),text:text,
    site:'Gift Store',page:(location.pathname+location.search).slice(0,120)
   },25000,0);
  }
  trySend().catch(function(){
   return jsonp({action:'helpChatPoll',session:sid,since:seqBefore},15000,1)
    .then(function(r){
     var landed=r&&r.ok&&(r.messages||[]).some(function(m){return m.who!=='admin'&&m.text===text});
     if(landed)return {ok:true,message:(r.messages||[]).filter(function(m){return m.who!=='admin'&&m.text===text})[0]};
     return trySend();
    });
  }).then(function(r){
   if(r&&r.ok){
    inputEl.value='';
    if(r.message)merge([r.message]);
    setStatus('Online · Studio Team will reply here');
    poll();
   }else{
    setStatus((r&&r.error)||'Message could not be sent — please try WhatsApp',true);
   }
  }).catch(function(){
   setStatus('Message could not be sent — please check connection or use WhatsApp',true);
  }).then(function(){sending=false;sendBtn.disabled=false;inputEl.focus()});
 }
 sendBtn.addEventListener('click',send);
 inputEl.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();send()}});

 render();
 checkReady().then(function(ok){if(ok)poll()});
 var timer=setInterval(function(){
  if(document.visibilityState!=='visible')return;
  var sheet=document.getElementById('helpSheet');
  if(sheet&&!sheet.classList.contains('on'))return;
  if(!ready){checkReady().then(function(ok){if(ok)poll()});return}
  poll();
 },4000);
 document.addEventListener('visibilitychange',function(){
  if(document.visibilityState==='visible'&&ready)poll();
 });
 window.addEventListener('focus',function(){if(ready)poll()});

 var api={poll:poll,checkReady:checkReady,focus:function(){inputEl.focus()},timer:timer};
 mounted.push(api);
 return api;
}

/* Order pages (no submenu): turn the old Start Live Chat button into a toggle for the chat panel. */
function autoMount(){
 if(document.querySelector('.uv-help-submenu'))return; /* shared Help Desk mounts explicitly */
 var btn=document.getElementById('openLiveChat');
 if(!btn||btn.getAttribute('data-uv-tg-auto'))return;
 btn.setAttribute('data-uv-tg-auto','1');
 var t=btn.querySelector('.live-entry-t'),s=btn.querySelector('.live-entry-s');
 if(t)t.innerHTML='<span class="live-dot" aria-hidden="true"></span> Start Live Chat';
 if(s)s.textContent='Chat with our Studio Team';
 var panel=document.createElement('div');
 panel.id='uvTelegramChatPanel';panel.hidden=true;
 panel.style.cssText='margin:0 0 16px;padding:16px;border:1px solid rgba(255,255,255,.5);border-radius:32px 12px;background:rgba(20,0,40,.55)';
 btn.parentNode.insertBefore(panel,btn.nextSibling);
 var api=null;
 function open(){
  panel.hidden=false;
  if(!api)api=mount(panel);
  else{api.checkReady();api.poll()}
  setTimeout(function(){panel.scrollIntoView({behavior:'smooth',block:'nearest'});if(api)api.focus()},60);
 }
 btn.addEventListener('click',function(){
  if(panel.hidden)open();else panel.hidden=true;
 });
 window.UVopenLiveChat=open;
}

window.UVTelegramChat={mount:mount};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',autoMount);
else autoMount();
})();
