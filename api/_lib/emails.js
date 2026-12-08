// Три письма серии теста Кеттелла.
import { ORDER, FACTORS, GLOBAL_ORDER, GLOBALS, zone } from '../../lib/content.js';
import { INK, INK2, MUTED, MIST, OK, WARN, UP, esc, cap, hello, layout, h1, h2, h3, p, note, hr, box, small, button, list, accent } from './mailkit.js';

// Логотип: пять цветных точек лесенкой (таблица, потому что SVG в Gmail не показывается)
const logo = `<table role="presentation" cellpadding="0" cellspacing="0" style="display:inline-table;vertical-align:-4px;margin-right:9px;"><tr>
  ${['#E0A21B', '#3E8E63', '#C8452D', '#2F64A8', '#8E4BB0'].map((c) => `<td style="width:7px;height:7px;background:${c};border-radius:7px;font-size:1px;line-height:1px;">&nbsp;</td><td style="width:2px;font-size:1px;">&nbsp;</td>`).join('')}
</tr></table>`;

const hi = (r, k) => r.st[k] >= 6;
const pole = (r, k) => (hi(r, k) ? FACTORS[k].high : FACTORS[k].low);

// Строка профиля: полюс слева, 10 клеток, полюс справа
function profRow(r, k) {
  const f = FACTORS[k], st = r.st[k], z = zone(st);
  const cells = Array.from({ length: 10 }, (_, c) => {
    const v = c + 1, on = v === st;
    return `<td width="10%" style="padding:0 1px;"><div style="height:14px;line-height:14px;font-size:9px;text-align:center;border-radius:3px;background:${on ? f.color : v >= 4 && v <= 7 ? '#E2E7ED' : MIST};color:${on ? '#fff' : MIST};font-weight:700;">${on ? v : '&nbsp;'}</div></td>`;
  }).join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 7px;"><tr>
    <td width="30%" align="right" style="font-size:12px;line-height:1.2;color:${z === 'low' ? INK : MUTED};font-weight:${z === 'low' ? 700 : 400};padding-right:8px;">${esc(f.low)}</td>
    <td width="40%"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>${cells}</tr></table></td>
    <td width="30%" style="font-size:12px;line-height:1.2;color:${z === 'high' ? INK : MUTED};font-weight:${z === 'high' ? 700 : 400};padding-left:8px;">${esc(f.high)}</td>
  </tr></table>`;
}

// Двухполюсная шкала 1-10 с маркером
function globalRow(r, k) {
  const g = GLOBALS[k], v = r.g[k];
  const left = Math.round(((v - 1) / 9) * 100);
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 4px;"><tr>
      <td style="font-size:15px;color:${INK};padding-bottom:6px;"><b>${esc(g.name)}</b></td>
      <td align="right" style="font-size:16px;font-weight:700;color:${INK};padding-bottom:6px;">${v} з 10</td></tr>
    <tr><td colspan="2"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${MIST};border-radius:6px;"><tr>
      ${left > 0 ? `<td width="${left}%" style="height:10px;font-size:1px;line-height:1px;">&nbsp;</td>` : ''}
      <td width="10" style="height:10px;background:${INK};border-radius:6px;font-size:1px;line-height:1px;">&nbsp;</td>
      <td style="font-size:1px;line-height:1px;">&nbsp;</td></tr></table></td></tr>
    <tr><td style="font-size:12px;color:${MUTED};padding-top:4px;">${esc(g.low)}</td><td align="right" style="font-size:12px;color:${MUTED};padding-top:4px;">${esc(g.high)}</td></tr>
  </table>`;
}

