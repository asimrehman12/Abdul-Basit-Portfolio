const $ = (s) => document.querySelector(s);
const still = matchMedia('(prefers-reduced-motion: reduce)');
const img = (name) => `assets/img/${name.includes('.') ? name : `${name}.webp`}`;

const skills = {
  'Design tools': ['PhotoShop', 'Illustrator', 'Coral Draw', 'Canva', 'Figma', 'CapCut'],
  'UI/UX': ['User research', 'Wireframing', 'Prototyping', 'Design systems', 'User flows', 'Responsive design', 'Accessibility'],
  'Front-end': ['HTML', 'CSS', 'Javascript',],
};

const notes = {
  beacon:  'Beacon Learners Academy',
  marketx: 'Market X Solution',
  FriendWork: 'Friend FYP Panaflex Poster',
};

// [file, title, note, category]
const work = [
  
  ['minimal-textured-poster.jpeg', 'minimal-textured-poster',           notes.marketx, 'Posters'],
  ['Design Beyond Limits.jpeg',         'Design Beyond Limits',                        `Beacon Learners Academy`, 'Posters'],
  ['Festival of Lights.jpeg',     'Festival of Lights',                  notes.marketx, 'Posters'],
  ['Creative Vision Festival.jpeg',  'Creative Vision Festival',                      notes.beacon, 'Posters'],
  ['GOF LITE.jpeg',      'GOF LITE',        notes.beacon, 'Posters'],
  ['The New Era Collection.jpeg','The New Era Collection',                    notes.marketx, 'Posters'],
  ['Media Vision.jpeg',  'Media Vision',                         notes.marketx, 'Posters'],
  ['Minimalist Furniture Design.jpeg',   'Minimalist Furniture Design ',              'Beacon Learners Academy', 'Posters'],
  ['FYP Panaflex.png', 'FYP Panaflex', notes.FriendWork, 'Posters'],
  ['Easy Shop Logo.png', 'Easy Shop Logo', notes.marketx, 'Logos']


].map(([file, title, note, cat]) => ({ file, title, note, cat }));

const mockups = [
  ['Billboard.jpeg',    'Minimal Billboard', 'Billboard Mockup'],
  ['Shopping Bag.jpeg', 'Shopping Bag',      'Merchandise Mockup'],
  ['Wall Art.jpg',  'Wall Art', 'Wall Art Frame Mockup'],
  ['Business Card.jpeg',   'Business Card', 'Business Card Mockup'],
].map(([file, title, note = '']) => ({ file, title, note }));

// [name, file, wide, text]
const projects = [
  ['Food App UI/UX', 'Food-App.png', false, 'Full responsive Food App design and build.'],
  ['AgroSense UI/UX', 'AgroSense.png', false, 'Smart Rooftop Farming Solution Design & Build'],
];

const make = (tag, props = {}) => Object.assign(document.createElement(tag), props);

/* toggle button group */
function group(host, names, pick) {
  names.forEach((name, i) => {
    const b = make('button', { type: 'button', textContent: name });
    b.setAttribute('aria-pressed', i === 0);
    b.onclick = () => {
      [...host.children].forEach((c) => c.setAttribute('aria-pressed', c === b));
      b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); // keeps the chosen tab visible in scrolling strips
      pick(name, i);
    };
    host.append(b);
  });
  pick(names[0], 0);
}

group($('#skillTabs'), Object.keys(skills), (name) => {
  $('#skills').replaceChildren(...skills[name].map((s, i) => {
    const li = make('li', { textContent: s });
    li.style.setProperty('--i', i);
    return li;
  }));
});

/* gallery and lightbox */
const box = $('#lightbox');
let list = [];
let at = 0;

function show(i) {
  at = (i + list.length) % list.length;
  const item = list[at];
  Object.assign($('#lbImg'), { src: img(item.file), alt: item.title });
  $('#lbTitle').textContent = item.title;
  $('#lbText').textContent = item.note;
  $('#lbCount').textContent = `${at + 1} of ${list.length}`;
}

function tiles(host, items) {
  host.replaceChildren(...items.map((item, i) => {
    const b = make('button', { type: 'button', className: 'tile' });
    b.style.setProperty('--i', Math.min(i, 14));
    b.append(
      make('img', { src: img(item.file), alt: '', loading: 'lazy' }),
      make('span', { textContent: item.title }),
    );
    b.onclick = () => { list = items; show(i); box.showModal(); };
    return b;
  }));
}

group($('#filters'), ['All', 'Brand identity', 'Posters', 'Logos'], (name) => {
  tiles($('#gallery'), name === 'All' ? work : work.filter((w) => w.cat === name));
});
tiles($('#mockups'), mockups);

/* featured pieces: vortex.js flies through these in 3D; the plain grid shows if 3D can't load */
const featured = [
  'Media Vision.jpeg',
  'Creative Vision Festival.jpeg',
  'Design Beyond Limits.jpeg',
  'Festival of Lights.jpeg',
  'The New Era Collection.jpeg',
  'minimal-textured-poster.jpeg',
  'Minimalist Furniture Design.jpeg',
  'GOF LITE.jpeg',
].map((f) => work.find((w) => w.file === f)).filter(Boolean);
tiles($('#vxPlain'), featured);
window.portfolio = {
  featured,
  open(i) { list = featured; show(i); box.showModal(); },
};

