/* UV Studio — Website visitor ping (Main Site + Gift Store, ella page-um).
   Entha page direct-a open pannalum entry notification varum.
   Once per browser session PER SITE: Main visit pannitu Gift Store pona
   pudhu notification varum; ore site-la page-page-a browse panna spam
   varadhu. Tab close panni thirumba open panna (new session) marupadiyum
   varum. Reload-la varadhu.
   SINGLE CHAIN ONLY: Appwrite site-visitor row write. Admin APK
   NotifyService idha poll panni popup+sound notification kaatum.
   Dedupe mark success (201) aanadhuku apram dhaan — write fail aana
   adutha page-la retry aagum, session full-a block aagadhu.
   Page path mattum dhaan, name/IP store aagadhu. */
(function(){
'use strict';
try{
 if(window.__uvVisitorPing)return;window.__uvVisitorPing=1;
 var path=location.pathname||'/';
 var isGift=path.indexOf('/gifts')===0;
 var source=isGift?'Gift Store':'Main Website';
 var key='uvVisitorPingedV4:'+(isGift?'gift':'main');
 if(sessionStorage.getItem(key))return;
 var vid='v'+Date.now().toString(36)+Math.random().toString(36).slice(2,10);
 var ts=Date.now();
 var obj={kind:'latest-pointer',pushTo:'admin-apk',type:'site-visitor',source:source,page:path,visitorId:vid,ts:ts};
 var awData={message_key:vid,room_key:'visitor:admin',sender_key:'visitor',
  sender_name:'Website Visitor',msg_type:'site-visitor',text:'',caption:'',
  media_file_id:'',media_data:'',ts:ts,source:'site-visitor',
  payload:JSON.stringify(obj)};
 var tries=0;
 function send(){
  tries++;
  fetch('https://sgp.cloud.appwrite.io/v1/tablesdb/moontalk/tables/messages/rows',
   {method:'POST',headers:{'X-Appwrite-Project':'6b373239002a3ddf0ba5','Content-Type':'application/json'},
    body:JSON.stringify({rowId:vid,data:awData}),keepalive:true})
  .then(function(r){
    if(r&&(r.ok||r.status===409)){try{sessionStorage.setItem(key,'1');}catch(e){}}
    else if(tries<2)setTimeout(send,4000);
   })
  .catch(function(){if(tries<2)setTimeout(send,4000);});
 }
 send();
}catch(e){}
})();
