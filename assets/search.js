// Search palette: Cmd/Ctrl+K or "/" opens it, it searches every page by section.
// shortcut: fetches all pages on first open and scans plain text in the browser, fine for a dozen pages;
// move to a built index (Pagefind) when the site outgrows that.
(function () {
  var pal = document.getElementById('pal'), q = document.getElementById('palq'), list = document.getElementById('pall');
  var index, hits = [], sel = 0;

  // one entry per page intro and per h2 / h3 section: { page, head, url, text }
  function load() {
    if (index) return index;
    var links = [].slice.call(document.querySelectorAll('.pages > li > a'));
    return index = Promise.all(links.map(function (a) {
      return fetch(a.href).then(function (r) { return r.text(); }).then(function (html) {
        var doc = new DOMParser().parseFromString(html, 'text/html'), page = a.textContent.trim();
        var cur = { page: page, head: page, url: a.href, text: '' }, out = [cur];
        [].forEach.call(doc.querySelector('.content').children, function (el) {
          if (/^H[23]$/.test(el.nodeName)) out.push(cur = { page: page, head: el.textContent.trim(), url: a.href + '#' + el.id, text: '' });
          else if (el.nodeName !== 'H1') cur.text += ' ' + el.textContent;
        });
        out.forEach(function (it) { it.text = it.text.replace(/\s+/g, ' ').trim(); it.lc = it.text.toLowerCase(); });
        return out;
      }).catch(function () { return []; }); // a page that fails to load is left out, the rest still search
    })).then(function (parts) { return [].concat.apply([], parts); });
  }

  function words() { return q.value.toLowerCase().split(/\s+/).filter(Boolean); }

  // every word must occur; a hit in the heading outranks the page title, which outranks the text
  function search(items, ws) {
    if (!ws.length) return items.filter(function (it) { return it.head === it.page; }); // nothing typed: the pages
    var res = [];
    items.forEach(function (it, n) {
      var head = it.head.toLowerCase(), page = it.page.toLowerCase(), score = 0;
      for (var i = 0; i < ws.length; i++) {
        var w = ws[i];
        if (head.indexOf(w) === 0) score += 8; // a rule id such as "C9"
        else if (head.indexOf(w) >= 0) score += 5;
        else if (page.indexOf(w) >= 0) score += 2;
        else if (it.lc.indexOf(w) >= 0) score += 1;
        else return;
      }
      res.push({ it: it, score: score, n: n });
    });
    res.sort(function (a, b) { return b.score - a.score || a.n - b.n; });
    return res.slice(0, 40).map(function (r) { return r.it; });
  }

  // appends `text` to `el` with the typed words wrapped in <mark>
  function mark(el, text, ws) {
    if (!ws.length) { el.textContent = text; return; }
    var re = new RegExp('(' + ws.map(function (w) { return w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')', 'gi');
    text.split(re).forEach(function (part, i) {
      if (i % 2) { var m = document.createElement('mark'); m.textContent = part; el.appendChild(m); }
      else if (part) el.appendChild(document.createTextNode(part));
    });
  }

  function snippet(it, ws) {
    var at = -1;
    ws.forEach(function (w) { var p = it.lc.indexOf(w); if (p >= 0 && (at < 0 || p < at)) at = p; });
    if (at < 0) return it.text.slice(0, 110);
    var from = Math.max(0, at - 40);
    return (from ? '…' : '') + it.text.slice(from, at + 90);
  }

  function pick(i) {
    sel = i;
    [].forEach.call(list.children, function (li, n) {
      li.setAttribute('aria-selected', n === i);
      if (n === i) { li.scrollIntoView({ block: 'nearest' }); q.setAttribute('aria-activedescendant', li.id); }
    });
  }

  function render(ws) {
    list.textContent = '';
    q.removeAttribute('aria-activedescendant');
    if (!hits.length) { var none = document.createElement('li'); none.className = 'none'; none.textContent = 'Nothing found'; list.appendChild(none); return; }
    hits.forEach(function (it, i) {
      var li = document.createElement('li'), a = document.createElement('a'), h = document.createElement('b'), s = document.createElement('span');
      li.id = 'pal-' + i; li.setAttribute('role', 'option');
      a.href = it.url; a.tabIndex = -1;
      mark(h, it.head, ws);
      if (it.head !== it.page) { var p = document.createElement('i'); p.textContent = it.page; a.appendChild(p); }
      a.appendChild(h);
      mark(s, snippet(it, ws), ws); a.appendChild(s);
      li.appendChild(a); list.appendChild(li);
      li.onmousemove = function () { if (sel !== i) pick(i); };
    });
    pick(0);
  }

  function update() {
    if (!index) list.innerHTML = '<li class="none">Loading pages…</li>';
    load().then(function (items) { var ws = words(); hits = search(items, ws); render(ws); });
  }

  function open() { q.value = ''; pal.showModal(); q.focus(); update(); }

  q.addEventListener('input', update);
  q.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (hits.length) pick((sel + (e.key === 'ArrowDown' ? 1 : hits.length - 1)) % hits.length);
    } else if (e.key === 'Enter' && hits[sel]) { e.preventDefault(); pal.close(); location.href = hits[sel].url; }
  });
  pal.addEventListener('click', function (e) { if (e.target === pal || e.target.closest('a')) pal.close(); }); // backdrop or a result
  document.getElementById('find').onclick = open;
  addEventListener('keydown', function (e) {
    // e.code, not e.key: Cmd+K must work on a non-Latin keyboard layout too
    if ((e.metaKey || e.ctrlKey) && e.code === 'KeyK') { e.preventDefault(); if (pal.open) pal.close(); else open(); }
    else if (e.key === '/' && !pal.open && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.nodeName)) { e.preventDefault(); open(); }
  });
  if (!/Mac|iPhone|iPad/.test(navigator.platform)) document.querySelector('#find kbd').textContent = 'Ctrl K';
})();