$('#lbPrev').onclick = () => show(at - 1);
$('#lbNext').onclick = () => show(at + 1);
$('#lbClose').onclick = () => box.close();
box.onclick = (e) => { if (e.target === box) box.close(); };
box.onkeydown = (e) => {
  if (e.key === 'ArrowLeft') show(at - 1);
  if (e.key === 'ArrowRight') show(at + 1);
};
let touchX = 0;
box.addEventListener('touchstart', (e) => { touchX = e.touches[0].clientX; }, { passive: true });
box.addEventListener('touchend', (e) => {
  const d = e.changedTouches[0].clientX - touchX;
  if (Math.abs(d) > 50) show(at + (d < 0 ? 1 : -1));
});

/* web design showcase */
group($('#projects'), projects.map((p) => p[0]), (_, i) => {
  const [name, file, wide, text] = projects[i];
  const pic = $('#winImg');
  pic.classList.remove('swap');
  void pic.offsetWidth; // restart the fade
  Object.assign(pic, { src: img(file), alt: `${name} screens`, className: 'swap' });
  // tall pages are narrowed so they stay sharp while scrolling
  pic.style.maxWidth = wide ? '100%' : '34rem';
  pic.style.margin = wide ? '0' : '0 auto';
  $('#screen').classList.toggle('wide', wide);
  $('#screen').scrollTop = 0;
  $('#winName').textContent = name;
  $('#winText').textContent = text;
});

/* experience */
const jobs = [
  ['Beacon Learners Academy', 'Graphics Designer', 'August to October 2026', ['Designed engaging social media content and branded marketing materials.', 'Created eye-catching promotional graphics and campaign visuals.', 'Translated brand requirements into creative and impactful visual concepts.', 'Utilized Adobe Photoshop and Illustrator to produce high-quality designs.', 'Collaborated with teams to execute creative projects in line with design briefs.', 'Ensured consistent branding, typography, and visual identity across all design assets.']],
  ['Market X Solution', 'Digital Creative & Graphics Designer', 'January to July 2026', ['Designed social media creatives and marketing materials.', 'Created promotional graphics and advertising campaigns.', 'Developed visual concepts according to brand requirements.', 'Worked with Adobe Photoshop and Illustrator.', 'Collaborated on creative projects and followed design briefs.']],
];
jobs.forEach(([company, role, dates, points], i) => {
  const d = make('details', { open: i === 0 });
  const s = make('summary');
  s.append(make('b', { textContent: company }), make('span', { textContent: role }), make('span', { textContent: dates }));
  const ul = make('ul');
  ul.append(...points.map((p) => make('li', { textContent: p })));
  d.append(s, ul);
  $('#jobs').append(d);
});

/* menu */
const menu = $('#menu');
const menuBtn = $('#menuBtn');
const setMenu = (open) => {
  menu.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.textContent = open ? 'Close' : 'Menu';
};
menuBtn.onclick = () => setMenu(!menu.classList.contains('open'));
menu.onclick = (e) => { if (e.target.closest('a')) setMenu(false); };
addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

/* scroll: progress, header, current section, heading rules */
const links = [...menu.querySelectorAll('a')];
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $('#progress').style.transform = `scaleX(${max ? scrollY / max : 0})`;
  $('#nav').classList.toggle('solid', scrollY > 20);
  let current = '';
  document.querySelectorAll('main section').forEach((s) => {
    if (s.getBoundingClientRect().top < innerHeight * .4) current = `#${s.id}`;
  });
  links.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === current));
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
}));
document.querySelectorAll('.section .rule').forEach((r) => seen.observe(r));

/* hero art follows the pointer */
const art = $('#heroArt');
$('#top').addEventListener('pointermove', (e) => {
  if (still.matches || e.pointerType !== 'mouse') return;
  art.style.setProperty('--x', `${(e.clientX / innerWidth - .5) * 28}px`);
  art.style.setProperty('--y', `${(e.clientY / innerHeight - .5) * 16}px`);
});

/* the web design window tilts in 3D toward the pointer */
const win = $('#stage');
win.parentElement.addEventListener('pointermove', (e) => {
  if (still.matches || e.pointerType !== 'mouse') return;
  const r = win.getBoundingClientRect();
  win.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - .5) * 7}deg`);
  win.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - .5) * -5}deg`);
});
win.parentElement.addEventListener('pointerleave', () => {
  win.style.setProperty('--ry', '0deg');
  win.style.setProperty('--rx', '0deg');
});

/* copy email */
$('#copy').onclick = async (e) => {
  const b = e.currentTarget;
  try {
    await navigator.clipboard.writeText(b.dataset.email);
    b.textContent = 'Email address copied';
  } catch {
    b.textContent = b.dataset.email;
  }
  setTimeout(() => { b.textContent = 'Copy email address'; }, 2500);
};
