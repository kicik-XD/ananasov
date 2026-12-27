const data = window.MYSOFTWARE_DATA;
const app = document.getElementById('app');
const body = document.body;
const toast = document.getElementById('toast');
const toastText = document.getElementById('toastText');
let toastTimer;

function showToast(message) {
  toastText.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function icon(name) {
  return `<svg><use href="#i-${name}"/></svg>`;
}

function buildCard(build) {
  const favorite = getFavorites().includes(build.id);
  const downloadAction = build.officialUrl
    ? `<a class="filled-button" href="${build.officialUrl}" target="_blank" rel="noopener noreferrer" aria-label="Открыть официальный сайт Microsoft">${icon('arrow')} Microsoft</a>`
    : `<button class="filled-button download-action" data-name="${build.name}">${icon('download')} Скачать</button>`;
  return `<article class="product-card build-card reveal">
    <div class="build-cover ${build.accent}${build.screenshot?' has-cover-image':''}">
      ${build.screenshot?`<img class="build-cover-image" src="${build.screenshot}" alt="">`:''}
      <div class="cover-top"><button class="favorite-button ${favorite?'active':''}" data-favorite="${build.id}" aria-label="В избранное">${icon('heart')}</button></div>
      <div class="cover-title"><small>${build.category}</small><strong>${build.name}</strong></div>
    </div>
    <div class="build-body">
      <div class="meta-row"><span class="meta-chip">${build.version}</span><span class="meta-chip">${build.size}</span></div>
      <h3>${build.type}</h3>
      <p>${build.description}</p>
      <div class="card-actions">
        <a class="soft-button" href="#/build/${build.id}">Подробнее ${icon('chevron')}</a>
        ${downloadAction}
      </div>
    </div>
  </article>`;
}

function appCard(item) {
  const favorite = getFavorites().includes(item.id);
  return `<article class="product-card software-card reveal">
    <div class="app-icon">${icon(item.accent === 'green' ? 'shield' : item.accent === 'blue' ? 'grid' : item.accent === 'violet' ? 'clock' : 'spark')}</div>
    <div class="cover-top" style="right:20px;top:20px;left:auto"><button class="favorite-button ${favorite?'active':''}" data-favorite="${item.id}" aria-label="В избранное">${icon('heart')}</button></div>
    <div class="app-footer">
      <div><h3>${item.name}</h3><p>${item.version} · ${item.size}</p></div>
      <a class="round-arrow" href="#/software/${item.id}" aria-label="Подробнее">${icon('chevron')}</a>
    </div>
  </article>`;
}

function homePage() {
  return `<section class="hero">
    <div class="hero-copy reveal">
      <p class="eyebrow"><span></span> Авторская программная экосистема</p>
      <h1>Технологии.<em>Созданные с идеей.</em></h1>
      <p class="hero-lead">Авторские сборки Windows и собственные программы. Всё необходимое для комфортной работы за компьютером.</p>
      <div class="hero-actions">
        <a class="filled-button" href="#/windows">Смотреть сборки Windows ${icon('arrow')}</a>
        <a class="outline-button" href="#/software">Мои программы ${icon('grid')}</a>
      </div>
    </div>
    <div class="hero-art reveal">
      <div class="hero-orb one"></div><div class="hero-orb two"></div>
      <div class="ecosystem-card">
        <div class="ecosystem-head"><div class="ecosystem-status"><span></span> ЭКОСИСТЕМА В РАЗВИТИИ</div><span>2026</span></div>
        <div class="ecosystem-body">
          <div class="product-orb"><span style="position:absolute;left:20px;top:20px;font-size:10px;font-weight:800">WINDOWS</span><strong>Сборки<br/>скоро</strong></div>
          <div class="mini-stack"><div class="mini-product"><span>ПРОГРАММЫ</span>${icon('spark')}</div><div class="mini-product"><span>СКОРО</span>${icon('grid')}</div></div>
        </div>
      </div>
    </div>
  </section>
  <section class="section">
    <div class="section-heading reveal"><div><p class="section-kicker">Популярные сборки</p><h2>Windows. В твоём стиле.</h2></div><a class="text-link" href="#/windows">Все сборки ${icon('arrow')}</a></div>
    <div class="bento-grid">${data.builds.length?data.builds.slice(0,3).map(buildCard).join(''):`<div class="empty-state"><div>${icon('windows')}<h3>Сборок пока нет</h3><p>Новые релизы появятся здесь.</p></div></div>`}</div>
  </section>
  <section class="section">
    <div class="section-heading reveal"><div><p class="section-kicker">Последние программы</p><h2>Инструменты, которые помогают.</h2></div><a class="text-link" href="#/software">Все программы ${icon('arrow')}</a></div>
    <div class="bento-grid">${data.software.length?data.software.slice(0,3).map(appCard).join(''):`<div class="empty-state"><div>${icon('app')}<h3>Программ пока нет</h3><p>Новые приложения появятся здесь.</p></div></div>`}</div>
  </section>
  <section class="section">
    <div class="section-heading reveal"><div><p class="section-kicker">Почему ananasov</p><h2>Продумано до мелочей.</h2></div></div>
    <div class="advantages-grid">
      <article class="advantage-card featured reveal"><div class="advantage-icon">${icon('spark')}</div><h3>Единая визуальная система</h3><p>Сборки и приложения следуют одной логике, типографике и стилю интерфейса.</p></article>
      <article class="advantage-card reveal"><div class="advantage-icon">${icon('shield')}</div><h3>Контроль и безопасность</h3><p>Понятные действия, контрольные суммы и прозрачная работа с данными.</p></article>
      <article class="advantage-card reveal"><div class="advantage-icon">${icon('monitor')}</div><h3>Оптимизация для Windows</h3><p>Готовые решения под конкретные сценарии работы и устройства.</p></article>
    </div>
  </section>
  <section class="section">
    <div class="stats-strip reveal">
      <div class="stat"><strong>${data.builds.length}</strong><span>Авторских сборок</span></div>
      <div class="stat"><strong>${data.software.length}</strong><span>Собственных приложений</span></div>
      <div class="stat"><strong>0</strong><span>Релизов сейчас</span></div>
      <div class="stat"><strong>2026</strong><span>Активная разработка</span></div>
    </div>
  </section>
  <section class="closing-banner reveal">
    <div class="closing-copy"><p class="section-kicker" style="color:rgba(255,255,255,.7)">Начать с комфортом</p><h2>Ваш Windows. Ваши правила.</h2><p>Выберите готовую сборку или соберите своё рабочее окружение из авторских приложений.</p><a class="outline-button" href="#/windows">Перейти в каталог ${icon('arrow')}</a></div>
    <div class="closing-art"><span></span><span></span><span></span></div>
  </section>`;
}

function windowsPage() {
  return `<section class="page">
    <div class="catalog-head reveal"><div><p class="section-kicker">Каталог сборок</p><h1>Windows</h1><p>Авторские сборки и релизы Windows.</p></div></div>
    <div class="catalog-toolbar reveal">
      <div class="filter-scroll" id="buildFilters">
        <button class="filter-button active" data-filter="Все">Все сборки</button>
      </div>
      <select class="sort-select" id="buildSort" aria-label="Сортировка"><option value="date">По обновлению</option><option value="name">По названию</option><option value="size">По размеру</option></select>
    </div>
    <div class="catalog-grid" id="buildGrid">${data.builds.length?data.builds.map(buildCard).join(''):`<div class="empty-state"><div>${icon('windows')}<h3>Сборок пока нет</h3><p>Новые релизы появятся здесь.</p></div></div>`}</div>
  </section>`;
}

function softwarePage() {
  return `<section class="page">
    <div class="catalog-head reveal"><div><p class="section-kicker">Авторские приложения</p><h1>Программы</h1><p>Утилиты и инструменты для системной работы, продуктивности и настройки Windows.</p></div></div>
    <div class="catalog-toolbar reveal">
      <div class="filter-scroll" id="softwareFilters">
        <button class="filter-button active" data-filter="Все">Все программы</button>
      </div>
      <select class="sort-select" id="softwareSort" aria-label="Сортировка"><option value="date">По обновлению</option><option value="name">По названию</option><option value="size">По размеру</option></select>
    </div>
    <div class="catalog-grid" id="softwareGrid">${data.software.length?data.software.map(appCard).join(''):`<div class="empty-state"><div>${icon('app')}<h3>Программ пока нет</h3><p>Новые приложения появятся здесь.</p></div></div>`}</div>
  </section>`;
}

function buildDetail(build) {
  const image = build.screenshot
    ? `<img class="detail-cover-image" src="${build.screenshot}" alt="Скриншот Windows 10 Pro, версия 2004, сборка ОС 19041.1">`
    : '';
  const metadata = build.osBuild
    ? `<div class="detail-meta"><div><small>Версия</small><strong>${build.version}</strong></div><div><small>Сборка ОС</small><strong>${build.osBuild}</strong></div><div><small>Размер ISO</small><strong>${build.size}</strong></div><div><small>SHA-256</small><strong>${build.sha256||'Не указано'}</strong></div></div>`
    : `<div class="detail-meta"><div><small>Дата обновления</small><strong>${build.date}</strong></div><div><small>Размер ISO</small><strong>${build.size}</strong></div><div><small>Поддержка</small><strong>${build.support}</strong></div><div><small>Категория</small><strong>${build.category}</strong></div></div>`;
  const download = build.officialUrl
    ? `<a class="download-button" href="${build.officialUrl}" target="_blank" rel="noopener noreferrer">${icon('arrow')} Официальный сайт Microsoft</a><p class="download-note">ISO ananasovOS на этом сайте не размещён. Для получения Windows 10 перейдите на сайт Microsoft.</p>`
    : `<button class="download-button download-action" data-name="${build.name}">${icon('download')} Скачать сборку</button>`;
  const checksum = build.sha256
    ? `<div class="sha-row"><code>${build.sha256}</code><button class="copy-sha" data-sha="${build.sha256}" aria-label="Копировать SHA-256">${icon('copy')}</button></div>`
    : '';
  const details = build.confirmedDetails
    ? `<div class="detail-columns">${detailSection('Подтверждено скриншотом',build.confirmedDetails)}${detailSection('Не указано',build.unknownDetails)}${detailSection('Загрузка', ['ISO ananasovOS не размещён на сайте.', 'Для скачивания Windows 10 используйте официальный сайт Microsoft.'])}</div>`
    : `<div class="detail-columns">${detailSection('Системные требования', build.requirements)}${detailSection('Что изменилось', build.changes)}${detailSection('Особенности сборки', build.features)}</div>`;
  const gallery = build.screenshot
    ? `<section class="screenshot-gallery"><div class="section-heading"><div><p class="section-kicker">Галерея</p><h2>Скриншот системы</h2></div></div><figure class="build-screenshot"><img src="${build.screenshot}" alt="Сведения о Windows 10 Pro: версия 2004, сборка ОС 19041.1"><figcaption>Информация о системе, представленная в пользовательском скриншоте.</figcaption></figure></section>`
    : '';
  return `<section class="detail-hero">
    <div class="breadcrumbs reveal"><a href="#/">Главная</a>${icon('chevron')}<a href="#/windows">Windows</a>${icon('chevron')}<span>${build.name}</span></div>
    <div class="detail-layout reveal">
      <div class="detail-cover ${build.accent}${build.screenshot?' has-cover-image':''}">${image}<div class="cover-top" style="left:38px;right:38px"><button class="favorite-button ${getFavorites().includes(build.id)?'active':''}" data-favorite="${build.id}" aria-label="В избранное">${icon('heart')}</button></div><div class="detail-cover-content"><h1>${build.name}</h1><p>${build.description}</p></div></div>
      <aside class="detail-panel">
        <div class="status-row"><strong>${build.type}</strong><span class="status-pill${build.officialUrl?' status-unavailable':''}"><span></span>${build.status}</span></div>
        ${metadata}
        ${download}
        ${checksum}
      </aside>
    </div>
  </section>
  <section class="detail-content">
    ${details}
    ${gallery}
  </section>`;
}

function softwareDetail(item) {
  return `<section class="detail-hero">
    <div class="breadcrumbs reveal"><a href="#/">Главная</a>${icon('chevron')}<a href="#/software">Программы</a>${icon('chevron')}<span>${item.name}</span></div>
    <div class="detail-layout reveal">
      <div class="detail-cover ${item.accent}"><div class="cover-top" style="left:38px;right:38px"><button class="favorite-button ${getFavorites().includes(item.id)?'active':''}" data-favorite="${item.id}" aria-label="В избранное">${icon('heart')}</button></div><div class="detail-cover-content"><h1>${item.name}</h1><p>${item.description}</p></div></div>
      <aside class="detail-panel"><div class="status-row"><strong>${item.version}</strong><span class="status-pill"><span></span>Доступна</span></div><div class="detail-meta"><div><small>Размер</small><strong>${item.size}</strong></div><div><small>Совместимость</small><strong>${item.compatibility}</strong></div><div><small>Обновление</small><strong>${item.date}</strong></div><div><small>Тип</small><strong>${item.type}</strong></div></div><button class="download-button download-action" data-name="${item.name}">${icon('download')} Скачать приложение</button></aside>
    </div>
  </section>
  <section class="detail-content">
    <div class="detail-columns">${detailSection('Возможности',item.capabilities)}${detailSection('Системные требования',item.requirements)}<article class="detail-section"><h2>История версий</h2><div class="version-list">${item.versions.map(v=>`<div class="version-row"><strong>${v[0]}</strong><span>${v[1]}</span></div>`).join('')}</div></article></div>
    <div class="section-heading" style="margin-top:44px"><div><p class="section-kicker">Интерфейс</p><h2>Скриншоты приложения</h2></div></div><div class="screenshot-strip"><div class="screenshot"></div><div class="screenshot"></div><div class="screenshot"></div></div>
  </section>`;
}

function detailSection(title, items) {
  return `<article class="detail-section"><h2>${title}</h2><ul class="detail-list">${items.map(item=>`<li>${item}</li>`).join('')}</ul></article>`;
}

function aboutPage() {
  return `<section class="page about-hero reveal">
    <div class="about-copy"><p class="section-kicker">О проекте</p><h1>Технологии могут быть понятными.</h1><p>ananasov — личная экосистема авторских сборок Windows и собственных приложений. Цель проекта — создать технологичные, спокойные и удобные инструменты для ежедневной работы.</p></div>
    <div class="about-portrait"></div>
  </section>
  <section class="about-values">
    <article class="about-value reveal"><div class="advantage-icon">${icon('spark')}</div><h3>Идея перед формой</h3><p>Каждый элемент должен решать реальную задачу и сохранять единый характер экосистемы.</p></article>
    <article class="about-value reveal"><div class="advantage-icon">${icon('shield')}</div><h3>Доверие и прозрачность</h3><p>Характеристики и релизы публикуются с понятным описанием и проверяемыми данными.</p></article>
    <article class="about-value reveal"><div class="advantage-icon">${icon('monitor')}</div><h3>Windows как платформа</h3><p>Сборки и программы создаются вокруг реальных сценариев работы на персональном компьютере.</p></article>
  </section>`;
}

function downloadsPage() {
  return `<section class="page">
    <div class="catalog-head reveal"><div><p class="section-kicker">Центр загрузок</p><h1>Загрузки</h1><p>Сборки и приложения проекта ananasov.</p></div></div>
    <div class="catalog-grid reveal">${data.builds.length||data.software.length?[
      ...data.builds.map(build=>`<article class="product-card software-card"><div class="app-icon">${icon('windows')}</div><div class="app-footer"><div><h3>${build.name}</h3><p>${build.size}</p></div>${build.officialUrl?`<a class="round-arrow" href="${build.officialUrl}" target="_blank" rel="noopener noreferrer" aria-label="Открыть сайт Microsoft">${icon('arrow')}</a>`:`<button class="round-arrow download-action" data-name="${build.name}" aria-label="Скачать">${icon('download')}</button>`}</div></article>`),
      ...data.software.map(item=>`<article class="product-card software-card"><div class="app-icon">${icon('app')}</div><div class="app-footer"><div><h3>${item.name}</h3><p>${item.size}</p></div><button class="round-arrow download-action" data-name="${item.name}" aria-label="Скачать">${icon('download')}</button></div></article>`)
    ].join(''):`<div class="empty-state"><div>${icon('download')}<h3>Загрузок пока нет</h3><p>Релизы появятся здесь после публикации.</p></div></div>`}</div>
  </section>`;
}

function getFavorites() {
  try { return JSON.parse(localStorage.getItem('mysoftware-favorites') || '[]'); } catch { return []; }
}

function toggleFavorite(id, button) {
  const favorites = getFavorites();
  const exists = favorites.includes(id);
  const next = exists ? favorites.filter(x=>x!==id) : [...favorites,id];
  localStorage.setItem('mysoftware-favorites',JSON.stringify(next));
  button.classList.toggle('active',!exists);
  showToast(exists?'Удалено из избранного':'Добавлено в избранное');
}

function setupReveal() {
  const observer = new IntersectionObserver(entries=>{
    entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}});
  },{threshold:.1});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}

