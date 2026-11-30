import { lorem } from './lorem';

export interface Equipment {
  slug: string; title: string; titleEn: string; short: string;
  problem: string; howItWorks: string; benefits: string[]; steps: string[];
  faq: { q: string; a: string }[]; featured: boolean;
  scene: 'G2' | 'G3' | 'G4' | 'G5';
  seo: { title: string; description: string };
}

// Draft copy restates only facts from docs/01-brand-data.md. Machine brands/specs/durations = TODO_CLIENT (shown via lorem).
export const equipment: Equipment[] = [
  {
    slug: 'road-simulator', title: 'دستگاه شبیه‌ساز جاده', titleEn: 'Road Simulator',
    short: 'با شبیه‌سازی شرایط جاده، صدا، لرزش و ایراد جلوبندی را بدون رانندگی واقعی پیدا می‌کنیم؛ دیگه هزینه اضافی نمی‌کنی.',
    problem: 'بسیاری از صداها و لرزش‌های خودرو فقط در جاده بروز می‌کنند و پیدا کردن علت آن‌ها بدون ابزار دقیق، به تعویض‌های حدسی و هزینه اضافی می‌انجامد.',
    howItWorks: 'خودرو روی سکوی دستگاه قرار می‌گیرد و شرایط جاده شبیه‌سازی می‌شود تا تکنسین بتواند عیب را در محیط کنترل‌شده ببیند و بشنود.',
    benefits: ['عیب‌یابی دقیق پیش از تعمیر', 'تعویض قطعهٔ درست، نه حدسی', 'افزایش ایمنی خودرو', 'جلوگیری از هزینهٔ اضافی'],
    steps: ['پذیرش و شنیدن شرح مشکل از شما', 'قرار دادن خودرو روی دستگاه', 'شبیه‌سازی شرایط جاده و ثبت نتیجه', 'گزارش عیب و تأیید هزینه با شما'],
    faq: [
      { q: 'دستگاه شبیه‌ساز جاده برای چه مشکلاتی مفید است؟', a: 'برای پیدا کردن علت صدا، لرزش و ایرادهای جلوبندی و تعلیق که در جاده بروز می‌کنند.' },
      { q: 'آیا برای همهٔ خودروهای چینی قابل استفاده است؟', a: lorem.short }, // TODO_CLIENT
    ],
    featured: true, scene: 'G2',
    seo: { title: 'شبیه‌ساز جاده خودرو', description: 'عیب‌یابی دقیق صدا و لرزش خودرو با دستگاه شبیه‌ساز جاده در البرز خودرو؛ بدون رانندگی واقعی و بدون هزینهٔ اضافی.' },
  },
  {
    slug: 'engine-desludge', title: 'دستگاه رسوب‌زدای کانال روغن موتور', titleEn: 'Engine Oil Desludge',
    short: 'شستشوی رسوب و لجن داخل موتور، برای اولین بار در استان البرز.', // TODO_CLIENT: confirm "first in Alborz" + exact machine name
    problem: 'با گذشت زمان، رسوب و لجن در کانال‌های روغن موتور جمع می‌شود و می‌تواند عملکرد موتور را کاهش دهد.',
    howItWorks: 'دستگاه به سیستم روغن موتور متصل می‌شود و رسوبات داخلی را می‌شوید.',
    benefits: ['شستشوی رسوب و لجن داخل موتور', 'روغن‌کاری بهتر', 'عملکرد روان‌تر موتور'], // TODO_CLIENT: exact benefits
    steps: ['بررسی وضعیت موتور', 'اتصال دستگاه', 'شستشوی کانال روغن', 'تعویض روغن و فیلتر'],
    faq: [
      { q: 'هر چند وقت یک‌بار لازم است؟', a: lorem.short }, // TODO_CLIENT
      { q: 'چقدر زمان می‌برد؟', a: lorem.short }, // TODO_CLIENT
    ],
    featured: false, scene: 'G3',
    seo: { title: 'رسوب‌زدای موتور خودرو', description: 'شستشوی رسوب و لجن کانال روغن موتور با دستگاه تخصصی در البرز خودرو در فردیس.' },
  },
  {
    slug: 'catalyst-cleaner', title: 'دستگاه کاتالیزشور', titleEn: 'Catalyst Cleaner',
    short: 'تمیزکاری تخصصی کاتالیزور، بدون آسیب به قطعه.',
    problem: 'گرفتگی کاتالیزور باعث افت عملکرد و افزایش مصرف سوخت می‌شود و تعویض آن هزینه‌بر است.', // TODO_CLIENT: confirm claims
    howItWorks: 'کاتالیزور با دستگاه مخصوص تمیز می‌شود تا نیاز به تعویض کمتر شود.',
    benefits: ['تمیزکاری تخصصی بدون آسیب', 'پیشگیری از تعویض غیرضروری'], // TODO_CLIENT
    steps: ['عیب‌یابی و تأیید گرفتگی', 'اتصال به دستگاه', 'تمیزکاری', 'تست نهایی'],
    faq: [{ q: 'آیا کاتالیزور باید باز شود؟', a: lorem.short }], // TODO_CLIENT
    featured: false, scene: 'G4',
    seo: { title: 'تمیزکاری کاتالیزور خودرو', description: 'تمیزکاری تخصصی کاتالیزور با دستگاه کاتالیزشور در البرز خودرو در فردیس.' },
  },
  {
    slug: 'radiator-cleaner', title: 'دستگاه رادیاتورشور', titleEn: 'Radiator Cleaner',
    short: 'شستشوی کامل سیستم خنک‌کاری خودرو.',
    problem: 'رسوب در رادیاتور و مدار خنک‌کاری بر دمای موتور اثر می‌گذارد.',
    howItWorks: 'دستگاه به مدار خنک‌کاری متصل می‌شود و رسوبات را می‌شوید.',
    benefits: ['شستشوی سیستم خنک‌کاری', 'کمک به پایداری دمای موتور'], // TODO_CLIENT
    steps: ['بررسی سیستم خنک‌کاری', 'اتصال دستگاه', 'شستشو', 'پر کردن مجدد مایع خنک‌کننده'],
    faq: [{ q: 'هر چند وقت یک‌بار شستشو لازم است؟', a: lorem.short }], // TODO_CLIENT
    featured: false, scene: 'G5',
    seo: { title: 'رادیاتورشور و شستشوی سیستم خنک‌کاری', description: 'شستشوی تخصصی رادیاتور و سیستم خنک‌کاری خودرو با دستگاه رادیاتورشور در البرز خودرو.' },
  },
];
