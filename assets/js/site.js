function buildGameLogo(logoDark, logoLight, alt) {
  const dark = assetUrl(logoDark);
  const light = logoLight ? assetUrl(logoLight) : '';
  const current = getCurrentTheme() === 'light' && light ? light : dark;
  return `<img class="page-logo" src="${current}" data-logo-dark="${dark}" data-logo-light="${light}" alt="${alt}">`;
}

const COD_SITE = {
  pages: {
    atlas: {
      key: 'atlas',
      name: 'FAQ',
      hero: '/assets/images/key-art/COD-Franchise.webp',
      file: 'md/Atlas.md',
    },
    mw: {
      key: 'mw',
      title: buildGameLogo('assets/images/logos/IW8-logo.svg', 'assets/images/logos/light/IW8-logo.svg', 'Modern Warfare'),
      name: 'Modern Warfare',
      kicker: 'Odin',
      hero: '/assets/images/key-art/ModernWarfare.avif',
      file: 'md/MW.md',
      quote: '“We get dirty and the world stays clean. That`s the mission.”',
      badge: 'IW8'
    },
    mwii: {
      key: 'mwii',
      title: buildGameLogo('assets/images/logos/Cortez-logo.svg', 'assets/images/logos/light/Cortez-logo.svg', 'Modern Warfare II'),
      name: 'Modern Warfare II',
      kicker: 'Cortez',
      hero: '/assets/images/key-art/ModernWarfare-II.avif',
      file: 'md/MWII.md',
      quote: '“Be careful who you trust, Sergeant. People you know can hurt you the most.”',
      badge: 'IW9'
    },
    mwiii: {
      key: 'mwiii',
      title: buildGameLogo('assets/images/logos/Jupiter-logo.svg', 'assets/images/logos/light/Jupiter-logo.svg', 'Modern Warfare III'),
      name: 'Modern Warfare III',
      kicker: 'Jupiter',
      hero: '/assets/images/key-art/ModernWarfare-III.avif',
      file: 'md/MWIII.md',
      quote: '“Take this to hell with you, Captain... Never bury your enemies alive.”',
      badge: 'IW9-Jup'
    },
    cw: {
      key: 'cw',
      title: buildGameLogo('assets/images/logos/T9-logo.svg', 'assets/images/logos/light/T9-logo.svg', 'Black Ops Cold War'),
      name: 'Black Ops: Cold War',
      kicker: 'Zeus',
      hero: '/assets/images/key-art/ColdWar.avif',
      file: 'md/CW.md',
      quote: '“And now the training is complete. We just need to give the subject a name.”',
      badge: 'T9'
    },
    bo6: {
      key: 'bo6',
      title: buildGameLogo('assets/images/logos/Cerberus-logo.svg', 'assets/images/logos/light/Cerberus-logo.svg', 'Black Ops 6'),
      name: 'Black Ops 6',
      kicker: 'Cerberus',
      hero: '/assets/images/key-art/BlackOps-6.avif',
      file: 'md/BO6.md',
      quote: '“I got a message for Woods, tell him: Bishop takes Rook”',
      badge: 'T10'
    },
    bo7: {
      key: 'bo7',
      title: buildGameLogo('assets/images/logos/Saturn-logo.svg', 'assets/images/logos/light/Saturn-logo.svg', 'Black Ops 7'),
      name: 'Black Ops 7',
      kicker: 'Saturn',
      hero: '/assets/images/key-art/BlackOps-7.avif',
      file: 'md/BO7.md',
      quote: '“Sorry, Mason. Playing the good guy only gets you so far.”',
      badge: 'IW9-Sat'
    },
    vg: {
      key: 'vg',
      title: buildGameLogo('assets/images/logos/S4-logo.svg', 'assets/images/logos/light/S4-logo.svg', 'Vanguard'),
      name: 'Vanguard',
      kicker: 'Fore',
      hero: '/assets/images/key-art/Vanguard.avif',
      file: 'md/VG.md',
      quote: '“Ever heard of Vanguard? I created Vanguard.”',
      badge: 'S4'
    }
  },

  nav: [
    { key: 'atlas', label: 'FAQ' },
    { key: 'mw', label: 'MW', icon: 'assets/images/icons/IW8-icon.svg', iconLight: 'assets/images/icons/light/IW8-icon.svg' },
    { key: 'mwii', label: 'MWII', icon: 'assets/images/icons/Cortez-icon.svg', iconLight: 'assets/images/icons/light/Cortez-icon.svg' },
    { key: 'mwiii', label: 'MWIII', icon: 'assets/images/icons/Jupiter-icon.svg', iconLight: 'assets/images/icons/light/Jupiter-icon.svg' },
    { key: 'cw', label: 'CW', icon: 'assets/images/icons/T9-icon.svg', iconLight: 'assets/images/icons/light/T9-icon.svg' },
    { key: 'bo6', label: 'BO6', icon: 'assets/images/icons/Cer-icon.svg', iconLight: 'assets/images/icons/light/Cer-icon.svg' },
    { key: 'bo7', label: 'BO7', icon: 'assets/images/icons/Sat-icon.svg', iconLight: 'assets/images/icons/light/Sat-icon.svg' },
    { key: 'vg', label: 'VG', icon: 'assets/images/icons/S4-icon.svg' }
  ]
};
const SEARCH_ALIASES = {
  camouflages: ['camos'],
  dvars: ['commands'],
  menus: ['lua'],
  versions: ['patches', 'builds'],
  inventories: ['items'],
  wz: ['warzone'],
  wz2: ['warzone', 'warzone 2', 'warzone 2.0'],
  'wz 2': ['warzone', 'warzone 2', 'warzone 2.0'],
  mwz: ['modern warfare zombies', 'zombies']
};
let sectionSearchIndexPromise = null;

