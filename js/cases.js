/* ═══════════════════════════════════════════════════════════════
   cases.js — renders both the index (cases.html) and every detail
   page (cases/<slug>.html) from content/cases.json.

   You should not need to edit this file. Content lives in
   content/cases.json.

   Each page sets two globals before loading this script:
     window.PATH_BASE  '' on the index, '../' inside cases/
     window.CASE_SLUG  only on a detail page
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var C = window.CASES || {};
  var ITEMS = C.items || [];
  var BASE = window.PATH_BASE || '';
  var $ = function (sel) { return document.querySelector(sel); };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* case detail URL, correct from either depth */
  function caseHref(slug) { return BASE + 'cases/' + slug + '.html'; }

  /* asset path, correct from either depth */
  function asset(p) { return p ? BASE + p : ''; }

  /* the coloured pane with the screenshot sitting in it */
  function pane(item, cls, imgSrc, eager) {
    var src = asset(imgSrc || item.thumb || item.img);
    /* the detail hero is above the fold — never lazy-load it */
    var load = eager ? 'eager" fetchpriority="high' : 'lazy';
    var inner = src
      ? '<img src="' + esc(src) + '" alt="' + esc(item.title) + ' — screen" loading="' + load + '" decoding="async">'
      : '';
    return '<div class="' + cls + '" style="--pane:' + esc(item.pane || '#5B4A86') + '">' +
             '<div class="cpane__shot' + (src ? '' : ' is-empty') + '">' +
               (src ? inner : 'ADD IMAGE') +
             '</div>' +
           '</div>';
  }

  /* ═════════ INDEX ═════════ */
  function renderIndex() {
    var wrap = $('#caseGroups');
    if (!wrap) return;

    var groups = C.groups || [];
    wrap.innerHTML = groups.map(function (g) {
      var items = ITEMS.filter(function (i) { return i.group === g.id; });
      if (!items.length) return '';

      var cards = items.map(function (item, i) {
        return '<a class="ccard" href="' + esc(caseHref(item.slug)) + '" ' +
                  'data-reveal data-delay="' + ((i % 2) * 90) + '">' +
                 pane(item, 'cpane') +
                 '<div class="ccard__foot">' +
                   '<span class="chip--tag">' + esc(item.tag) + '</span>' +
                   '<h3 class="ccard__title"><span>' + esc(item.title) + '</span></h3>' +
                   '<p class="ccard__sum">' + esc(item.summary) + '</p>' +
                 '</div>' +
               '</a>';
      }).join('');

      return '<section class="cgroup" id="' + esc(g.id) + '">' +
               '<div class="cgroup__head" data-reveal>' +
                 '<div>' +
                   '<h2 class="cgroup__label">' + esc(g.label) + '</h2>' +
                   (g.note ? '<p class="cgroup__note">' + esc(g.note) + '</p>' : '') +
                 '</div>' +
                 '<span class="cgroup__count">' + items.length +
                   (items.length === 1 ? ' project' : ' projects') + '</span>' +
               '</div>' +
               '<div class="cgrid">' + cards + '</div>' +
             '</section>';
    }).join('');
  }

  /* ═════════ DETAIL ═════════ */
  function renderDetail() {
    var root = $('#caseDetail');
    if (!root) return;

    var slug = window.CASE_SLUG;
    var idx = -1;
    ITEMS.forEach(function (it, i) { if (it.slug === slug) idx = i; });

    if (idx < 0) {
      root.innerHTML = '<div class="wrap csec">' +
        '<h1 class="cdetail__title">Not found</h1>' +
        '<p class="cprose">No case matches "' + esc(slug) + '" in content/cases.json.</p>' +
        '<p class="cvisit"><a class="pill" href="' + BASE + 'cases.html">' +
        '<span class="pill__arrow">↗</span> All case studies</a></p></div>';
      return;
    }

    var it = ITEMS[idx];
    var prev = ITEMS[idx - 1];
    var next = ITEMS[idx + 1];

    document.title = it.title + ' — Case Study';

    var meta = it.meta || {};
    var html = '';

    /* head */
    html += '<div class="wrap">' +
              '<a class="cback" href="' + BASE + 'cases.html">← Back to case studies</a>' +
              '<h1 class="cdetail__title">' + esc(it.title) + '</h1>' +
              '<p class="cdetail__sum">' + esc(it.summary) + '</p>' +
            '</div>';

    /* hero pane */
    html += '<div class="wrap">' + pane(it, 'cdetail__hero', it.img, true) + '</div>';

    /* meta */
    html += '<div class="wrap"><dl class="cmeta">' +
              '<div><dt>Client</dt><dd>' + esc(it.client || '—') + '</dd></div>' +
              '<div><dt>Role</dt><dd>' + esc(meta.role || '—') + '</dd></div>' +
              '<div><dt>Type</dt><dd>' + esc(meta.type || '—') + '</dd></div>' +
              '<div><dt>Live site</dt><dd>' +
                (it.live
                  ? '<a href="' + esc(it.live) + '" target="_blank" rel="noopener">Visit ↗</a>'
                  : '—') +
              '</dd></div>' +
            '</dl></div>';

    /* problem */
    if (it.problem) {
      html += '<section class="wrap csec" data-reveal>' +
                '<h2 class="csec__h">The problem</h2>' +
                '<p class="cprose">' + esc(it.problem) + '</p>' +
              '</section>';
    }

    /* phases */
    if (it.phases && it.phases.length) {
      html += '<section class="wrap csec">' +
                it.phases.map(function (p) {
                  return '<div class="cphase" data-reveal>' +
                           '<span class="cphase__n">' + esc(p.n) + '</span>' +
                           '<h3 class="cphase__t">' + esc(p.title) +
                             (p.text ? '<em>' + esc(p.text) + '</em>' : '') +
                           '</h3>' +
                           '<ul class="cphase__pts">' +
                             (p.points || []).map(function (pt) {
                               return '<li>' + esc(pt) + '</li>';
                             }).join('') +
                           '</ul>' +
                         '</div>';
                }).join('') +
              '</section>';
    }

    /* results — figures first, then the note under them */
    if (it.results) {
      var figs = (it.results.figures || []).map(function (f) {
        return '<div class="cfig">' +
                 '<b>' + esc(f.value) + '</b>' +
                 '<span>' + esc(f.label) + '</span>' +
               '</div>';
      }).join('');

      html += '<section class="wrap csec" data-reveal>' +
                '<h2 class="csec__h">Results</h2>' +
                (figs ? '<div class="cfigs">' + figs + '</div>' : '') +
                (it.results.text
                  ? '<div class="cresult' + (it.results.placeholder ? ' cplaceholder' : '') + '">' +
                      esc(it.results.text) +
                    '</div>'
                  : '') +
                (it.results.source
                  ? '<p class="csource">' + esc(it.results.source) + '</p>'
                  : '') +
              '</section>';
    }

    /* if I had more time */
    if (it.more && it.more.length) {
      html += '<section class="wrap csec" data-reveal>' +
                '<h2 class="csec__h">If I had more time</h2>' +
                '<ul class="clist">' +
                  it.more.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') +
                '</ul>' +
              '</section>';
    }

    /* metrics */
    if (it.metrics && it.metrics.length) {
      html += '<section class="wrap csec" data-reveal>' +
                '<h2 class="csec__h">What I would measure</h2>' +
                '<ul class="clist">' +
                  it.metrics.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('') +
                '</ul>' +
              '</section>';
    }

    /* live link */
    if (it.live) {
      html += '<div class="wrap cvisit">' +
                '<a class="pill" href="' + esc(it.live) + '" target="_blank" rel="noopener">' +
                  '<span class="pill__arrow">↗</span> Visit the live site' +
                '</a>' +
              '</div>';
    }

    /* prev / next */
    html += '<div class="wrap"><nav class="cfoot-nav" aria-label="More case studies">' +
              (prev
                ? '<a href="' + esc(caseHref(prev.slug)) + '">← Previous<b>' + esc(prev.title) + '</b></a>'
                : '<a href="' + BASE + 'cases.html">← All cases<b>Case studies</b></a>') +
              (next
                ? '<a class="is-next" href="' + esc(caseHref(next.slug)) + '">Next →<b>' + esc(next.title) + '</b></a>'
                : '<a class="is-next" href="' + BASE + 'cases.html">All cases →<b>Case studies</b></a>') +
            '</nav></div>';

    root.innerHTML = html;
  }

  renderIndex();
  renderDetail();
})();
