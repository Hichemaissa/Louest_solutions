const menuBtn=document.getElementById('menuBtn'),navLinks=document.getElementById('navLinks');menuBtn.addEventListener('click',()=>{const opened=navLinks.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(opened));});navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{navLinks.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');}));
const translations={
ar:{
navServices:"خدماتنا",navWork:"أعمالنا",navMethod:"منهجيتنا",navAbout:"من نحن",navContact:"لنتحدث عن احتياجك التصميمي",
eyebrow:"استوديو إبداعي للتصميم",heroTitle:"نحوّل أفكارك إلى تصاميم.<br><span style=\"color:#70e0e3\">وتصبح علامتك أكثر تميّزاً.</span>",heroText:"نصمّم التغليف والهويات البصرية والمواد الإعلانية التي تمنح علامتك التجارية حضوراً واضحاً ومميزاً.",heroServices:"اكتشف خدماتنا",heroDiscuss:"لنتحدث عن احتياجك التصميمي ↗",
servicesKicker:"ماذا نقدم",servicesTitle:"أفكار مدروسة. وحلول عملية.",servicesLead:"من أول رسم إلى مرحلة الإنتاج، نجمع بين الإبداع والدقة والخبرة التقنية لمرافقة نشاطك.",
service1Title:"التغليف والتصميم الهيكلي",service1Text:"تصميم العلب والملصقات والقوالب وخطوط القص، وتجهيز الملفات التقنية الجاهزة للإنتاج.",service2Title:"الهوية البصرية والتصميم الجرافيكي",service2Text:"تصميم الهوية والشعارات وبطاقات الأعمال والمطبوعات المتناسقة مع علامتك التجارية.",service3Title:"تطوير المواقع",service3Text:"تصميم وتطوير مواقع عصرية وسريعة ومتجاوبة مع الهواتف والأجهزة اللوحية والحواسيب.",serviceCta:"اطلب عرض سعر ↗",whatsappLabel:"واتساب",emailLabel:"البريد الإلكتروني",aboutLocation:"📍 وهران، الجزائر",
workKicker:"خبرتنا وأعمالنا",workTitle:"مشاريع نهتم فيها بكل التفاصيل.",workLead:"مساحة لعرض مجموعة مختارة من المشاريع والأفكار الإبداعية والأعمال المنجزة.",packKicker:"التغليف والتصميم الهيكلي",packTitle:"تصميم التغليف وعالم المنتجات.",packLead:"مجموعة من مشاريع التغليف المصممة بعناية من حيث الشكل والتفاصيل وطريقة تقديم المنتج.",brandKicker:"الهوية البصرية والتصميم الجرافيكي",brandTitle:"هويات بصرية ومواد إعلانية.",adsKicker:"المطبوعات والدعاية",adsTitle:"فلايرات وبونرات إعلانية.",adsLead:"تصاميم ترويجية للتعريف بالعلامات التجارية وإبراز المنتجات في الفعاليات ونقاط البيع.",
methodKicker:"منهجيتنا",methodTitle:"خطوات واضحة من الفكرة إلى النتيجة.",methodLead:"نعمل وفق منهجية بسيطة: نفهم احتياجك، نصمم الحل المناسب، ثم نجهز التسليم بعناية.",
step1Title:"الاستماع والتخطيط",step1Text:"نحدد أهدافك ومتطلبات العمل والجمهور المستهدف.",step2Title:"التصميم والمراجعة",step2Text:"نطوّر التصور الأولي ونحسّن التفاصيل بالتعاون معك.",step3Title:"الإنتاج والتسليم",step3Text:"نجهز الملفات والمخرجات المناسبة لاستخدامها النهائي.",
aboutKicker:"من نحن — L’Ouest Solutions",aboutTitle:"الإبداع في خدمة علامتك التجارية.",aboutText:"ترافق L’Ouest Solutions الشركات ورواد الأعمال في بناء صورة مميزة، وتصميم التغليف والهويات البصرية والمواد الإعلانية. أولويتنا تقديم حلول عملية ومتناسقة ومنفذة بدقة.",
contactEyebrow:"احتياجك التصميمي يبدأ من هنا",contactTitle:"لنتحدث عن فكرتك القادمة.",contactText:"هل تحتاج إلى تصميم تغليف أو هوية بصرية أو مواد إعلانية أو تطوير موقع إلكتروني؟ أخبرنا عن فكرتك لنقترح عليك الحل المناسب.",contactButton:"تواصل معنا ↗",copyright:"© 2026 L’Ouest Solutions. جميع الحقوق محفوظة."
},
fr:{
navServices:"Services",navWork:"Réalisations",navMethod:"Notre méthode",navAbout:"À propos",navContact:"Parlons de votre besoin créatif",
eyebrow:"Studio créatif & design",heroTitle:"Donnez forme à vos idées.<br><span style=\"color:#70e0e3\">Affirmez votre identité.</span>",heroText:"Nous concevons des packagings, des identités visuelles et des supports graphiques qui donnent de la force à votre marque.",heroServices:"Découvrir nos services",heroDiscuss:"Échangeons sur votre besoin créatif ↗",
servicesKicker:"Ce que nous faisons",servicesTitle:"Des idées bien conçues. Des solutions concrètes.",servicesLead:"De la première esquisse à la mise en production, nous réunissons créativité, précision et savoir-faire technique pour accompagner votre activité.",
service1Title:"Packaging & Conception",service1Text:"Conception structurelle, boîtes, étiquettes, découpes techniques et fichiers prêts pour la production.",service2Title:"Branding & Design graphique",service2Text:"Identité visuelle, logo, cartes de visite et supports imprimés cohérents avec votre marque.",service3Title:"Développement Web / تطوير المواقع",service3Text:"Création de sites web modernes, rapides et responsive, adaptés aux mobiles, tablettes et ordinateurs.",serviceCta:"Demander un devis ↗",whatsappLabel:"WhatsApp",emailLabel:"E-mail",aboutLocation:"📍 Oran, Algérie",
workKicker:"Notre savoir-faire",workTitle:"Des réalisations pensées dans les détails.",workLead:"Une sélection de réalisations, de concepts créatifs et de créations concrètes.",packKicker:"Packaging & Conception",packTitle:"Conception et univers packaging.",packLead:"Une sélection de réalisations packaging, conçues avec attention aux formes, aux détails et à la présentation du produit.",brandKicker:"Branding & Design graphique",brandTitle:"Identités visuelles et supports.",adsKicker:"Flyers & Supports publicitaires",adsTitle:"Campagnes imprimées et roll-ups.",adsLead:"Des supports promotionnels conçus pour présenter les marques et valoriser leurs produits lors d’événements et en point de vente.",
methodKicker:"Notre méthode",methodTitle:"Un processus clair, du brief au résultat.",methodLead:"Chaque demande suit une méthode simple : comprendre le besoin, concevoir la bonne réponse, puis préparer une livraison soignée.",
step1Title:"Écoute & stratégie",step1Text:"Nous clarifions vos objectifs, vos contraintes et votre public.",step2Title:"Conception & validation",step2Text:"Nous développons une proposition et affinons les détails avec vous.",step3Title:"Production & livraison",step3Text:"Nous préparons les livrables adaptés à leur utilisation finale.",
aboutKicker:"À propos de L’Ouest Solutions",aboutTitle:"La créativité au service de votre marque.",aboutText:"L’Ouest Solutions accompagne les entreprises et les entrepreneurs dans la valorisation de leur image, la conception de packagings et la création de supports graphiques. Notre priorité : des solutions utiles, cohérentes et réalisées avec précision.",
contactEyebrow:"Votre besoin créatif commence ici",contactTitle:"Parlons de votre prochaine idée.",contactText:"Vous avez un besoin en packaging, d’identité visuelle, de supports graphiques ou de développement web ? Présentez-nous votre besoin pour définir la meilleure approche.",contactButton:"Nous contacter ↗",copyright:"© 2026 L’Ouest Solutions. Tous droits réservés."
}};
function setLanguage(lang){
document.documentElement.lang=lang;
document.documentElement.dir=lang==="ar"?"rtl":"ltr";
document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[lang][key])el.innerHTML=translations[lang][key];});
const filterLanguageEvent=new CustomEvent("site-language-change",{detail:{lang}});document.dispatchEvent(filterLanguageEvent);
document.getElementById("langBtn").textContent=lang==="ar"?"Français":"العربية";
document.getElementById("langBtn").setAttribute("aria-label",lang==="ar"?"Passer au français":"التغيير إلى الفرنسية");
document.title=lang==="ar"?"L’Ouest Solutions | التغليف · التصميم الجرافيكي":"L’Ouest Solutions | Packaging · Design graphique";
document.getElementById("metaDescription").content=lang==="ar"?"L’Ouest Solutions — استوديو إبداعي متخصص في تصميم التغليف والهوية البصرية والمواد الإعلانية.":"L’Ouest Solutions — studio créatif spécialisé en packaging, identité visuelle et design graphique.";
const ogTitle=document.querySelector('meta[property="og:title"]'),ogDescription=document.querySelector('meta[property="og:description"]');
if(ogTitle)ogTitle.content=lang==="ar"?"L’Ouest Solutions | التغليف · التصميم الجرافيكي":"L’Ouest Solutions | Packaging · Design graphique";
if(ogDescription)ogDescription.content=lang==="ar"?"تصميم التغليف والهوية البصرية والمواد الإعلانية للعلامات التجارية.":"Packaging, identité visuelle et supports graphiques pour les marques.";
}
document.getElementById("langBtn").addEventListener("click",()=>setLanguage(document.documentElement.lang==="fr"?"ar":"fr"));
setLanguage("ar");


