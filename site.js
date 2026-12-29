(function(){
var bar;
function name(a){var t=a.textContent.replace(/\s*\((скачать )?mp3\)/,'').trim();if(/^\[?mp3\]?$/i.test(t)){var r=a.closest('tr'),l=r&&r.querySelector('a:not(.mp3)');t=l?l.textContent.trim():(document.querySelector('#content h1')||{}).textContent||'';}return t;}
function play(a){
  if(!bar){bar=document.createElement('div');bar.className='now';bar.innerHTML='<span></span><audio controls></audio><button aria-label="Закрыть">×</button>';document.body.appendChild(bar);document.body.style.paddingBottom='70px';
    bar.lastChild.onclick=function(){bar.children[1].pause();bar.style.display='none';};}
  bar.style.display='flex';bar.firstChild.textContent=name(a);var p=bar.children[1];p.src=a.href;var r=p.play();if(r&&r.catch)r.catch(function(){});
}
document.addEventListener('click',function(e){
  var a=e.target.closest('a');
  if(a&&/\.mp3$/.test(a.getAttribute('href')||'')&&!e.ctrlKey&&!e.metaKey){e.preventDefault();play(a);return;}
  if(a&&(a.classList.contains('zoom')||/\.(jpe?g|png|gif)$/i.test(a.getAttribute('href')||''))&&!e.ctrlKey&&!e.metaKey){e.preventDefault();var d=document.createElement('div');d.className='big';var i=new Image();i.src=a.href;i.alt='';d.appendChild(i);d.onclick=function(){d.remove();};document.body.appendChild(d);}
});
var mb=document.getElementById('menu');if(mb)mb.onclick=function(){var o=mb.parentNode.classList.toggle('open');mb.setAttribute('aria-expanded',o);};
document.addEventListener('keydown',function(e){if(e.key==='Escape'){var d=document.querySelector('.big');if(d)d.remove();}});
})();
