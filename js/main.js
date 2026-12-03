/* ===== Site settings: edit these before going live ===== */
const CONFIG = {
  phone: '050-000-0000',            // display format
  phoneIntl: '972500000000',        // for tel: and WhatsApp (no + or spaces)
  address: 'כתובת הקליניקה תעודכן',
  wazeQuery: '',                    // e.g. 'רחוב הדוגמה 1 תל אביב'
  hours: 'ימים א׳ עד ה׳, 09:00 עד 19:00',
  showReviews: true                 // see legal note in README before going live
};

document.documentElement.classList.add('js');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* fill config */
$$('[data-cfg]').forEach(el => { el.textContent = CONFIG[el.dataset.cfg] || ''; });
$$('[data-tel]').forEach(a => a.href = 'tel:+' + CONFIG.phoneIntl);
const waBase = 'https://wa.me/' + CONFIG.phoneIntl;
$$('[data-wa]').forEach(a => { a.href = waBase + '?text=' + encodeURIComponent('שלום, אשמח לקבל פרטים על פגישת ייעוץ'); a.target = '_blank'; a.rel = 'noopener'; });
$$('[data-waze]').forEach(a => { a.href = CONFIG.wazeQuery ? 'https://waze.com/ul?q=' + encodeURIComponent(CONFIG.wazeQuery) : '#contact'; });
$('#yr').textContent = new Date().getFullYear();
if (!CONFIG.showReviews) { const r = $('[data-section=reviews]'); if (r) r.remove(); }

/* load-in */
window.addEventListener('load', () => requestAnimationFrame(() => document.body.classList.add('loaded')));
setTimeout(() => document.body.classList.add('loaded'), 1800);

/* header */
const hdr = $('#hdr');
const onScroll = () => hdr.classList.toggle('scrolled', scrollY > 30);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* mobile menu */
const burger = $('#burger');
burger.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'סגירת תפריט' : 'פתיחת תפריט');
  document.body.style.overflow = open ? 'hidden' : '';
});
$$('#mnav a').forEach(a => a.addEventListener('click', () => { document.body.classList.remove('menu-open'); burger.setAttribute('aria-expanded', false); document.body.style.overflow = ''; }));

/* reveal on scroll */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .14, rootMargin: '0px 0px -40px 0px' });
$$('.rv').forEach(el => io.observe(el));

/* subtle parallax on hero portrait */
const arch = $('.arch img');
if (arch && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
  addEventListener('scroll', () => { if (scrollY < innerHeight && !document.body.classList.contains('a11y-still')) arch.style.translate = `0 ${scrollY * .06}px`; }, { passive: true });
}