function renderNav(activeKey = 'atlas') {
  const nav = document.getElementById('site-nav');
  if (!nav) return;

  const renderLink = (item) => `
    <a class="nav-link-item nav-link-${item.key} ${item.key === activeKey ? 'active' : ''}" href="${pageUrl(item.key)}">
      ${item.icon
      ? `<img class="nav-game-icon ${item.key === 'vg' ? 'nav-game-icon-vg' : ''}" src="${assetUrl(item.iconLight && getCurrentTheme() === 'light' ? item.iconLight : item.icon)}" data-icon-dark="${assetUrl(item.icon)}" data-icon-light="${item.iconLight ? assetUrl(item.iconLight) : ''}" alt="${item.label}">`
      : `<span>${item.label}</span>`
    }
    </a>
  `;
  const linksWithBrand = (() => {
    const items = [...COD_SITE.nav];
    const atlas = items.find(i => i.key === 'atlas');
    const others = items.filter(i => i.key !== 'atlas');

    const atlasHtml = atlas
      ? `
        <a class="nav-link-item nav-link-${atlas.key}" href="${rootPrefix()}index.html">
          <img class="nav-game-icon nav-game-icon--slightly-larger" src="${assetUrl('assets/images/icons/web/A.webp')}" alt="Atlas">
        </a>
      `
      : '';
    const homeHtml = `
      <a class="nav-link-item nav-link-home ${activeKey === 'atlas' ? 'active' : ''}" href="${pageUrl('atlas')}" aria-label="FAQ">
        <img class="interface-icon" src="${assetUrl('assets/images/icons/web/ui/help.svg')}" alt="">
      </a>
    `;

    const middleHtml = others.map(renderLink).join('');

    return [atlasHtml, homeHtml, middleHtml].join('');
  })();

  nav.innerHTML = `
    <div class="cod-nav-inner">
      <div class="nav-links">${linksWithBrand}</div>
      <div class="nav-actions">
        <button class="theme-toggle-btn site-search-toggle" id="site-search-toggle" type="button" aria-label="Open site search" aria-controls="site-search-panel" aria-expanded="false">
          <img class="interface-icon" src="${assetUrl('assets/images/icons/web/ui/search.svg')}" alt="">
        </button>
        <button class="theme-toggle-btn theme-toggle" id="theme-toggle" type="button" aria-label="Color theme"></button>
        <button class="theme-toggle-btn nav-visibility-btn" id="nav-toggle" type="button" aria-label="Collapse navigation bar" aria-controls="site-nav" aria-expanded="true"></button>
      </div>
      <button class="mobile-toggle" id="mobile-toggle" type="button" aria-label="Open navigation" aria-expanded="false">
        <img class="interface-icon" src="${assetUrl('assets/images/icons/web/ui/menu_open.svg')}" alt="">
      </button>
    </div>

    <div class="site-search-panel" id="site-search-panel" hidden>
      <label class="visually-hidden" for="site-search-input">Search in Atlas</label>
      <input class="site-search-input" id="site-search-input" type="search" placeholder="Search in Atlas" autocomplete="off">
      <ul class="site-search-results" id="site-search-results" aria-live="polite" aria-relevant="additions removals"></ul>
    </div>

    <div class="mobile-menu" id="mobile-menu">
      <div class="mobile-stack">
        ${linksWithBrand}
        <button class="theme-toggle-btn theme-toggle mobile-theme-toggle" id="theme-toggle-mobile" type="button" aria-label="Color theme"></button>
        <button class="theme-toggle-btn nav-visibility-btn mobile-nav-visibility-btn" id="nav-toggle-mobile" type="button" aria-label="Collapse navigation bar" aria-controls="site-nav" aria-expanded="true"></button>
      </div>
    </div>
  `;

  const toggle = document.getElementById('mobile-toggle');
  const menu = document.getElementById('mobile-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
  }

  setupNavVisibilityButtons(nav);
  initTheme();
  setupThemeToggleButtons();
  setupSiteSearch(nav);
}

function normalizeSearchText(text) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase();
}

async function buildSectionSearchIndex() {
  const pages = Object.values(COD_SITE.pages);
  const results = await Promise.all(pages.map(async page => {
    const response = await fetch(pageUrl(page.key));
    if (!response.ok) throw new Error(`Unable to load ${page.name} for search (${response.status}).`);

    const pageDocument = new DOMParser().parseFromString(await response.text(), 'text/html');
    const markdown = pageDocument.getElementById(`md-inline-${page.key}`);
    if (!markdown) throw new Error(`Search content is missing for ${page.name}.`);

    const source = preprocessMarkdown(markdown.textContent || '');
    const usedIds = new Set();
    let sectionTitle = '';

    return [...source.matchAll(/^#{2,3}\s+(.+?)\s*#*\s*$/gm)].map((heading, index) => {
      const titleHtml = heading[1]
        .replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
        .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
        .replace(/`([^`]+)`/g, '$1')
        .replace(/(\*\*|__|\*|_|~~)/g, '');
      const title = new DOMParser()
        .parseFromString(titleHtml, 'text/html')
        .body.textContent
        .replace(/\s+/g, ' ')
        .trim();
      if (heading[0].startsWith('## ')) sectionTitle = title;
      const baseId = slugify(title) || `section-${index + 1}`;
      let id = baseId;
      let suffix = 2;
      while (usedIds.has(id)) {
        id = `${baseId}-${suffix}`;
        suffix += 1;
      }
      usedIds.add(id);

      const aliases = SEARCH_ALIASES[normalizeSearchText(title)] || [];
      return {
        title,
        pageName: page.name,
        sectionTitle: heading[0].startsWith('### ') ? sectionTitle : '',
        searchText: normalizeSearchText(`${page.name} ${page.key} ${page.kicker} ${page.badge} ${sectionTitle} ${title} ${aliases.join(' ')}`),
        href: `${pageUrl(page.key)}#${id}`
      };
    });
  }));

  return results.flat();
}

