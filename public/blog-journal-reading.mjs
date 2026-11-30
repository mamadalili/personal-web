import {escapeHTML as esc} from './blog-core.mjs';

export function renderEditionHero(article, lang, archive, byline) {
  const text = article[lang], art = article.art;
  const title = (text.titleLines || [text.title]).map((line, index) =>
    '<span' + (index ? ' class="edition-accent"' : '') + '>' + esc(line) + '</span>').join(' ');
  return `<header class="edition-hero"><div class="edition-copy">
    <a class="edition-topic" href="${esc(archive)}">${lang === 'fa' ? 'مجله' : 'Journal'}</a>
    <h1>${title}</h1><p class="edition-deck">${esc(text.subtitle)}</p>
    <p class="edition-intro">${esc(text.excerpt)}</p>${byline}</div>
    <figure class="edition-art"><img src="${esc(art.src)}" width="${esc(art.width)}" height="${esc(art.height)}" alt="${esc(art[lang])}" decoding="async" fetchpriority="high"></figure></header>`;
}

export function renderEditingStrip(block, lang) {
  const text = block[lang], group = block.id + '-' + lang;
  const controls = [], panels = [];
  for (const [index, frame] of block.frames.entries()) {
    const key = group + '-' + frame.id, local = frame[lang];
    const image = esc(frame.src);
    controls.push(`<input type="radio" name="${group}" id="${key}" value="${frame.id}" aria-controls="${key}-panel" aria-describedby="${key}-title"${index === 0 ? ' checked' : ''}>
      <label for="${key}" id="${key}-label"><img src="${image}" alt="" loading="lazy" width="600" height="400"><span>${esc(local.label)}</span></label>`);
    panels.push(`<div class="cut-panel" id="${key}-panel" data-shot="${frame.id}" role="region" aria-labelledby="${key}-label">
      <img src="${image}" width="600" height="400" alt="${esc(local.alt)}" loading="lazy" decoding="async">
      <div><h3 id="${key}-title">${esc(local.title)}</h3><p>${esc(local.shot)}</p><p class="cut-reason">${esc(local.reason)}</p></div></div>`);
  }
  return `<fieldset class="cut-desk" aria-describedby="${group}-hint"><legend>${esc(text.legend)}</legend>
    <p id="${group}-hint">${esc(text.hint)}</p><div class="cut-timeline">${controls.join('')}${panels.join('')}</div></fieldset>`;
}

export function renderReportedViews(block, lang) {
  const text = block[lang], number = new Intl.NumberFormat(lang);
  const maximum = Math.max(...block.observations.map(row => row.value));
  const marks = block.observations.map(row => `<div class="views-row" data-views="${row.value}">
    <span>${esc(row[lang])}</span><strong>${number.format(row.value)}</strong>
    <div class="views-track" aria-hidden="true"><i data-entry-series="bars" style="inline-size:${100 * row.value / maximum}%"></i></div></div>`).join('');
  const table = block.observations.map(row => `<tr><th scope="row">${esc(row[lang])}</th><td>${number.format(row.value)}</td></tr>`).join('');
  return `<figure class="reported-views"><figcaption>${esc(text.title)}</figcaption><p>${esc(text.earlier)}</p>
    <div class="views-bars chart-plot">${marks}</div>
    <details><summary>${esc(text.table)}</summary><table><caption>${esc(text.title)}</caption><thead><tr><th scope="col">${lang === 'fa' ? 'ویدیو' : 'Video'}</th><th scope="col">${esc(text.unit)}</th></tr></thead><tbody>${table}</tbody></table>
    <p>${esc(lang === 'fa' ? block.faMethod : block.enMethod)}</p></details></figure>`;
}
