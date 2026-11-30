/* World Marathons — FAQ accordion items + drawer sub-menus.
   Runs synchronously before the component scripts. */
(function () {
  'use strict';

  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  /* ---- FAQ ---- */
  const FAQ = [
    ['How do I get into one of the Majors?',
      'Most run a public ballot, and several also take runners with a qualifying time, a charity place or an official tour operator. Boston is the exception: most of its field qualifies on time.'],
    ['How long should I train for a first marathon?',
      'Sixteen to twenty weeks is the usual block, built on a base of steady running. The long run grows slowly, then tapers for the last two or three weeks.'],
    ['Why is it 42.195 kilometres?',
      'The 1908 London Olympic course ran from Windsor Castle to the royal box at White City. It measured 26 miles and 385 yards, and in 1921 that became the official distance.'],
    ['What is the wall?',
      'Somewhere around 30 kilometres the body runs low on stored glycogen and pace falls away. Steady fuelling during the race and an honest early pace are the best defence.'],
    ['Which marathon is best for a first one?',
      'Pick a flat course, a cool month and a city you will love running through. Berlin, Chicago and Valencia are famous for fast, flat roads and big crowds.'],
  ];
  const ICON = '<svg data-anm-accordion-icon class="accordion_icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
    '<path data-anm-accordion-icon-vertical d="M8 1V15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>' +
    '<path data-anm-accordion-icon-horizontal d="M1 8H15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
  const faq = document.getElementById('wm-faq-list');
  if (faq) {
    faq.innerHTML = FAQ.map(([q, a], i) =>
      `<div data-anm-accordion-item${i === 0 ? ' data-anm-open="true"' : ''} class="accordion_item">` +
      `<button data-anm-accordion-trigger class="accordion_trigger"><span class="accordion_title">${esc(q)}</span>${ICON}</button>` +
      `<div data-anm-accordion-content data-anm-accordion-stagger-text class="accordion_content"><p class="accordion_text">${esc(a)}</p></div></div>`
    ).join('');
  }

  /* ---- Drawer sub-menus: each link jumps to a section ---- */
  const SUBS = {
    majors: [['Tokyo', '#majors'], ['Boston', '#majors'], ['London', '#majors'], ['Sydney', '#majors'], ['Berlin', '#majors'], ['Chicago', '#majors'], ['New York', '#majors']],
    beyond: [['Athens Authentic', '#beyond'], ['Big Sur', '#beyond'], ['Great Wall', '#beyond'], ['Valencia', '#beyond'], ['Everest', '#beyond']],
    race: [['Anatomy of 42.195', '#course'], ['Why 42.195', '#why'], ['Questions', '#faq']],
    atlas: [['The Index', '#index'], ['Faces of the road', '#index'], ['Photo credits', '#credits']],
  };
  const stack = document.getElementById('wm-sublists');
  if (stack) {
    stack.innerHTML = Object.keys(SUBS).map((id, i) =>
      `<div class="mldm_sublist${i === 0 ? ' mldm_sublist_active' : ''}" data-anm-mldm-sublist data-anm-mldm-sublist-for="${id}" aria-hidden="${i === 0 ? 'false' : 'true'}"><ul class="mldm_list">` +
      SUBS[id].map(([label, href], j) =>
        `<li class="mldm_item"><button class="mldm_sublink" data-anm-mldm-secondary-link data-wm-href="${href}" data-wm-slide="${id === 'majors' ? j : ''}">` +
        `<span class="mldm_sublink_dot" aria-hidden="true"></span><span class="mldm_sublink_label">${esc(label)}</span></button></li>`
      ).join('') + '</ul></div>'
    ).join('');
  }
})();
