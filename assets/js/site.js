document.addEventListener('DOMContentLoaded',()=>{
 const nav=document.getElementById('siteNav'),toggle=document.getElementById('menuToggle');
 if(toggle&&nav){
   const syncMenu=()=>{
     const mobile=window.matchMedia('(max-width:760px)').matches;
     if(mobile){nav.classList.remove('nav-collapsed');}
     else{nav.classList.remove('show');}
     toggle.setAttribute('aria-expanded', mobile ? (nav.classList.contains('show')?'true':'false') : (!nav.classList.contains('nav-collapsed')?'true':'false'));
   };
   syncMenu();
   toggle.addEventListener('click',()=>{
     const mobile=window.matchMedia('(max-width:760px)').matches;
     if(mobile){nav.classList.toggle('show');}
     else{nav.classList.toggle('nav-collapsed');}
     toggle.setAttribute('aria-expanded', mobile ? (nav.classList.contains('show')?'true':'false') : (!nav.classList.contains('nav-collapsed')?'true':'false'));
   });
   window.addEventListener('resize',syncMenu);
 }
 document.querySelectorAll('.navitem.hasdrop>button').forEach(b=>b.addEventListener('click',()=>{const p=b.parentElement;p.classList.toggle('open');b.setAttribute('aria-expanded',p.classList.contains('open')?'true':'false')}));
 document.querySelectorAll('[data-count]').forEach(el=>{const target=Number(el.dataset.count);let done=false;const run=()=>{if(done)return;done=true;let start=null;const step=t=>{if(!start)start=t;const p=Math.min((t-start)/1100,1);el.textContent=Math.floor(target*(1-Math.pow(1-p,3))).toLocaleString()+(el.dataset.suffix||'');if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)};if('IntersectionObserver'in window){const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){run();ob.disconnect()}}),{threshold:.25});ob.observe(el)}else run()});
 const pf=document.getElementById('projectFilters');if(pf){const cards=[...document.querySelectorAll('[data-project]')],prog=document.getElementById('filterProgramme'),status=document.getElementById('filterStatus'),search=document.getElementById('filterSearch'),empty=document.getElementById('noProjects');const filter=()=>{let n=0;cards.forEach(c=>{const ok=(prog.value==='all'||c.dataset.programme===prog.value)&&(status.value==='all'||c.dataset.status===status.value)&&c.dataset.title.toLowerCase().includes(search.value.toLowerCase());c.style.display=ok?'':'none';if(ok)n++});empty.style.display=n?'none':'block'};[prog,status,search].forEach(x=>x.addEventListener('input',filter))}
});
