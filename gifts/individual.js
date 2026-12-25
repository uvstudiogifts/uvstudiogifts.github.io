(function(){
var D=window.UV_INDIVIDUAL;if(!D)return;
var bySlug={},codeMap={};
D.categories.forEach(function(c){bySlug[c.slug]=c;c.gifts.forEach(function(g){g.variants.forEach(function(v,i){(codeMap[v.code.toUpperCase()]=codeMap[v.code.toUpperCase()]||[]).push({cat:c,gift:g,variant:v,index:i})})})});
// Gift videos (preview): gift id -> video file(s) in assets/gift-videos/.
// Code-specific videos attach at gift level; 2 videos = swipe inside Video view.
var GIFT_VIDEOS={
 '12-pic-heart-sublimation-clock':['assets/gift-videos/12-pic-heart-sublimation-clock.mp4'],
 '12-pics-rectangle-clock':['assets/gift-videos/12-pics-rectangle-clock.mp4'],
 '15-hearts-sublimation-frame':['assets/gift-videos/15-hearts-sublimation-frame.mp4'],
 '2-heart-wood':['assets/gift-videos/2-heart-wood.mp4'],
 '3-hearts':['assets/gift-videos/3-hearts-mdff036.mp4'],
 '3-in-1-diary-combo':['assets/gift-videos/3-in-1-diary-combo.mp4'],
 '3d-crystal-cube-double-head':['assets/gift-videos/3d-crystal-cube-with-base.mp4'],
 '3d-crystal-cube-single-head':['assets/gift-videos/3d-crystal-cube-with-base-2.mp4'],
 '4-pic-frame-happy-birthday':['assets/gift-videos/4-pic-frame-happy-birthday.mp4'],
 'acrylic-photo-print':['assets/gift-videos/acrylic-frame.mp4'],
 'acrylic-name-plate':['assets/gift-videos/acrylic-name-plate.mp4'],
 'artist-works-pencil-art-digital':['assets/gift-videos/art-drawings.mp4'],
 'bg-collage-cutout':['assets/gift-videos/bg-collage-cutout.mp4'],
 'wall-mounted-canvas-print':['assets/gift-videos/canvas-frame.mp4','assets/gift-videos/canvas-frame-2.mp4'],
 'heart-mug':['assets/gift-videos/ceramic-mug-heart-handle.mp4'],
 'certificate-plaque-saint':['assets/gift-videos/certificate-plaque-saint.mp4'],
 'chocolate-gift-box':['assets/gift-videos/chocolate-gift-box.mp4'],
 '4-frames-collage':['assets/gift-videos/collage-frame.mp4'],
 'teddy-bear':['assets/gift-videos/couple-teddy-bear.mp4'],
 'table-top-calendar':['assets/gift-videos/table-top-calendar.mp4'],
 'cute-fur-heart-pillow':['assets/gift-videos/cute-fur-heart-pillow.mp4'],
 'cube-clock':['assets/gift-videos/digital-clock-cube.mp4'],
 'digital-clock-pen-stand':['assets/gift-videos/digital-clock-pen-stand.mp4'],
 'doctor-coat-pen-stand':['assets/gift-videos/doctor-coat-pen-stand.mp4'],
 'exclusive-4-in-1-diary-combo':['assets/gift-videos/exclusive-4-in-1-diary-combo.mp4'],
 'traditional-farman':['assets/gift-videos/farman.mp4'],
 '3d-flip-name':['assets/gift-videos/flip-name.mp4','assets/gift-videos/flip-name2.mp4'],
 '2d-photo-flip-in-1-frame':['assets/gift-videos/flip-photo-frame.mp4'],
 'frame-resin-art-work':['assets/gift-videos/frame-resin-art-work.mp4'],
 'glossy-mdf-cake-calendar':['assets/gift-videos/glossy-mdf-cake-calendar.mp4'],
 'crystal-key-chain':['assets/gift-videos/heart-acrylic-keychian.mp4'],
 'heart-box-12-pic-puzzle':['assets/gift-videos/heart-box-12pic.mp4'],
 'photo-metal-key-chain':['assets/gift-videos/heart-metal-keychain.mp4'],
 'metal-fridge-magnet':['assets/gift-videos/heartshape-fridge-magnet.mp4'],
 'long-lasting-polymer-key-chain':['assets/gift-videos/heartshape-polymer-keychain.mp4'],
 'photo-print-on-ceramic-tile':['assets/gift-videos/heartshape-tile.mp4'],
 'led-back-light-photo-frame':['assets/gift-videos/led-backlight-photo-frame.mp4'],
 'led-table-top-line-drawing':['assets/gift-videos/line-drawing-led.mp4'],
 'love-5-photo-insert-frame':['assets/gift-videos/love-5-photo-insert-frame.mp4'],
 'magic-mirror':['assets/gift-videos/magic-mirror-round.mp4','assets/gift-videos/magic-mirror-heart-shape-big.mp4'],
 'mdf-standy-cutouts-wedding-heart-cut-out':['assets/gift-videos/mdf-standy-cutouts-wedding-heart-cut-out.mp4'],
 'mdf-calendar':['assets/gift-videos/mdf-calendar.mp4'],
 'mdf-wall-clock':['assets/gift-videos/mdf-wall-clock.mp4','assets/gift-videos/mdf-wall-clock-round.mp4','assets/gift-videos/mdf-clock-heart-shape.mp4'],
 'metal-sheet-frames':['assets/gift-videos/metal-sheet-frame.mp4'],
 'moon-lamp-engraving':['assets/gift-videos/moon-lamp.mp4'],
 'multi-hearts-laminated-frame':['assets/gift-videos/multi-hearts-laminated-frame.mp4'],
 'magic-mug':['assets/gift-videos/normal-handle-magic-mug.mp4'],
 'ball-point-pen':['assets/gift-videos/pens.mp4'],
 'photo-album-pillow':['assets/gift-videos/photo-album-pillow.mp4'],
 'mdf-customized-cutouts-6x8-inches':['assets/gift-videos/photo-cutout-6x8.mp4'],
 'mdf-customized-cutouts-12x8-inches':['assets/gift-videos/photo-cutout.mp4'],
 'mdf-customized-cutouts-12x18-inches':['assets/gift-videos/photo-cutout.mp4'],
 'premium-diary-pen-set':['assets/gift-videos/premium-diary-pen-set.mp4'],
 'photo-print-on-rock-stone':['assets/gift-videos/rocks.mp4'],
 'satin-pillow':['assets/gift-videos/satin-pillow.mp4'],
 'special-cutouts-mdf':['assets/gift-videos/special-cutouts-mdf.mp4'],
 'spinner-mdf-sublimation':['assets/gift-videos/spinner-mdf-frame.mp4'],
 'spotify-led-table-top':['assets/gift-videos/spotify-led-lamp.mp4','assets/gift-videos/spotify-led-lamp-2.mp4'],
 'ss-plate':['assets/gift-videos/ss-plate.mp4'],
 'tree-frames-collage':['assets/gift-videos/tree-frame.mp4'],
 'twin-frame':['assets/gift-videos/twin-photo-frame.mp4','assets/gift-videos/twin-frame-2.mp4'],
 'gold-round-clock':['assets/gift-videos/wall-clock-round.mp4'],
 'wood-engraving':['assets/gift-videos/wood-engraving.mp4']
};
function esc(s){return String(s==null?'':s).replace(/[&<>\"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function inr(n){return '₹'+Number(n||0).toLocaleString('en-IN')}


// Desktop mouse swipe: drag horizontally to scroll swipe rows (mobile touch already native).
function uvMouseSwipe(el){
 if(!el||el.__uvMouseSwipe)return;el.__uvMouseSwipe=true;
 el.style.cursor='grab';
 var down=false,startX=0,startScroll=0,moved=false;
 el.addEventListener('pointerdown',function(e){
   if(e.pointerType!=='mouse'||e.button!==0)return;
   // let video controls (bottom strip) work normally
   if(e.target.tagName==='VIDEO'){var r=e.target.getBoundingClientRect();if(e.clientY>r.bottom-52)return}
   down=true;moved=false;startX=e.clientX;startScroll=el.scrollLeft;el.style.cursor='grabbing';
 });
 el.addEventListener('pointermove',function(e){
   if(!down)return;var dx=e.clientX-startX;
   if(Math.abs(dx)>4){moved=true;el.style.scrollSnapType='none'}
   if(moved){el.scrollLeft=startScroll-dx;e.preventDefault()}
 });
 function end(e){
   if(!down)return;down=false;el.style.cursor='grab';el.style.scrollSnapType='';
   if(moved){
     // snap to nearest page for full-width image/video swipe
     if(el.classList.contains('uv-ind-swipe')){var i=Math.round(el.scrollLeft/Math.max(1,el.clientWidth));el.scrollTo({left:i*el.clientWidth,behavior:'smooth'})}
     el.__uvDragged=true;setTimeout(function(){el.__uvDragged=false},80);
   }
 }
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);el.addEventListener('pointerleave',end);
 el.addEventListener('click',function(e){if(el.__uvDragged){e.preventDefault();e.stopPropagation()}},true);
 el.addEventListener('dragstart',function(e){e.preventDefault()});
}


// Same mouse-drag for every other horizontal swipe row on Gift Store pages
// (category rows, frame size rows, sliders) — desktop only, touch untouched.
(function(){
 if(window.__uvMouseSwipeGlobal)return;window.__uvMouseSwipeGlobal=true;
 var el=null,down=false,startX=0,startScroll=0,moved=false;
 function scrollable(node){
   while(node&&node!==document.body){
     if(node.__uvMouseSwipe)return null; // detail rows handle themselves
     if(node.scrollWidth>node.clientWidth+8){
       var ox=getComputedStyle(node).overflowX;
       if(ox==='auto'||ox==='scroll')return node;
     }
     node=node.parentElement;
   }
   return null;
 }
 document.addEventListener('pointerdown',function(e){
   if(e.pointerType!=='mouse'||e.button!==0)return;
   el=scrollable(e.target);if(!el)return;
   down=true;moved=false;startX=e.clientX;startScroll=el.scrollLeft;
 },{passive:true});
 document.addEventListener('pointermove',function(e){
   if(!down||!el)return;var dx=e.clientX-startX;
   if(Math.abs(dx)>4){moved=true;el.style.scrollSnapType='none';el.style.cursor='grabbing'}
   if(moved)el.scrollLeft=startScroll-dx;
 },{passive:true});
 function end(){
   if(!down)return;down=false;
   if(el){el.style.scrollSnapType='';el.style.cursor='';if(moved){el.__uvDragged=true;var t=el;setTimeout(function(){t.__uvDragged=false},80)}}
   el=null;
 }
 document.addEventListener('pointerup',end,{passive:true});
 document.addEventListener('pointercancel',end,{passive:true});
 document.addEventListener('click',function(e){
   var n=e.target;while(n&&n!==document.body){if(n.__uvDragged){e.preventDefault();e.stopPropagation();return}n=n.parentElement}
 },true);
})();

function varTitle(g,v){
 if(v.code=='MWC005')return 'MDF Heart Shape Wall Clock - 11 x 10 inches';
 var dd=String(g.dropdown||'').toLowerCase(),size=String(v.size||'').trim();
 if(dd=='size'&&size)return size;
 if(dd.indexOf('size')>=0&&dd!='model / size'&&size&&/x|inch|cm|head/i.test(size))return size;
 var t=String(v.label||'').trim();
 var names=[g.name,String(g.name||'').replace(/s$/,''),String(g.name||'').replace(/\s*\(.*\)$/,'')];
 for(var i=0;i<names.length;i++){var n=names[i];if(n&&t.toLowerCase().indexOf(n.toLowerCase())==0){t=t.slice(n.length).replace(/^[\s\-–—:]+/,'');break}}
 if(t&&t!=v.label){/* name prefix removed */}
 else{
   // name inside label (eg White Ceramic Coffee Mug) -> keep only variety words
   for(var j=0;j<names.length;j++){var nn=names[j];if(nn&&t.toLowerCase().indexOf(nn.toLowerCase())>0){t=t.replace(new RegExp(nn.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'i'),'').replace(/^[\s\-–—:]+|[\s\-–—:]+$/g,'').replace(/\s+-\s+/g,' - ');break}}
 }
 t=t.replace(/^Colour\s*-\s*/i,'').trim();
 if(!t)t=(size&&size.toLowerCase()!='not in catalogue')?size:String(v.code||'');
 return t;
}
function varKind(g){
 var dd=String(g.dropdown||'Model');
 if(/size/i.test(dd)&&!/model|colour/i.test(dd))return 'Size';
 if(/colour/i.test(dd)&&!/size|model/i.test(dd))return 'Colour';
 return 'Model';
}

function showAddedPopup(c,g,v){
 var old=document.getElementById('uvAddedPop');if(old)old.remove();
 var wrap=document.createElement('div');wrap.id='uvAddedPop';
 wrap.style.cssText='position:fixed;inset:0;z-index:100000;background:rgba(10,2,20,.72);display:flex;align-items:center;justify-content:center;padding:20px;font-family:Arial,sans-serif';
 wrap.innerHTML='<div style="width:min(390px,100%);background:linear-gradient(160deg,#3b0764,#1e0533);border:1.5px solid #f59e0b;border-radius:24px;padding:26px 22px;text-align:center;color:#fff;box-shadow:0 24px 60px rgba(0,0,0,.6)">'
 +'<div style="width:72px;height:72px;margin:0 auto 14px;border-radius:50%;border:2px solid #fbbf24;display:flex;align-items:center;justify-content:center;font-size:36px;color:#fbbf24">✓</div>'
 +'<div style="font-family:Georgia,serif;font-size:26px;font-weight:800">Added to <span style="color:#fbbf24;font-style:italic">Cart!</span></div>'
 +'<div style="color:#e9d5ff;margin:12px 0 4px;font-size:16px;font-weight:700">'+esc(g.name)+'</div>'
 +'<div style="color:#d8b4fe;font-size:14px">'+esc(c.name)+' · Code: '+esc(v.code)+(v.size?' · '+esc(v.size):'')+'</div>'
 +'<div style="color:#fbbf24;font-size:22px;font-weight:800;margin:12px 0 20px">'+inr(v.price)+'</div>'
 +'<a href="cart.html" style="display:block;background:linear-gradient(90deg,#f59e0b,#fbbf24);color:#2a0640;text-decoration:none;font-weight:800;font-size:17px;border-radius:999px;padding:15px;margin-bottom:12px">View Cart</a>'
 +'<button type="button" id="uvAddedContinue" style="width:100%;background:transparent;color:#fff;border:1.5px solid #a855f7;font-weight:700;font-size:16px;border-radius:999px;padding:14px;cursor:pointer">Continue Shopping</button></div>';
 document.body.appendChild(wrap);
 document.getElementById('uvAddedContinue').onclick=function(){wrap.remove()};
 wrap.addEventListener('click',function(e){if(e.target===wrap)wrap.remove()});
}

function toast2(m){if(window.toast){toast(m);return}var t=document.createElement('div');t.textContent=m;t.style.cssText='position:fixed;left:50%;bottom:96px;transform:translateX(-50%);z-index:999;background:#2a0640;color:#fde68a;border:1.5px solid #f59e0b;border-radius:999px;padding:12px 20px;font:700 15px Arial;box-shadow:0 10px 30px rgba(0,0,0,.5)';document.body.appendChild(t);setTimeout(function(){t.remove()},2200)}
var css=document.createElement('style');css.textContent=
'.uv-ind{max-width:1180px;margin:0 auto;padding:14px 14px 110px;font-family:Arial,sans-serif;color:#fff;position:relative;z-index:2}'+
'.uv-ind-bar{display:flex;align-items:center;gap:14px;margin:6px 0 16px}.uv-ind-back{width:56px;height:56px;flex:0 0 56px;border-radius:50%;border:1.5px solid #f59e0b;color:#fbbf24;background:#1e0433;display:flex;align-items:center;justify-content:center;font-size:34px;line-height:1;box-shadow:0 0 14px rgba(245,158,11,.45)}'+
'.uv-ind-bar h2{font-family:Georgia,serif;font-size:clamp(24px,5vw,40px);margin:0}.uv-ind-bar p{color:#e9d5ff;margin:4px 0 0}'+
'.uv-ind-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}@media(min-width:760px){.uv-ind-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}}@media(min-width:1080px){.uv-ind-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}'+
'.uv-ind-card{display:flex;flex-direction:column;background:linear-gradient(180deg,#2a0640,#160328);border:1.5px solid rgba(245,158,11,.55);border-radius:20px;overflow:hidden;color:#fff;box-shadow:0 12px 28px rgba(0,0,0,.35)}'+
'.uv-ind-card img{width:100%;aspect-ratio:3/4;object-fit:contain;display:block;background:#f3e8ff}.uv-ind-card .bd{padding:12px;display:flex;flex-direction:column;gap:6px;flex:1}'+
'.uv-ind-code{align-self:flex-start;background:linear-gradient(180deg,#fde68a,#f59e0b);color:#3b1d02;border-radius:999px;padding:3px 10px;font-size:12px;font-weight:800}'+
'.uv-ind-card h3{font-size:16px;line-height:1.3;margin:0}.uv-ind-card .meta{color:#e9d5ff;font-size:13px;line-height:1.4}.uv-ind-price{margin-top:auto;font-size:19px;font-weight:800;color:#fbbf24}.uv-ind-price s{color:#c4b5fd;font-size:14px;margin-left:8px;font-weight:400}'+
'.uv-ind-view{margin-top:8px;text-align:center;background:linear-gradient(180deg,#fde68a,#f59e0b);color:#3b1d02;font-weight:800;border-radius:999px;padding:11px}'+
'.uv-ind-detail{max-width:980px}.uv-ind-swipe{display:flex;overflow-x:auto!important;overflow-y:hidden;touch-action:pan-x pan-y;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain;scroll-snap-type:x mandatory;scrollbar-width:none;border-radius:24px;border:1.5px solid rgba(245,158,11,.6);background:#f3e8ff}.uv-ind-swipe::-webkit-scrollbar{display:none}'+
'.uv-ind-swipe img{touch-action:pan-x pan-y;flex:0 0 100%;width:100%;aspect-ratio:3/4;object-fit:contain;scroll-snap-align:start;display:block}@media(min-width:760px){.uv-ind-swipe img{aspect-ratio:16/11;object-fit:contain}}'+
'.uv-ind-dots{display:flex;justify-content:center;gap:7px;margin:12px}.uv-ind-dots i{width:8px;height:8px;border-radius:50%;background:#7e57a8}.uv-ind-dots i.on{background:#fbbf24;width:24px;border-radius:99px}'+
'.uv-ind-note{text-align:center;font-weight:300;color:#e9d5ff}.uv-ind-box{background:linear-gradient(180deg,#2a0640,#160328);border:1.5px solid rgba(245,158,11,.6);border-radius:22px;padding:18px;margin-top:14px}'+
'.uv-ind-box h3{font-family:Georgia,serif;font-size:clamp(24px,5vw,36px);margin:8px 0}.uv-ind-box label{display:block;font-size:12px;letter-spacing:.12em;color:#fde68a;font-weight:800;margin:14px 0 7px}'+
'.uv-var-head{display:flex;align-items:baseline;gap:8px;margin:16px 0 9px;flex-wrap:wrap}.uv-var-head .k{font-size:16px;color:#fff}.uv-var-head .v{font-size:17px;font-weight:800;color:#fbbf24}'+'.uv-var-swipe{display:flex;gap:11px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding:3px 2px 8px;margin:0 -2px}.uv-var-swipe::-webkit-scrollbar{display:none}'+'.uv-var-card{flex:0 0 43%;max-width:210px;scroll-snap-align:start;text-align:left;background:#fff;color:#1c1030;border:1.5px solid #c9b8e8;border-radius:16px;padding:13px 14px;cursor:pointer;font-family:Arial;box-shadow:0 6px 16px rgba(0,0,0,.25)}'+'.uv-var-card .t{display:block;font-size:17px;font-weight:800;line-height:1.25;min-height:42px}.uv-var-card .p{display:block;font-size:19px;font-weight:800;margin-top:6px}.uv-var-card .p s{color:#7a6a96;font-size:14px;font-weight:400;margin-left:7px}'+'.uv-var-card.on{border:2.5px solid #f59e0b;background:#fff7e0;box-shadow:0 0 0 2px rgba(245,158,11,.35),0 8px 20px rgba(0,0,0,.3)}'+'.uv-var-card:active{transform:scale(.98)}@media(min-width:760px){.uv-var-card{flex-basis:24%}}'+
'.uv-ind-bigprice{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;margin-top:16px}.uv-ind-bigprice b{font-size:34px;color:#fbbf24}.uv-ind-bigprice s{color:#c4b5fd;font-size:19px}.uv-ind-bigprice span{color:#e9d5ff}'+
'.uv-ind-card{position:relative}.uv-ind-cardlink{display:flex;flex-direction:column;flex:1;color:inherit;text-decoration:none}.uv-ind-imgwrap{position:relative}.uv-ind-save{position:absolute;top:6px;right:6px;width:36px;height:36px;border:0;border-radius:0;background:transparent;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;z-index:3;box-shadow:none}.uv-ind-save svg{width:25px;height:25px;fill:none;stroke:#fff;stroke-width:2.1;stroke-linejoin:round;filter:drop-shadow(0 1px 2px rgba(0,0,0,.85)) drop-shadow(0 0 3px rgba(0,0,0,.55))}.uv-ind-save.saved svg{fill:#ef4444;stroke:#ef4444}.uv-ind-save:active{transform:scale(.92)}'+
'.uv-ind-btns{display:grid;grid-template-columns:1fr 1fr 1fr;gap:9px;margin-top:11px}.uv-ind-orderbtn{width:100%;margin-top:18px;border:0;background:linear-gradient(180deg,#fde68a,#f59e0b);color:#3b1d02;border-radius:999px;padding:16px 12px;font:800 17px Arial;cursor:pointer}.uv-ind-orderbtn:active{transform:scale(.98)}'+
'.uv-ind-btns button{border:1.5px solid #f59e0b;background:#1e0433;color:#fde68a;border-radius:999px;padding:11px 4px;font:800 13px/1.25 Arial;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:58px}.uv-ind-btns button .ic{display:flex;line-height:1}.uv-ind-btns button .ic svg{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}.uv-ind-btns button.saved .ic{color:#ef4444}.uv-ind-btns button.saved .ic svg{fill:#ef4444;stroke:#ef4444}.uv-ind-btns button:active{transform:scale(.98)}'+
'.uv-wish-card{margin-top:14px;padding:6px 16px;border-radius:32px 12px;border:1px solid rgba(255,255,255,.38);background:linear-gradient(150deg,rgba(255,255,255,.16),rgba(255,255,255,.05) 55%,rgba(255,255,255,.09));box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 14px 34px rgba(6,0,24,.35)}'+
'.uv-wish-row{display:flex;gap:13px;padding:14px 0}.uv-wish-row+.uv-wish-row{border-top:1px solid rgba(255,255,255,.16)}.uv-wish-row img{width:82px;height:96px;flex:0 0 82px;object-fit:cover;border-radius:24px 10px;border:1px solid rgba(255,255,255,.45)}.uv-wish-row .mid{flex:1;min-width:0}.uv-wish-top{display:flex;align-items:flex-start;gap:8px}.uv-wish-name{margin:0;font-size:16px;font-weight:750;line-height:1.3}.uv-wish-heart{flex:0 0 auto;width:38px;height:38px;margin:-6px -6px 0 auto;display:grid;place-items:center;border:0;background:none;border-radius:16px 7px;cursor:pointer}.uv-wish-heart svg{width:22px;height:22px;fill:#ff2d95;stroke:#fff;stroke-width:1.6;stroke-linejoin:round}.uv-wish-code{display:inline-block;margin-top:5px;padding:2px 8px;font-size:11.5px;font-weight:700;letter-spacing:.6px;border-radius:12px 5px;border:1px solid rgba(255,179,71,.65);color:#ffcf8a;background:rgba(255,150,60,.14)}.uv-wish-var{margin:6px 0 0;font-size:13px;color:rgba(255,255,255,.74);line-height:1.45}.uv-wish-foot{display:flex;align-items:center;gap:10px;margin-top:11px;flex-wrap:wrap}.uv-wish-price{font-size:19px;font-weight:850}.uv-wish-strike{font-size:14px;color:rgba(255,255,255,.55);text-decoration:line-through}.uv-wish-add{margin-left:auto;height:42px;padding:0 16px;display:flex;align-items:center;gap:7px;font-size:14px;font-weight:800;font-family:Arial,sans-serif;color:#fff;border-radius:22px 9px;border:1.5px solid rgba(255,255,255,.55);background:linear-gradient(120deg,#ff7a1a,#ff2d95 58%,#7c3aed);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 10px 24px rgba(255,45,149,.3);cursor:pointer}.uv-wish-add svg{width:17px;height:17px;fill:none;stroke:#fff;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}.uv-wish-add.added{background:linear-gradient(140deg,rgba(46,204,113,.9),rgba(20,160,90,.7))}'+
'.uv-media-tabs{display:flex;justify-content:center;gap:8px;margin:2px 0 8px}'+
'.uv-media-tabs button{padding:6px 18px;border-radius:999px;border:1px solid #6d3fc4;background:transparent;color:#d9c8ff;font-size:13px;font-weight:600;cursor:pointer;font-family:Arial,sans-serif}'+
'.uv-media-tabs button.on{background:#f5b921;color:#241047;border-color:#f5b921}'+
'.uv-vid-swipe video{flex:0 0 100%;width:100%;aspect-ratio:3/4;object-fit:contain;scroll-snap-align:start;display:block;background:#f3e8ff}@media(min-width:760px){.uv-vid-swipe video{aspect-ratio:16/11}}'+
'html[data-uv-theme] body.uv-detail-v2 header,html[data-uv-theme] body.uv-detail-v2 nav,html[data-uv-theme] body.uv-detail-v2 footer,html[data-uv-theme] body.uv-detail-v2 #uvOneBackBar{display:none!important}'+
'body.uv-detail-v2 .uv-ind{padding:0 0 96px;max-width:980px}'+
'.uv-dtop{position:sticky;top:0;z-index:60;display:flex;gap:8px;align-items:center;padding:12px;width:100%;max-width:100%;box-sizing:border-box;background:rgba(18,0,43,.78);backdrop-filter:blur(12px)}'+
'.uv-dtop .uv-dicon{width:46px!important;height:46px!important;min-width:46px!important;max-width:46px!important;flex:0 0 46px!important}'+
'.uv-dicon{width:46px;height:46px;flex:0 0 46px;display:grid;place-items:center;border:1.5px solid rgba(255,255,255,.7);border-radius:28px 10px;background:linear-gradient(145deg,rgba(255,255,255,.30),rgba(255,255,255,.07));color:#fff;cursor:pointer;padding:0}'+
'.uv-dicon svg{width:24px;height:24px;fill:none;stroke:#fff;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}'+
'.uv-dsearch{position:relative;flex:1 1 0!important;min-width:0!important;height:46px;display:flex;align-items:center;gap:8px;padding:0 14px;box-sizing:border-box;border:1.5px solid rgba(255,255,255,.7);border-radius:28px 10px;background:linear-gradient(145deg,rgba(255,255,255,.30),rgba(255,255,255,.07));color:#e9d5ff;font:600 15px Arial}'+
'.uv-dsearch svg{flex:0 0 22px;width:22px;height:22px;fill:none;stroke:#fff;stroke-width:1.9;stroke-linecap:round}'+
'.uv-dsearch input{flex:1 1 0;width:100%;min-width:0;height:100%;border:0;outline:0;background:transparent;color:#fff;font:600 15px Arial;padding:0}'+
'.uv-dsearch input::placeholder{color:#e9d5ff;opacity:1}'+
'.uv-dsearch-results{position:absolute;left:0;right:0;top:calc(100% + 8px);z-index:80;max-height:min(62vh,520px);overflow:auto;border-radius:28px 12px;border:1.5px solid rgba(255,255,255,.65);background:rgba(24,2,52,.96);backdrop-filter:blur(14px);box-shadow:0 18px 44px rgba(0,0,0,.55);padding:6px}'+
'.uv-dsearch-results a{display:flex;align-items:center;gap:11px;padding:8px;border-radius:20px 8px;color:#fff;text-decoration:none}'+
'.uv-dsearch-results a:active,.uv-dsearch-results a:hover{background:rgba(255,255,255,.14)}'+
'.uv-dsearch-results img{width:46px;height:46px;flex:0 0 46px;object-fit:cover;border-radius:16px 6px;background:#fff}'+
'.uv-dsearch-results .t{flex:1;min-width:0}.uv-dsearch-results .t b{display:block;font:700 14px/1.25 Arial;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'.uv-dsearch-results .t .s{display:block;color:#d8b4fe;font:600 12px Arial;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'.uv-dsearch-results .p{font:800 14px Arial;color:#fbbf24;white-space:nowrap}'+
'.uv-dsearch-none{padding:16px 12px;color:#e9d5ff;font:600 14px Arial;text-align:center}'+
'.uv-dmedia{position:relative;margin:14px 14px 0}'+
'.uv-dside{position:absolute;right:14px;top:14px;display:flex;flex-direction:column;gap:10px;z-index:5}'+
'.uv-dside .uv-dicon{width:44px;height:44px;flex-basis:44px;background:linear-gradient(145deg,rgba(42,6,64,.82),rgba(18,0,43,.68));box-shadow:0 8px 22px rgba(0,0,0,.45)}'+
'.uv-dside button.saved svg{fill:#ef4444;stroke:#ef4444}'+
'body.uv-detail-v2 .uv-ind-swipe{border-radius:32px 12px}'+
'body.uv-detail-v2 .uv-ind-box,body.uv-detail-v2 .uv-rev{margin-left:14px;margin-right:14px;border-radius:32px 12px;background:linear-gradient(150deg,rgba(255,255,255,.26),rgba(255,255,255,.07));border:1.5px solid rgba(255,255,255,.6)}'+
'.uv-dbottom{position:fixed;left:0;right:0;bottom:0;z-index:60;display:flex;gap:10px;padding:12px calc(12px + env(safe-area-inset-right)) calc(12px + env(safe-area-inset-bottom)) calc(12px + env(safe-area-inset-left));background:rgba(18,0,43,.82);backdrop-filter:blur(12px)}'+
'.uv-dbottom button{flex:1;min-height:54px;border-radius:28px 10px;font:800 16px Arial;cursor:pointer;border:1.5px solid rgba(255,255,255,.75)}'+
'.uv-dbottom .uv-dadd{background:linear-gradient(145deg,rgba(255,255,255,.34),rgba(255,255,255,.09));color:#fff}'+
'.uv-dbottom .uv-dbuy{background:linear-gradient(180deg,#60a5fa,#1d4ed8);color:#fff}'+
'.uv-dbottom small{display:block;font-size:12px;font-weight:700}';
document.head.appendChild(css);
// Tap sound EVERY tap (link/image/View Details/background enga tap pannalum);
// swipe/scroll/drag-ku sound illa. Link navigation chinna delay: page maaruradhukku
// munnadi sound kekkanum (illana click sound page unload-la cut aagidum).
(function(){
 var actx=null,lastTapSnd=0,downX=0,downY=0,downT=0;
 function playTap(){
   var now=Date.now();if(now-lastTapSnd<200)return;lastTapSnd=now;
   try{
     actx=actx||new (window.AudioContext||window.webkitAudioContext)();
     if(actx.state==='suspended')actx.resume();
     var o=actx.createOscillator(),g=actx.createGain(),t0=actx.currentTime;
     o.type='sine';o.frequency.setValueAtTime(880,t0);o.frequency.exponentialRampToValueAtTime(520,t0+0.07);
     g.gain.setValueAtTime(0.25,t0);g.gain.exponentialRampToValueAtTime(0.001,t0+0.09);
     o.connect(g);g.connect(actx.destination);o.start(t0);o.stop(t0+0.1);
   }catch(err){}
 }
 document.addEventListener('pointerdown',function(e){downX=e.clientX;downY=e.clientY;downT=Date.now()},{passive:true,capture:true});
 document.addEventListener('pointerup',function(e){
   if(Math.abs(e.clientX-downX)>14||Math.abs(e.clientY-downY)>14)return; // swipe/drag = no sound
   if(Date.now()-downT>600)return; // long-press = no sound
   playTap();
 },{passive:true,capture:true});
 // Link tap: sound kekka 140ms delay-la navigate (ella link-um: image, View Details, menu...)
 document.addEventListener('click',function(e){
   if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
   var a=e.target.closest?e.target.closest('a[href]'):null;
   if(!a)return;
   var href=a.getAttribute('href')||'';
   if(!href||href.charAt(0)==='#'||/^(javascript:|mailto:|tel:|sms:)/i.test(href))return;
   if(a.target&&a.target!=='_self')return;
   if(a.hasAttribute('download'))return;
   e.preventDefault();
   playTap();
   setTimeout(function(){window.location.href=a.href},140);
 },true);
})();
// Image protection: right-click / touch-hold save menu disable (all Gift Store pages)
(function(){
 var st=document.createElement('style');
 st.textContent='img{-webkit-touch-callout:none!important;-webkit-user-select:none!important;user-select:none!important;-webkit-user-drag:none!important}';
 document.head.appendChild(st);
 document.addEventListener('contextmenu',function(e){e.preventDefault();return false},true);
 document.addEventListener('dragstart',function(e){if(e.target&&e.target.tagName==='IMG')e.preventDefault()},true);
 document.addEventListener('selectstart',function(e){if(e.target&&e.target.tagName==='IMG')e.preventDefault()},true);
 var lpTimer=null;
 document.addEventListener('touchstart',function(e){
   if(e.target&&e.target.tagName==='IMG'){lpTimer=setTimeout(function(){e.preventDefault()},450)}
 },{passive:true,capture:true});
 ['touchend','touchmove','touchcancel'].forEach(function(ev){document.addEventListener(ev,function(){if(lpTimer)clearTimeout(lpTimer)},{passive:true,capture:true})});
 document.querySelectorAll('img').forEach(function(im){im.draggable=false});
 new MutationObserver(function(){document.querySelectorAll('img:not([draggable="false"])').forEach(function(im){im.draggable=false})}).observe(document.documentElement,{childList:true,subtree:true});
})();

function detailHref(c,g,code){return 'gift-detail.html?cat='+c.slug+'&gift='+encodeURIComponent(g.id)+(code?'&code='+encodeURIComponent(code):'')}
function rewriteLinks(root){
 (root||document).querySelectorAll('a[href*="gift-detail.html?cat="]').forEach(function(a){
  try{var u=new URL(a.getAttribute('href'),location.href),slug=u.searchParams.get('cat'),code=u.searchParams.get('code'),c=bySlug[slug];if(!c)return;
  if(code){var hit=(codeMap[code.toUpperCase()]||[]).filter(function(x){return x.cat.slug==slug})[0]||(codeMap[code.toUpperCase()]||[])[0];
   if(hit){a.href=detailHref(hit.cat,hit.gift,hit.variant.code);
    var img=a.querySelector('img');if(img&&hit.variant.image)img.src=hit.variant.image;
    var sub=a.querySelector('small');if(sub)sub.textContent=hit.cat.name+' · '+hit.variant.code+(hit.variant.size?' · '+hit.variant.size:'');}}
  }catch(e){}
 });
}
rewriteLinks(document);
new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType==1)rewriteLinks(n.parentNode||document)})})}).observe(document.body,{childList:true,subtree:true});
function loadArr(k){try{var a=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}}
function normCustom(x){return{category:'Photo Frame',code:x.code||'FRAME',name:x.name||x.n||'Photo Frame',model:x.model||'',size:x.size||'',price:(x.price!=null?x.price:(x.p||0)),qty:(x.qty!=null?x.qty:(x.q||1)),img:x.img||''}}
function loadCustom(){return loadArr('uvGiftCustomV1').map(normCustom)}
function upiHref(amount,note){var u='upi://pay?pa=7010744548@okbizaxis&pn='+encodeURIComponent('UV Studio and Gifts')+'&cu=INR&tn='+encodeURIComponent(String(note||'UV Studio order').slice(0,78));if(amount)u+='&am='+amount;return u}
function fmtOrderId(yy,n){return 'UVGIFTS/'+yy+'/'+String(n).padStart(3,'0')}
function nextOrderId(){var yy=String(new Date().getFullYear()).slice(-2),st=null;try{st=JSON.parse(localStorage.getItem('uvOrderSeqV1')||'null')}catch(e){}if(!st||st.yy!==yy)st={yy:yy,n:0};st.n=(st.n||0)+1;try{localStorage.setItem('uvOrderSeqV1',JSON.stringify(st))}catch(e){}return fmtOrderId(yy,st.n)}
function fmtDT(ts){if(!ts)return '—';var d=new Date(ts);return d.toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})+', '+d.toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit',hour12:true})}
function payStatusText(snap){if(!snap)return 'PAYMENT PENDING';if(snap.paymentStatus=='full')return 'FULLY PAID '+inr(snap.total);if(snap.paymentStatus=='advance')return 'ADVANCE RECEIVED '+inr(snap.paidAmount||0);return 'PAYMENT PENDING'}
window.UV_FORMAT_ORDER_ID=fmtOrderId;
var UV_STATUS_URL=window.UV_ORDER_STATUS_URL||window.UV_ORDER_ALERT_URL||'https://script.google.com/macros/s/AKfycbzJW9amuxEKKcpqt694dcvu5KIXCPzCVrX6A9ZHbHggwa_0ck8fz4lb6TCwsCItNn29/exec';
function uvJsonp(params,timeoutMs){var q=Object.keys(params).map(function(k){return k+'='+encodeURIComponent(params[k])}).join('&');var url=UV_STATUS_URL+(UV_STATUS_URL.indexOf('?')>=0?'&':'?')+q;function viaScript(){return new Promise(function(resolve){var cb='uvCb'+Date.now()+Math.floor(Math.random()*1e6);var done=false;var sc=document.createElement('script');function fin(v){if(done)return;done=true;try{delete window[cb]}catch(e){window[cb]=undefined}if(sc.parentNode)sc.parentNode.removeChild(sc);resolve(v)}window[cb]=function(v){fin(v)};sc.onerror=function(){fin(null)};setTimeout(function(){fin(null)},timeoutMs||15000);sc.src=url+'&callback='+cb;document.head.appendChild(sc)})}if(!window.fetch)return viaScript();var ctrl=(window.AbortController?new AbortController():null);var timer=ctrl?setTimeout(function(){try{ctrl.abort()}catch(e){}},timeoutMs||15000):null;return fetch(url,{method:'GET',credentials:'omit',cache:'no-store',signal:ctrl?ctrl.signal:undefined}).then(function(r){if(timer)clearTimeout(timer);return r.text()}).then(function(t){try{return JSON.parse(t)}catch(e){return viaScript()}}).catch(function(){if(timer)clearTimeout(timer);return viaScript()})}/* Desktop fix: fetch with credentials:'omit' so a signed-in Google account in desktop Chrome cannot divert the Apps Script reply to a login page (JSONP script-tag sent cookies and timed out). JSONP kept as fallback. */
function uvFetchStatus(snap,apply){if(!snap||!snap.orderId)return;uvJsonp({action:'status',orderId:snap.orderId,token:snap.receiptToken||''}).then(function(st){if(st&&st.ok&&st.paymentStatus){snap.paymentStatus=st.paymentStatus;snap.paidAmount=st.paidAmount||0;snap.balance=(st.balance!=null?st.balance:snap.total-snap.paidAmount);snap.paymentDateTime=st.paymentDateTime||snap.paymentDateTime;if(st.customer&&(st.customer.name||st.customer.whatsapp)){snap.customer={name:st.customer.name||(snap.customer&&snap.customer.name)||'',whatsapp:st.customer.whatsapp||(snap.customer&&snap.customer.whatsapp)||''}}if(st.total)snap.total=st.total;if(st.orderDateTime)snap.orderDateTime=st.orderDateTime;if(st.details){try{var _d=typeof st.details=='string'?JSON.parse(st.details):st.details;if(_d){if(_d.code)snap.code=_d.code;if(_d.items&&_d.items.length)snap.items=_d.items;if(_d.lines)snap.lines=_d.lines;if(_d.itemName)snap.itemName=_d.itemName;if(_d.orderDateTime)snap.orderDateTime=_d.orderDateTime}}catch(e){}}if((!snap.items||!snap.items.length)&&st.items&&st.items.length){snap.lines=st.items;snap.itemName=st.items.join('; ');if(!snap.code||snap.code=='—')snap.code='—'}try{localStorage.setItem('uvReceiptV1',JSON.stringify(snap));if(localStorage.getItem('uvThanksV1'))localStorage.setItem('uvThanksV1',JSON.stringify(snap))}catch(e){}if(apply)apply(st)}})}
function uvReceiptLink(snap,absolute){
  var base=(absolute?'https://uvstudiogifts.github.io/gifts/':'')+'order-receipt.html';
  if(!snap||!snap.orderId)return base;
  var m=String(snap.orderId).match(/UVGIFTS\/(\d{2})\/(\d{3})/);
  if(m)return base+'?r='+m[1]+m[2];
  return base+'?oid='+encodeURIComponent(snap.orderId);
}
function uvDecodeReceiptData(d){
  try{var b=String(d).replace(/-/g,'+').replace(/_/g,'/');while(b.length%4)b+='=';return JSON.parse(decodeURIComponent(escape(atob(b))))}catch(e){return null}
}
function uvShareWaHref(snap){
  return 'https://wa.me/917010744548?text='+encodeURIComponent('Hi UV Studio, I have paid for '+(snap.orderId?('Order ID '+snap.orderId):'my order')+' ('+(snap.code||'')+') Total '+inr(snap.total)+'. Sharing my payment screenshot. Please verify.');
}
function uvSendOrderBeacon(clientId,total,lines,nowTs,details){try{var body=JSON.stringify({type:'cart-order',clientId:clientId,paymentStatus:'pending',total:total,items:lines,details:details||null,ts:new Date(nowTs||Date.now()).toISOString()});var url=window.UV_ORDER_ALERT_URL||UV_STATUS_URL;if(navigator.sendBeacon&&navigator.sendBeacon(url,new Blob([body],{type:'text/plain'})))return true;fetch(url,{method:'POST',mode:'no-cors',keepalive:true,headers:{'Content-Type':'text/plain'},body:body}).catch(function(){});return true}catch(e){return false}}
// INSTANT Order ID: checkout page open aagum bodhe background-la ID reserve
// aagidum (customer name/WhatsApp type pandra nerathula). Confirm tap panna
// ID ready — 'generating' wait illa. Reserve fail/old script-naalum Pay
// buttons udane enable, ID vandhadhum ella edathulayum update aagum.
var uvSyncBusy={},uvSyncWaiters={};
function uvSaveSnap(snap){try{localStorage.setItem('uvReceiptV1',JSON.stringify(snap));if(localStorage.getItem('uvThanksV1'))localStorage.setItem('uvThanksV1',JSON.stringify(snap))}catch(e){}}
function uvReserveLoad(){try{var r=JSON.parse(localStorage.getItem('uvReserveV1')||'null');if(r&&r.clientId&&Date.now()-(r.ts||0)<25*60*1000)return r}catch(e){}return null}
function uvReserveSave(r){try{localStorage.setItem('uvReserveV1',JSON.stringify(r))}catch(e){}}
function uvReserveClear(){try{localStorage.removeItem('uvReserveV1')}catch(e){}}
var uvReservePromise=null;
function uvStartReserve(fingerprint){
 var r=uvReserveLoad();
 if(r&&r.fingerprint!==fingerprint){r=null;uvReserveClear()}
 if(!r){r={clientId:'c'+Date.now()+Math.floor(Math.random()*1e9),orderId:null,fingerprint:fingerprint,ts:Date.now()};uvReserveSave(r)}
 if(r.orderId)return Promise.resolve(r);
 if(uvReservePromise)return uvReservePromise;
 // action=reserve: v11 script ID mattum reserve pannum, alert anupaadhu.
 // Pazhaya script-na response varadhu, silent-a fail aagum (alert varadhu).
 uvReservePromise=uvJsonp({action:'reserve',clientId:r.clientId},20000).then(function(res){
  uvReservePromise=null;
  if(res&&res.ok&&res.orderId){r.orderId=res.orderId;r.ts=Date.now();
   var cur=uvReserveLoad();if(cur&&cur.clientId===r.clientId)uvReserveSave(r)}
  return r;
 });
 return uvReservePromise;
}
function uvAdoptOrderId(snap,orderId){
 if(!snap||!orderId)return false;
 var changed=snap.orderId!==orderId||!snap.serverConfirmed;
 snap.orderId=orderId;snap.serverConfirmed=true;uvSaveSnap(snap);
 if(typeof uvFillThanks=='function')uvFillThanks(snap);
 return changed;
}
function uvSyncOrderId(snap,onDone,onId){
 if(!snap||!snap.clientId){if(onDone)onDone(snap);return Promise.resolve(snap)}
 if(snap.serverConfirmed&&snap.orderId){if(onDone)onDone(snap);return Promise.resolve(snap)}
 var key=snap.clientId;
 if(uvSyncBusy[key]){if(onDone)(uvSyncWaiters[key]=uvSyncWaiters[key]||[]).push(onDone);return uvSyncBusy[key]}
 var prom=new Promise(function(resolve){
  var finished=false,launched=0,idKnown=false;
  function adopt(id){if(!id||idKnown)return;idKnown=true;uvAdoptOrderId(snap,id);if(onId)try{onId(snap)}catch(e){}}
  // Reserve request in-flight irundha, adhu return panna ID-a udane popup/
  // receipt-la kaatidu — create response-kaga wait panna vendaam.
  var _rl=uvReserveLoad();if(_rl&&_rl.clientId===snap.clientId&&_rl.orderId)adopt(_rl.orderId);
  if(uvReservePromise)uvReservePromise.then(function(r){if(r&&r.clientId===snap.clientId)adopt(r.orderId)});
  var _poll=setInterval(function(){if(finished){clearInterval(_poll);return}
   var rr=uvReserveLoad();if(rr&&rr.clientId===snap.clientId&&rr.orderId)adopt(rr.orderId);
   if(idKnown)clearInterval(_poll)},700);
  setTimeout(function(){clearInterval(_poll)},25000);
  function finish(){if(finished)return;finished=true;delete uvSyncBusy[key];var w=uvSyncWaiters[key]||[];delete uvSyncWaiters[key];w.forEach(function(f){try{f(snap)}catch(e){}});if(onDone)try{onDone(snap)}catch(e){}resolve(snap)}
  var slimItems=(snap.items||[]).map(function(x){return{category:x.category,code:x.code,name:x.name,model:x.model||'',size:x.size||'',price:x.price,qty:x.qty||1}});
  var det={code:snap.code,itemName:snap.itemName,items:slimItems,lines:snap.lines||[],orderDateTime:snap.orderDateTime||snap.confirmedAt,customer:snap.customer||null};
  function attempt(){
   if(finished||launched>=6)return;launched++;
   uvJsonp({action:'create',clientId:snap.clientId,total:snap.total,items:(snap.lines||[]).join('\n'),details:JSON.stringify(det)},12000).then(function(res){
    if(finished)return;
    if(res&&res.ok&&res.orderId){adopt(res.orderId);
     try{uvSendOrderBeacon(snap.clientId,snap.total,snap.lines||[snap.itemName||snap.code],snap.confirmedAt,det)}catch(e){}
     finish();return}
    if(launched<6)setTimeout(attempt,1200);else finish();
   });
  }
  // Race: mudhal request slow-na 2.5s / 5s-la parallel retry (same clientId
  // dedupe, duplicate order/alert varadhu). Edhu first varudho adhu ID.
  attempt();setTimeout(attempt,2500);setTimeout(attempt,5000);
 });
 uvSyncBusy[key]=prom;return prom;
}
function uvBeaconIfUnsynced(snap){
 if(!snap||snap.serverConfirmed||!snap.clientId)return;
 uvSendOrderBeacon(snap.clientId,snap.total,snap.lines||[snap.itemName||snap.code],snap.confirmedAt,{code:snap.code,itemName:snap.itemName,items:snap.items||[],lines:snap.lines||[],orderDateTime:snap.orderDateTime||snap.confirmedAt,customer:snap.customer||null});
}

