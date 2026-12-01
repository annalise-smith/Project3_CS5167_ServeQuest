/* ServeQuest — planning engine (pure functions, no DOM) */

const Planner = (() => {
  const DAY = 86400000;
  const orgIn = q => q.org.replace(/^Your /, 'your ');

  function parseDate(s) {
    if (!s) return null;
    const [y, m, d] = s.split('-').map(Number);
    return new Date(y, m - 1, d);
  }
  function today() { const t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); }
  function addDays(date, n) { return new Date(date.getTime() + n * DAY); }
  function fmt(date, opts = { month: 'short', day: 'numeric' }) { return date.toLocaleDateString('en-US', opts); }
  function iso(date) { return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`; }

  /* Split a crew into shifts and days based on the partner's capacity. */
  function shifts(quest, people) {
    const n = Math.max(1, people);
    if (!quest.cap || n <= quest.cap) {
      return { count: 1, days: 1, sizes: [n], fitsOne: true };
    }
    const count = Math.ceil(n / quest.cap);
    const base = Math.floor(n / count);
    const extra = n % count;
    const sizes = Array.from({ length: count }, (_, i) => base + (i < extra ? 1 : 0));
    const days = Math.ceil(count / Math.max(1, quest.shiftsPerDay));
    return { count, days, sizes, fitsOne: false };
  }

  /* How well a quest fits a crew size. Used for badges + sorting. */
  function fit(quest, people) {
    if (people < quest.minGroup) return { level: 'small', label: `Best with ${quest.minGroup}+`, score: 1 };
    const s = shifts(quest, people);
    if (s.fitsOne) return { level: 'great', label: 'Whole crew at once', score: 3 };
    if (s.days === 1) return { level: 'ok', label: `${s.count} shifts, same day`, score: 2 };
    return { level: 'split', label: `${s.count} teams over ${s.days} days`, score: 1.5 };
  }

  const TEAM_NAMES = ['Trailblazers', 'Night Owls', 'Sunrise Squad', 'Wildcards', 'Thunder', 'Comets', 'Rockets', 'Fireflies'];

  /* Leadership roles scale with crew size. */
  function roles(quest, people, transport) {
    const r = [
      { role: 'Quest Lead', count: 1, why: 'Main contact with the partner organization' },
      { role: 'Shift Captains', count: Math.max(1, Math.ceil(people / 15)), why: 'About one captain for every 15 volunteers' },
      { role: 'Check-in & Waivers', count: Math.max(1, Math.ceil(people / 40)), why: 'Sign-in sheet and collecting forms' },
      { role: 'Safety & First Aid', count: 1, why: 'Has the first-aid kit and emergency contacts' },
      { role: 'Photo & Story', count: 1, why: 'Captures the day for socials and your impact report' },
    ];
    const t = transportPlan(transport, people);
    if (t.drivers > 0) r.push({ role: t.driverRole, count: t.drivers, why: t.note });
    return r;
  }

  const TRANSPORT = {
    walk: { label: 'Walk / on campus', seats: Infinity },
    carpool: { label: 'Carpool (5 seats)', seats: 5 },
    vans: { label: '15-passenger vans', seats: 15 },
    bus: { label: 'Charter bus (56 seats)', seats: 56 },
  };

  function transportPlan(mode, people) {
    const t = TRANSPORT[mode] || TRANSPORT.walk;
    if (mode === 'walk') return { vehicles: 0, drivers: 0, label: t.label, note: '', driverRole: '' };
    const vehicles = Math.ceil(people / t.seats);
    if (mode === 'bus') return { vehicles, drivers: 0, label: t.label, note: `${vehicles} bus${vehicles > 1 ? 'es' : ''} with professional drivers`, driverRole: '' };
    return {
      vehicles, drivers: vehicles, label: t.label,
      driverRole: mode === 'vans' ? 'Van Drivers' : 'Drivers',
      note: mode === 'vans' ? 'Many schools require certified van drivers, so check with your activities office' : 'Includes the driver in each car; collect license and insurance info',
    };
  }

  /* Backwards-planned checklist from the event date. */
  function timeline(quest, plan) {
    const date = parseDate(plan.date);
    if (!date) return [];
    const s = shifts(quest, plan.people);
    const lead = quest.leadWeeks;
    const items = [
      { w: lead, key: 'contact', text: `Contact ${orgIn(quest)} to request a date for ${plan.people} volunteers${s.fitsOne ? '' : ` (${s.count} teams)`}` },
      { w: Math.min(lead, 5), key: 'approve', text: 'Register the event with your student activities office' },
    ];
    if (plan.transport !== 'walk') items.push({ w: 4, key: 'transport', text: `Book transportation: ${transportPlan(plan.transport, plan.people).vehicles} × ${TRANSPORT[plan.transport].label.toLowerCase()}` });
    if (quest.setting === 'campus') items.push({ w: 4, key: 'room', text: quest.space ? `Reserve a room with ${Math.ceil(plan.people * quest.space.sqftPer[0])}–${Math.ceil(plan.people * quest.space.sqftPer[1])} sq ft and tables` : 'Reserve a room on campus' });
    items.push(
      { w: 3, key: 'signup', text: 'Open member sign-ups and assign shift captains' },
      { w: 2, key: 'waivers', text: 'Collect waivers and any guardian permission for minors' },
      { w: 1, key: 'headcount', text: `Send the final headcount to ${orgIn(quest)}` },
      { w: 2 / 7, key: 'remind', text: `Send a reminder with what to bring: ${quest.bring[0].toLowerCase()}` },
      { w: 0, key: 'day', text: 'Quest day: check in, team photo, have fun' },
      { w: -2 / 7, key: 'thanks', text: 'Thank the partner, log hours and share photos' },
    );
    return items
      .map(i => ({ ...i, date: addDays(date, -Math.round(i.w * 7)) }))
      .sort((a, b) => a.date - b.date)
      .map(i => ({ ...i, overdue: i.w > 0 && i.date < today() }));
  }

  function readiness(quest, plan) {
    const date = parseDate(plan.date);
    const out = [];
    if (!date) return [{ level: 'info', text: 'Pick a date to build your timeline.' }];
    const weeks = (date - today()) / (7 * DAY);
    if (weeks < 0) out.push({ level: 'bad', text: 'That date has already passed.' });
    else if (weeks < quest.leadWeeks) out.push({ level: 'warn', text: `${quest.org} usually needs about ${quest.leadWeeks} weeks’ notice and you have ${Math.max(0, Math.floor(weeks))}. Contact them today or pick a later date.` });
    else out.push({ level: 'good', text: `You have ${Math.floor(weeks)} weeks, which is enough lead time (about ${quest.leadWeeks} needed).` });
    if (plan.youngest && quest.minAge && plan.youngest < quest.minAge) out.push({ level: 'warn', text: `Typical minimum age is ${quest.minAge}. Some of your members (age ${plan.youngest}) may not be able to join.` });
    if (plan.people < quest.minGroup) out.push({ level: 'warn', text: `This quest works best with ${quest.minGroup}+ people. Consider teaming up with another club.` });
    const s = shifts(quest, plan.people);
    if (!s.fitsOne) out.push({ level: 'info', text: `${quest.org} typically hosts about ${quest.cap} people at once, so your crew is split into ${s.count} teams${s.days > 1 ? ` across ${s.days} days` : ''}.` });
    return out;
  }

  function impact(quest, people) {
    const hours = people * quest.hours;
    const out = { hours: Math.round(hours * 10) / 10, extra: null };
    if (quest.impact) {
      const lo = Math.round(hours * quest.impact.low);
      const hi = Math.round(hours * quest.impact.high);
      out.extra = { lo, hi, unit: quest.impact.unit, estimate: quest.impact.estimate, note: quest.impact.note };
    }
    return out;
  }

  function outreachEmail(quest, plan) {
    const date = parseDate(plan.date);
    const s = shifts(quest, plan.people);
    const subject = `Group volunteer request: ${plan.club || 'our student organization'} (${plan.people} volunteers)`;
    const body = [
      quest.org.startsWith('Your ') ? 'Hello volunteer team,' : `Hello ${quest.org} team,`,
      '',
      `My name is ${plan.lead || '[your name]'} and I coordinate service events for ${plan.club || '[club name]'} at ${plan.school || '[school]'}. Our members would love to volunteer with you${quest.title ? ` (${quest.title.toLowerCase()})` : ''}.`,
      '',
      `• Group size: ${plan.people} volunteers${s.fitsOne ? '' : `, and we can split into ${s.count} teams of about ${s.sizes[0]}`}`,
      `• Preferred date: ${date ? fmt(date, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) : '[date]'} (we are flexible)`,
      `• Youngest member: ${plan.youngest || '[age]'}`,
      '',
      'A few questions:',
      ...quest.ask.map(q => `• ${q}`),
      '',
      'Thank you so much! We look forward to working with you.',
      '',
      plan.lead || '[your name]',
      plan.club || '[club name]',
    ].join('\n');
    return { subject, body };
  }

  function announcement(quest, plan) {
    const date = parseDate(plan.date);
    return `📣 NEW QUEST UNLOCKED: ${quest.title}!\n\n${plan.club || 'Our club'} is teaming up with ${orgIn(quest)} on ${date ? fmt(date, { weekday: 'long', month: 'long', day: 'numeric' }) : '[date]'}.\n\n${quest.summary}\n\nWhat to bring: ${quest.bring.join(', ').toLowerCase()}.\nSign up by ${date ? fmt(addDays(date, -14), { month: 'long', day: 'numeric' }) : '[deadline]'}. We need ${plan.people} people!`;
  }

  function ics(quest, plan) {
    const date = parseDate(plan.date);
    if (!date) return null;
    const start = plan.time || '09:00';
    const [h, m] = start.split(':').map(Number);
    const startDt = new Date(date.getFullYear(), date.getMonth(), date.getDate(), h, m);
    const endDt = new Date(startDt.getTime() + quest.hours * 3600000);
    const f = d => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`;
    const esc = s => String(s).replace(/[\\;,]/g, c => '\\' + c).replace(/\n/g, '\\n');
    return [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//ServeQuest//EN', 'BEGIN:VEVENT',
      `UID:${Date.now()}@servequest`, `DTSTAMP:${f(new Date())}`,
      `DTSTART:${f(startDt)}`, `DTEND:${f(endDt)}`,
      `SUMMARY:${esc(`${plan.club ? plan.club + ': ' : ''}${quest.title}`)}`,
      `DESCRIPTION:${esc(`${quest.summary}\nPartner: ${quest.org}\nBring: ${quest.bring.join(', ')}\n${quest.contact.site}`)}`,
      'END:VEVENT', 'END:VCALENDAR',
    ].join('\r\n');
  }

  return { shifts, fit, roles, transportPlan, timeline, readiness, impact, outreachEmail, announcement, ics, TRANSPORT, TEAM_NAMES, parseDate, fmt, iso, addDays, today };
})();

if (typeof module !== 'undefined') module.exports = Planner;
