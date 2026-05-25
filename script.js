document.addEventListener('DOMContentLoaded', function () {

  /* ==========================
     MOBILE HAMBURGER MENU
  ========================== */
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const hamburgerClose = document.getElementById('hamburger-close');
  const mobileOverlay = document.getElementById('mobile-overlay');

  if (hamburgerBtn && mobileOverlay) {
    hamburgerBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      mobileOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }
  if (hamburgerClose && mobileOverlay) {
    hamburgerClose.addEventListener('click', function () {
      mobileOverlay.classList.remove('open');
      document.body.style.overflow = '';
    });
    mobileOverlay.addEventListener('click', function (e) {
      if (e.target === mobileOverlay) {
        mobileOverlay.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  /* ==========================
     VIDEO MODAL
  ========================== */
  const playBtn = document.getElementById('playBtn');
  const videoModal = document.getElementById('videoModal');
  const modalClose = document.getElementById('modalClose');

  if (playBtn && videoModal) {
    playBtn.addEventListener('click', function (e) {
      e.preventDefault();
      videoModal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
    if (modalClose) {
      modalClose.addEventListener('click', function () {
        videoModal.classList.remove('open');
        document.body.style.overflow = '';
      });
    }
    videoModal.addEventListener('click', function (e) {
      if (e.target === videoModal) {
        videoModal.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  /* ==========================
     COURSE TABS
  ========================== */
  const tabBtns = document.querySelectorAll('.tab-btn');
  if (tabBtns.length) {
    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        tabBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        // Could swap course data here; for now just highlight
      });
    });
  }

  /* ==========================
     BACK TO TOP
  ========================== */
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 500) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    });
    backToTop.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ==========================
     SCROLL REVEAL (Intersection Observer)
  ========================== */
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-up');

  if (revealElements.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
      }
    );
    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    // Fallback: just show everything
    revealElements.forEach(function (el) { el.classList.add('active'); });
  }

  /* ==========================
     SMOOTH SCROLL FOR ANCHOR LINKS
  ========================== */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ==========================
     PREVENT DEFAULT FOR EMPTY LINKS
  ========================== */
  document.querySelectorAll('a[href="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) { e.preventDefault(); });
  });

  /* ==========================
     COURSES HORIZONTAL SMOOTH SCROLL
  ========================== */
  var coursesScroll = document.getElementById('coursesScroll');
  if (coursesScroll) {
    var isDown = false;
    var startX;
    var scrollLeft;

    coursesScroll.addEventListener('mousedown', function (e) {
      isDown = true;
      coursesScroll.style.cursor = 'grabbing';
      startX = e.pageX - coursesScroll.offsetLeft;
      scrollLeft = coursesScroll.scrollLeft;
    });
    coursesScroll.addEventListener('mouseleave', function () {
      isDown = false;
      coursesScroll.style.cursor = 'grab';
    });
    coursesScroll.addEventListener('mouseup', function () {
      isDown = false;
      coursesScroll.style.cursor = 'grab';
    });
    coursesScroll.addEventListener('mousemove', function (e) {
      if (!isDown) return;
      e.preventDefault();
      var x = e.pageX - coursesScroll.offsetLeft;
      var walk = (x - startX) * 2;
      coursesScroll.scrollLeft = scrollLeft - walk;
    });
  }

  /* ==========================
     PARTNERS AUTO SCROLL
  ========================== */
  var partnersScroll = document.querySelector('.partners-scroll');
  if (partnersScroll) {
    var partnerScrollSpeed = 0.5;
    var partnerAnimationId;

    function scrollPartners() {
      partnersScroll.scrollLeft += partnerScrollSpeed;
      if (partnersScroll.scrollLeft >= (partnersScroll.scrollWidth - partnersScroll.clientWidth)) {
        partnersScroll.scrollLeft = 0;
      }
      partnerAnimationId = requestAnimationFrame(scrollPartners);
    }

    partnerAnimationId = requestAnimationFrame(scrollPartners);

    partnersScroll.addEventListener('mouseenter', function () {
      cancelAnimationFrame(partnerAnimationId);
    });
    partnersScroll.addEventListener('mouseleave', function () {
      partnerAnimationId = requestAnimationFrame(scrollPartners);
    });
  }

  /* ==========================
     COUNTER ANIMATION
  ========================== */
  var counted = false;

  function animateCounters() {
    if (counted) return;
    var counters = document.querySelectorAll('.placements');
    if (!counters.length) return;

    var rect = counters[0].getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      counted = true;
      counters.forEach(function (el) {
        var text = el.textContent.trim();
        var num = parseInt(text.replace(/[^0-9]/g, ''));
        if (isNaN(num)) return;
        var suffix = text.replace(/[0-9]/g, '');
        var start = 0;
        var step = Math.ceil(num / 60);
        var interval = setInterval(function () {
          start += step;
          if (start >= num) {
            start = num;
            clearInterval(interval);
          }
          el.innerHTML = '<svg class="icon-svg"><use href="#certificate"/></svg> ' + start + suffix;
        }, 20);
      });
    }
  }

  window.addEventListener('scroll', animateCounters);
  animateCounters();

});