function storeItem(key,c,g,v,extra){
 extra=extra||{};var model=extra.model||v.label,img=extra.img||v.image||g.images[0];
 var a=loadArr(key),name=g.name;
 var ex=a.filter(function(x){return x.code==v.code&&x.category==c.name&&(x.size||'')==(v.size||'')&&(x.model||'')==model})[0];
 if(ex){if(key=='uvGiftCartV1')ex.qty=(ex.qty||1)+1;ex.img=img;}
 else a.push({category:c.name,catSlug:c.slug,giftId:g.id,code:v.code,name:name,model:model,size:v.size||'',price:v.price,strike:v.strike,courier:v.courier,qty:1,img:img});
 localStorage.setItem(key,JSON.stringify(a));return a;
}

var HEART_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.7C6.4 17 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7.1-9 10.8z"/></svg>';
function isGiftSaved(c,g){return loadArr('uvGiftFavV1').some(function(x){return x.giftId==g.id&&(x.catSlug==c.slug||x.category==c.name)})}
function toggleGiftSaved(c,g,v){
 if(isGiftSaved(c,g)){var a=loadArr('uvGiftFavV1').filter(function(x){return !(x.giftId==g.id&&(x.catSlug==c.slug||x.category==c.name))});localStorage.setItem('uvGiftFavV1',JSON.stringify(a));return false}
 storeItem('uvGiftFavV1',c,g,v);return true;
}
function shareGift(c,g,v){
 var url='https://uvstudiogifts.github.io/gifts/share/'+encodeURIComponent(v.code)+'.html';
 var text=g.name+' ('+v.code+') - '+inr(v.price)+' | UV Studio & Gifts';
 if(navigator.share){navigator.share({title:g.name+' | UV Studio & Gifts',text:text,url:url}).catch(function(){});return}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text+'\n'+url).then(function(){toast2('Gift link copied')},function(){toast2(url)})}
 else toast2(url);
}
var page=location.pathname.split('/').pop();
if(page=='gift-detail.html'){
 var q=new URLSearchParams(location.search),cat=bySlug[q.get('cat')];
 if(cat){
  var main=document.querySelector('main');if(main)main.style.display='none';
  var old=document.getElementById('detailView');if(old)old.remove();
  var host=document.createElement('div');host.className='uv-ind';host.id='uvIndividual';
  var ft=document.querySelector('footer');if(ft)ft.parentNode.insertBefore(host,ft);else document.body.appendChild(host);
  var giftId=q.get('gift'),code=q.get('code'),gift=null,variantIndex=0;
  if(giftId)gift=cat.gifts.filter(function(g){return g.id==giftId})[0];
  if(!gift&&code){var hit=(codeMap[code.toUpperCase()]||[]).filter(function(x){return x.cat.slug==cat.slug})[0];if(hit){gift=hit.gift;variantIndex=hit.index}}
  if(gift&&code){var vi=gift.variants.findIndex(function(v){return v.code.toUpperCase()==code.toUpperCase()});if(vi>=0)variantIndex=vi}
  if(!gift){
   document.title=cat.name+' — Individual Gifts | UV Studio & Gifts';
   host.innerHTML='<div class="uv-ind-bar"><a class="uv-ind-back" href="gifts.html" aria-label="Back">‹</a><div><h2>'+esc(cat.name)+'</h2><p>'+cat.gifts.length+' individual gifts · tap a gift to view details</p></div></div>'
   +'<div class="uv-ind-grid">'+cat.gifts.map(function(g){
     var prices=g.variants.map(function(v){return v.price}),min=Math.min.apply(null,prices),v0=g.variants[prices.indexOf(min)];
     var codes=g.variants.map(function(v){return v.code}).filter(function(x,i,a){return a.indexOf(x)==i});
     var saved=isGiftSaved(cat,g);return '<div class="uv-ind-card"><a class="uv-ind-cardlink" href="'+detailHref(cat,g)+'"><span class="uv-ind-imgwrap"><img loading="lazy" src="'+esc(g.images[0])+'" alt="'+esc(g.name)+'"></span><div class="bd"><span class="uv-ind-code">'+esc(codes.length>1?codes[0]+' – '+codes[codes.length-1]:codes[0])+'</span><h3>'+esc(g.name)+'</h3><div class="meta">'+(g.variants.length>1?g.variants.length+' '+(g.dropdown||'options').toLowerCase()+' options':'')+(v0.size?'<br>'+esc(v0.size):'')+'</div><div class="uv-ind-price">'+(prices.length>1&&Math.max.apply(null,prices)!=min?'From ':'')+inr(min)+'<s>'+inr(v0.strike)+'</s></div><span class="uv-ind-view">View Details</span></div></a><button type="button" class="uv-ind-save'+(saved?' saved':'')+'" data-save-gift="'+esc(g.id)+'" aria-label="'+(saved?'Remove from Wishlist':'Save to Wishlist')+'" title="'+(saved?'Saved':'Save')+'">'+HEART_SVG+'</button></div>'}).join('')+'</div>';
   host.querySelectorAll('[data-save-gift]').forEach(function(btn){btn.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var g=cat.gifts.filter(function(x){return x.id==btn.getAttribute('data-save-gift')})[0];if(!g)return;var pr=g.variants.map(function(v){return v.price});var v0=g.variants[pr.indexOf(Math.min.apply(null,pr))];var nowSaved=toggleGiftSaved(cat,g,v0);btn.classList.toggle('saved',nowSaved);btn.setAttribute('aria-label',nowSaved?'Remove from Wishlist':'Save to Wishlist');toast2(nowSaved?'Saved to Wishlist':'Removed from Wishlist')})});
  }else{
   document.title=gift.name+' | '+cat.name+' | UV Studio & Gifts';
   host.classList.add('uv-ind-detail');document.body.classList.add('uv-detail-v2');
   var giftVideos=GIFT_VIDEOS[gift.id]||[];
   var backOcc=q.get('occ'),backHref=(['her','him','anniversary','birthday'].indexOf(backOcc)>-1?'gifts.html?occ='+encodeURIComponent(backOcc)+'&v=occ1&cat='+encodeURIComponent(cat.slug)+'&gift='+encodeURIComponent(gift.id):'gifts.html?cat='+encodeURIComponent(cat.slug)+'&gift='+encodeURIComponent(gift.id));
    host.innerHTML='<div class="uv-dtop"><a class="uv-dicon" href="'+backHref+'" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></a><div class="uv-dsearch"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg><input type="search" id="uvDetailSearch" placeholder="Search for gift" aria-label="Search for gift" autocomplete="off" enterkeyhint="search"><div class="uv-dsearch-results" id="uvDetailSearchResults" hidden></div></div><a class="uv-dicon" href="cart.html" aria-label="Cart"><svg viewBox="0 0 24 24"><path d="M3 4h2l2.4 12.2a1.5 1.5 0 0 0 1.5 1.2h8.9a1.5 1.5 0 0 0 1.5-1.2L21 8H6"/><circle cx="10" cy="21" r="1"/><circle cx="18" cy="21" r="1"/></svg></a></div>'
   +'<div class="uv-dmedia"><div class="uv-dside"><button type="button" class="uv-dicon" id="uvIndWish" aria-label="Save to Wishlist">'+HEART_SVG+'</button><button type="button" class="uv-dicon" id="uvIndShare" aria-label="Share this gift"><svg viewBox="0 0 24 24"><path d="M21 3L10.5 13.5"/><path d="M21 3l-6.8 18-3.7-7.5L3 9.8z"/></svg></button></div><div class="uv-ind-swipe" id="uvIndSwipe">'+gift.images.map(function(im,i){return '<img '+(i?'loading="lazy"':'')+' src="'+esc(im)+'" alt="'+esc(gift.name)+' image '+(i+1)+'">'}).join('')+'</div>'
   +(giftVideos.length?'<div class="uv-ind-swipe uv-vid-swipe" id="uvVidSwipe" style="display:none">'+giftVideos.map(function(src,i){var poster=(src.indexOf('mdf-clock-heart-shape')>=0?(gift.images[1]||gift.images[0]):gift.images[0])||'';var label=(src.indexOf('mdf-clock-heart-shape')>=0?'MDF Heart Shape Wall Clock':gift.name);return '<video controls playsinline preload="none" poster="'+esc(poster)+'" data-src="'+esc(src)+'" aria-label="'+esc(label)+' video '+(i+1)+'"></video>'}).join('')+'</div>':'')
   +(gift.images.length>1?'<div class="uv-ind-dots" id="uvIndDots">'+gift.images.map(function(_,i){return '<i class="'+(i==0?'on':'')+'"></i>'}).join('')+'</div>':'')
   +(giftVideos.length>1?'<div class="uv-ind-dots" id="uvVidDots" style="display:none">'+giftVideos.map(function(_,i){return '<i class="'+(i==0?'on':'')+'"></i>'}).join('')+'</div>':'')
   +(giftVideos.length?'<div class="uv-media-tabs"'+(gift.images.length>1?'':' style="margin-top:12px"')+'><button type="button" id="uvTabImages" class="on" aria-pressed="true">Images</button><button type="button" id="uvTabVideo" aria-pressed="false">Video</button></div>':'')
   +'</div><p class="uv-ind-note">Note: Product images may vary slightly due to photography lighting.</p>'
   +'<div class="uv-ind-box"><span class="uv-ind-code" id="uvIndCode"></span><h3>'+esc(gift.name)+'</h3>'
   +(gift.variants.length>1?'<div class="uv-var-head"><span class="k">'+varKind(gift)+':</span><span class="v" id="uvVarName"></span></div><div class="uv-var-swipe" id="uvVarSwipe">'+gift.variants.map(function(v,i){return '<button type="button" class="uv-var-card" data-var="'+i+'" aria-pressed="false"><span class="t">'+esc(varTitle(gift,v))+'</span><span class="p">'+inr(v.price)+'<s>'+inr(v.strike)+'</s></span></button>'}).join('')+'</div>':'')
   +'<div class="uv-ind-bigprice" id="uvIndPrice"></div><p class="uv-ind-note" style="text-align:left">Courier Charges extra · Designing Charges extra</p>'
   +'</div><div class="uv-dbottom"><button type="button" class="uv-dadd" id="uvIndAdd">Add to Cart</button><button type="button" class="uv-dbuy" id="uvIndOrder">Buy Now<small id="uvBuyPrice"></small></button></div>';
   (function(){
     var inp=document.getElementById('uvDetailSearch'),box=document.getElementById('uvDetailSearchResults');
     if(!inp||!box)return;
     function hide(){box.hidden=true;box.innerHTML=''}
     function find(q){
       q=q.trim().toLowerCase();if(!q)return[];
       var exact=codeMap[q.toUpperCase()]||[],out=[],seen={};
       exact.forEach(function(x){var k=x.cat.slug+'/'+x.gift.id;if(!seen[k]){seen[k]=1;out.push({cat:x.cat,gift:x.gift,code:x.variant.code,price:x.variant.price})}});
       D.categories.forEach(function(c){c.gifts.forEach(function(g){
         if(out.length>=14)return;
         var k=c.slug+'/'+g.id;if(seen[k])return;
         var codes=g.variants.map(function(v){return v.code.toLowerCase()}).join(' ');
         if(g.name.toLowerCase().indexOf(q)>=0||c.name.toLowerCase().indexOf(q)>=0||codes.indexOf(q)>=0){
           seen[k]=1;var v0=g.variants[0];
           g.variants.forEach(function(v){if(v.price<v0.price)v0=v});
           out.push({cat:c,gift:g,code:v0.code,price:v0.price});
         }
       })});
       return out.slice(0,14);
     }
     function render(){
       var q=inp.value.trim();
       if(!q){hide();return}
       var hits=find(q);
       box.innerHTML=hits.length?hits.map(function(h){
         return '<a href="'+detailHref(h.cat,h.gift,h.code)+'"><img loading="lazy" src="'+esc(h.gift.images[0]||'')+'" alt=""><span class="t"><b>'+esc(h.gift.name)+'</b><span class="s">'+esc(h.code)+' \u00b7 '+esc(h.cat.name)+'</span></span><span class="p">'+inr(h.price)+'</span></a>';
       }).join(''):'<div class="uv-dsearch-none">No gifts found</div>';
       box.hidden=false;
     }
     inp.addEventListener('input',render);
     inp.addEventListener('focus',render);
     inp.addEventListener('keydown',function(e){
       if(e.key==='Escape'){hide();inp.blur()}
       if(e.key==='Enter'){e.preventDefault();var hits=find(inp.value);if(hits.length)location.href=detailHref(hits[0].cat,hits[0].gift,hits[0].code)}
     });
     document.addEventListener('click',function(e){if(!e.target.closest||!e.target.closest('.uv-dsearch'))hide()});
   })();
   var selIdx=variantIndex,sw=document.getElementById('uvIndSwipe'),programmatic=false,viewIdx=0,syncGiftVideos=null;
   uvMouseSwipe(sw);uvMouseSwipe(document.getElementById('uvVidSwipe'));uvMouseSwipe(document.getElementById('uvVarSwipe'));
   function cur(){return gift.variants[selIdx]||gift.variants[0]}
   function swipeExtra(){
     var v=cur(),im=gift.images[viewIdx];
     if(!im||im==v.image)return null;
     var colourGifts=['4-frames-collage','5-frames-collage','tree-frames-collage','metalic-frames'];
     if(gift.variants.length>1&&colourGifts.indexOf(gift.id)<0)return null;
     var m=im.split('/').pop().replace(/\.webp$/,'').match(/-(black|gold|white|brown|silver|copper)$/i);
     if(!m)return null;
     var colour=m[1].charAt(0).toUpperCase()+m[1].slice(1).toLowerCase();
     return{img:im,model:(gift.id=='metalic-frames'?'Metalic Frames - '+colour+' Colour':v.label+' - '+colour+' Colour')};
   }
   function show(scroll){
     var v=cur();document.getElementById('uvIndCode').textContent=v.code;
     var vn=document.getElementById('uvVarName');if(vn)vn.textContent=varTitle(gift,v);
     document.querySelectorAll('.uv-var-card').forEach(function(card,i){var on=i==selIdx;card.classList.toggle('on',on);card.setAttribute('aria-pressed',on?'true':'false')});
     var bp=document.getElementById('uvBuyPrice');if(bp)bp.textContent='at '+inr(v.price);document.getElementById('uvIndPrice').innerHTML='<b>'+inr(v.price)+'</b><s>'+inr(v.strike)+'</s><span>'+esc(v.code)+(v.size?' · '+esc(v.size):'')+'</span>';
     if(syncGiftVideos)syncGiftVideos();
     if(scroll!==false&&v.image){var idx=gift.images.indexOf(v.image);if(idx>=0){viewIdx=idx;programmatic=true;sw.scrollTo({left:idx*sw.clientWidth,behavior:'smooth'});setTimeout(function(){programmatic=false},650)}}
   }
   document.querySelectorAll('.uv-var-card').forEach(function(card){card.addEventListener('click',function(){selIdx=+card.getAttribute('data-var');show(true);card.scrollIntoView({behavior:'smooth',inline:'nearest',block:'nearest'})})});
   (function(){var row=document.getElementById('uvVarSwipe'),card=row&&row.querySelectorAll('.uv-var-card')[selIdx];if(row&&card)setTimeout(function(){row.scrollTo({left:Math.max(0,card.offsetLeft-14),behavior:'auto'})},60)})();
   show(true);
   var scrollTimer;
   sw.addEventListener('scroll',function(){
     var i=Math.round(sw.scrollLeft/Math.max(1,sw.clientWidth));viewIdx=Math.max(0,Math.min(gift.images.length-1,i));
     document.querySelectorAll('#uvIndDots i').forEach(function(d,j){d.className=j==i?'on':''});
     if(programmatic||gift.variants.length<2)return;clearTimeout(scrollTimer);
     scrollTimer=setTimeout(function(){
       var im=gift.images[i],matches=gift.variants.map(function(v,j){return v.image==im?j:-1}).filter(function(j){return j>=0});
       if(matches.length&&matches.indexOf(selIdx)<0){selIdx=matches[0];show(false);var row=document.getElementById('uvVarSwipe'),card=row&&row.querySelectorAll('.uv-var-card')[selIdx];if(row&&card)row.scrollTo({left:Math.max(0,card.offsetLeft-14),behavior:'smooth'})}
     },220);
   });

   // Gift photo zoom viewer: tap photo -> fullscreen, pinch / double-tap zoom, drag pan. No download button/menu.
   (function(){
     var zs=document.createElement('style');
     zs.textContent='.uv-zoom-mask{position:fixed;inset:0;z-index:9999;background:rgba(10,0,20,.96);display:none;align-items:center;justify-content:center;overflow:hidden;touch-action:none}.uv-zoom-mask.on{display:flex}.uv-zoom-mask img{max-width:100%;max-height:100%;object-fit:contain;transform-origin:center center;will-change:transform;-webkit-touch-callout:none;user-select:none}.uv-zoom-close{position:absolute;top:16px;right:16px;width:52px;height:52px;border-radius:50%;border:1.5px solid #f59e0b;background:#1e0433;color:#fbbf24;font-size:28px;z-index:10;cursor:pointer;pointer-events:auto;touch-action:manipulation}.uv-zoom-hint{position:absolute;bottom:22px;left:50%;transform:translateX(-50%);color:#fde68a;background:rgba(30,4,51,.85);border:1px solid rgba(245,158,11,.6);padding:8px 16px;border-radius:999px;font:700 13px Arial;white-space:nowrap;pointer-events:none;z-index:3}.uv-ind-swipe img{cursor:zoom-in}';
     document.head.appendChild(zs);
     var mask=document.createElement('div');mask.className='uv-zoom-mask';
     mask.innerHTML='<button type="button" class="uv-zoom-close" aria-label="Close">×</button><img alt=""><div class="uv-zoom-hint">Pinch or double-tap to zoom</div>';
     document.body.appendChild(mask);
     var zim=mask.querySelector('img'),scale=1,tx=0,ty=0,pointers={},lastTap=0,startDist=0,startScale=1,startX=0,startY=0,startTx=0,startTy=0;
     function apply(){zim.style.transform='translate('+tx+'px,'+ty+'px) scale('+scale+')'}
     function reset(){scale=1;tx=0;ty=0;apply()}
     function openZoom(src){zim.src=src;zim.draggable=false;reset();mask.classList.add('on');document.body.style.overflow='hidden'}
     function closeZoom(){mask.classList.remove('on');document.body.style.overflow='';reset()}
     var zclose=mask.querySelector('.uv-zoom-close');
     zclose.addEventListener('pointerdown',function(e){e.stopPropagation()});
     zclose.addEventListener('click',function(e){e.stopPropagation();closeZoom()});
     document.addEventListener('keydown',function(e){if(e.key==='Escape'&&mask.classList.contains('on'))closeZoom()});
     mask.addEventListener('contextmenu',function(e){e.preventDefault()});
     mask.addEventListener('pointerdown',function(e){if(e.target.closest&&e.target.closest('.uv-zoom-close'))return;try{mask.setPointerCapture(e.pointerId)}catch(err){}pointers[e.pointerId]={x:e.clientX,y:e.clientY};
       var pts=Object.values(pointers);
       if(pts.length===2){startDist=Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y);startScale=scale}
       else{startX=e.clientX;startY=e.clientY;startTx=tx;startTy=ty;
         var now=Date.now();if(now-lastTap<320){scale=scale>1?1:2.5;if(scale===1){tx=0;ty=0}apply()}lastTap=now}
     });
     mask.addEventListener('pointermove',function(e){if(!pointers[e.pointerId])return;pointers[e.pointerId]={x:e.clientX,y:e.clientY};var pts=Object.values(pointers);
       if(pts.length===2&&startDist){scale=Math.max(1,Math.min(5,startScale*Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y)/startDist));apply()}
       else if(pts.length===1&&scale>1){tx=startTx+(e.clientX-startX);ty=startTy+(e.clientY-startY);apply()}
     });
     ['pointerup','pointercancel'].forEach(function(ev){mask.addEventListener(ev,function(e){delete pointers[e.pointerId]})});
     mask.addEventListener('wheel',function(e){e.preventDefault();scale=Math.max(1,Math.min(5,scale+(e.deltaY<0?.25:-.25)));if(scale===1){tx=0;ty=0}apply()},{passive:false});
     var downX=0,downY=0;
     sw.addEventListener('pointerdown',function(e){downX=e.clientX;downY=e.clientY});
     sw.addEventListener('click',function(e){if(Math.abs(e.clientX-downX)>12||Math.abs(e.clientY-downY)>12)return;var im=e.target.closest('img');if(im)openZoom(im.currentSrc||im.src)});
     var note=host.querySelector('.uv-ind-note');if(note)note.textContent='Tap photo to zoom · Note: Product images may vary slightly due to photography lighting.';
   })();
   // Gift videos: Images | Video pills above the note (demo v2 style).
   // Video files load only on first Video tap (data-src -> src); back to
   // Images pauses every video. Photo zoom stays Images-view only.
   // MWC005 has its own separate heart-shape video: selecting that size
   // shows only that video; round sizes show only the round-clock videos.
   (function(){
     if(!giftVideos.length)return;
     var vsw=document.getElementById('uvVidSwipe'),vids=vsw?Array.prototype.slice.call(vsw.querySelectorAll('video')):[];
     var bImg=document.getElementById('uvTabImages'),bVid=document.getElementById('uvTabVideo');
     var iDots=document.getElementById('uvIndDots'),vDots=document.getElementById('uvVidDots');
     var tabs=bImg?bImg.parentNode:null,vidLoaded=false,vidIdx=0,videoOpen=false,activeIdx=[];
     function activeVideoIndexes(){
       if(gift.id=='mdf-wall-clock'){
         return cur().code=='MWC005'?[2]:[0,1];
       }
       return giftVideos.map(function(_,i){return i});
     }
     function loadActiveVideos(){
       activeIdx.forEach(function(i){var v=vids[i];if(v&&!v.getAttribute('src'))v.setAttribute('src',v.getAttribute('data-src'))});
     }
     function updateVideoDots(){
       if(!vDots)return;
       var dots=vDots.querySelectorAll('i');
       dots.forEach(function(d,i){
         var pos=activeIdx.indexOf(i);
         d.style.display=pos>=0?'':'none';
         d.className=i==vidIdx?'on':'';
       });
       vDots.style.display=(videoOpen&&activeIdx.length>1)?'':'none';
     }
     function setTabs(video){
       bImg.classList.toggle('on',!video);bVid.classList.toggle('on',video);
       bImg.setAttribute('aria-pressed',video?'false':'true');
       bVid.setAttribute('aria-pressed',video?'true':'false');
       if(tabs)tabs.style.marginTop=((video?(activeIdx.length>1?vDots:null):iDots)?'2px':'12px');
     }
     syncGiftVideos=function(){
       activeIdx=activeVideoIndexes();
       vidIdx=activeIdx[0];
       vids.forEach(function(v,i){
         var on=activeIdx.indexOf(i)>=0;
         v.style.display=on?'':'none';
         if(!on){try{v.pause()}catch(e){}}
       });
       if(vsw)vsw.scrollLeft=0;
       updateVideoDots();
       if(videoOpen){
         vidLoaded=true;loadActiveVideos();setTabs(true);
         var v=vids[vidIdx];
         if(v&&v.paused){var p=v.play();if(p&&p.catch)p.catch(function(){})}
       }
     };
     function showImages(){
       videoOpen=false;
       vids.forEach(function(v){try{v.pause()}catch(e){}});
       if(vsw)vsw.style.display='none';sw.style.display='';
       if(iDots)iDots.style.display='';updateVideoDots();
       setTabs(false);
       programmatic=true;sw.scrollTo({left:viewIdx*sw.clientWidth,behavior:'auto'});
       setTimeout(function(){programmatic=false},80);
     }
     function showVideo(){
       videoOpen=true;
       sw.style.display='none';if(vsw)vsw.style.display='';
       if(iDots)iDots.style.display='none';updateVideoDots();
       setTabs(true);
       if(vsw)vsw.scrollLeft=0;
       vidIdx=activeIdx[0];
       updateVideoDots();
       vidLoaded=true;loadActiveVideos();
       var v=vids[vidIdx]||vids[0];
       if(v&&v.paused){var p=v.play();if(p&&p.catch)p.catch(function(){})}
     }
     bImg.addEventListener('click',showImages);
     bVid.addEventListener('click',showVideo);
     if(vsw)vsw.addEventListener('scroll',function(){
       var pos=Math.round(vsw.scrollLeft/Math.max(1,vsw.clientWidth));
       pos=Math.max(0,Math.min(activeIdx.length-1,pos));
       vidIdx=activeIdx[pos];
       updateVideoDots();
     });
     vids.forEach(function(v){v.addEventListener('play',function(){vids.forEach(function(o){if(o!==v){try{o.pause()}catch(e){}}})})});
     // 2+ videos: native video controls swallow the horizontal touch drag on
     // phones, so the swipe row never scrolls. Handle the drag ourselves
     // (controls strip at the bottom stays native; vertical page scroll kept).
     if(vsw&&giftVideos.length>1){
       var tsx=0,tsy=0,tScroll=0,tDrag=false,tLock=false;
       vsw.addEventListener('touchstart',function(e){
         var t=e.touches[0],r=vsw.getBoundingClientRect();
         tsx=t.clientX;tsy=t.clientY;tScroll=vsw.scrollLeft;tDrag=false;tLock=false;
         if(t.clientY>r.bottom-58)tLock=true; // native controls strip
       },{passive:true});
       vsw.addEventListener('touchmove',function(e){
         if(tLock)return;
         var t=e.touches[0],dx=t.clientX-tsx,dy=t.clientY-tsy;
         if(!tDrag&&Math.abs(dx)>12&&Math.abs(dx)>Math.abs(dy)*1.4)tDrag=true;
         if(tDrag){e.preventDefault();vsw.style.scrollSnapType='none';vsw.scrollLeft=tScroll-dx}
       },{passive:false});
       function tEnd(){
         if(!tDrag)return;tDrag=false;
         var pos=Math.round(vsw.scrollLeft/Math.max(1,vsw.clientWidth));
         pos=Math.max(0,Math.min(activeIdx.length-1,pos));
         vsw.style.scrollSnapType='';
         vsw.scrollTo({left:pos*vsw.clientWidth,behavior:'smooth'});
         vidIdx=activeIdx[pos];updateVideoDots();
         vids.forEach(function(v,i){if(i!==vidIdx){try{v.pause()}catch(e){}}});
         var v=vids[vidIdx];
         if(v&&videoOpen&&v.paused){var pr=v.play();if(pr&&pr.catch)pr.catch(function(){})}
       }
       vsw.addEventListener('touchend',tEnd,{passive:true});
       vsw.addEventListener('touchcancel',tEnd,{passive:true});
     }
     syncGiftVideos();
   })();
   document.getElementById('uvIndAdd').onclick=function(){var v=cur();storeItem('uvGiftCartV1',cat,gift,v,swipeExtra());showAddedPopup(cat,gift,v)};
   function syncWishBtn(){var b=document.getElementById('uvIndWish');var s=isGiftSaved(cat,gift);b.classList.toggle('saved',s);b.innerHTML=HEART_SVG;b.setAttribute('aria-label',s?'Remove from Wishlist':'Save to Wishlist')}
   syncWishBtn();
   document.getElementById('uvIndWish').onclick=function(){var nowSaved;if(isGiftSaved(cat,gift)){nowSaved=toggleGiftSaved(cat,gift,cur())}else{storeItem('uvGiftFavV1',cat,gift,cur(),swipeExtra());nowSaved=true}syncWishBtn();toast2(nowSaved?'Saved to Wishlist':'Removed from Wishlist')};
   document.getElementById('uvIndShare').onclick=function(){shareGift(cat,gift,cur())};
   document.getElementById('uvIndOrder').onclick=function(){storeItem('uvGiftCartV1',cat,gift,cur(),swipeExtra());location.href='cart.html'};
  }
 }
}
if(page=='frames.html'){
 window.UVAddFrameToCart=function(name,price){
  var label=String(name||'').replace(/^Normal Photo Frame\s*—\s*/,'');
  var size=(label.match(/([0-9]+\s*x\s*[0-9]+\s*inches)/i)||[])[1]||label;
  var code='FRAME'+(size?'-'+size.replace(/\s*inches/i,'').replace(/\s+/g,''):'');
  var custom=loadCustom();
  var ex=custom.filter(function(x){return x.code==code&&x.name==name})[0];
  if(ex)ex.qty=(ex.qty||1)+1;
  else custom.push({category:'Photo Frame',code:code,name:name,model:'',size:size,price:price||0,qty:1,img:''});
  try{localStorage.setItem('uvGiftCustomV1',JSON.stringify(custom))}catch(e){}
  location.href='cart.html';
 };
 var cartBtn=document.getElementById('uvCartBtn');
 if(cartBtn)cartBtn.addEventListener('click',function(e){e.preventDefault();e.stopImmediatePropagation();location.href='cart.html'},true);
}
if(page=='cart.html'){
 // Order ID reserve cart page-laye start: checkout varaikum ID ready aagidum,
 // Thank-You popup-la gift code mattum varadhu, Order ID-yum varum.
 try{var _cItems=loadArr('uvGiftCartV1').concat(loadCustom());
  if(_cItems.length)uvStartReserve(_cItems.map(function(x){return x.code+'x'+(x.qty||1)}).join(',')+'|'+_cItems.reduce(function(a,x){return a+(x.price||0)*(x.qty||1)},0))}catch(e){}
 function enhanceCart(){
  var a=loadArr('uvGiftCartV1'),all=a.concat(loadCustom());
  document.querySelectorAll('#cartItems .card').forEach(function(card,i){
   var x=all[i];if(!x)return;var th=card.querySelector('.thumb');
   if(th&&x.img){var im=th.querySelector('img');if(!im){th.innerHTML='<img alt="" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;display:block">';im=th.querySelector('img')}if(im.getAttribute('src')!=x.img)im.src=x.img;th.style.overflow='hidden';th.style.padding='0'}
   var muted=card.querySelector('.muted');
   if(muted&&x.model&&muted.textContent.indexOf(x.model)<0)muted.innerHTML=muted.innerHTML.replace('<br>Courier','<br>'+esc(x.model)+'<br>Courier');
  });
 }
 enhanceCart();new MutationObserver(enhanceCart).observe(document.getElementById('cartItems'),{childList:true});
}
if(page=='saved.html'){
 var main2=document.querySelector('main');
 function renderWish(){
  var fav=loadArr('uvGiftFavV1');
  var pill=document.getElementById('wishCount');
  if(pill)pill.textContent=fav.length+(fav.length===1?' item':' items');
  Array.prototype.forEach.call(main2.querySelectorAll(':scope > div'),function(d){if(!d.classList.contains('v17backbar'))d.remove()});
  if(!fav.length){
   var em=document.createElement('div');em.className='empty';
   em.innerHTML='<div class="heart">♡</div><h3>Your wishlist is empty</h3><p>Tap the heart on any gift to save it here.</p><p style="margin-top:20px"><a class="explore" href="gifts.html">Explore Photo Gifts ›</a></p>';
   main2.appendChild(em);return;
  }
  var box=document.createElement('div');box.className='uv-wish-card';
  box.innerHTML=fav.map(function(x,i){
   var price=x.price||0,strike=x.strike||(price?(price<500?price+200:price+500):0);
   var variant=[x.category,x.model,x.size].filter(Boolean).join(' · ');
   return '<div class="uv-wish-row"><img src="'+esc(x.img||'')+'" alt="">'
    +'<div class="mid"><div class="uv-wish-top"><p class="uv-wish-name">'+esc(x.name||x.code||'Gift')+'</p>'
    +'<button type="button" class="uv-wish-heart" data-wish-rm="'+i+'" aria-label="Remove '+esc(x.name||'gift')+' from wishlist"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5S4 15.3 4 9.6C4 6.8 6.1 5 8.4 5c1.5 0 2.9.8 3.6 2 .7-1.2 2.1-2 3.6-2C17.9 5 20 6.8 20 9.6c0 5.7-8 10.9-8 10.9z"/></svg></button></div>'
    +(x.code?'<span class="uv-wish-code">'+esc(x.code)+'</span>':'')
    +(variant?'<p class="uv-wish-var">'+esc(variant)+'</p>':'')
    +'<div class="uv-wish-foot"><span class="uv-wish-price">'+(price?inr(price):'On request')+'</span>'
    +(strike&&price?'<span class="uv-wish-strike">'+inr(strike)+'</span>':'')
    +'<button type="button" class="uv-wish-add" data-wish-add="'+i+'"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M3 3h2l2.4 12.2a1.5 1.5 0 0 0 1.5 1.2h7.9a1.5 1.5 0 0 0 1.5-1.2L20 7H6"/></svg>Add to Cart</button></div>'
    +'</div></div>';
  }).join('');
  main2.appendChild(box);
  box.addEventListener('click',function(e){
   var ab=e.target.closest('[data-wish-add]'),rb=e.target.closest('[data-wish-rm]'),a=loadArr('uvGiftFavV1');
   if(ab){
    if(ab.classList.contains('added'))return;
    var x=a[+ab.getAttribute('data-wish-add')];if(!x)return;
    var cart=loadArr('uvGiftCartV1');
    var ex=cart.filter(function(y){return y.code==x.code&&y.category==x.category&&(y.size||'')==(x.size||'')&&(y.model||'')==(x.model||'')})[0];
    if(ex)ex.qty=(ex.qty||1)+1;else cart.push(Object.assign({},x,{qty:1}));
    localStorage.setItem('uvGiftCartV1',JSON.stringify(cart));
    ab.classList.add('added');ab.lastChild.textContent='Added ✓';
    toast2((x.name||'Gift')+' added to cart ✓');return;
   }
   if(rb){
    var rm=a.splice(+rb.getAttribute('data-wish-rm'),1)[0];
    localStorage.setItem('uvGiftFavV1',JSON.stringify(a));
    renderWish();toast2(((rm&&rm.name)||'Gift')+' removed from wishlist');
   }
  });
 }
 renderWish();
}
if(page=='order-confirmation.html'){
 var cart=loadArr('uvGiftCartV1');
 // INSTANT ID: page open aanadhum background reserve start
 try{var _fpItems=cart.concat(loadCustom());if(_fpItems.length)uvStartReserve(_fpItems.map(function(x){return x.code+'x'+(x.qty||1)}).join(',')+'|'+_fpItems.reduce(function(a,x){return a+(x.price||0)*(x.qty||1)},0))}catch(e){}
 var items=cart.concat(loadCustom());
 var total=items.reduce(function(s,x){return s+(x.price||0)*(x.qty||1)},0);
 var card=document.querySelector('main .card.rows');
 if(card&&!items.length){
  card.innerHTML='<div><span>Your cart is empty</span><b>'+inr(0)+'</b></div><div class="total"><span>Total</span><span id="sumTotal">'+inr(0)+'</span></div>';
  var cb0=document.getElementById('confirmBtn');if(cb0)cb0.style.display='none';
  var ab0=document.getElementById('askBtn');if(ab0)ab0.style.display='none';
 }
 if(card&&items.length){
  card.innerHTML=items.map(function(x){return '<div><span><b>'+esc(x.category||'')+' · '+esc(x.code||'')+'</b><br>'+esc(x.name||'')+(x.model?'<br><small>'+esc(x.model)+'</small>':'')+(x.size?'<br><small>'+esc(x.size)+'</small>':'')+'<br><small>Qty '+(x.qty||1)+'</small></span><b>'+inr((x.price||0)*(x.qty||1))+'</b></div>'}).join('')
  +'<div><span>Courier / Designing</span><span>Extra</span></div><div class="total"><span>Total</span><span id="sumTotal">'+inr(total)+'</span></div>';
 }
 // Checkout order form: Name + WhatsApp number mandatory before Confirm.
 var custForm=null;
 if(card&&items.length&&!document.getElementById('uvCustomerForm')){
  var savedCust={};try{savedCust=JSON.parse(localStorage.getItem('uvCustomerV1')||'{}')}catch(e){}
  custForm=document.createElement('div');custForm.id='uvCustomerForm';custForm.className='card';
  custForm.style.cssText='text-align:left;padding:16px;margin:14px 0';
  custForm.innerHTML='<h3 style="margin:0 0 4px;font-size:20px">Your Details</h3>'
   +'<p style="margin:0 0 12px;color:#e9d5ff;font-size:14px">Please enter your name and WhatsApp number to confirm this order.</p>'
   +'<label for="uvCustName" style="display:block;font-weight:800;margin:10px 0 6px">Your Name <span style="color:#fbbf24">*</span></label>'
   +'<input id="uvCustName" name="customerName" type="text" autocomplete="name" required placeholder="Enter your full name" style="width:100%;box-sizing:border-box;padding:14px;border-radius:14px;border:1.5px solid rgba(251,191,36,.65);background:rgba(255,255,255,.96);color:#1e0433;font-size:16px">'
   +'<label for="uvCustWhatsApp" style="display:block;font-weight:800;margin:14px 0 6px">WhatsApp Number <span style="color:#fbbf24">*</span></label>'
   +'<input id="uvCustWhatsApp" name="customerWhatsApp" type="tel" inputmode="tel" autocomplete="tel" required maxlength="15" placeholder="10-digit WhatsApp number" style="width:100%;box-sizing:border-box;padding:14px;border-radius:14px;border:1.5px solid rgba(251,191,36,.65);background:rgba(255,255,255,.96);color:#1e0433;font-size:16px">'
   +'<p style="margin:10px 0 0;color:#fde68a;font-size:13px;font-weight:700">Confirm Booking will enable only after correct details are entered.</p>'
   +'<p id="uvCustError" role="alert" style="display:none;margin:10px 0 0;color:#fecaca;font-weight:800"></p>';
  card.parentNode.insertBefore(custForm,card);
  var nameEl=document.getElementById('uvCustName'),waEl=document.getElementById('uvCustWhatsApp');
  if(savedCust.name)nameEl.value=savedCust.name;
  if(savedCust.whatsapp)waEl.value=savedCust.whatsapp;
  [nameEl,waEl].forEach(function(el){el.addEventListener('input',function(){el.style.borderColor='rgba(251,191,36,.65)';var er=document.getElementById('uvCustError');if(er)er.style.display='none';uvUpdateConfirmBtn()});el.addEventListener('change',uvUpdateConfirmBtn)});
 }
 // Confirm Booking enable ONLY when Name + WhatsApp details correct.
 function uvCustDigits(v){var d=(v||'').replace(/\D/g,'');if(d.length===12&&d.indexOf('91')===0)d=d.slice(2);if(d.length===11&&d.charAt(0)==='0')d=d.slice(1);return d}
 function uvCustIsValid(){
  var n=document.getElementById('uvCustName'),w=document.getElementById('uvCustWhatsApp');
  if(!n||!w)return false;
  return n.value.trim().replace(/\s+/g,' ').length>=2&&/^[6-9]\d{9}$/.test(uvCustDigits(w.value));
 }
 function uvUpdateConfirmBtn(){
  var btn=document.getElementById('confirmBtn');if(!btn)return;
  if(window.__uvConfirmBusy||btn.textContent.indexOf('Order Confirmed')>-1)return;
  var ok=items.length>0&&uvCustIsValid();
  btn.disabled=!ok;
  btn.setAttribute('aria-disabled',ok?'false':'true');
  btn.title=ok?'Confirm Booking':'Enter correct name and WhatsApp number to enable Confirm Booking';
  btn.style.opacity=ok?'1':'.45';
  btn.style.filter=ok?'':'grayscale(.7)';
  btn.style.cursor=ok?'pointer':'not-allowed';
  btn.style.pointerEvents=ok?'':'none';
 }
 uvUpdateConfirmBtn();
 function uvCustomerDetails(){
  var nameEl=document.getElementById('uvCustName'),waEl=document.getElementById('uvCustWhatsApp'),er=document.getElementById('uvCustError');
  var name=nameEl?nameEl.value.trim().replace(/\s+/g,' '):'';
  var digits=waEl?waEl.value.replace(/\D/g,''):'';
  if(digits.length===12&&digits.indexOf('91')===0)digits=digits.slice(2);
  if(digits.length===11&&digits.charAt(0)==='0')digits=digits.slice(1);
  function bad(el,msg){if(er){er.textContent=msg;er.style.display='block'}if(el){el.style.borderColor='#ef4444';el.focus();el.scrollIntoView({behavior:'smooth',block:'center'})}toast2(msg);return null}
  if(name.length<2)return bad(nameEl,'Please enter your name');
  if(!/^[6-9]\d{9}$/.test(digits))return bad(waEl,'Please enter a valid 10-digit WhatsApp number');
  var customer={name:name,whatsapp:digits};
  try{localStorage.setItem('uvCustomerV1',JSON.stringify(customer))}catch(e){}
  return customer;
 }
 var ask=document.getElementById('askBtn');
 if(ask&&items.length)ask.href='https://wa.me/917010744548?text='+encodeURIComponent('Hi UV Studio, I want to ask about my order:\n'+items.map(function(x){return x.category+' · '+x.code+' · '+x.name+(x.size?' ('+x.size+')':'')+' x'+(x.qty||1)+' = '+inr((x.price||0)*(x.qty||1))}).join('\n')+'\nTotal: '+inr(total));
 document.addEventListener('click',function(e){
  if(!e.target.closest||!e.target.closest('#confirmBtn'))return;
  e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
  if(!items.length){toast2('Your cart is empty');return}
  var customer=uvCustomerDetails();if(!customer)return;
  var codes=items.map(function(x){return x.code}).join(', ');
  var lines=items.map(function(x){return x.category+' · '+x.name+(x.model?' · '+x.model:'')+(x.size?' ('+x.size+')':'')+' (Code: '+x.code+') x'+(x.qty||1)+' = '+inr((x.price||0)*(x.qty||1))});
  if(window.__uvConfirmBusy)return;window.__uvConfirmBusy=true;
  var nowTs=Date.now();
  var _fp=items.map(function(x){return x.code+'x'+(x.qty||1)}).join(',')+'|'+total;
  var _res=uvReserveLoad();if(_res&&_res.fingerprint!==_fp)_res=null;
  var clientId=_res?_res.clientId:('c'+nowTs+Math.floor(Math.random()*1e9));
  var itemsCopy=items.slice();
  var snap={orderId:(_res&&_res.orderId)?_res.orderId:null,clientId:clientId,serverConfirmed:!!(_res&&_res.orderId),code:codes,itemName:lines.join('; '),unit:total,total:total,items:itemsCopy,lines:lines,confirmedAt:nowTs,orderDateTime:nowTs,paymentStatus:'pending',paidAmount:0,balance:total,paymentDateTime:null,customer:customer};
  // Cart clear IMMEDIATELY (network wait panna vendaam) + popup udane
  try{localStorage.setItem('uvThanksV1',JSON.stringify(snap));localStorage.setItem('uvReceiptV1',JSON.stringify(snap))}catch(err){}
  try{localStorage.removeItem('uvGiftCartV1');localStorage.removeItem('uvGiftCustomV1')}catch(err){}
  items=[];total=0;
  var cbtn=document.getElementById('confirmBtn');if(cbtn){cbtn.disabled=true;cbtn.style.opacity='.5';cbtn.textContent='✅ Order Confirmed'}
  armThanksGuard();uvFillThanks(snap);
  // JSONP create FIRST: server Order ID + alert ore request-la. Beacon fallback
  // mattum (page close / 15s sync aagalana) — double alert + lock delay varadhu.
  uvReserveClear();
  if(snap.serverConfirmed){
   // ID instant kaatum; server confirm + alert background-la pogum (wait illa)
   var _det={code:snap.code,itemName:snap.itemName,items:snap.items,lines:snap.lines,orderDateTime:snap.orderDateTime,customer:snap.customer};
   try{uvSendOrderBeacon(snap.clientId,snap.total,snap.lines,snap.confirmedAt,_det)}catch(e){}
   uvJsonp({action:'create',clientId:snap.clientId,total:snap.total,items:snap.lines.join('\n'),details:JSON.stringify(_det)},12000).then(function(res){
     if(res&&res.ok&&res.orderId&&res.orderId!==snap.orderId){snap.orderId=res.orderId;uvSaveSnap(snap);uvFillThanks(snap)}
     try{uvSendOrderBeacon(snap.clientId,snap.total,snap.lines,snap.confirmedAt,_det)}catch(e){}
   });
   window.__uvConfirmBusy=false}
  else uvSyncOrderId(snap,function(){window.__uvConfirmBusy=false});
  setTimeout(function(){uvBeaconIfUnsynced(snap)},15000);
  window.addEventListener('pagehide',function(){uvBeaconIfUnsynced(snap)});
 },true);
}

