/* uvAllPagesV5: occasion logo+fx all pages/all themes + stable back if missing */
(function(){if(window.__uvAllPagesV5)return;window.__uvAllPagesV5=1;
var page=(location.pathname.split('/').pop()||'index.html');
if(!document.getElementById('uvWallpaper')){var wp=document.createElement('div');wp.id='uvWallpaper';wp.setAttribute('aria-hidden','true');document.body.insertBefore(wp,document.body.firstChild);}
if(page!=='index.html'&&page!==''&&page!=='magic-frame.html'){var forceBack=function(){var b=document.getElementById('uvOneBackBar');if(b&&b.style.display!=='flex')b.style.display='flex';};forceBack();setInterval(forceBack,300);var watchBack=setInterval(function(){var b=document.getElementById('uvOneBackBar');if(b){clearInterval(watchBack);new MutationObserver(forceBack).observe(b,{attributes:true,attributeFilter:['style']});forceBack();}},200);}
if(page!=='index.html'&&page!==''&&page!=='magic-frame.html'&&!document.getElementById('uvOneBack')){
 var bar=document.createElement('div');bar.id='uvOneBackBar';
 bar.innerHTML='<a id="uvOneBack" href="index.html" aria-label="Back">\u2190</a><span id="uvOneBackTitle"></span>';
 document.body.appendChild(bar);
 bar.querySelector('#uvOneBack').addEventListener('click',function(e){if(history.length>1&&document.referrer&&document.referrer.indexOf(location.host)>-1){e.preventDefault();history.back();}});
}
function cleanFx(){document.querySelectorAll('.uv-theme-fx').forEach(function(el){if(el.id!=='uvThemeFxAll')el.remove();});}
try{fetch("https://uniquevisuals.github.io/uv-media/theme.json?t="+Date.now(),{cache:"no-store"}).then(function(r){return r&&r.ok?r.json():null}).then(function(d){
var skin=d&&d.skin;var logos={christmas:1,newyear:1,valentines:1,deepavali:1,independence:1,pongal:1};if(!logos[skin])return;
var base="https://uvstudiogifts.github.io/assets/theme/";
document.querySelectorAll("#logoBtn img,.brandlogo img,header .brand img").forEach(function(img){img.src=base+"logo-"+skin+".webp";});
cleanFx();
var fx=document.createElement("div");fx.id="uvThemeFxAll";fx.className="uv-theme-fx";document.body.insertBefore(fx,document.body.firstChild);
var cols=["#ff4757","#ffa502","#2ed573","#1e90ff","#eccc68","#ff6b81","#7bed9f"],h="";
if(skin==="christmas"||skin==="newyear"){for(var i=0;i<36;i++)h+="<span class=star style='left:"+(Math.random()*100)+"%;top:"+(Math.random()*100)+"%;color:"+cols[i%7]+";font-size:"+(14+Math.random()*12)+"px;animation-delay:"+(-Math.random()*2)+"s;text-shadow:0 0 10px currentColor'>\u2605</span>";}
else if(skin==="valentines"){for(var i=0;i<18;i++)h+="<span class=p style='left:"+(Math.random()*100)+"%;color:#e11d48;font-size:"+(14+Math.random()*12)+"px;animation-duration:"+(3+Math.random()*5)+"s;animation-delay:"+(-Math.random()*5)+"s'>\u2665</span>";}
else if(skin==="independence"||skin==="pongal"){var src=base+(skin==="pongal"?"nel.webp":"rose-petal.webp"),w=skin==="pongal"?22:18;for(var i=0;i<16;i++)h+="<img class=p src='"+src+"' style='left:"+(Math.random()*100)+"%;width:"+(w+Math.random()*w)+"px;animation-duration:"+(3+Math.random()*5)+"s;animation-delay:"+(-Math.random()*5)+"s'>";}
fx.innerHTML=h;
if(skin==="deepavali"){var cv=document.createElement("canvas");cv.style.cssText="position:fixed;inset:0;z-index:1;pointer-events:none";document.body.appendChild(cv);var x=cv.getContext("2d");cv.width=innerWidth;cv.height=innerHeight;var ps=[];
addEventListener("pointerdown",function(e){var col="hsl("+(Math.random()*360)+",100%,65%)";for(var i=0;i<180;i++){var a=Math.random()*6.28,v=1+Math.random()*5.5;ps.push({x:e.clientX,y:e.clientY,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:95,col:col});}});
(function loop(){x.clearRect(0,0,cv.width,cv.height);ps=ps.filter(function(q){return q.l>0;});ps.forEach(function(q){var px=q.x,py=q.y;q.x+=q.vx;q.y+=q.vy;q.vy+=0.05;q.l--;x.strokeStyle=q.col;x.globalAlpha=Math.max(q.l,0)/95;x.beginPath();x.moveTo(px,py);x.lineTo(q.x,q.y);x.stroke();});x.globalAlpha=1;requestAnimationFrame(loop);})();}
var mo=new MutationObserver(cleanFx);mo.observe(document.body,{childList:true});setTimeout(function(){mo.disconnect();cleanFx();},8000);
}).catch(function(){});}catch(e){}
window.addEventListener('pageshow',function(e){if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();try{document.getAnimations().forEach(function(a){try{a.play()}catch(err){}})}catch(err){}});
})();