function setupInteractions() {
  document.querySelectorAll('[data-favorite]').forEach(button=>{
    button.addEventListener('click',()=>toggleFavorite(button.dataset.favorite,button));
  });
  document.querySelectorAll('.download-action').forEach(button=>{
    button.addEventListener('click',()=>showToast(`${button.dataset.name}: ссылка для загрузки будет доступна после публикации`));
  });
  document.querySelectorAll('.copy-sha').forEach(button=>{
    button.addEventListener('click',async()=>{
      try { await navigator.clipboard.writeText(button.dataset.sha); showToast('Контрольная сумма скопирована'); }
      catch { showToast('Не удалось скопировать SHA-256'); }
    });
  });
  document.querySelectorAll('button,a').forEach(element=>{
    element.addEventListener('pointerdown',event=>{
      const rect=element.getBoundingClientRect(),size=Math.min(40,Math.max(20,rect.height*.28));
      const ripple=document.createElement('span');ripple.className='ripple';ripple.style.width=size+'px';ripple.style.height=size+'px';ripple.style.left=(event.clientX-rect.left-size/2)+'px';ripple.style.top=(event.clientY-rect.top-size/2)+'px';
      if(getComputedStyle(element).position==='static')element.style.position='relative';element.appendChild(ripple);setTimeout(()=>ripple.remove(),650);
    });
  });
  setupReveal();
}