// FORCE order popup: Confirm pannadhum popup manual Close varaikum force open.
// Back / site close pannitu endha Gift Store page reopen pannalum popup marupadiyum varum.
// Manual Close tap panna mattum close aagum (uvThanksV1 remove). Receipt thaniya irukum.
var uvThanksGuardArmed=false;
function uvThanksSnap(){try{var x=JSON.parse(localStorage.getItem('uvThanksV1')||'null');return (x&&x.code)?x:null}catch(e){return null}}
function uvClearCartAfterOrder(){try{localStorage.removeItem('uvGiftCartV1');localStorage.removeItem('uvGiftCustomV1')}catch(e){}}
function uvBuildThanksMask(snap){
  var m=document.getElementById('thanksMask');
  if(m)return m;
  m=document.createElement('div');m.id='thanksMask';m.className='thanksmask';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');
  m.style.cssText='position:fixed;inset:0;z-index:9999;background:rgba(10,0,25,.88);display:none;align-items:center;justify-content:center;padding:16px;box-sizing:border-box';
  m.innerHTML='<div style="width:min(520px,100%);max-height:92dvh;overflow:auto;background:linear-gradient(180deg,#3b0764,#1e0433);border:2px solid #f59e0b;border-radius:26px;padding:24px 20px;text-align:center;box-shadow:0 0 38px rgba(245,158,11,.55);color:#fff;font-family:Arial,sans-serif;box-sizing:border-box">'
   +'<div style="width:84px;height:84px;margin:0 auto 6px;border-radius:50%;background:#4c1d95;border:3px solid #f59e0b;display:flex;align-items:center;justify-content:center;box-shadow:0 0 28px rgba(245,158,11,.55)"><svg viewBox="0 0 64 64" width="52" height="52" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="27"/><path d="M20 33l8 8 16-18"/></svg></div>'
   +'<h3 style="font-family:Georgia,serif;font-size:30px;margin:8px 0 10px">Thank You for <em style="color:#fbbf24">Your Order!</em></h3>'
   +'<div id="thanksCode" style="display:inline-block;margin:8px 0;padding:7px 14px;border:1px solid #f59e0b;border-radius:999px;color:#fde68a;font-weight:800"></div>'
   +'<p style="color:#f3e8ff;line-height:1.6;font-size:15px"><b>100% order confirmation only after we receive your Advance or Full Payment.</b><br>After payment, please share the payment screenshot / receipt on WhatsApp.</p>'
   +'<p id="receiptPendingNote" style="text-align:center;font-weight:800;color:#fbbf24;margin:2px 0 10px"></p>'
   +'<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0"><a id="payAdvance" href="#" style="text-decoration:none;font-weight:800;padding:14px 10px;border-radius:999px;background:linear-gradient(135deg,#7c3aed,#a855f7);color:#fff">💜 Pay Advance</a><a id="payFull" href="#" style="text-decoration:none;font-weight:800;padding:14px 10px;border-radius:999px;background:linear-gradient(135deg,#7c3aed,#a855f7);color:#fff">💜 Pay Full</a></div>'
   +'<a id="viewReceiptBtn" href="order-receipt.html" style="display:block;width:100%;box-sizing:border-box;text-align:center;text-decoration:none;font-weight:800;padding:14px 18px;border-radius:999px;margin:10px 0;background:linear-gradient(135deg,#f59e0b,#fbbf24);color:#2a0640">🧾 View / Download Order Receipt</a>'
   +'<a id="shareReceiptBtn" href="https://wa.me/917010744548" target="_blank" rel="noopener" style="display:block;width:100%;box-sizing:border-box;text-align:center;text-decoration:none;font-weight:800;padding:14px 18px;border-radius:999px;margin:10px 0;background:#22c55e;color:#052e16">💬 Share Payment Receipt on WhatsApp</a>'
   +'<p style="font-size:12.5px;color:#d8b4fe;margin-top:12px;line-height:1.5">This popup will not close automatically. It stays here until you tap Close — even if you leave and come back.</p>'
   +'<button id="thanksClose" type="button" style="width:100%;padding:14px;border-radius:999px;border:1.5px solid #f59e0b;background:#1e0433;color:#fde68a;font-weight:800;cursor:pointer;font-size:16px">Close</button></div>';
  document.body.appendChild(m);
  m.querySelector('#thanksClose').addEventListener('click',function(){uvCloseThanksManual()});
  // Mask click / Esc close aagadhu — manual Close mattum
  m.addEventListener('click',function(e){if(e.target===m){e.preventDefault();e.stopPropagation();toast2('Payment receipt share pannitu Close tap pannunga')}});
  return m;
}
function uvFillThanks(snap){
  var synced=!!snap.orderId;
  // INSTANT: Pay/Share eppavum enable. ID reserve aagirundha ID-oda,
  // illana code-oda pay panna mudiyum, ID vandhadhum note update aagum.
  var payNote=synced?snap.orderId:(snap.code+' '+inr(snap.total));
  document.querySelectorAll('[id="thanksCode"]').forEach(function(tc){tc.textContent=(synced?'Order ID '+snap.orderId:'Order ID generating…')+' · Code '+snap.code+' · Total '+inr(snap.total)});
  document.querySelectorAll('[id="receiptPendingNote"]').forEach(function(pn){pn.textContent='Receipt status: '+payStatusText(snap)+(snap.paymentStatus=='advance'?' · Balance '+inr(snap.balance):'')});
  document.querySelectorAll('[id="payAdvance"]').forEach(function(pa){pa.href=upiHref(null,'Advance '+payNote);pa.style.opacity='1';pa.style.pointerEvents='';pa.onclick=function(){snap.paymentIntent='advance';uvSaveSnap(snap)}});
  document.querySelectorAll('[id="payFull"]').forEach(function(pf){pf.textContent='💜 Pay Full '+inr(snap.total);pf.href=upiHref(snap.total,'Full '+payNote);pf.style.opacity='1';pf.style.pointerEvents='';pf.onclick=function(){snap.paymentIntent='full';uvSaveSnap(snap)}});
  document.querySelectorAll('[id="shareReceiptBtn"]').forEach(function(sr){sr.href=uvShareWaHref(snap);sr.style.opacity='1';sr.style.pointerEvents=''});
  document.querySelectorAll('[id="viewReceiptBtn"]').forEach(function(vr){vr.href=uvReceiptLink(snap)});
}
function uvCloseThanksManual(){
  uvThanksGuardArmed=false;
  try{localStorage.removeItem('uvThanksV1')}catch(e){}
  var m=document.getElementById('thanksMask');if(m){m.classList.remove('on');m.style.display='none'}
  document.body.style.overflow='';
  if(page=='order-confirmation.html')location.reload();
}
function armThanksGuard(){
  var snap=uvThanksSnap();
  if(!snap){try{var rs=JSON.parse(localStorage.getItem('uvReceiptV1')||'null');if(rs&&rs.clientId&&!rs.serverConfirmed)uvSyncOrderId(rs)}catch(e){}return false}
  if(snap.clientId&&!snap.serverConfirmed){var _rr=uvReserveLoad();
   if(_rr&&_rr.clientId===snap.clientId&&_rr.orderId)uvAdoptOrderId(snap,_rr.orderId);
   else uvSyncOrderId(snap)}
  if(page=='order-receipt.html'||page=='upload.html')return false; // receipt page-la download panna vidanum; Back vandha popup page
  uvClearCartAfterOrder(); // order place aanadhum cart clear — reopen-layum clear dhaan
  var m=uvBuildThanksMask(snap);uvFillThanks(snap);
  m.classList.add('on');m.style.display='flex';document.body.style.overflow='hidden';
  if(!uvThanksGuardArmed){try{history.pushState({uvThanks:1},'',location.href)}catch(e){}uvThanksGuardArmed=true}
  return true;
}
window.addEventListener('popstate',function(){
  if(uvThanksSnap()&&page!='order-receipt.html'){
    uvThanksGuardArmed=false;armThanksGuard();
    toast2('Payment receipt share pannitu Close tap pannunga');
  }
});
window.addEventListener('pageshow',function(ev){
  if(ev.persisted&&(page=='cart.html'||page=='order-confirmation.html')){location.reload();return}
  armThanksGuard();
});
document.addEventListener('visibilitychange',function(){if(!document.hidden)armThanksGuard()});
// Site close pannitu marupadiyum endha page open pannalum force popup
armThanksGuard();
if(page=='order-confirmation.html'){
 var srBtn=document.getElementById('shareReceiptBtn');
 if(srBtn&&!document.getElementById('viewReceiptBtn')){
  var vr=document.createElement('a');vr.id='viewReceiptBtn';vr.href='order-receipt.html';vr.textContent='🧾 View / Download Order Receipt';
  vr.style.cssText='display:block;width:100%;box-sizing:border-box;text-align:center;text-decoration:none;font-weight:800;padding:14px 18px;border-radius:999px;margin:10px 0;background:linear-gradient(135deg,#f59e0b,#fbbf24);color:#2a0640;box-shadow:0 10px 24px rgba(245,158,11,.35)';
  srBtn.parentNode.insertBefore(vr,srBtn);
  var pn=document.createElement('p');pn.id='receiptPendingNote';pn.style.cssText='text-align:center;font-weight:800;color:#fbbf24;margin:2px 0 10px';pn.textContent='Receipt status: PAYMENT PENDING — payment screenshot WhatsApp-la share panna, verify pannadhum Advance Received / Fully Paid nu update aagum.';srBtn.parentNode.insertBefore(pn,srBtn);
 }
 try{var savedSnap=JSON.parse(localStorage.getItem('uvThanksV1')||'null');
  if(savedSnap&&savedSnap.code){
   savedSnap.orderDateTime=savedSnap.orderDateTime||savedSnap.confirmedAt||Date.now();savedSnap.paymentStatus=savedSnap.paymentStatus||'pending';savedSnap.paidAmount=savedSnap.paidAmount||0;if(savedSnap.balance==null)savedSnap.balance=savedSnap.total-(savedSnap.paidAmount||0);
   try{if(!localStorage.getItem('uvReceiptV1'))localStorage.setItem('uvReceiptV1',JSON.stringify(savedSnap))}catch(e2){}
   armThanksGuard();uvFillThanks(savedSnap);
  }}catch(e){}
 var closeBtn=document.getElementById('thanksClose');
 if(closeBtn&&!closeBtn.__uvManualClose){closeBtn.__uvManualClose=true;closeBtn.addEventListener('click',function(){uvCloseThanksManual()});}
}
if(page=='order-receipt.html'){
 var snapR=null;try{snapR=JSON.parse(localStorage.getItem('uvReceiptV1')||localStorage.getItem('uvThanksV1')||'null')}catch(e){}
 var rq=new URLSearchParams(location.search),linkOid=rq.get('oid'),linkTok=rq.get('t')||'',linkData=rq.get('d')?uvDecodeReceiptData(rq.get('d')):null;var _r=rq.get('r');if(_r&&/^\d{5}$/.test(_r))linkOid='UVGIFTS/'+_r.slice(0,2)+'/'+_r.slice(2);
 if(linkData&&linkData.orderId){snapR=Object.assign({},linkData,{paymentStatus:'pending',paidAmount:0,balance:linkData.total||0,paymentDateTime:null,serverConfirmed:true});try{localStorage.setItem('uvReceiptV1',JSON.stringify(snapR))}catch(e){}}
 else if(linkOid&&(!snapR||snapR.orderId!==linkOid)){snapR={orderId:linkOid,code:'—',itemName:'Order '+linkOid,total:0,orderDateTime:null,paymentStatus:'pending',paidAmount:0,balance:0,paymentDateTime:null,serverConfirmed:true};}
 if(linkTok&&snapR&&(!linkOid||snapR.orderId===linkOid))snapR.receiptToken=linkTok;

 function uvReceiptWords(n){
  n=Math.round(Math.abs(Number(n)||0));
  var ones=['Zero','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Eleven','Twelve','Thirteen','Fourteen','Fifteen','Sixteen','Seventeen','Eighteen','Nineteen'];
  var tens=['','','Twenty','Thirty','Forty','Fifty','Sixty','Seventy','Eighty','Ninety'];
  function two(x){return x<20?ones[x]:tens[Math.floor(x/10)]+(x%10?' '+ones[x%10]:'')}
  function three(x){return (x>=100?ones[Math.floor(x/100)]+' Hundred'+(x%100?' and ':''):'')+(x%100?two(x%100):'')}
  if(!n)return 'Rupees Zero Only';
  var parts=[],cr=Math.floor(n/10000000),lk=Math.floor(n%10000000/100000),th=Math.floor(n%100000/1000),rest=n%1000;
  if(cr)parts.push(three(cr)+' Crore');
  if(lk)parts.push(two(lk)+' Lakh');
  if(th)parts.push(two(th)+' Thousand');
  if(rest)parts.push(three(rest));
  return 'Rupees '+parts.join(' ')+' Only';
 }
 function uvReceiptAmt(n){return '\u20B9 '+Number(n||0).toLocaleString('en-IN')+'.00'}
 function uvReceiptDate(ts){if(!ts)return '—';var d=new Date(ts);if(isNaN(d))return '—';var p=function(x){return String(x).padStart(2,'0')};return p(d.getDate())+'-'+p(d.getMonth()+1)+'-'+d.getFullYear()}
 function uvReceiptTime(ts){if(!ts)return '';var d=new Date(ts);if(isNaN(d))return '';return d.toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit',hour12:true})}
 function uvReceiptCardHtml(snap){
  var has=!!(snap&&snap.code);
  var total=has?Number(snap.total||0):0;
  var paid=has?Number(snap.paidAmount||0):0;
  var bal=has?(snap.balance!=null?Number(snap.balance):total-paid):0;
  var status=has?(snap.paymentStatus||'pending'):'pending';
  var cust=(has&&snap.customer)?snap.customer:{};
  var contact=cust.whatsapp?String(cust.whatsapp).replace(/(\d{5})(\d{5})$/,'$1 $2'):'—';
  var rows='';
  if(has&&snap.items&&snap.items.length){
   rows=snap.items.map(function(x,i){
    var bits=[];if(x.category)bits.push(x.category);if(x.code)bits.push(x.code);
    if(x.model)bits.push(x.model);if(x.size&&x.size!==x.model)bits.push(x.size);
    bits.push('Qty '+(x.qty||1));
    return '<tr><td class="uvrc-c">'+(i+1)+'</td><td>'+esc(x.name||x.code||'')+'<small>'+esc(bits.join(' · '))+'</small></td><td class="uvrc-r">'+Number((x.price||0)*(x.qty||1)).toLocaleString('en-IN')+'.00</td></tr>';
   }).join('');
   rows+='<tr><td class="uvrc-c">'+(snap.items.length+1)+'</td><td>Courier / Designing Charges<small>Extra</small></td><td class="uvrc-r">Extra</td></tr>';
  }else if(has){
   rows='<tr><td class="uvrc-c">1</td><td>'+esc(snap.itemName||snap.code)+'<small>'+esc(snap.code||'')+'</small></td><td class="uvrc-r">'+total.toLocaleString('en-IN')+'.00</td></tr>'
    +'<tr><td class="uvrc-c">2</td><td>Courier / Designing Charges<small>Extra</small></td><td class="uvrc-r">Extra</td></tr>';
  }else{
   rows='<tr><td class="uvrc-c">1</td><td>No order yet</td><td class="uvrc-r">0.00</td></tr>';
  }
  var wordsAmt=(status=='advance')?bal:total;
  var payLabel=(status=='advance')?'Advance Payment Date &amp; Time':'Payment Date &amp; Time';
  var payVal=(has&&snap.paymentDateTime)?(uvReceiptDate(snap.paymentDateTime)+', '+uvReceiptTime(snap.paymentDateTime)):'-';
  var statusCls=status=='full'?' uvrc-full':status=='advance'?' uvrc-adv':'';
  return '<div class="uvrc-head"><img class="uvrc-logo" src="assets/receipt-logo.png" alt="UV Studio"><img class="uvrc-ribbonimg" src="assets/receipt-ribbon.png" alt="RECEIPT"></div>'
   +'<div class="uvrc-addr"><b>UV Studio and Gifts</b>, 150, Velachery Main Rd, Pallikaranai, Medavakkam, Chennai, Tamil Nadu 600100<br><b>Contact:</b> 7010744548</div>'
   +'<div class="uvrc-meta">'
   +'<div class="uvrc-row"><span class="uvrc-lab">Order ID :</span><span class="uvrc-val">'+esc(has?(snap.orderId||'Generating…'):'—')+'</span></div>'
   +'<div class="uvrc-row"><span class="uvrc-lab">To :</span><span class="uvrc-val">'+esc(cust.name||'—')+'</span></div>'
   +'<div class="uvrc-row"><span class="uvrc-lab">Date :</span><span class="uvrc-val">'+esc(has?uvReceiptDate(snap.orderDateTime||snap.confirmedAt):'—')+(has&&uvReceiptTime(snap.orderDateTime||snap.confirmedAt)?'<small>'+esc(uvReceiptTime(snap.orderDateTime||snap.confirmedAt))+'</small>':'')+'</span></div>'
   +'<div class="uvrc-row"><span class="uvrc-lab">Contact No :</span><span class="uvrc-val">'+esc(contact)+'</span></div></div>'
   +'<div class="uvrc-status'+statusCls+'"><span>'+esc(has?payStatusText(snap):'PAYMENT PENDING')+'</span></div>'
   +'<table><tr><th>S.No</th><th>Particulars</th><th>Amount (\u20B9)</th></tr>'+rows+'</table>'
   +'<div class="uvrc-bars">'
   +'<div class="uvrc-bar uvrc-total"><span>Total Amount</span><span class="uvrc-amt">'+uvReceiptAmt(total)+'</span></div>'
   +'<div class="uvrc-bar uvrc-recv"><span>Amount Received</span><span class="uvrc-amt">'+uvReceiptAmt(paid)+'</span></div>'
   +(status=='full'?'':'<div class="uvrc-bar uvrc-bal"><span>Balance Amount</span><span class="uvrc-amt">'+uvReceiptAmt(bal)+'</span></div>')
   +'</div>'
   +'<div class="uvrc-words"><b>Amount in Words :</b><i>'+esc(uvReceiptWords(wordsAmt))+'</i></div>'
   +'<div class="uvrc-paydt">'+payLabel+' : '+esc(payVal)+'</div>'
   +'<div class="uvrc-foot"><div class="uvrc-thanks"><img src="assets/receipt-thanks.png" alt="Thank You!"></div>'
   +'<div class="uvrc-sigwrap"><svg class="uvrc-seal" viewBox="0 0 120 120" aria-label="UV Studio and Gifts seal"><defs><path id="uvSealArc" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"/></defs><circle cx="60" cy="60" r="57" fill="none" stroke="#6d28d9" stroke-width="3"/><circle cx="60" cy="60" r="51" fill="rgba(109,40,217,.05)" stroke="#f97316" stroke-width="1.6"/><circle cx="60" cy="60" r="33" fill="none" stroke="#6d28d9" stroke-width="1.6"/><text font-family="Arial,Helvetica,sans-serif" font-size="10.5" font-weight="800" letter-spacing="1.6" fill="#4c1d95"><textPath href="#uvSealArc">UV STUDIO AND GIFTS &#8226; PALLIKARANAI &#8226;</textPath></text><text x="60" y="57" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="21" font-weight="900" fill="#4c1d95">UV</text><path d="M42 66h36" stroke="#f97316" stroke-width="2.4" stroke-linecap="round"/><text x="60" y="79" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="8.5" font-weight="800" letter-spacing="2" fill="#f97316">CHENNAI</text></svg><div class="uvrc-sig"><img src="assets/receipt-signature.png" alt="Karthikraj signature"><div class="uvrc-line"></div>Authorized Signature</div></div></div>'
   +'<svg class="uvrc-wave" viewBox="0 0 560 64" preserveAspectRatio="none"><path d="M0 64 L0 34 C90 58 170 10 300 26 C420 40 490 18 560 30 L560 64 Z" fill="#f97316"/><path d="M0 64 L0 48 C110 64 220 22 360 38 C460 48 520 36 560 44 L560 64 Z" fill="#4c1d95"/><path d="M0 30 C40 44 70 52 110 54 L0 64 Z" fill="#f97316" opacity=".9"/></svg>';
 }

 var rowsEl=document.querySelector('#receiptCard .rows');
 var stampEl=document.querySelector('#receiptCard .stamp');
 var shareBtn=document.querySelector('main button.cta');
 var printBtn=document.querySelectorAll('main button.ghost')[0];
 if(printBtn){printBtn.textContent='⬇ Download Receipt Image';printBtn.removeAttribute('onclick');printBtn.onclick=function(){downloadReceiptImage()};}

 function downloadReceiptImage(){
  if(!snapR||!snapR.code){toast2('No confirmed order yet');return}
  if(snapR.clientId&&!snapR.orderId){toast2('Order ID generating… please wait');uvSyncOrderId(snapR,function(){renderReceipt();if(snapR.orderId)downloadReceiptImage();else toast2('Order ID innum varala, konjam wait panni try pannunga')},function(){renderReceipt()});return}
  renderReceipt();
  var card=document.getElementById('receiptCard');
  if(!card){downloadReceiptImageLegacy();return}
  function capture(){
   var scale=Math.max(1.5,Math.min(3,1080/Math.max(1,card.offsetWidth)));
   window.html2canvas(card,{scale:scale,backgroundColor:'#ffffff',logging:false,useCORS:true}).then(function(c){
    var fname='UV-Receipt-'+String(snapR.orderId||'order').replace(/\//g,'-')+'.png';
    c.toBlob(function(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=fname;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},800);toast2('Receipt image download aachu')},'image/png');
   }).catch(function(e){console.error('UV receipt capture failed',e);downloadReceiptImageLegacy()});
  }
  if(window.html2canvas){capture();return}
  var sc=document.createElement('script');sc.src='html2canvas.min.js';sc.onload=capture;sc.onerror=function(){downloadReceiptImageLegacy()};document.head.appendChild(sc);
 }
 function downloadReceiptImageLegacy(){
  if(!snapR||!snapR.code){toast2('No confirmed order yet');return}
  if(snapR.clientId&&!snapR.orderId){toast2('Order ID generating… please wait');uvSyncOrderId(snapR,function(){renderReceipt();if(snapR.orderId)downloadReceiptImage();else toast2('Order ID innum varala, konjam wait panni try pannunga')},function(){renderReceipt()});return}
  var W=1080,lines=[];
  lines.push(['Order ID',snapR.orderId||'—']);
  lines.push(['Order Date & Time',fmtDT(snapR.orderDateTime||snapR.confirmedAt)]);
  if(snapR.items&&snapR.items.length){snapR.items.forEach(function(x){lines.push([x.category+' · '+x.code+'\n'+x.name+(x.model?' · '+x.model:'')+(x.size?' ('+x.size+')':'')+' · Qty '+(x.qty||1),inr((x.price||0)*(x.qty||1))])})}
  else lines.push([snapR.itemName||snapR.code,inr(snapR.total)]);
  lines.push(['Courier / Designing','Extra']);
  lines.push(['TOTAL',inr(snapR.total)]);
  lines.push([snapR.paymentStatus=='advance'?'Advance Received':'Paid Amount',inr(snapR.paidAmount||0)]);
  if(snapR.paymentStatus=='advance')lines.push(['Balance to Pay',inr(snapR.balance!=null?snapR.balance:snapR.total-(snapR.paidAmount||0))]);
  lines.push([snapR.paymentStatus=='advance'?'Advance Payment Date & Time':'Payment Date & Time',snapR.paymentDateTime?fmtDT(snapR.paymentDateTime):'—']);
  lines.push(['Amount in Words',uvReceiptWords(snapR.paymentStatus=='advance'?(snapR.balance!=null?snapR.balance:snapR.total-(snapR.paidAmount||0)):snapR.total)]);
  lines.push(['Payment Status',payStatusText(snapR)]);
  var rowH=92,H=430+lines.length*rowH+170;
  var c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
  var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#ffffff');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.strokeStyle='#000000';x.lineWidth=6;x.strokeRect(28,28,W-56,H-56);
  x.textAlign='center';x.fillStyle='#000000';x.font='bold 64px Arial';x.fillText('UV STUDIO & GIFTS',W/2,120);
  x.fillStyle='#000000';x.font='bold 46px Arial';x.fillText('Order Receipt',W/2,190);
  x.font='32px Arial';x.fillStyle='#000000';x.fillText('Pallikaranai, Chennai · 7010744548',W/2,245);
  var st=payStatusText(snapR);x.save();x.translate(W/2,340);x.rotate(-0.06);
  x.strokeStyle='#000000';x.lineWidth=5;
  var tw=x.measureText(st).width+90;x.strokeRect(-tw/2,-52,tw,84);
  x.fillStyle=x.strokeStyle;x.font='bold 42px Arial';x.fillText(st,0,8);x.restore();
  var y=430;x.textAlign='left';
  lines.forEach(function(r,i){
    if(i>0){x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=2;x.beginPath();x.moveTo(80,y-58);x.lineTo(W-80,y-58);x.stroke()}
    x.fillStyle='#000000';x.font=(r[0]=='TOTAL'?'bold 40px Arial':'34px Arial');
    var parts=String(r[0]).split('\n');parts.forEach(function(t,j){x.fillText(t,80,y+j*40)});
    x.textAlign='right';x.fillStyle='#000000';x.font='bold 38px Arial';x.fillText(String(r[1]),W-80,y);x.textAlign='left';
    y+=rowH;
  });
  x.textAlign='center';x.fillStyle='#000000';x.font='32px Arial';
  x.fillText('Courier / Designing Charges extra',W/2,y+20);
  x.fillStyle='#000000';x.font='bold 34px Arial';x.fillText('Thank you for ordering with UV Studio!',W/2,y+80);
  var fname='UV-Receipt-'+String(snapR.orderId||'order').replace(/\//g,'-')+'.png';
  if(c.toBlob){c.toBlob(function(b){var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=fname;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},800);toast2('Receipt image download aachu')},'image/png')}
  else{var a2=document.createElement('a');a2.href=c.toDataURL('image/png');a2.download=fname;a2.click()}
 }
 function renderReceipt(){
  var card=document.getElementById('receiptCard');
  if(!card)return;
  card.className='receipt uvrc';
  if(snapR&&snapR.code){
   snapR.orderDateTime=snapR.orderDateTime||snapR.confirmedAt||Date.now();snapR.paymentStatus=snapR.paymentStatus||'pending';snapR.paidAmount=snapR.paidAmount||0;if(snapR.balance==null)snapR.balance=snapR.total-(snapR.paidAmount||0);
   var paid=snapR.paidAmount||0,bal=(snapR.balance!=null?snapR.balance:snapR.total-paid);
   card.innerHTML=uvReceiptCardHtml(snapR);
   var subEl2=document.querySelector('main .sub');
   if(subEl2)subEl2.textContent=snapR.paymentStatus=='pending'||!snapR.paymentStatus?'Payment screenshot-a WhatsApp-la share pannunga. Verify pannadhum indha receipt Advance Received / Fully Paid nu update aagum.':'Payment verified. Thank you for ordering with UV Studio & Gifts.';
   var payLbl=snapR.paymentStatus=='advance'?'Advance Payment Date & Time':'Payment Date & Time';
   var rText='UV Studio & Gifts — Order Receipt\nOrder ID: '+snapR.orderId+'\nOrder Date & Time: '+fmtDT(snapR.orderDateTime||snapR.confirmedAt)+'\n'+((snapR.lines&&snapR.lines.length)?snapR.lines.join('\n'):(snapR.itemName||snapR.code))+'\nTotal — '+inr(snapR.total)+'\nPayment Status: '+payStatusText(snapR)+(snapR.paymentStatus=='advance'?'\nBalance to Pay — '+inr(bal):'')+'\n'+payLbl+': '+(snapR.paymentDateTime?fmtDT(snapR.paymentDateTime):'—')+'\nCourier / Designing Charges extra';
   window.shareReceipt=function(){if(navigator.share){navigator.share({title:'UV Studio & Gifts Receipt '+snapR.orderId,text:rText})}else{window.open('https://wa.me/?text='+encodeURIComponent(rText),'_blank')}};
  }else{
   card.innerHTML=uvReceiptCardHtml(null);
   var subEl=document.querySelector('main .sub');if(subEl)subEl.textContent='No confirmed order yet. Your receipt will appear here after you confirm an order.';
   if(shareBtn){shareBtn.disabled=true;shareBtn.style.opacity='.45';shareBtn.textContent='No Receipt Yet';}
   window.shareReceipt=function(){toast2('No confirmed order yet')};
  }
 }
 renderReceipt();
 // Back: main page pogama, order popup page-kku dhaan poganum
 try{history.pushState({uvReceipt:1},'',location.href)}catch(e){}
 window.addEventListener('popstate',function(){var has=false;try{has=!!localStorage.getItem('uvThanksV1')}catch(e){}location.href=has?'order-confirmation.html':'index.html'});
 // Confirm alert server-ku pogalana, receipt open-la same clientId-la marupadiyum anuppum (dedupe, duplicate varadhu)
 if(snapR&&snapR.code&&snapR.clientId&&!snapR.serverConfirmed){
   uvSyncOrderId(snapR,function(){renderReceipt();if(snapR.serverConfirmed)uvFetchStatus(snapR,function(){renderReceipt()})},function(){renderReceipt()});
   window.addEventListener('pagehide',function(){uvBeaconIfUnsynced(snapR)});
 }
 // Live status hook: owner Telegram-la verify pannadhum receipt refresh-la update aagum.
 uvFetchStatus(snapR,function(){renderReceipt();if(rq.get('dl')=='1')setTimeout(downloadReceiptImage,400)});if(rq.get('dl')=='1')setTimeout(function(){if(snapR&&snapR.code&&snapR.total)downloadReceiptImage()},3500);
 // PREVIEW ONLY owner-verify simulation (?demo=1) — live-la customer-ku idhu theriyadhu.
 if(new URLSearchParams(location.search).get('demo')=='1'&&snapR&&snapR.code){
  var demo=document.createElement('div');
  demo.style.cssText='max-width:560px;margin:18px auto;padding:16px;border:2px dashed #f59e0b;border-radius:16px;background:#2a0640;color:#fff;font-family:Arial';
  demo.innerHTML='<b>PREVIEW ONLY — Owner Verify Simulation</b><p style="color:#e9d5ff">Live-la Karthik Telegram/private link-la verify pannuvaru. Inga demo-kaga mattum.</p>'
   +'<label>Advance amount ₹ <input id="demoAdvAmt" type="number" min="1" style="padding:10px;border-radius:10px;border:1px solid #f59e0b;width:130px"></label> '
   +'<button id="demoAdv" style="padding:11px 16px;border-radius:999px;border:0;background:#f59e0b;font-weight:800;cursor:pointer">Advance Received</button> '
   +'<button id="demoFull" style="padding:11px 16px;border-radius:999px;border:0;background:#16a34a;color:#fff;font-weight:800;cursor:pointer">Fully Paid</button> '
   +'<button id="demoReset" style="padding:11px 16px;border-radius:999px;border:1px solid #f59e0b;background:transparent;color:#fde68a;font-weight:800;cursor:pointer">Reset Pending</button>';
  var mainEl=document.querySelector('main');if(mainEl)mainEl.appendChild(demo);
  function saveSnap(){try{localStorage.setItem('uvReceiptV1',JSON.stringify(snapR));localStorage.setItem('uvThanksV1',JSON.stringify(snapR))}catch(e){}renderReceipt()}
  document.getElementById('demoAdv').onclick=function(){var amt=+document.getElementById('demoAdvAmt').value||0;if(amt<=0||amt>=snapR.total){toast2('Advance amount total-ku keela podunga');return}snapR.paymentStatus='advance';snapR.paidAmount=amt;snapR.balance=snapR.total-amt;snapR.paymentDateTime=Date.now();saveSnap()};
  document.getElementById('demoFull').onclick=function(){snapR.paymentStatus='full';snapR.paidAmount=snapR.total;snapR.balance=0;snapR.paymentDateTime=Date.now();saveSnap()};
  document.getElementById('demoReset').onclick=function(){snapR.paymentStatus='pending';snapR.paidAmount=0;snapR.balance=snapR.total;snapR.paymentDateTime=null;saveSnap()};
 }
}
// ===== Gift Rating & Reviews (LIVE) =====
// Real reviews only, loaded from Apps Script (action=reviews) by all variant
// codes of this gift. No rating form here — customers rate only through the
// private review link sent after delivery (review.html).
(function(){
 if(page!='gift-detail.html')return;
 var q=new URLSearchParams(location.search),cat=bySlug[q.get('cat')];
 if(!cat)return;
 var giftId=q.get('gift'),code=q.get('code'),gift=null;
 if(giftId)gift=cat.gifts.filter(function(g){return g.id==giftId})[0];
 if(!gift&&code){var hit=(codeMap[code.toUpperCase()]||[]).filter(function(x){return x.cat.slug==cat.slug})[0];if(hit)gift=hit.gift}
 if(!gift)return;
 var host=document.getElementById('uvIndividual');if(!host)return;
 var codes=gift.variants.map(function(v){return String(v.code||'').toUpperCase()}).filter(function(c,i,a){return c&&a.indexOf(c)==i});
 if(!codes.length)return;
 var st=document.createElement('style');
 st.textContent=
 '.uv-rev{margin-top:18px;background:linear-gradient(180deg,#2a0640,#160328);border:1.5px solid rgba(245,158,11,.6);border-radius:22px;padding:18px;font-family:Arial,sans-serif;color:#fff}'+
 '.uv-rev h3{font-family:Georgia,serif;font-size:clamp(23px,5vw,32px);margin:0 0 4px}.uv-rev .sub{color:#e9d5ff;font-size:14px;margin:0 0 14px;line-height:1.5}'+
 '.uv-rev-sum{display:flex;gap:18px;align-items:center;flex-wrap:wrap;border-bottom:1px solid rgba(245,158,11,.35);padding-bottom:16px;margin-bottom:6px}'+
 '.uv-rev-avg{text-align:center;min-width:104px}.uv-rev-avg b{font-size:46px;color:#fbbf24;line-height:1}.uv-rev-avg .stars{font-size:20px;color:#fbbf24;letter-spacing:2px;margin:6px 0 2px}.uv-rev-avg span{color:#e9d5ff;font-size:13px}'+
 '.uv-rev-bars{flex:1;min-width:190px}.uv-rev-bar{display:flex;align-items:center;gap:9px;font-size:13px;color:#e9d5ff;margin:5px 0}.uv-rev-bar .track{flex:1;height:9px;background:#3b0764;border-radius:99px;overflow:hidden}.uv-rev-bar .fill{height:100%;background:linear-gradient(90deg,#f59e0b,#fbbf24);border-radius:99px}'+
 '.uv-rev-item{padding:15px 0;border-bottom:1px solid rgba(168,85,247,.35)}.uv-rev-item:last-of-type{border-bottom:0}'+
 '.uv-rev-head{display:flex;align-items:center;gap:11px}.uv-rev-ava{width:42px;height:42px;flex:0 0 42px;border-radius:50%;background:linear-gradient(160deg,#7e22ce,#2a0640);border:1.5px solid #f59e0b;display:flex;align-items:center;justify-content:center;font-weight:800;color:#fbbf24;font-size:17px}'+
 '.uv-rev-name{font-weight:800;font-size:15.5px}.uv-rev-badge{display:inline-block;background:#14532d;color:#86efac;border:1px solid #22c55e;border-radius:999px;padding:2px 9px;font-size:11px;font-weight:800;margin-left:7px;vertical-align:2px}'+
 '.uv-rev-meta{color:#c4b5fd;font-size:12.5px;margin-top:2px}'+
 '.uv-rev-stars i,.uv-rev-avg .stars i,.uv-rev-topstars i{font-style:normal}.uv-rev-stars{color:#fbbf24;font-size:17px;letter-spacing:2px;margin:8px 0 4px}.uv-rev-stars .off,.uv-rev-avg .stars .off,.uv-rev-topstars .off{color:#5b21b6}'+
 '.uv-rev-text{color:#f5f3ff;font-size:15px;line-height:1.55;margin:0}'+
 '.uv-rev-empty{color:#e9d5ff;font-size:15px;line-height:1.6;text-align:center;padding:16px 6px 8px}'+
 '.uv-rev-topstars{color:#fbbf24;font-size:16px;letter-spacing:2px;margin:2px 0 4px}.uv-rev-topstars span{color:#e9d5ff;font-size:13.5px;letter-spacing:0;margin-left:7px}';
 document.head.appendChild(st);
 function starRow(n){var s='';for(var i=1;i<=5;i++)s+='<i class="'+(i<=n?'':'off')+'">★</i>';return s}
 function fmtRevDate(v){
  if(!v)return '';
  var d=new Date(typeof v==='number'||/^\d+$/.test(String(v))?Number(v):v);
  if(!isNaN(d.getTime())&&(typeof v==='number'||/^\d+$/.test(String(v))||/\d{4}-\d{2}-\d{2}|GMT|UTC/.test(String(v))))
   return d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
  return String(v);
 }
 var sec=document.createElement('section');sec.className='uv-rev';sec.id='uvReviews';
 sec.innerHTML='<h3>Customer Reviews</h3><p class="sub">Reviews for this gift only — '+esc(gift.name)+'.</p>'
  +'<p class="uv-rev-empty">Loading reviews…</p>';
 host.appendChild(sec);
 function render(list){
  list=(list||[]).filter(function(r){return r&&Number(r.stars)>=1&&Number(r.stars)<=5});
  list.forEach(function(r){r.stars=Math.round(Number(r.stars))});
  if(!list.length){
   sec.innerHTML='<h3>Customer Reviews</h3><p class="sub">Reviews for this gift only — '+esc(gift.name)+'.</p>'
    +'<p class="uv-rev-empty">No ratings yet — be the first after your order is delivered.</p>';
   return;
  }
  var total=list.length,sum=list.reduce(function(a,r){return a+r.stars},0),avg=sum/total,bars=[0,0,0,0,0,0];
  list.forEach(function(r){bars[r.stars]++});
  var barsHtml='';
  for(var i=5;i>=1;i--){var pct=Math.round(bars[i]/total*100);
   barsHtml+='<div class="uv-rev-bar"><span>'+i+' ★</span><div class="track"><div class="fill" style="width:'+pct+'%"></div></div><span>'+pct+'%</span></div>'}
  sec.innerHTML=
   '<h3>Customer Reviews</h3><p class="sub">Reviews for this gift only — '+esc(gift.name)+'.</p>'
  +'<div class="uv-rev-sum"><div class="uv-rev-avg"><b>'+avg.toFixed(1)+'</b><div class="stars">'+starRow(Math.round(avg))+'</div><span>'+total+(total==1?' rating':' ratings')+'</span></div>'
  +'<div class="uv-rev-bars">'+barsHtml+'</div></div>'
  +list.map(function(r){
     var name=String(r.name||'Customer').trim()||'Customer';
     var meta=[fmtRevDate(r.date),r.code?('Code: '+r.code):''].filter(Boolean).join(' · ');
     return '<div class="uv-rev-item"><div class="uv-rev-head"><div class="uv-rev-ava">'+esc(name.charAt(0).toUpperCase())+'</div>'
     +'<div><span class="uv-rev-name">'+esc(name)+'</span>'
     +'<span class="uv-rev-badge">✓ Verified Purchase</span>'
     +(meta?'<div class="uv-rev-meta">'+esc(meta)+'</div>':'')+'</div></div>'
     +'<div class="uv-rev-stars">'+starRow(r.stars)+'</div>'
     +(r.text?'<p class="uv-rev-text">'+esc(r.text)+'</p>':'')+'</div>';
    }).join('');
  var box=host.querySelector('.uv-ind-box h3');
  if(box){
   var old=host.querySelector('.uv-rev-topstars');if(old)old.remove();
   var line=document.createElement('div');line.className='uv-rev-topstars';
   line.innerHTML=starRow(Math.round(avg))+'<span>'+avg.toFixed(1)+' · '+total+(total==1?' rating':' ratings')+' · <a href="#uvReviews" style="color:#fde68a">Read reviews</a></span>';
   box.parentNode.insertBefore(line,box.nextSibling);
  }
 }
 var revLoaded=false,revCount=0,revLastTry=0;
 function loadReviews(attempt){
  revLastTry=Date.now();
  uvJsonp({action:'reviews',codes:codes.join(',')},15000).then(function(res){
   if(res&&res.ok){revLoaded=true;revCount=(res.reviews||[]).length;render(res.reviews||[]);return}
   if(attempt<3){setTimeout(function(){loadReviews(attempt+1)},1500*attempt);return}
   sec.innerHTML='<h3>Customer Reviews</h3><p class="sub">Reviews for this gift only — '+esc(gift.name)+'.</p>'
    +'<p class="uv-rev-empty">Reviews could not be loaded right now. Please refresh the page to try again.</p>';
  });
 }
 loadReviews(1);
 // Review submit pannitu indha page-ku thirumba vandha (tab switch / back) auto refresh:
 document.addEventListener('visibilitychange',function(){
  if(document.visibilityState=='visible'&&(!revLoaded||revCount===0)&&Date.now()-revLastTry>8000)loadReviews(1);
 });
 window.addEventListener('pageshow',function(e){
  if(e.persisted&&(!revLoaded||revCount===0))loadReviews(1);
 });
})();
window.UV_INDIVIDUAL_READY=true;
})();

