// highlights today's row and opens gallery photos
const d=new Date().getDay();document.querySelectorAll(`[data-d="${d}"]`).forEach(e=>{e.classList.add('dnes');e.setAttribute('aria-current','date')});
const L=document.querySelector('#lb');
if(L){let g=[...document.querySelectorAll('[data-lb]')],i=0;const m=L.querySelector('img'),show=n=>{i=(n+g.length)%g.length;const s=g[i].querySelector('img');m.src=s.src;m.alt=s.alt};
g.forEach((b,n)=>b.onclick=()=>{show(n);L.showModal()});
L.onclick=e=>{const a=e.target.dataset.a;if(a==='p')show(i-1);else if(a==='n')show(i+1);else if(e.target!==m)L.close()};
L.onkeydown=e=>{if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)}}
