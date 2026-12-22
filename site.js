const page = document.body.dataset.page;
const home = page === 'home';
const grid = document.querySelector('.cards');
const arrow = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" aria-hidden="true"><path d="M2 12h19m-8-8 8 8-8 8"/></svg>';

if (grid) {
  grid.innerHTML = (home ? projects.slice(0, 2) : projects).map(p => `
    <a class="card" href="${home ? 'builds.html#'+p.id : p.url}" id="${p.id}" data-type="${p.category}">
      <div class="cover"><img src="${p.folder+p.photos[0][0]}" alt=""></div>
      <div class="caption"><div><h2>${p.title}</h2>
      <span>${home ? '' : p.category+' · '}${p.photos.length} фото</span></div>${arrow}</div>
    </a>`).join('');
  if (!home) {
    const filters = document.querySelector('.filters');
    for (const type of ['Все', ...new Set(projects.map(p => p.category))]) {
      const btn = document.createElement('button');
      btn.textContent = type;
      btn.setAttribute('aria-pressed', type === 'Все');
      filters.append(btn);
      btn.onclick = () => {
        for (const b of filters.children) b.setAttribute('aria-pressed', b === btn);
        for (const c of grid.children) c.hidden = type !== 'Все' && type !== c.dataset.type;
      };
    }
    const selected = document.getElementById(location.hash.slice(1));
    if (selected?.matches('.card')) selected.focus({preventScroll:true});
  }
} else {
  const p = projects.find(item => item.id === page);
  const builders = (p.builders ?? []).map(name => name.trim()).filter(Boolean);
  const fields = [['Название',p.title],
    [builders.length > 1 ? 'Строители' : 'Строитель', builders.join(', ') || 'Не указан'],
    ['Версия Minecraft',p.version],
    ['Размер',p.size]];
  document.querySelector('#project').innerHTML = `
    <div class="layout"><section aria-label="Галерея">
      <div class="stage">
        <button class="open" aria-label="Развернуть фото"><img alt=""><span>⛶</span></button>
      </div>
      <div class="legend" aria-live="polite"></div>
      <div class="thumbs">${p.photos.map(([file,label]) =>
        `<button title="${label}"><img src="${p.folder+file}" alt="${label}"></button>`).join('')}</div>
    </section>
    <aside><h2>О постройке</h2><p>${p.description}</p>
      <h2>Характеристики</h2><dl>${fields.map(([name]) =>
        `<div><dt>${name}</dt><dd></dd></div>`).join('')}</dl>
      ${p.example ? '<small>Размер указан для примера.</small>' : ''}
    </aside></div>
    <dialog aria-label="Просмотр фотографии"><button class="close" aria-label="Закрыть">×</button>
      <div class="stage"><img alt=""></div><div class="legend" aria-live="polite"></div>
    </dialog>`;
  document.querySelectorAll('#project dd').forEach((el, i) => { el.textContent = fields[i][1]; });
  const dialog = document.querySelector('dialog');
  const thumbs = [...document.querySelectorAll('.thumbs button')];
  let index = 0;
  function show(n) {
    index = (n + thumbs.length) % thumbs.length;
    const [file,label] = p.photos[index];
    document.querySelectorAll('.stage img').forEach(img => {
      img.src = p.folder + file;
      img.alt = label;
    });
    document.querySelectorAll('.legend').forEach(el => {
      el.textContent = label;
      const count = document.createElement('span');
      count.textContent = (index+1)+' / '+thumbs.length;
      el.append(count);
    });
    thumbs.forEach((b,i) => b.setAttribute('aria-pressed', i === index));
  }
  thumbs.forEach((b,i) => b.onclick = () => show(i));
  for (const stage of document.querySelectorAll('.stage')) {
    for (const delta of [-1,1]) {
      const b = document.createElement('button');
      b.className = delta < 0 ? 'prev' : 'next';
      b.setAttribute('aria-label', delta < 0 ? 'Предыдущее фото' : 'Следующее фото');
      b.innerHTML = arrow;
      b.onclick = () => show(index+delta);
      stage.append(b);
    }
    let start;
    stage.ontouchstart = e => { start = e.touches[0]; };
    stage.ontouchend = e => {
      const dx = e.changedTouches[0].clientX-start.clientX;
      const dy = e.changedTouches[0].clientY-start.clientY;
      if (Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)) {
        if(e.cancelable) e.preventDefault();
        show(index+(dx<0 ? 1 : -1));
      }
    };
  }
  document.querySelector('.open').onclick = () => dialog.showModal();
  document.querySelector('.close').onclick = () => dialog.close();
  dialog.onclick = e => { if(e.target === dialog) dialog.close(); };
  document.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowLeft') show(index-1);
    if (e.key === 'ArrowRight') show(index+1);
  });
  show(0);
}
