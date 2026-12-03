/* ═══════════════════════════════════════════════════════════════
   content.js — fetches the JSON the CMS edits, then starts the page.

   Content used to live in js/data.js and js/cases-data.js as script
   files. It now lives in content/site.json and content/cases.json so
   Decap CMS can read and write it. This loader puts it back on
   window.SITE / window.CASES before the renderers run, so main.js and
   cases.js did not have to change.

   Each page calls:
     bootPage(['site'], ['js/main.js'])
     bootPage(['site','cases'], ['js/cases.js','js/main.js'])

   Scripts run in the order given, after the data has landed.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var BASE = window.PATH_BASE || '';

  /* which global each file is published as */
  var GLOBALS = { site: 'SITE', cases: 'CASES' };

  function getJSON(name) {
    return fetch(BASE + 'content/' + name + '.json')
      .then(function (res) {
        if (!res.ok) throw new Error(name + '.json returned ' + res.status);
        return res.json();
      });
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = BASE + src;
      s.onload = resolve;
      s.onerror = function () { reject(new Error('could not load ' + src)); };
      document.body.appendChild(s);
    });
  }

  /* a blank page helps nobody — say what went wrong and why */
  function fail(err) {
    var local = location.protocol === 'file:';
    var loader = document.getElementById('loader');
    if (loader) loader.classList.add('is-done');
    document.body.classList.remove('is-locked');

    var box = document.createElement('div');
    box.setAttribute('role', 'alert');
    box.style.cssText = 'position:fixed;inset:auto 1rem 1rem 1rem;z-index:9999;' +
      'max-width:46rem;margin-inline:auto;padding:1.25rem 1.5rem;border-radius:10px;' +
      'border:1px solid rgba(227,168,92,.5);background:#190F0A;color:#F7E8CA;' +
      'font:400 .9rem/1.6 Inter,system-ui,sans-serif';
    box.innerHTML = local
      ? '<b>This page needs to be served over http.</b><br>Content now loads from ' +
        'content/*.json, and browsers block fetch() on file:// URLs. Run ' +
        '<code style="color:#E3A85C">python -m http.server 5173</code> in the project ' +
        'folder and open <code style="color:#E3A85C">http://localhost:5173</code>.'
      : '<b>Content failed to load.</b><br>' + String(err.message || err);
    document.body.appendChild(box);
    if (window.console) console.error('[content]', err);
  }

  window.bootPage = function (dataNames, scripts) {
    return Promise.all(dataNames.map(getJSON))
      .then(function (results) {
        dataNames.forEach(function (name, i) {
          window[GLOBALS[name] || name.toUpperCase()] = results[i];
        });
        /* renderers run in order: cases.js builds the DOM, main.js binds it */
        return scripts.reduce(function (chain, src) {
          return chain.then(function () { return loadScript(src); });
        }, Promise.resolve());
      })
      .catch(fail);
  };
})();
