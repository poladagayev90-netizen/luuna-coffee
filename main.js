/* LUUNA COFFEE — interactions */
(() => {
  const html = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  const hasGsap = !!(window.gsap && window.ScrollTrigger);
  if (!hasGsap || reduce) html.classList.add('no-anim');

  /* ================= i18n ================= */
  const T = {
    az: {
      'nav.about': 'Haqqımızda', 'nav.menu': 'Menyu', 'nav.space': 'Atmosfer', 'nav.visit': 'Ünvan', 'nav.call': 'Zəng et',
      'hero.eyebrow': 'Heydər Əliyev pr. 79/2',
      'hero.l1': 'Qəhvə, yemək', 'hero.l2': 'və <em>kiçik anlar.</em>',
      'hero.desc': 'Aromatik qəhvə, ustalıqla hazırlanan içkilər, təzə kruassanlar və iştahaçan desertlər. Gününüzə dad qatan xoş bir fasilə — səhər 08:00-dan gecə 02:00-dək.',
      'hero.cta1': 'Menyuya bax', 'hero.cta2': 'Bizi tap', 'hero.scroll': 'Aşağı sürüşdür',
      'about.eyebrow': '01 — Luuna haqqında',
      'about.text': 'Luuna — xoş görüşlər və şirin anlar üçün yaradılmış bir məkandır. Burada hər fincanın öz hekayəsi, hər fasilənin öz dadı var.',
      'about.f1': 'iş saatları', 'about.f2': 'içki menyuda', 'about.f3': 'bir ünvanda',
      'sig.eyebrow': 'İmza içkilər', 'sig.title': 'Yalnız <em>Luuna</em>-da',
      'sig.d1': 'Evin imza içkisi: kremli, yumşaq, zərif.', 'sig.d2': 'Zərif dad və özünəməxsus yaşıl rəng.',
      'sig.d3': 'Desert və qəhvə — bir fincanda.', 'sig.d4': 'Soyuq, şirin, ipək kimi.',
      'menu.eyebrow': '02 — Menyu', 'menu.title': 'Hər zövqə <em>bir fincan</em>',
      'menu.note': 'Qiymətlər AZN ilə. S — kiçik, M — orta.',
      'menu.kitchen': 'Mətbəxdə: rollar, wraplar, sendviçlər, salatlar, desertlər və təzə kruassanlar.',
      'cat.coffee': 'Qəhvə', 'cat.ice': 'Soyuq qəhvə', 'cat.special': 'İmza içkilər', 'cat.tea': 'Çay',
      'cat.icetea': 'Soyuq çay', 'cat.special_tea': 'Xüsusi çay', 'cat.non': 'Qəhvəsiz', 'cat.lemon': 'Limonad',
      'col.cup': 'Stəkan', 'col.pot': 'Çaynik', 'items': 'çeşid',
      'gal.eyebrow': '03 — Atmosfer', 'gal.title': 'Gəlin, <em>bir az qalın.</em>',
      'gal.c1': 'Səhər espressosu', 'gal.c2': 'Söhbət masası', 'gal.c3': 'Təzə kruassanlar', 'gal.c4': 'Desert vitrini',
      'gal.c5': 'Ustalıqla dəmlənir', 'gal.c6': 'Gecə 02:00-dək', 'gal.end': 'Anlarınızı <em>@luuna.coffee</em> ilə paylaşın',
      'visit.eyebrow': '04 — Ünvan', 'visit.title': 'Bizi <em>tapın</em>', 'visit.addr': 'Ünvan', 'visit.hours': 'İş saatları',
      'visit.contact': 'Əlaqə', 'visit.dir': 'Marşrut', 'visit.call': 'Zəng et', 'foot.top': 'Yuxarı ↑', 'cursor.view': 'Bax',
      'status.open': 'İndi açıqdır · 02:00-dək', 'status.closed': 'Bağlıdır · 08:00-da açılır',
      'reels.eyebrow': 'Instagram-dan', 'reels.title': 'Luuna, <em>canlı</em>', 'reels.cta': 'Bizi izləyin — @luuna.coffee', 'foot.demo': 'Konsept dizayn · demo versiya', 'foot.credit': '<a href="https://speaklab.me" target="_blank" rel="noopener">SpeakLab</a> tərəfindən hazırlanıb'
    },
    en: {
      'nav.about': 'About', 'nav.menu': 'Menu', 'nav.space': 'Atmosphere', 'nav.visit': 'Visit', 'nav.call': 'Call us',
      'hero.eyebrow': 'Heydar Aliyev ave. 79/2',
      'hero.l1': 'Coffee, food', 'hero.l2': '& <em>little moments.</em>',
      'hero.desc': 'Aromatic coffee, carefully crafted drinks, fresh croissants and irresistible desserts. A warm pause for your day — from 8 in the morning until 2 at night.',
      'hero.cta1': 'Explore Our Menu', 'hero.cta2': 'Find Us', 'hero.scroll': 'Scroll',
      'about.eyebrow': '01 — About Luuna',
      'about.text': 'Luuna is a place made for good company and sweet moments. Here every cup has its own story, and every pause its own flavour.',
      'about.f1': 'opening hours', 'about.f2': 'drinks on the menu', 'about.f3': 'under one roof',
      'sig.eyebrow': 'Signature drinks', 'sig.title': 'Only at <em>Luuna</em>',
      'sig.d1': 'The house signature: creamy, soft, delicate.', 'sig.d2': 'A delicate taste and that signature green.',
      'sig.d3': 'Dessert and coffee in a single cup.', 'sig.d4': 'Cold, sweet and silky.',
      'menu.eyebrow': '02 — Menu', 'menu.title': 'A cup for <em>every mood</em>',
      'menu.note': 'Prices in AZN. S — small, M — medium.',
      'menu.kitchen': 'From the kitchen: rolls, wraps, sandwiches, salads, desserts and fresh croissants.',
      'cat.coffee': 'Coffee', 'cat.ice': 'Iced Coffee', 'cat.special': 'Signature', 'cat.tea': 'Tea',
      'cat.icetea': 'Iced Tea', 'cat.special_tea': 'Special Tea', 'cat.non': 'Non-Coffee', 'cat.lemon': 'Lemonade',
      'col.cup': 'Cup', 'col.pot': 'Pot', 'items': 'items',
      'gal.eyebrow': '03 — Atmosphere', 'gal.title': 'Come in, <em>stay a while.</em>',
      'gal.c1': 'Morning espresso', 'gal.c2': 'A table for talking', 'gal.c3': 'Fresh croissants', 'gal.c4': 'The dessert counter',
      'gal.c5': 'Brewed with care', 'gal.c6': 'Open until 2 AM', 'gal.end': 'Share your moments with <em>@luuna.coffee</em>',
      'visit.eyebrow': '04 — Visit', 'visit.title': 'Find <em>us</em>', 'visit.addr': 'Address', 'visit.hours': 'Hours',
      'visit.contact': 'Contact', 'visit.dir': 'Directions', 'visit.call': 'Call us', 'foot.top': 'Back to top ↑', 'cursor.view': 'View',
      'status.open': 'Open now · until 2 AM', 'status.closed': 'Closed · opens at 8 AM',
      'reels.eyebrow': 'From Instagram', 'reels.title': 'Luuna, <em>live</em>', 'reels.cta': 'Follow us — @luuna.coffee', 'foot.demo': 'Concept design · demo version', 'foot.credit': 'Made by <a href="https://speaklab.me" target="_blank" rel="noopener">SpeakLab</a>'
    },
    ru: {
      'nav.about': 'О нас', 'nav.menu': 'Меню', 'nav.space': 'Атмосфера', 'nav.visit': 'Адрес', 'nav.call': 'Позвонить',
      'hero.eyebrow': 'пр. Гейдара Алиева 79/2',
      'hero.l1': 'Кофе, еда', 'hero.l2': 'и <em>маленькие моменты.</em>',
      'hero.desc': 'Ароматный кофе, напитки, приготовленные с мастерством, свежие круассаны и аппетитные десерты. Приятная пауза в вашем дне — с 08:00 до 02:00.',
      'hero.cta1': 'Смотреть меню', 'hero.cta2': 'Как нас найти', 'hero.scroll': 'Листайте',
      'about.eyebrow': '01 — О Luuna',
      'about.text': 'Luuna — место для приятных встреч и сладких моментов. Здесь у каждой чашки своя история, а у каждой паузы — свой вкус.',
      'about.f1': 'часы работы', 'about.f2': 'напитков в меню', 'about.f3': 'в одном месте',
      'sig.eyebrow': 'Фирменные напитки', 'sig.title': 'Только в <em>Luuna</em>',
      'sig.d1': 'Фирменный напиток: сливочный, мягкий, нежный.', 'sig.d2': 'Нежный вкус и насыщенный зелёный цвет.',
      'sig.d3': 'Десерт и кофе в одной чашке.', 'sig.d4': 'Холодный, сладкий, шелковистый.',
      'menu.eyebrow': '02 — Меню', 'menu.title': 'Чашка на <em>любое настроение</em>',
      'menu.note': 'Цены в AZN. S — маленький, M — средний.',
      'menu.kitchen': 'С кухни: роллы, врапы, сэндвичи, салаты, десерты и свежие круассаны.',
      'cat.coffee': 'Кофе', 'cat.ice': 'Холодный кофе', 'cat.special': 'Фирменные', 'cat.tea': 'Чай',
      'cat.icetea': 'Холодный чай', 'cat.special_tea': 'Особый чай', 'cat.non': 'Без кофе', 'cat.lemon': 'Лимонады',
      'col.cup': 'Чашка', 'col.pot': 'Чайник', 'items': 'позиций',
      'gal.eyebrow': '03 — Атмосфера', 'gal.title': 'Заходите, <em>побудьте у нас.</em>',
      'gal.c1': 'Утренний эспрессо', 'gal.c2': 'Стол для разговоров', 'gal.c3': 'Свежие круассаны', 'gal.c4': 'Витрина десертов',
      'gal.c5': 'Готовим с заботой', 'gal.c6': 'До 02:00 ночи', 'gal.end': 'Делитесь моментами с <em>@luuna.coffee</em>',
      'visit.eyebrow': '04 — Адрес', 'visit.title': 'Как нас <em>найти</em>', 'visit.addr': 'Адрес', 'visit.hours': 'Часы работы',
      'visit.contact': 'Контакты', 'visit.dir': 'Маршрут', 'visit.call': 'Позвонить', 'foot.top': 'Наверх ↑', 'cursor.view': 'Смотреть',
      'status.open': 'Сейчас открыто · до 02:00', 'status.closed': 'Закрыто · откроемся в 08:00',
      'reels.eyebrow': 'Из Instagram', 'reels.title': 'Luuna, <em>вживую</em>', 'reels.cta': 'Подписывайтесь — @luuna.coffee', 'foot.demo': 'Концепт-дизайн · демо-версия', 'foot.credit': 'Сделано <a href="https://speaklab.me" target="_blank" rel="noopener">SpeakLab</a>'
    }
  };

  /* ================= MENU DATA (from @luuna.coffee "Menu" highlight) ================= */
  const MENU = [
    { id: 'coffee', cols: ['S', 'M'], groups: [{ items: [
      ['Espresso', 3.70, 4.60], ['Lungo', 4.60], ['Americano', 6.30], ['Cappuccino', 6.40, 7.20], ['Latte', 6.40, 7.20],
      ['Latte Macchiato', 7.20], ['Flat White', 6.40], ['Cortado', 4.60], ['Mocha', 7.80, 8.60], ['White Mocha', 7.80, 8.60],
      ['Spanish Latte', 8.60], ['Lavender Raff', 8.60], ['Luuna Raff', 8.60], ['Salted Caramel Latte', 8.80], ['Turkish Coffee', 5.90]
    ] }] },
    { id: 'ice', cols: null, groups: [{ items: [
      ['Ice Americano', 7.20], ['Ice Cappuccino', 8.90], ['Ice Latte', 8.90], ['Affogato', 8.00], ['Coconut Affogato', 9.10],
      ['Ice Spanish Latte', 8.60], ['Ice Luuna Raff', 8.60], ['Ice Lavender Raff', 8.40], ['Ice Salted Caramel Latte', 8.80],
      ['Ice Mocha', 8.60], ['Ice White Mocha', 8.60], ['Cold Brew', 8.60]
    ] }] },
    { id: 'special', cols: null, groups: [{ items: [
      ['Luuna Tiramisu Latte', 8.40], ['Luuna Banana Powder', 8.00], ['Luuna Nutella Latte', 8.40], ['Milky Luuna Cocoa', 8.40],
      ['Luuna Matcha', 9.80], ['Espresso Tonic', 8.40], ['Red Bull Espresso', 8.90], ['Bumblee Coffee', 8.50],
      ['Unicorn Milkshake', 9.60], ['Ocean Breeze', 9.00], ['Lime Raspberry', 8.80], ['Mango Matcha', 8.90], ['V60', 9.00], ['Italian Pikarin', 8.70]
    ] }] },
    { id: 'tea', cols: ['col.cup', 'col.pot'], groups: [
      { items: [['Black Tea', 3.00, 10.00], ['Green Tea', 3.00, 10.00], ['Jasmine Tea', 3.00, 10.00]] },
      { sub: 'cat.special_tea', items: [['Orange Raspberry Tea', 5.00, 12.00], ['Hibiscus Lime Tea', 5.00, 12.00]] },
      { sub: 'cat.icetea', cols: null, items: [['Berry Ice Tea', 8.30], ['Ice Tea Peach', 8.30], ['Ice Tea Tropical', 8.30], ['Ice Tea Mango', 8.30]] }
    ] },
    { id: 'non', cols: ['S', 'M'], groups: [{ items: [
      ['Hot Chocolate', 7.70], ['White Chocolate', 7.70], ['Salep', 5.00, 6.00], ['Matcha Latte', 8.70], ['Sirab Sparkling', 3.00], ['Sirab Still', 3.00]
    ] }] },
    { id: 'lemon', cols: null, groups: [{ items: [
      ['Classic Lemonade', 8.40], ['Mango Marakuya Lemonade', 8.90], ['Italian Soda', 7.40], ['Kiwi Apple Lemonade', 8.90], ['Berry Lemonade', 8.90]
    ] }] }
  ];
  const catKey = { coffee: 'cat.coffee', ice: 'cat.ice', special: 'cat.special', tea: 'cat.tea', non: 'cat.non', lemon: 'cat.lemon' };
  const count = c => c.groups.reduce((n, g) => n + g.items.length, 0);
  const totalDrinks = MENU.reduce((n, c) => n + count(c), 0);

  let lang = localStorage.getItem('luuna-lang') || 'az';
  if (!T[lang]) lang = 'az';
  let activeCat = 'coffee';
  const t = k => (T[lang][k] ?? T.az[k] ?? k);
  const fmt = v => (v == null ? '—' : v.toFixed(2));

  /* wrap gallery images in a clipping frame (for the zoom-out effect) */
  document.querySelectorAll('.shot > img').forEach(img => {
    const f = document.createElement('div'); f.className = 'shot__img';
    img.replaceWith(f); f.appendChild(img);
  });

  const tabsEl = document.querySelector('.tabs');
  const panelEl = document.querySelector('.menu__panel');

  function renderTabs() {
    tabsEl.innerHTML = MENU.map(c =>
      `<button class="tab${c.id === activeCat ? ' is-active' : ''}" role="tab" aria-selected="${c.id === activeCat}" data-cat="${c.id}">
        <span>${t(catKey[c.id])}</span><small>${String(count(c)).padStart(2, '0')}</small></button>`).join('');
  }
  function renderPanel(animate) {
    const c = MENU.find(m => m.id === activeCat);
    let out = `<h3>${t(catKey[c.id])}</h3>`;
    c.groups.forEach(g => {
      const cols = 'cols' in g ? g.cols : c.cols;
      const two = !!cols;
      if (g.sub) out += `<h4>${t(g.sub)}</h4>`;
      if (two) out += `<div class="m-cols"><span></span><span>${t(cols[0])}</span><span>${t(cols[1])}</span></div>`;
      out += `<ul class="m-list">` + g.items.map(([n, a, b]) => two
        ? `<li class="m-row"><span class="n">${n}</span><span class="p">${fmt(a)}</span><span class="p${b == null ? ' na' : ''}">${fmt(b)}</span></li>`
        : `<li class="m-row one"><span class="n">${n}</span><span class="p">${fmt(a)}</span></li>`).join('') + `</ul>`;
    });
    panelEl.innerHTML = out;
    if (animate && hasGsap && !reduce) {
      gsap.fromTo(panelEl.querySelector('h3'), { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .7, ease: 'expo.out' });
      gsap.fromTo(panelEl.querySelectorAll('.m-row, .m-cols, h4'), { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: .6, ease: 'power3.out', stagger: .028 });
    }
  }
  tabsEl.addEventListener('click', e => {
    const b = e.target.closest('.tab'); if (!b || b.dataset.cat === activeCat) return;
    activeCat = b.dataset.cat; renderTabs(); renderPanel(true);
    if (hasGsap) ScrollTrigger.refresh();
  });

  /* live open / closed status — café hours 08:00–02:00, Baku time */
  function updateStatus() {
    const h = +new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Baku', hour: '2-digit', hourCycle: 'h23' }).format(new Date());
    const open = h >= 8 || h < 2;
    html.classList.toggle('is-closed', !open);
    document.querySelectorAll('.js-status').forEach(el => el.textContent = t(open ? 'status.open' : 'status.closed'));
  }
  setInterval(updateStatus, 60000);

  /* Instagram reels — official embeds, loaded only when close to the viewport */
  const reelIO = new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    const box = e.target; reelIO.unobserve(box);
    const f = document.createElement('iframe');
    f.src = `https://www.instagram.com/reel/${box.dataset.reel}/embed/`;
    f.loading = 'lazy'; f.title = 'Luuna Coffee Instagram reel';
    f.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture');
    box.appendChild(f);
  }), { rootMargin: '600px 0px' });
  document.querySelectorAll('[data-reel]').forEach(r => reelIO.observe(r));

  /* optional hero video (set data-video on .hero__media) */
  const heroMedia = document.querySelector('.hero__media');
  if (heroMedia.dataset.video && !reduce) {
    const v = document.createElement('video');
    Object.assign(v, { src: heroMedia.dataset.video, muted: true, loop: true, autoplay: true, playsInline: true });
    v.poster = heroMedia.querySelector('img').src;
    heroMedia.appendChild(v);
  }

  /* word splitting for the scroll-fill statement */
  function splitWords(el) {
    el.innerHTML = el.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');
  }

  function applyLang(l) {
    lang = l; localStorage.setItem('luuna-lang', l);
    html.lang = l;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const v = t(el.dataset.i18n);
      if (el.hasAttribute('data-html')) el.innerHTML = v; else el.textContent = v;
    });
    document.querySelectorAll('.lang button').forEach(b => b.classList.toggle('is-active', b.dataset.lang === l));
    renderTabs(); renderPanel(false); updateStatus();
    const st = document.querySelector('[data-words]');
    if (st) { splitWords(st); wordFill && wordFill(); }
    if (hasGsap) ScrollTrigger.refresh();
  }
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));

  document.querySelector('[data-count]').textContent = totalDrinks - (totalDrinks % 5);
  document.querySelector('.year').textContent = new Date().getFullYear();

  /* ================= mobile drawer ================= */
  const burger = document.querySelector('.burger');
  const setMenu = open => {
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
    document.querySelector('.drawer').setAttribute('aria-hidden', !open);
    if (lenis) open ? lenis.stop() : lenis.start();
  };
  burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));

  /* ================= smooth scroll ================= */
  let lenis = null;
  if (hasGsap && !reduce && window.Lenis) {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(time => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href'); const target = id === '#top' ? 0 : document.querySelector(id);
    if (target == null) return;
    e.preventDefault(); setMenu(false);
    if (lenis) lenis.scrollTo(target, { offset: id === '#top' ? 0 : -40, duration: 1.6 });
    else if (target === 0) window.scrollTo({ top: 0, behavior: 'smooth' });
    else target.scrollIntoView({ behavior: 'smooth' });
  }));

  /* ================= nav state + moon phase ================= */
  const nav = document.querySelector('.nav');
  const shade = document.querySelector('.moon__shade');
  const mbar = document.querySelector('.mbar');
  let lastY = 0;
  function onScroll() {
    const y = window.scrollY;
    const heroH = document.querySelector('.hero').offsetHeight;
    nav.classList.toggle('is-solid', y > heroH - 90);
    mbar.classList.toggle('is-on', y > heroH * .7);
    nav.classList.toggle('is-hidden', y > lastY && y > heroH * .6 && !document.body.classList.contains('menu-open'));
    lastY = y;
    const p = Math.min(1, y / Math.max(1, document.documentElement.scrollHeight - innerHeight));
    shade.setAttribute('cx', (12 + p * 19).toFixed(2)); // new moon → full moon as you scroll
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ================= cursor ================= */
  if (fine && hasGsap) {
    const cur = document.querySelector('.cursor'); const label = cur.querySelector('.cursor__label');
    const xTo = gsap.quickTo(cur, 'x', { duration: .45, ease: 'power3' });
    const yTo = gsap.quickTo(cur, 'y', { duration: .45, ease: 'power3' });
    addEventListener('pointermove', e => { xTo(e.clientX); yTo(e.clientY); cur.style.opacity = 1; });
    document.addEventListener('pointerleave', () => cur.style.opacity = 0);
    document.addEventListener('pointerover', e => {
      const big = e.target.closest('[data-cursor]'); const link = e.target.closest('a, button');
      cur.classList.toggle('is-big', !!big && !link);
      cur.classList.toggle('is-link', !!link);
      label.textContent = big ? (big.dataset.cursor || t('cursor.view')) : '';
    });
    /* magnetic buttons */
    document.querySelectorAll('[data-magnetic]').forEach(btn => {
      const bx = gsap.quickTo(btn, 'x', { duration: .6, ease: 'elastic.out(1, .4)' });
      const by = gsap.quickTo(btn, 'y', { duration: .6, ease: 'elastic.out(1, .4)' });
      btn.addEventListener('pointermove', e => {
        const r = btn.getBoundingClientRect();
        bx((e.clientX - r.left - r.width / 2) * .3); by((e.clientY - r.top - r.height / 2) * .4);
      });
      btn.addEventListener('pointerleave', () => { bx(0); by(0); });
    });
  }

  /* ================= GSAP choreography ================= */
  let wordFill = null;
  applyLang(lang);

  if (!hasGsap || reduce) { document.querySelector('.loader')?.remove(); return; }
  gsap.registerPlugin(ScrollTrigger);

  /* --- loader → hero entrance --- */
  document.body.classList.add('is-loading');
  if (lenis) lenis.stop();
  const loader = document.querySelector('.loader');
  const counter = { v: 0 }; const countEl = loader.querySelector('.loader__count span');
  const heroLines = document.querySelectorAll('.hero__title .line > span');
  gsap.set(heroLines, { yPercent: 115 });
  gsap.set('[data-hero="fade"]', { opacity: 0, y: 24 });
  gsap.set('.nav', { opacity: 0, y: -20 });
  gsap.set('.hero__media img', { scale: 1.25 });
  gsap.set('.hero__side', { opacity: 0 });

  const intro = gsap.timeline({ defaults: { ease: 'expo.out' } });
  intro
    .from('.loader__word span', { yPercent: 110, duration: 1.1, stagger: .07 })
    .to('.loader__moon .shade', { attr: { cx: 100 }, duration: 1.4, ease: 'power2.inOut' }, 0)
    .to(counter, { v: 100, duration: 1.4, ease: 'power2.inOut', onUpdate: () => countEl.textContent = Math.round(counter.v) }, 0)
    .to('.loader__inner', { opacity: 0, y: -30, duration: .6, ease: 'power2.in' }, '+=.15')
    .to(loader, { clipPath: 'inset(0 0 100% 0)', duration: 1.1, ease: 'expo.inOut' }, '-=.1')
    .to('.hero__media img', { scale: 1, duration: 2.4, ease: 'expo.out' }, '-=.75')
    .to(heroLines, { yPercent: 0, duration: 1.4, stagger: .12 }, '<.15')
    .to('.nav', { opacity: 1, y: 0, duration: 1.2 }, '<.2')
    .to('[data-hero="fade"]', { opacity: 1, y: 0, duration: 1.2, stagger: .1 }, '<.15')
    .to('.hero__side', { opacity: .7, duration: 1.2 }, '<')
    .add(() => { loader.remove(); document.body.classList.remove('is-loading'); if (lenis) lenis.start(); ScrollTrigger.refresh(); });
  loader.style.clipPath = 'inset(0 0 0% 0)';

  /* --- hero parallax on scroll --- */
  gsap.to('.hero__media', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__content', { y: -80, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: '30% top', end: 'bottom top', scrub: true } });

  /* --- generic reveals --- */
  gsap.utils.toArray('[data-reveal]').forEach(el => {
    gsap.from(el, { y: 44, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } });
  });

  /* --- statement: words fill in as you scroll --- */
  let fillTween;
  wordFill = () => {
    fillTween && fillTween.scrollTrigger && fillTween.scrollTrigger.kill(); fillTween && fillTween.kill();
    fillTween = gsap.fromTo('.about__statement .w', { opacity: .14 }, {
      opacity: 1, stagger: .1, ease: 'none',
      scrollTrigger: { trigger: '.about__statement', start: 'top 80%', end: 'bottom 45%', scrub: .6 }
    });
  };
  wordFill();

  /* --- image parallax --- */
  gsap.utils.toArray('[data-speed]').forEach(img => {
    const s = parseFloat(img.dataset.speed);
    gsap.fromTo(img, { yPercent: -s }, { yPercent: s, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  gsap.utils.toArray('.about__img').forEach(f => {
    gsap.from(f, { clipPath: 'inset(100% 0 0 0)', duration: 1.6, ease: 'expo.inOut', scrollTrigger: { trigger: f, start: 'top 85%' } });
  });

  /* --- counter --- */
  const cEl = document.querySelector('[data-count]');
  const target = +cEl.textContent;
  ScrollTrigger.create({ trigger: cEl, start: 'top 90%', once: true, onEnter: () => {
    const o = { v: 0 }; gsap.to(o, { v: target, duration: 1.8, ease: 'power3.out', onUpdate: () => cEl.textContent = Math.round(o.v) });
  } });

  /* --- signature cards --- */
  gsap.from('.card', { y: 90, opacity: 0, duration: 1.4, ease: 'expo.out', stagger: .12, scrollTrigger: { trigger: '.sig__grid', start: 'top 82%' } });
  gsap.from('.card__img', { clipPath: 'inset(100% 0 0 0 round 999px 999px 6px 6px)', duration: 1.6, ease: 'expo.inOut', stagger: .12, scrollTrigger: { trigger: '.sig__grid', start: 'top 82%' } });

  /* --- menu board --- */
  gsap.from('.menu__board', { y: 80, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: '.menu__board', start: 'top 85%' } });
  ScrollTrigger.create({ trigger: '.menu__board', start: 'top 75%', once: true, onEnter: () => renderPanel(true) });

  /* --- horizontal gallery (desktop) --- */
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    const track = document.querySelector('.space__track');
    const dist = () => track.scrollWidth - innerWidth;
    const tween = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: '.space__pin', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 }
    });
    gsap.utils.toArray('.shot img').forEach(img => {
      gsap.fromTo(img, { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: img, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
    });
  });

  /* --- visit map arch --- */
  gsap.from('.visit__map', { clipPath: 'inset(100% 0 0 0 round 999px 999px 6px 6px)', duration: 1.8, ease: 'expo.inOut', scrollTrigger: { trigger: '.visit__map', start: 'top 80%' } });

  /* --- footer wordmark --- */
  gsap.from('.footer__word span', { yPercent: 100, duration: 1.4, ease: 'expo.out', stagger: .07, scrollTrigger: { trigger: '.footer__word', start: 'top 92%' } });

  /* --- marquee reacts to scroll velocity --- */
  const mq = document.querySelector('.marquee__track');
  ScrollTrigger.create({ onUpdate: self => {
    const v = gsap.utils.clamp(-1, 1, self.getVelocity() / 2500);
    gsap.to(mq, { skewX: -v * 8, duration: .4, overwrite: true });
  } });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
