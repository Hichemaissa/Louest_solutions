/* L'Ouest Solutions — navigation and service interactions */
(() => {
  const root = document.documentElement;
  const progress = document.createElement('div');
  progress.id = 'readingProgress';
  progress.setAttribute('aria-hidden','true');
  document.body.appendChild(progress);

  const back = document.createElement('button');
  back.id = 'backToTop';
  back.type = 'button';
  back.textContent = '↑';
  back.setAttribute('aria-label','العودة إلى أعلى الصفحة');
  document.body.appendChild(back);
  back.addEventListener('click',() => window.scrollTo({top:0,behavior:'smooth'}));

  const updateScrollUI = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    progress.style.width = (ratio * 100) + '%';
    back.classList.toggle('visible',window.scrollY > 520);
  };
  window.addEventListener('scroll',updateScrollUI,{passive:true});
  window.addEventListener('resize',updateScrollUI);
  updateScrollUI();

  const nav = document.getElementById('navLinks');
  const navItems = nav ? Array.from(nav.querySelectorAll('a[href^="#"]')) : [];
  const sections = navItems.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navItems.forEach(a => {
          if (a.getAttribute('href') === '#' + entry.target.id) a.setAttribute('aria-current','location');
          else a.removeAttribute('aria-current');
        });
      });
    },{rootMargin:'-25% 0px -60% 0px',threshold:0});
    sections.forEach(section => observer.observe(section));
  }

  const serviceCopy = {
    ar:['اطلب هذه الخدمة','أخبرنا بما تحتاجه لنقترح عليك الحل المناسب.'],
    fr:['Demander ce service','Présentez-nous votre besoin pour recevoir une proposition adaptée.']
  };
  const addServiceActions = () => {
    const lang = root.lang === 'fr' ? 'fr' : 'ar';
    document.querySelectorAll('.services .card').forEach(card => {
      let action = card.querySelector('.service-action');
      if (!action) {
        action = document.createElement('a');
        action.className = 'service-action';
        action.target = '_blank';
        action.rel = 'noopener noreferrer';
        card.appendChild(action);
      }
      action.textContent = serviceCopy[lang][0];
      action.setAttribute('aria-label',serviceCopy[lang][0]);
      action.href = 'https://wa.me/213795370257?text=' + encodeURIComponent(serviceCopy[lang][1]);
    });
    back.setAttribute('aria-label',lang === 'fr' ? 'Retour en haut de page' : 'العودة إلى أعلى الصفحة');
  };

  const filterLabels = {
    ar:{all:'كل الأعمال',packaging:'التغليف',branding:'الهوية البصرية',publicite:'الإعلانات'},
    fr:{all:'Tous les projets',packaging:'Packaging',branding:'Branding',publicite:'Publicité'}
  };
  const localizeFilters = () => {
    const lang = root.lang === 'fr' ? 'fr' : 'ar';
    document.querySelectorAll('.portfolio-filter').forEach(button => {
      const label = filterLabels[lang][button.dataset.filter];
      const count = button.querySelector('.filter-count');
      if (!label || !count) return;
      button.textContent = label + ' ';
      button.appendChild(count);
    });
    const status = document.querySelector('.portfolio-filter-status');
    if (status) {
      const count = document.querySelector('.portfolio-filter[aria-pressed="true"] .filter-count')?.textContent || '';
      status.textContent = lang === 'ar' ? count + ' مشروع معروض' : count + (count === '1' ? ' projet présenté' : ' projets présentés');
    }
  };
  addServiceActions();
  localizeFilters();
  new MutationObserver(() => { addServiceActions(); localizeFilters(); }).observe(root,{attributes:true,attributeFilter:['lang']});
})();