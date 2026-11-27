export const site = {
  name: 'THISSA ANANDA GEMS',
  legalName: 'THISSA ANANDA GEMS (Pvt) Ltd',
  about:
    'Thissa Ananda Gems is a Sri Lankan gem enterprise specializing in rough gemstones, responsible gem mining, and value addition through expert cutting and polishing.',
  phone: '+94 71 869 5686',
  phoneHref: 'tel:+94718695686',
  email: 'thissaanandagems@gmail.com',
  hours: ['Mon-Sat 08:30-19:00, Sun by', 'Appointment'],
  address: ['Berkeley Square House, Mayfair,', 'London W1J 6BD, United Kingdom'],
  // Where the "Get Directions" button points. Replace with the exact Google Maps link for the premises.
  directionsHref: 'https://www.google.com/maps/search/?api=1&query=Thissa+Ananda+Gems+Sri+Lanka',
  social: [
    { label: 'Facebook', href: '#', icon: '/images/shared/icon-facebook.svg' },
    { label: 'Instagram', href: '#', icon: '/images/shared/icon-instagram.svg' },
    { label: 'TikTok', href: '#', icon: '/images/shared/icon-tiktok.svg' },
  ],
} as const;

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/mining', label: 'Mining' },
  { href: '/#gallery', label: 'Gallery' },
  { href: '/contact', label: 'Contact Us' },
] as const;
