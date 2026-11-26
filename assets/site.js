(() => {
  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.reading-progress');
  const tocLinks = [...document.querySelectorAll('.case-toc a')];
  const sections = [...document.querySelectorAll('.case-section[id]')];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const syncHeader = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };

  const syncProgress = () => {
    if (!progress) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    progress.style.width = `${ratio * 100}%`;
  };

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      syncHeader();
      syncProgress();
      ticking = false;
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  syncHeader();
  syncProgress();

  if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });

    document.querySelectorAll('.reveal').forEach((element, index) => {
      element.style.transitionDelay = `${Math.min(index * 45, 260)}ms`;
      const rect = element.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        element.classList.add('is-visible');
        return;
      }
      element.classList.add('is-pending');
      revealObserver.observe(element);
    });

    window.setTimeout(() => {
      document.querySelectorAll('.reveal.is-pending').forEach((element) => {
        element.classList.add('is-visible');
        element.classList.remove('is-pending');
      });
    }, 2400);
  } else {
    document.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'));
  }

  if (sections.length && tocLinks.length && 'IntersectionObserver' in window) {
    const tocObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      tocLinks.forEach((link) => {
        link.classList.toggle('is-active', link.getAttribute('href') === `#${visible.target.id}`);
      });
    }, { rootMargin: '-18% 0px -64% 0px', threshold: [0, 0.1, 0.4] });

    sections.forEach((section) => tocObserver.observe(section));
  }
})();