/* ===== face map ===== */
const AREAS = [
  { id: 'forehead', t: 'botox', n: 'מצח', x: 49.5, y: 27, d: 'ריכוך קמטי המצח האופקיים שנוצרים מהרמת הגבות.', len: 'כ־3–4 חודשים', time: '10 דקות' },
  { id: 'glabella', t: 'botox', n: 'בין הגבות', x: 49.5, y: 38, d: 'ריכוך "קמטי הזעף" שבין הגבות, שיכולים לשוות מראה עייף או כועס.', len: 'כ־3–4 חודשים', time: '10 דקות' },
  { id: 'crows', t: 'botox', n: 'צידי העיניים', x: 66.5, y: 43.5, d: 'ריכוך "קמטי הצחוק" בצידי העיניים, תוך שמירה על חיוך טבעי.', len: 'כ־3–4 חודשים', time: '10 דקות' },
  { id: 'masseter', t: 'botox', n: 'שרירי הלסת', x: 63, y: 62.5, d: 'הרפיית שריר הלעיסה: מקל על חריקת שיניים (ברוקסיזם), ויכול לעדן את רוחב הלסת התחתונה.', len: 'כ־4–6 חודשים', time: '10 דקות' },
  { id: 'temples', t: 'ha', n: 'רקות', x: 33.5, y: 35.5, d: 'מילוי שקעים ברקות, שתומך גם באזור הגבה וצד העין.', len: 'כ־12–18 חודשים', time: '20 דקות' },
  { id: 'tear', t: 'ha', n: 'שקעים מתחת לעיניים', x: 40.5, y: 47.8, d: 'ריכוך המעבר בין העפעף ללחי, למראה פחות עייף. אזור עדין שדורש ניסיון ושימוש בכמות קטנה.', len: 'כ־12–18 חודשים', time: '20–30 דקות' },
  { id: 'cheeks', t: 'ha', n: 'לחיים', x: 62.5, y: 51.5, d: 'החזרת נפח ותמיכה לאמצע הפנים, שמשפיעה גם על קפלי האף־שפה.', len: 'כ־12–18 חודשים', time: '20–30 דקות' },
  { id: 'nasolabial', t: 'ha', n: 'קפלי אף־שפה', x: 43.5, y: 57, d: 'ריכוך הקפלים היורדים מהאף לזוויות הפה.', len: 'כ־9–12 חודשים', time: '20 דקות' },
  { id: 'lips', t: 'ha', n: 'שפתיים', x: 49.8, y: 60.5, d: 'עיצוב, הגדרה או עיבוי עדין של השפתיים, בפרופורציה לפנים.', len: 'כ־6–9 חודשים', time: '20–30 דקות' },
  { id: 'jaw', t: 'ha', n: 'קו הלסת', x: 37.9, y: 67.1, d: 'חידוד קו הלסת ויצירת מעבר ברור יותר בין הפנים לצוואר.', len: 'כ־12–18 חודשים', time: '30 דקות' },
  { id: 'chin', t: 'ha', n: 'סנטר', x: 49.5, y: 70.5, d: 'איזון פרופיל הפנים באמצעות הגדרה או הארכה עדינה של הסנטר.', len: 'כ־12–18 חודשים', time: '20 דקות' }
];
const TN = { botox: 'בוטוקס', ha: 'חומצה היאלורונית' };
const TC = { botox: 'var(--navy-2)', ha: '#B3814F' };
const stage = $('#fmStage'), list = $('#fmList'), card = $('#fmCard'), label = $('#fmLabel');
let filter = 'all', current = null;
AREAS.forEach(a => {
  const h = document.createElement('button');
  h.className = 'hs'; h.type = 'button'; h.dataset.t = a.t; h.dataset.id = a.id;
  h.style.left = a.x + '%'; h.style.top = a.y + '%';
  h.setAttribute('aria-label', a.n + ', ' + TN[a.t]);
  h.addEventListener('click', () => select(a.id));
  h.addEventListener('mouseenter', () => { label.textContent = a.n; label.style.left = a.x + '%'; label.style.top = a.y + '%'; label.classList.add('show'); });
  h.addEventListener('mouseleave', () => label.classList.remove('show'));
  stage.appendChild(h);
  const b = document.createElement('button');
  b.type = 'button'; b.role = 'tab'; b.dataset.id = a.id; b.dataset.t = a.t; b.style.setProperty('--c', TC[a.t]);
  b.innerHTML = '<i></i>' + a.n; b.setAttribute('aria-selected', 'false');
  b.addEventListener('click', () => select(a.id));
  list.appendChild(b);
});
function select(id) {
  current = id; const a = AREAS.find(x => x.id === id);
  $$('.hs', stage).forEach(h => h.classList.toggle('active', h.dataset.id === id));
  $$('button', list).forEach(b => b.setAttribute('aria-selected', b.dataset.id === id));
  card.style.setProperty('--c', TC[a.t]);
  card.innerHTML = `<span class="k"><i></i>${TN[a.t]}</span><h3>${a.n}</h3><p>${a.d}</p><dl><div><dt>משך ההשפעה (משוער)</dt><dd>${a.len}</dd></div><div><dt>זמן טיפול לאזור</dt><dd>${a.time}</dd></div></dl>`;
  card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap');
}
$$('.fm-filter button').forEach(btn => btn.addEventListener('click', () => {
  filter = btn.dataset.f;
  $$('.fm-filter button').forEach(b => b.setAttribute('aria-pressed', b === btn));
  $$('.hs', stage).forEach(h => h.classList.toggle('dim', filter !== 'all' && h.dataset.t !== filter));
  $$('button', list).forEach(b => b.classList.toggle('hide', filter !== 'all' && b.dataset.t !== filter));
  const cur = AREAS.find(x => x.id === current);
  if (filter !== 'all' && cur && cur.t !== filter) select(AREAS.find(x => x.t === filter).id);
}));
select('lips');

