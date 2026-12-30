/* UV Studio New Year wish popup — Jan 1 to Jan 10 2027 (Asia/Kolkata), once per session, 3s auto close */
(function(){
  try{
    var p={},arr=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
    for(var i=0;i<arr.length;i++)p[arr[i].type]=arr[i].value;
    var today=p.year+'-'+p.month+'-'+p.day;
    if(today<'2027-01-01'||today>'2027-01-10')return;
    if(sessionStorage.getItem('uvNewYearWish2027'))return;
    var base=(document.currentScript&&document.currentScript.src)?document.currentScript.src.replace(/[^/]*$/,''):'';
    var img=new Image();
    img.onload=function(){
      try{
        if(sessionStorage.getItem('uvNewYearWish2027'))return;
        sessionStorage.setItem('uvNewYearWish2027','1');
        var shade=document.createElement('div');
        shade.id='uvNewYearWishShade';
        shade.setAttribute('role','dialog');
        shade.setAttribute('aria-label','Happy New Year 2027');
        shade.style.cssText='position:fixed;inset:0;z-index:2147483000;background:rgba(3,5,20,.72);display:grid;place-items:center;padding:18px;transition:opacity .35s';
        var card=document.createElement('div');
        card.style.cssText='width:min(92vw,390px);max-height:92vh;border-radius:28px;overflow:hidden;background:#2a0647;box-shadow:0 24px 60px rgba(0,0,0,.5);animation:uvNyRise .5s ease';
        img.alt='Happy New Year 2027';
        img.style.cssText='display:block;width:100%;height:auto;max-height:calc(92vh - 6px);object-fit:contain';
        var bar=document.createElement('div');
        bar.style.cssText='height:6px;background:rgba(255,255,255,.2)';
        var fill=document.createElement('i');
        fill.style.cssText='display:block;height:100%;background:linear-gradient(90deg,#e63b7a,#ff8a00,#ffd166);transform-origin:left;animation:uvNyShrink 3s linear forwards';
        bar.appendChild(fill);
        card.appendChild(img);card.appendChild(bar);shade.appendChild(card);
        var st=document.createElement('style');
        st.textContent='@keyframes uvNyRise{from{transform:translateY(34px) scale(.94);opacity:0}to{transform:none;opacity:1}}@keyframes uvNyShrink{to{transform:scaleX(0)}}';
        document.head.appendChild(st);
        document.body.appendChild(shade);
        setTimeout(function(){
          shade.style.opacity='0';
          setTimeout(function(){if(shade.parentNode)shade.parentNode.removeChild(shade);},350);
        },3000);
      }catch(e){}
    };
    img.src=base+'newyear-wish-2027.webp?v=20270101';
  }catch(e){}
})();
