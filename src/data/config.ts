/**
 * S & N Fragrance World — central business settings.
 *
 * Every fact in this file is taken from the business's own flyers and product
 * labels (see docs/CONTENT_AND_ASSETS.md for the transcription and source).
 * Everything the business may need to change without touching components lives
 * here: contact details, delivery, payment, policies and FAQ copy.
 */

export type DeliveryZone = {
  id: string
  label: string
  fee: number
  note: string
}

export type PaymentMethod = {
  id: string
  label: string
  number: string
  name: string
  merchantCode: string | null
}

export type FaqItem = {
  q: string
  a: string
}

export type Testimonial = {
  quote: string
  name: string
  rating: 1 | 2 | 3 | 4 | 5
  source: 'Google'
}

export const siteConfig = {
  name: 'S & N Fragrance World',
  shortName: 'S&N',
  tagline: 'Creating Memories That Last',
  secondaryTagline: 'A brand you can trust',
  statement: 'Where Every Scent Tells a Story.',
  description:
    'S & N Fragrance World is an online fragrance boutique based in Buea, Cameroon, selling 100% undiluted perfume oils in sizes from 6ml to 50ml, plus wholesale perfume oil and reseller starter kits, with delivery across Cameroon.',
  location: 'Buea, Cameroon',
  /** The business is online-only: there is no walk-in shop, only a pickup point. */
  businessModel: 'online' as const,

  contact: {
    /** Phone numbers printed on S & N flyers. */
    phones: ['652 279 222', '680 244 748', '694 695 314'],
    /**
     * WhatsApp ordering line, international format without "+".
     * Matches the first phone number on the flyers.
     */
    whatsappNumber: '237652279222',
    whatsappDisplay: '+237 652 279 222',
  },

  /** Google review link supplied by the business. */
  reviewUrl: 'https://g.page/r/CdPXeaIeL9g_EBM/review',

  /**
   * Google review summary from the business's review screenshots supplied on
   * 30 Dec 2026. Update rating/count/capturedOn when the listing changes.
   */
  googleReviews: {
    rating: 4.9,
    count: 26,
    capturedOn: '2026-12-30',
    /** Public Google Maps listing (CID) for reading all reviews. */
    listingUrl: 'https://maps.google.com/?cid=4600478827980380115',
  },

  /**
   * Social profiles.
   * The flyers print the TikTok handle as "@s&nfragrance_world" (and
   * "sn_fragrance world" in the footer of the delivery flyer). "&" and spaces
   * are not valid in TikTok URLs, so the URL-safe handle `sn_fragrance_world`
   * is used. The Facebook page URL is not printed on any flyer — the link
   * below opens Facebook's public search until the exact page URL is supplied.
   */
  social: [
    {
      id: 'tiktok',
      label: 'TikTok',
      handle: '@sn_fragrance_world',
      url: 'https://www.tiktok.com/@sn_fragrance_world',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      handle: 'S&N Fragrance World',
      url: 'https://www.facebook.com/search/top?q=S%26N%20Fragrance%20World',
    },
  ],

  delivery: {
    summary:
      'We are an online boutique based in Buea and we deliver across Cameroon. Deliveries go out on Saturdays only.',
    days: 'Saturdays only',
    zones: [
      {
        id: 'buea',
        label: 'Within Buea',
        fee: 1000,
        note: 'Delivered to your address on Saturday.',
      },
      {
        id: 'out-of-town',
        label: 'Out of town (anywhere in Cameroon)',
        fee: 1500,
        note: 'Sent through a recognised transport agency.',
      },
    ] satisfies DeliveryZone[],
    estimatedPeriod: 'We confirm the delivery period with you on WhatsApp when your order is packed.',
    terms: [
      'Deliveries are made only on Saturdays.',
      'Buea deliveries: 1,000 FCFA delivery fee.',
      'Out-of-town deliveries: 1,500 FCFA delivery fee.',
      'We send parcels only through recognised transport agencies.',
      'If a customer requests any alternative delivery method, S & N Fragrance World will not be held responsible for any loss, damage, delay or mishandling of goods once the package has been handed over according to the customer’s instructions.',
    ],
  },

  pickup: {
    location: "Moki's Garage, Buea",
    days: 'Tuesday to Friday',
    hours: '9:00 AM – 4:00 PM',
    note: 'Pickup point only — we do not have a walk-in store.',
  },

  payment: {
    note: 'Pay by Mobile Money once your order is confirmed, then forward a screenshot of your payment on WhatsApp.',
    methods: [
      {
        id: 'mtn',
        label: 'MTN Mobile Money',
        number: '683 315 497',
        name: 'Sakwe Melvis',
        merchantCode: '*126*4*802390*amount#',
      },
      {
        id: 'orange',
        label: 'Orange Money',
        number: '692 358 645',
        name: 'Yannick Bebongnchu',
        merchantCode: null,
      },
    ] satisfies PaymentMethod[],
  },

  /** Wording printed on S & N labels and flyers. */
  productFacts: [
    '100% undiluted oil perfume',
    'Bottled in Cameroon',
    'Long-lasting fragrance',
    'Premium quality at a great value',
  ],

  productCautions: ['For external use only', 'Avoid contact with eyes', 'Keep away from heat and flames'],

  /**
   * Shown wherever fragrance names appear.
   * Have the business confirm this wording.
   */
  catalogueNotice:
    'Our perfume oils are named after the scent each one is matched to. S & N Fragrance World is not affiliated with the brands those names belong to.',

  /**
   * Real Google reviews transcribed verbatim from the business's screenshots
   * (assets/reviews, 30 Dec 2026), used with permission. Keep wording and
   * ratings as supplied; do not edit quotes.
   */
  testimonials: [
    {
      quote:
        "I just wanted to share my honest review. I absolutely love my S&N Fragrance! The scent is elegant, luxurious, and long-lasting. It exceeded my expectations, and I'm genuinely impressed with the quality. I'll definitely be purchasing again. Thank you!",
      name: 'Kum Brenda',
      rating: 5,
      source: 'Google',
    },
    {
      quote:
        'They smell so good, soft and elegant. I also like the fact that they last for a long time and I always get compliments. Definitely worth it',
      name: 'Tume Modest',
      rating: 5,
      source: 'Google',
    },
    {
      quote:
        'First time buying and I must say I am super impressed 😍 Fragrance is Heavenlyyyyyyyyyy She even gave me a bonus😘💗',
      name: 'Brilliant Mercy',
      rating: 5,
      source: 'Google',
    },
    {
      quote:
        'I think this is probably the best scents business I have encountered. So much confidence you carry when you put their scent.',
      name: 'DaveCatel',
      rating: 5,
      source: 'Google',
    },
    {
      quote:
        'Very professional and reliable. The product matched the description perfectly, and I appreciated the careful packaging',
      name: 'Esuka Bestus Mengele',
      rating: 4,
      source: 'Google',
    },
    {
      quote: 'Long lasting and affordable.... Honestly the hype is worth it .',
      name: 'Aicha Dabbabi',
      rating: 5,
      source: 'Google',
    },
    {
      quote:
        'I’m leaving a 4 start because it’s my first time shopping 🛍️ here and it wasn’t bad at all, but I can see 5 stars coming from me soon😊',
      name: 'Ewang Richard',
      rating: 4,
      source: 'Google',
    },
    {
      quote: 'Beautiful and sweet customer service, heavenly fragrances that’s leaves you wanting more',
      name: 'Yoti Berenice',
      rating: 5,
      source: 'Google',
    },
    {
      quote: 'The very best ❤️❤️',
      name: 'Nkwenti Thelma',
      rating: 5,
      source: 'Google',
    },
  ] satisfies Testimonial[],

  faq: [
    {
      q: 'What perfume sizes are available?',
      a: 'Our perfume oils come in 6ml, 10ml, 15ml, 20ml, 30ml and 50ml bottles. Prices for each size are listed on the Sizes & Prices page. Need a larger bottle or a custom blend? Message us on WhatsApp.',
    },
    {
      q: 'How do I place an order?',
      a: 'Choose a fragrance, pick a size and quantity, and add it to your order. When you are ready, review your order and send it to us on WhatsApp. We reply to confirm availability, delivery and payment.',
    },
    {
      q: 'Do you deliver outside Buea?',
      a: 'Yes. We deliver across Cameroon through recognised transport agencies. Delivery within Buea is 1,000 FCFA and out of town is 1,500 FCFA. Deliveries go out on Saturdays only.',
    },
    {
      q: 'Do you have a physical store?',
      a: "No — S & N Fragrance World is an online boutique based in Buea. Orders are placed here or on WhatsApp. You can choose Saturday delivery or collect from our pickup point at Moki's Garage, Buea, Tuesday to Friday, 9:00 AM – 4:00 PM.",
    },
    {
      q: 'How do I confirm product availability?',
      a: 'Sending your order on WhatsApp does not confirm it. We check availability and reply to confirm before you pay.',
    },
    {
      q: 'What payment methods are accepted?',
      a: 'MTN Mobile Money and Orange Money. You can also pay with the MTN merchant code. Please forward a screenshot of your payment on WhatsApp.',
    },
    {
      q: 'Do you offer custom blends?',
      a: 'Yes. Alongside our catalogue we prepare custom blends on request, bottled in 30ml and 50ml. Use our Custom Blends page to send us your preferences, or message us on WhatsApp to tell us what you have in mind.',
    },
    {
      q: 'Are there any offers for website visitors?',
      a: 'Website visitor offers, when running, are shown on the Special Offers page and in a banner on the site. Apply the code there and it is included in your order summary and WhatsApp message.',
    },
    {
      q: 'How can I get help choosing a fragrance?',
      a: 'Message us on WhatsApp with what you usually enjoy — fresh, sweet, woody or bold — and we will suggest a few to try. Smaller 6ml and 10ml bottles are a good way to discover new scents.',
    },
    {
      q: 'How can I leave a review?',
      a: 'Thank you for thinking of us! You can leave a review on our Google Business profile — the link is in the footer of every page.',
    },
    {
      q: 'Do you sell wholesale or offer reseller starter kits?',
      a: 'Yes. Wholesale perfume-oil orders start at 12 × 3ml bottles for 6,000 FCFA, and Oil Perfume Starter Kits start at 50,000 FCFA (Bronze), 75,000 FCFA (Silver) and 100,000 FCFA (Gold). Visit the Wholesale page for pack contents and suggested resale prices, or message us on WhatsApp.',
    },
    {
      q: 'Can I buy perfume oil without bottles?',
      a: 'Yes — message us on WhatsApp to ask about oil-only orders. Nozzle bottles are available in 100ml and 50ml.',
    },
  ] satisfies FaqItem[],
}

export type SiteConfig = typeof siteConfig