/* reviews feed: all reviews, scrollable, searchable */
const feed = $('#revFeed');
if (feed && window.REVIEWS) {
  const R = window.REVIEWS, qIn = $('#revQ'), count = $('#revCount'), empty = $('#revEmpty'), panel = $('#revPanel');
  $('#revTotal').textContent = R.length;
  $('#revAvg').textContent = (R.reduce((t, r) => t + r.s, 0) / R.length).toFixed(2);
  const cards = R.map(r => {
    const el = document.createElement('article'); el.className = 'rc';
    const hd = document.createElement('div'); hd.className = 'rc-h';
    const av = document.createElement('span'); av.className = 'rc-av'; av.textContent = [...r.n][0].toUpperCase(); av.setAttribute('aria-hidden', 'true');
    const nm = document.createElement('div'); nm.className = 'rc-n';
    const b = document.createElement('b'); b.textContent = r.n;
    const meta = document.createElement('small'); meta.textContent = r.d;
    nm.append(b, meta);
    const st = document.createElement('span'); st.className = 'stars rc-s'; st.textContent = '★'.repeat(r.s) + '☆'.repeat(5 - r.s); st.setAttribute('aria-label', r.s + ' מתוך 5 כוכבים');
    hd.append(av, nm, st);
    const p = document.createElement('p'); p.className = 'rc-t'; p.textContent = r.t;
    el.append(hd, p);
    if (r.t.length > 260) {
      p.classList.add('clamp');
      const more = document.createElement('button'); more.type = 'button'; more.className = 'rc-more'; more.textContent = 'להמשך קריאה';
      more.addEventListener('click', () => { const o = p.classList.toggle('clamp'); more.textContent = o ? 'להמשך קריאה' : 'הצגת פחות'; });
      el.append(more);
    }
    feed.append(el);
    return { el, text: (r.t + ' ' + r.n).toLowerCase() };
  });
  const run = q => {
    const parts = q.toLowerCase().split('|').map(x => x.trim()).filter(Boolean);
    let n = 0;
    cards.forEach(c => { const show = !parts.length || parts.some(x => c.text.includes(x)); c.el.hidden = !show; if (show) n++; });
    count.textContent = parts.length ? `${n} ביקורות תואמות` : `${R.length} ביקורות · אפשר לגלול כדי לראות את כולן`;
    empty.hidden = n > 0; panel.scrollTop = 0;
  };
  let tmr;
  qIn.addEventListener('input', () => { clearTimeout(tmr); tmr = setTimeout(() => { $$('.rev-chips button').forEach(b => b.setAttribute('aria-pressed', b.dataset.q === '' && !qIn.value)); run(qIn.value); }, 120); });
  $$('.rev-chips button').forEach(btn => btn.addEventListener('click', () => {
    $$('.rev-chips button').forEach(b => b.setAttribute('aria-pressed', b === btn));
    qIn.value = ''; run(btn.dataset.q);
  }));
  run('');
}

/* lead form -> WhatsApp */
$('#leadForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, msg = $('#formMsg');
  const name = f.name.value.trim(), phone = f.phone.value.trim();
  if (!name || !/^[0-9+\-\s()]{9,}$/.test(phone)) { msg.textContent = 'נא למלא שם ומספר טלפון תקין.'; (name ? f.phone : f.name).focus(); return; }
  if (!$('#f-ok').checked) { msg.textContent = 'נא לאשר את השימוש בפרטים.'; $('#f-ok').focus(); return; }
  const text = `שלום, אני ${name}.\nאשמח לתאם פגישת ייעוץ.\nמתעניינת ב: ${f.treat.value}\nטלפון: ${phone}\nנוח לחזור: ${f.time.value}` + (f.msg.value.trim() ? `\n${f.msg.value.trim()}` : '');
  msg.textContent = 'פותחים את וואטסאפ…';
  window.open(waBase + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
});

/* accessibility widget */
const aBtn = $('#a11yBtn'), aPanel = $('#a11yPanel');
aBtn.addEventListener('click', () => { const o = aPanel.classList.toggle('open'); aBtn.setAttribute('aria-expanded', o); if (o) aPanel.querySelector('button').focus(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && aPanel.classList.contains('open')) { aPanel.classList.remove('open'); aBtn.setAttribute('aria-expanded', false); aBtn.focus(); } });
const A11Y_KEY = 'a11y-prefs';
const prefs = JSON.parse(localStorage.getItem(A11Y_KEY) || '{}');
function applyA11y() {
  document.documentElement.style.setProperty('--fs', prefs.bigger ? 1.18 : 1);
  ['contrast', 'links', 'still', 'readable'].forEach(k => document.body.classList.toggle('a11y-' + k, !!prefs[k]));
  $$('button[data-a]', aPanel).forEach(b => b.dataset.a !== 'reset' && b.setAttribute('aria-pressed', !!prefs[b.dataset.a]));
  localStorage.setItem(A11Y_KEY, JSON.stringify(prefs));
}
$$('button[data-a]', aPanel).forEach(b => b.addEventListener('click', () => {
  if (b.dataset.a === 'reset') Object.keys(prefs).forEach(k => delete prefs[k]); else prefs[b.dataset.a] = !prefs[b.dataset.a];
  applyA11y();
}));
applyA11y();