// Scroll restore (2026-12-20, Karthik correction): category list-la keezha
// scroll panni oru gift open pannitu back vandha, list top-ku pogama
// click panna gift position-ke thirumba poganum.
(function(){
 var KEY='uvListScrollV1';
 function load(){try{return JSON.parse(sessionStorage.getItem(KEY)||'null')}catch(e){return null}}
 function save(v){try{sessionStorage.setItem(KEY,JSON.stringify(v))}catch(e){}}
 function clear(){try{sessionStorage.removeItem(KEY)}catch(e){}}
 var page=location.pathname.split('/').pop();
 if(page!='gift-detail.html'){clear();return}
 var q=new URLSearchParams(location.search),cat=q.get('cat'),gift=q.get('gift');
 if(!cat||gift)return; // detail page: pending apdiye irukatum
 // List page: card click-la position save
 document.querySelectorAll('.uv-ind-cardlink').forEach(function(a){
  a.addEventListener('click',function(){
   var u;try{u=new URL(a.getAttribute('href'),location.href)}catch(e){return}
   save({cat:cat,gift:u.searchParams.get('gift')||'',code:u.searchParams.get('code')||'',y:Math.round(window.scrollY||window.pageYOffset||0),ts:Date.now(),pending:true});
  },true);
 });
 // Back vandha restore (site back + browser/phone back rendu-me list reload dhaan)
 var st=load();
 if(!st||!st.pending||st.cat!==cat||Date.now()-(st.ts||0)>30*60*1000){if(st&&!st.pending)clear();return}
 clear(); // one-time restore; fresh category open top-la dhaan start aaganum
 var card=null;
 document.querySelectorAll('.uv-ind-cardlink').forEach(function(a){
  try{var u=new URL(a.getAttribute('href'),location.href);if(u.searchParams.get('gift')===st.gift)card=a.closest('.uv-ind-card')||a}catch(e){}
 });
 function restore(){
  var target=(typeof st.y=='number')?st.y:0;
  if(card){var top=card.getBoundingClientRect().top+(window.scrollY||0);target=Math.max(0,Math.min(target,top-70));if(Math.abs(target-(top-70))>window.innerHeight)target=Math.max(0,top-70)}
  window.scrollTo(0,target);
 }
 if('scrollRestoration' in history)history.scrollRestoration='manual';
 // Flick fix (2026-12-20): restore once; user scroll panna start pannita
 // pending timers cancel — illana timers thirumba adhe gift-ku izhukum.
 var cancelled=false,timers=[];
 function cancelRestore(){cancelled=true;timers.forEach(clearTimeout);timers=[]}
 ['touchstart','wheel','pointerdown','keydown'].forEach(function(ev){
  window.addEventListener(ev,cancelRestore,{passive:true,once:true});
 });
 restore();
 requestAnimationFrame(function(){if(!cancelled)restore()});
 timers.push(setTimeout(function(){if(!cancelled)restore()},120));
 timers.push(setTimeout(function(){cancelRestore()},600));
 if(card){
  card.style.transition='box-shadow .3s ease, outline-color .3s ease';
  card.style.outline='3px solid #fbbf24';card.style.outlineOffset='2px';
  card.style.boxShadow='0 0 0 3px rgba(251,191,36,.55),0 12px 28px rgba(0,0,0,.35)';
  setTimeout(function(){card.style.outline='';card.style.outlineOffset='';card.style.boxShadow=''},2600);
 }
})();