function setupBuildFilters() {
  const grid=document.getElementById('buildGrid'),filters=document.querySelectorAll('#buildFilters .filter-button'),sort=document.getElementById('buildSort');
  function render(){
    const category=document.querySelector('#buildFilters .active')?.dataset.filter||'Все';
    let items=data.builds.filter(item=>category==='Все'||item.category===category);
    if(sort.value==='name')items=[...items].sort((a,b)=>a.name.localeCompare(b.name));
    if(sort.value==='date')items=[...items].sort((a,b)=>b.date.localeCompare(a.date));
    if(sort.value==='size')items=[...items].sort((a,b)=>parseFloat(b.size)-parseFloat(a.size));
    grid.innerHTML=items.length?items.map(buildCard).join(''):'<div class="empty-state"><div>'+icon('filter')+'<h3>Ничего не найдено</h3><p>Попробуйте выбрать другую категорию.</p></div></div>';
    setupInteractions();
  }
  filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(b=>b.classList.remove('active'));button.classList.add('active');render()}));
  sort.addEventListener('change',render);
}

function setupSoftwareFilters() {
  const grid=document.getElementById('softwareGrid'),filters=document.querySelectorAll('#softwareFilters .filter-button'),sort=document.getElementById('softwareSort');
  function render(){
    const category=document.querySelector('#softwareFilters .active')?.dataset.filter||'Все';
    let items=data.software.filter(item=>{
      if(category==='Все')return true;
      if(category==='Системный')return item.type.includes('Системный');
      if(category==='Защита')return item.type.includes('Защита');
      return item.type.includes(category);
    });
    if(sort.value==='name')items=[...items].sort((a,b)=>a.name.localeCompare(b.name));
    if(sort.value==='date')items=[...items].sort((a,b)=>b.date.localeCompare(a.date));
    if(sort.value==='size')items=[...items].sort((a,b)=>parseFloat(b.size)-parseFloat(a.size));
    grid.innerHTML=items.length?items.map(appCard).join(''):'<div class="empty-state"><div>'+icon('filter')+'<h3>Ничего не найдено</h3><p>Попробуйте выбрать другую категорию.</p></div></div>';
    setupInteractions();
  }
  filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(b=>b.classList.remove('active'));button.classList.add('active');render()}));
  sort.addEventListener('change',render);
}

