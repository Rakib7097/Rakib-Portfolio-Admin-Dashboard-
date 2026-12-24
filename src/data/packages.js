// Pricing packages data — all three plans are "Get a Quote" (no fixed
// prices). `plan` is the value pre-selected in the contact modal when the
// card's "Start a Project" button is clicked.

export const PACKAGES = [
  {
    name: 'Essential Design',
    dark: false,
    popular: false,
    desc: 'Best for a single design need — a logo, a flyer or a small set of social posts, done professionally.',
    features: [
      '1 design project (logo / flyer / posts)',
      '2 initial concepts',
      'High-resolution files',
      'Fast turnaround',
      'Print & web-ready formats',
      '2 rounds of revisions',
    ],
  },
  {
    name: 'Brand Identity',
    dark: true,
    popular: true,
    desc: 'Best for new and growing businesses that need a complete, consistent brand identity.',
    features: [
      'Logo + full identity system',
      'Colour palette & typography',
      'Business card & social kit',
      'Brand guidelines sheet',
      'Source files included',
      '3 rounds of revisions',
    ],
  },
  {
    name: 'Complete Brand Package',
    dark: false,
    popular: false,
    desc: 'For established brands that need identity, print and a full month-ready set of marketing visuals.',
    features: [
      'Everything in Brand Identity',
      'Packaging / print design set',
      'Social media template kit',
      'Priority support',
      'Full source files',
      'Unlimited revision rounds*',
    ],
  },
];

// Options of the contact modal's "Package / project type" select, in order.
export const PLAN_OPTIONS = [
  'Not sure yet — advise me',
  'Essential Design',
  'Brand Identity',
  'Complete Brand Package',
  'Social media design',
  'Print / packaging design',
  'Custom project',
  'Logo design only',
];

// WhatsApp number the contact form sends to (wa.me link).
export const WHATSAPP_NUMBER = '8801615741720';