// Category scroll restore v2 (2026-12-20, Karthik correction): category
// open pannitu back vandha (site back button aanalum, phone/browser back
// aanalum) page top-ku pogama andha category position-ke thirumba poganum.
// Home category row, home occasion grid, gifts.html category grid — moonum cover.
// Site back list-la irundhu gifts.html-ku pogum, so angayum tile position restore.
(function(){
 var KEY='uvCatScrollV2';
 function load(){try{return JSON.parse(sessionStorage.getItem(KEY)||'null')}catch(e){return null}}
 function save(v){try{sessionStorage.setItem(KEY,JSON.stringify(v))}catch(e){}}
 function clear(){try{sessionStorage.removeItem(KEY)}catch(e){}}
 var page=location.pathname.split('/').pop();
 var isHome=(page===''||page==='index.html');
 var isGifts=(page==='gifts.html');
 if(!isHome&&!isGifts)return; // category/detail page: pending apdiye irukatum
 function tileCat(a){
  try{var u=new URL(a.getAttribute('href')||'',location.href);return u.searchParams.get('cat')||''}catch(e){return ''}
 }
 // Category tile tap: position save (delegation — dynamic tiles-um cover, touch click-um varum)
 document.addEventListener('click',function(e){
  var a=e.target&&e.target.closest?e.target.closest('a.cat'):null;
  if(!a)return;
  var cat=tileCat(a);if(!cat)return;
  var row=document.getElementById('catRow');
  save({src:isHome?'home':'gifts',cat:cat,y:Math.round(window.scrollY||window.pageYOffset||0),
        x:(row&&a.closest('#catRow'))?Math.round(row.scrollLeft||0):null,
        ts:Date.now(),pending:true});
 },true);
 function findTile(cat){
  var found=null;
  document.querySelectorAll('#catRow a.cat,#catGrid a.cat').forEach(function(a){if(!found&&tileCat(a)===cat)found=a});
  return found;
 }
 function tryRestore(){
  var st=load();
  if(!st||!st.pending||Date.now()-(st.ts||0)>30*60*1000){if(st)clear();return}
  clear(); // one-time restore; fresh open top-la dhaan start aaganum
  var tile=findTile(st.cat);
  var row=document.getElementById('catRow');
  function restore(){
   if(isHome&&st.src==='home'){
    if(row&&st.x!=null)row.scrollLeft=st.x;
    window.scrollTo(0,st.y||0);
   }else if(isGifts&&st.src==='gifts'){
    window.scrollTo(0,st.y||0);
   }else if(tile){
    // vera page-la irundhu vandha (home->list->site back->gifts): tile position-ke po
    var top=tile.getBoundingClientRect().top+(window.scrollY||0);
    window.scrollTo(0,Math.max(0,top-140));
   }
  }
  if('scrollRestoration' in history)history.scrollRestoration='manual';
  // Flick fix (2026-12-20): restore once; user scroll panna start pannita
  // pending timers cancel — illana timers thirumba adhe category-ku izhukum.
  var cancelled=false,timers=[];
  function cancelRestore(){cancelled=true;timers.forEach(clearTimeout);timers=[]}
  ['touchstart','wheel','pointerdown','keydown'].forEach(function(ev){
   window.addEventListener(ev,cancelRestore,{passive:true,once:true});
  });
  restore();
  requestAnimationFrame(function(){if(!cancelled)restore()});
  timers.push(setTimeout(function(){if(!cancelled)restore()},120));
  timers.push(setTimeout(function(){if(!cancelled)restore()},350));
  timers.push(setTimeout(function(){cancelRestore()},700));
  if(tile){
   tile.style.transition='box-shadow .3s ease, outline-color .3s ease';
   tile.style.outline='3px solid #fbbf24';tile.style.outlineOffset='2px';
   tile.style.boxShadow='0 0 0 3px rgba(251,191,36,.55),0 12px 28px rgba(0,0,0,.35)';
   setTimeout(function(){tile.style.outline='';tile.style.outlineOffset='';tile.style.boxShadow=''},2600);
  }
 }
 tryRestore();
 window.addEventListener('pageshow',function(e){if(e.persisted)tryRestore()});
})();

