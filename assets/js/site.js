document.addEventListener('DOMContentLoaded',()=>{
 const nav=document.getElementById('siteNav'),toggle=document.getElementById('menuToggle'),quick=document.getElementById('quickMenu');
 const mobile=()=>window.matchMedia('(max-width:760px)').matches;
 const sync=()=>{if(!nav||!toggle)return;if(!mobile()){nav.classList.remove('show');if(quick)quick.hidden=true;toggle.setAttribute('aria-expanded','false')}else{toggle.setAttribute('aria-expanded',nav.classList.contains('show')?'true':'false')}};
 if(toggle){toggle.addEventListener('click',()=>{if(mobile()){if(nav){nav.classList.toggle('show');toggle.setAttribute('aria-expanded',nav.classList.contains('show')?'true':'false')}}else if(quick){quick.hidden=!quick.hidden;toggle.setAttribute('aria-expanded',quick.hidden?'false':'true')}});window.addEventListener('resize',sync);sync()}
 document.addEventListener('click',e=>{if(quick&&!quick.hidden&&!quick.contains(e.target)&&e.target!==toggle){quick.hidden=true;if(toggle)toggle.setAttribute('aria-expanded','false')}});
 document.querySelectorAll('.navitem.hasdrop>button').forEach(b=>b.addEventListener('click',()=>{const p=b.parentElement;p.classList.toggle('open');b.setAttribute('aria-expanded',p.classList.contains('open')?'true':'false')}));
 document.querySelectorAll('[data-count]').forEach(el=>{const target=Number(el.dataset.count);let done=false;const run=()=>{if(done)return;done=true;let start=null;const step=t=>{if(!start)start=t;const p=Math.min((t-start)/1100,1);el.textContent=Math.floor(target*(1-Math.pow(1-p,3))).toLocaleString()+(el.dataset.suffix||'');if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)};if('IntersectionObserver'in window){const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){run();ob.disconnect()}}),{threshold:.25});ob.observe(el)}else run()});

 const newsFilters=[...document.querySelectorAll('[data-news-filter]')];
 const newsGroups=[...document.querySelectorAll('[data-news-group]')];
 if(newsFilters.length&&newsGroups.length){
  const activateNews=key=>{
   newsFilters.forEach(b=>{const active=b.dataset.newsFilter===key;b.classList.toggle('active',active);b.setAttribute('aria-pressed',active?'true':'false')});
   newsGroups.forEach(g=>{g.hidden=g.dataset.newsGroup!==key});
  };
  newsFilters.forEach(b=>b.addEventListener('click',()=>activateNews(b.dataset.newsFilter)));
  activateNews('latest');
 }
 const pf=document.getElementById('projectFilters');if(pf){const cards=[...document.querySelectorAll('[data-project]')],prog=document.getElementById('filterProgramme'),status=document.getElementById('filterStatus'),search=document.getElementById('filterSearch'),empty=document.getElementById('noProjects');const filter=()=>{let n=0;cards.forEach(c=>{const ok=(prog.value==='all'||c.dataset.programme===prog.value)&&(status.value==='all'||c.dataset.status===status.value)&&c.dataset.title.toLowerCase().includes(search.value.toLowerCase());c.style.display=ok?'':'none';if(ok)n++});empty.style.display=n?'none':'block'};[prog,status,search].forEach(x=>x.addEventListener('input',filter))}
});