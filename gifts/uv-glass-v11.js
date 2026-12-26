
(function(){
var icons=[
'<svg viewBox="0 0 24 24"><path d="M12 21c-5-3.2-8-6.1-8-9.6C4 8.6 6 6.5 8.5 6.5c1.5 0 2.8.8 3.5 2 .7-1.2 2-2 3.5-2C18 6.5 20 8.6 20 11.4c0 3.5-3 6.4-8 9.6z"/></svg>',
'<svg viewBox="0 0 24 24"><path d="M9 3h6l1 4-4 3-4-3 1-4zM8 7L5 21h14L16 7M12 10v11"/></svg>',
'<svg viewBox="0 0 24 24"><circle cx="9" cy="15" r="5"/><circle cx="15" cy="15" r="5"/><path d="M9 10l-2-5h4l-2 5zM15 10l-2-5h4l-2 5z"/></svg>',
'<svg viewBox="0 0 24 24"><path d="M4 21h16M5 21v-7h14v7M5 14c2 1.6 4 1.6 7 0s5-1.6 7 0M12 10V6M12 3.5c.8.8.8 1.7 0 2.5-.8-.8-.8-1.7 0-2.5z"/></svg>'];
function add(){document.querySelectorAll('.occ a').forEach(function(a,i){if(a.querySelector('.uv-occ-ic'))return;var sp=document.createElement('span');sp.className='uv-occ-ic';sp.innerHTML=icons[i%icons.length];a.prepend(sp)})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
var _t=0,_iv=setInterval(function(){add();_t++;if(_t>=10||document.querySelector('.occ a .uv-occ-ic'))clearInterval(_iv);},1500);
})();
