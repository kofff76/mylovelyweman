(() => {
  const data = window.BOOK_SITE;
  const chaptersRoot = document.getElementById('chapters');
  const tocGrid = document.getElementById('tocGrid');
  const langButtons = [...document.querySelectorAll('.lang')];
  const supported = ['nl','ru','en'];
  const stored = localStorage.getItem('bookLang');
  let lang = supported.includes(stored) ? stored : 'nl';

  const sections = data.sections.filter(s => s.id !== 'cover');
  const cover = data.sections.find(s => s.id === 'cover');

  function esc(s){return String(s || '').replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));}
  function paragraphsHTML(paras){return (paras || []).map(p => `<p>${esc(p)}</p>`).join('');}

  function renderStaticText(){
    document.documentElement.lang = lang;
    document.title = `${data.meta[lang].title} — Monic`;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if(data.meta[lang][key]) el.textContent = data.meta[lang][key];
    });
    document.querySelector('[data-cover="kicker"]').textContent = data.meta[lang].heroNote;
    document.querySelector('[data-cover="title"]').textContent = cover[lang].title;
    document.querySelector('[data-cover="subtitle"]').textContent = cover[lang].subtitle || data.meta[lang].subtitle;
    document.querySelector('[data-cover="intro"]').textContent = (cover[lang].paragraphs || [])[0] || '';
    document.getElementById('readBook').textContent = data.meta[lang].read;
  }

  function renderToc(){
    tocGrid.innerHTML = sections.map((s, i) => {
      const t = s[lang];
      return `<a class="toc-card" href="#${s.id}"><span>${esc(t.kicker || '')}</span><strong>${esc(t.title)}</strong><small>${esc(t.subtitle || '')}</small></a>`;
    }).join('');
  }

  function renderChapters(){
    chaptersRoot.innerHTML = sections.map((s, i) => {
      const t = s[lang];
      const paper = ['bg-canal-dawn.webp','bg-cafe.webp','bg-home.webp','bg-music.webp','bg-flowers.webp','bg-winter.webp'][i % 6];
      const next = sections[i+1]?.id || 'cover';
      const nextLabel = i === sections.length - 1 ? data.meta[lang].toc : data.meta[lang].next;
      return `<article class="chapter" id="${s.id}">
        <section class="chapter-hero">
          <div class="chapter-bg" style="background-image:url('assets/${s.hero}')"></div>
          <div class="hero-text">
            <p class="chapter-kicker">${esc(t.kicker || '')}</p>
            <h2 class="chapter-title">${esc(t.title)}</h2>
            <p class="chapter-sub">${esc(t.subtitle || '')}</p>
          </div>
        </section>
        <section class="chapter-text-wrap">
          <div class="paper-bg" style="background-image:url('assets/${paper}')"></div>
          <div class="chapter-text">
            ${paragraphsHTML(t.paragraphs)}
            <div class="chapter-actions">
              <a href="#toc">${esc(data.meta[lang].back)}</a>
              <a href="#${next}">${esc(nextLabel)}</a>
            </div>
          </div>
        </section>
      </article>`;
    }).join('');
  }

  function setLang(nextLang){
    lang = nextLang;
    localStorage.setItem('bookLang', lang);
    langButtons.forEach(b => b.classList.toggle('is-active', b.dataset.lang === lang));
    renderStaticText();
    renderToc();
    renderChapters();
  }

  document.getElementById('readBook').addEventListener('click', () => {
    document.getElementById('toc').scrollIntoView({behavior:'smooth', block:'start'});
  });
  langButtons.forEach(btn => btn.addEventListener('click', () => setLang(btn.dataset.lang)));
  setLang(lang);
})();
