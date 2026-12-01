/* ServeQuest — app shell, router and screens */
(() => {
  'use strict';

  /* ---------- Icons (24px stroke icons) ---------- */
  const ICONS = {
    utensils: 'M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3zm0 0v7',
    home: 'M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
    waves: 'M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1',
    tree: 'M12 2 6 10h3l-4 6h14l-4-6h3zM12 16v6',
    mail: 'M3 5h18v14H3zM3 7l9 6 9-6',
    droplet: 'M12 2.7s-6 6.4-6 11a6 6 0 0 0 12 0c0-4.6-6-11-6-11z',
    users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
    book: 'M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5',
    star: 'M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z',
    flag: 'M4 22V4M4 4h13l-2 4 2 4H4',
    sparkle: 'M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9zM19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z',
    trophy: 'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3',
    check: 'M20 6 9 17l-5-5',
    clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 7v5l3 2',
    compass: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z',
    calendar: 'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4',
    pin: 'M12 22s7-6.1 7-12a7 7 0 0 0-14 0c0 5.9 7 12 7 12zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
    dollar: 'M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
    right: 'M5 12h14M13 6l6 6-6 6',
    left: 'M19 12H5M11 18l-6-6 6-6',
    external: 'M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6',
    copy: 'M9 9h11v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1',
    download: 'M12 3v12M7 10l5 5 5-5M5 21h14',
    print: 'M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z',
    bus: 'M4 4h16v13H4zM4 11h16M7 21v-4M17 21v-4M8 14h.01M16 14h.01',
    edit: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z',
    trash: 'M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6',
    alert: 'M12 3 2 21h20zM12 10v4M12 17.5h.01',
    info: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 16v-4M12 8h.01',
    x: 'M18 6 6 18M6 6l12 12',
    zap: 'M13 2 3 14h9l-1 8 10-12h-9z',
    walk: 'M13 4a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM9 22l2-6 3 3v3M7 12l2-4 4-1 2 4 3 1M11 16l1-5',
    car: 'M5 17h14v-5l-2-5H7l-2 5zM5 12h14M7.5 17v2M16.5 17v2M8 14.5h.01M16 14.5h.01',
    van: 'M2 7h13v10H2zM15 10h4l3 3v4h-7M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
    lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
    globe: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20',
  };
  const icon = (name, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${ICONS[name] || ICONS.star}"/></svg>`;

  const SDG_NAMES = {
    1: 'No Poverty', 2: 'Zero Hunger', 3: 'Good Health & Well-being', 4: 'Quality Education', 6: 'Clean Water & Sanitation',
    10: 'Reduced Inequalities', 11: 'Sustainable Cities & Communities', 13: 'Climate Action', 14: 'Life Below Water', 15: 'Life on Land', 16: 'Peace, Justice & Strong Institutions',
  };
  const SDG_COLORS = { 1: '#e5243b', 2: '#dda63a', 3: '#4c9f38', 4: '#c5192d', 6: '#26bde2', 10: '#dd1367', 11: '#fd9d24', 13: '#3f7e44', 14: '#0a97d9', 15: '#56c02b', 16: '#00689d' };
  const SDG_TEXT = n => ([2, 3, 6, 11, 14, 15].includes(n) ? '#14213d' : '#ffffff');
  const CREW_NAMES = { hunger: 'Hunger Heroes', housing: 'Home Builders', oceans: 'Wave Makers', planet: 'Green Team', elders: 'Pen Pals', health: 'Comfort Crew', inclusion: 'Unity Squad', literacy: 'Story Spreaders', gratitude: 'Thank-You Troop' };

  /* ---------- Helpers ---------- */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const questById = id => QUESTS.find(q => q.id === id);
  const costLabel = n => (n === 0 ? 'Free' : '$'.repeat(Math.min(n, 3)) + (n > 3 ? '+' : ''));
  const ageLabel = a => (a ? `Ages ${a}+` : 'All ages');
  const ext = (url, label, cls = 'link-ext') => `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ${icon('external', 'ic-sm')}<span class="sr-only"> (opens in a new tab)</span></a>`;

  /* ---------- State (localStorage, guarded) ---------- */
  const KEY = 'servequest-v1';
  const DEFAULT = { crew: { people: 40, club: '', school: '', lead: '', youngest: 18 }, plans: [], badges: [], xp: 0, causesSeen: [], quiz: null, prefs: { causes: [] } };
  let state;
  try { state = { ...DEFAULT, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { state = structuredClone(DEFAULT); }
  state.crew = { ...DEFAULT.crew, ...state.crew };
  state.prefs = { ...DEFAULT.prefs, ...state.prefs };
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* private mode: keep in memory */ } };

  /* ---------- Toasts, XP and badges ---------- */
  function toast(html, kind = '') {
    const box = $('#toasts');
    const t = document.createElement('div');
    t.className = `toast ${kind}`;
    t.innerHTML = html;
    box.appendChild(t);
    setTimeout(() => t.classList.add('out'), 3600);
    setTimeout(() => t.remove(), 4200);
  }
  function addXp(n, why) {
    state.xp += n; save(); renderXp();
    toast(`${icon('zap')}<span><strong>+${n} XP</strong> ${esc(why)}</span>`, 'xp');
  }
  function award(id) {
    if (state.badges.includes(id)) return;
    const b = BADGES.find(x => x.id === id);
    state.badges.push(id); save();
    toast(`<span class="toast-badge">${icon(b.icon)}</span><span><strong>Badge unlocked: ${esc(b.name)}</strong><br>${esc(b.desc)}</span>`, 'unlock');
  }
  function level() {
    let cur = LEVELS[0], next = null;
    for (let i = 0; i < LEVELS.length; i++) { if (state.xp >= LEVELS[i].xp) { cur = LEVELS[i]; next = LEVELS[i + 1] || null; } }
    const pct = next ? Math.round(((state.xp - cur.xp) / (next.xp - cur.xp)) * 100) : 100;
    return { cur, next, pct, num: LEVELS.indexOf(cur) + 1 };
  }
  function renderXp() {
    const l = level();
    $('#xp-pill').innerHTML = `<span class="lvl">Lv ${l.num}</span> ${state.xp} XP`;
    $('#xp-pill').setAttribute('aria-label', `Club level ${l.num}, ${l.cur.name}, ${state.xp} experience points. Go to My Quests.`);
  }
  function confetti() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = document.createElement('div');
    box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
    const colors = ['#5fb8c3', '#e8eba8', '#a9b9ef', '#f7b9ae', '#9fd6a6'];
    for (let i = 0; i < 60; i++) {
      const p = document.createElement('i');
      p.style.left = Math.random() * 100 + 'vw';
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = Math.random() * 0.6 + 's';
      p.style.transform = `rotate(${Math.random() * 360}deg)`;
      box.appendChild(p);
    }
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 3200);
  }

  /* ---------- Crew dialog ---------- */
  function renderCrewChip() {
    $('#crew-chip-text').innerHTML = `${state.crew.club ? `<span class="chip-club">${esc(state.crew.club)} · </span>` : ''}${state.crew.people} people`;
  }
  function openCrew() {
    const d = $('#crew-dialog');
    $('#crew-club').value = state.crew.club;
    $('#crew-school').value = state.crew.school;
    $('#crew-people').value = state.crew.people;
    $('#crew-youngest').value = state.crew.youngest;
    d.showModal();
  }
  function bindCrew() {
    $('#crew-chip').addEventListener('click', openCrew);
    $('#crew-form').addEventListener('submit', e => {
      e.preventDefault();
      const people = Math.min(100, Math.max(15, +$('#crew-people').value || 40));
      state.crew = { ...state.crew, club: $('#crew-club').value.trim(), school: $('#crew-school').value.trim(), people, youngest: +$('#crew-youngest').value || 18 };
      save(); renderCrewChip(); $('#crew-dialog').close(); route();
      toast(`${icon('users')}<span>Crew updated: <strong>${people} people</strong></span>`);
    });
    $('#crew-cancel').addEventListener('click', () => $('#crew-dialog').close());
  }

  /* ---------- Shared pieces ---------- */
  function fitBadge(q, people) {
    const f = Planner.fit(q, people);
    return `<span class="fit fit-${f.level}">${icon(f.level === 'great' ? 'check' : f.level === 'small' ? 'info' : 'users', 'ic-sm')} ${esc(f.label)}</span>`;
  }
  function causePill(key, small = false) {
    const c = CAUSES[key];
    return `<span class="cause-pill ${small ? 'sm' : ''}" style="--c:${c.color};--ci:${c.ink};--cd:${c.dark}">${icon(c.icon, 'ic-sm')} ${esc(c.name)}</span>`;
  }
  function questCard(q, people) {
    const c = CAUSES[q.cause];
    return `
    <article class="qcard" style="--c:${c.color};--ci:${c.ink};--cd:${c.dark}">
      <div class="qcard-top">
        <span class="qcard-icon">${icon(c.icon)}</span>
        ${fitBadge(q, people)}
      </div>
      <div class="qcard-body">
        <p class="eyebrow">${esc(c.name)} · ${esc(q.org)}</p>
        <h3><a href="#/quest/${q.id}" class="stretch">${esc(q.title)}</a></h3>
        <p class="qcard-sum">${esc(q.summary)}</p>
        <ul class="meta" aria-label="Quick facts">
          <li>${icon('clock', 'ic-sm')} ${q.hours} hr</li>
          <li>${icon('users', 'ic-sm')} ${ageLabel(q.minAge)}</li>
          <li>${icon('dollar', 'ic-sm')} ${costLabel(q.cost)}</li>
          <li>${icon('calendar', 'ic-sm')} ${q.leadWeeks} wk notice</li>
        </ul>
      </div>
      <div class="qcard-foot">
        <span class="xp-tag">+${q.xp} XP</span>
        <a class="btn btn-sm btn-primary" href="#/plan/${q.id}">Plan it ${icon('right', 'ic-sm')}</a>
      </div>
    </article>`;
  }
  function teamDots(q, people, max = 100) {
    const s = Planner.shifts(q, people);
    const palette = ['#2a7c86', '#7f96d6', '#a9ae5c', '#e59a8c', '#5fb8c3', '#10265b', '#d9b85a', '#8cc49a'];
    return `<div class="dots" role="img" aria-label="${people} volunteers in ${s.count} team${s.count > 1 ? 's' : ''}">
      ${s.sizes.map((n, i) => `<div class="dot-team"><span class="dot-label">${s.count > 1 ? `Team ${i + 1}` : 'Everyone'} · ${n}</span><div class="dot-grid">${('<i style="background:' + palette[i % palette.length] + '"></i>').repeat(Math.min(n, max))}</div></div>`).join('')}
    </div>`;
  }
  function crewSlider(id, value, label = 'How big is your crew?') {
    return `<div class="crew-slider">
      <label for="${id}">${esc(label)}</label>
      <div class="slider-row">
        <input type="range" id="${id}" min="15" max="100" step="1" value="${value}" aria-describedby="${id}-out">
        <output id="${id}-out" for="${id}" class="slider-out"><strong>${value}</strong> people</output>
      </div>
      <div class="slider-scale" aria-hidden="true"><span>15</span><span>50</span><span>100</span></div>
    </div>`;
  }
  function bindCrewSlider(id, onChange) {
    const el = $('#' + id);
    if (!el) return;
    const setFill = () => el.style.setProperty('--fill', `${((el.value - 15) / 85) * 100}%`);
    setFill();
    el.addEventListener('input', () => {
      $(`#${id}-out`).innerHTML = `<strong>${el.value}</strong> people`;
      setFill();
      state.crew.people = +el.value; save(); renderCrewChip();
      onChange && onChange(+el.value);
    });
  }

  /* ---------- Screens ---------- */
  function Home() {
    const people = state.crew.people;
    const featured = [...QUESTS].filter(q => q.minGroup <= 100 && q.id !== 'fmsc-mobilepack')
      .sort((a, b) => Planner.fit(b, people).score - Planner.fit(a, people).score || a.leadWeeks - b.leadWeeks).slice(0, 3);
    return `
    <section class="hero">
      <div class="hero-copy">
        <p class="kicker">${icon('compass', 'ic-sm')} For student organizations of 15–100</p>
        <h1>Service events your <span class="hl">whole club</span> can actually join.</h1>
        <p class="lede">Most volunteer sites are built for one person at a time. ServeQuest helps big clubs find real opportunities that fit their size, learn why each cause matters, and plan the whole day: shifts, rides, roles, timeline and the email to the organization.</p>
        <form class="hero-form" id="hero-form">
          ${crewSlider('hero-people', people)}
          <fieldset class="chip-set">
            <legend>What does your club care about? <span class="muted">(optional)</span></legend>
            ${Object.entries(CAUSES).map(([k, c]) => `<label class="chip" style="--c:${c.color};--ci:${c.ink};--cd:${c.dark}"><input type="checkbox" name="cause" value="${k}" ${state.prefs.causes.includes(k) ? 'checked' : ''}>${icon(c.icon, 'ic-sm')} ${esc(c.name)}</label>`).join('')}
          </fieldset>
          <div class="hero-actions">
            <button class="btn btn-primary btn-lg" type="submit">Find our quests ${icon('right')}</button>
            <a class="btn btn-ghost btn-lg" href="#/quiz">${icon('sparkle')} Not sure? Take the Cause Match quiz</a>
          </div>
        </form>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="ticket t1"><span class="ticket-ic" style="--c:#f3f0c4;--ci:#4f5420;--cd:#3d3c15;background:var(--tint);color:var(--ink)">${icon('utensils')}</span><div><b>Meal Packaging Party</b><small>Whole crew · ~10,000 meals</small></div></div>
        <div class="ticket t2"><span class="ticket-ic" style="--c:#fbe3d2;--ci:#6b4a2a;--cd:#4d2f1d;background:var(--tint);color:var(--ink)">${icon('home')}</span><div><b>Habitat Build Day</b><small>3 teams over 3 days</small></div></div>
        <div class="ticket t3"><span class="ticket-ic" style="--c:#cdeef2;--ci:#1f5c64;--cd:#0f4450;background:var(--tint);color:var(--ink)">${icon('waves')}</span><div><b>Shoreline Cleanup</b><small>+120 XP · Free</small></div></div>
        <div class="hero-badge">${icon('trophy')}<span>Century Club</span></div>
      </div>
    </section>

    <section class="steps" aria-labelledby="how">
      <h2 id="how" class="section-title">How a quest works</h2>
      <ol class="step-list">
        <li><span class="step-n">1</span><h3>Discover</h3><p>See quests filtered by what fits your crew size, age range, budget and cause. Each one shows if everyone can serve at once or needs to split up.</p></li>
        <li><span class="step-n">2</span><h3>Learn</h3><p>Every quest links to a cause guide with real facts and the UN Sustainable Development Goal it supports, so members know <em>why</em> they are showing up.</p></li>
        <li><span class="step-n">3</span><h3>Plan</h3><p>Auto-split teams, count drivers, assign leaders, get a backwards timeline, and copy a ready-to-send email to the real organization.</p></li>
        <li><span class="step-n">4</span><h3>Celebrate</h3><p>Log turnout and service hours, level up your club and unlock badges you can show at the next recruitment fair.</p></li>
      </ol>
    </section>

    <section class="why" aria-labelledby="why">
      <div class="why-copy">
        <h2 id="why" class="section-title">Why this matters</h2>
        <p>Formal volunteering in the U.S. fell from 30% in 2019 to 23.2% in 2021, then rebounded to 28.3% in 2023, still below pre-pandemic levels. Student organizations are one of the easiest ways to bring people back, but club leaders tell the same story: a 60-person club finds an opportunity, and it caps out at 12.</p>
        <p class="src">Source: <a href="https://americorps.gov/sites/default/files/document/2024-12/Final%20PPT_%20FY25%20AmeriCorps%20Webinar%201_Taking%20the%20Pulse%20of%20Our%20Nation%27s%20Civic%20Health_508.pdf" target="_blank" rel="noopener">AmeriCorps, Volunteering and Civic Life in America (CEV 2017–2023)</a></p>
      </div>
      <div class="why-stats">
        <div class="stat"><span class="stat-n">28.3%</span><span class="stat-l">of Americans formally volunteered in 2023</span></div>
        <div class="stat"><span class="stat-n">34.1%</span><span class="stat-l">volunteering rate for ages 16–17, the highest of any age group</span></div>
        <div class="stat"><span class="stat-n">20–25</span><span class="stat-l">volunteers is a typical cap for a Habitat build day</span></div>
      </div>
    </section>

    <section aria-labelledby="feat">
      <div class="section-head">
        <h2 id="feat" class="section-title">Top picks for a crew of <span id="feat-n">${people}</span></h2>
        <a class="btn btn-ghost" href="#/explore">See all ${QUESTS.length} quests ${icon('right', 'ic-sm')}</a>
      </div>
      <div class="qgrid" id="feat-grid">${featured.map(q => questCard(q, people)).join('')}</div>
    </section>`;
  }
  function bindHome() {
    bindCrewSlider('hero-people', n => {
      $('#feat-n').textContent = n;
      const featured = [...QUESTS].filter(q => q.id !== 'fmsc-mobilepack').sort((a, b) => Planner.fit(b, n).score - Planner.fit(a, n).score || a.leadWeeks - b.leadWeeks).slice(0, 3);
      $('#feat-grid').innerHTML = featured.map(q => questCard(q, n)).join('');
    });
    $('#hero-form').addEventListener('submit', e => {
      e.preventDefault();
      state.prefs.causes = $$('input[name=cause]:checked').map(i => i.value); save();
      location.hash = '#/explore';
    });
  }

  /* Explore */
  const filters = { setting: 'any', maxCost: 4, wholeCrew: false, sort: 'fit' };
  function Explore() {
    const p = state.crew.people;
    return `
    <div class="page-head">
      <h1>Explore quests</h1>
      <p class="lede">Real organizations that welcome groups. Results update as you change filters.</p>
    </div>
    <div class="explore">
      <aside class="filters" aria-label="Filters">
        ${crewSlider('ex-people', p, 'Crew size')}
        <fieldset class="fgroup">
          <legend>Causes</legend>
          <div class="chip-set tight">
          ${Object.entries(CAUSES).map(([k, c]) => `<label class="chip" style="--c:${c.color};--ci:${c.ink};--cd:${c.dark}"><input type="checkbox" name="fcause" value="${k}" ${state.prefs.causes.includes(k) ? 'checked' : ''}>${icon(c.icon, 'ic-sm')} ${esc(c.name)}</label>`).join('')}
          </div>
        </fieldset>
        <fieldset class="fgroup">
          <legend>Where</legend>
          <div class="seg">
            ${[['any', 'Anywhere'], ['campus', 'On campus'], ['offsite', 'Off campus']].map(([v, l]) => `<label><input type="radio" name="fsetting" value="${v}" ${filters.setting === v ? 'checked' : ''}><span>${l}</span></label>`).join('')}
          </div>
        </fieldset>
        <div class="fgroup">
          <label for="fcost" class="flabel">Budget</label>
          <select id="fcost">
            ${[[4, 'Any budget'], [0, 'Free only'], [1, 'Up to $'], [2, 'Up to $$'], [3, 'Up to $$$']].map(([v, l]) => `<option value="${v}" ${filters.maxCost == v ? 'selected' : ''}>${l}</option>`).join('')}
          </select>
        </div>
        <div class="fgroup">
          <label for="fage" class="flabel">Youngest member's age</label>
          <input type="number" id="fage" min="5" max="99" value="${state.crew.youngest}" inputmode="numeric">
        </div>
        <label class="switch"><input type="checkbox" id="fwhole" ${filters.wholeCrew ? 'checked' : ''}><span class="track" aria-hidden="true"></span> Everyone serves at the same time</label>
        <button class="btn btn-ghost btn-sm" id="freset" type="button">Reset filters</button>
      </aside>
      <section class="results" aria-labelledby="res-count">
        <div class="results-bar">
          <p id="res-count" aria-live="polite"></p>
          <label class="sort">Sort by
            <select id="fsort">
              <option value="fit" ${filters.sort === 'fit' ? 'selected' : ''}>Best fit for crew</option>
              <option value="lead" ${filters.sort === 'lead' ? 'selected' : ''}>Least notice needed</option>
              <option value="hours" ${filters.sort === 'hours' ? 'selected' : ''}>Shortest</option>
              <option value="xp" ${filters.sort === 'xp' ? 'selected' : ''}>Most XP</option>
            </select>
          </label>
        </div>
        <div class="qgrid" id="ex-grid"></div>
        <div class="find-more">
          <h2>Can't find the right fit?</h2>
          <ul>${FIND_MORE.map(f => `<li>${f.url ? ext(f.url, f.name) : `<strong>${esc(f.name)}</strong>`}<span>${esc(f.note)}</span></li>`).join('')}</ul>
        </div>
      </section>
    </div>`;
  }
  function bindExplore() {
    const draw = () => {
      const p = state.crew.people;
      const causes = $$('input[name=fcause]:checked').map(i => i.value);
      state.prefs.causes = causes; save();
      filters.setting = $('input[name=fsetting]:checked').value;
      filters.maxCost = +$('#fcost').value;
      filters.wholeCrew = $('#fwhole').checked;
      filters.sort = $('#fsort').value;
      const age = +$('#fage').value || 0;
      if (age) { state.crew.youngest = age; save(); }
      let list = QUESTS.filter(q =>
        (!causes.length || causes.includes(q.cause)) &&
        (filters.setting === 'any' || q.setting === filters.setting) &&
        (filters.maxCost >= 4 || q.cost <= filters.maxCost) &&
        (!age || !q.minAge || age >= q.minAge) &&
        (!filters.wholeCrew || Planner.shifts(q, p).fitsOne));
      const sorters = {
        fit: (a, b) => Planner.fit(b, p).score - Planner.fit(a, p).score || a.leadWeeks - b.leadWeeks,
        lead: (a, b) => a.leadWeeks - b.leadWeeks,
        hours: (a, b) => a.hours - b.hours,
        xp: (a, b) => b.xp - a.xp,
      };
      list.sort(sorters[filters.sort]);
      $('#res-count').innerHTML = `<strong>${list.length}</strong> quest${list.length === 1 ? '' : 's'} for a crew of <strong>${p}</strong>`;
      $('#ex-grid').innerHTML = list.length ? list.map(q => questCard(q, p)).join('') :
        `<div class="empty">${icon('compass')}<h3>No quests match all of those filters</h3><p>Try a different budget, or turn off "Everyone serves at the same time". Big crews can still split into teams.</p><button class="btn btn-primary" id="freset2" type="button">Reset filters</button></div>`;
      const r2 = $('#freset2'); if (r2) r2.addEventListener('click', reset);
    };
    const reset = () => {
      Object.assign(filters, { setting: 'any', maxCost: 4, wholeCrew: false, sort: 'fit' });
      state.prefs.causes = []; save(); route();
    };
    bindCrewSlider('ex-people', draw);
    $('.filters').addEventListener('change', draw);
    $('#fage').addEventListener('input', draw);
    $('#fsort').addEventListener('change', draw);
    $('#freset').addEventListener('click', reset);
    draw();
  }

  /* Quest detail */
  function Quest(id) {
    const q = questById(id);
    if (!q) return NotFound();
    const c = CAUSES[q.cause];
    const p = state.crew.people;
    const s = Planner.shifts(q, p);
    const im = Planner.impact(q, p);
    const mail = Planner.outreachEmail(q, { ...state.crew, people: p, date: '' });
    return `
    <nav class="crumbs" aria-label="Breadcrumb"><a href="#/explore">${icon('left', 'ic-sm')} All quests</a></nav>
    <section class="qhero" style="--c:${c.color};--ci:${c.ink};--cd:${c.dark}">
      <div>
        <p class="eyebrow">${causePill(q.cause)} <span class="xp-tag">+${q.xp} XP</span></p>
        <h1>${esc(q.title)}</h1>
        <p class="org">with <strong>${esc(q.org.replace(/^Your /, 'your '))}</strong></p>
        <p class="lede">${esc(q.summary)}</p>
        <ul class="meta lg">
          <li>${icon('clock', 'ic-sm')} ${q.hours} hours</li>
          <li>${icon('users', 'ic-sm')} ${ageLabel(q.minAge)} <span class="muted">(typical)</span></li>
          <li>${icon('dollar', 'ic-sm')} ${costLabel(q.cost)}</li>
          <li>${icon('calendar', 'ic-sm')} Contact ~${q.leadWeeks} weeks ahead</li>
          <li>${icon('pin', 'ic-sm')} ${q.setting === 'campus' ? 'On campus' : 'Off campus'}</li>
        </ul>
      </div>
    </section>

    <div class="qlayout">
      <div class="qmain">
        <section class="card">
          <h2>What you'll do</h2>
          <ul class="checks">${q.doing.map(d => `<li>${icon('check', 'ic-sm')} ${esc(d)}</li>`).join('')}</ul>
          <p class="vibe">${icon('sparkle', 'ic-sm')} Vibe: ${esc(q.vibe)}</p>
        </section>

        <section class="card learn-card" style="--c:${c.color};--ci:${c.ink};--cd:${c.dark}">
          <h2>Why it matters</h2>
          <p>${esc(c.learn)}</p>
          <div class="didyou"><span class="didyou-l">Did you know?</span><p>${esc(c.fact)}</p><p class="src">Source: ${ext(c.factSource.url, c.factSource.label)}</p></div>
          <div class="sdgs">${c.sdg.map(n => `<a class="sdg" style="--sdg:${SDG_COLORS[n]};--sdgt:${SDG_TEXT(n)}" href="https://sdgs.un.org/goals/goal${n}" target="_blank" rel="noopener"><b>${n}</b><span>${SDG_NAMES[n]}</span><span class="sr-only"> (UN goal, opens in a new tab)</span></a>`).join('')}</div>
          <a class="btn btn-ghost btn-sm" href="#/learn/${q.cause}">More about ${esc(c.name.toLowerCase())} ${icon('right', 'ic-sm')}</a>
        </section>

        <section class="card">
          <h2>What to bring</h2>
          <ul class="checks">${q.bring.map(d => `<li>${icon('check', 'ic-sm')} ${esc(d)}</li>`).join('')}</ul>
          <p class="note">${icon('dollar', 'ic-sm')} <strong>Cost:</strong> ${esc(q.costNote)}</p>
        </section>

        <section class="card contact" aria-labelledby="contact-h">
          <h2 id="contact-h">Get in touch</h2>
          <p>${esc(q.contact.how)}</p>
          <div class="contact-links">
            ${ext(q.contact.site, q.contact.siteLabel, 'btn btn-primary')}
            ${q.contact.email ? `<a class="btn btn-ghost" href="mailto:${esc(q.contact.email)}?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(mail.body)}">${icon('mail', 'ic-sm')} ${esc(q.contact.email)}</a>` : ''}
            ${q.contact.extra.map(x => ext(x.url, x.label)).join('')}
          </div>
          <h3>Questions to ask</h3>
          <ol class="ask">${q.ask.map(a => `<li>${esc(a)}</li>`).join('')}</ol>
          <details class="email-preview">
            <summary>${icon('mail', 'ic-sm')} Preview the outreach email we'll write for you</summary>
            <pre>${esc(mail.body)}</pre>
            <button class="btn btn-ghost btn-sm" type="button" data-copy="${esc(mail.subject + '\n\n' + mail.body)}">${icon('copy', 'ic-sm')} Copy email</button>
          </details>
        </section>
      </div>

      <aside class="qside">
        <div class="card sticky">
          <h2 class="h3">For your crew of ${p}</h2>
          ${fitBadge(q, p)}
          ${teamDots(q, p)}
          <p class="small">${s.fitsOne ? `${esc(q.org)} can usually host everyone together.` : `${esc(q.org)} typically hosts about ${q.cap} at a time, so ServeQuest splits you into ${s.count} teams${s.days > 1 ? ` over ${s.days} days` : ' on the same day'}.`}</p>
          <div class="impact-mini">
            <div><span class="num">${im.hours}</span><span>service hours</span></div>
            ${im.extra ? `<div><span class="num">${im.extra.lo.toLocaleString()}${im.extra.hi !== im.extra.lo ? '–' + im.extra.hi.toLocaleString() : ''}</span><span>${esc(im.extra.unit)}${im.extra.estimate ? '*' : ''}</span></div>` : ''}
          </div>
          ${im.extra ? `<p class="tiny">${im.extra.estimate ? '*' : ''}${esc(im.extra.note)}</p>` : ''}
          <a class="btn btn-primary btn-block" href="#/plan/${q.id}">${icon('flag', 'ic-sm')} Plan this quest</a>
          <button class="btn btn-ghost btn-block btn-sm" type="button" id="edit-crew-side">${icon('edit', 'ic-sm')} Change crew size</button>
        </div>
      </aside>
    </div>`;
  }
  function bindQuest() {
    const b = $('#edit-crew-side'); if (b) b.addEventListener('click', openCrew);
  }

  /* Learn */
  function Learn(key) {
    if (key && CAUSES[key]) return CauseDetail(key);
    return `
    <div class="page-head">
      <h1>Learn the causes</h1>
      <p class="lede">Every quest connects to a bigger problem and to one of the United Nations' <a href="https://sdgs.un.org/goals" target="_blank" rel="noopener">Sustainable Development Goals</a>. Flip a card for a fact, or open it to see quests.</p>
      <p class="progress-note">${icon('book', 'ic-sm')} Explored <strong>${state.causesSeen.length}</strong> of ${Object.keys(CAUSES).length} causes${state.badges.includes('learner') ? ' · Cause Curious badge earned' : ' · explore 5 to earn a badge'}</p>
    </div>
    <div class="cause-grid">
      ${Object.entries(CAUSES).map(([k, c]) => `
      <article class="flip" style="--c:${c.color};--ci:${c.ink};--cd:${c.dark}">
        <div class="flip-inner">
          <div class="flip-front">
            <span class="cause-icon">${icon(c.icon)}</span>
            <h2>${esc(c.name)}</h2>
            <p>${esc(c.tagline)}</p>
            <div class="sdg-mini">${c.sdg.map(n => `<span style="background:${SDG_COLORS[n]};color:${SDG_TEXT(n)}" title="SDG ${n}: ${SDG_NAMES[n]}">SDG ${n}</span>`).join('')}</div>
            ${state.causesSeen.includes(k) ? `<span class="seen">${icon('check', 'ic-sm')} Explored</span>` : ''}
          </div>
          <div class="flip-back">
            <p class="didyou-l">Did you know?</p>
            <p>${esc(c.fact)}</p>
          </div>
        </div>
        <div class="flip-actions">
          <button class="btn btn-ghost btn-sm" type="button" data-flip aria-pressed="false">${icon('sparkle', 'ic-sm')} Fun fact</button>
          <a class="btn btn-primary btn-sm" href="#/learn/${k}">Open ${icon('right', 'ic-sm')}</a>
        </div>
      </article>`).join('')}
    </div>
    <section class="quiz-cta">
      <div><h2>Which cause fits your club?</h2><p>Five quick questions, one crew personality, and a list of quests that match.</p></div>
      <a class="btn btn-primary btn-lg" href="#/quiz">${icon('sparkle')} Take Cause Match</a>
    </section>`;
  }
  function CauseDetail(key) {
    const c = CAUSES[key];
    if (!state.causesSeen.includes(key)) {
      state.causesSeen.push(key); save();
      setTimeout(() => { addXp(10, `for learning about ${c.name.toLowerCase()}`); if (state.causesSeen.length >= 5) award('learner'); }, 300);
    }
    const qs = QUESTS.filter(q => q.cause === key);
    return `
    <nav class="crumbs" aria-label="Breadcrumb"><a href="#/learn">${icon('left', 'ic-sm')} All causes</a></nav>
    <section class="qhero" style="--c:${c.color};--ci:${c.ink};--cd:${c.dark}">
      <div>
        <span class="cause-icon lg">${icon(c.icon)}</span>
        <h1>${esc(c.name)}</h1>
        <p class="lede">${esc(c.learn)}</p>
      </div>
    </section>
    <div class="cause-detail">
      <section class="card didyou big"><span class="didyou-l">Did you know?</span><p>${esc(c.fact)}</p><p class="src">Source: ${ext(c.factSource.url, c.factSource.label)}</p></section>
      <section class="card">
        <h2>UN Sustainable Development Goals</h2>
        <div class="sdgs">${c.sdg.map(n => `<a class="sdg" style="--sdg:${SDG_COLORS[n]};--sdgt:${SDG_TEXT(n)}" href="https://sdgs.un.org/goals/goal${n}" target="_blank" rel="noopener"><b>${n}</b><span>${SDG_NAMES[n]}</span><span class="sr-only"> (opens in a new tab)</span></a>`).join('')}</div>
      </section>
      <section class="card">
        <h2>Ways a big group can help</h2>
        <ul class="checks">${c.actions.map(a => `<li>${icon('check', 'ic-sm')} ${esc(a)}</li>`).join('')}</ul>
      </section>
    </div>
    <h2 class="section-title">Quests for ${esc(c.name.toLowerCase())}</h2>
    <div class="qgrid">${qs.map(q => questCard(q, state.crew.people)).join('')}</div>`;
  }
  function bindLearn() {
    $$('[data-flip]').forEach(b => b.addEventListener('click', () => {
      const card = b.closest('.flip');
      const on = card.classList.toggle('flipped');
      b.setAttribute('aria-pressed', on);
      b.innerHTML = `${icon('sparkle', 'ic-sm')} ${on ? 'Flip back' : 'Fun fact'}`;
    }));
  }

  /* Quiz */
  let quiz = { i: 0, scores: {}, picks: [] };
  function Quiz() {
    if (quiz.i >= QUIZ.length) return QuizResult();
    const item = QUIZ[quiz.i];
    return `
    <div class="quiz">
      <p class="eyebrow">Cause Match · Question ${quiz.i + 1} of ${QUIZ.length}</p>
      <div class="qbar" role="progressbar" aria-valuemin="0" aria-valuemax="${QUIZ.length}" aria-valuenow="${quiz.i}" aria-label="Quiz progress"><span style="width:${(quiz.i / QUIZ.length) * 100}%"></span></div>
      <h1 id="quiz-q" tabindex="-1">${esc(item.q)}</h1>
      <div class="answers" role="group" aria-labelledby="quiz-q">
        ${item.a.map((a, j) => `<button class="answer" type="button" data-ans="${j}"><span class="ans-key">${'ABCD'[j]}</span>${esc(a.t)}</button>`).join('')}
      </div>
      ${quiz.i > 0 ? `<button class="btn btn-ghost btn-sm" id="quiz-back" type="button">${icon('left', 'ic-sm')} Back</button>` : ''}
    </div>`;
  }
  function QuizResult() {
    const ranked = Object.entries(quiz.scores).sort((a, b) => b[1] - a[1]);
    const [top, second] = [ranked[0][0], (ranked[1] || ranked[0])[0]];
    const c = CAUSES[top];
    const qs = QUESTS.filter(q => q.cause === top || q.cause === second).slice(0, 3);
    if (!state.quiz) { setTimeout(() => { addXp(25, 'for finishing Cause Match'); award('quiz'); }, 300); }
    state.quiz = { top, second }; save();
    return `
    <div class="quiz result" style="--c:${c.color};--ci:${c.ink};--cd:${c.dark}">
      <p class="eyebrow">Your crew personality</p>
      <span class="cause-icon xl">${icon(c.icon)}</span>
      <h1>You're the <span class="hl">${esc(CREW_NAMES[top])}</span></h1>
      <p class="lede">Your club leans toward <strong>${esc(c.name.toLowerCase())}</strong>, with a side of <strong>${esc(CAUSES[second].name.toLowerCase())}</strong>. ${esc(c.learn)}</p>
      <div class="hero-actions center">
        <a class="btn btn-primary" href="#/learn/${top}">Learn about ${esc(c.name.toLowerCase())} ${icon('right', 'ic-sm')}</a>
        <button class="btn btn-ghost" id="quiz-again" type="button">Retake quiz</button>
      </div>
    </div>
    <h2 class="section-title">Quests that match</h2>
    <div class="qgrid">${qs.map(q => questCard(q, state.crew.people)).join('')}</div>`;
  }
  function bindQuiz() {
    $$('[data-ans]').forEach(b => b.addEventListener('click', () => {
      const a = QUIZ[quiz.i].a[+b.dataset.ans];
      quiz.picks.push(a.c);
      Object.entries(a.c).forEach(([k, v]) => { quiz.scores[k] = (quiz.scores[k] || 0) + v; });
      quiz.i++;
      render(Quiz(), bindQuiz, '#quiz-q');
    }));
    const back = $('#quiz-back');
    if (back) back.addEventListener('click', () => {
      const last = quiz.picks.pop();
      Object.entries(last).forEach(([k, v]) => { quiz.scores[k] -= v; });
      quiz.i--;
      render(Quiz(), bindQuiz, '#quiz-q');
    });
    const again = $('#quiz-again');
    if (again) again.addEventListener('click', () => { quiz = { i: 0, scores: {}, picks: [] }; render(Quiz(), bindQuiz, '#quiz-q'); });
  }

  /* Planner wizard */
  let draft = null;
  const STEPS = ['Basics', 'Crew & rides', 'Timeline', 'Share & save'];
  function newDraft(q) {
    const d = Planner.addDays(Planner.today(), Math.max(q.leadWeeks * 7, 21));
    const sat = Planner.addDays(d, (6 - d.getDay() + 7) % 7);
    return {
      id: 'p' + Date.now().toString(36), questId: q.id, step: 0, saved: false,
      date: Planner.iso(sat), time: '09:00', people: state.crew.people, youngest: state.crew.youngest,
      transport: q.setting === 'campus' ? 'walk' : 'carpool',
      club: state.crew.club, school: state.crew.school, lead: state.crew.lead,
      checklist: {}, status: 'planned', createdAt: Date.now(),
    };
  }
  function Plan(arg) {
    if (arg && arg.startsWith('edit-')) {
      const p = state.plans.find(x => x.id === arg.slice(5));
      if (!p) return NotFound();
      if (!draft || draft.id !== p.id) draft = { ...p, step: draft && draft.id === p.id ? draft.step : 0 };
    } else {
      const q = questById(arg);
      if (!q) return NotFound();
      if (!draft || draft.questId !== q.id || draft.saved) draft = newDraft(q);
    }
    const q = questById(draft.questId);
    const c = CAUSES[q.cause];
    return `
    <nav class="crumbs" aria-label="Breadcrumb"><a href="#/quest/${q.id}">${icon('left', 'ic-sm')} ${esc(q.title)}</a></nav>
    <div class="plan-head" style="--c:${c.color};--ci:${c.ink};--cd:${c.dark}">
      <span class="cause-icon">${icon(c.icon)}</span>
      <div><p class="eyebrow">Quest planner</p><h1>${esc(q.title)} <span class="muted">with ${esc(q.org.replace(/^Your /, 'your '))}</span></h1></div>
    </div>
    <ol class="stepper" aria-label="Planner steps">
      ${STEPS.map((s, i) => `<li><button type="button" data-step="${i}" class="${i === draft.step ? 'current' : i < draft.step ? 'done' : ''}" ${i === draft.step ? 'aria-current="step"' : ''}><span class="sn">${i < draft.step ? icon('check', 'ic-sm') : i + 1}</span><span class="sl">${s}</span></button></li>`).join('')}
    </ol>
    <div class="plan-body">
      <section class="plan-step card" aria-labelledby="step-h" id="plan-step">${planStep(q)}</section>
      <aside class="plan-side card" id="plan-side" aria-label="Plan summary">${planSide(q)}</aside>
    </div>
    <div class="plan-nav">
      ${draft.step > 0 ? `<button class="btn btn-ghost" type="button" id="prev">${icon('left', 'ic-sm')} Back</button>` : '<span></span>'}
      ${draft.step < STEPS.length - 1 ? `<button class="btn btn-primary" type="button" id="next">Next: ${STEPS[draft.step + 1]} ${icon('right', 'ic-sm')}</button>` : ''}
    </div>`;
  }
  function alerts(q) {
    return Planner.readiness(q, draft).map(a => `<div class="alert alert-${a.level}" role="${a.level === 'bad' || a.level === 'warn' ? 'alert' : 'status'}">${icon(a.level === 'good' ? 'check' : a.level === 'info' ? 'info' : 'alert', 'ic-sm')}<span>${esc(a.text)}</span></div>`).join('');
  }
  function planStep(q) {
    const s = Planner.shifts(q, draft.people);
    if (draft.step === 0) {
      return `
      <h2 id="step-h">The basics</h2>
      <div class="form-grid">
        <div class="field"><label for="f-club">Club name</label><input id="f-club" value="${esc(draft.club)}" placeholder="e.g. Pre-Med Society" autocomplete="organization"></div>
        <div class="field"><label for="f-school">School</label><input id="f-school" value="${esc(draft.school)}" placeholder="e.g. State University"></div>
        <div class="field"><label for="f-lead">Your name (quest lead)</label><input id="f-lead" value="${esc(draft.lead)}" autocomplete="name"></div>
        <div class="field"><label for="f-date">Event date</label><input type="date" id="f-date" value="${draft.date}"></div>
        <div class="field"><label for="f-time">Start time</label><input type="time" id="f-time" value="${draft.time}"></div>
        <div class="field"><label for="f-young">Youngest member's age</label><input type="number" id="f-young" min="5" max="99" value="${draft.youngest}" inputmode="numeric"></div>
      </div>
      ${crewSlider('f-people', draft.people, 'Expected turnout')}
      <fieldset class="transport">
        <legend>How is everyone getting there?</legend>
        <div class="tgrid">
        ${Object.entries(Planner.TRANSPORT).map(([k, t]) => `<label class="tcard"><input type="radio" name="transport" value="${k}" ${draft.transport === k ? 'checked' : ''}><span>${icon(k === 'walk' ? 'walk' : k === 'carpool' ? 'car' : k === 'vans' ? 'van' : 'bus')}<b>${esc(t.label)}</b></span></label>`).join('')}
        </div>
      </fieldset>
      <div id="alerts" class="alerts" aria-live="polite">${alerts(q)}</div>`;
    }
    if (draft.step === 1) {
      const roles = Planner.roles(q, draft.people, draft.transport);
      const t = Planner.transportPlan(draft.transport, draft.people);
      const [h, m] = draft.time.split(':').map(Number);
      const shiftTime = i => {
        const idx = i % Math.max(1, q.shiftsPerDay);
        const start = h * 60 + m + idx * (q.hours * 60 + 30);
        const f = x => { const hh = Math.floor(x / 60) % 24, mm = x % 60; return `${(hh % 12) || 12}:${String(mm).padStart(2, '0')} ${hh < 12 ? 'AM' : 'PM'}`; };
        return `${f(start)} – ${f(start + q.hours * 60)}`;
      };
      const d0 = Planner.parseDate(draft.date);
      return `
      <h2 id="step-h">Crew & rides</h2>
      <p class="muted">${s.fitsOne ? `Good news: ${esc(q.org)} can usually host all ${draft.people} of you together.` : `${esc(q.org)} typically hosts about ${q.cap} people at once, so we split your ${draft.people} volunteers into ${s.count} balanced teams.`}</p>
      <div class="teams">
        ${s.sizes.map((n, i) => {
          const day = Math.floor(i / Math.max(1, q.shiftsPerDay));
          const date = d0 ? Planner.fmt(Planner.addDays(d0, day * 7), { weekday: 'short', month: 'short', day: 'numeric' }) : '';
          return `<div class="team"><span class="team-n">${esc(Planner.TEAM_NAMES[i % Planner.TEAM_NAMES.length])}</span><span class="team-size">${n} people</span><span class="team-when">${icon('calendar', 'ic-sm')} ${date}${s.days > 1 && day > 0 ? ' <span class="muted">(+' + day + ' wk)</span>' : ''}</span><span class="team-when">${icon('clock', 'ic-sm')} ${shiftTime(i)}</span></div>`;
        }).join('')}
      </div>
      ${s.days > 1 ? `<p class="tiny">${icon('info', 'ic-sm')} Teams that don't fit in one day are scheduled a week apart by default. Confirm dates with ${esc(q.org.replace(/^Your /, 'your '))}.</p>` : ''}
      <h3>Leadership roles</h3>
      <table class="roles">
        <thead><tr><th scope="col">Role</th><th scope="col">How many</th><th scope="col">Why</th></tr></thead>
        <tbody>${roles.map(r => `<tr><td>${esc(r.role)}</td><td><b>${r.count}</b></td><td>${esc(r.why)}</td></tr>`).join('')}</tbody>
      </table>
      <div class="two">
        <div class="mini-card">${icon('bus')}<div><b>Transportation</b><p>${t.vehicles ? `${t.vehicles} × ${esc(t.label.toLowerCase())}${t.drivers ? `, ${t.drivers} driver${t.drivers > 1 ? 's' : ''}` : ''}` : 'Walking: no vehicles needed'}${t.note ? `<br><span class="muted">${esc(t.note)}</span>` : ''}</p></div></div>
        ${q.space ? `<div class="mini-card">${icon('home')}<div><b>Space needed</b><p>${Math.ceil(draft.people * q.space.sqftPer[0]).toLocaleString()}–${Math.ceil(draft.people * q.space.sqftPer[1]).toLocaleString()} sq ft, indoors<br><span class="muted">About 15–20 sq ft per volunteer, per Rise Against Hunger</span></p></div></div>` : `<div class="mini-card">${icon('pin')}<div><b>Where</b><p>${q.setting === 'campus' ? 'On campus: reserve a room with tables' : 'Off campus: confirm the address with the partner'}</p></div></div>`}
      </div>`;
    }
    if (draft.step === 2) {
      const items = Planner.timeline(q, draft);
      const done = items.filter(i => draft.checklist[i.key]).length;
      return `
      <h2 id="step-h">Your timeline</h2>
      <p class="muted">Planned backwards from ${esc(Planner.fmt(Planner.parseDate(draft.date), { weekday: 'long', month: 'long', day: 'numeric' }))}. Check things off as you go; progress saves to My Quests.</p>
      <div class="qbar" role="progressbar" aria-valuemin="0" aria-valuemax="${items.length}" aria-valuenow="${done}" aria-label="Checklist progress"><span style="width:${(done / items.length) * 100}%"></span></div>
      <ol class="timeline">
        ${items.map(i => `<li class="${draft.checklist[i.key] ? 'done' : ''} ${i.overdue && !draft.checklist[i.key] ? 'overdue' : ''} ${i.key === 'day' ? 'is-day' : ''}">
          <span class="tl-date">${esc(Planner.fmt(i.date, { weekday: 'short', month: 'short', day: 'numeric' }))}</span>
          <label class="tl-item"><input type="checkbox" data-check="${i.key}" ${draft.checklist[i.key] ? 'checked' : ''}><span>${esc(i.text)}${i.overdue && !draft.checklist[i.key] ? ' <em class="late">Do this now</em>' : ''}</span></label>
        </li>`).join('')}
      </ol>`;
    }
    const im = Planner.impact(q, draft.people);
    const mail = Planner.outreachEmail(q, draft);
    const ann = Planner.announcement(q, draft);
    const mailto = `mailto:${q.contact.email ? esc(q.contact.email) : ''}?subject=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(mail.body)}`;
    return `
      <h2 id="step-h">Share & save</h2>
      <div class="impact-row">
        <div class="impact"><span class="num">${draft.people}</span><span>volunteers</span></div>
        <div class="impact"><span class="num">${im.hours}</span><span>service hours</span></div>
        ${im.extra ? `<div class="impact"><span class="num">${im.extra.lo.toLocaleString()}${im.extra.hi !== im.extra.lo ? '–' + im.extra.hi.toLocaleString() : ''}</span><span>${esc(im.extra.unit)}${im.extra.estimate ? '*' : ''}</span></div>` : `<div class="impact"><span class="num">+${q.xp}</span><span>XP when complete</span></div>`}
      </div>
      ${im.extra ? `<p class="tiny">${im.extra.estimate ? '*' : ''}${esc(im.extra.note)}</p>` : ''}
      <div class="share-block">
        <div class="share-head"><h3>${icon('mail', 'ic-sm')} Email to ${esc(q.org.replace(/^Your /, 'your '))}</h3>
          <div class="btn-row"><button class="btn btn-ghost btn-sm" type="button" data-copy="${esc(mail.subject + '\n\n' + mail.body)}">${icon('copy', 'ic-sm')} Copy</button><a class="btn btn-ghost btn-sm" href="${mailto}">${icon('external', 'ic-sm')} Open in email app</a></div></div>
        <p class="tiny">Send it through ${ext(q.contact.site, q.contact.siteLabel)}${q.contact.email ? ` or to ${esc(q.contact.email)}` : ' or to your local chapter’s volunteer coordinator'}.</p>
        <label class="sr-only" for="mail-text">Outreach email text</label>
        <textarea id="mail-text" readonly rows="9">${esc(mail.body)}</textarea>
      </div>
      <div class="share-block">
        <div class="share-head"><h3>${icon('users', 'ic-sm')} Announcement for members</h3>
          <div class="btn-row"><button class="btn btn-ghost btn-sm" type="button" data-copy="${esc(ann)}">${icon('copy', 'ic-sm')} Copy</button></div></div>
        <label class="sr-only" for="ann-text">Member announcement text</label>
        <textarea id="ann-text" readonly rows="6">${esc(ann)}</textarea>
      </div>
      <div class="btn-row wrap">
        <button class="btn btn-ghost" type="button" id="ics">${icon('download', 'ic-sm')} Add to calendar (.ics)</button>
        <button class="btn btn-ghost" type="button" id="print">${icon('print', 'ic-sm')} Print plan</button>
        <button class="btn btn-primary btn-lg" type="button" id="save-plan">${icon('flag', 'ic-sm')} ${state.plans.some(p => p.id === draft.id) ? 'Update my quest' : 'Save to My Quests'}</button>
      </div>`;
  }
  function planSide(q) {
    const s = Planner.shifts(q, draft.people);
    const t = Planner.transportPlan(draft.transport, draft.people);
    const items = Planner.timeline(q, draft);
    const done = items.filter(i => draft.checklist[i.key]).length;
    const d = Planner.parseDate(draft.date);
    return `
      <h2 class="h3">Plan at a glance</h2>
      <dl class="glance">
        <div><dt>${icon('calendar', 'ic-sm')} Date</dt><dd>${d ? esc(Planner.fmt(d, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })) : '—'}</dd></div>
        <div><dt>${icon('users', 'ic-sm')} Crew</dt><dd>${draft.people} people</dd></div>
        <div><dt>${icon('flag', 'ic-sm')} Teams</dt><dd>${s.count}${s.days > 1 ? ` over ${s.days} days` : ''}</dd></div>
        <div><dt>${icon('bus', 'ic-sm')} Rides</dt><dd>${t.vehicles ? `${t.vehicles} vehicle${t.vehicles > 1 ? 's' : ''}` : 'Walking'}</dd></div>
        <div><dt>${icon('check', 'ic-sm')} Checklist</dt><dd>${done}/${items.length}</dd></div>
      </dl>
      ${teamDots(q, draft.people)}`;
  }
  function bindPlan() {
    const q = questById(draft.questId);
    const refreshSide = () => { $('#plan-side').innerHTML = planSide(q); };
    const syncSaved = () => {
      const i = state.plans.findIndex(p => p.id === draft.id);
      if (i >= 0) { state.plans[i] = { ...draft }; save(); }
    };
    const go = n => { draft.step = n; syncSaved(); render(Plan(state.plans.some(p => p.id === draft.id) ? 'edit-' + draft.id : draft.questId), bindPlan, '#step-h'); };
    $$('[data-step]').forEach(b => b.addEventListener('click', () => go(+b.dataset.step)));
    const nx = $('#next'); if (nx) nx.addEventListener('click', () => go(draft.step + 1));
    const pv = $('#prev'); if (pv) pv.addEventListener('click', () => go(draft.step - 1));

    if (draft.step === 0) {
      const upd = () => {
        draft.club = $('#f-club').value; draft.school = $('#f-school').value; draft.lead = $('#f-lead').value;
        draft.date = $('#f-date').value; draft.time = $('#f-time').value || '09:00';
        draft.youngest = +$('#f-young').value || 0;
        draft.transport = $('input[name=transport]:checked').value;
        Object.assign(state.crew, { club: draft.club, school: draft.school, lead: draft.lead }); save(); renderCrewChip();
        $('#alerts').innerHTML = alerts(q); refreshSide(); syncSaved();
      };
      $('#plan-step').addEventListener('input', upd);
      $('#plan-step').addEventListener('change', upd);
      bindCrewSlider('f-people', n => { draft.people = n; upd(); });
    }
    if (draft.step === 2) {
      const bindChecks = () => $$('[data-check]').forEach(cb => cb.addEventListener('change', () => {
        draft.checklist[cb.dataset.check] = cb.checked; syncSaved();
        const scroll = window.scrollY;
        $('#plan-step').innerHTML = planStep(q); bindChecks(); refreshSide();
        window.scrollTo(0, scroll);
        const again = $(`[data-check="${cb.dataset.check}"]`); if (again) again.focus();
      }));
      bindChecks();
    }
    if (draft.step === 3) {
      $('#ics').addEventListener('click', () => {
        const data = Planner.ics(q, draft);
        const a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([data], { type: 'text/calendar' }));
        a.download = `${q.id}.ics`; document.body.appendChild(a); a.click(); a.remove();
        toast(`${icon('calendar')}<span>Calendar file downloaded</span>`);
      });
      $('#print').addEventListener('click', () => window.print());
      $('#save-plan').addEventListener('click', () => {
        const existing = state.plans.findIndex(p => p.id === draft.id);
        draft.saved = true;
        if (existing >= 0) { state.plans[existing] = { ...draft }; save(); toast(`${icon('check')}<span>Quest updated</span>`); location.hash = '#/impact'; return; }
        state.plans.unshift({ ...draft }); save();
        addXp(50, 'for planning a quest');
        award('first-plan');
        if (draft.people >= 50) award('big-crew');
        if (draft.people >= 100) award('century');
        if (new Set(state.plans.map(p => questById(p.questId).cause)).size >= 3) award('well-rounded');
        location.hash = '#/impact';
      });
    }
    bindCopy();
  }

  /* My Quests / impact */
  function Impact() {
    const l = level();
    const done = state.plans.filter(p => p.status === 'done');
    const hours = done.reduce((s, p) => s + (p.actual || p.people) * questById(p.questId).hours, 0);
    const people = done.reduce((s, p) => s + (p.actual || p.people), 0);
    return `
    <div class="page-head">
      <h1>My Quests</h1>
      <p class="lede">${state.crew.club ? esc(state.crew.club) + '’s' : 'Your club’s'} service story: plans, progress, hours and badges. Saved in this browser.</p>
    </div>
    <section class="level card">
      <div class="level-badge"><span>Lv</span><b>${l.num}</b></div>
      <div class="level-info">
        <h2>${esc(l.cur.name)}</h2>
        <div class="qbar lg" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${l.pct}" aria-label="Progress to next level"><span style="width:${l.pct}%"></span></div>
        <p class="small">${state.xp} XP${l.next ? ` · ${l.next.xp - state.xp} XP to <strong>${esc(l.next.name)}</strong>` : ' · Max level!'}</p>
      </div>
      <div class="level-stats">
        <div><span class="num">${state.plans.length}</span><span>quests planned</span></div>
        <div><span class="num">${done.length}</span><span>completed</span></div>
        <div><span class="num">${Math.round(hours)}</span><span>service hours</span></div>
        <div><span class="num">${people}</span><span>volunteer spots filled</span></div>
      </div>
    </section>

    <h2 class="section-title">Quest log</h2>
    ${state.plans.length ? `<div class="plans">${state.plans.map(planRow).join('')}</div>` :
      `<div class="empty card">${icon('flag')}<h3>No quests yet</h3><p>Pick an opportunity and the planner will build your teams, timeline and outreach email.</p><a class="btn btn-primary" href="#/explore">Explore quests ${icon('right', 'ic-sm')}</a></div>`}

    <h2 class="section-title">Badges <span class="muted">${state.badges.length}/${BADGES.length}</span></h2>
    <div class="badges">${BADGES.map(b => {
      const has = state.badges.includes(b.id);
      return `<div class="badge ${has ? 'on' : ''}"><span class="badge-ic">${icon(has ? b.icon : 'lock')}</span><b>${esc(b.name)}</b><span>${esc(b.desc)}</span><span class="sr-only">${has ? 'Unlocked' : 'Locked'}</span></div>`;
    }).join('')}</div>`;
  }
  function planRow(p) {
    const q = questById(p.questId);
    const c = CAUSES[q.cause];
    const items = Planner.timeline(q, p);
    const done = items.filter(i => p.checklist[i.key]).length;
    const d = Planner.parseDate(p.date);
    const isDone = p.status === 'done';
    return `
    <article class="plan-row ${isDone ? 'is-done' : ''}" style="--c:${c.color};--ci:${c.ink};--cd:${c.dark}" data-plan="${p.id}">
      <span class="cause-icon">${icon(isDone ? 'trophy' : c.icon)}</span>
      <div class="pr-main">
        <h3>${esc(q.title)}</h3>
        <p class="muted">${esc(q.org)} · ${d ? esc(Planner.fmt(d, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })) : 'No date'} · ${p.people} people</p>
        ${isDone ? `<p class="done-note">${icon('check', 'ic-sm')} Completed with ${p.actual} volunteers · ${Math.round(p.actual * q.hours)} service hours</p>` :
        `<div class="qbar sm" role="progressbar" aria-valuemin="0" aria-valuemax="${items.length}" aria-valuenow="${done}" aria-label="Checklist progress"><span style="width:${(done / items.length) * 100}%"></span></div><p class="tiny">${done}/${items.length} checklist items done</p>`}
        <div class="complete-form" hidden>
          <label for="act-${p.id}">How many volunteers showed up?</label>
          <div class="btn-row"><input type="number" id="act-${p.id}" min="1" max="500" value="${p.people}" inputmode="numeric"><button class="btn btn-primary btn-sm" type="button" data-confirm-done>Log it ${icon('check', 'ic-sm')}</button><button class="btn btn-ghost btn-sm" type="button" data-cancel>Cancel</button></div>
        </div>
        <div class="delete-form" hidden>
          <p>Delete this quest plan? This can't be undone.</p>
          <div class="btn-row"><button class="btn btn-danger btn-sm" type="button" data-confirm-del>Delete</button><button class="btn btn-ghost btn-sm" type="button" data-cancel>Keep it</button></div>
        </div>
      </div>
      <div class="pr-actions">
        <a class="btn btn-ghost btn-sm" href="#/plan/edit-${p.id}">${icon('edit', 'ic-sm')} Open plan</a>
        ${isDone ? '' : `<button class="btn btn-primary btn-sm" type="button" data-done>${icon('trophy', 'ic-sm')} Mark complete</button>`}
        <button class="btn btn-icon" type="button" data-del aria-label="Delete ${esc(q.title)}">${icon('trash', 'ic-sm')}</button>
      </div>
    </article>`;
  }
  function bindImpact() {
    $$('.plan-row').forEach(row => {
      const id = row.dataset.plan;
      const p = state.plans.find(x => x.id === id);
      const show = sel => { $$('.complete-form,.delete-form', row).forEach(f => (f.hidden = true)); const f = $(sel, row); f.hidden = false; const first = $('input,button', f); first && first.focus(); };
      const b = $('[data-done]', row); if (b) b.addEventListener('click', () => show('.complete-form'));
      $('[data-del]', row).addEventListener('click', () => show('.delete-form'));
      $$('[data-cancel]', row).forEach(x => x.addEventListener('click', () => $$('.complete-form,.delete-form', row).forEach(f => (f.hidden = true))));
      $('[data-confirm-done]', row).addEventListener('click', () => {
        const q = questById(p.questId);
        p.actual = Math.max(1, +$(`#act-${id}`).value || p.people);
        p.status = 'done'; save();
        confetti();
        addXp(q.xp, `for completing ${q.title}`);
        award('complete');
        const hrs = state.plans.filter(x => x.status === 'done').reduce((s, x) => s + x.actual * questById(x.questId).hours, 0);
        if (hrs >= 100) award('hours-100');
        render(Impact(), bindImpact);
      });
      $('[data-confirm-del]', row).addEventListener('click', () => {
        state.plans = state.plans.filter(x => x.id !== id); save();
        toast(`${icon('trash')}<span>Quest plan deleted</span>`);
        render(Impact(), bindImpact);
      });
    });
  }

  function NotFound() {
    return `<div class="empty card">${icon('compass')}<h1>Off the map</h1><p>We couldn't find that page.</p><a class="btn btn-primary" href="#/">Back home</a></div>`;
  }

  /* ---------- Copy buttons ---------- */
  function bindCopy() {
    $$('[data-copy]').forEach(b => {
      if (b.dataset.bound) return; b.dataset.bound = 1;
      b.addEventListener('click', async () => {
        const text = b.dataset.copy;
        try { await navigator.clipboard.writeText(text); }
        catch {
          const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
          try { document.execCommand('copy'); } catch { /* ignore */ } ta.remove();
        }
        toast(`${icon('copy')}<span>Copied to clipboard</span>`);
      });
    });
  }

  /* ---------- Router ---------- */
  function render(html, bind, focusSel) {
    const main = $('#main');
    main.innerHTML = html;
    bind && bind();
    bindCopy();
    const target = (focusSel && $(focusSel)) || $('h1', main);
    if (target) { target.setAttribute('tabindex', '-1'); target.focus({ preventScroll: true }); }
  }
  function setNav(name) {
    $$('.nav a').forEach(a => a.toggleAttribute('aria-current', a.dataset.nav === name));
    $$('.nav a[aria-current]').forEach(a => a.setAttribute('aria-current', 'page'));
  }
  const TITLES = { home: 'Plan service events your whole club can join', explore: 'Explore quests', learn: 'Learn the causes', quiz: 'Cause Match quiz', impact: 'My Quests', quest: 'Quest', plan: 'Quest planner' };
  function route() {
    const [, name = '', arg] = (location.hash || '#/').split('/');
    const r = name || 'home';
    let html, bind;
    switch (r) {
      case 'home': html = Home(); bind = bindHome; break;
      case 'explore': html = Explore(); bind = bindExplore; break;
      case 'quest': html = Quest(arg); bind = bindQuest; break;
      case 'learn': html = Learn(arg); bind = bindLearn; break;
      case 'quiz': html = Quiz(); bind = bindQuiz; break;
      case 'plan': html = Plan(arg); bind = bindPlan; break;
      case 'impact': html = Impact(); bind = bindImpact; break;
      default: html = NotFound();
    }
    setNav(['explore', 'quest', 'plan'].includes(r) ? 'explore' : r);
    document.title = `${TITLES[r] || 'Not found'} · ServeQuest`;
    render(html, bind);
    window.scrollTo(0, 0);
  }

  /* ---------- Boot ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    bindCrew(); renderCrewChip(); renderXp();
    const tb = $('#theme-btn');
    const syncTheme = () => {
      const dark = document.documentElement.dataset.theme === 'dark';
      tb.setAttribute('aria-pressed', dark);
      tb.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      tb.title = dark ? 'Light mode' : 'Dark mode';
    };
    syncTheme();
    tb.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('servequest-theme', next); } catch { /* ignore */ }
      syncTheme();
    });
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
      let saved = null; try { saved = localStorage.getItem('servequest-theme'); } catch { /* ignore */ }
      if (!saved) { document.documentElement.dataset.theme = e.matches ? 'dark' : 'light'; syncTheme(); }
    });
    $('#menu-btn').addEventListener('click', () => {
      const open = document.body.classList.toggle('menu-open');
      $('#menu-btn').setAttribute('aria-expanded', open);
    });
    $$('.nav a').forEach(a => a.addEventListener('click', () => { document.body.classList.remove('menu-open'); $('#menu-btn').setAttribute('aria-expanded', 'false'); }));
    window.addEventListener('hashchange', route);
    route();
  });
})();
