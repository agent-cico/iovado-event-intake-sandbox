'use strict';
const el = id => document.getElementById(id);
const text = (id, value, fallback = '') => { el(id).textContent = value || fallback; };

function dateLabel(value) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return 'Data da verificare';
  const date = new Date(value + 'T12:00:00Z');
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) return 'Data da verificare';
  return new Intl.DateTimeFormat('it-IT', {dateStyle: 'long', timeZone: 'UTC'}).format(date);
}
function timeLabel(value) {
  return typeof value === 'string' && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value) ? value : null;
}
function render(event) {
  text('title', event.event_title, 'Titolo da completare');
  text('subtitle', event.event_subtitle);
  text('description', event.event_description, 'Descrizione non disponibile.');
  el('tags').replaceChildren();
  for (const value of event.tags || []) {
    const tag = document.createElement('li'); tag.textContent = value; el('tags').append(tag);
  }
  text('dates', dateLabel(event.occ_first_date) + (event.occ_last_date && event.occ_last_date !== event.occ_first_date ? ' — ' + dateLabel(event.occ_last_date) : ''));
  const start = timeLabel(event.occ_start_time), end = timeLabel(event.occ_end_time);
  text('times', event.all_day === true ? 'Tutto il giorno' : (start ? 'Inizio: ' + start : 'Orario di inizio da verificare') + (end ? ' · Fine: ' + end : ''));
  text('timezone', event.timezone, 'Fuso orario da verificare');
  text('venue', event.venue_name, 'Luogo da verificare');
  text('address', [event.venue_address, event.venue_city, event.venue_province].filter(Boolean).join(', '), 'Indirizzo da verificare');
  text('admission', event.occ_ticket, 'Informazioni sull’ingresso da verificare');
  el('contacts').replaceChildren();
  for (const key of ['organizer_name', 'organizer_email', 'organizer_phone', 'organizer_website']) {
    if (event[key]) { const p = document.createElement('p'); p.textContent = event[key]; el('contacts').append(p); }
  }
  el('organizer').hidden = !el('contacts').childElementCount;
  // Only local assets: editing the sample must not cause third-party image requests.
  const image = event.event_image_url;
  const safeImage = typeof image === 'string' && /^[a-zA-Z0-9_-]+\.(?:svg|png|jpg|jpeg|webp)$/.test(image);
  el('hero').hidden = !safeImage;
  if (safeImage) el('hero').src = image; else el('hero').removeAttribute('src');
  el('hero').onerror = () => { el('hero').hidden = true; };
  el('event').hidden = false;
}
fetch('example.json', {credentials: 'omit'})
  .then(response => { if (!response.ok) throw new Error('Sample unavailable'); return response.json(); })
  .then(sample => {
    render(sample); text('status', ''); el('incomplete').disabled = false;
    el('incomplete').addEventListener('change', () => render(el('incomplete').checked ? {
      ...sample, event_subtitle: 'Esempio con informazioni mancanti da verificare', event_image_url: null,
      occ_first_date: null, occ_last_date: null, occ_start_time: null, occ_end_time: null, timezone: null,
      all_day: null, occ_ticket: null, venue_name: null, venue_address: null, venue_city: null, venue_province: null,
      organizer_name: null, organizer_email: null, organizer_phone: null, organizer_website: null
    } : sample));
  })
  .catch(() => text('status', 'Impossibile caricare l’esempio. Avvia un server HTTP locale come indicato nel README.'));