function setActiveRoute(route) {
  document.querySelectorAll('.nav-item').forEach(link=>{
    link.classList.toggle('active',link.dataset.route===route||(route.startsWith('/build')&&link.dataset.route==='\\/windows')||(route.startsWith('/software')&&link.dataset.route==='\\/software'));
  });
}

function render() {
  const hash=location.hash.slice(1)||'/';
  let route=hash;
  let page='';
  if(hash==='/'||hash==='')page=homePage();
  else if(hash===' /'||false)page=homePage();
  else if(hash==='/windows')page=windowsPage();
  else if(hash==='/software')page=softwarePage();
  else if(hash==='/about')page=aboutPage();
  else if(hash==='/downloads')page=downloadsPage();
  else if(hash.startsWith('/build/')){const item=data.builds.find(x=>x.id===hash.split('/').pop());page=item?buildDetail(item):emptyPage()}
  else if(hash.startsWith('/software/')){const item=data.software.find(x=>x.id===hash.split('/').pop());page=item?softwareDetail(item):emptyPage()}
  else page=emptyPage();
  app.innerHTML=page;
  setActiveRoute(hash);
  setupInteractions();
  if(hash===' /'){}
  if(hash==='/windows')setupBuildFilters();
  if(hash==='/software')setupSoftwareFilters();
  window.scrollTo({top:0,behavior:'smooth'});
}

