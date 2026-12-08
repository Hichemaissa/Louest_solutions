/* L'Ouest Solutions — FAQ localization and quote request */
(() => {
 const root=document.documentElement;
 const copy={
  ar:{
   navFaq:"الأسئلة الشائعة",clientsKicker:"علامات تعاملنا معها",clientsTitle:"مشاريع أنجزناها لعلامات تجارية مختلفة.",clientsLead:"نماذج من العلامات التي عملنا على مشاريعها في التصميم والهوية والمواد البصرية.",
   testimonialsKicker:"آراء عملائنا",testimonialsTitle:"ثقة عملائنا هي أفضل شهادة.",testimonialsLead:"كلمات من عملائنا حول تجربة التعاون وجودة العمل.",reviewRole:"عميل",
   reviewOmar:"كان التعامل احترافياً، مع اهتمام واضح بالتفاصيل وسرعة في فهم احتياجات المشروع. تجربة تعاون مميزة.",
   reviewAuto:"أعجبنا الاهتمام بهوية النشاط وطريقة تقديم التصميم بصورة واضحة ومنظمة. شكراً على جودة العمل.",
   reviewBati:"تعاون جيد ومتابعة دقيقة لمتطلبات المشروع، مع نتيجة نهائية أنيقة واحترافية.",
   reviewTech:"أفكار عصرية وتواصل واضح خلال مراحل العمل. التصميم ساعدنا على تقديم علامتنا بصورة أفضل.",
   reviewLoca:"تجربة مريحة واهتمام بالتفاصيل من البداية إلى التسليم. النتيجة جاءت متوافقة مع تطلعاتنا.",faqKicker:"أسئلة شائعة",faqTitle:"إجابات قبل أن نبدأ مشروعك.",faqLead:"معلومات مختصرة تساعدك على فهم طريقة العمل والخطوة التالية.",
   faq1q:"ما المعلومات التي أحتاج إلى تقديمها لطلب عرض سعر؟",faq1a:"يكفي أن تشرح نوع الخدمة، الهدف من المشروع، والكمية أو الموعد إن كانا معروفين. يمكنك إرسال الصور والملفات لاحقاً عبر WhatsApp.",
   faq2q:"هل يمكن تنفيذ تصميم التغليف من الصفر؟",faq2a:"نعم، يمكن دراسة شكل العبوة وأبعادها وبنية القص والطيات، ثم إعداد تصور بصري وملفات تقنية مناسبة للإنتاج حسب متطلبات المشروع.",
   faq3q:"هل تقدمون الطباعة أو التصنيع؟",faq3a:"نركز على التصميم والتحضير التقني. يتم تحديد ترتيبات الطباعة أو التصنيع بشكل منفصل حسب المشروع والاحتياج.",
   faq4q:"هل تطورون مواقع متوافقة مع الهاتف؟",faq4a:"نعم، نعمل على تصميم وتطوير مواقع متجاوبة مع الهواتف والأجهزة اللوحية والحواسيب، مع مراعاة سهولة الاستخدام.",
   quoteKicker:"لنبدأ مشروعك",quoteTitle:"اطلب عرض سعر لمشروعك.",quoteLead:"أرسل لنا بعض التفاصيل، وسنفتح محادثة WhatsApp برسالة جاهزة حتى نتمكن من فهم احتياجك.",
   quoteBenefit1:"طلب واضح ومنظم",quoteBenefit2:"لا حاجة لإنشاء حساب",quoteBenefit3:"يمكنك إرفاق الملفات داخل محادثة WhatsApp",
   nameLabel:"الاسم أو الشركة",serviceLabel:"الخدمة المطلوبة",detailsLabel:"تفاصيل المشروع",quantityLabel:"الكمية (اختياري)",budgetLabel:"الميزانية التقريبية (اختياري)",quoteSubmit:"إرسال الطلب عبر WhatsApp ↗",quoteNote:"لن يتم إرسال بياناتك إلى خادم الموقع؛ سيتم تجهيز رسالة لتفتحها بنفسك في WhatsApp.",
   namePlaceholder:"اسمك أو اسم الشركة",detailsPlaceholder:"اشرح لنا ما الذي تحتاجه...",quantityPlaceholder:"مثلاً: 500",budgetPlaceholder:"اختياري",
   services:{Packaging:"تصميم التغليف",Branding:"الهوية البصرية", "Web Development":"تصميم وتطوير المواقع",Autre:"أخرى"},
   messageTitle:"طلب عرض سعر — L’Ouest Solutions",name:"الاسم / الشركة",service:"الخدمة",details:"تفاصيل المشروع",quantity:"الكمية",budget:"الميزانية"
  },
  fr:{
   navFaq:"FAQ",clientsKicker:"Marques accompagnées",clientsTitle:"Des projets réalisés pour différentes marques.",clientsLead:"Quelques marques pour lesquelles nous avons réalisé des projets de design, d’identité visuelle et de supports graphiques.",
   testimonialsKicker:"Témoignages clients",testimonialsTitle:"La confiance de nos clients est notre meilleure référence.",testimonialsLead:"Quelques mots de nos clients sur leur expérience et la qualité de notre collaboration.",reviewRole:"Client",
   reviewOmar:"Une collaboration professionnelle, avec une vraie attention aux détails et une bonne compréhension de nos besoins. Une expérience très positive.",
   reviewAuto:"Nous avons apprécié le respect de notre identité et la présentation claire et soignée du design. Merci pour la qualité du travail.",
   reviewBati:"Une bonne collaboration et un suivi attentif de nos besoins, avec un résultat final soigné et professionnel.",
   reviewTech:"Des idées modernes et une communication claire à chaque étape. Le design nous aide à mieux présenter notre marque.",
   reviewLoca:"Une expérience agréable et une attention aux détails du début jusqu’à la livraison. Le résultat correspond à nos attentes.",faqKicker:"Questions fréquentes",faqTitle:"Les réponses avant de lancer votre projet.",faqLead:"Quelques informations pour comprendre notre méthode et la prochaine étape.",
   faq1q:"Quelles informations fournir pour demander un devis ?",faq1a:"Précisez le service souhaité, l’objectif du projet et, si possible, la quantité ou le délai. Vous pourrez envoyer vos images et fichiers ensuite sur WhatsApp.",
   faq2q:"Pouvez-vous concevoir un packaging de zéro ?",faq2a:"Oui. Nous pouvons étudier la forme, les dimensions, le tracé de découpe et les plis, puis préparer une proposition visuelle et des fichiers techniques adaptés au projet.",
   faq3q:"Proposez-vous l’impression ou la fabrication ?",faq3a:"Nous nous concentrons sur la conception et la préparation technique. Les modalités d’impression ou de fabrication sont définies séparément selon le projet.",
   faq4q:"Développez-vous des sites adaptés aux mobiles ?",faq4a:"Oui. Nous concevons des sites responsives pour mobiles, tablettes et ordinateurs, en accordant une attention particulière à la facilité d’utilisation.",
   quoteKicker:"Donnons vie à votre projet",quoteTitle:"Demandez un devis pour votre projet.",quoteLead:"Envoyez quelques informations. Une conversation WhatsApp s’ouvrira avec un message préparé pour mieux comprendre votre besoin.",
   quoteBenefit1:"Une demande claire et structurée",quoteBenefit2:"Aucun compte à créer",quoteBenefit3:"Vous pourrez joindre vos fichiers dans WhatsApp",
   nameLabel:"Nom ou entreprise",serviceLabel:"Service souhaité",detailsLabel:"Détails du projet",quantityLabel:"Quantité (facultatif)",budgetLabel:"Budget indicatif (facultatif)",quoteSubmit:"Envoyer la demande sur WhatsApp ↗",quoteNote:"Vos données ne sont pas envoyées à un serveur du site ; un message sera préparé pour être ouvert dans WhatsApp.",
   namePlaceholder:"Votre nom ou entreprise",detailsPlaceholder:"Décrivez votre besoin...",quantityPlaceholder:"Ex. : 500",budgetPlaceholder:"Facultatif",
   services:{Packaging:"Conception packaging",Branding:"Identité visuelle","Web Development":"Web design & développement",Autre:"Autre"},
   messageTitle:"Demande de devis — L’Ouest Solutions",name:"Nom / entreprise",service:"Service",details:"Détails du projet",quantity:"Quantité",budget:"Budget"
  }
 };
 const apply=()=>{
  const lang=root.lang==="fr"?"fr":"ar",t=copy[lang];
  document.querySelectorAll("[data-upgrade]").forEach(el=>{const k=el.dataset.upgrade;if(t[k])el.textContent=t[k];});
  const name=document.getElementById("quoteName"),details=document.getElementById("quoteDetails"),quantity=document.getElementById("quoteQuantity"),budget=document.getElementById("quoteBudget");
  if(name)name.placeholder=t.namePlaceholder;if(details)details.placeholder=t.detailsPlaceholder;if(quantity)quantity.placeholder=t.quantityPlaceholder;if(budget)budget.placeholder=t.budgetPlaceholder;
  const select=document.getElementById("quoteService");
  if(select){Array.from(select.options).forEach(o=>{o.textContent=t.services[o.value]||o.value;});}
 };
 apply();
 new MutationObserver(apply).observe(root,{attributes:true,attributeFilter:["lang"]});
 const footer=document.querySelector("footer");
 const whatsapp=document.querySelector(".whatsapp-float");
 if(footer&&whatsapp&&"IntersectionObserver" in window){
  const footerObserver=new IntersectionObserver(entries=>{
   entries.forEach(entry=>document.body.classList.toggle("footer-in-view",entry.isIntersecting));
  },{threshold:0.08});
  footerObserver.observe(footer);
 }
 const form=document.getElementById("quoteForm");
 if(form)form.addEventListener("submit",event=>{
  event.preventDefault();
  if(!form.reportValidity())return;
  const lang=root.lang==="fr"?"fr":"ar",t=copy[lang],data=new FormData(form);
  const lines=[t.messageTitle,"",t.name+": "+data.get("name"),t.service+": "+t.services[data.get("service")],t.details+": "+data.get("details")];
  if(data.get("quantity"))lines.push(t.quantity+": "+data.get("quantity"));
  if(data.get("budget"))lines.push(t.budget+": "+data.get("budget"));
  window.open("https://wa.me/213795370257?text="+encodeURIComponent(lines.join("\n")),"_blank","noopener,noreferrer");
 });
})();
