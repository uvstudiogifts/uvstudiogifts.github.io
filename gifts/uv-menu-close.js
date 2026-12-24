/* uv topMenu auto-close v1: tap outside / swipe / scroll closes menu */
(function(){var m=document.getElementById('topMenu');if(!m||window.__uvMenuAutoClose)return;window.__uvMenuAutoClose=1;
function close(){m.classList.remove('on')}
function inside(t){if(!t||!t.closest)return false;if(t.closest('#topMenu'))return true;var b=t.closest('a,button');return !!(b&&(b.getAttribute('aria-label')==='Menu'||(b.getAttribute('onclick')||'').indexOf('toggleTopMenu')>-1))}
document.addEventListener('pointerdown',function(e){if(m.classList.contains('on')&&!inside(e.target))close()},true);
var sx=0,sy=0,down=false,startIn=false;
document.addEventListener('touchstart',function(e){var t=e.touches&&e.touches[0];if(t){sx=t.clientX;sy=t.clientY;down=true;startIn=inside(e.target)}},{passive:true});
document.addEventListener('touchmove',function(e){if(!down||startIn||!m.classList.contains('on'))return;var t=e.touches&&e.touches[0];if(t&&(Math.abs(t.clientX-sx)>10||Math.abs(t.clientY-sy)>10)){close();down=false}},{passive:true});
document.addEventListener('touchend',function(){down=false},{passive:true});
window.addEventListener('scroll',function(){if(m.classList.contains('on'))close()},{passive:true});
window.addEventListener('wheel',function(e){if(m.classList.contains('on')&&!inside(e.target))close()},{passive:true});
})();