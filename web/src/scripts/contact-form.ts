// Contact form enhancement (F2, F3 time stamp, F5, F6, F7). The form also works without this script.
const form = document.querySelector<HTMLFormElement>('[data-contact-form]');

const AR = '٠١٢٣٤٥٦٧٨٩', FA = '۰۱۲۳۴۵۶۷۸۹';
/** Persian/Arabic-Indic digits to Latin. */
export function toLatinDigits(s: string): string {
  return s.replace(/[۰-۹]/g, (d) => String(FA.indexOf(d))).replace(/[٠-٩]/g, (d) => String(AR.indexOf(d)));
}
const MOBILE = /^(\+98|0098|0)?9\d{9}$/;

if (form) {
  const root = form.closest<HTMLElement>('#form')!;
  const success = root.querySelector<HTMLElement>('[data-form-success]')!;
  const errBox = root.querySelector<HTMLElement>('[data-form-error]')!;
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]')!;
  const timeInput = form.querySelector<HTMLInputElement>('[data-form-time]')!;
  const started = Date.now();
  timeInput.value = String(started);

  // pre-select from the query string: ?service=<slug>&brand=<slug>
  const q = new URLSearchParams(location.search);
  for (const key of ['service', 'brand'] as const) {
    const v = q.get(key), el = form.elements.namedItem(key) as HTMLSelectElement | null;
    if (v && el && [...el.options].some((o) => o.value === v)) el.value = v;
  }
  if (q.get('sent') === '1') showSuccess();

  const fields = {
    name: form.elements.namedItem('name') as HTMLInputElement,
    phone: form.elements.namedItem('phone') as HTMLInputElement,
    message: form.elements.namedItem('message') as HTMLTextAreaElement,
    consent: form.elements.namedItem('consent') as HTMLInputElement,
  };

  function validate(): Record<string, string> {
    const e: Record<string, string> = {};
    if (fields.name.value.trim().length < 2) e.name = 'نام و نام خانوادگی را وارد کنید.';
    const phone = toLatinDigits(fields.phone.value).replace(/[\s-]/g, '');
    if (!MOBILE.test(phone)) e.phone = 'شمارهٔ موبایل معتبر وارد کنید؛ مثل ۰۹۱۲۳۴۵۶۷۸۹.';
    if (fields.message.value.length > 1000) e.message = 'توضیحات حداکثر ۱۰۰۰ نویسه باشد.';
    if (!fields.consent.checked) e.consent = 'برای ارسال، پذیرش حریم خصوصی لازم است.';
    return e;
  }
  function showErrors(e: Record<string, string>) {
    for (const k of Object.keys(fields) as (keyof typeof fields)[]) {
      const msg = e[k] ?? '', el = fields[k];
      form!.querySelector<HTMLElement>(`[data-err="${k}"]`)!.textContent = msg;
      if (msg) el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    }
    const first = (Object.keys(fields) as (keyof typeof fields)[]).find((k) => e[k]);
    if (first) fields[first].focus();
  }
  function showSuccess() {
    form!.hidden = true; errBox.hidden = true; success.hidden = false; success.focus();
  }

  for (const k of ['name', 'phone', 'message'] as const) {
    fields[k].addEventListener('blur', () => { if (fields[k].value) { const e = validate(); const msg = e[k] ?? ''; form.querySelector<HTMLElement>(`[data-err="${k}"]`)!.textContent = msg; fields[k].toggleAttribute('aria-invalid', !!msg); if (!msg) fields[k].removeAttribute('aria-invalid'); } });
  }

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    errBox.hidden = true;
    const errors = validate();
    showErrors(errors);
    if (Object.keys(errors).length) return;
    submit.disabled = true;
    const data = new FormData(form);
    data.set('phone', toLatinDigits(String(data.get('phone'))).replace(/[\s-]/g, ''));
    try {
      if (import.meta.env.DEV) { await new Promise((r) => setTimeout(r, 800)); showSuccess(); return; } // F5: no PHP in astro dev
      const res = await fetch(form.action, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      const json = await res.json().catch(() => null);
      if (res.ok && json?.ok) { showSuccess(); return; }
      errBox.textContent = json?.message || 'ارسال انجام نشد. لطفاً دوباره تلاش کنید.';
      errBox.hidden = false;
    } catch {
      errBox.textContent = 'اتصال برقرار نشد. لطفاً دوباره تلاش کنید.';
      errBox.hidden = false;
    } finally { submit.disabled = false; }
  });
}
