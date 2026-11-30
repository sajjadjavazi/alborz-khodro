export interface Service { slug: string; title: string; short: string; icon: string; body?: string }

export const services: Service[] = [
  { slug: 'mechanical', title: 'تعمیرات مکانیکی', short: 'تعمیر موتور، گیربکس و سیستم‌های مکانیکی خودروهای چینی با تجهیزات روز.', icon: 'wrench' },
  { slug: 'electrical', title: 'برق خودرو', short: 'عیب‌یابی و رفع مشکلات سیستم برق و الکترونیک خودرو.', icon: 'bolt' },
  { slug: 'suspension', title: 'جلوبندی و تعلیق', short: 'بررسی دقیق جلوبندی و تعلیق؛ با کمک دستگاه شبیه‌ساز جاده.', icon: 'suspension' },
  { slug: 'body-paint', title: 'صافکاری و نقاشی', short: 'ترمیم بدنه و رنگ خودرو با کیفیت و دقت.', icon: 'paint' },
  { slug: 'genuine-parts', title: 'لوازم یدکی اورجینال', short: 'تأمین قطعات اورجینال مناسب هر مدل خودروی چینی.', icon: 'box' },
  { slug: 'oil-service', title: 'تعویض روغن و سرویس دوره‌ای', short: 'اتو سرویس مجهز؛ تعویض روغن، فیلترها و سرویس‌های دوره‌ای.', icon: 'oil' },
  { slug: 'diagnostics', title: 'عیب‌یابی تخصصی', short: 'عیب‌یابی دقیق با دستگاه‌های پیشرفته پیش از هر تعمیر.', icon: 'scan' }, // TODO_CLIENT: confirm service
];
