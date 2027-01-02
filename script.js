document.querySelectorAll('[data-phone]').forEach(e=>e.textContent=SITE.phoneText);
document.querySelectorAll('[data-email]').forEach(e=>e.textContent=SITE.email);
const b=document.querySelector('.menu'),n=document.getElementById('nav');
b.addEventListener('click',()=>b.setAttribute('aria-expanded',n.classList.toggle('open')));
const f=document.getElementById('form');
if(f){const q=new URLSearchParams(location.search);
if(q.get('industry'))f.elements.Industry.value=q.get('industry');
if(q.get('plan'))f.elements.Message.value='I am interested in the '+q.get('plan')+' plan.';
f.addEventListener('submit',e=>{e.preventDefault();
const t='Hello NEXIIC!\n'+[...new FormData(f)].filter(x=>x[1]).map(x=>x[0]+': '+x[1]).join('\n');
document.getElementById('status').textContent='Opening WhatsApp. Press send there to complete your enquiry.';
window.open('https://wa.me/'+SITE.whatsapp+'?text='+encodeURIComponent(t),'_blank','noopener');});}
const demo=document.getElementById('demo');
if(demo){const t=[...demo.querySelectorAll('.tabs button')],s=demo.querySelectorAll('.chat'),p=document.getElementById('pause');
let i=0,timer,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
const show=n=>{i=n;s.forEach((x,k)=>x.classList.toggle('on',k===n));t.forEach((x,k)=>x.setAttribute('aria-pressed',k===n))};
const run=()=>{clearInterval(timer);p.textContent=paused?'Play':'Pause';if(!paused)timer=setInterval(()=>show((i+1)%s.length),6000)};
t.forEach((x,k)=>x.addEventListener('click',()=>{show(k);run()}));
p.addEventListener('click',()=>{paused=!paused;run()});run();}
if('IntersectionObserver' in window){const io=new IntersectionObserver(a=>a.forEach(x=>{if(x.isIntersecting){x.target.classList.add('seen');io.unobserve(x.target)}}));
document.querySelectorAll('main section .w, main .ind').forEach(e=>{if(e.getBoundingClientRect().top>innerHeight){e.classList.add('reveal');io.observe(e)}});}
