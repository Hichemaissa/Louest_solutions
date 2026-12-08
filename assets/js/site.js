const menuBtn=document.getElementById('menuBtn'),navLinks=document.getElementById('navLinks');menuBtn.addEventListener('click',()=>{const opened=navLinks.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(opened));});navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{navLinks.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');}));
const translations={
ar:{
navServices:"خدماتنا",navWork:"أعمالنا",navMethod:"منهجيتنا",navAbout:"من نحن",navContact:"لنتحدث عن مشروعك",
eyebrow:"وكالة إبداعية ورقمية",heroTitle:"حوّل أفكارك إلى واقع.<br><span style=\"color:#70e0e3\">وعزّز حضور علامتك التجارية.</span>",heroText:"نصمّم حلول التغليف والهويات البصرية والتجارب الرقمية التي تمنح علامتك التجارية قوة وتميّزاً.",heroServices:"اكتشف خدماتنا",heroDiscuss:"لنتحدث عن مشروعك ↗",
servicesKicker:"ماذا نقدم",servicesTitle:"أفكار مدروسة. وحلول عملية.",servicesLead:"من أول رسم إلى مرحلة الإنتاج، نجمع بين الإبداع والدقة والخبرة التقنية لمرافقة نشاطك.",
service1Title:"التغليف والتصميم الهيكلي",service1Text:"تصميم العلب والملصقات والقوالب وخطوط القص، وتجهيز الملفات التقنية الجاهزة للإنتاج.",service2Title:"الهوية البصرية والتصميم الجرافيكي",service2Text:"تصميم الهوية والشعارات وبطاقات الأعمال والمطبوعات المتناسقة مع علامتك التجارية.",service3Title:"تصميم وتطوير المواقع",service3Text:"مواقع تعريفية ومتاجر إلكترونية وواجهات احترافية مصممة وفق أهدافك.",
workKicker:"خبرتنا وأعمالنا",workTitle:"مشاريع نهتم فيها بكل التفاصيل.",workLead:"مساحة لعرض مجموعة مختارة من المشاريع والأفكار الإبداعية والأعمال المنجزة.",packKicker:"التغليف والتصميم الهيكلي",packTitle:"تصميم التغليف وعالم المنتجات.",packLead:"مجموعة من مشاريع التغليف المصممة بعناية من حيث الشكل والتفاصيل وطريقة تقديم المنتج.",brandKicker:"الهوية البصرية والتصميم الجرافيكي",brandTitle:"هويات بصرية ومواد إعلانية.",adsKicker:"المطبوعات والدعاية",adsTitle:"فلايرات وبونرات إعلانية.",adsLead:"تصاميم ترويجية للتعريف بالعلامات التجارية وإبراز المنتجات في الفعاليات ونقاط البيع.",
methodKicker:"منهجيتنا",methodTitle:"خطوات واضحة من الفكرة إلى النتيجة.",methodLead:"نعمل وفق منهجية بسيطة: نفهم احتياجك، نصمم الحل المناسب، ثم نجهز التسليم بعناية.",
step1Title:"الاستماع والتخطيط",step1Text:"نحدد أهدافك وقيود المشروع والجمهور المستهدف.",step2Title:"التصميم والمراجعة",step2Text:"نطوّر التصور الأولي ونحسّن التفاصيل بالتعاون معك.",step3Title:"الإنتاج والتسليم",step3Text:"نجهز الملفات والمخرجات المناسبة لاستخدامها النهائي.",
aboutKicker:"من نحن — L’Ouest Solutions",aboutTitle:"الإبداع في خدمة تطور أعمالك.",aboutText:"ترافق L’Ouest Solutions الشركات ورواد الأعمال في تطوير صورتهم، وتصميم موادهم، وتعزيز حضورهم الرقمي. أولويتنا تقديم حلول عملية ومتناسقة ومنفذة بدقة.",
contactEyebrow:"مشروعك يبدأ من هنا",contactTitle:"لنتحدث عن فكرتك القادمة.",contactText:"هل لديك مشروع تغليف أو تصميم أو موقع إلكتروني؟ اشرح لنا احتياجك لنحدد أفضل طريقة للعمل.",contactButton:"تواصل معنا ↗",copyright:"© 2026 L’Ouest Solutions. جميع الحقوق محفوظة."
},
fr:{
navServices:"Services",navWork:"Réalisations",navMethod:"Notre méthode",navAbout:"À propos",navContact:"Parlons de votre projet",
eyebrow:"Agence créative & digitale",heroTitle:"Donnez forme à vos idées.<br><span style=\"color:#70e0e3\">Développez votre présence.</span>",heroText:"Nous concevons des packagings, des identités visuelles et des expériences digitales qui donnent de la force à votre marque.",heroServices:"Découvrir nos services",heroDiscuss:"Discutons de votre projet ↗",
servicesKicker:"Ce que nous faisons",servicesTitle:"Des idées bien conçues. Des solutions concrètes.",servicesLead:"De la première esquisse à la mise en production, nous réunissons créativité, précision et savoir-faire technique pour accompagner votre activité.",
service1Title:"Packaging & Conception",service1Text:"Conception structurelle, boîtes, étiquettes, découpes techniques et fichiers prêts pour la production.",service2Title:"Branding & Design graphique",service2Text:"Identité visuelle, logo, cartes de visite et supports imprimés cohérents avec votre marque.",service3Title:"Web Design & Développement",service3Text:"Sites vitrines, boutiques en ligne et interfaces professionnelles adaptées à vos objectifs.",
workKicker:"Notre savoir-faire",workTitle:"Des projets pensés dans les détails.",workLead:"Un espace dédié à la présentation de projets sélectionnés, de concepts créatifs et de réalisations concrètes.",packKicker:"Packaging & Conception",packTitle:"Conception et univers packaging.",packLead:"Une sélection de projets de packaging conçus avec attention aux formes, aux détails et à la présentation du produit.",brandKicker:"Branding & Design graphique",brandTitle:"Identités visuelles et supports.",adsKicker:"Flyers & Supports publicitaires",adsTitle:"Campagnes imprimées et roll-ups.",adsLead:"Des supports promotionnels conçus pour présenter les marques et valoriser leurs produits lors d’événements et en point de vente.",
methodKicker:"Notre méthode",methodTitle:"Un processus clair, du brief au résultat.",methodLead:"Chaque projet avance avec une méthode simple : comprendre le besoin, concevoir la bonne réponse, puis préparer une livraison soignée.",
step1Title:"Écoute & stratégie",step1Text:"Nous clarifions vos objectifs, vos contraintes et votre public.",step2Title:"Conception & validation",step2Text:"Nous développons une proposition et affinons les détails avec vous.",step3Title:"Production & livraison",step3Text:"Nous préparons les livrables adaptés à leur utilisation finale.",
aboutKicker:"À propos de L’Ouest Solutions",aboutTitle:"La créativité au service de votre développement.",aboutText:"L’Ouest Solutions accompagne les entreprises et les entrepreneurs dans la valorisation de leur image, la conception de leurs supports et le développement de leur présence digitale. Notre priorité : des solutions utiles, cohérentes et réalisées avec précision.",
contactEyebrow:"Votre projet commence ici",contactTitle:"Parlons de votre prochaine idée.",contactText:"Vous avez un projet de packaging, de design ou de site web ? Présentez-nous votre besoin pour définir la meilleure approche.",contactButton:"Nous contacter ↗",copyright:"© 2026 L’Ouest Solutions. Tous droits réservés."
}};
function setLanguage(lang){
document.documentElement.lang=lang;
document.documentElement.dir=lang==="ar"?"rtl":"ltr";
document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[lang][key])el.innerHTML=translations[lang][key];});
document.getElementById("langBtn").textContent=lang==="ar"?"Français":"العربية";
document.getElementById("langBtn").setAttribute("aria-label",lang==="ar"?"Passer au français":"التغيير إلى الفرنسية");
document.title=lang==="ar"?"L’Ouest Solutions | التصميم · التغليف · الرقمي":"L’Ouest Solutions | Design · Packaging · Digital";
document.getElementById("metaDescription").content=lang==="ar"?"L’Ouest Solutions — وكالة إبداعية ورقمية: تصميم التغليف والهوية البصرية وتطوير المواقع.":"L’Ouest Solutions — agence créative et digitale : packaging, branding et développement web.";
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
\n