function setupSiteSearch(nav) {
  const toggle = nav.querySelector('#site-search-toggle');
  const panel = nav.querySelector('#site-search-panel');
  const input = nav.querySelector('#site-search-input');
  const results = nav.querySelector('#site-search-results');
  if (!toggle || !panel || !input || !results) return;

  let requestId = 0;
  const closeSearch = () => {
    panel.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open site search');
  };

  toggle.addEventListener('click', () => {
    const isOpen = !panel.hidden;
    panel.hidden = isOpen;
    toggle.setAttribute('aria-expanded', String(!isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Open site search' : 'Close site search');
    if (!isOpen) input.focus();
  });

  document.addEventListener('pointerdown', event => {
    if (panel.hidden || !(event.target instanceof Node)) return;
    if (!panel.contains(event.target) && !toggle.contains(event.target)) closeSearch();
  });

  input.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      closeSearch();
      toggle.focus();
    }
  });

  input.addEventListener('input', async () => {
    const currentRequestId = ++requestId;
    const query = normalizeSearchText(input.value.trim());
    results.replaceChildren();

    if (!query) return;

    try {
      if (!sectionSearchIndexPromise) sectionSearchIndexPromise = buildSectionSearchIndex();
      const index = await sectionSearchIndexPromise;
      if (currentRequestId !== requestId) return;

      const queryTerms = query.split(/\s+/);
      const matches = index.filter(item => queryTerms.every(term => item.searchText.includes(term)));
      const visibleMatches = matches.slice(0, 12);
      visibleMatches.forEach(match => {
        const item = document.createElement('li');
        const link = document.createElement('a');
        const title = document.createElement('span');
        const pageName = document.createElement('span');

        link.href = match.href;
        title.className = 'site-search-result-title';
        title.textContent = match.title;
        pageName.className = 'site-search-result-page';
        pageName.textContent = match.sectionTitle
          ? `${match.pageName} · ${match.sectionTitle}`
          : match.pageName;
        link.append(title, pageName);
        item.appendChild(link);
        results.appendChild(item);
      });
    } catch (error) {
      if (currentRequestId !== requestId) return;
      sectionSearchIndexPromise = null;
      const item = document.createElement('li');
      item.className = 'site-search-error';
      item.textContent = 'Search could not load page content.';
      results.appendChild(item);
      console.error(error);
    }
  });
}

function setupNavVisibilityButtons(nav) {
  const toggleButtons = [
    document.getElementById('nav-toggle'),
    document.getElementById('nav-toggle-mobile'),
  ];
  const navInner = nav.querySelector('.cod-nav-inner');
  nav.classList.add('is-collapsed');
  let collapsedByClick = nav.classList.contains('is-collapsed');
  const setNavCollapsed = (collapsed) => {
    const currentWidth = navInner.getBoundingClientRect().width;
    if (!collapsed) {
      navInner.style.transition = 'none';
      navInner.style.width = '';
      nav.classList.remove('is-collapsed');
      toggleButtons.forEach((button) => {
        if (!button) return;
        button.innerHTML = `<img class="interface-icon nav-expand-icon" src="${assetUrl('assets/images/icons/web/ui/menu_open.svg')}" alt="">`;
        button.setAttribute('aria-label', 'Collapse navigation bar');
        button.setAttribute('aria-expanded', 'true');
      });
      navInner.getBoundingClientRect();
      navInner.style.transition = '';
      return;
    }

    navInner.style.transition = 'none';
    navInner.style.width = `${currentWidth}px`;
    nav.classList.add('is-collapsed');
    toggleButtons.forEach((button) => {
      if (!button) return;
      button.innerHTML = `<img class="interface-icon nav-expand-icon" src="${assetUrl('assets/images/icons/web/ui/menu_open.svg')}" alt="">`;
      button.setAttribute('aria-label', 'Expand navigation bar');
      button.setAttribute('aria-expanded', 'false');
    });

    const navLinks = navInner.querySelectorAll('.nav-link-item');
    const linkTransitions = [...navLinks].map((link) => link.style.transition);
    navLinks.forEach((link) => {
      link.style.transition = 'none';
    });
    navInner.style.width = '';
    const targetWidth = navInner.getBoundingClientRect().width;
    navLinks.forEach((link, index) => {
      link.style.transition = linkTransitions[index];
    });
    navInner.style.width = `${currentWidth}px`;
    navInner.getBoundingClientRect();
    navInner.style.transition = '';
    navInner.style.width = `${targetWidth}px`;

    if (Math.abs(currentWidth - targetWidth) < 1) {
      navInner.style.width = '';
      return;
    }
    const onTransitionEnd = (event) => {
      if (event.propertyName !== 'width') return;
      navInner.style.width = '';
      navInner.removeEventListener('transitionend', onTransitionEnd);
    };
    navInner.addEventListener('transitionend', onTransitionEnd);
  };

  toggleButtons.forEach((button) => {
    if (button) {
      button.innerHTML = `<img class="interface-icon nav-expand-icon" src="${assetUrl('assets/images/icons/web/ui/menu_open.svg')}" alt="">`;
      button.setAttribute('aria-label', 'Expand navigation bar');
      button.setAttribute('aria-expanded', 'false');
    }
    if (button) button.addEventListener('click', () => {
      collapsedByClick = !nav.classList.contains('is-collapsed');
      setNavCollapsed(collapsedByClick);
    });
  });
}

function isHomePage() {
  return document.getElementById('home-root') !== null;
}

function getPreferredTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getThemePreference() {
  const preference = window.localStorage.getItem('atlasThemePreference');
  return preference === 'light' || preference === 'dark' ? preference : 'auto';
}

function getCurrentTheme() {
  const preference = getThemePreference();
  return preference === 'auto' ? getPreferredTheme() : preference;
}

