{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],A=new Audio();A.preload='metadata';
const PL='<path d="M5 3v18l16-9z"/>',PA='<path d="M5 3h5v18H5zM14 3h5v18h-5z"/>';
let q=null,n=0,semi=0;
const mm=s=>isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'0:00';
const cur=()=>q&&Q[q][n];
function mark(){
  const on=!A.paused;$('#pp svg').innerHTML=on?PA:PL;
  $$('[data-q]').forEach(b=>{const me=q===b.dataset.q&&(+b.dataset.i===n);b.closest('li')?.classList.toggle('is',me);const s=b.querySelector('svg');if(s)s.innerHTML=me&&on?PA:PL;});
}
function load(k,i,go){
  q=k;n=i;const t=cur();A.src=t.m;$('#pt').textContent=t.t;$('#pt').href=t.u;$('#pa').textContent=t.a;$('#player').hidden=false;document.body.classList.add('playing');
  const f=$('#film');if(f&&!f.paused)f.pause();
  if(go)A.play().catch(()=>{});
  if('mediaSession' in navigator)navigator.mediaSession.metadata=new MediaMetadata({title:t.t,artist:'Бекхан',album:t.a});
  mark();
}
const step=d=>{if(!q)return;const l=Q[q].length;if(n+d<0||n+d>=l){A.pause();return;}load(q,n+d,true);};
A.onplay=A.onpause=mark;A.onended=()=>step(1);
A.ontimeupdate=()=>{const d=A.duration||cur()?.d||1;$('#bar i').style.width=A.currentTime/d*100+'%';$('#tm').textContent=mm(A.currentTime)+' / '+mm(d);};
$('#pp').onclick=()=>A.paused?A.play():A.pause();$('#prev').onclick=()=>A.currentTime>4?A.currentTime=0:step(-1);$('#next').onclick=()=>step(1);
const X=document.createElement('button');X.id='cl';X.type='button';X.setAttribute('aria-label','Закрыть плеер');X.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.600 3.500 12 9.900l6.400-6.400 2.100 2.100L14.100 12l6.400 6.400-2.100 2.100L12 14.100l-6.400 6.400-2.100-2.100L9.900 12 3.500 5.600z"/></svg>';$('#player').append(X);
X.onclick=()=>{A.pause();A.removeAttribute('src');A.load();q=null;$('#player').hidden=true;document.body.classList.remove('playing');if('mediaSession' in navigator)navigator.mediaSession.metadata=null;mark();};
$('#bar').onclick=e=>{const d=A.duration||cur()?.d;if(d)A.currentTime=e.offsetX/$('#bar').clientWidth*d;};
if('mediaSession' in navigator){navigator.mediaSession.setActionHandler('nexttrack',()=>step(1));navigator.mediaSession.setActionHandler('previoustrack',()=>step(-1));}

