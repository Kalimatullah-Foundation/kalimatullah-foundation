document.addEventListener('DOMContentLoaded',()=>{
 const nav=document.getElementById('siteNav'),toggle=document.getElementById('menuToggle');
 if(toggle&&nav)toggle.addEventListener('click',()=>{nav.classList.toggle('show');toggle.setAttribute('aria-expanded',nav.classList.contains('show')?'true':'false')});
 document.querySelectorAll('.navitem.hasdrop>button').forEach(b=>b.addEventListener('click',()=>{const p=b.parentElement;p.classList.toggle('open');b.setAttribute('aria-expanded',p.classList.contains('open')?'true':'false')}));
 document.querySelectorAll('[data-count]').forEach(el=>{const target=Number(el.dataset.count);let done=false;const run=()=>{if(done)return;done=true;let start=null;const step=t=>{if(!start)start=t;const p=Math.min((t-start)/1100,1);el.textContent=Math.floor(target*(1-Math.pow(1-p,3))).toLocaleString()+(el.dataset.suffix||'');if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)};if('IntersectionObserver'in window){const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){run();ob.disconnect()}}),{threshold:.25});ob.observe(el)}else run()});
 const pf=document.getElementById('projectFilters');if(pf){const cards=[...document.querySelectorAll('[data-project]')],prog=document.getElementById('filterProgramme'),status=document.getElementById('filterStatus'),search=document.getElementById('filterSearch'),empty=document.getElementById('noProjects');const filter=()=>{let n=0;cards.forEach(c=>{const ok=(prog.value==='all'||c.dataset.programme===prog.value)&&(status.value==='all'||c.dataset.status===status.value)&&c.dataset.title.toLowerCase().includes(search.value.toLowerCase());c.style.display=ok?'':'none';if(ok)n++});empty.style.display=n?'none':'block'};[prog,status,search].forEach(x=>x.addEventListener('input',filter))}
// English and Arabic language switching
 const langButton = document.getElementById('langToggle');

 const translations = {
  'Home':'الرئيسية',
  'About Us':'من نحن',
  'Who We Are':'من نحن',
  'Our Impact':'أثرنا',
  'Our Programmes':'برامجنا',
  'Education':'التعليم',
  'Healthcare':'الرعاية الصحية',
  'Social Welfare & Orphan Care':'الرعاية الاجتماعية وكفالة الأيتام',
  'Sustainable Development & Livelihoods':'التنمية المستدامة وسبل العيش',
  'Seasonal & Humanitarian Relief':'الإغاثة الموسمية والإنسانية',
  'Infrastructure & Waqf Development':'البنية التحتية وتنمية الوقف',
  'Da’wah & Religious Guidance':'الدعوة والإرشاد الديني',
  'Projects':'المشاريع',
  'News & Media':'الأخبار والإعلام',
  'News & Activities':'الأخبار والأنشطة',
  'Reports & Publications':'التقارير والمنشورات',
  'Photo & Video Gallery':'معرض الصور والفيديو',
  'Get Involved':'ساهم معنا',
  'Volunteer':'التطوع',
  'Partner with Us':'شاركنا',
  'Ways to Give':'طرق التبرع',
  'Support Our Work':'ادعم أعمالنا',
  'Support a Project':'ادعم مشروعاً',
  'Contact Us':'اتصل بنا',
  'Donate / Support':'تبرع / ادعم',
  'Faith • Compassion • Lasting Impact':'الإيمان • الرحمة • الأثر المستدام',
  'Together for a Brighter Future':'معاً نحو مستقبل أكثر إشراقاً',
  'Serving communities across Northern Ghana through education, healthcare, humanitarian assistance and sustainable development.':'نخدم المجتمعات في شمال غانا من خلال التعليم والرعاية الصحية والمساعدات الإنسانية والتنمية المستدامة.',
  'Discover Our Foundation':'اكتشف مؤسستنا',
  'What We Do':'ماذا نفعل',
  'Our Seven Programme Areas':'مجالات برامجنا السبعة',
  'People reached through two community wells':'عدد المستفيدين من بئري مياه مجتمعيين',
  'Food baskets distributed since 2024':'سلال غذائية تم توزيعها منذ عام 2024',
  'Iftar support since 2024':'وجبات إفطار منذ عام 2024',
  'Youth reached by Unity & Peace Campaign 2024':'شاباً استفادوا من حملة الوحدة والسلام لعام 2024'
 };

 const originalText = new WeakMap();

 function applyLanguage(language) {
  const walker = document.createTreeWalker(
   document.body,
   NodeFilter.SHOW_TEXT
  );

  let node;

  while (node = walker.nextNode()) {
   if (!originalText.has(node)) {
    originalText.set(node, node.nodeValue);
   }

   const english = originalText.get(node);
   const cleanText = english.trim();

   if (language === 'ar' && translations[cleanText]) {
    node.nodeValue = english.replace(cleanText, translations[cleanText]);
   } else {
    node.nodeValue = english;
   }
  }

  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.body.classList.toggle('rtl', language === 'ar');

  if (langButton) {
   langButton.textContent = language === 'ar' ? 'English' : 'العربية';
  }

  localStorage.setItem('kf-language', language);
 }

const savedLanguage = localStorage.getItem('kf-language') || 'en';
 applyLanguage(savedLanguage);

 if (langButton) {
  langButton.addEventListener('click', () => {
   const currentLanguage = document.documentElement.lang;
   applyLanguage(currentLanguage === 'ar' ? 'en' : 'ar');
  });
 }
});
