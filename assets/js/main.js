(()=>{
const hov=matchMedia('(hover:hover)').matches,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const $=(s,r=document)=>[...r.querySelectorAll(s)];
// scroll progress, header size, back to top
const bar=document.createElement('div');bar.className='bar';const up=document.createElement('button');up.className='top';up.setAttribute('aria-label','Back to top');up.textContent='\u2191';document.body.append(bar,up);
const hd=document.querySelector('header');
const onScroll=()=>{const y=scrollY,m=document.documentElement.scrollHeight-innerHeight;bar.style.width=(m>0?y/m*100:0)+'%';hd.classList.toggle('sm',y>20);document.documentElement.style.setProperty('--sy',y);up.classList.toggle('on',y>600)};
addEventListener('scroll',onScroll,{passive:true});onScroll();up.onclick=()=>scrollTo({top:0,behavior:'smooth'});
// reveal on scroll
if(!calm&&'IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
$('.tool,.stat,.fw,.cr,.sh,.gal2 figure,main .g2>*,main .sk>*,.card,.cr,.logo-note>*,.ft>*,.cs>*,.trio>*,.tlw li,.lead2').forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=(i%4)*70+'ms';io.observe(el)})}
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
$('.card img,.logo-note img,.csi img,.pimg img,.gal2 img').forEach(i=>{i.classList.add('zoom');i.addEventListener('click',()=>{li.src=i.src;li.alt=i.alt;lb.classList.add('on')})});
// page transition
$('a[href]').forEach(a=>{const u=new URL(a.href,location.href);if(u.origin!==location.origin||a.target||u.pathname===location.pathname||/\.pdf$/.test(u.pathname))return;
a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>location.href=u.href,200)})});
addEventListener('pageshow',()=>document.body.classList.remove('leaving'));

