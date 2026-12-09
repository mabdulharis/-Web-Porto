(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,fine=matchMedia('(pointer:fine)').matches;
let mx=-100,my=-100,rx=-100,ry=-100;const cd=$('#cd'),cr=$('#cr'),hero=$('.hero');
/* gerakan kursor: sorotan grid hero + kursor kustom */
addEventListener('pointermove',e=>{if(hero){const r=hero.getBoundingClientRect();hero.style.setProperty('--mx',e.clientX-r.left+'px');hero.style.setProperty('--my',e.clientY-r.top+'px')}mx=e.clientX;my=e.clientY;if(fine)cd.style.transform=`translate(${mx}px,${my}px)`},{passive:true});
if(fine&&!rm){document.body.classList.add('cur');(function l(){rx+=(mx-rx)*.18;ry+=(my-ry)*.18;cr.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(l)})();
document.addEventListener('pointerover',e=>cr.classList.toggle('big',!!e.target.closest('a,button,img[data-zoom],input,li')))}
/* efek teks */
function scr(h){if(rm)return;const t=h.dataset.t||(h.dataset.t=h.textContent),c='01{}<>/;#',n=18;let f=0;h.setAttribute('aria-label',t);
const iv=setInterval(()=>{f++;h.textContent=[...t].map((ch,i)=>ch===' '?' ':(i<t.length*f/n?ch:c[Math.random()*c.length|0])).join('');if(f>=n){clearInterval(iv);h.textContent=t}},35)}
function cnt(el){if(!el||!el.dataset.to)return;const to=+el.dataset.to,dec=+(el.dataset.dec||0),suf=el.dataset.suf||'',t0=performance.now();
const fmt=v=>v.toLocaleString('id-ID',{minimumFractionDigits:dec,maximumFractionDigits:dec})+suf;
if(rm){el.textContent=fmt(to);return}(function f(n){const k=Math.min(1,(n-t0)/1400);el.textContent=fmt(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(f)})(t0)}
/* reveal saat scroll */
const rv=$$('.stat,.sk,.proj,.job,.mk,section h2,.intro,.about p,.filters,.term,.big');
rv.forEach(e=>{e.classList.add('rv');e.style.setProperty('--d',[...e.parentNode.children].indexOf(e)%3*90+'ms')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;io.unobserve(t);t.classList.add('in');
if(t.matches('h2'))scr(t);if(t.classList.contains('stat'))cnt($('.num',t));setTimeout(()=>t.classList.remove('rv','in'),1100)}),{threshold:.12});
/* boot + mengetik */
const boot=$('#boot');let started=false;
const roles=['IT Developer','Pengembang Web & Mobile','Analis Sistem Informasi','S.Kom. Sistem Informasi'];
function typer(){if(rm)return;const el=$('#typed');let ri=0,ci=0,del=false;(function s(){const w=roles[ri];ci+=del?-1:1;el.textContent=w.slice(0,ci);let d=del?35:70;
if(!del&&ci===w.length){del=true;d=1600}else if(del&&ci===0){del=false;ri=(ri+1)%roles.length;d=350}setTimeout(s,d)})()}
function ready(){if(started)return;started=true;$$('.hero .wrap>div:first-child>*').forEach((e,i)=>e.style.setProperty('--i',i));$('.pf').style.setProperty('--i',5);
document.body.classList.add('ready');if(boot){boot.classList.add('out');setTimeout(()=>boot.remove(),700)}typer();rv.forEach(e=>io.observe(e))}
if(rm||!boot)ready();else{const L=['memuat portofolio…','mengambil modul: web, mobile, analisis sistem','siap.'],t=$('#bt'),p=$('#bp');let i=0;
(function n(){if(started)return;if(i<L.length){t.textContent+=(i?'\n':'')+'> '+L[i];p.style.width=(i+1)/L.length*100+'%';i++;setTimeout(n,380)}else setTimeout(ready,350)})();boot.onclick=ready;setTimeout(ready,3000)}
/* progres scroll, nav aktif, garis waktu */
const bar=$('#bar'),topb=$('#top'),tl=$('.tl');
function onS(){const h=document.documentElement;bar.style.transform=`scaleX(${scrollY/((h.scrollHeight-innerHeight)||1)})`;topb.classList.toggle('show',scrollY>600);
if(tl){const r=tl.getBoundingClientRect();tl.style.setProperty('--p',Math.min(1,Math.max(0,(innerHeight*.6-r.top)/r.height)))}}
addEventListener('scroll',onS,{passive:true});onS();
const links=$$('.nav nav a'),so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
$$('section[id],footer[id]').forEach(s=>so.observe(s));
topb.onclick=()=>scrollTo({top:0,behavior:rm?'auto':'smooth'});
/* tilt foto + tombol magnetik */
const tilt=$('.tilt');if(tilt&&fine&&!rm){const w=tilt.parentElement;w.addEventListener('pointermove',e=>{const r=w.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;tilt.style.transform=`perspective(900px) rotateY(${x*10}deg) rotateX(${-y*10}deg)`});w.addEventListener('pointerleave',()=>tilt.style.transform='')}
if(fine&&!rm)$$('.btn').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.28}px)`});b.addEventListener('pointerleave',()=>b.style.transform='')});
/* filter proyek */
$$('.filters button').forEach(b=>b.onclick=()=>{$$('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));const f=b.dataset.f;
$$('.proj').forEach(p=>{const ok=f==='all'||p.dataset.cat===f;p.hidden=!ok;p.classList.remove('rv','pop');if(ok){void p.offsetWidth;p.classList.add('pop')}})});
/* lightbox dengan navigasi */
const d=$('#lb'),li=$('img',d),lc=$('.cap',d),ct=$('.ct',d);let set=[],ix=0;
const show=()=>{const i=set[ix];li.src=i.src;li.alt=i.alt;lc.textContent=i.alt;ct.textContent=(ix+1)+' / '+set.length},go=n=>{ix=(ix+n+set.length)%set.length;show()};
function open(i){set=$$('img[data-zoom]',i.closest('.proj'));ix=set.indexOf(i);show();d.showModal()}
$$('img[data-zoom]').forEach(i=>{i.tabIndex=0;i.onclick=()=>open(i);i.onkeydown=e=>{if(e.key==='Enter')open(i)}});
$('.pv',d).onclick=()=>go(-1);$('.nx',d).onclick=()=>go(1);
d.addEventListener('click',e=>{if(!e.target.closest('.pv,.nx'))d.close()});
d.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1)});
/* salin email + toast */
const ts=$('#toast'),M='mabdulharis56@gmail.com';
function toast(m){ts.textContent=m;ts.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>ts.classList.remove('show'),2200)}
function copy(){(navigator.clipboard?navigator.clipboard.writeText(M):Promise.reject()).then(()=>toast('Email disalin ke clipboard'),()=>toast(M))}
$$('[data-copy]').forEach(b=>b.onclick=copy);
/* menu cepat Ctrl/Cmd + K */
const pd=$('#pal'),pi=$('input',pd),pl=$('ul',pd);
const items=[['Tentang saya','#tentang'],['Keahlian teknis','#keahlian'],['Proyek','#proyek'],['Pengalaman','#pengalaman'],['Kontak','#kontak'],['Salin email','copy'],['Kirim email','mailto:'+M]];
let sel=0,cur=items;const render=()=>pl.innerHTML=cur.map((x,i)=>`<li role="option" class="${i===sel?'sel':''}" data-i="${i}">${x[0]}</li>`).join('');
function run(x){pd.close();if(x[1]==='copy')copy();else if(x[1].startsWith('mailto'))location.href=x[1];else{const t=$(x[1]);t&&t.scrollIntoView({behavior:rm?'auto':'smooth'})}}
function openP(){pi.value='';cur=items;sel=0;render();pd.showModal();pi.focus()}
pi.oninput=()=>{const q=pi.value.toLowerCase();cur=items.filter(x=>x[0].toLowerCase().includes(q));sel=0;render()};
pi.onkeydown=e=>{if(e.key==='ArrowDown'){sel=Math.min(cur.length-1,sel+1);render();e.preventDefault()}else if(e.key==='ArrowUp'){sel=Math.max(0,sel-1);render();e.preventDefault()}else if(e.key==='Enter'&&cur[sel])run(cur[sel])};
pl.onclick=e=>{const l=e.target.closest('li');if(l)run(cur[l.dataset.i])};pd.addEventListener('click',e=>{if(e.target===pd)pd.close()});
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openP()}});$('#kbd').onclick=openP;
})();