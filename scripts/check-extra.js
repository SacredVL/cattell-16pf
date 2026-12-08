// Проверки, специфичные для теста Кеттелла
export function extraChecks(C, ok) {
  ok(C.N === 128, 'должно быть 128 утверждений');
  for (const k of C.ORDER) {
    const its = C.ITEMS.filter((it) => it.factor === k);
    ok(its.length === 8 && its.filter((it) => it.rev).length === 4, `фактор ${k}: 8 утверждений, 4 обратных`);
    for (const f of ['name', 'low', 'high', 'color', 'lowText', 'highText', 'lowWork', 'highWork']) ok(C.FACTORS[k][f], `FACTORS.${k}.${f}`);
  }
  for (const g of C.GLOBAL_ORDER) {
    for (const f of ['name', 'low', 'high', 'lowText', 'midText', 'highText']) ok(C.GLOBALS[g][f], `GLOBALS.${g}.${f}`);
    ok(['low', 'mid', 'high'].every((z) => C.GLOBALS[g].work[z]), `GLOBALS.${g}.work`);
    ok(C.GLOBALS[g].parts.every((p) => C.ORDER.includes(p.replace('-', ''))), `GLOBALS.${g}: факторы существуют`);
  }
  ok(C.sten(0) === 1 && C.sten(C.RAW_MAX) === 10 && C.sten(16) === 6, 'перевод в баллы 1-10');
  // В каждом круге по одному утверждению на фактор
  for (let i = 0; i < 128; i += 16) ok(new Set(C.ITEMS.slice(i, i + 16).map((it) => it.factor)).size === 16, `круг ${i / 16 + 1}: все факторы`);
  // Утверждения без рода: нет прошедшего времени и прилагательных на -ий/-а в мужском роде от первого лица
  C.ITEMS.forEach((it) => ok(!/\b(був|була|зробив|зробила|згоден|згодна|впевнений|впевнена)\b/i.test(it.text), `без рода: ${it.text}`));
}
