export const eventConfig = {
  year: 2026,
  title: 'Global Village',
  tagline: 'Experience the magic of cultural exchange',
  description:
    'Travel the world in one place. Join us at AIESEC\'s Global Village and step into a celebration of cultures like no other.',
  date: 'August 8, 2026',
  dateISO: '2026-08-08T13:00:00+03:00',
  time: '1:00 PM',
  price: 180,
  referralPrice: 180,
  currency: 'L.E',
  venue: {
    name: 'Nile University',
    description:
      'A prestigious institution located in the heart of Sheikh Zayed, providing the perfect venue for our global celebration.',
    address: 'Sheikh Zayed, Giza Governorate, Egypt',
    transport: 'Easily accessible by car, bus, and metro',
    mapsUrl: 'https://maps.google.com/?q=Nile+University+Sheikh+Zayed+Egypt',
    embedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d110378.5!2d30.9!3d30.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x145813b8b8b8b8b9%3A0x8b8b8b8b8b8b8b8b!2sNile%20University!5e0!3m2!1sen!2seg!4v1700000000000!5m2!1sen!2seg',
  },
  payment: {
    instapay: 'mohsen.exe77@instapay',
    paymobUrl: 'https://accept.paymobsolutions.com/standalone?ref=p_LRR2OWRZWGRidG90VU9PQlVFcWRLT1V4Zz09X2t2NUI3OFNzZHBwRFJ1cU0vWFB0ZkE9PQ',
    vodafoneNumber: '01011697139',
  },
  googleScriptUrl:
    import.meta.env.VITE_GOOGLE_SCRIPT_URL ??
    'https://script.google.com/a/macros/aiesec.net/s/AKfycbwWH807EBXzgdChx-xqn34W7MgdQKNj_fM6DVSJOj65ww3Yqnvf7u0JI90PPomYGCBN_A/exec',
} as const

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'agenda', label: 'Agenda' },
  { id: 'game', label: 'Play' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'location', label: 'Location' },
  { id: 'register', label: 'Register' },
] as const

export const developer = {
  name: 'Mohamed El-shenbaby',
  linkedin: 'https://www.linkedin.com/in/mohamed-el-shenbaby-433a06244/',
} as const
