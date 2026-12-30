/* Le mouvement de cette page tient en un fichier, sans bibliothèque.
   Trois rôles : révéler les blocs quand ils entrent dans l'écran, tenir la
   barre de progression et le repère de défilement, et faire vivre l'horloge.
   Tout passe par transform et opacity : le compositeur s'en occupe, le
   fil principal reste libre. */
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var still = reduce.matches;

  /* ---------- thème clair / sombre ---------- */

  /* Le choix vit dans localStorage et sur <html data-theme="light">. Le script
     en tête de page le pose avant le premier rendu ; ici on tient le bouton,
     son état accessible et la couleur de la barre du navigateur. */

  var THEME_KEY = 'theme';
  var themeBtn = document.getElementById('theme-toggle');
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function themeNow() {
    return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function paintTheme(t) {
    if (t === 'light') root.setAttribute('data-theme', 'light');
    else root.removeAttribute('data-theme');
    if (themeBtn) themeBtn.setAttribute('aria-pressed', t === 'light' ? 'true' : 'false');
    if (themeMeta) themeMeta.setAttribute('content', t === 'light' ? '#f7f4ee' : '#0f1113');
  }

  paintTheme(themeNow());

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = themeNow() === 'light' ? 'dark' : 'light';
      paintTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    });
  }

  /* ---------- horloge de Ben Guerir ---------- */

  var clockEl = document.getElementById('clock-t');
  var clock = document.getElementById('clock');
  var timeFmt = null;
  try {
    timeFmt = new Intl.DateTimeFormat('fr-FR', {
      timeZone: 'Africa/Casablanca', hour: '2-digit', minute: '2-digit', second: '2-digit',
      hour12: false
    });
  } catch (e) { timeFmt = null; }

  function tick() {
    if (!clockEl || !timeFmt) return;
    clockEl.textContent = timeFmt.format(new Date());
  }
  if (clockEl && timeFmt) {
    tick();
    if (clock) clock.removeAttribute('title');
    if (!still) {
      window.setInterval(function () {
        if (!document.hidden) tick();
      }, 1000);
    }
  }

  /* ---------- révélation ---------- */

  var revealables = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  var sections = Array.prototype.slice.call(document.querySelectorAll('.sec'));
  var top = document.querySelector('.top');

  function showAll() {
    revealables.forEach(function (el) { el.classList.add('is-in'); });
    sections.forEach(function (el) { el.classList.add('is-in'); });
    if (top) top.classList.add('is-in');
  }

  if (still || !('IntersectionObserver' in window)) {
    showAll();
  } else {
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          revealer.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });

    revealables.forEach(function (el) { revealer.observe(el); });
    sections.forEach(function (el) { revealer.observe(el); });

    var headerReveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) top.classList.add('is-in'); });
    }, { threshold: 0 });
    if (top) headerReveal.observe(top);

    /* filet : si l'observateur ne suit pas, rien ne reste caché */
    window.setTimeout(showAll, 3000);
  }

  /* ---------- progression, repère, barre ---------- */

  var bar = document.getElementById('progress-bar');
  var cue = document.getElementById('cue-fill');
  var docH = 0, winH = 0, heroH = 0;
  var about = document.getElementById('a-propos');

  function measure() {
    docH = document.documentElement.scrollHeight - window.innerHeight;
    winH = window.innerHeight;
    heroH = about ? Math.max(about.offsetHeight - winH, 1) : 1;
  }

  var queued = false;
  function onScroll() {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(function () {
      queued = false;
      var y = window.pageYOffset || document.documentElement.scrollTop;
      if (bar) {
        var p = docH > 0 ? Math.min(y / docH, 1) : 0;
        bar.style.transform = 'scaleX(' + p + ')';
      }
      if (cue) {
        var c = Math.min(y / heroH, 1);
        cue.style.transform = 'scaleX(' + c + ')';
      }
      if (top) top.classList.toggle('is-scrolled', y > 28);
    });
  }

  measure();
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { measure(); onScroll(); });
  window.addEventListener('load', function () { measure(); onScroll(); });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { measure(); onScroll(); });
  }

  /* ---------- section courante ---------- */

  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.top nav a'));
  if ('IntersectionObserver' in window && navLinks.length) {
    var byId = {};
    navLinks.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });

    var watcher = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var link = byId[e.target.id];
        if (!link) return;
        navLinks.forEach(function (a) { a.classList.remove('is-active'); });
        link.classList.add('is-active');
        sections.forEach(function (s) { s.classList.toggle('is-current', s === e.target); });
      });
    }, { rootMargin: '-18% 0px -70% 0px', threshold: 0 });

    sections.forEach(function (s) { watcher.observe(s); });
  }
})();