/* аккорды: тональность в русской записи, си-бемоль это B, си это H */
const N=['C','C#','D','D#','E','F','F#','G','G#','A','B','H'],F={Db:1,Eb:3,Gb:6,Ab:8,'A#':10,Hb:10,Cb:11,'E#':5,'H#':0};
const sh=c=>c.replace(/[A-H](?:#|b(?!\d))?/g,x=>{const i=N.indexOf(x)>=0?N.indexOf(x):F[x];return i==null?x:N[(i+semi+120)%12];});
function chords(){
  $$('#ly [data-c]').forEach(e=>{e.dataset.o??=e.dataset.c;const v=sh(e.dataset.o);e.dataset.c=v;if(e.tagName==='B')e.textContent=v;});
  const o=$('#to');if(o){const a=Math.abs(semi),w=a===1?'полутон':a<5?'полутона':'полутонов';o.textContent=semi?(semi>0?'выше':'ниже')+' на '+a+' '+w:'исходная тональность';}
}
function init(){
  semi=0;const l=$('#ly');let v='1';try{v=localStorage.getItem('ch')??'1';}catch{}
  const b=$('#ch');if(l&&b){l.classList.toggle('on1',v==='1');b.textContent=v==='1'?'Убрать аккорды':'Показать аккорды';b.setAttribute('aria-pressed',v==='1');}
  mark();
}
/* просмотр фотографий */
let lb,fi=0;
function shot(i){
  const L=$$('[data-f]');if(!L.length)return;fi=(i+L.length)%L.length;const b=L[fi];
  if(!lb){lb=document.createElement('dialog');lb.id='lb';lb.setAttribute('aria-label','Фотография');
    const v=(n,l,p)=>'<button type="button" data-lb="'+n+'" aria-label="'+l+'"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+p+'"/></svg></button>';
    lb.innerHTML='<img alt=""><div><p></p>'+v(-1,'Предыдущая','M16 3v18L5 12z')+v(1,'Следующая','M8 3v18l11-9z')+v(0,'Закрыть','M5.600 3.500 12 9.900l6.400-6.400 2.100 2.100L14.100 12l6.400 6.400-2.100 2.100L12 14.100l-6.400 6.400-2.100-2.100L9.900 12 3.500 5.600z')+'</div>';
    document.body.append(lb);
    lb.onclick=e=>{const b=e.target.closest('[data-lb]');if(b){+b.dataset.lb?shot(fi+ +b.dataset.lb):lb.close();}else if(e.target===lb||e.target.tagName==='IMG')lb.close();};
    lb.onkeydown=e=>{if(e.key==='ArrowRight')shot(fi+1);if(e.key==='ArrowLeft')shot(fi-1);};
    let x0=0;lb.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)shot(fi+(d<0?1:-1));},{passive:true});}
  const m=lb.querySelector('img');m.src=b.dataset.src;m.alt=b.querySelector('img').alt;lb.querySelector('p').textContent=m.alt;if(!lb.open)lb.showModal();
}
const same=a=>a.origin===location.origin&&/\.html$|\/$/.test(a.pathname)&&!a.target&&!('old' in a.dataset);
async function go(url,push){
  try{
    const r=await fetch(url);if(!r.ok)throw 0;const d=new DOMParser().parseFromString(await r.text(),'text/html');if(!d.querySelector('#main'))throw 0;
    $('#main').replaceWith(d.querySelector('#main'));document.title=d.title;const p=document.body.classList.contains('playing');document.body.className=d.body.className;if(p)document.body.classList.add('playing');
    if(push)history.pushState({},'',url);
    const h=new URL(url,location.href).hash;const t=h&&$(h);if(t)t.scrollIntoView();else scrollTo({top:0,behavior:'instant'});
    init();
  }catch{location.href=url;}
}
addEventListener('popstate',()=>go(location.href,false));
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-q]');
  if(b){const k=b.dataset.q,i=+b.dataset.i;if(q===k&&n===i)A.paused?A.play():A.pause();else load(k,i,true);return;}
  const v=e.target.closest('[data-v]');
  if(v){const f=$('#film'),s='video/'+v.dataset.v+'.mp4';if(f.dataset.s===s){f.paused?f.play():f.pause();}else{f.dataset.s=s;f.src=s;f.controls=true;A.pause();f.play().catch(()=>{});}
    $$('[data-v]').forEach(x=>x.classList.toggle('is',x===v));if(innerWidth<1000)f.scrollIntoView({block:'center'});return;}
  const ph=e.target.closest('[data-f]');if(ph){shot(+ph.dataset.f);return;}
  if(e.target.closest('#burger')){const o=document.body.classList.toggle('menu');$('#burger').textContent=o?'Закрыть':'Меню';$('#burger').setAttribute('aria-expanded',o);return;}
  if(e.target.closest('#ch')){let v='1';try{v=localStorage.getItem('ch')??'1';}catch{}v=$('#ly').classList.contains('on1')?'0':'1';try{localStorage.setItem('ch',v);}catch{}const s=semi;init();semi=s;return;}
  const t=e.target.closest('[data-tr]');if(t){semi=(semi+ +t.dataset.tr)%12;chords();return;}
  const a=e.target.closest('a[href]');
  if(a){if(document.body.classList.contains('menu')){document.body.classList.remove('menu');$('#burger').textContent='Меню';}
    if(same(a)&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){
      const here=a.pathname.replace(/\/$/,'/index.html')===location.pathname.replace(/\/$/,'/index.html');
      if(here&&a.hash)return;e.preventDefault();go(a.href,true);}}
});
init();
}