// ---------- Письмо 1: профиль ----------
export function emailResult({ r, name, resultUrl, siteUrl, unsubUrl, nextLabel }) {
  const traits = r.top.slice(0, 4);
  const content = `
    ${p(hello(name))}
    ${p('Дякуємо, що пройшли тест Кеттелла. Ось ваш результат, збережіть лист, щоб він був під рукою.')}
    ${hr()}
    <div style="padding-top:22px;">${small(r.flat ? 'Ваш результат' : 'Ваші найвиразніші риси')}${h1(esc(r.name))}
    <div style="font-size:16px;color:${INK2};margin-bottom:16px;">${esc(r.tagline)}.</div></div>
    ${p(esc(r.desc))}
    ${h2('Профіль за 16 факторами')}
    ${p('Бал від 1 до 10, середня зона 4-7 сіріша. Що ближче до краю, то виразніше риса.', `font-size:14px;color:${MUTED};`)}
    ${ORDER.map((k) => profRow(r, k)).join('')}
    ${h2(r.flat ? 'Риси, що трохи виділяються' : 'Що означають ваші риси')}
    ${traits.map((k) => accent(FACTORS[k].color, `<div style="font-size:17px;font-weight:700;color:${INK};margin-bottom:4px;">${esc(pole(r, k))} <span style="font-size:13px;font-weight:600;color:${MUTED};">${k}, ${r.st[k]} з 10</span></div>
      <div style="font-size:15px;color:${INK2};">${esc(hi(r, k) ? FACTORS[k].highText : FACTORS[k].lowText)}</div>`)).join('')}
    ${button(resultUrl, 'Відкрити результат на сайті')}
    ${note(`${cap(nextLabel)} надішлемо другий лист. П’ять глобальних факторів і робоче середовище, яке вам підходить.`)}`;
  const text = [
    hello(name), '',
    'Дякуємо, що пройшли тест Кеттелла. Ваш результат:', '',
    r.name, `${r.tagline}.`, '', r.desc, '',
    'ПРОФІЛЬ (бал від 1 до 10)', ...ORDER.map((k) => `${k} ${FACTORS[k].name}: ${r.st[k]} (${FACTORS[k].low} / ${FACTORS[k].high})`), '',
    'ЩО ОЗНАЧАЮТЬ ВАШІ РИСИ', ...traits.map((k) => `${pole(r, k)} (${k}, ${r.st[k]}): ${hi(r, k) ? FACTORS[k].highText : FACTORS[k].lowText}`), '',
    `Результат на сайті: ${resultUrl}`, '',
    `Відписатися: ${unsubUrl}`,
  ].join('\n');
  return {
    subject: r.flat ? 'Ваш профіль Кеттелла: збалансований' : `Ваш профіль Кеттелла: ${r.name.toLowerCase()}`,
    html: layout({ preheader: `${r.tagline}. Профіль за 16 факторами і опис ваших рис.`, content, unsubUrl, siteUrl, logo }),
    text,
  };
}

// ---------- Письмо 2: глобальные факторы ----------
export function emailSecond({ r, name, resultUrl, siteUrl, unsubUrl, nextLabel }) {
  const block = (k) => {
    const g = GLOBALS[k], z = zone(r.g[k]);
    return `${globalRow(r, k)}${p(esc(g[z + 'Text']), 'font-size:15px;margin:4px 0 6px;')}${p(`<b style="color:${INK};">У роботі.</b> ${esc(g.work[z])}`, `font-size:15px;margin:0 0 22px;color:${INK2};`)}`;
  };
  const content = `
    ${p(hello(name))}
    ${p('Як і обіцяли, дивимося на ваш профіль ширше. Кеттелл помітив, що 16 первинних факторів групуються в п’ять великих вимірів. Вони близькі до рис моделі Big Five і дають загальну картину особистості.')}
    ${h2('П’ять глобальних факторів')}
    ${GLOBAL_ORDER.map(block).join('')}
    ${hr()}
    ${h3('Як цим скористатися')}
    ${list([
      'Порівняйте нинішню роботу з описом середовища для кожного фактора. Де найбільше розбіжностей, там найімовірніше джерело втоми.',
      'Під час співбесіди питайте про те, що для вас важливо, наприклад, скільки самостійної роботи чи спілкування з клієнтами в ролі.',
      'Глобальні фактори пораховані приблизно, як середнє пов’язаних рис. Дивіться на напрям, а не на точне число.',
    ].map(esc), '&#8250;', INK, MIST)}
    ${button(resultUrl, 'Переглянути свій профіль')}
    ${note(`${cap(nextLabel)} надішлемо останній лист серії. Як ваші найвиразніші риси допомагають і заважають у роботі.`)}`;
  const text = [
    hello(name), '',
    'П’ять глобальних факторів вашого профілю:', '',
    ...GLOBAL_ORDER.flatMap((k) => { const g = GLOBALS[k], z = zone(r.g[k]); return [`${g.name}: ${r.g[k]} з 10 (${g.low} / ${g.high})`, g[z + 'Text'], `У роботі: ${g.work[z]}`, '']; }),
    `Ваш профіль: ${resultUrl}`, '',
    `Відписатися: ${unsubUrl}`,
  ].join('\n');
  return {
    subject: 'П’ять великих вимірів вашої особистості',
    html: layout({ preheader: 'Екстраверсія, тривожність, жорсткість, незалежність і самоконтроль у вашому профілі.', content, unsubUrl, siteUrl, logo }),
    text,
  };
}

