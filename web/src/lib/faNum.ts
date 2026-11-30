const FA = '۰۱۲۳۴۵۶۷۸۹';

/** Convert Latin digits (and Arabic-Indic) in a string/number to Persian digits. */
export function faNum(value: string | number): string {
  return String(value)
    .replace(/[0-9]/g, (d) => FA[Number(d)])
    .replace(/[٠-٩]/g, (d) => FA[d.charCodeAt(0) - 0x0660]);
}

/** Format a number with Persian digits and Persian grouping separator (e.g. ۱٬۲۳۴٬۵۶۷). */
export function faFormat(value: number, options?: Intl.NumberFormatOptions): string {
  return new Intl.NumberFormat('fa-IR', options).format(value);
}
