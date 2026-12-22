export interface FooterLink {
  label: string
  to: string
}

export interface FooterColumn {
  title: string
  links: FooterLink[]
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Information',
    links: [
      { label: 'About Us', to: '#' },
      { label: 'About Zip', to: '#' },
      { label: 'Privacy Policy', to: '#' },
      { label: 'Search', to: '#' },
      { label: 'Terms', to: '#' },
      { label: 'Orders and Returns', to: '#' },
      { label: 'Contact Us', to: '#' },
      { label: 'Advanced Search', to: '#' },
      { label: 'Newsletter Subscription', to: '#' },
    ],
  },
  {
    title: 'PC Parts',
    links: [
      { label: 'CPUS', to: '#' },
      { label: 'Add On Cards', to: '#' },
      { label: 'Hard Drives (Internal)', to: '#' },
      { label: 'Graphic Cards', to: '#' },
      { label: 'Keyboards / Mice', to: '#' },
      { label: 'Cases / Power Supplies / Cooling', to: '#' },
      { label: 'RAM (Memory)', to: '#' },
      { label: 'Software', to: '#' },
      { label: 'Speakers / Headsets', to: '#' },
      { label: 'Motherboards', to: '#' },
    ],
  },
  {
    title: 'Desktop PCs',
    links: [
      { label: 'Custom PCs', to: '#' },
      { label: 'Servers', to: '#' },
      { label: 'MSI All-In-One PCs', to: '#' },
      { label: 'HP/Compaq PCs', to: '#' },
      { label: 'ASUS PCs', to: '#' },
      { label: 'Tecs PCs', to: '#' },
    ],
  },
  {
    title: 'Laptops',
    links: [
      { label: 'Everyday Use Notebooks', to: '#' },
      { label: 'MSI Workstation Series', to: '#' },
      { label: 'MSI Prestige Series', to: '#' },
      { label: 'Tablets and Pads', to: '#' },
      { label: 'Netbooks', to: '#' },
      { label: 'Infinity Gaming Notebooks', to: '#' },
    ],
  },
]

export interface PaymentIcon {
  name: string
  src: string
}

export const PAYMENT_ICONS: PaymentIcon[] = [
  { name: 'PayPal', src: '/icons/payments/paypal.svg' },
  { name: 'Visa', src: '/icons/payments/visa.svg' },
  { name: 'Mastercard', src: '/icons/payments/mastercard.svg' },
  { name: 'Discover', src: '/icons/payments/discover.svg' },
  { name: 'American Express', src: '/icons/payments/amex.svg' },
]

export const NAV_CATEGORIES = [
  { label: 'keyboards', to: '/catalog?category=keyboards' },
  { label: 'mice', to: '/catalog?category=mice' },
  { label: 'headsets', to: '/catalog?category=headsets' },
  { label: 'monitors', to: '/catalog?category=monitors' },
  { label: 'mousepads', to: '/catalog?category=mousepads' },
]

export const SOCIAL_ICONS = [
  { name: 'Facebook', src: '/icons/socials/facebook.svg', href: '#' },
  { name: 'Instagram', src: '/icons/socials/instagram.svg', href: '#' },
]