function applyTheme(theme) {
  document.body.classList.remove('theme-light', 'theme-dark');
  document.body.classList.add(theme === 'light' ? 'theme-light' : 'theme-dark');
  document.querySelectorAll('img[src*="assets/images/icons/"][src$=".svg"]:not(.interface-icon)').forEach((icon) => {
    const darkSource = icon.dataset.iconDark || icon.getAttribute('src');
    const darkPath = darkSource.split(/[?#]/, 1)[0];
    const iconMatch = darkPath.match(/(?:^|\/)assets\/images\/icons\/([^/]+\.svg)$/i);
    if (!iconMatch || ['atlas.webp', 's4-icon.svg'].includes(iconMatch[1].toLowerCase())) return;

    const lightSource = icon.dataset.iconLight
      || darkSource.replace(/(^|\/)assets\/images\/icons\//i, '$1assets/images/icons/light/');
    icon.dataset.iconDark = darkSource;
    icon.dataset.iconLight = lightSource;
    const source = theme === 'light' ? lightSource : darkSource;
    if (icon.getAttribute('src') !== source) icon.setAttribute('src', source);
  });
  document.querySelectorAll('[data-logo-dark][data-logo-light]').forEach((logo) => {
    const source = theme === 'light' && logo.dataset.logoLight
      ? logo.dataset.logoLight
      : logo.dataset.logoDark;
    if (source && logo.getAttribute('src') !== source) logo.setAttribute('src', source);
  });
}

function updateThemeToggleButtons(preference) {
  const options = {
    auto: { label: 'Auto', icon: 'routine' },
    light: { label: 'Light', icon: 'light_mode' },
    dark: { label: 'Dark', icon: 'dark_mode' },
  };
  const option = options[preference];
  const buttons = [
    document.getElementById('theme-toggle'),
    document.getElementById('theme-toggle-mobile'),
  ];

  buttons.forEach((button) => {
    if (!button) return;
    button.innerHTML = `<img class="interface-icon theme-icon" src="${assetUrl(`assets/images/icons/web/ui/${option.icon}.svg`)}" alt="">`;
    button.setAttribute('aria-label', `${option.label} theme. Click to change theme.`);
  });
}

function setupThemeToggleButtons() {
  const selectors = [
    document.getElementById('theme-toggle'),
    document.getElementById('theme-toggle-mobile'),
  ];
  const preferences = ['auto', 'light', 'dark'];
  const onToggle = () => {
    const current = getThemePreference();
    const next = preferences[(preferences.indexOf(current) + 1) % preferences.length];
    window.localStorage.setItem('atlasThemePreference', next);
    applyTheme(next === 'auto' ? getPreferredTheme() : next);
    updateThemeToggleButtons(next);
  };

  selectors.forEach((button) => {
    if (button) button.addEventListener('click', onToggle);
  });
  updateThemeToggleButtons(getThemePreference());
}

function initTheme() {
  const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');
  applyTheme(getCurrentTheme());
  colorScheme.addEventListener('change', () => {
    if (getThemePreference() === 'auto') applyTheme(getPreferredTheme());
  });
}

function rootPrefix() {
  if (isHomePage() || document.body.classList.contains('error-body')) return './';
  return window.location.pathname.includes('/games/') ? '../../' : '../';
}

function pageUrl(key) {
  const map = {
    atlas: 'FAQ/',
    mw: 'games/MW/',
    mwii: 'games/MWII/',
    mwiii: 'games/MWIII/',
    cw: 'games/CW/',
    vg: 'games/VG/',
    bo6: 'games/BO6/',
    bo7: 'games/BO7/'
  };
  return rootPrefix() + map[key];
}

function assetUrl(path) {
  return rootPrefix() + path.replace(/^\.?\//, '');
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, ch => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[ch]);
}

function preprocessMarkdown(md) {
  const prefix = rootPrefix();

  return md
    .replace(/^!!! note\s+(.+)$/gm, () => `\n### Note\n`)
    .replace(/^!!! info\s+(.+)$/gm, () => `\n### Info\n`)
    .replace(/\{\d+%:\d+%\}/g, '')
    .replace(/\{\d+px:\d+px\}/g, '')
    .replace(/!\[\]\(\.\/images\//g, `![](${prefix}images/`)
    .replace(/\]\(\.\/images\//g, `](${prefix}images/`);
}

function transformRenderedContent(container) {
  const headings = [...container.querySelectorAll('h2, h3')];
  const usedIds = new Set();
  headings.forEach((h, index) => {
    const baseId = slugify(h.textContent) || `section-${index + 1}`;
    let id = baseId;
    let suffix = 2;
    while (usedIds.has(id)) {
      id = `${baseId}-${suffix}`;
      suffix += 1;
    }
    usedIds.add(id);
    h.id = id;

    if (h.tagName === 'H2') {
      const anchor = document.createElement('a');
      anchor.className = 'heading-anchor';
      anchor.href = `#${id}`;
      anchor.setAttribute('aria-label', `Link to ${h.textContent.replace(/\s+/g, ' ').trim()}`);
      h.appendChild(anchor);
    }
  });

  [...container.querySelectorAll('li')].forEach((li, index) => {
    const code = li.querySelector('code');
    if (!code) return;

    const command = code.textContent.trim();
    if (command.length < 4) return;

    const clone = li.cloneNode(true);

    const codeInClone = clone.querySelector('code');
    if (codeInClone) codeInClone.remove();

    const descriptionHtml = clone.innerHTML
      .replace(/^(?:\s|<br\s*\/?>)+/i, '')
      .trim();

    const infoId = `command-info-${index}`;
    const hasDescription = descriptionHtml.length > 0;

    const card = document.createElement('div');
    card.className = 'command-card';
    card.innerHTML = `
      <div class="command-main">
        <div class="command-label-row">
          <div class="command-label">Command</div>
          ${hasDescription
        ? `<button class="copy-btn command-info-btn" type="button" aria-label="Info" aria-expanded="false" data-info-target="${infoId}">i</button>`
        : ''
      }
        </div>

        <div class="command-text-wrap">
          <div class="command-text">${escapeHtml(command)}</div>
          <button class="expand-btn" type="button" aria-expanded="false">Show more</button>
        </div>

        ${hasDescription
        ? `<div class="command-info-pop" id="${infoId}" hidden>
                <div class="command-info-title">Info</div>
                <div class="command-info-body">${descriptionHtml}</div>
              </div>`
        : ''
      }
      </div>

      <button class="copy-btn command-copy" type="button" data-copy="${escapeHtml(command)}" aria-label="Copy command">
        <svg class="copy-btn-icon" aria-hidden="true" viewBox="0 0 24 24">
          <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
        </svg>
      </button>
    `;

    li.replaceWith(card);
  });

  [...container.querySelectorAll('.command-info-btn')].forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-info-target');
      const pop = document.getElementById(targetId);
      if (!pop) return;

      const isOpen = !pop.hasAttribute('hidden');

      [...container.querySelectorAll('.command-info-pop')].forEach(el => {
        el.setAttribute('hidden', '');
      });
      [...container.querySelectorAll('.command-info-btn')].forEach(el => {
        el.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        pop.removeAttribute('hidden');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', e => {
    if (e.target.closest('.command-card')) return;

    [...container.querySelectorAll('.command-info-pop')].forEach(el => {
      el.setAttribute('hidden', '');
    });
    [...container.querySelectorAll('.command-info-btn')].forEach(el => {
      el.setAttribute('aria-expanded', 'false');
    });
  });

  [...container.querySelectorAll('p code')].forEach(code => {
    const text = code.textContent.trim();
    if (text.length < 10 || text.includes(' ')) return;
    code.classList.add('inline-command');
  });

  [...container.querySelectorAll('a[href^="#"]')].forEach(link => {
    link.addEventListener('click', e => {
      const target = document.getElementById(link.getAttribute('href').slice(1));
      if (!target) return;
      e.preventDefault();
      window.history.pushState(null, '', link.getAttribute('href'));
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function convertEventTables(container) {
  const tables = [...container.querySelectorAll("table")];

  tables.forEach(table => {
    const headerRow = table.querySelector("tr");
    if (!headerRow) return;

    const headers = [...headerRow.querySelectorAll("th, td")].map(cell =>
      cell.textContent.trim()
    );

    const isEventTable =
      headers.includes("Name") &&
      headers.includes("Version") &&
      headers.includes("Icon") &&
      headers.includes("Full command");

    if (!isEventTable) return;

    const rows = [...table.querySelectorAll("tr")].filter(row =>
      row.querySelectorAll("td").length > 0
    );

    const grid = document.createElement("div");
    grid.className = "event-grid";

    rows.forEach(row => {
      const cells = [...row.querySelectorAll("td")];
      if (cells.length < 4) return;

      const name = cells[0]?.textContent?.trim() || "";
      const version = cells[1]?.textContent?.trim() || "";
      const iconImg = cells[2]?.querySelector("img");
      const commandCode = cells[3]?.querySelector("code");

      const icon = iconImg ? iconImg.src : "";
      const command = commandCode
        ? commandCode.textContent.trim()
        : (cells[3]?.textContent?.trim() || "");

      if (!name || !command) return;

      const card = document.createElement("div");
      card.className = "event-card";
      card.innerHTML = `
        <div class="event-header">
          ${icon
          ? `<img class="event-icon" src="${escapeHtml(icon)}" alt="${escapeHtml(name)} icon">`
          : `<div class="event-icon event-icon-placeholder"></div>`
        }
          <div>
            <div class="event-title">${escapeHtml(name)}</div>
            <div class="event-version">Version ${escapeHtml(version)}</div>
          </div>
        </div>

        <div class="event-command-wrap">
          <div class="event-command collapsed">${escapeHtml(command)}</div>
          <button class="expand-btn" type="button" aria-expanded="false">Show more</button>
        </div>

        <div class="event-footer">
          <button class="copy-btn command-copy" type="button" data-copy="${escapeHtml(command)}" aria-label="Copy command">
            <svg class="copy-btn-icon" aria-hidden="true" viewBox="0 0 24 24">
              <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
            </svg>
          </button>
        </div>
      `;
      grid.appendChild(card);
    });

    if (grid.children.length > 0) {
      table.replaceWith(grid);
    }
  });
}

function setupExpandableTables(container) {
  let tableIndex = 0;

  [...container.querySelectorAll('table')].forEach(table => {
    const previous = table.previousElementSibling;
    const labelElement = previous?.tagName === 'P' &&
      previous.children.length === 1 &&
      previous.firstElementChild.tagName === 'STRONG'
      ? previous.firstElementChild
      : ['H2', 'H3'].includes(previous?.tagName) ? previous : null;

    if (!labelElement) return;

    const labelContainer = previous.tagName === 'P' ? previous : labelElement;
    const rawLabel = labelContainer.textContent.trim();
    const collapsedByDefault = /\s*\{collapsed\}$/i.test(rawLabel);
    const label = rawLabel.replace(/\s*\{collapsed\}$/i, '').trim();
    if (!label) return;

    if (collapsedByDefault) {
      const textWalker = document.createTreeWalker(labelContainer, NodeFilter.SHOW_TEXT);
      let markerNode;
      while (textWalker.nextNode()) {
        const textNode = textWalker.currentNode;
        if (/\s*\{collapsed\}$/i.test(textNode.textContent)) markerNode = textNode;
      }
      if (markerNode) {
        markerNode.textContent = markerNode.textContent.replace(/\s*\{collapsed\}$/i, '');
      }
    }

    let tableId;
    do {
      tableId = `collapsible-table-${++tableIndex}`;
    } while (document.getElementById(tableId));
    table.id = table.id || tableId;

    const button = document.createElement('button');
    button.className = 'toc-toggle table-toggle';
    button.type = 'button';
    button.setAttribute('aria-expanded', String(!collapsedByDefault));
    button.setAttribute('aria-controls', table.id);
    button.setAttribute('aria-label', `${collapsedByDefault ? 'Show' : 'Hide'} ${label} table`);
    button.title = `${collapsedByDefault ? 'Show' : 'Hide'} ${label} table`;
    button.innerHTML = `<img class="interface-icon toc-expand-icon" src="${assetUrl('assets/images/icons/web/ui/double_arrow_down.svg')}" alt="">`;
    labelElement.appendChild(button);
    table.hidden = collapsedByDefault;

    button.addEventListener('click', () => {
      const expanded = button.getAttribute('aria-expanded') !== 'true';
      table.hidden = !expanded;
      button.setAttribute('aria-expanded', String(expanded));
      button.setAttribute('aria-label', `${expanded ? 'Hide' : 'Show'} ${label} table`);
      button.title = `${expanded ? 'Hide' : 'Show'} ${label} table`;
    });
  });
}

function setupExpandableCommands(container) {
  const blocks = [
    ...container.querySelectorAll('.command-text'),
    ...container.querySelectorAll('.event-command')
  ];

  blocks.forEach(block => {
    const wrap = block.parentElement;
    if (!wrap) return;

    const btn = wrap.querySelector('.expand-btn');
    if (!btn) return;

    const lineHeight = parseFloat(getComputedStyle(block).lineHeight) || 24;
    const collapsedHeight = lineHeight * 3;


    block.classList.remove('expanded', 'is-truncated');
    block.classList.add('collapsed');
    btn.classList.remove('hidden');
    btn.textContent = 'Show more';
    btn.setAttribute('aria-expanded', 'false');

    requestAnimationFrame(() => {
      const fullHeight = block.scrollHeight;

      if (fullHeight <= collapsedHeight + 4) {
        block.classList.remove('collapsed');
        btn.classList.add('hidden');
        return;
      }

      block.classList.add('is-truncated');

      btn.addEventListener('click', () => {
        const expanded = block.classList.contains('expanded');

        if (expanded) {
          block.classList.remove('expanded');
          block.classList.add('collapsed');
          btn.textContent = 'Show more';
          btn.setAttribute('aria-expanded', 'false');
        } else {
          block.classList.remove('collapsed');
          block.classList.add('expanded');
          btn.textContent = 'Show less';
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  });
}

function setupCopyButtons(container) {
  [...container.querySelectorAll('table code')].forEach(code => {
    const value = code.textContent.trim();
    if (!value || code.parentElement.classList.contains('table-value-copy-wrap')) return;

    const cell = code.closest('td, th');
    const table = cell?.closest('table');
    const headerRow = table
      ? [...table.rows].find(row => row.querySelector('th'))
      : null;
    const columnName = headerRow?.cells[cell.cellIndex]?.textContent.trim() || 'value';
    const wrapper = document.createElement('span');
    wrapper.className = 'table-value-copy-wrap';
    const button = document.createElement('button');
    button.className = 'copy-btn table-value-copy';
    button.type = 'button';
    button.dataset.copy = value;
    button.dataset.copySuccessLabel = `Copied ${columnName}`;
    button.dataset.copyErrorLabel = `Copy ${columnName} failed`;
    button.setAttribute('aria-label', `Copy ${columnName}`);
    button.innerHTML = `
      <svg class="copy-btn-icon" aria-hidden="true" viewBox="0 0 24 24">
        <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
      </svg>
    `;

    code.parentNode.insertBefore(wrapper, code);
    wrapper.append(code, button);
  });

  [...container.querySelectorAll('.command-copy, .table-value-copy')].forEach(btn => {
    if (btn.dataset.copyBound === 'true') return;
    btn.dataset.copyBound = 'true';

    const icon = btn.querySelector('.copy-btn-icon');
    const defaultIcon = icon.innerHTML;
    const defaultLabel = btn.getAttribute('aria-label');
    let resetTimeout;

    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(value);
        clearTimeout(resetTimeout);
        btn.classList.remove('copy-failed');
        btn.classList.add('copied');
        btn.setAttribute('aria-label', btn.dataset.copySuccessLabel || 'Copied');
        icon.innerHTML = '<path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>';
      } catch {
        clearTimeout(resetTimeout);
        btn.classList.remove('copied');
        btn.classList.add('copy-failed');
        btn.setAttribute('aria-label', btn.dataset.copyErrorLabel || 'Copy failed');
        icon.innerHTML = '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>';
      }

      resetTimeout = setTimeout(() => {
        btn.classList.remove('copied', 'copy-failed');
        btn.setAttribute('aria-label', defaultLabel);
        icon.innerHTML = defaultIcon;
      }, 1400);
    });
  });
}

function setupQuoteAudio(container, quoteText, audioFile) {
  const quote = [...container.querySelectorAll('p, .hero-quote')]
    .find(element => element.textContent.trim().replace(/^[“"]|[”"]$/g, '') === quoteText);
  if (!quote) return;

  const button = document.createElement('button');
  button.className = 'quote-audio-btn';
  button.type = 'button';
  button.setAttribute('aria-label', 'Play quote audio');
  button.innerHTML = `
    <svg class="copy-btn-icon" aria-hidden="true" viewBox="0 0 24 24">
      <path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4.03v8.05a4.5 4.5 0 0 0 2.5-4.02zM14 3.23v2.06a7 7 0 0 1 0 13.42v2.06a9 9 0 0 0 0-17.54z"/>
    </svg>
  `;

  const audio = new Audio(assetUrl(audioFile));
  audio.preload = 'none';

  button.addEventListener('click', () => {
    audio.currentTime = 0;
    audio.play().catch(error => {
      button.setAttribute('aria-label', 'Audio playback failed');
      console.error('Unable to play quote audio.', error);
    });
  });

  const wrapper = document.createElement('span');
  wrapper.className = 'quote-audio-wrap';
  while (quote.firstChild) wrapper.appendChild(quote.firstChild);
  wrapper.append(' ', button);
  quote.appendChild(wrapper);
}


function buildTOC(container, tocId = 'toc') {
  const toc = document.getElementById(tocId);
  if (!toc) return;
  const headings = [...container.querySelectorAll('h2, h3, details.faq-item[id]')]
    .filter(h => h.id);
  const sections = [];
  headings.forEach(heading => {
    if (heading.tagName === 'H2') {
      sections.push({ heading, children: [] });
    } else if (sections.length) {
      sections[sections.length - 1].children.push(heading);
    }
  });

  if (!sections.length) {
    toc.innerHTML = '<div class="quick-list"><span>No sections detected.</span></div>';
    return;
  }

  const list = document.createElement('div');
  list.className = 'toc-list';
  sections.forEach(({ heading, children }) => {
    const section = document.createElement('section');
    section.className = 'toc-section';

    const getHeadingText = (item) => item.tagName === 'DETAILS'
      ? item.querySelector('summary')?.textContent || item.textContent
      : item.textContent;
    const row = document.createElement('div');
    row.className = 'toc-section-row';
    const link = document.createElement('a');
    link.href = `#${heading.id}`;
    link.textContent = getHeadingText(heading).replace(/\s+/g, ' ').trim();
    row.appendChild(link);

    if (children.length) {
      const childList = document.createElement('div');
      childList.className = 'toc-subcategories';
      childList.hidden = true;
      const toggle = document.createElement('button');
      toggle.className = 'toc-toggle';
      toggle.type = 'button';
      toggle.innerHTML = `<img class="interface-icon toc-expand-icon" src="${assetUrl('assets/images/icons/web/ui/double_arrow_down.svg')}" alt="">`;
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', `Expand ${link.textContent} subcategories`);
      const childListId = `toc-children-${heading.id}`;
      toggle.setAttribute('aria-controls', childListId);

      childList.id = childListId;
      children.forEach(child => {
        const childLink = document.createElement('a');
        childLink.href = `#${child.id}`;
        childLink.textContent = getHeadingText(child).replace(/\s+/g, ' ').trim();
        childList.appendChild(childLink);
      });

      toggle.addEventListener('click', () => {
        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!expanded));
        toggle.setAttribute('aria-label', `${expanded ? 'Expand' : 'Collapse'} ${link.textContent} subcategories`);
        childList.hidden = expanded;
      });

      row.appendChild(toggle);
      section.append(row, childList);
    } else {
      section.appendChild(row);
    }

    list.appendChild(section);
  });
  toc.replaceChildren(list);
  toc.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const target = document.getElementById(link.hash.slice(1));
    const details = target?.closest('details');
    if (details) details.open = true;
  });
}

async function renderPage(pageKey) {
  showLoader();
  document.body.classList.remove(
    'theme-mw',
    'theme-mwii',
    'theme-mwiii',
    'theme-cw',
    'theme-vg',
    'theme-bo6',
    'theme-bo7'
  );

  if (pageKey === 'mw') document.body.classList.add('theme-mw');
  else if (pageKey === 'mwii') document.body.classList.add('theme-mwii');
  else if (pageKey === 'mwiii') document.body.classList.add('theme-mwiii');
  else if (pageKey === 'cw') document.body.classList.add('theme-cw');
  else if (pageKey === 'vg') document.body.classList.add('theme-vg');
  else if (pageKey === 'bo6') document.body.classList.add('theme-bo6');
  else if (pageKey === 'bo7') document.body.classList.add('theme-bo7');
  const page = COD_SITE.pages[pageKey];
  renderNav(pageKey);
  const shell = document.getElementById('page-root');
  if (!shell || !page) return;

  shell.innerHTML = pageKey === 'atlas' ? `
    <section class="faq-page">
      <header class="faq-header">
        <h1>FAQ</h1>
      </header>
      <div id="content" class="article-content faq-content">
        <div class="loading-state"><div class="spinner"></div><div>Loading...</div></div>
      </div>
    </section>
  ` : `
    <section class="hero" style="--hero-image:url('${page.hero}')">
      <div class="hero-grid">
        <aside class="hero-rail">
        </aside>
        <div class="hero-copy">
          <div class="hero-kicker-row">
            <span class="hero-kicker collection-hero-kicker">${page.badge}</span>
            <span class="collection-kicker">${page.kicker}</span>
          </div>
          <h1 class="hero-title">${page.title}</h1>
          <div class="hero-quote">${page.quote}</div>
        </div>
      </div>
    </section>

    <div class="section-grid">
        <aside class="side-panel" id="toc-panel">
          <button class="side-panel-toggle" id="toc-panel-toggle" type="button" aria-label="Collapse table of contents" aria-controls="toc" aria-expanded="true"></button>
          <nav id="toc" aria-label="On this page"><span>Loading…</span></nav>
        </aside>

        <div class="content-panel" id="main-content">
          <div id="content" class="article-content">
            <div class="loading-state"><div class="spinner"></div><div>Loading...</div></div>
          </div>
        </div>
      </div>
    </div>
  `;

  applyTheme(getCurrentTheme());

  if (pageKey === 'mwii') {
    setupQuoteAudio(shell, 'Be careful who you trust, Sergeant. People you know can hurt you the most.', 'assets/audio/quotes/MWII.wav');
  }
  if (pageKey === 'mw') {
    setupQuoteAudio(shell, 'We get dirty and the world stays clean. That`s the mission.', 'assets/audio/quotes/MW.wav');
  }
  if (pageKey === 'vg') {
    setupQuoteAudio(shell, 'Ever heard of Vanguard? I created Vanguard.', 'assets/audio/quotes/VG.wav');
  }
  const sectionGrid = shell.querySelector('.section-grid');
  const sidePanelToggle = document.getElementById('toc-panel-toggle');
  if (sectionGrid && sidePanelToggle) {
    sidePanelToggle.addEventListener('click', () => {
      const collapsed = sectionGrid.classList.toggle('is-sidebar-collapsed');
      sidePanelToggle.setAttribute('aria-label', `${collapsed ? 'Expand' : 'Collapse'} table of contents`);
      sidePanelToggle.setAttribute('aria-expanded', String(!collapsed));
    });
  }

  try {
    let raw = '';
    const inline = document.getElementById(`md-inline-${page.key}`);
    if (inline) {
      raw = inline.textContent || inline.innerText || '';
    } else {
      const response = await fetch(page.file);
      if (!response.ok) throw new Error(`Unable to load page content (${response.status}).`);
      raw = await response.text();
    }
    const processed = preprocessMarkdown(raw);
    const html = marked.parse(processed, { breaks: true, gfm: true });
    const content = document.getElementById('content');
    content.innerHTML = html;
    content.querySelectorAll('img').forEach((image) => {
      image.loading = 'lazy';
      image.decoding = 'async';
    });

    transformRenderedContent(content);
    if (pageKey === 'mw') {
      setupQuoteAudio(content, 'We get dirty and the world stays clean. That`s the mission.', 'assets/audio/quotes/MW.wav');
    }
    if (pageKey === 'mwii') {
      setupQuoteAudio(content, 'Five seconds, five seconds!', 'assets/audio/quotes/WZ2.wav');
      setupQuoteAudio(content, 'Welcome to the DMZ. Enemy threat is high, so expect contact.', 'assets/audio/quotes/DMZ.wav');
    }
    if (pageKey === 'mwiii') {
      setupQuoteAudio(content, 'All stations, this is Shadow-01. Deployment to the Warzone has been autorized.', 'assets/audio/quotes/WZ23.wav');
    }
    if (pageKey === 'bo6') {
      setupQuoteAudio(content, 'Welcome to Liberty Falls, population... well... less than yesterday.', 'assets/audio/quotes/Blanchard.ogg');
      setupQuoteAudio(content, 'All stations, welcome to the Warzone.', 'assets/audio/quotes/WZ24.wav');
    }
    if (pageKey === 'bo7') {
    setupQuoteAudio(content, 'All stations, welcome to the Warzone.', 'assets/audio/quotes/WZ24.wav');
    }
    if (pageKey === 'atlas') createFAQItems(content);
    convertEventTables(content);
    setupExpandableTables(content);
    setupExpandableCommands(content);
    if (pageKey !== 'atlas') buildTOC(content);
    setupCopyButtons(content);
    applyTheme(getCurrentTheme());
    hideLoader();

    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) {
        const details = target.closest('details');
        if (details) details.open = true;
        target.scrollIntoView();
      }
    }
  } catch (err) {
    document.getElementById('content').innerHTML = `<div class="error-state" role="alert">Failed to load page content.</div>`;
    hideLoader();
    console.error(err);
  }
}

function createFAQItems(container) {
  const usedIds = new Set([...container.querySelectorAll('[id]')].map(element => element.id));
  const assignQuestionId = (item, question) => {
    const baseId = slugify(question) || 'faq-question';
    let id = baseId;
    let suffix = 2;
    while (usedIds.has(id)) {
      id = `${baseId}-${suffix}`;
      suffix += 1;
    }
    usedIds.add(id);
    item.id = id;
  };
  const isQuestion = (element) => {
    if (element.tagName !== 'P') return false;
    const question = element.textContent.trim();
    return (element.children.length === 1 && element.firstElementChild.tagName === 'EM')
      || question === 'What\'s "Atlas"?';
  };

  [...container.querySelectorAll('p')].filter(isQuestion).forEach((question) => {
    const item = document.createElement('details');
    item.className = 'faq-item';
    assignQuestionId(item, question.textContent.trim());

    const summary = document.createElement('summary');
    summary.textContent = question.textContent.trim();
    item.appendChild(summary);

    const answer = document.createElement('div');
    answer.className = 'faq-answer';
    let next = question.nextElementSibling;
    while (next && next.tagName !== 'H2' && !isQuestion(next)) {
      const current = next;
      next = next.nextElementSibling;
      answer.appendChild(current);
    }
    if (answer.childElementCount) item.appendChild(answer);
    question.replaceWith(item);
  });

  [...container.querySelectorAll('h2')].filter(heading => ['credits', 'legals'].includes(heading.id)).forEach((heading) => {
    const item = document.createElement('details');
    item.className = 'faq-item';
    item.id = heading.id;

    const summary = document.createElement('summary');
    summary.textContent = heading.firstChild.textContent.trim();
    item.appendChild(summary);

    const answer = document.createElement('div');
    answer.className = 'faq-answer';
    let next = heading.nextElementSibling;
    while (next && next.tagName !== 'H2') {
      const current = next;
      next = next.nextElementSibling;
      answer.appendChild(current);
    }
    if (answer.childElementCount) item.appendChild(answer);
    heading.replaceWith(item);
  });
}

function showLoader() {
  const loader = document.getElementById("site-loader");
  if (loader) loader.classList.remove("hidden");
}

function hideLoader() {
  const loader = document.getElementById("site-loader");
  if (!loader) return;

  setTimeout(() => {
    loader.classList.add("hidden");
  }, 150);
}

function renderHome() {
  document.body.classList.remove(
    'theme-mw',
    'theme-mwii',
    'theme-mwiii',
    'theme-cw',
    'theme-vg',
    'theme-bo6',
    'theme-bo7'
  );
  renderNav('');
  const root = document.getElementById('home-root');
  if (!root) return;

  const heroImage = new URL(assetUrl('assets/images/key-art/COD-Franchise.webp'), document.baseURI).href;
  const collections = Object.values(COD_SITE.pages).filter(page => page.key !== 'atlas');
  root.innerHTML = `
      <section class="hero home-hero" style="--hero-image:url('${heroImage}')">
        <div class="hero-grid home-hero-grid">
          <div class="hero-copy">
            <h1 class="hero-title"><span class="atlas-logo-lightleak"><img class="page-logo" src="${assetUrl('assets/images/logos/Atlas.webp')}" alt="Atlas"></span></h1>
            <div class="home-actions">
              <a class="home-action" href="#collections">Browse collections</a>
              <a class="home-action" href="${pageUrl('atlas')}">Read FAQ</a>
            </div>
          </div>
        </div>
      </section>
      <section class="home-collections" id="collections" aria-labelledby="collections-title">
        <div class="section-heading">
          <div>
            <h2 id="collections-title">Game collections</h2>
            <p>♫ So many elements for you to consider ♫</p>
          </div>
        </div>
        <div class="card-grid home-collection-grid">
          ${collections.map(page => `
            <a class="game-card theme-${page.key}" href="${pageUrl(page.key)}">
              <div class="game-thumb" style="--card-image:url('${new URL(assetUrl(page.hero), document.baseURI).href}')">
                <div class="game-thumb-copy">
                  <span class="game-tag">${page.name}</span>
                  <div class="game-kicker-row">
                    <span class="collection-kicker">${page.kicker}</span>
                    <span class="hero-kicker collection-hero-kicker">${page.badge}</span>
                  </div>
                </div>
              </div>
            </a>
          `).join('')}
        </div>
      </section>
  `;

  setupQuoteAudio(root, '♫ So many elements for you to consider ♫', 'assets/audio/quotes/Pop.wav');
  hideLoader();
}

window.renderPage = renderPage;
window.renderHome = renderHome;