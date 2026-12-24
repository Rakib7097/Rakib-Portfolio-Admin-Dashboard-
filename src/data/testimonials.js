// Testimonials data — SAMPLE examples only (clearly labelled on the page;
// not quotes from real clients). Each marquee row repeats its set of cards
// four times for a seamless loop; repeats after the first set are
// aria-hidden, exactly as in the original markup.
//
// variant "photo": gradient card — stars above the quote, .who footer.
// variant "text": plain card — quote, stars, .t-who footer.
// avatar: colour class for the generic avatar icon (a1/a2/a3, or a-dark).

export const TESTIMONIAL_ROWS = [
  {
    direction: 'left', // .testi-track--left
    cards: [
      {
        variant: 'photo', grad: 'g1', avatar: 'a-dark',
        quote: 'He transformed our vague idea into a polished brand identity — logo, colours and packaging that our customers instantly recognise.',
        name: 'Brand Identity Client', role: 'Business Founder',
      },
      {
        variant: 'text', avatar: 'a1',
        quote: 'Our social media finally looks consistent and professional. Clean layout, balanced colour and posts that match our brand every time.',
        name: 'Social Media Client', role: 'Business Owner',
      },
      {
        variant: 'photo', grad: 'g2', avatar: 'a-dark',
        quote: 'Stunning designs that lifted our engagement — modern visuals, balanced colours and a feed that feels premium and on-brand.',
        name: 'Campaign Client', role: 'Marketing Lead',
      },
    ],
  },
  {
    direction: 'right', // .testi-track--right
    cards: [
      {
        variant: 'text', avatar: 'a2',
        quote: 'He captured our brand vision perfectly and delivered a premium logo and print set that looks impressive everywhere we use it.',
        name: 'Logo & Print Client', role: 'Startup Founder',
      },
      {
        variant: 'photo', grad: 'g3', avatar: 'a-dark',
        quote: 'Clean, modern designs delivered with great detail and creativity — and he really understood what our business needed.',
        name: 'Design Client', role: 'Creative Lead',
      },
      {
        variant: 'text', avatar: 'a3',
        quote: 'His attention to detail, colour balance and typography made our brand stand out clearly from competitors.',
        name: 'Branding Client', role: 'Co-Founder',
      },
    ],
  },
];

// How many times each row's card set repeats inside its marquee track.
export const TESTIMONIAL_REPEATS = 4;
