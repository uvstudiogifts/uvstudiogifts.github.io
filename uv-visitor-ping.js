/* UV Studio — Website visitor ping (Main Site + Gift Store, ella page-um).
   Once per browser session, max once per 5 min per browser (spam venda).
   SINGLE CHAIN ONLY: Appwrite site-visitor row write. Admin APK
   NotifyService idha poll panni popup+sound notification kaatum.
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
 var path=location.pathname||'/';
 var source=path.indexOf('/gifts')===0?'Gift Store':'Main Website';
 var vid='v'+Date.now().toString(36)+Math.random().toString(36).slice(2,10);
 var ts=Date.now();
 var obj={kind:'latest-pointer',pushTo:'admin-apk',type:'site-visitor',source:source,page:path,visitorId:vid,ts:ts};
 var awData={message_key:vid,room_key:'visitor:admin',sender_key:'visitor',
  sender_name:'Website Visitor',msg_type:'site-visitor',text:'',caption:'',
  media_file_id:'',media_data:'',ts:ts,source:'site-visitor',
  payload:JSON.stringify(obj)};
 fetch('https://sgp.cloud.appwrite.io/v1/tablesdb/moontalk/tables/messages/rows',
  {method:'POST',headers:{'X-Appwrite-Project':'6b373239002a3ddf0ba5','Content-Type':'application/json'},
   body:JSON.stringify({rowId:vid,data:awData}),keepalive:true}).catch(function(){});
}catch(e){}
})();
