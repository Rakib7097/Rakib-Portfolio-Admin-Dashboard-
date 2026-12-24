// Services data — the tools marquee and the five folder cards.
// The tool logos themselves are inline SVGs and live in
// src/components/Services/toolLogos.jsx (keyed by the names below);
// the folder-card preview sheets keep their original colours/background.

export const TOOLS = [
  'Photoshop',
  'Illustrator',
  'Figma',
  'Canva',
  'ChatGPT',
  'Gemini',
  'Claude',
  'Muse AI',
];

// Each service is a folder card whose three preview sheets fan out on
// hover / tap. `cls` includes "sq" (square design shown whole at its
// original proportions, colours/background untouched).
export const SERVICES = [
  {
    title: 'Brand Identity Design',
    desc: 'Complete visual identities — logo, colour palette, typography and brand guidelines — that give your business a consistent, professional look.',
    sheets: [
      { cls: 's1 sq', src: 'assets/service-brand-motion-bari.webp' },
      { cls: 's2 sq', src: 'assets/service-brand-cloud-residence.webp' },
      { cls: 's3 sq', src: 'assets/service-brand-glitter.webp' },
    ],
  },
  {
    title: 'Logo Design',
    desc: 'Simple, memorable and versatile logo marks designed to work everywhere — from a business card to a billboard.',
    sheets: [
      { cls: 's1 sq', src: 'assets/service-logo-motion-bari.webp' },
      { cls: 's2 sq', src: 'assets/service-logo-pixel-f.webp' },
      { cls: 's3 sq', src: 'assets/service-logo-cloud-residence.webp' },
    ],
  },
  {
    title: 'Social Media Design',
    desc: 'Eye-catching posts, carousels, covers and ad creatives designed to stop the scroll and grow your audience.',
    sheets: [
      { cls: 's1 sq', src: 'assets/service-social-strategic.webp' },
      { cls: 's2 sq', src: 'assets/service-social-lifeskills.webp' },
      { cls: 's3 sq', src: 'assets/service-social-purely.webp' },
    ],
  },
  {
    title: 'Print & Packaging Design',
    desc: 'Flyers, brochures, business cards, banners and product packaging — designed clean and delivered print-ready.',
    sheets: [
      { cls: 's1 sq', src: 'assets/service-packaging-honey.webp' },
      { cls: 's2 sq', src: 'assets/service-packaging-chili.webp' },
      { cls: 's3 sq', src: 'assets/service-packaging-pure-glow.webp' },
    ],
  },
  {
    title: 'AI Creative Production',
    desc: 'AI-generated visuals, product imagery and creative concepts, refined with professional design tools for polished, brand-ready results.',
    sheets: [
      { cls: 's1 sq', src: 'assets/organic-design-01.webp' },
      { cls: 's2 sq', src: 'assets/organic-design-02.webp' },
      { cls: 's3 sq', src: 'assets/organic-design-03.webp' },
    ],
  },
];
