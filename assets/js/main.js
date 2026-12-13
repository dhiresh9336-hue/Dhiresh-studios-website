/* ==========================================================================
   main.js  -  shared behaviour for every page of the Dhiresh Studios website

   What this file does:
   1. Builds the shared header and footer (so you edit them in ONE place).
   2. Shows your games from assets/js/games-data.js on the right pages.
   3. Fills in email addresses from assets/js/site-config.js.
   4. Runs the mobile menu and the animated hero background.

   You normally do NOT need to edit this file.
   ========================================================================== */
(function () {
  'use strict';

  var SITE = window.DHIRESH_SITE || { studioName: 'Dhiresh Studios', emails: {} };
  var GAMES = Array.isArray(window.DHIRESH_GAMES) ? window.DHIRESH_GAMES : [];
  var body = document.body;
  var ROOT = body.getAttribute('data-root') || '';   // path back to the main folder, e.g. "../../"
  var PAGE = body.getAttribute('data-page') || '';   // which menu item is active
  var YEAR = new Date().getFullYear();

  var NAV = [
    { label: 'Home',      href: ROOT || './',        page: 'home' },
    { label: 'Our Games', href: ROOT + 'games/',     page: 'games' },
    { label: 'About',     href: ROOT + 'about/',     page: 'about' },
    { label: 'Support',   href: ROOT + 'support/',   page: 'support' },
    { label: 'Contact',   href: ROOT + 'contact/',   page: 'contact' }
  ];

  var LOGO =
    '<svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">' +
    '<defs><linearGradient id="brandGrad" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#4f8bff"/><stop offset="1" stop-color="#22d3ee"/></linearGradient></defs>' +
    '<circle cx="16" cy="16" r="11" fill="none" stroke="url(#brandGrad)" stroke-width="3" ' +
    'stroke-dasharray="52 17" stroke-linecap="round" transform="rotate(-50 16 16)"/>' +
    '<circle cx="16" cy="16" r="4.5" fill="url(#brandGrad)"/></svg>';

  /* ---------- small helpers ---------- */
  function esc(text) {
    return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function el(tag, attrs, kids) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (key) {
        var value = attrs[key];
        if (value === null || value === undefined || value === false) return;
        if (key === 'class') node.className = value;
        else if (key === 'text') node.textContent = value;
        else node.setAttribute(key, value === true ? '' : value);
      });
    }
    (kids || []).forEach(function (kid) {
      if (!kid) return;
      node.appendChild(typeof kid === 'string' ? document.createTextNode(kid) : kid);
    });
    return node;
  }

  // Only real https:// links count as a verified download URL.
  function isSafeUrl(url) {
    return typeof url === 'string' && /^https:\/\/[^\s"'<>]+$/i.test(url.trim());
  }

  function findGame(slug) {
    for (var i = 0; i < GAMES.length; i++) {
      if (GAMES[i].slug === slug) return GAMES[i];
    }
    return null;
  }

  function gameUrl(game)    { return ROOT + 'games/' + game.slug + '/'; }
  function privacyUrl(game) { return ROOT + 'privacy/' + game.slug + '/'; }

  /* ---------- header and footer ---------- */
  function buildHeader() {
    var host = document.getElementById('site-header');
    if (!host) return;
    var items = NAV.map(function (item) {
      var current = item.page === PAGE ? ' aria-current="page"' : '';
      return '<li><a href="' + item.href + '"' + current + '>' + item.label + '</a></li>';
    }).join('');
    host.className = 'site-header';
    host.innerHTML =
      '<div class="container header-inner">' +
      '<a class="brand" href="' + (ROOT || './') + '" aria-label="Dhiresh Studios - home">' + LOGO + '<span>DHIRESH STUDIOS</span></a>' +
      '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">Menu</button>' +
      '<nav class="site-nav" id="primary-nav" aria-label="Main"><ul class="nav-list">' + items + '</ul></nav>' +
      '</div>';

    var toggle = host.querySelector('.nav-toggle');
    var nav = host.querySelector('.site-nav');
    function setOpen(open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? 'Close' : 'Menu';
    }
    toggle.addEventListener('click', function () { setOpen(!nav.classList.contains('is-open')); });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest && event.target.closest('a')) setOpen(false);
    });
    if (window.matchMedia) {
      var wide = window.matchMedia('(min-width: 821px)');
      var onChange = function () { if (wide.matches) setOpen(false); };
      if (wide.addEventListener) wide.addEventListener('change', onChange);
      else if (wide.addListener) wide.addListener(onChange);
    }
  }

  function buildFooter() {
    var host = document.getElementById('site-footer');
    if (!host) return;
    var siteLinks = [
      ['Home', ROOT || './'], ['Games', ROOT + 'games/'], ['About', ROOT + 'about/'],
      ['Privacy', ROOT + 'privacy/'], ['Support', ROOT + 'support/'], ['Contact', ROOT + 'contact/']
    ].map(function (pair) {
      return '<li><a href="' + pair[1] + '">' + pair[0] + '</a></li>';
    }).join('');
    var policyLinks = GAMES.map(function (game) {
      return '<li><a href="' + privacyUrl(game) + '">' + esc(game.name) + ' privacy policy</a></li>';
    }).join('');
    host.className = 'site-footer';
    host.innerHTML =
      '<div class="container footer-grid">' +
      '<div><a class="brand" href="' + (ROOT || './') + '">DHIRESH STUDIOS</a>' +
      '<p>Independent game development studio creating original gaming experiences.</p></div>' +
      '<nav aria-label="Footer"><h2>Website</h2><ul>' + siteLinks + '</ul></nav>' +
      '<div><h2>Game policies</h2><ul>' + (policyLinks || '<li>No games listed yet.</li>') + '</ul></div>' +
      '</div>' +
      '<div class="container footer-bottom">Copyright &copy; ' + YEAR + ' ' + esc(SITE.studioName || 'Dhiresh Studios') + '.</div>';
  }

  /* ---------- email addresses from site-config.js ---------- */
  function fillEmails() {
    var nodes = document.querySelectorAll('[data-email]');
    Array.prototype.forEach.call(nodes, function (node) {
      var type = node.getAttribute('data-email');
      var emails = SITE.emails || {};
      var address = (emails[type] || emails.general || '').trim();
      var valid = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(address);
      if (valid) {
        node.classList.remove('is-placeholder');
        node.removeAttribute('title');
        if (node.tagName === 'A') {
          var subject = node.getAttribute('data-subject');
          node.setAttribute('href', 'mailto:' + address + (subject ? '?subject=' + encodeURIComponent(subject) : ''));
        }
        node.textContent = address;
      } else {
        node.classList.add('is-placeholder');
        node.removeAttribute('href');
        node.setAttribute('title', 'Email address not set yet. Add it in assets/js/site-config.js');
      }
    });
  }

  /* ---------- games ---------- */
  function iconImage(game, large) {
    var size = large ? 112 : 72;
    return el('img', {
      class: 'game-icon' + (large ? ' lg' : ''),
      src: ROOT + game.icon,
      alt: game.name + ' icon',
      width: size, height: size, loading: 'lazy', decoding: 'async'
    });
  }

  function downloadButton(game) {
    if (!isSafeUrl(game.downloadUrl)) return null;   // no verified link = no button
    return el('a', {
      class: 'btn btn-primary',
      href: game.downloadUrl.trim(),
      target: '_blank',
      rel: 'noopener noreferrer'
    }, [(game.downloadLabel || 'Download'), el('span', { class: 'sr-only', text: ' (opens in a new tab)' })]);
  }

  function renderGameCards(container) {
    container.textContent = '';
    if (!GAMES.length) {
      container.appendChild(el('li', { text: 'No games have been added yet.' }));
      return;
    }
    GAMES.forEach(function (game) {
      var head = el('div', { class: 'game-card-head' }, [
        iconImage(game, false),
        el('div', null, [
          el('h3', { text: game.name }),
          el('span', { class: 'chip', text: game.category })
        ])
      ]);
      var buttons = el('div', { class: 'btn-row' }, [
        el('a', { class: 'btn btn-ghost', href: gameUrl(game) }, ['View Details', el('span', { class: 'sr-only', text: ' for ' + game.name })]),
        downloadButton(game)
      ]);
      container.appendChild(el('li', null, [
        el('article', { class: 'card' }, [head, el('p', { text: game.description }), buttons])
      ]));
    });
  }

  function renderFeatured(container) {
    var featured = GAMES.filter(function (g) { return g.featured; }).concat(GAMES)[0];
    if (!featured) return;
    var art = el('div', { class: 'featured-art' }, [
      el('img', {
        src: ROOT + featured.featureGraphic,
        alt: featured.name + ' feature graphic',
        width: 1024, height: 500, loading: 'lazy', decoding: 'async'
      })
    ]);
    var body = el('div', { class: 'featured-body' }, [
      el('div', { class: 'game-card-head' }, [
        iconImage(featured, false),
        el('div', null, [el('h3', { text: featured.name }), el('span', { class: 'chip', text: featured.category })])
      ]),
      el('p', { text: featured.description }),
      el('div', { class: 'btn-row' }, [
        el('a', { class: 'btn btn-primary', href: gameUrl(featured) }, ['View Details', el('span', { class: 'sr-only', text: ' for ' + featured.name })]),
        downloadButton(featured) && Object.assign(downloadButton(featured), { className: 'btn btn-ghost' })
      ])
    ]);
    container.textContent = '';
    container.appendChild(el('article', { class: 'card featured' }, [art, body]));
  }

  function renderSupportGames(container) {
    container.textContent = '';
    GAMES.forEach(function (game) {
      container.appendChild(el('li', null, [
        el('article', { class: 'card' }, [
          el('h3', { text: game.name }),
          el('p', { text: 'Game-specific help, bug reporting details and links for ' + game.name + '.' }),
          el('div', { class: 'btn-row' }, [
            el('a', { class: 'btn btn-ghost', href: gameUrl(game) + '#support' }, ['Game support', el('span', { class: 'sr-only', text: ' for ' + game.name })])
          ])
        ])
      ]));
    });
  }

  function renderPrivacyGames(container) {
    container.textContent = '';
    GAMES.forEach(function (game) {
      container.appendChild(el('li', null, [
        el('article', { class: 'card' }, [
          el('h3', { text: game.name }),
          el('p', { class: 'muted' }, ['Package: ', el('code', { text: game.packageName })]),
          el('div', { class: 'btn-row' }, [
            el('a', { class: 'btn btn-ghost', href: privacyUrl(game) }, ['Read privacy policy', el('span', { class: 'sr-only', text: ' for ' + game.name })])
          ])
        ])
      ]));
    });
  }

  function renderDownloadBoxes() {
    var boxes = document.querySelectorAll('[data-download-for]');
    Array.prototype.forEach.call(boxes, function (box) {
      var game = findGame(box.getAttribute('data-download-for'));
      if (!game) return;
      box.textContent = '';
      var button = downloadButton(game);
      if (button) {
        box.appendChild(el('p', { text: 'Download ' + game.name + ' from the link below.' }));
        box.appendChild(el('div', { class: 'btn-row' }, [button]));
      } else {
        box.appendChild(el('p', { text: 'A download link is not available yet.' }));
      }
    });
  }

  function renderGames() {
    var list = document.querySelector('[data-games-list]');
    if (list) renderGameCards(list);
    var featured = document.querySelector('[data-featured-game]');
    if (featured) renderFeatured(featured);
    var support = document.querySelector('[data-support-games]');
    if (support) renderSupportGames(support);
    var privacy = document.querySelector('[data-privacy-games]');
    if (privacy) renderPrivacyGames(privacy);
    renderDownloadBoxes();
  }

  /* ---------- small page tweaks ---------- */
  function setYears() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-year]'), function (node) {
      node.textContent = String(YEAR);
    });
  }

  function skipLink() {
    var link = document.querySelector('.skip-link');
    var main = document.getElementById('main');
    if (!link || !main) return;
    link.addEventListener('click', function (event) {
      event.preventDefault();
      main.setAttribute('tabindex', '-1');
      main.focus();
    });
  }

  // When you double-click index.html on your own computer (no web server),
  // links like "about/" do not open the folder's index.html by themselves.
  // This makes local previews work. It does nothing on the real website.
  function fixLocalLinks() {
    if (location.protocol !== 'file:') return;
    Array.prototype.forEach.call(document.querySelectorAll('a[href]'), function (a) {
      var href = a.getAttribute('href');
      if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.charAt(0) === '#') return;
      var parts = href.match(/^([^?#]*)(.*)$/);
      var path = parts[1];
      if (path !== '' && path.slice(-1) === '/') a.setAttribute('href', path + 'index.html' + parts[2]);
    });
  }

  /* ---------- hero background: glowing balls that dodge your pointer ---------- */
  function initHero() {
    var canvas = document.getElementById('hero-canvas');
    if (!canvas || !canvas.getContext) return;
    var hero = canvas.parentNode;
    var ctx = canvas.getContext('2d');
    var reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    var balls = [];
    var width = 0, height = 0, dpr = 1, frame = 0, visible = true;
    var pointer = { x: -9999, y: -9999 };

    function reduced() { return !!(reduceQuery && reduceQuery.matches); }

    function seed() {
      var count = Math.round(Math.min(24, Math.max(9, width / 62)));
      balls = [];
      for (var i = 0; i < count; i++) {
        var depth = 0.35 + Math.random() * 0.65;
        var vx = (Math.random() - 0.5) * 0.5 * depth;
        var vy = (Math.random() - 0.5) * 0.5 * depth;
        balls.push({
          x: Math.random() * width, y: Math.random() * height,
          r: 5 + depth * 26 * Math.random() + 4,
          bvx: vx, bvy: vy, vx: vx, vy: vy,
          depth: depth, cyan: Math.random() < 0.45
        });
      }
    }

    function resize() {
      var rect = hero.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      draw();
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      for (var i = 0; i < balls.length; i++) {
        var b = balls[i];
        var core = b.cyan ? '34, 211, 238' : '79, 139, 255';
        var glow = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * 3.2);
        glow.addColorStop(0, 'rgba(' + core + ',' + (0.28 * b.depth) + ')');
        glow.addColorStop(1, 'rgba(' + core + ',0)');
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r * 3.2, 0, Math.PI * 2); ctx.fill();

        var body = ctx.createRadialGradient(b.x - b.r * 0.35, b.y - b.r * 0.35, b.r * 0.1, b.x, b.y, b.r);
        body.addColorStop(0, 'rgba(255,255,255,' + (0.9 * b.depth) + ')');
        body.addColorStop(0.35, 'rgba(' + core + ',' + (0.85 * b.depth) + ')');
        body.addColorStop(1, 'rgba(' + core + ',' + (0.12 * b.depth) + ')');
        ctx.fillStyle = body;
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
      }
    }

    function step() {
      for (var i = 0; i < balls.length; i++) {
        var b = balls[i];
        var dx = b.x - pointer.x, dy = b.y - pointer.y;
        var dist = Math.sqrt(dx * dx + dy * dy) || 1;
        var reach = 150 + b.r;
        if (dist < reach) {                       // dodge the pointer
          var push = (1 - dist / reach) * 0.9;
          b.vx += (dx / dist) * push;
          b.vy += (dy / dist) * push;
        }
        b.vx += (b.bvx - b.vx) * 0.02;            // ease back to normal drift
        b.vy += (b.bvy - b.vy) * 0.02;
        b.x += b.vx; b.y += b.vy;
        var pad = b.r * 3.2;
        if (b.x < -pad) b.x = width + pad; else if (b.x > width + pad) b.x = -pad;
        if (b.y < -pad) b.y = height + pad; else if (b.y > height + pad) b.y = -pad;
      }
    }

    function loop() {
      frame = 0;
      if (reduced() || !visible || document.hidden) return;
      step(); draw();
      frame = window.requestAnimationFrame(loop);
    }
    function start() { if (!frame && !reduced() && visible && !document.hidden) frame = window.requestAnimationFrame(loop); }

    hero.addEventListener('pointermove', function (event) {
      var rect = hero.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    });
    hero.addEventListener('pointerleave', function () { pointer.x = pointer.y = -9999; });
    document.addEventListener('visibilitychange', start);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        start();
      }).observe(hero);
    }
    var resizeTimer;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 150);
    });
    if (reduceQuery) {
      var onMotionChange = function () { if (reduced()) draw(); else start(); };
      if (reduceQuery.addEventListener) reduceQuery.addEventListener('change', onMotionChange);
      else if (reduceQuery.addListener) reduceQuery.addListener(onMotionChange);
    }
    resize();
    start();
  }

  /* ---------- start ---------- */
  function init() {
    buildHeader();
    buildFooter();
    renderGames();
    fillEmails();
    setYears();
    skipLink();
    fixLocalLinks();
    initHero();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
