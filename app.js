import { ERRORS, ROADMAP, SAMPLES, LANGS } from './data.js';

/* ---------- storage آمن (بيشتغل حتى لو localStorage مقفول) ---------- */
const memoryStore = {};
function readStore(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch (e) {
    return key in memoryStore ? memoryStore[key] : fallback;
  }
}
function writeStore(key, value) {
  memoryStore[key] = value;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    /* الوضع الافتراضي: في الذاكرة بس */
  }
}

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const codeBlock = (lines) => esc(Array.isArray(lines) ? lines.join('\n') : lines);

function normalize(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .trim();
}

function scoreErrors(text) {
  const s = normalize(text);
  return ERRORS.map((err) => {
    let score = 0;
    err.patterns.forEach((p) => {
      if (p.test(text) || p.test(s)) score += 10;
    });
    err.keywords.forEach((k) => {
      if (s.includes(k.toLowerCase())) score += 3;
    });
    return { err, score };
  }).sort((a, b) => b.score - a.score);
}

/* ---------- التطبيق ---------- */
export function mountApp(root, options) {
  const opts = options || {};
  const state = {
    view: 'explain',
    query: '',
    code: '',
    result: null,
    saved: readStore('cd_saved', []),
    done: readStore('cd_roadmap', []),
    theme: readStore('cd_theme', 'dark'),
    libFilter: 'all',
    libSearch: ''
  };

  root.classList.add('cd-app');
  root.setAttribute('data-theme', state.theme);
  root.setAttribute('dir', 'rtl');

  root.innerHTML = `
    <div class="cd-shell">
      <header class="cd-header">
        <div class="cd-brand">
          <span class="cd-logo" aria-hidden="true">&gt;_</span>
          <span class="cd-brand-text">
            <strong>كود دكتور</strong>
            <small>اشرح خطأك بالعربي، واعرف تحلّه</small>
          </span>
        </div>
        <div class="cd-header-actions">
          <button type="button" class="cd-icon-btn" id="cd-theme" title="تبديل الوضع الليلي">${state.theme === 'dark' ? '☀︎' : '☾'}</button>
        </div>
      </header>

      <nav class="cd-tabs" role="tablist">
        <button type="button" class="cd-tab" data-view="explain" role="tab">اشرح خطأك</button>
        <button type="button" class="cd-tab" data-view="library" role="tab">المكتبة</button>
        <button type="button" class="cd-tab" data-view="roadmap" role="tab">خطة التعلم</button>
        <button type="button" class="cd-tab" data-view="saved" role="tab">محفوظات <span class="cd-count" id="cd-saved-count">0</span></button>
      </nav>

      <main class="cd-main">
        <section class="cd-view" data-panel="explain">
          <div class="cd-hero">
            <h1>الصق رسالة الخطأ… وأنا أشرحهالك</h1>
            <p>مش لازم تفهم إنجليزي ولا تدوّر ساعات على جوجل. حط رسالة الخطأ، واقرأ معناها وأسبابها وحلها بكود شغال.</p>
          </div>

          <div class="cd-card cd-input-card">
            <label class="cd-label" for="cd-error">رسالة الخطأ</label>
            <textarea id="cd-error" class="cd-textarea" rows="4" dir="auto"
              placeholder="مثال: TypeError: Cannot read properties of undefined (reading 'name')"></textarea>

            <details class="cd-details">
              <summary>ضيف الكود اللي بيحصل فيه الخطأ (اختياري)</summary>
              <textarea id="cd-code" class="cd-textarea cd-code-input" rows="6" dir="ltr" spellcheck="false"
                placeholder="console.log(user.name)"></textarea>
            </details>

            <div class="cd-row">
              <button type="button" class="cd-btn cd-btn-primary" id="cd-run">اشرحلي الخطأ</button>
              <button type="button" class="cd-btn" id="cd-clear">مسح</button>
            </div>

            <div class="cd-samples">
              <span class="cd-samples-label">جرّب مثال:</span>
              <div class="cd-chips" id="cd-samples"></div>
            </div>
          </div>

          <div id="cd-result" class="cd-result"></div>
        </section>

        <section class="cd-view" data-panel="library" hidden>
          <div class="cd-hero cd-hero-sm">
            <h1>مكتبة الأخطاء</h1>
            <p>${ERRORS.length} خطأ شائع في JavaScript و Python و HTML/CSS، بشرح عربي وحل جاهز.</p>
          </div>
          <div class="cd-card cd-lib-controls">
            <input type="search" id="cd-lib-search" class="cd-input" placeholder="دوّر باسم الخطأ أو الكلمة…" dir="auto">
            <div class="cd-chips" id="cd-lib-filters"></div>
          </div>
          <div id="cd-lib-list" class="cd-lib-list"></div>
        </section>

        <section class="cd-view" data-panel="roadmap" hidden>
          <div class="cd-hero cd-hero-sm">
            <h1>خطة التعلم للمبتدئين</h1>
            <p>مسار مرتب من الصفر لحد أول مشروع منشور. علّم على اللي خلّصته، والتقدم بيتحفظ تلقائياً.</p>
          </div>
          <div class="cd-card cd-progress-card">
            <div class="cd-progress-head">
              <span>تقدمك</span>
              <strong id="cd-progress-label">0%</strong>
            </div>
            <div class="cd-progress"><span id="cd-progress-bar" style="width:0%"></span></div>
          </div>
          <div id="cd-roadmap" class="cd-roadmap"></div>
        </section>

        <section class="cd-view" data-panel="saved" hidden>
          <div class="cd-hero cd-hero-sm">
            <h1>الأخطاء المحفوظة</h1>
            <p>الأخطاء اللي حفظتها بترجع لها في أي وقت. محفوظة على جهازك بس.</p>
          </div>
          <div id="cd-saved-list" class="cd-saved-list"></div>
        </section>
      </main>

      <footer class="cd-footer">
        <span>كود دكتور — مشروع مفتوح للمبتدئين</span>
        <span class="cd-footer-dot">•</span>
        <span id="cd-footer-count">${ERRORS.length} خطأ مشروح</span>
      </footer>
    </div>
  `;

  const $ = (sel) => root.querySelector(sel);
  const $$ = (sel) => Array.from(root.querySelectorAll(sel));

  /* ---------- تنقل ---------- */
  function setView(view) {
    state.view = view;
    $$('.cd-tab').forEach((b) => b.classList.toggle('is-active', b.dataset.view === view));
    $$('.cd-view').forEach((p) => {
      p.hidden = p.dataset.panel !== view;
    });
    try {
      if (view !== 'explain') history.replaceState(null, '', '#' + view);
      else history.replaceState(null, '', location.pathname + location.search);
    } catch (e) {
      /* ignore */
    }
  }

  $$('.cd-tab').forEach((btn) => {
    btn.addEventListener('click', () => setView(btn.dataset.view));
  });

  /* ---------- ثيم ---------- */
  function setTheme(theme) {
    state.theme = theme;
    root.setAttribute('data-theme', theme);
    $('#cd-theme').textContent = theme === 'dark' ? '☀︎' : '☾';
    writeStore('cd_theme', theme);
  }
  $('#cd-theme').addEventListener('click', () => setTheme(state.theme === 'dark' ? 'light' : 'dark'));

  /* ---------- أمثلة ---------- */
  $('#cd-samples').innerHTML = SAMPLES.map(
    (s, i) => `<button type="button" class="cd-chip" data-sample="${i}">${esc(s.label)}</button>`
  ).join('');
  $('#cd-samples').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-sample]');
    if (!btn) return;
    const sample = SAMPLES[Number(btn.dataset.sample)];
    $('#cd-error').value = sample.text;
    run();
  });

  /* ---------- شرح ---------- */
  function run() {
    const text = $('#cd-error').value;
    const code = $('#cd-code').value;
    state.query = text;
    state.code = code;
    if (!text.trim() && !code.trim()) {
      $('#cd-result').innerHTML = `<div class="cd-card cd-empty">
        <strong>محتاج رسالة الخطأ الأول</strong>
        <p>الصق الرسالة اللي ظهرتلك في الـ Console أو في التيرمنال، أو اختار مثال من فوق.</p>
      </div>`;
      return;
    }
    const ranked = scoreErrors(text + ' ' + code);
    const best = ranked[0];
    if (!best || best.score < 8) {
      const near = ranked.filter((r) => r.score > 0).slice(0, 3);
      $('#cd-result').innerHTML = `<div class="cd-card cd-empty">
        <strong>معرفتش أحدد الخطأ ده بالظبط</strong>
        <p>جرّب تلصق أول سطر من رسالة الخطأ زي ما هو (مثلاً <code>TypeError: ...</code>)، أو شوف أقرب حاجات في المكتبة.</p>
        ${near.length ? `<div class="cd-near">${near.map((n) => `<button type="button" class="cd-chip" data-open="${n.err.id}">${esc(n.err.title)}</button>`).join('')}</div>` : ''}
        <button type="button" class="cd-btn" data-view-link="library">افتح مكتبة الأخطاء</button>
      </div>`;
      bindResultActions();
      return;
    }
    state.result = best.err;
    renderResult(best.err, ranked.slice(1, 3).filter((r) => r.score > 0).map((r) => r.err));
  }

  function renderResult(err, related) {
    const lang = LANGS[err.lang];
    $('#cd-result').innerHTML = `
      <article class="cd-card cd-explanation">
        <div class="cd-explanation-head">
          <div>
            <div class="cd-badges">
              <span class="cd-badge" style="--badge-color:${lang.color}">${lang.label}</span>
              <span class="cd-badge cd-badge-muted">${esc(err.signature)}</span>
            </div>
            <h2>${esc(err.title)}</h2>
          </div>
          <button type="button" class="cd-btn cd-btn-ghost" data-save="${err.id}">احفظ الخطأ</button>
        </div>

        <section class="cd-block">
          <h3>المعنى ببساطة</h3>
          <p class="cd-lead">${esc(err.simple)}</p>
        </section>

        <section class="cd-block">
          <h3>أسباب شائعة</h3>
          <ul class="cd-list cd-list-reasons">${err.causes.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>
        </section>

        <section class="cd-block">
          <h3>الحل خطوة بخطوة</h3>
          <ol class="cd-list cd-list-fixes">${err.fixes.map((f) => `<li>${esc(f)}</li>`).join('')}</ol>
        </section>

        <section class="cd-block">
          <h3>كود غلط وكود صح</h3>
          <div class="cd-code-grid">
            <div class="cd-code-card is-bad">
              <div class="cd-code-head"><span>غلط</span><button type="button" class="cd-copy" data-copy="bad">نسخ</button></div>
              <pre dir="ltr"><code>${codeBlock(err.bad)}</code></pre>
            </div>
            <div class="cd-code-card is-good">
              <div class="cd-code-head"><span>صح</span><button type="button" class="cd-copy" data-copy="good">نسخ</button></div>
              <pre dir="ltr"><code>${codeBlock(err.good)}</code></pre>
            </div>
          </div>
        </section>

        ${err.tip ? `<div class="cd-tip"><strong>نصيحة</strong><p>${esc(err.tip)}</p></div>` : ''}

        ${related.length ? `<section class="cd-block">
          <h3>أخطاء قريبة من دي</h3>
          <div class="cd-chips">${related.map((r) => `<button type="button" class="cd-chip" data-open="${r.id}">${esc(r.title)}</button>`).join('')}</div>
        </section>` : ''}
      </article>
    `;
    bindResultActions();
  }

  function bindResultActions() {
    $$('[data-open]').forEach((b) => {
      b.onclick = () => openError(b.dataset.open);
    });
    $$('[data-save]').forEach((b) => {
      b.onclick = () => saveError(b.dataset.save);
    });
    $$('[data-view-link]').forEach((b) => {
      b.onclick = () => setView(b.dataset.viewLink);
    });
    $$('[data-copy]').forEach((b) => {
      b.onclick = () => {
        const err = state.result;
        if (!err) return;
        const lines = b.dataset.copy === 'bad' ? err.bad : err.good;
        copyText(Array.isArray(lines) ? lines.join('\n') : lines, b);
      };
    });
  }

  function copyText(text, btn) {
    const done = () => {
      const old = btn.textContent;
      btn.textContent = 'تم النسخ';
      setTimeout(() => {
        btn.textContent = old;
      }, 1400);
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => selectFallback());
        return;
      }
    } catch (e) {
      /* fallthrough */
    }
    selectFallback();

    function selectFallback() {
      try {
        const range = document.createRange();
        const pre = btn.closest('.cd-code-card').querySelector('code');
        range.selectNodeContents(pre);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
        btn.textContent = 'حدد الكود — اضغط Ctrl+C';
      } catch (e) {
        btn.textContent = 'مش متاح';
      }
    }
  }

  function openError(id) {
    const err = ERRORS.find((e) => e.id === id);
    if (!err) return;
    state.result = err;
    setView('explain');
    $('#cd-error').value = err.signature;
    renderResult(err, []);
    const res = $('#cd-result');
    if (res && res.scrollIntoView) res.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- حفظ ---------- */
  function saveError(id) {
    const err = ERRORS.find((e) => e.id === id);
    if (!err) return;
    if (state.saved.some((s) => s.id === id)) {
      toast('الخطأ ده محفوظ عندك بالفعل');
      return;
    }
    state.saved = [{ id, title: err.title, signature: err.signature, at: Date.now() }, ...state.saved];
    writeStore('cd_saved', state.saved);
    renderSaved();
    toast('اتحفظ في المحفوظات');
  }

  function renderSaved() {
    $('#cd-saved-count').textContent = String(state.saved.length);
    const box = $('#cd-saved-list');
    if (!state.saved.length) {
      box.innerHTML = `<div class="cd-card cd-empty">
        <strong>مفيش أخطاء محفوظة لسه</strong>
        <p>لما تلاقي خطأ مهم، اضغط "احفظ الخطأ" وهتلاقيه هنا.</p>
        <button type="button" class="cd-btn" data-view-link="explain">اشرح خطأ</button>
      </div>`;
      bindResultActions();
      return;
    }
    box.innerHTML = state.saved
      .map(
        (s) => `<div class="cd-card cd-saved-item">
          <div class="cd-saved-text">
            <strong>${esc(s.title)}</strong>
            <code dir="ltr">${esc(s.signature)}</code>
          </div>
          <div class="cd-saved-actions">
            <button type="button" class="cd-btn cd-btn-ghost" data-open="${esc(s.id)}">افتح</button>
            <button type="button" class="cd-icon-btn cd-del" data-del="${esc(s.id)}" title="حذف">✕</button>
          </div>
        </div>`
      )
      .join('');
    bindResultActions();
    $$('[data-del]').forEach((b) => {
      b.onclick = () => {
        state.saved = state.saved.filter((s) => s.id !== b.dataset.del);
        writeStore('cd_saved', state.saved);
        renderSaved();
      };
    });
  }

  /* ---------- مكتبة ---------- */
  const filters = [{ id: 'all', label: 'الكل' }, ...Object.keys(LANGS).map((k) => ({ id: k, label: LANGS[k].label }))];
  $('#cd-lib-filters').innerHTML = filters
    .map((f) => `<button type="button" class="cd-chip ${f.id === 'all' ? 'is-active' : ''}" data-filter="${f.id}">${esc(f.label)}</button>`)
    .join('');

  function renderLibrary() {
    const q = normalize(state.libSearch);
    const list = ERRORS.filter((e) => state.libFilter === 'all' || e.lang === state.libFilter).filter((e) => {
      if (!q) return true;
      return normalize(e.title + ' ' + e.signature + ' ' + e.simple).includes(q);
    });
    const box = $('#cd-lib-list');
    if (!list.length) {
      box.innerHTML = `<div class="cd-card cd-empty"><strong>مفيش نتايج</strong><p>جرّب كلمة تانية أو اختار لغة مختلفة.</p></div>`;
      return;
    }
    box.innerHTML = list
      .map(
        (e) => `<button type="button" class="cd-card cd-lib-item" data-open="${e.id}">
          <span class="cd-lib-lang" style="--badge-color:${LANGS[e.lang].color}">${LANGS[e.lang].label}</span>
          <span class="cd-lib-title">${esc(e.title)}</span>
          <code class="cd-lib-sig" dir="ltr">${esc(e.signature)}</code>
        </button>`
      )
      .join('');
    bindResultActions();
  }

  $('#cd-lib-search').addEventListener('input', (e) => {
    state.libSearch = e.target.value;
    renderLibrary();
  });
  $('#cd-lib-filters').addEventListener('click', (e) => {
    const b = e.target.closest('[data-filter]');
    if (!b) return;
    state.libFilter = b.dataset.filter;
    $$('#cd-lib-filters .cd-chip').forEach((c) => c.classList.toggle('is-active', c === b));
    renderLibrary();
  });

  /* ---------- خطة التعلم ---------- */
  const totalItems = ROADMAP.reduce((n, s) => n + s.items.length, 0);

  function renderRoadmap() {
    $('#cd-roadmap').innerHTML = ROADMAP.map(
      (stage) => `<section class="cd-card cd-stage">
        <div class="cd-stage-head">
          <h3>${esc(stage.title)}</h3>
          <span class="cd-stage-count">${stage.items.filter((i) => state.done.includes(i.id)).length}/${stage.items.length}</span>
        </div>
        <p class="cd-stage-note">${esc(stage.note)}</p>
        <ul class="cd-check-list">
          ${stage.items
            .map(
              (item) => `<li>
                <label class="cd-check ${state.done.includes(item.id) ? 'is-done' : ''}">
                  <input type="checkbox" data-item="${item.id}" ${state.done.includes(item.id) ? 'checked' : ''}>
                  <span>${esc(item.title)}</span>
                </label>
              </li>`
            )
            .join('')}
        </ul>
      </section>`
    ).join('');
    $$('[data-item]').forEach((cb) => {
      cb.onchange = () => {
        const id = cb.dataset.item;
        state.done = cb.checked ? [...new Set([...state.done, id])] : state.done.filter((d) => d !== id);
        writeStore('cd_roadmap', state.done);
        cb.closest('.cd-check').classList.toggle('is-done', cb.checked);
        updateProgress();
      };
    });
    updateProgress();
  }

  function updateProgress() {
    const pct = totalItems ? Math.round((state.done.filter((d) => d.startsWith('s')).length / totalItems) * 100) : 0;
    const clamped = Math.min(100, pct);
    $('#cd-progress-bar').style.width = clamped + '%';
    $('#cd-progress-label').textContent = clamped + '%';
  }

  /* ---------- توست ---------- */
  let toastTimer = null;
  function toast(msg) {
    let el = $('.cd-toast');
    if (!el) {
      el = document.createElement('div');
      el.className = 'cd-toast';
      root.querySelector('.cd-shell').appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 1800);
  }

  /* ---------- ربط ---------- */
  $('#cd-run').addEventListener('click', run);
  $('#cd-clear').addEventListener('click', () => {
    $('#cd-error').value = '';
    $('#cd-code').value = '';
    $('#cd-result').innerHTML = '';
    state.result = null;
  });
  $('#cd-error').addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') run();
  });

  /* ---------- الحالة الابتدائية ---------- */
  renderLibrary();
  renderRoadmap();
  renderSaved();

  const params = new URLSearchParams(location.search);
  if (params.get('theme') === 'light' || params.get('theme') === 'dark') {
    setTheme(params.get('theme'));
  }

  const hash = (location.hash || '').replace('#', '');
  const initialView = ['explain', 'library', 'roadmap', 'saved'].includes(hash) ? hash : 'explain';
  setView(initialView);

  if (opts.demo) {
    const err = ERRORS.find((e) => e.id === opts.demo);
    if (err) {
      setView('explain');
      $('#cd-error').value = err.signature;
      state.result = err;
      renderResult(err, []);
    }
  }

  return function unmount() {
    root.innerHTML = '';
  };
}
