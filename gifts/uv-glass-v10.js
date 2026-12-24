
/* Home page: no back float. Present bottom-center back (#uvOneBackBar, 42px)
   stays as-is for detail/occasion/tool views only. Preview filename is not
   index.html, so the original page check missed home — this fixes that. */
(function(){
 function homeBackFix(){
  var bar=document.getElementById('uvOneBackBar');if(!bar)return;
  var dv=document.getElementById('detailView');
  var detail=dv&&(dv.classList.contains('on')||(dv.offsetParent!==null&&getComputedStyle(dv).display!=='none'&&dv.querySelector('.backbtn')));
  var occ=new URLSearchParams(location.search).get('occ');
  var tool=['szPosters','szGreet','szFrame','szCard'].some(function(id){var e=document.getElementById(id);return e&&!e.hidden;});
  if(!detail&&!occ&&!tool){bar.style.display='none';}
 }
 homeBackFix();window.addEventListener('load',homeBackFix);
 new MutationObserver(homeBackFix).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class','hidden']});
 
})();