// ---------- Письмо 3: черты в работе ----------
export function emailThird({ r, name, resultUrl, siteUrl, unsubUrl }) {
  const traits = r.top.slice(0, 5);
  const block = (k) => {
    const f = FACTORS[k], h = hi(r, k);
    return accent(f.color, `<div style="font-size:17px;font-weight:700;color:${INK};margin-bottom:6px;">${esc(pole(r, k))} <span style="font-size:13px;font-weight:600;color:${MUTED};">${esc(f.name)}, ${r.st[k]} з 10</span></div>
      <div style="font-size:15px;color:${INK2};">${esc(h ? f.highWork : f.lowWork)}</div>`);
  };
  const tense = GLOBALS.AX && r.g.AX >= 7;
  const content = `
    ${p(hello(name))}
    ${p('Останній лист серії. Крайні бали в профілі це водночас ваші сильні сторони і місця, де легко перегнути. Ось як ваші найвиразніші риси проявляються в роботі і що з ними робити.')}
    ${h2(r.flat ? 'Риси, що трохи виділяються' : 'Ваші риси в роботі')}
    ${traits.map(block).join('')}
    ${tense ? box(`${small('Про напругу', WARN.ink)}Глобальна тривожність у профілі ${r.g.AX} з 10. Це не діагноз, але сигнал берегти ресурс. Допомагають регулярний відпочинок, фізична активність і розмова з тим, кому довіряєте. Якщо напруга не минає тижнями, варто звернутися до психолога.`, WARN.soft) : ''}
    ${hr()}
    ${h3('Ідея для команди')}
    ${p('Запропонуйте колегам пройти тест і обговоріть профілі. Різні полюси одного фактора часто пояснюють, чому людям складно домовитися, наприклад, коли одному потрібна спонтанність, а іншому план.')}
    ${button(siteUrl, 'Надіслати тест колегам')}
    ${note(`На цьому серія завершується. Ваш профіль завжди доступний <a href="${esc(resultUrl)}" style="color:${INK2};">за посиланням</a>.`)}`;
  const text = [
    hello(name), '',
    'Останній лист серії: ваші найвиразніші риси в роботі.', '',
    ...traits.flatMap((k) => [`${pole(r, k)} (${FACTORS[k].name}, ${r.st[k]} з 10)`, hi(r, k) ? FACTORS[k].highWork : FACTORS[k].lowWork, '']),
    `Пройти тест: ${siteUrl}`, `Ваш профіль: ${resultUrl}`, '',
    `Відписатися: ${unsubUrl}`,
  ].join('\n');
  return {
    subject: 'Ваші риси в роботі: сильні сторони і ризики',
    html: layout({ preheader: 'Як найвиразніші риси вашого профілю допомагають і заважають у роботі.', content, unsubUrl, siteUrl, logo }),
    text,
  };
}
