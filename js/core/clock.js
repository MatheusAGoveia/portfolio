/** Relógio no fuso horário do portfólio (pode ser diferente do visitante). */
const BASE_OPTIONS = Object.freeze({ hour: '2-digit', minute: '2-digit', hour12: false });

export function formatClock(date, timeZone, locale = 'pt-BR') {
  try {
    return new Intl.DateTimeFormat(locale, { ...BASE_OPTIONS, timeZone }).format(date);
  } catch {
    // Fuso inválido no content.js: usa o horário do visitante em vez de quebrar.
    return new Intl.DateTimeFormat(locale, BASE_OPTIONS).format(date);
  }
}
