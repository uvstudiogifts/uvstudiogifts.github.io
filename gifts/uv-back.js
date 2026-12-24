
(function(){
  var page=(location.pathname.split('/').pop()||'index.html');
  var header=document.querySelector('header');
  function setHdr(){if(header)document.documentElement.style.setProperty('--uvHdrH',header.offsetHeight+'px');}
  function setNav(){var nav=document.querySelector('nav');if(nav)document.documentElement.style.setProperty('--uvNavH',nav.offsetHeight+'px');}
  setHdr();setNav();window.addEventListener('resize',function(){setHdr();setNav();});window.addEventListener('load',function(){setHdr();setNav();});
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(setHdr);

  var bar=document.createElement('div');bar.id='uvOneBackBar';
  bar.innerHTML='<a id="uvOneBack" href="index.html" aria-label="Back">‹</a><span id="uvOneBackTitle"></span>';
  if(header&&header.parentNode)header.parentNode.insertBefore(bar,header.nextSibling);else document.body.appendChild(bar);
  var btn=bar.querySelector('#uvOneBack'),title=bar.querySelector('#uvOneBackTitle');

  /* default destination/title from the page's own (now hidden) backbar */
  var defHref='index.html',defTitle='';
  var oldBar=document.querySelector('.v17backbar');
  if(oldBar){var oa=oldBar.querySelector('a[href]');if(oa)defHref=oa.getAttribute('href');
    var ob=oldBar.querySelector('b');if(ob)defTitle=ob.textContent.trim();}
  var titles={'gifts.html':'Photo Gifts','gift-detail.html':'Gift Detail','index.html':'Gift Store'};
  if(!defTitle)defTitle=titles[page]||'Gift Store';
  if(page==='gifts.html')defHref='index.html';

  function visible(el){return !!el&&!el.hidden&&el.offsetParent!==null;}
  function toolOpen(){
    var ids=['szPosters','szGreet','szFrame','szCard'];
    for(var i=0;i<ids.length;i++){var el=document.getElementById(ids[i]);
      if(el&&!el.hidden)return el.querySelector('[data-sz-back]')||document.querySelector('[data-sz-back][data-tool="'+ids[i]+'"]');}
    return null;
  }
  function innerOpen(){
    var views=[['magicFrameView','Magic Frame'],['giveawayView','Giveaway']];
    for(var i=0;i<views.length;i++){var el=document.getElementById(views[i][0]);
      if(el&&!el.hidden&&el.offsetParent!==null)
        return {back:el.querySelector('.back-btn'),title:views[i][1]};}
    return null;
  }
  var POP='#uvAddedPop,#uvThanksPop,#thanksPop,#helpSheet,#contactSheet,#uvDrawer,#galModal,#fzChartPop,#mfPop,#offerModal,#giveawayModal,#uvPassModal,#arOverlay,.modal,.mf-pop-overlay,.fz-modal,.sheet,.uv-zoom-mask,.thanksmask';
  function popupOpen(){var els=document.querySelectorAll(POP);for(var i=0;i<els.length;i++){var el=els[i];if(el.hidden)continue;var cs=getComputedStyle(el);if(cs.display==='none'||cs.visibility==='hidden')continue;var r=el.getBoundingClientRect();if(r.width>40&&r.height>40)return true;}return false;}
  function update(){
    setHdr();setNav();
    var href=defHref,text=defTitle,show=true,ctx=null;
    if(page==='index.html'){
      var occ=new URLSearchParams(location.search).get('occ');
      var dv=document.getElementById('detailView');
      if(occ){href='index.html';text='Gift Store';}
      else if(dv&&(dv.classList.contains('on')||visible(dv))&&dv.querySelector('.backbtn')){
        ctx=dv.querySelector('.backbtn');text='Gift Detail';}
      else show=false; /* home itself: no back, as before */
    }
    var tool=toolOpen();
    if(tool){ctx=tool;text='Free Zone';}
    var inner=innerOpen();
    if(inner&&inner.back){ctx=inner.back;text=inner.title;}
    if(page==='gift-detail.html'){
      var ind=document.querySelector('.uv-ind-back');
      if(ind)href=ind.getAttribute('href')||href;
      var h2=document.querySelector('.uv-ind-bar h2');
      if(h2&&h2.textContent.trim())text=h2.textContent.trim();
    }
    if(show&&window.innerWidth<1024&&popupOpen())show=false; /* popup open: float back hides, close stays clear */
    var disp=show?'flex':'none';
    if(bar.style.display!==disp)bar.style.display=disp;
    var finalHref=ctx?'#':href; /* '#' so the tap-sound link-delay does not navigate home when this back has a context job */
    if(btn.getAttribute('href')!==finalHref)btn.setAttribute('href',finalHref);
    btn._uvCtx=ctx;
    if(title.textContent!==text)title.textContent=text;
  }
  btn.addEventListener('click',function(e){
    if(btn._uvCtx){e.preventDefault();btn._uvCtx.click();}
  });
  update();
  new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){if(!bar.contains(ms[i].target)){update();return;}}}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden','class','style']});
  window.addEventListener('popstate',function(){setTimeout(update,0);});
  window.addEventListener('hashchange',function(){setTimeout(update,0);});
  /* Order Summary had a second "Back to Cart" under the form: the sticky
     back already goes to the cart, so hide the duplicate. */
  if(page==='order-confirmation.html'){
    Array.prototype.forEach.call(document.querySelectorAll('a.ghost'),function(a){
      if(a.textContent.trim()==='Back to Cart')a.style.display='none';});
  }
})();
