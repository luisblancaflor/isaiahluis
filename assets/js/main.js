(()=>{
const hov=matchMedia('(hover:hover)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=(s,r=document)=>[...r.querySelectorAll(s)];
// scroll progress, header size, back to top
const bar=document.createElement('div');bar.className='bar';const up=document.createElement('button');up.className='top';up.setAttribute('aria-label','Back to top');up.textContent='\u2191';document.body.append(bar,up);
const hd=document.querySelector('header');
const onScroll=()=>{const y=scrollY,m=document.documentElement.scrollHeight-innerHeight;bar.style.width=(m>0?y/m*100:0)+'%';hd.classList.toggle('sm',y>20);up.classList.toggle('on',y>600)};
addEventListener('scroll',onScroll,{passive:true});onScroll();up.onclick=()=>scrollTo({top:0,behavior:'smooth'});
// reveal on scroll
if(!calm&&'IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$('main .g2>*,main .sk>*,.card,.cr,.logo-note>*,.ft>*').forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)})}
// hero parallax
const hero=document.querySelector('.hero');
if(hero&&hov&&!calm){const [s1,s2,m]=$('img',hero);hero.addEventListener('mousemove',e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
s1.style.transform=`translate(${46+x*40}px,${10+y*20}px)`;s2.style.transform=`translate(${-44+x*-40}px,${6+y*-16}px)`;m.style.transform=`translate(${x*-10}px,${y*-6}px)`;$('.tl',hero).forEach((t,i)=>{const d=10+(i%3)*8;t.style.translate=`${x*d}px ${y*d}px`})});
hero.addEventListener('mouseleave',()=>{[s1,s2,m].forEach(i=>i.style.transform='');$('.tl',hero).forEach(t=>t.style.translate='')})}
// card tilt
if(hov&&!calm)$('.card:not(.soon),.pl').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transition='transform .1s';c.style.transform=`perspective(800px) rotateX(${-y*6}deg) rotateY(${x*8}deg) translateY(-6px)`});
c.addEventListener('mouseleave',()=>{c.style.transition='';c.style.transform=''})});
// lightbox
const lb=document.createElement('div');lb.className='lb';lb.innerHTML='<img alt="">';document.body.append(lb);const li=lb.firstChild;
const close=()=>lb.classList.remove('on');lb.onclick=close;addEventListener('keydown',e=>e.key==='Escape'&&close());
$('.card img,.logo-note img').forEach(i=>{i.classList.add('zoom');i.addEventListener('click',()=>{li.src=i.src;li.alt=i.alt;lb.classList.add('on')})});
// page transition
$('a[href]').forEach(a=>{const u=new URL(a.href,location.href);if(u.origin!==location.origin||a.target||u.pathname===location.pathname||/\.pdf$/.test(u.pathname))return;
a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>location.href=u.href,200)})});
addEventListener('pageshow',()=>document.body.classList.remove('leaving'));

// headline word reveal
if(!calm)$('main h1').forEach(h=>{const t=h.textContent.trim();h.setAttribute('aria-label',t);h.innerHTML=t.split(/\s+/).map((w,i)=>`<span class="w" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`).join(' ')});
// spotlight, ring cursor, magnetic buttons, card glow
if(hov&&!calm){const sp=document.createElement('div'),rg=document.createElement('div');sp.className='spot';rg.className='ring';document.body.append(sp,rg);
let tx=0,ty=0,cx=0,cy=0,run=false;const loop=()=>{cx+=(tx-cx)*.18;cy+=(ty-cy)*.18;rg.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(loop)};
addEventListener('mousemove',e=>{tx=e.clientX;ty=e.clientY;document.documentElement.style.setProperty('--mx',tx+'px');document.documentElement.style.setProperty('--my',ty+'px');if(!run){run=true;cx=tx;cy=ty;loop()}},{passive:true});
document.addEventListener('mouseover',e=>rg.classList.toggle('big',!!e.target.closest('a,button,.chip,.card,.tl,.pl,.zoom,.cr')));
$('.btn').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.25}px ${(e.clientY-r.top-r.height/2)*.35}px`});b.addEventListener('mouseleave',()=>b.style.translate='')});
$('.card').forEach(c=>c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}))}
})();