/* UV Studio customer file upload — Photo / Video / PDF (v15 client)
   Limits: image auto-compressed to max 2400px JPEG; video max 25 MB; PDF max 20 MB.
   One file per request (Apps Script POST body limit ~50 MB, base64 adds ~33%). */
(function(){
var UV_UPLOAD_URL=(typeof UV_STATUS_URL!=='undefined'&&UV_STATUS_URL)||window.UV_ORDER_STATUS_URL||window.UV_ORDER_ALERT_URL||'https://script.google.com/macros/s/AKfycbzJW9amuxEKKcpqt694dcvu5KIXCPzCVrX6A9ZHbHggwa_0ck8fz4lb6TCwsCItNn29/exec';
var LIM={image:25*1024*1024,video:25*1024*1024,pdf:20*1024*1024};
function kindOf(f){
  var t=(f.type||'').toLowerCase(),n=(f.name||'').toLowerCase();
  if(['image/jpeg','image/png','image/webp'].indexOf(t)>=0||/\.(jpe?g|png|webp)$/.test(n))return'image';
  if(['video/mp4','video/quicktime','video/webm'].indexOf(t)>=0||/\.(mp4|mov|webm)$/.test(n))return'video';
  if(t==='application/pdf'||/\.pdf$/.test(n))return'pdf';
  return'';
}
function mimeOf(f,k){
  var t=(f.type||'').toLowerCase(),n=(f.name||'').toLowerCase();
  if(k==='pdf')return'application/pdf';
  if(k==='video')return /\.mov$/.test(n)?'video/quicktime':(/\.webm$/.test(n)?'video/webm':'video/mp4');
  return /\.png$/.test(n)?'image/png':(/\.webp$/.test(n)?'image/webp':'image/jpeg');
}
function fmtMB(b){return (b/1048576).toFixed(b>=10485760?0:1)+' MB'}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function readB64(blob){return new Promise(function(res,rej){var r=new FileReader();r.onload=function(){res(String(r.result).split(',')[1]||'')};r.onerror=rej;r.readAsDataURL(blob)})}
function compressImage(f){return new Promise(function(res){
  var url=URL.createObjectURL(f),img=new Image();
  img.onload=function(){try{
    var scale=Math.min(1,2400/Math.max(img.naturalWidth,img.naturalHeight));
    var c=document.createElement('canvas');c.width=Math.round(img.naturalWidth*scale);c.height=Math.round(img.naturalHeight*scale);
    c.getContext('2d').drawImage(img,0,0,c.width,c.height);
    c.toBlob(function(b){URL.revokeObjectURL(url);res(b&&b.size<f.size?b:f)},'image/jpeg',0.88);
  }catch(e){URL.revokeObjectURL(url);res(f)}};
  img.onerror=function(){URL.revokeObjectURL(url);res(f)};
  img.src=url;
})}
function postFile(payload,onProg){return new Promise(function(res,rej){
  var body=JSON.stringify(payload);
  function attempt(n){
    fetch(UV_UPLOAD_URL,{method:'POST',credentials:'omit',cache:'no-store',headers:{'Content-Type':'text/plain;charset=utf-8'},body:body})
    .then(function(r){return r.text()})
    .then(function(t){
      var j=null;try{j=JSON.parse(t)}catch(e){}
      if(j&&j.ok){onProg(100);res(j)}
      else if(j&&j.error){rej(new Error(j.error))}
      else if(n<2){setTimeout(function(){attempt(n+1)},1500)}
      else rej(new Error('Upload failed. Please check your internet and try again.'));
    })
    .catch(function(){
      if(n<2){setTimeout(function(){attempt(n+1)},1500)}
      else rej(new Error('Upload failed. Please check your internet and try again.'));
    });
  }
  onProg(30);attempt(0);
})}
/* Build upload UI inside container. getCreds() -> {orderId, whatsapp} or null. */
window.uvFileUploadUI=function(box,getCreds){
  if(!box||box.__uvUp)return;box.__uvUp=true;
  box.innerHTML=
   '<div style="border:2px dashed #a855f7;border-radius:20px;padding:18px 14px;margin:14px 0;background:rgba(124,58,237,.10);text-align:center">'
  +'<b style="font-size:18px">📤 Upload Your Photo / Video / PDF</b>'
  +'<p style="color:#e9d5ff;line-height:1.55;margin:8px 0 12px;font-size:14px">Upload the photo, video or PDF file for your gift here.<br>You can select multiple files.</p>'
  +'<input type="file" class="uvUpFile" accept="image/jpeg,image/png,image/webp,video/mp4,video/quicktime,video/webm,application/pdf,.jpg,.jpeg,.png,.webp,.mp4,.mov,.webm,.pdf" multiple hidden>'
  +'<button type="button" class="uvUpPick" style="display:block;width:100%;border:0;cursor:pointer;font-weight:800;padding:14px;border-radius:999px;font-size:16px;background:linear-gradient(135deg,#f59e0b,#fbbf24);color:#3b1d00">📁 Choose Files</button>'
  +'<div class="uvUpList" style="text-align:left;margin:10px 0"></div>'
  +'<div class="uvUpBarWrap" hidden style="height:10px;background:rgba(255,255,255,.15);border-radius:99px;overflow:hidden;margin:10px 0"><i class="uvUpBar" style="display:block;height:100%;width:0;background:linear-gradient(90deg,#f59e0b,#22c55e);transition:width .25s"></i></div>'
  +'<div class="uvUpStatus" style="font-size:13px;color:#d8b4fe;line-height:1.6">Photo: JPG / PNG / WebP (original quality) · Video: MP4 / MOV / WebM, up to 25 MB · PDF: up to 20 MB · Maximum 10 files at a time</div>'
  +'<textarea class="uvUpDesc" rows="4" maxlength="5000" placeholder="Description — name, date, text to print, design details..." style="display:block;width:100%;box-sizing:border-box;margin-top:12px;padding:12px;border-radius:14px;border:1px solid rgba(168,85,247,.6);background:rgba(0,0,0,.25);color:#fff;font-size:15px;font-family:inherit;resize:vertical"></textarea>'
  +'<button type="button" class="uvUpDescSave" style="display:block;width:100%;border:0;cursor:pointer;font-weight:800;padding:12px;border-radius:999px;font-size:15px;margin-top:8px;background:rgba(168,85,247,.25);color:#e9d5ff;border:1px solid #a855f7">📝 Save Description</button>'
  +'<button type="button" class="uvUpSend" hidden style="display:block;width:100%;border:0;cursor:pointer;font-weight:800;padding:14px;border-radius:999px;font-size:16px;margin-top:10px;background:linear-gradient(135deg,#7c3aed,#a855f7);color:#fff">⬆ Upload Files</button>'
  +'</div>';
  var input=box.querySelector('.uvUpFile'),pick=box.querySelector('.uvUpPick'),send=box.querySelector('.uvUpSend'),
      list=box.querySelector('.uvUpList'),status=box.querySelector('.uvUpStatus'),
      barWrap=box.querySelector('.uvUpBarWrap'),bar=box.querySelector('.uvUpBar');
  var items=[]; // {file,kind,row,stateEl}
  var descEl=box.querySelector('.uvUpDesc'),descSave=box.querySelector('.uvUpDescSave');
  function saveDescription(creds){
    var text=(descEl&&descEl.value||'').trim();if(!text)return Promise.resolve(false);
    return postFile({type:'description',orderId:creds.orderId,whatsapp:creds.whatsapp,description:text},function(){})
      .then(function(){if(descSave)descSave.textContent='✓ Description Saved';return true});
  }
  if(descSave)descSave.onclick=function(){
    var creds=getCreds&&getCreds();
    if(!creds||!creds.orderId||!creds.whatsapp){status.innerHTML='<span style="color:#fca5a5;font-weight:800">Please wait for your Order ID, then try again.</span>';return}
    if(!(descEl.value||'').trim()){status.textContent='Please enter a description first.';return}
    descSave.disabled=true;descSave.textContent='Saving…';
    saveDescription(creds).then(function(){descSave.disabled=false;
      status.innerHTML='<span style="color:#86efac;font-weight:800">✓ Description saved!</span>'})
    .catch(function(e){descSave.disabled=false;descSave.textContent='📝 Save Description';
      status.innerHTML='<span style="color:#fca5a5;font-weight:800">'+esc(e.message||'Save failed. Please try again.')+'</span>'});
  };
  pick.onclick=function(){input.click()};
  input.onchange=function(){
    var files=[].slice.call(input.files||[]).slice(0,10);input.value='';
    files.forEach(function(f){
      var k=kindOf(f);
      var row=document.createElement('div');
      row.style.cssText='display:flex;gap:10px;align-items:center;background:rgba(255,255,255,.07);border:1px solid rgba(168,85,247,.45);border-radius:14px;padding:8px 10px;margin:8px 0';
      var thumb;
      if(k==='image'){thumb='<img src="'+URL.createObjectURL(f)+'" style="width:46px;height:46px;object-fit:cover;border-radius:10px;border:2px solid #fbbf24;flex:none">'}
      else{thumb='<span style="width:46px;height:46px;border-radius:10px;background:#3b0764;display:grid;place-items:center;font-size:24px;flex:none">'+(k==='video'?'🎬':(k==='pdf'?'📄':'⚠️'))+'</span>'}
      var err=!k?'Only photo, video or PDF files are allowed.':(f.size>LIM[k]?(k==='video'?'Video is larger than 25 MB. Please choose a smaller video, or send it on WhatsApp.':'PDF is larger than 20 MB. Please choose a smaller PDF, or send it on WhatsApp.'):'');
      row.innerHTML=thumb+'<span style="flex:1;min-width:0"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:14px">'+esc(f.name)+'</b>'
        +'<small style="color:#d8b4fe">'+(k?k.toUpperCase():'Unsupported')+' · '+fmtMB(f.size)+'</small>'
        +(err?'<small style="display:block;color:#fca5a5">'+err+'</small>':'')
        +'</span><span class="uvUpState" style="font-size:12px;font-weight:800;color:'+(err?'#fca5a5':'#a7f3d0')+'">'+(err?'✕':'Ready')+'</span>';
      list.appendChild(row);
      if(!err)items.push({file:f,kind:k,row:row,state:row.querySelector('.uvUpState')});
    });
    if(items.length){send.hidden=false;pick.textContent='📁 Add More Files';
      status.textContent=items.length+' file(s) ready — tap Upload Files.'}
  };
  send.onclick=function(){
    var creds=getCreds&&getCreds();
    if(!creds||!creds.orderId||!creds.whatsapp){status.innerHTML='<span style="color:#fca5a5;font-weight:800">Please wait for your Order ID, then try again.</span>';return}
    send.disabled=true;pick.disabled=true;barWrap.hidden=false;
    var total=items.length,done=0;
    function next(i){
      if(i>=items.length){
        bar.style.width='100%';
        status.innerHTML='<span style="color:#86efac;font-weight:800;font-size:16px">✓ Files received!</span><br>Your file(s) have reached UV Studio. We will start designing your gift.';
        items=[];send.hidden=false;send.disabled=false;pick.disabled=false;send.textContent='⬆ Upload More Files';
        saveDescription(creds).catch(function(){});if(box.__uvOnDone)box.__uvOnDone(done);
        return;
      }
      var it=items[i];it.state.textContent='Uploading…';it.state.style.color='#fde68a';
      var prep=Promise.resolve(it.file);
      prep.then(function(blob){
        var mime=it.kind==='image'&&blob.type==='image/jpeg'?'image/jpeg':mimeOf(it.file,it.kind);
        return readB64(blob).then(function(b64){
          return postFile({type:'file-upload',orderId:creds.orderId,whatsapp:creds.whatsapp,
            fileName:it.file.name,mime:mime,data:b64},function(p){
            bar.style.width=Math.round(((i+p/100)/total)*100)+'%';
            status.textContent='Uploading file '+(i+1)+' of '+total+'… '+p+'%';
          });
        });
      }).then(function(){
        done++;it.state.textContent='✓ Uploaded';it.state.style.color='#86efac';next(i+1);
      }).catch(function(e){
        it.state.textContent='✕ Failed';it.state.style.color='#fca5a5';
        status.innerHTML='<span style="color:#fca5a5;font-weight:800">'+esc(e.message||'Upload failed.')+'</span><br>Tap Upload Files to try the remaining file(s) again.';
        items=items.slice(i);send.disabled=false;pick.disabled=false;barWrap.hidden=true;
      });
    }
    next(0);
  };
};
})();


/* v15 customer file upload (Photo/Video/PDF) — Thank-You popup */
(function(){
 function tryInsert(){
  var m=document.getElementById('thanksMask'); if(!m) return;
  if(m.querySelector('.uvUpHost')) return;
  var pay=m.querySelector('#payAdvance'); if(!pay) return;
  var host=document.createElement('a'); host.className='uvUpHost'; host.href='upload.html';
  host.textContent='📤 Upload Files & Description';
  host.style.cssText='display:block;width:100%;box-sizing:border-box;text-align:center;text-decoration:none;font-weight:800;padding:15px 18px;border-radius:999px;margin:12px 0 0;background:linear-gradient(135deg,#f59e0b,#fbbf24);color:#3b1d00;font-size:16px';
  var grid=pay.closest('div'); grid.parentNode.insertBefore(host,grid);
 }
 new MutationObserver(tryInsert).observe(document.body,{childList:true,subtree:true});
 tryInsert();
})();