// headline word reveal
if(!calm)$('main h1').forEach(h=>{const t=h.textContent.trim();h.setAttribute('aria-label',t);h.innerHTML=t.split(/\s+/).map((w,i)=>`<span class="w" aria-hidden="true"><span style="--i:${i}">${w}</span></span>`).join(' ')});
// spotlight (mouse and touch)
if(!calm){const sp=document.createElement('div');sp.className='spot';document.body.append(sp);
const mv=(x,y)=>{const s=document.documentElement.style;s.setProperty('--mx',x+'px');s.setProperty('--my',y+'px')};
addEventListener('mousemove',e=>mv(e.clientX,e.clientY),{passive:true});
['touchstart','touchmove'].forEach(k=>addEventListener(k,e=>mv(e.touches[0].clientX,e.touches[0].clientY),{passive:true}))}
// desktop: magnetic buttons, card glow
if(hov&&!calm){$('.btn').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.25}px ${(e.clientY-r.top-r.height/2)*.35}px`});b.addEventListener('mouseleave',()=>b.style.translate='')});
$('.card').forEach(c=>c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}))}
// touch: drag on the hero, tap the tool tiles and cards
if(!hov&&!calm){
if(hero){const [a1,a2,a3]=$('img',hero),tl=$('.tl',hero);const rs=()=>{[a1,a2,a3].forEach(i=>i.style.transform='');tl.forEach(t=>t.style.translate='')};
hero.addEventListener('touchmove',e=>{const t=e.touches[0],r=hero.getBoundingClientRect(),x=(t.clientX-r.left)/r.width-.5,y=(t.clientY-r.top)/r.height-.5;
a1.style.transform=`translate(${20+x*30}px,${6+y*14}px)`;a2.style.transform=`translate(${-20+x*-30}px,${4+y*-12}px)`;a3.style.transform=`translate(${x*-8}px,${y*-4}px)`;tl.forEach((t2,i)=>{const d=8+(i%3)*6;t2.style.translate=`${x*d}px ${y*d}px`})},{passive:true});
hero.addEventListener('touchend',rs)}
$('.tl').forEach(t=>t.addEventListener('click',()=>{t.classList.add('pop');setTimeout(()=>t.classList.remove('pop'),1500)}));
$('.card:not(.soon)').forEach(c=>c.addEventListener('touchstart',e=>{const t=e.touches[0],r=c.getBoundingClientRect();c.style.setProperty('--x',t.clientX-r.left+'px');c.style.setProperty('--y',t.clientY-r.top+'px');c.classList.add('tap');setTimeout(()=>c.classList.remove('tap'),700)},{passive:true}))}

// project pages: process steps light up, hero image follows the mouse
if('IntersectionObserver'in window&&!calm){const po=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('on',e.isIntersecting)),{threshold:.9,rootMargin:'0px 0px -25% 0px'});$('.proc li').forEach(l=>po.observe(l))}else $('.proc li').forEach(l=>l.classList.add('on'));
const pi=document.querySelector('.pimg img');if(pi&&hov&&!calm){const bx=pi.parentElement;bx.addEventListener('mousemove',e=>{const r=bx.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;pi.style.transform=`scale(1.06) translate(${x*-16}px,${y*-10}px)`});bx.addEventListener('mouseleave',()=>pi.style.transform='')}
})();

// v9: aurora, particle network, count-up
(()=>{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const au=document.createElement('div');au.className='aurora';au.setAttribute('aria-hidden','true');au.innerHTML='<i></i><i></i><i></i>';document.body.prepend(au);
if(!calm){const c=document.createElement('canvas');c.className='fx';c.setAttribute('aria-hidden','true');document.body.prepend(c);const x=c.getContext('2d');let w,h,d=Math.min(devicePixelRatio||1,2),P=[],mx=-999,my=-999,run=true;
const N=()=>innerWidth<700?32:70;const size=()=>{w=innerWidth;h=innerHeight;c.width=w*d;c.height=h*d;x.setTransform(d,0,0,d,0,0);P=Array.from({length:N()},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25}))};size();addEventListener('resize',size);
addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY},{passive:true});document.addEventListener('visibilitychange',()=>{run=!document.hidden;if(run)tick()});
const tick=()=>{if(!run)return;x.clearRect(0,0,w,h);for(const p of P){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;x.fillStyle='rgba(200,210,255,.45)';x.beginPath();x.arc(p.x,p.y,1.2,0,6.283);x.fill()}
for(let i=0;i<P.length;i++){for(let j=i+1;j<P.length;j++){const a=P[i],b=P[j],dx=a.x-b.x,dy=a.y-b.y,q=dx*dx+dy*dy;if(q<14400){x.strokeStyle=`rgba(150,170,255,${.16*(1-q/14400)})`;x.lineWidth=1;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}}
const a=P[i],dx=a.x-mx,dy=a.y-my,q=dx*dx+dy*dy;if(q<22500){x.strokeStyle=`rgba(200,215,255,${.35*(1-q/22500)})`;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(mx,my);x.stroke()}}
requestAnimationFrame(tick)};tick()}
const cn=[...document.querySelectorAll('.stat b[data-n]')];if(cn.length){const go=el=>{const t=+el.dataset.n;if(calm){el.textContent=t;return}let s=null;const st=n=>{s=s||n;const p=Math.min((n-s)/1100,1);el.textContent=Math.round(t*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(st)};requestAnimationFrame(st)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){go(e.target);io.unobserve(e.target)}}),{threshold:.6});cn.forEach(e=>io.observe(e))}
if(matchMedia('(hover:hover)').matches&&!calm)document.querySelectorAll('.tool,.stat,.fw').forEach(c=>{c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;c.style.transition='transform .1s';c.style.transform=`perspective(700px) rotateX(${-py*8}deg) rotateY(${px*10}deg) translateY(-4px)`});c.addEventListener('mouseleave',()=>{c.style.transition='';c.style.transform=''})});
})();

// v10: per-page accent, watermark, drifting shapes, marquee, typed role, timeline
(()=>{const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;const de=document.documentElement;
const f=location.pathname.split('/').pop().replace('.html','')||'index';const key=f.replace('project-','');de.dataset.p=key;
const main=document.querySelector('main');
const WM={index:'ILB',about:'ABOUT',skills:'SKILLS',work:'WORK',pwd:'01',vetiwell:'02',claushop:'03'};
if(main&&WM[key]){const w=document.createElement('div');w.className='wm';w.setAttribute('aria-hidden','true');w.textContent=WM[key];main.prepend(w)}
document.querySelectorAll('.cs').forEach((c,i)=>c.setAttribute('data-n','0'+(i+1)));
// marquee before the footer
const ft=document.querySelector('footer.ft');if(ft){const m=document.createElement('div');m.className='mq2';m.setAttribute('aria-hidden','true');
const a=['Let\u2019s build something','Design','Build','Laravel','Tailwind','MySQL','Figma'];const row=(n)=>'<div class="r">'+[...a,...a].map(t=>`<span>${t}</span><i>\u2726</i>`).join('')+'</div>';
m.innerHTML=row()+row();ft.before(m)}
// drifting shapes that move at different speeds as you scroll
if(!calm){const d=document.createElement('div');d.className='deco';d.setAttribute('aria-hidden','true');
const sh=['<circle cx="30" cy="30" r="26" fill="none" stroke="currentColor" stroke-width="1.5"/>','<path d="M30 8v44M8 30h44" stroke="currentColor" stroke-width="1.5"/>','<rect x="8" y="8" width="44" height="44" fill="none" stroke="currentColor" stroke-width="1.5"/>','<path d="M30 6 54 52H6z" fill="none" stroke="currentColor" stroke-width="1.5"/>','<g fill="currentColor"><circle cx="10" cy="10" r="2"/><circle cx="30" cy="10" r="2"/><circle cx="50" cy="10" r="2"/><circle cx="10" cy="30" r="2"/><circle cx="30" cy="30" r="2"/><circle cx="50" cy="30" r="2"/><circle cx="10" cy="50" r="2"/><circle cx="30" cy="50" r="2"/><circle cx="50" cy="50" r="2"/></g>','<path d="M6 30a24 24 0 0 1 48 0z" fill="none" stroke="currentColor" stroke-width="1.5"/>'];
const items=sh.concat(sh).map((p,i)=>{const e=document.createElementNS('http://www.w3.org/2000/svg','svg');e.setAttribute('viewBox','0 0 60 60');const z=34+(i%4)*16;e.setAttribute('width',z);e.setAttribute('height',z);e.innerHTML=p;
const left=i%2?4+Math.random()*7:88+Math.random()*7;e.style.left=left+'%';e.style.top='0';d.append(e);return{e,sp:.04+(i%5)*.045,off:Math.random()*1200}});
document.body.prepend(d);let tk=false;const upd=()=>{tk=false;const H=innerHeight+200,y=scrollY;items.forEach(o=>{const t=((o.off-y*o.sp)%H+H)%H-100;o.e.style.transform=`translateY(${t}px)`})};
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(upd)}},{passive:true});upd()}
// typed role line
const ty=document.querySelector('.typed');if(ty&&!calm){const w=ty.dataset.w.split('|');let i=0,j=0,del=false;const step=()=>{const t=w[i];ty.textContent=t.slice(0,j);if(!del&&j<t.length){j++;setTimeout(step,70)}else if(!del){del=true;setTimeout(step,1400)}else if(j>0){j--;setTimeout(step,35)}else{del=false;i=(i+1)%w.length;setTimeout(step,300)}};step()}
// timeline progress line and dots
const tl=document.querySelector('.tlw ol');if(tl){const li=[...tl.children];const up=()=>{const r=tl.getBoundingClientRect(),p=Math.max(0,Math.min(1,(innerHeight*.65-r.top)/r.height));tl.style.setProperty('--tp',p);li.forEach(l=>{const q=l.getBoundingClientRect();l.classList.toggle('on',q.top<innerHeight*.65)})};addEventListener('scroll',up,{passive:true});addEventListener('resize',up);up()}
})();

// v11: skills filter
(()=>{const bar=document.querySelector('.flt');if(!bar)return;const tiles=[...document.querySelectorAll('.tool')],fc=bar.querySelector('.fc');
const apply=k=>{let n=0;tiles.forEach(t=>{const show=k==='all'||t.dataset.c===k;t.classList.toggle('hide',!show);if(show){n++;t.classList.add('in');t.classList.remove('pop');void t.offsetWidth;t.classList.add('pop')}});
bar.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===k));fc.textContent=n+(n===1?' skill':' skills')};
bar.addEventListener('click',e=>{const b=e.target.closest('button');if(b)apply(b.dataset.f)});apply('all')})();
