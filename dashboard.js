'use strict';

// The prototype's reset, toggle, tick and render loop, with a controllable demo clock.
const el = id => document.getElementById(id);
const minute = 60_000;
const checkIn = 30 * minute;
// 18 March 2026, 12:00 in Queenstown (NZDT, UTC+13).
const zone = 'Pacific/Auckland';
const startOfDemo = Date.UTC(2026, 2, 17, 23);
const pad = n => String(n).padStart(2, '0');
const clockFormat = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23', timeZone: zone });
const keyFormat = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: zone });
const stamp = t => clockFormat.format(t);
const dateKey = t => keyFormat.format(t);
const shortDate = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: zone
});
const elapsed = seconds => `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`;
let pilots, log, offset, historyView, serial, timer, lastTick, overdue;
const now = () => startOfDemo + offset;
// Fictional pilots and booking codes.
const names = ['Maya Vale', 'Jamie Ng', 'Ari Rowan'];
const label = i => names[i];
const initials = name => name.split(' ').map(part => part[0]).join('');
const slug = name => name.toLowerCase().replace(/[^a-z]+/g, '-');
const booking = id => `BK-${id}`;

function announce(message) {
  el('message').textContent = message;
}
function setRunning(running) {
  clearInterval(timer);
  timer = null;
  if (running) {
    lastTick = performance.now();
    timer = setInterval(() => {
      const current = performance.now();
      const delta = Math.floor((current - lastTick) / 1000) * 1000;
      lastTick += delta;
      offset += delta;
      tick();
    }, 250);
  }
  el('clock-mode').textContent = running ? 'RUNNING' : 'PAUSED';
  el('play').textContent = running ? 'Pause clock' : 'Run clock';
}
function reset(message = '') {
  setRunning(false);
  offset = 0;
  historyView = false;
  serial = 4104;
  overdue = new Set();
  pilots = [28, 12, null].map((minutes, i) => ({
    name: label(i), id: 4101 + i, start: minutes === null ? null : now() - minutes * minute
  }));
  log = [
    { name: label(1), id: 4092, start: now() - 70 * minute, end: now() - 50 * minute },
    { name: label(2), id: 4091, start: now() - 1460 * minute, end: now() - 1442 * minute }
  ];
  el('pilot-filter').value = 'all';
  el('expiry-alert').textContent = '';
  render();
  if (message) announce(message);
}
function toggle(i) {
  const pilot = pilots[i];
  const out = pilot.start !== null;
  let message;
  if (out) {
    log.unshift({ ...pilot, end: now() });
    message = `${pilot.name} reported a landing. Booking ${booking(pilot.id)} was added to the flight log.`;
    pilot.start = null;
    pilot.id = serial++;
  } else {
    pilot.start = now();
    message = `${pilot.name} left the office. Booking ${booking(pilot.id)} is due to check in in 30 minutes.`;
  }
  render();
  el(`action-${i}`).focus();
  announce(message);
}
function tick() {
  el('clock').textContent = stamp(now());
  el('clock').dateTime = new Date(now()).toISOString();
  const expired = new Set();
  let active = 0;
  pilots.forEach((pilot, i) => {
    const card = el(`pilot-${i}`);
    if (pilot.start === null) return;
    active++;
    const left = Math.ceil((pilot.start + checkIn - now()) / 1000);
    const state = left <= 0 ? 'overdue' : left <= 300 ? 'soon' : 'out';
    if (state === 'overdue') expired.add(pilot.name);
    card.dataset.state = state;
    el(`status-${i}`).textContent = { overdue: 'Check-in overdue', soon: 'Due soon', out: 'Out' }[state];
    el(`timer-label-${i}`).textContent = state === 'overdue' ? 'Overdue by (min:sec)' : 'Due in (min:sec)';
    el(`timer-${i}`).textContent = elapsed(Math.abs(left));
  });
  el('office-count').textContent = `${active} out · ${pilots.length - active} in office`;
  el('overdue-banner').hidden = !expired.size;
  el('overdue-banner').textContent = expired.size ? `Overdue check-in: ${[...expired].join(', ')}` : '';
  const newlyExpired = [...expired].filter(name => !overdue.has(name));
  if (newlyExpired.length) el('expiry-alert').textContent = `Overdue check-in: ${newlyExpired.join(', ')}.`;
  else if (!expired.size) el('expiry-alert').textContent = '';
  overdue = expired;
}
function renderOffice() {
  // All interpolated values are closed, synthetic fixtures or internal counters.
  el('pilots').innerHTML = pilots.map((pilot, i) => {
    const out = pilot.start !== null;
    const action = out ? 'Mark landed' : 'Mark out';
    return `<article class="pilot" id="pilot-${i}" data-state="office" aria-labelledby="name-${i}">
      <div class="identity"><span class="avatar" aria-hidden="true">${initials(pilot.name)}</span><div><h3 id="name-${i}">${pilot.name}</h3><span class="pilot-state" id="status-${i}">In office</span></div></div>
      <div class="booking-cell"><span class="label">${out ? 'Booking' : 'Next booking'}</span><span class="booking">${booking(pilot.id)}</span></div>
      <div class="time-cell">${out ? `<span class="label" id="timer-label-${i}">Due in</span><span class="timer" id="timer-${i}"></span>` : '<span class="label">Check-in</span><span class="muted">No active timer</span>'}</div>
      <button type="button" id="action-${i}" class="${out ? '' : 'primary'}" aria-label="${action}: ${pilot.name}">${action}</button>
    </article>`;
  }).join('');
  pilots.forEach((_, i) => el(`action-${i}`).addEventListener('click', () => toggle(i)));
}
function renderLog() {
  const filter = el('pilot-filter').value;
  const records = filter === 'all' ? log : log.filter(p => p.name === filter);
  const groups = new Map();
  for (const record of records) {
    const key = dateKey(record.end);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(record);
  }
  el('log-count').textContent = `${records.length} ${records.length === 1 ? 'record' : 'records'} · ${filter === 'all' ? 'All pilots' : filter}`;
  el('export-all').disabled = !log.length;
  el('export-filter').disabled = filter === 'all' || !records.length;
  el('log').innerHTML = [...groups].map(([key, rows]) => `<section class="log-group" aria-labelledby="date-${key}">
    <h3 class="log-date" id="date-${key}">${shortDate.format(rows[0].end)}</h3>
    <div class="log-header" aria-hidden="true"><span>Pilot</span><span>Booking</span><span>Left office</span><span>Landed</span><span>Elapsed</span></div>
    ${rows.map(p => `<article class="log-row" aria-label="${p.name}, booking ${booking(p.id)}"><strong>${p.name}</strong><span><span class="sr-only">Booking: </span>${booking(p.id)}</span><span><span class="sr-only">Left office: </span><span class="label" aria-hidden="true">Left office</span>${stamp(p.start)}</span><span><span class="sr-only">Landed: </span><span class="label" aria-hidden="true">Landed</span>${stamp(p.end)}</span><span><span class="sr-only">Elapsed: </span><span class="label" aria-hidden="true">Elapsed</span>${Math.floor((p.end - p.start) / minute)} min</span></article>`).join('')}
  </section>`).join('') || '<p class="empty">No landings for this pilot. Try All pilots, or record a landing in Office.</p>';
}
function render() {
  el('office').setAttribute('aria-pressed', String(!historyView));
  el('flights').setAttribute('aria-pressed', String(historyView));
  el('office-view').hidden = historyView;
  el('flights-view').hidden = !historyView;
  renderOffice();
  renderLog();
  tick();
}
function exportCSV(filter = 'all') {
  const records = filter === 'all' ? log : log.filter(p => p.name === filter);
  if (!records.length) return;
  const csv = ['Booking,Pilot,Left UTC,Landed UTC', ...records.map(p => [
    booking(p.id), p.name, new Date(p.start).toISOString(), new Date(p.end).toISOString()
  ].join(','))].join('\r\n') + '\r\n';
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  link.download = filter === 'all' ? 'g-force-demo-all.csv' : `g-force-demo-${slug(filter)}.csv`;
  document.body.append(link);
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  link.remove();
  announce('CSV download started.');
}
for (let i = 0; i < 3; i++) el('pilot-filter').add(new Option(label(i), label(i)));
el('pilot-filter').addEventListener('change', () => {
  renderLog();
  announce(el('log-count').textContent);
});
el('office').addEventListener('click', () => { historyView = false; render(); });
el('flights').addEventListener('click', () => { historyView = true; render(); });
el('play').addEventListener('click', () => setRunning(!timer));
el('advance').addEventListener('click', () => {
  offset += 5 * minute;
  tick();
  announce(`Demo clock advanced five minutes to ${stamp(now())}.`);
});
el('reset').addEventListener('click', () => reset('Example shift reset.'));
el('export-all').addEventListener('click', () => exportCSV());
el('export-filter').addEventListener('click', () => exportCSV(el('pilot-filter').value));
reset();