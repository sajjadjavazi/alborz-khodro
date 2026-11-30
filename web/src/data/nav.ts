export interface NavItem { label: string; href: string }

export const mainNav: NavItem[] = [
  { label: 'خانه', href: '/' },
  { label: 'خدمات', href: '/services/' },
  { label: 'تجهیزات', href: '/equipment/' },
  { label: 'برندها', href: '/brands/' },
  { label: 'درباره ما', href: '/about/' },
  { label: 'سوالات متداول', href: '/faq/' },
  { label: 'تماس', href: '/contact/' },
];

export const footerLinks: NavItem[] = [
  ...mainNav,
  { label: 'حریم خصوصی', href: '/privacy/' },
];
