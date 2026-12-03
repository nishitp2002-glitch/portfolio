/* ═══════════════════════════════════════════════════════════════
   main.js — rendering + interaction
   You should not need to edit this file. Content lives in content/site.json.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var S = window.SITE || {};
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };

  /* ── helper: build a visual block (real image if given, else placeholder) ── */
  function visual(img, tone, label) {
    var hue = (tone == null ? 30 : tone);
    var src = (img || '').trim();
    return '<div class="ph' + (src ? ' has-img' : '') + '" style="--h:' + hue + '"' +
           (src ? ' data-bg="' + src + '"' : '') + '>' +
           '<span class="ph__label">' + (label || 'ADD<br>IMAGE') + '</span></div>';
  }

  /* ── helper: open third-party links in a new tab ── */
  function linkAttrs(href) {
    var h = href || '#';
    var ext = /^https?:/i.test(h);
    return 'href="' + h + '"' + (ext ? ' target="_blank" rel="noopener"' : '');
  }

  /* ── helper: render a project card ── */
  function card(p, i) {
    return '<a class="card" ' + linkAttrs(p.href) + ' data-reveal data-delay="' + ((i % 3) * 90) + '">' +
             '<div class="card__media">' + visual(p.img, p.tone, p.title) + '</div>' +
             '<div class="card__foot">' +
               '<span class="card__title">' + p.title + '</span>' +
               '<span class="card__meta">' + (p.cat || '') + (p.year ? ' · ' + p.year : '') + '</span>' +
             '</div>' +
           '</a>';
  }

  /* ═════════ LOADER ═════════ */
  (function loader() {
    var el = $('#loader'), num = $('#loadNum'), bar = $('#loadBar');
    if (!el) return;

    if (reduced) { el.classList.add('is-done'); document.body.classList.remove('is-locked'); return; }

    document.body.classList.add('is-locked');
    var p = 0;
    var tick = setInterval(function () {
      p += Math.random() * 14 + 4;
      if (p >= 100) { p = 100; clearInterval(tick); finish(); }
      num.textContent = Math.floor(p);
      bar.style.width = p + '%';
      bar.style.transition = 'width .3s ease';
    }, 130);

    function finish() {
      setTimeout(function () {
        el.classList.add('is-done');
        document.body.classList.remove('is-locked');
      }, 350);
    }
  })();

  /* ═════════ HERO THUMBNAIL STRIP ═════════ */
  (function strip() {
    var track = $('#stripTrack');
    if (!track || !S.projects) return;

    var html = '';
    S.projects.forEach(function (p) {
      html += '<div class="strip__item">' + visual(p.thumb || p.img, p.tone, p.title) + '</div>';
    });
    // duplicate for a seamless loop
    track.innerHTML = html + html;
  })();

  /* ═════════ CLIENT CHIPS ═════════ */
  (function chips() {
    var track = $('#chipTrack');
    if (!track || !S.clients) return;

    var html = S.clients.map(function (c) {
      return '<span class="chip">' + c + '</span>';
    }).join('');
    track.innerHTML = html + html;
  })();

  /* ═════════ SERVICES ═════════ */
  (function services() {
    var list = $('#svcList');
    if (!list || !S.services) return;

    list.innerHTML = S.services.map(function (s, i) {
      return '<li class="svc__row" data-reveal data-delay="' + (i * 60) + '">' +
               '<a class="svc__link" href="#contact">' +
                 '<span class="svc__name">' + s.name + '</span>' +
                 '<span class="svc__desc">' + s.desc + '</span>' +
                 '<span class="svc__arrow">↗</span>' +
               '</a>' +
             '</li>';
    }).join('');
  })();

  /* ═════════ WORK ═════════ */
  (function work() {
    var caseWrap = $('#caseList'), gridWrap = $('#gridList');
    if (!S.projects) return;

    var featured = S.projects.filter(function (p) { return p.featured; });
    var rest     = S.projects.filter(function (p) { return !p.featured; });

    if (caseWrap) {
      caseWrap.innerHTML = featured.map(function (p) {
        return '<article class="case" data-reveal>' +
                 '<div class="case__media">' + visual(p.img, p.tone, p.title) + '</div>' +
                 '<div class="case__body">' +
                   '<p class="case__cat">' + (p.cat || '') + (p.year ? ' &nbsp;/&nbsp; ' + p.year : '') + '</p>' +
                   '<h3 class="case__title">' + p.title + '</h3>' +
                   '<p class="case__blurb">' + (p.blurb || '') + '</p>' +
                   (p.metric
                     ? '<div class="case__metric"><b>' + p.metric + '</b><span>' + (p.metricLabel || '') + '</span></div>'
                     : '') +
                   '<a class="case__cta" ' + linkAttrs(p.href) + '>View project <i>↗</i></a>' +
                 '</div>' +
               '</article>';
      }).join('');
    }

    if (gridWrap) {
      gridWrap.innerHTML = rest.map(card).join('');
    }
  })();

  /* ═════════ CREATIVE / DRIBBBLE ═════════ */
  (function creative() {
    var wrap = $('#creativeList');
    var sec  = $('#creative');
    if (!wrap) return;

    var items = S.creative || [];
    if (!items.length) { if (sec) sec.remove(); return; }

    var profile = (S.links && S.links.dribbble) || '';
    wrap.innerHTML = items.map(function (p, i) {
      return card({ title: p.title, cat: p.cat, year: p.year, img: p.img, tone: p.tone,
                    href: p.href || profile }, i);
    }).join('');
  })();

  /* ═════════ PROFILE LINKS ═════════ */
  (function profileLinks() {
    var L = S.links || {};
    document.querySelectorAll('[data-link]').forEach(function (a) {
      var href = L[a.getAttribute('data-link')];
      if (href) a.setAttribute('href', href);
    });

    // one source of truth for the address: links.email in content/site.json
    if (L.email) {
      document.querySelectorAll('[data-email]').forEach(function (a) {
        a.setAttribute('href', 'mailto:' + L.email);
        a.textContent = L.email;
      });
    }
  })();

  /* ═════════ STATS ═════════ */
  (function stats() {
    var row = $('#statRow');
    if (!row || !S.stats) return;

    row.innerHTML = S.stats.map(function (s, i) {
      return '<div class="stat" data-reveal data-delay="' + (i * 120) + '">' +
               '<b data-count="' + s.value + '" data-suffix="' + (s.suffix || '') + '">0' + (s.suffix || '') + '</b>' +
               '<span>' + s.label + '</span>' +
             '</div>';
    }).join('');
  })();

  /* ═════════ PROCESS ═════════ */
  (function process() {
    var rows = $('#philoRows');
    if (!rows || !S.process) return;

    rows.innerHTML = S.process.map(function (p, i) {
      return '<div class="philo__row" data-reveal data-delay="' + (i * 80) + '">' +
               '<span class="philo__n">' + p.n + '</span>' +
               '<h3 class="philo__t">' + p.title + '</h3>' +
               '<p class="philo__d">' + p.text + '</p>' +
             '</div>';
    }).join('');
  })();

  /* ═════════ LAZY BACKGROUNDS ═════════
     Images are only fetched once they come within 400px of the viewport, so
     the hero no longer pays for the whole page. A missing file falls back to
     the generated gradient placeholder instead of an empty box. */
  (function lazyBg() {
    var els = [].slice.call(document.querySelectorAll('.ph[data-bg]'));
    if (!els.length) return;

    function show(el) {
      var src = el.getAttribute('data-bg');
      if (!src) return;
      el.removeAttribute('data-bg');

      var probe = new Image();
      probe.onload  = function () { el.style.backgroundImage = 'url("' + src + '")'; };
      probe.onerror = function () { el.classList.remove('has-img'); };
      probe.src = src;
    }

    if (!('IntersectionObserver' in window)) { els.forEach(show); return; }

    // The hero marquee is above the fold and its cloned half scrolls in
    // sideways, which the observer cannot anticipate — load those now. They
    // are the 400x300 thumbnails, so it costs about 100KB.
    els = els.filter(function (el) {
      if (!el.closest('.strip')) return true;
      show(el);
      return false;
    });
    if (!els.length) return;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        show(e.target);
      });
    }, { rootMargin: '400px 0px' });

    els.forEach(function (el) { io.observe(el); });
  })();

  /* ═════════ SCROLL REVEAL ═════════ */
  (function reveal() {
    var items = document.querySelectorAll('[data-reveal]');
    items.forEach(function (el) {
      var d = el.getAttribute('data-delay');
      if (d) el.style.setProperty('--d', d + 'ms');
    });

    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    items.forEach(function (el) { io.observe(el); });
  })();

  /* ═════════ COUNT-UP NUMBERS ═════════ */
  (function countUp() {
    var nums = document.querySelectorAll('[data-count]');
    if (!nums.length) return;

    if (reduced || !('IntersectionObserver' in window)) {
      nums.forEach(function (n) {
        n.textContent = n.getAttribute('data-count') + n.getAttribute('data-suffix');
      });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        run(e.target);
        io.unobserve(e.target);
      });
    }, { threshold: 0.5 });

    nums.forEach(function (n) { io.observe(n); });

    function run(el) {
      var target = parseFloat(el.getAttribute('data-count')) || 0;
      var suffix = el.getAttribute('data-suffix') || '';
      var dur = 1700, t0 = performance.now();

      (function frame(now) {
        var k = Math.min((now - t0) / dur, 1);
        var eased = 1 - Math.pow(1 - k, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (k < 1) requestAnimationFrame(frame);
      })(t0);
    }
  })();

  /* ═════════ NAV: stick + hide on scroll down ═════════ */
  (function nav() {
    var el = $('#nav');
    if (!el) return;
    var last = 0;

    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      el.classList.toggle('is-stuck', y > 40);
      el.classList.toggle('is-hidden', y > 400 && y > last && !$('#menu').classList.contains('is-open'));
      last = y;
    }, { passive: true });
  })();

  /* ═════════ MOBILE MENU ═════════ */
  (function menu() {
    var burger = $('#burger'), panel = $('#menu');
    if (!burger || !panel) return;

    function toggle(force) {
      var open = force != null ? force : !panel.classList.contains('is-open');
      panel.classList.toggle('is-open', open);
      burger.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      panel.setAttribute('aria-hidden', String(!open));
      document.body.classList.toggle('is-locked', open);

      // stagger the links in
      panel.querySelectorAll('.menu__list a').forEach(function (a, i) {
        a.style.transitionDelay = open ? (0.12 + i * 0.07) + 's' : '0s';
      });
    }

    burger.addEventListener('click', function () { toggle(); });
    panel.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { toggle(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') toggle(false);
    });

    // never leave the overlay open when the layout grows past the breakpoint
    window.addEventListener('resize', function () {
      if (window.innerWidth > 980 && panel.classList.contains('is-open')) toggle(false);
    });
  })();

  /* ═════════ CUSTOM CURSOR ═════════ */
  (function cursor() {
    var el = $('.cursor');
    if (!el || reduced) return;
    if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;

    var dot = $('.cursor__dot', el), ring = $('.cursor__ring', el);
    var mx = 0, my = 0, rx = 0, ry = 0;

    window.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = 'translate(' + mx + 'px,' + my + 'px)';
    }, { passive: true });

    (function loop() {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
      requestAnimationFrame(loop);
    })();

    document.addEventListener('mouseover', function (e) {
      var hot = e.target.closest('a, button, .chip, .svc__link, .card, .case');
      el.classList.toggle('is-hot', !!hot);

      var light = e.target.closest('.services, .about');
      el.classList.toggle('is-light', !!light);
    });
  })();

  /* ═════════ PORTRAIT: show image if the file exists ═════════ */
  (function portrait() {
    document.querySelectorAll('.ph[data-img]').forEach(function (el) {
      var src = el.getAttribute('data-img');
      if (!src) return;
      var probe = new Image();
      probe.onload = function () {
        el.style.backgroundImage = 'url(\'' + src + '\')';
        el.classList.add('has-img');
      };
      probe.src = src;
    });
  })();

  /* ═════════ FOOTER YEAR ═════════ */
  (function year() {
    var el = $('#yr');
    if (el) el.textContent = Math.max(new Date().getFullYear(), 2027);
  })();

})();