/* Progressive reveal animations */
if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  document.documentElement.classList.add("motion-ready");
  const revealTargets = document.querySelectorAll(
    ".section .head, .services .card, .works .work, .split .step, .contact"
  );
  revealTargets.forEach((element) => element.classList.add("motion-reveal"));
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealTargets.forEach((element) => revealObserver.observe(element));
  } else {
    revealTargets.forEach((element) => element.classList.add("is-visible"));
  }
}




/* Bespoke animated graphic scenes across the full page */
(function buildMotionGraphics(){
  const hero=document.querySelector('.hero');
  if(hero && !hero.querySelector('.hero-visual')){
    const visual=document.createElement('div');
    visual.className='hero-visual';
    visual.setAttribute('aria-hidden','true');
    visual.innerHTML=`<svg viewBox="0 0 420 420" role="presentation">
      <circle class="orbit" cx="210" cy="210" r="174"/><circle class="orbit inner" cx="210" cy="210" r="137"/>
      <g class="float-a"><path class="cube-face cube-top" d="M210 112 291 157 210 203 129 157Z"/><path class="cube-face cube-side" d="M291 157v92l-81 48v-94Z"/><path class="cube-face cube-front" d="M129 157v92l81 48v-94Z"/><path class="draw-line" d="M129 157 210 203 291 157M210 203v94"/></g>
      <g class="float-b" fill="none" stroke="#9ce9e8" stroke-width="2"><rect x="62" y="116" width="44" height="44" rx="8" transform="rotate(-16 84 138)"/><path d="m300 280 25-14 25 14v29l-25 14-25-14Z"/><circle cx="322" cy="96" r="13"/></g>
      <circle class="spark" cx="92" cy="245" r="5"/><circle class="spark" cx="324" cy="190" r="4" style="animation-delay:-1s"/><circle class="spark" cx="177" cy="66" r="4" style="animation-delay:-.5s"/>
      <path class="draw-line" d="M76 286q48 34 93 4M252 350q43-5 76-43" style="animation-delay:-1.7s"/>
    </svg>`;
    hero.appendChild(visual);
  }
  const graphics=[
    '<svg viewBox="0 0 120 76" aria-hidden="true"><path class="trace" d="M8 58 34 18 70 58 108 18"/><g class="piece"><path d="M34 18 52 8 88 28 70 38Z" fill="#8ce5e4"/><path d="M34 18v27l36 20V38Z" fill="#1768b2"/><path d="M70 38v27l18-10V28Z" fill="#dff5f8"/></g><circle cx="8" cy="58" r="4" fill="#08b9c5"/><circle cx="108" cy="18" r="4" fill="#08b9c5"/></svg>',
    '<svg viewBox="0 0 120 76" aria-hidden="true"><path class="trace" d="M10 38h100"/><g class="piece"><circle cx="60" cy="38" r="25" fill="#e7f7f8" stroke="#08aebc" stroke-width="2"/><path d="m48 39 8 8 17-19" fill="none" stroke="#1768b2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M14 20h18M88 57h18" stroke="#1768b2" stroke-width="3" stroke-linecap="round"/></svg>',
    '<svg viewBox="0 0 120 76" aria-hidden="true"><path class="trace" d="M10 60 36 16 82 16 108 60"/><g class="piece"><rect x="31" y="13" width="58" height="40" rx="5" fill="#e9f8fa" stroke="#1768b2" stroke-width="2"/><path d="M38 22h44M38 30h30M38 38h37" stroke="#08b9c5" stroke-width="3" stroke-linecap="round"/><path d="M22 59h76" stroke="#1768b2" stroke-width="3" stroke-linecap="round"/></g></svg>'
  ];
  document.querySelectorAll('.services .card').forEach((card,i)=>{
    if(!card.querySelector('.service-graphic')){const g=document.createElement('div');g.className='service-graphic';g.setAttribute('aria-hidden','true');g.innerHTML=graphics[i%graphics.length];card.querySelector('.ico')?.after(g);}
  });
  const method=document.querySelector('#methode .split > div:first-child');
  if(method && !method.querySelector('.method-visual')){
    const flow=document.createElement('div');flow.className='method-visual';flow.setAttribute('aria-hidden','true');
    flow.innerHTML='<div class="node">✎</div><div class="connector"></div><div class="node">◇</div><div class="connector"></div><div class="node">↗</div>';
    method.appendChild(flow);
  }
  document.querySelectorAll('.section, .portfolio, .contact').forEach(section=>section.classList.add('motion-stage'));

  // Accessible portfolio image lightbox
  const portfolioImages = document.querySelectorAll('.portfolio .work img');
  if (portfolioImages.length && !document.querySelector('.image-lightbox')) {
    const lightbox = document.createElement('div');
    lightbox.className = 'image-lightbox';
    lightbox.setAttribute('role','dialog');
    lightbox.setAttribute('aria-modal','true');
    lightbox.setAttribute('aria-label','Aperçu de la réalisation');
    lightbox.innerHTML = '<button type="button" aria-label="Fermer">×</button><img alt=""><div class="lightbox-caption"></div>';
    document.body.appendChild(lightbox);
    const preview = lightbox.querySelector('img');
    const caption = lightbox.querySelector('.lightbox-caption');
    const close = () => { lightbox.classList.remove('open'); document.body.style.overflow=''; };
    portfolioImages.forEach(img => {
      img.addEventListener('click', () => {
        preview.src = img.currentSrc || img.src;
        preview.alt = img.alt || '';
        caption.textContent = img.closest('.work')?.querySelector('span')?.textContent || img.alt || '';
        lightbox.classList.add('open');
        document.body.style.overflow='hidden';
        lightbox.querySelector('button').focus();
      });
    });
    lightbox.querySelector('button').addEventListener('click', close);
    lightbox.addEventListener('click', event => { if (event.target === lightbox) close(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && lightbox.classList.contains('open')) close(); });
  }

  // Portfolio category filters: Packaging, Branding, Publicité
  const portfolio = document.querySelector('#realisations .wrap');
  if (portfolio && !portfolio.querySelector('.portfolio-filters')) {
    const workGrids = Array.from(portfolio.querySelectorAll(':scope > .works'));
    const categories = [
      { key:'all', heading:null, count:workGrids.reduce((n,grid)=>n+grid.querySelectorAll('.work').length,0) },
      { key:'packaging', heading:'packKicker' },
      { key:'branding', heading:'brandKicker' },
      { key:'publicite', heading:'adsKicker' }
    ];
    const groups = workGrids.map(grid => {
      const heading = grid.previousElementSibling;
      const kicker = heading?.querySelector('.kicker');
      const key = kicker?.dataset.i18n === 'packKicker' ? 'packaging'
        : kicker?.dataset.i18n === 'brandKicker' ? 'branding'
        : kicker?.dataset.i18n === 'adsKicker' ? 'publicite' : 'other';
      const count = grid.querySelectorAll('.work').length;
      heading?.classList.add('portfolio-category-group');
      grid.classList.add('portfolio-category-group');
      return {key,heading,grid,count};
    });
    categories.forEach(category => {
      if (category.key !== 'all') category.count = groups.find(group=>group.key===category.key)?.count || 0;
    });
    const intro = portfolio.querySelector(':scope > .head');
    const filters = document.createElement('nav');
    filters.className = 'portfolio-filters';
    const filterLabels={ar:{all:'كل الأعمال',packaging:'التغليف',branding:'الهوية البصرية',publicite:'الإعلانات',aria:'تصفية الأعمال حسب المجال',shown:'عمل معروض',shownPlural:'أعمال معروضة'},fr:{all:'Toutes les réalisations',packaging:'Packaging',branding:'Identité visuelle',publicite:'Publicité',aria:'Filtrer les réalisations par catégorie',shown:'réalisation présentée',shownPlural:'réalisations présentées'}};
    filters.innerHTML = categories.map((category,index) =>
      '<button class="portfolio-filter" type="button" data-filter="'+category.key+'" aria-pressed="'+(index===0?'true':'false')+'"></button>'
    ).join('');
    const status = document.createElement('p');
    status.className='portfolio-filter-status';
    status.setAttribute('aria-live','polite');
    const updateFilterLanguage=lang=>{const words=filterLabels[lang]||filterLabels.ar;filters.setAttribute('aria-label',words.aria);filters.querySelectorAll('.portfolio-filter').forEach(button=>{const key=button.dataset.filter,category=categories.find(item=>item.key===key);button.innerHTML=words[key]+' <span class="filter-count">'+(key==='all'?categories[0].count:(category.count||0))+'</span>';});status.textContent=categories[0].count+' '+(categories[0].count===1?words.shown:words.shownPlural);const lightbox=document.querySelector('.image-lightbox');if(lightbox){lightbox.setAttribute('aria-label',lang==='ar'?'معاينة العمل':'Aperçu de la réalisation');lightbox.querySelector('button')?.setAttribute('aria-label',lang==='ar'?'إغلاق':'Fermer');}};
    updateFilterLanguage(document.documentElement.lang==='fr'?'fr':'ar');
    document.addEventListener('site-language-change',event=>updateFilterLanguage(event.detail.lang));
    status.textContent=categories[0].count+' '+filterLabels.ar.shownPlural;
    if (intro) { intro.after(filters); filters.after(status); }
    filters.addEventListener('click',event=>{
      const button=event.target.closest('button[data-filter]');
      if(!button) return;
      const selected=button.dataset.filter;
      filters.querySelectorAll('.portfolio-filter').forEach(item=>{
        item.setAttribute('aria-pressed',String(item===button));
      });
      groups.forEach(group=>{
        const visible=selected==='all'||group.key===selected;
        [group.heading,group.grid].forEach(element=>{
          if(!element) return;
          element.classList.toggle('is-filtered-out',!visible);
          element.classList.toggle('is-filtered-in',visible);
          element.hidden=!visible;
        });
      });
      const total=selected==='all'?categories[0].count:(groups.find(group=>group.key===selected)?.count||0);
      const words=filterLabels[document.documentElement.lang==='fr'?'fr':'ar'];status.textContent=total+' '+(total===1?words.shown:words.shownPlural);
    });
  }
})();