function emptyPage() {
  return `<section class="page"><div class="empty-state"><div>${icon('close')}<h2>Страница не найдена</h2><p>Такой сборки или приложения пока нет.</p><a class="filled-button" href="#/">На главную</a></div></div></section>`;
}

window.addEventListener('hashchange',render);

const themeButton=document.getElementById('themeButton');
function setTheme(theme) {
  const resolvedTheme=theme==='system'?(window.matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'):theme;
  body.classList.toggle('dark',resolvedTheme==='dark');
  localStorage.setItem('mysoftware-theme',theme);
  document.querySelector('meta[name="theme-color"]').setAttribute('content',resolvedTheme==='dark'?'#171714':'#f7f5f1');
  showToast(theme==='system'?'Системная тема включена':theme==='dark'?'Тёмная тема включена':'Светлая тема включена');
}
const savedTheme=localStorage.getItem('mysoftware-theme');
if(savedTheme)setTheme(savedTheme);else if(window.matchMedia('(prefers-color-scheme:dark)').matches)setTheme('dark');
themeButton.addEventListener('click',()=>{
  const current=localStorage.getItem('mysoftware-theme')||'light';
  const next=current==='light'?'dark':current==='dark'?'system':'light';
  setTheme(next);
});

const paletteButton=document.getElementById('paletteButton'),palettePopover=document.getElementById('palettePopover');
paletteButton.addEventListener('click',event=>{event.stopPropagation();palettePopover.classList.toggle('open')});
document.querySelectorAll('.palette-dot').forEach(button=>button.addEventListener('click',()=>{
  document.querySelectorAll('.palette-dot').forEach(dot=>dot.classList.remove('active'));button.classList.add('active');
  body.classList.remove('accent-burgundy','accent-violet','accent-blue','accent-green');body.classList.add('accent-'+button.dataset.accent);
  localStorage.setItem('mysoftware-accent',button.dataset.accent);palettePopover.classList.remove('open');showToast('Акцент «'+button.getAttribute('aria-label')+'» выбран');
}));
const savedAccent=localStorage.getItem('mysoftware-accent');
if(savedAccent){const button=document.querySelector('[data-accent="'+savedAccent+'"]');if(button)button.click();}
document.addEventListener('click',()=>palettePopover.classList.remove('open'));

const searchOverlay=document.getElementById('searchOverlay'),globalSearch=document.getElementById('globalSearch'),searchResults=document.getElementById('searchResults');
document.getElementById('searchButton').addEventListener('click',()=>{searchOverlay.classList.add('open');setTimeout(()=>globalSearch.focus(),100);renderSearch('')});
document.getElementById('closeSearch').addEventListener('click',()=>searchOverlay.classList.remove('open'));
searchOverlay.addEventListener('click',event=>{if(event.target===searchOverlay)searchOverlay.classList.remove('open')});
function renderSearch(query) {
  const q=query.trim().toLowerCase();
  const results=[...data.builds.map(x=>({name:x.name,sub:`${x.type} · ${x.version}`,type:'Сборка',href:'#/build/'+x.id})),...data.software.map(x=>({name:x.name,sub:x.version,type:'Программа',href:'#/software/'+x.id}))].filter(x=>!q||`${x.name} ${x.sub} ${x.type}`.toLowerCase().includes(q));
  searchResults.innerHTML=results.length?results.map(x=>`<a class="search-result" href="${x.href}"><span class="search-result-icon">${icon(x.type==='Сборка'?'windows':'app')}</span><span><strong>${x.name}</strong><small>${x.sub}</small></span><span>${x.type}</span></a>`).join(''):'<div class="empty-state"><div>'+icon('search')+'<h3>Ничего не найдено</h3><p>Попробуйте другое название.</p></div></div>';
}
globalSearch.addEventListener('input',()=>renderSearch(globalSearch.value));
searchResults.addEventListener('click',()=>searchOverlay.classList.remove('open'));

window.addEventListener('scroll',()=>{
  document.getElementById('topbar').classList.toggle('scrolled',window.scrollY>20);
  document.getElementById('backTop').classList.toggle('show',window.scrollY>600);
},{passive:true});
document.getElementById('backTop').addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
window.addEventListener('pointermove',event=>{
  const glow=document.querySelector('.cursor-glow');
  glow.animate({left:event.clientX+'px',top:event.clientY+'px'},{duration:500,fill:'forwards'});
},{passive:true});
document.addEventListener('keydown',event=>{if(event.key==='Escape')searchOverlay.classList.remove('open')});

const footerCat=document.querySelector('.footer-center');
const catMeow=document.getElementById('catMeow');
if(footerCat&&catMeow){
  footerCat.addEventListener('click',event=>{
    event.preventDefault();
    catMeow.currentTime=0;
    catMeow.play().catch(()=>{});
    footerCat.classList.remove('meowing');
    void footerCat.offsetWidth;
    footerCat.classList.add('meowing');
  });
  catMeow.addEventListener('ended',()=>footerCat.classList.remove('meowing'));
}

render();
