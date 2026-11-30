/* World Marathons — content + markup builders.
   Runs synchronously before the Annnimate component scripts, so every
   component finds its finished markup when it initialises. */
(function () {
  'use strict';

  const IMG = (k) => 'assets/img/' + k + '.jpg?v=4';
  const SM = (k) => 'assets/img/' + k + '-sm.jpg?v=4';
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const mount = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };

  /* ---- The Seven Majors (curtain slider) ---- */
  const MAJORS = [
    { city: 'Tokyo', label: 'March · Japan · est. 2007', img: 'tokyo-elite', alt: 'Elite runners on a wet Tokyo street' },
    { city: 'Boston', label: 'April · USA · est. 1897', img: 'boston-mile19', alt: 'Runners passing the mile 19 marker in Newton' },
    { city: 'London', label: 'April · UK · est. 1981', img: 'london-night', alt: 'Tower Bridge lit at dusk over the Thames' },
    { city: 'Sydney', label: 'Late winter · Australia · est. 2001', img: 'sydney-harbour', alt: 'The Opera House and Harbour Bridge at dusk' },
    { city: 'Berlin', label: 'September · Germany · est. 1974', img: 'berlin-gate', alt: 'Runners approaching the Brandenburg Gate' },
    { city: 'Chicago', label: 'October · USA · est. 1977', img: 'chicago-canyon', alt: 'Runners passing beneath the elevated tracks in the Loop' },
    { city: 'New York', label: 'November · USA · est. 1970', img: 'nyc-skyline', alt: 'Lower Manhattan skyline at dusk from Brooklyn' },
  ];
  mount('cs-slides', MAJORS.map((m) =>
    `<div data-anm-cs-slide data-title="${esc(m.city)}" data-label="${esc(m.label)}"><img src="${IMG(m.img)}" alt="${esc(m.alt)}" loading="lazy" decoding="async" /></div>`
  ).join(''));

  /* ---- Departures board (split flap) ---- */
  const BOARD = [
    'TOKYO|JAPAN|EST 2007', 'BOSTON|USA|EST 1897', 'LONDON|UK|EST 1981', 'SYDNEY|AUSTRALIA|EST 2001',
    'BERLIN|GERMANY|EST 1974', 'CHICAGO|USA|EST 1977', 'NEW YORK|USA|EST 1970',
  ];
  mount('sfb-sets', BOARD.map((l) => `<div data-anm-sfb-set data-lines="${l}"></div>`).join(''));

  /* ---- Landmarks on the line (stacking cards) ---- */
  const LANDMARKS = [
    { label: 'Kaminarimon · Tokyo', img: 'tokyo-crowd', alt: 'Runners in rain ponchos passing the Kaminarimon gate' },
    { label: 'Tower Bridge · London, near halfway', img: 'london-bridge', alt: 'Runners pouring through the arch of Tower Bridge' },
    { label: 'Harbour Bridge · Sydney', img: 'sydney-bridge', alt: 'The Sydney Harbour Bridge at night under a full moon' },
    { label: 'Newton Hills · Boston', img: 'boston-crowd', alt: 'Spectators lining a tree-lined Boston course' },
    { label: 'Queensboro Bridge · New York, mile 15', img: 'nyc-queensboro', alt: 'Runners streaming off the Queensboro Bridge' },
    { label: 'Panathenaic Stadium · Athens, the finish', img: 'athens-stadium', alt: 'The marble Panathenaic Stadium lit at night' },
  ];
  mount('stk-frame', LANDMARKS.map((c, i) =>
    `<li class="stk_card" data-anm-stk-card><div class="stk_clip" data-anm-stk-clip><figure class="stk_fig" data-anm-stk-fig>` +
    `<img class="stk_img" src="${IMG(c.img)}" alt="${esc(c.alt)}" loading="lazy" decoding="async">` +
    `<figcaption class="stk_label" data-anm-stk-label><span class="stk_label_text">${esc(c.label)}</span></figcaption>` +
    `<span class="stk_card_index" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span></figure></div></li>`
  ).join(''));

  /* ---- Anatomy of 42.195 (process rail) ---- */
  const STEPS = [
    { km: '0 km', title: 'The gun', text: 'Corrals, nerves, and a whole city holding its breath.', img: 'berlin-crowd' },
    { km: '10 km', title: 'Settle', text: 'Find the rhythm you rehearsed for sixteen weeks.', img: 'chicago-runners' },
    { km: '21.1 km', title: 'Halfway', text: 'Bank nothing. The race has not started yet.', img: 'london-bridge' },
    { km: '30 km', title: 'The wall', text: 'Glycogen runs low. This is where marathons are decided.', img: 'boston-mile19' },
    { km: '42.195', title: 'The line', text: 'The last 195 metres are the longest of your life.', img: 'boston-finish' },
  ];
  mount('prl-steps', STEPS.map((s, i) =>
    `<li class="prl_step" data-anm-prl-step><button type="button" class="prl_step_btn">` +
    `<span class="prl_step_num" data-anm-prl-num aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>` +
    `<span class="prl_step_title">${esc(s.title)} <span class="wm-km">${esc(s.km)}</span></span>` +
    `<span class="prl_step_text">${esc(s.text)}</span>` +
    `<span class="prl_step_media" data-anm-prl-media><img src="${SM(s.img)}" alt="" loading="lazy" /></span></button></li>`
  ).join(''));

  /* ---- Beyond the Majors (diagonal gallery) ---- */
  const BEYOND = [
    { title: 'Athens Authentic', text: 'The original road, from the town of Marathon to a <b>marble stadium</b>, climbing most of the way.', img: 'athens-track', alt: 'The track of the Panathenaic Stadium seen from the top row' },
    { title: 'Big Sur', text: 'Highway 1 above the Pacific, and a <b>grand piano</b> waiting at Bixby Bridge.', img: 'bigsur', alt: 'Bixby Bridge spanning a canyon on the Big Sur coast' },
    { title: 'Great Wall', text: 'More than <b>five thousand steps</b> on the wall itself, up and over the ridgeline.', img: 'greatwall', alt: 'The Great Wall climbing a dry mountain ridge' },
    { title: 'Valencia', text: 'Flat, fast and finished on a <b>blue carpet over the water</b> at the City of Arts.', img: 'valencia', alt: 'The Hemisfèric in Valencia reflected in a pool at night' },
    { title: 'Kilimanjaro', text: 'Run at the feet of <b>Africa’s highest mountain</b>, out of Moshi and back.', img: 'kilimanjaro', alt: 'Kilimanjaro rising above a band of cloud' },
    { title: 'Everest', text: 'It starts near base camp, above <b>5,300 metres</b>. The highest marathon on earth.', img: 'everest', alt: 'Mount Everest and its neighbours under a deep blue sky' },
    { title: 'Honolulu', text: 'Fireworks at the start, <b>no cut-off time</b> at the finish, and Diamond Head in between.', img: 'honolulu', alt: 'Diamond Head silhouetted against the sunrise' },
  ];
  mount('dia-photos', BEYOND.map((b) =>
    `<figure class="dia_photo" data-anm-dia-photo data-title="${esc(b.title)}" data-text="${esc(b.text)}"><img class="dia_img" src="${SM(b.img)}" alt="${esc(b.alt)}" decoding="async"></figure>`
  ).join(''));
  mount('dia-copy', `<p class="dia_title"><span class="dia_line" data-anm-dia-title>${esc(BEYOND[0].title)}</span></p><p class="dia_text"><span class="dia_line" data-anm-dia-text>${BEYOND[0].text}</span></p>`);

  /* ---- The Index (hover index) ---- */
  const INDEX = [
    ['Tokyo', 'tokyo-night'], ['Boston', 'boston-finish'], ['London', 'london-night'], ['Sydney', 'sydney-opera'],
    ['Berlin', 'berlin-gate'], ['Chicago', 'chicago-canyon'], ['New York', 'nyc-skyline'], ['Athens', 'athens-stadium'],
    ['Paris', 'paris'], ['Rome', 'rome'], ['Valencia', 'valencia'], ['Amsterdam', 'amsterdam'], ['Osaka', 'osaka'],
    ['Seoul', 'seoul'], ['Cape Town', 'capetown'], ['Big Sur', 'bigsur'], ['Honolulu', 'honolulu'],
  ];
  mount('hi-list', INDEX.map(([n, k]) =>
    `<li class="hi_row"><button class="hi_name" type="button" data-anm-hi-item data-image="${SM(k)}" data-alt="${esc(n)} marathon">${esc(n)}</button></li>`
  ).join(''));

  /* ---- Faces of the road (scale slider) ---- */
  const FACES = ['elite-pack', 'tokyo-elite', 'boston-mile19', 'chicago-runners', 'london-elite', 'berlin-crowd',
    'tokyo-crowd', 'nyc-queensboro', 'london-bridge', 'chicago-canyon', 'boston-crowd', 'nyc-elite'];
  mount('scs-scene', FACES.map((k) =>
    `<div class="scs_card" data-anm-scale-slider-card><img class="scs_img" src="${SM(k)}" alt="" draggable="false"></div>`
  ).join(''));

  /* ---- Find your race (magnetic tags) ---- */
  const TAGS = [['Flat & fast', 'accent'], ['Big city', 'ink'], ['Historic', 'outline'], ['Coastal', 'outline'],
    ['Altitude', 'ink'], ['Night start', 'outline'], ['Ballot entry', 'outline'], ['Charity place', 'accent'],
    ['First timer', 'outline'], ['Boston qualifier', 'ink'], ['Scenic', 'outline'], ['Bucket list', 'accent'],
    ['Trail', 'outline'], ['Winter', 'outline']];
  mount('mtc-list', TAGS.map(([t, v]) =>
    `<li><a class="mtc_tag mtc_tag--${v}" data-anm-mtc-tag href="#index">${esc(t)}</a></li>`
  ).join(''));

  /* ---- Finale (image fly-in) ---- */
  const FLY = [['paris', 'portrait_lg'], ['rome', 'portrait_md'], ['tokyo-street', 'portrait_sm'], ['seoul', 'portrait_lg', 1],
    ['amsterdam', 'portrait_md'], ['osaka', 'portrait_sm', 1], ['capetown', 'portrait_lg', 1], ['sydney-bridge', 'landscape_lg'],
    ['nyc-elite', 'landscape_sm', 1], ['everest', 'square_lg'], ['kilimanjaro', 'square_sm', 1], ['greatwall', 'square_sm']];
  mount('ifi-stage', FLY.map(([k, size, hide]) =>
    `<div class="ifi_card ifi_card_${size}${hide ? ' ifi_card_hide_mobile' : ''}" data-anm-ifi-card><img class="ifi_card_img" src="${SM(k)}" alt=""></div>`
  ).join(''));

  /* ---- Photo credits (Wikimedia Commons) ---- */
  window.WM_CREDITS_MOUNT = (list) => mount('credits-list', list.map((c) =>
    `<li><a href="${esc(c.page)}" target="_blank" rel="noopener">${esc(c.title.replace(/^File:/, ''))}</a> — ${esc(c.artist || 'Unknown')} · ${esc(c.license)}</li>`
  ).join(''));
})();
