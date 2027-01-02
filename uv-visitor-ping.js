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
 /* Appwrite visitor row: Firestore read quota mudinjalum admin APK
    NotifyService idha poll panni popup+sound notification kaatum. */
 try{
  var awData={message_key:vid,room_key:'visitor:admin',sender_key:'visitor',
   sender_name:'Website Visitor',msg_type:'site-visitor',text:'',caption:'',
   media_file_id:'',media_data:'',ts:ts,source:'site-visitor',
   payload:JSON.stringify(obj)};
  fetch('https://sgp.cloud.appwrite.io/v1/tablesdb/moontalk/tables/messages/rows',
   {method:'POST',headers:{'X-Appwrite-Project':'6b373239002a3ddf0ba5','Content-Type':'application/json'},
    body:JSON.stringify({rowId:vid,data:awData}),keepalive:true}).catch(function(){});
 }catch(e){}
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
   if(eps.length){try{localStorage.setItem('uvAdminPushEndpoints',JSON.stringify(eps))}catch(e){}sendPush(eps);return}
   /* Firebase quota: Appwrite-la save panna admin endpoints, illana cache */
   var aq=[{method:'equal',attribute:'msg_type',values:['push-sub']},
    {method:'equal',attribute:'room_key',values:['push:admin']},{method:'limit',values:[20]}];
   var aqs=aq.map(function(x){return 'queries[]='+encodeURIComponent(JSON.stringify(x))}).join('&');
   fetch('https://sgp.cloud.appwrite.io/v1/tablesdb/moontalk/tables/messages/rows?'+aqs,
    {headers:{'X-Appwrite-Project':'6b373239002a3ddf0ba5'}})
    .then(function(r){return r&&r.ok?r.json():null})
    .then(function(j){
     var list=[];
     ((j&&j.rows)||[]).forEach(function(row){
      var m={};try{m=JSON.parse(row.payload||'{}')||{}}catch(e){}
      if(m.endpoint&&list.indexOf(m.endpoint)<0)list.push(m.endpoint);
     });
     if(list.length){sendPush(list);return}
     try{var c=JSON.parse(localStorage.getItem('uvAdminPushEndpoints')||'[]');
      if(c&&c.length)sendPush(c)}catch(e){}
    }).catch(function(){});
  }).catch(function(){
   try{var c=JSON.parse(localStorage.getItem('uvAdminPushEndpoints')||'[]');
    if(c&&c.length)sendPush(c)}catch(e){}
  });
 function sendPush(eps){
   fetch(RELAY,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},keepalive:true,
    body:JSON.stringify({endpoints:eps,title:'Website Visitor',
     body:source+' visitor \u00b7 '+path,name:'Website Visitor',source:'site-visitor',page:path})})
    .catch(function(){});
 }
}catch(e){}
})();
