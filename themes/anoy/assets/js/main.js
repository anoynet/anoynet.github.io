/* ==========================================================================
   Anoy 匿名網絡社群 — Theme Scripts (vanilla JS, no dependencies)
   ========================================================================== */
(() => {
  'use strict';

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const safe = (fn) => {
    try {
      fn();
    } catch (error) {
      // 單一互動失效不應影響其他功能
      if (window.console && console.warn) console.warn('[anoy]', error);
    }
  };

  /* ---------- Theme toggle ---------- */
  function initTheme() {
    const root = document.documentElement;
    const meta = $('meta[name="theme-color"]');
    const buttons = $$('[data-theme-toggle]');
    if (!buttons.length) return;

    const sync = () => {
      const isLight = root.dataset.theme === 'light';
      if (meta) meta.setAttribute('content', isLight ? '#f2efe4' : '#0d0f0e');
      buttons.forEach((button) => {
        button.setAttribute('aria-label', isLight ? '切換為深色主題' : '切換為淺色主題');
        button.setAttribute('title', isLight ? '切換為深色主題' : '切換為淺色主題');
      });
    };

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const next = root.dataset.theme === 'light' ? 'dark' : 'light';
        root.dataset.theme = next;
        try {
          localStorage.setItem('anoy-theme', next);
        } catch (error) {}
        sync();
        window.dispatchEvent(new CustomEvent('anoy:themechange', { detail: next }));
      });
    });

    sync();
  }

  /* ---------- Header state & reading progress ---------- */
  function initScroll() {
    const header = $('[data-header]');
    const progress = $('[data-reading-progress]');
    const article = $('.article-main');
    let ticking = false;

    const update = () => {
      const y = window.scrollY || window.pageYOffset;
      if (header) header.classList.toggle('is-scrolled', y > 12);
      if (progress && article) {
        const articleTop = article.getBoundingClientRect().top + y;
        const total = article.offsetHeight - window.innerHeight * 0.6;
        const ratio = total > 0 ? (y - articleTop + window.innerHeight * 0.4) / total : 0;
        progress.style.width = `${Math.min(100, Math.max(0, ratio * 100)).toFixed(2)}%`;
      }
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  }

  /* ---------- Mobile navigation ---------- */
  function initMobileNav() {
    const nav = $('[data-mobile-nav]');
    const openButton = $('[data-nav-toggle]');
    if (!nav || !openButton) return;
    const closeButton = $('[data-nav-close]', nav);
    const desktop = window.matchMedia('(min-width: 961px)');

    const setOpen = (open, restoreFocus = true) => {
      if (nav.classList.contains('is-open') === open) return;
      nav.classList.toggle('is-open', open);
      nav.setAttribute('aria-hidden', String(!open));
      if (open) nav.removeAttribute('inert');
      else nav.setAttribute('inert', '');
      openButton.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('nav-open', open);
      if (open) {
        const first = $('a, button', nav);
        if (first) first.focus({ preventScroll: true });
      } else if (restoreFocus) {
        openButton.focus({ preventScroll: true });
      }
    };

    openButton.addEventListener('click', () => setOpen(true));
    if (closeButton) closeButton.addEventListener('click', () => setOpen(false));
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false, false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) setOpen(false);
    });
    if (desktop.addEventListener) {
      desktop.addEventListener('change', (event) => {
        if (event.matches) setOpen(false, false);
      });
    }
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    const items = $$('.reveal');
    if (!items.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
    );
    items.forEach((item) => observer.observe(item));
  }

  /* ---------- Ticker pause ---------- */
  function initTicker() {
    const ticker = $('[data-ticker]');
    const button = $('[data-ticker-toggle]');
    if (!ticker || !button) return;
    button.addEventListener('click', () => {
      const paused = ticker.getAttribute('data-paused') === 'true';
      ticker.setAttribute('data-paused', String(!paused));
      button.setAttribute('aria-pressed', String(!paused));
      button.setAttribute('aria-label', paused ? '暫停跑馬燈' : '播放跑馬燈');
    });
  }

  /* ---------- OPSEC stack card ---------- */
  function initIdentityCard() {
    const card = $('[data-id-card]');
    if (!card) return;
    const button = $('[data-id-shuffle]', card);
    const aliasEl = $('[data-id-alias]', card);
    const numberEl = $('[data-id-number]', card);
    const trait1 = $('[data-id-trait-1]', card);
    const trait2 = $('[data-id-trait-2]', card);
    const label = $('[data-id-shuffle-label]', card);
    if (!button || !aliasEl) return;

    const identities = [
      { alias: 'Tor × PGP', number: '7F3A', traits: ['橋接模式', '指紋最小化'] },
      { alias: 'Tails × Signal', number: '4C02', traits: ['唯讀媒介', '端對端加密'] },
      { alias: 'I2P × Age', number: '9B71', traits: ['大蒜路由', '檔案加密'] },
      { alias: 'Mullvad × Tor', number: '2E88', traits: ['雙重跳板', '現金付款'] },
      { alias: 'Qubes × Split-GPG', number: 'D10A', traits: ['隔離網域', '金鑰不落盤'] },
      { alias: 'Arti × Snowflake', number: '6A3F', traits: ['可插拔傳輸', '抗封鎖'] },
      { alias: 'Whonix × Onion', number: '2046', traits: ['閘道隔離', '強制 Tor'] },
      { alias: 'GrapheneOS × Orbot', number: '5520', traits: ['行動匿名', '最小權限'] }
    ];
    let index = 0;

    button.addEventListener('click', () => {
      let next = index;
      while (next === index && identities.length > 1) {
        next = Math.floor(Math.random() * identities.length);
      }
      index = next;
      const identity = identities[index];

      aliasEl.classList.remove('is-shuffling');
      // 強制重繪以重新觸發動畫
      void aliasEl.offsetWidth;
      aliasEl.textContent = identity.alias;
      if (numberEl) numberEl.textContent = identity.number;
      if (trait1) trait1.textContent = identity.traits[0];
      if (trait2) trait2.textContent = identity.traits[1];
      aliasEl.classList.add('is-shuffling');
      if (label) label.textContent = '再換一組配置';
    });
  }

  /* ---------- Copy link + toast ---------- */
  function initCopy() {
    const toast = $('[data-toast]');
    let toastTimer;

    const showToast = (message) => {
      if (!toast) return;
      toast.textContent = message;
      toast.classList.add('is-visible');
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2200);
    };

    const copyText = async (text) => {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      let ok = false;
      try {
        ok = document.execCommand('copy');
      } catch (error) {}
      area.remove();
      return ok;
    };

    $$('[data-copy-link]').forEach((button) => {
      button.addEventListener('click', async () => {
        const url = button.getAttribute('data-copy-url') || window.location.href;
        const textEl = $('span', button);
        const original = textEl ? textEl.textContent : '';
        try {
          const ok = await copyText(url);
          if (!ok) throw new Error('copy failed');
          button.classList.add('is-copied');
          if (textEl) textEl.textContent = '已複製';
          showToast('連結已複製到剪貼簿');
          window.setTimeout(() => {
            button.classList.remove('is-copied');
            if (textEl) textEl.textContent = original;
          }, 2000);
        } catch (error) {
          showToast('複製失敗，請手動複製網址');
        }
      });
    });
  }

  /* ---------- Native share (Web Share API) ---------- */
  function initNativeShare() {
    const buttons = $$('[data-native-share]');
    if (!buttons.length || typeof navigator.share !== 'function') return;
    buttons.forEach((button) => {
      button.hidden = false;
      button.addEventListener('click', async () => {
        const url = button.getAttribute('data-share-url') || window.location.href;
        const title = button.getAttribute('data-share-title') || document.title;
        try {
          await navigator.share({ title, text: title, url });
        } catch (error) {
          // 使用者取消分享時不顯示錯誤
        }
      });
    });
  }

  /* ---------- Table of contents scroll spy ---------- */
  function initTocSpy() {
    const headings = $$('.prose h2[id], .prose h3[id]');
    const links = $$('.toc a[href^="#"]');
    if (!headings.length || !links.length || !('IntersectionObserver' in window)) return;

    const linkById = new Map();
    links.forEach((link) => {
      let id = link.getAttribute('href').slice(1);
      try {
        id = decodeURIComponent(id);
      } catch (error) {}
      linkById.set(id, link);
    });

    const setActive = (id) => {
      links.forEach((link) => link.classList.toggle('is-active', linkById.get(id) === link));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) setActive(visible[0].target.id);
      },
      { rootMargin: '-100px 0px -68% 0px', threshold: 0 }
    );
    headings.forEach((heading) => observer.observe(heading));
  }

  /* ---------- Search page ---------- */
  function initSearch() {
    const root = $('[data-search-page]');
    if (!root) return;
    const form = $('[data-search-form]', root);
    const input = $('[data-search-input]', root);
    const clearButton = $('[data-search-clear]', root);
    const resultsEl = $('[data-search-results]', root);
    const statusEl = $('[data-search-status]', root);
    const countEl = $('[data-search-count]', root);
    if (!input || !resultsEl) return;

    let posts = null;
    let loading = true;
    let failed = false;
    let renderTimer;

    const escapeHTML = (value) =>
      String(value == null ? '' : value).replace(/[&<>"']/g, (character) => {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
      });
    const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    const highlight = (text, terms) => {
      const raw = String(text == null ? '' : text);
      if (!terms.length) return escapeHTML(raw);
      const pattern = new RegExp(terms.map(escapeRegExp).join('|'), 'gi');
      let output = '';
      let lastIndex = 0;
      let match;
      while ((match = pattern.exec(raw)) !== null) {
        if (match[0].length === 0) {
          pattern.lastIndex += 1;
          continue;
        }
        output += escapeHTML(raw.slice(lastIndex, match.index));
        output += `<mark>${escapeHTML(match[0])}</mark>`;
        lastIndex = match.index + match[0].length;
      }
      output += escapeHTML(raw.slice(lastIndex));
      return output;
    };

    const setStatus = (message, countText = '') => {
      if (statusEl) statusEl.textContent = message;
      if (countEl) countEl.textContent = countText;
    };

    const skeleton = () => {
      resultsEl.innerHTML = Array.from({ length: 3 }, () => '<div class="search-skeleton" aria-hidden="true"></div>').join('');
    };

    const showError = () => {
      setStatus('無法載入情報索引');
      resultsEl.innerHTML = `
        <div class="search-empty">
          <span class="search-empty__icon" aria-hidden="true">!</span>
          <h3>情報索引暫時無法載入</h3>
          <p>可能是網路連線問題，或網站仍在部署中。請稍後再試一次。</p>
          <button type="button" class="btn btn--ghost btn--sm" data-search-retry>重新載入</button>
        </div>`;
    };

    const render = () => {
      const query = input.value.trim();
      const terms = query.toLowerCase().split(/\s+/).filter(Boolean);

      if (loading) {
        skeleton();
        setStatus('正在載入情報索引…');
        if (clearButton) clearButton.hidden = !query;
        return;
      }
      if (failed || !posts) {
        showError();
        if (clearButton) clearButton.hidden = !query;
        return;
      }

      const matched = posts
        .map((post) => {
          if (!terms.length) return { post, score: 0 };
          const title = post.title.toLowerCase();
          const categories = (post.categories || []).join(' ').toLowerCase();
          const tags = (post.tags || []).join(' ').toLowerCase();
          const summary = post.summary.toLowerCase();
          const content = post.contentLower;
          const haystack = `${title} ${categories} ${tags} ${summary} ${content} ${post.author.toLowerCase()}`;
          if (!terms.every((term) => haystack.includes(term))) return null;
          let score = 0;
          terms.forEach((term) => {
            if (title.includes(term)) score += 6;
            if (categories.includes(term)) score += 4;
            if (tags.includes(term)) score += 3;
            if (summary.includes(term)) score += 2;
            if (content.includes(term)) score += 1;
          });
          return { post, score };
        })
        .filter(Boolean)
        .sort((a, b) => b.score - a.score || (a.post.date < b.post.date ? 1 : -1))
        .map((item) => item.post);

      if (!matched.length) {
        setStatus(`找不到與「${query}」相關的情報`, '0 篇');
        resultsEl.innerHTML = `
          <div class="search-empty">
            <span class="search-empty__icon" aria-hidden="true">?</span>
            <h3>找不到相關情報</h3>
            <p>試試更短的關鍵字，或換個技術關鍵字，例如「Tor」、「OSINT」、「密碼學」、「供應鏈」或「匿名」。</p>
            <button type="button" class="btn btn--ghost btn--sm" data-search-empty-clear>清除搜尋</button>
          </div>`;
        return;
      }

      setStatus(
        terms.length ? `找到 ${matched.length} 篇與「${query}」相關的情報` : `收錄 ${matched.length} 篇匿名情報`,
        `共 ${matched.length} 篇`
      );
      const termPattern = terms.length ? new RegExp(terms.map(escapeRegExp).join('|'), 'i') : null;
      resultsEl.innerHTML = matched
        .map((post) => {
          const categories = (post.categories || [])
            .map((category) => `<span class="tag tag--accent">${highlight(category, terms)}</span>`)
            .join('');
          let excerpt = post.summary;
          // 若摘要沒有命中關鍵字，從內文擷取鄰近片段，讓使用者知道為何找到這篇
          if (termPattern && !termPattern.test(excerpt)) {
            const body = post.content.replace(/\s+/g, ' ').trim();
            const match = body.match(termPattern);
            if (match && typeof match.index === 'number') {
              const start = Math.max(0, match.index - 30);
              const end = Math.min(body.length, match.index + match[0].length + 66);
              excerpt = `${start > 0 ? '…' : ''}${body.slice(start, end)}${end < body.length ? '…' : ''}`;
            }
          }
          return `
            <a class="search-result" href="${escapeHTML(post.url)}">
              <div class="search-result__top">
                ${categories}
                <span>${escapeHTML(post.date)}</span>
                <span aria-hidden="true">·</span>
                <span>${escapeHTML(post.author)}</span>
              </div>
              <h3>${highlight(post.title, terms)}</h3>
              <p>${highlight(excerpt, terms)}</p>
            </a>`;
        })
        .join('');
    };

    const syncUrl = () => {
      const query = input.value.trim();
      try {
        const url = new URL(window.location.href);
        if (query) url.searchParams.set('q', query);
        else url.searchParams.delete('q');
        window.history.replaceState({}, '', url);
      } catch (error) {}
    };

    const queueRender = (immediate = false) => {
      if (clearButton) clearButton.hidden = !input.value;
      window.clearTimeout(renderTimer);
      if (immediate) {
        render();
        return;
      }
      renderTimer = window.setTimeout(render, 110);
    };

    const load = async () => {
      loading = true;
      failed = false;
      render();
      try {
        const response = await fetch(root.getAttribute('data-index-url') || '/index.json', {
          headers: { Accept: 'application/json' }
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error('Unexpected index format');
        posts = data.map((post) => ({
          title: String(post.title || ''),
          url: String(post.url || '#'),
          summary: String(post.summary || ''),
          date: String(post.date || ''),
          categories: Array.isArray(post.categories) ? post.categories : [],
          tags: Array.isArray(post.tags) ? post.tags : [],
          author: String(post.author || '匿名貢獻者'),
          content: String(post.content || ''),
          contentLower: String(post.content || '').toLowerCase()
        }));
        loading = false;
        render();
      } catch (error) {
        loading = false;
        failed = true;
        render();
      }
    };

    form &&
      form.addEventListener('submit', (event) => {
        event.preventDefault();
        syncUrl();
        queueRender(true);
      });
    input.addEventListener('input', () => {
      syncUrl();
      queueRender();
    });
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        if (input.value) {
          input.value = '';
          syncUrl();
          queueRender(true);
        } else {
          input.blur();
        }
      }
    });
    if (clearButton) {
      clearButton.addEventListener('click', () => {
        input.value = '';
        syncUrl();
        queueRender(true);
        input.focus();
      });
    }
    $$('[data-search-chip]', root).forEach((chip) => {
      chip.addEventListener('click', () => {
        input.value = chip.getAttribute('data-search-chip') || chip.textContent.trim();
        syncUrl();
        queueRender(true);
        input.focus();
      });
    });
    resultsEl.addEventListener('click', (event) => {
      if (event.target.closest('[data-search-retry]')) load();
      if (event.target.closest('[data-search-empty-clear]')) {
        input.value = '';
        syncUrl();
        queueRender(true);
        input.focus();
      }
    });

    // 快捷鍵：/ 或 Ctrl/Cmd + K 聚焦搜尋，避免在輸入框內觸發
    document.addEventListener('keydown', (event) => {
      const target = event.target;
      const typing =
        target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable);
      if ((event.key === '/' && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k')) {
        event.preventDefault();
        input.focus();
        input.select();
      }
    });

    // 初始查詢字串
    try {
      const query = new URLSearchParams(window.location.search).get('q');
      if (query) input.value = query;
    } catch (error) {}
    if (clearButton) clearButton.hidden = !input.value;

    load();
  }

  /* ---------- Giscus comments (optional) ---------- */
  function initGiscus() {
    const mount = $('[data-giscus]');
    if (!mount) return;
    const root = document.documentElement;
    const themeFor = (theme) => (theme === 'light' ? 'light' : 'dark');
    const script = document.createElement('script');
    script.src = 'https://giscus.app/client.js';
    script.async = true;
    script.crossOrigin = 'anonymous';
    const attributes = {
      'data-repo': mount.dataset.repo,
      'data-repo-id': mount.dataset.repoId,
      'data-category': mount.dataset.category,
      'data-category-id': mount.dataset.categoryId,
      'data-mapping': mount.dataset.mapping || 'pathname',
      'data-strict': mount.dataset.strict || '0',
      'data-reactions-enabled': mount.dataset.reactionsEnabled || '1',
      'data-emit-metadata': '0',
      'data-input-position': mount.dataset.inputPosition || 'top',
      'data-theme': themeFor(root.dataset.theme),
      'data-lang': mount.dataset.lang || 'zh-TW',
      'data-loading': 'lazy'
    };
    Object.keys(attributes).forEach((key) => {
      if (attributes[key]) script.setAttribute(key, attributes[key]);
    });
    mount.appendChild(script);

    window.addEventListener('anoy:themechange', (event) => {
      const frame = mount.querySelector('iframe.giscus-frame');
      if (!frame || !frame.contentWindow) return;
      frame.contentWindow.postMessage(
        { giscus: { setConfig: { theme: themeFor(event.detail) } } },
        'https://giscus.app'
      );
    });
  }

  safe(initTheme);
  safe(initScroll);
  safe(initMobileNav);
  safe(initReveal);
  safe(initTicker);
  safe(initIdentityCard);
  safe(initCopy);
  safe(initNativeShare);
  safe(initTocSpy);
  safe(initSearch);
  safe(initGiscus);
})();
