/* UV Studio — Website visitor ping (Main Site + Gift Store, ella page-um).
   Once per browser session, max once per 5 min per browser (spam venda).
   1) Firestore latest-site-visitor pointer (Moontalk admin app popup).
   2) Push relay to admin endpoints (app closed/background-na notification).
   Page path mattum dhaan, name/IP store aagadhu. */
(function(){
'use strict';
try{
 if(window.__uvVisitorPing)return;window.__uvVisitorPing=1;
 if(sessionStorage.getItem('uvVisitorPinged'))return;
 var last=Number(localStorage.getItem('uvVisitorPingAt')||0);
 if(Date.now()-last<5*60*1000)return;
 sessionStorage.setItem('uvVisitorPinged','1');
 localStorage.setItem('uvVisitorPingAt',String(Date.now()));
 var KEY='AIzaSyAImvsJ1C6b3QKL544QnwqFHArk6TsKtHg';
 var FS='https://firestore.googleapis.com/v1/projects/uv-studio-gifts/databases/(default)/documents/chats/openroom';
 var RELAY='https://script.google.com/macros/s/AKfycbywMENHhyYLC1wTzlCTgAd4pQn3rXkF8KW-QKKpGMLp_QIYa0-2Ts_JVpd0N0UrThgb/exec';
 var path=location.pathname||'/';
 var source=path.indexOf('/gifts')===0?'Gift Store':'Main Website';
 var vid='v'+Date.now().toString(36)+Math.random().toString(36).slice(2,10);
 var ts=Date.now();
 function enc(v){return typeof v==='number'?{integerValue:String(Math.round(v))}:{stringValue:String(v)}}
 var obj={kind:'latest-pointer',pushTo:'admin-apk',type:'site-visitor',source:source,page:path,visitorId:vid,ts:ts};
 var fields={};Object.keys(obj).forEach(function(k){fields[k]=enc(obj[k])});
 /* pointer write: Moontalk admin app open/background-la popup+sound */
 fetch(FS+'/messages/latest-site-visitor?key='+encodeURIComponent(KEY),
  {method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({fields:fields}),keepalive:true})
  .catch(function(){});
 /* push: app closed-naalum notification varanum (Live Chat triggerPush adhe relay) */
 var q={structuredQuery:{from:[{collectionId:'messages'}],
  where:{fieldFilter:{field:{fieldPath:'pushTo'},op:'EQUAL',value:{stringValue:'admin'}}}}};
 fetch(FS+':runQuery?key='+encodeURIComponent(KEY),
  {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(q)})
  .then(function(r){return r.ok?r.json():[]})
  .then(function(rows){
   var eps=[];
   (rows||[]).forEach(function(row){
    if(!row.document||!row.document.fields)return;
    var f=row.document.fields;
    var kind=f.kind&&f.kind.stringValue,ep=f.endpoint&&f.endpoint.stringValue;
    if(kind==='push-sub'&&ep&&eps.indexOf(ep)<0)eps.push(ep);
   });
   if(!eps.length)return;
   fetch(RELAY,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},keepalive:true,
    body:JSON.stringify({endpoints:eps,title:'Website Visitor',
     body:source+' visitor \u00b7 '+path,name:'Website Visitor',source:'site-visitor',page:path})})
    .catch(function(){});
  }).catch(function(){});
}catch(e){}
})();
