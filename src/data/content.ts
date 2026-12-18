import { waLink } from '@/lib/whatsapp'
import { asset } from '@/lib/asset'

export const site = {
  name: 'Signature Suits',
  phoneDisplay: '071 794 8319',
  phoneIntl: '+263717948319',
  whatsappDisplay: '+263 71 794 8319',
  email: 'signaturesuiits@gmail.com',
  address: ['90 George Square Mall, 1st Floor', 'George Silundika Ave, between 8th & 9th Ave', 'Bulawayo, Zimbabwe'],
  landmark: 'Opposite Watering Hole',
  hours: [
    { days: 'Monday to Friday', time: '8:00 AM to 6:30 PM' },
    { days: 'Saturday', time: '8:30 AM to 6:30 PM' },
  ],
  catalogue: 'https://chat.whatsapp.com/DuDsYPjJgAeFxoClRgEfj6',
  linktree: 'https://linktr.ee/signaturesuits',
  socials: {
    instagram: 'https://www.instagram.com/signaturesuitszw/',
    facebook: 'https://www.facebook.com/profile.php?id=61567149456018',
    tiktok: 'https://www.tiktok.com/@signature.suitts',
    pinterest: 'https://za.pinterest.com/signaturesuiits/',
  },
  servedAreas: ['Bulawayo', 'Harare', 'Hwange', 'Victoria Falls', 'Plumtree', 'Gwanda', 'Lupane', 'Nkayi', 'Tsholotsho'],
}

export const nav = [
  { id: 'rack', n: '01', label: 'The Rack' },
  { id: 'lookbook', n: '02', label: 'Lookbook' },
  { id: 'shop', n: '03', label: 'The Shop' },
  { id: 'notes', n: '04', label: 'Notes' },
  { id: 'visit', n: '05', label: 'Visit' },
  { id: 'contact', n: '06', label: 'Contact' },
]

export const ticker = ['Weddings', 'Bridal', 'Tuxedos', '3-Piece', 'Lady Suits', 'Grooms', 'Shoes']

export const rack = [
  { n: '01', title: 'Grooms suits', body: 'The groom, the groomsmen and the whole wedding party, fitted together so everyone looks sharp on the day. Ask about the Signature Midnight Wrap for a standout groom’s look.', feature: 'Signature Midnight Wrap, $90' },
  { n: '02', title: 'Bridal suits', body: 'Tailored bridal suiting for the bride and the bridal party. Sharp, modern and made to fit the day.' },
  { n: '03', title: '2-piece suits', body: 'A clean, classic two-piece, jacket and trousers, for events, dinners and the office.' },
  { n: '04', title: '3-piece suits', body: 'Jacket, trousers and waistcoat. The full tailored look for weddings, ceremonies and formal events.' },
  { n: '05', title: 'Tuxedos', body: 'Black-tie and evening tuxedos for the nights that call for a sharper edge.' },
  { n: '06', title: 'Lady suits', body: 'Tailored suiting for women, including the pin-stripe ladies suit. Sharp, modern and made to fit.', feature: 'Pin-stripe ladies suit, ask for a quote' },
  { n: '07', title: 'Shoes', body: 'Finish the look from the ground up, including the John Forster genuine leather slip.', feature: 'John Forster genuine leather slip, $100' },
  { n: '08', title: 'Shirts, shoes & accessories', body: 'Shirts, ties, belts and the finishing pieces that complete a suit.' },
  { n: '09', title: 'Women & kids', body: 'Tailoring for the whole family, with a range of styles for women and children too.' },
].map((r) => ({ ...r, href: waLink(`I'd like a quote on ${r.title.toLowerCase()}.`) }))

/** Lookbook: people and pieces, no prices. Pieces describe what is visible in each frame. */
const img = (name: string, small: number, large: number) => ({
  src: asset(`img/${name}-${large}.webp`),
  srcSet: `${asset(`img/${name}-${small}.webp`)} ${small}w, ${asset(`img/${name}-${large}.webp`)} ${large}w`,
})

export const looks = [
  { n: '01', ...img('snowy', 560, 960), title: 'The Snowy three-piece', person: 'Sipho “Snowy” Ncube, brand ambassador', note: 'Navy three-piece with a peak lapel, red tie and a silver lapel chain.', pieces: ['3-piece suit', 'Peak-lapel jacket', 'Waistcoat', 'Lapel chain', 'Pocket square'] },
  { n: '02', ...img('look-tuxedo', 640, 1200), title: 'Black tie, shawl lapel', person: 'Evening tuxedo', note: 'A black tuxedo with a satin shawl lapel edged in sparkle, finished with a velvet bow tie.', pieces: ['Tuxedo', 'Satin shawl lapel', 'Waistcoat', 'Velvet bow tie'] },
  { n: '03', ...img('look-gold', 560, 836), title: 'The gold-beaded dinner jacket', person: 'Sipho “Snowy” Ncube, brand ambassador', note: 'A double-breasted black jacket worked in gold beading along the lapel, sleeves and hem.', pieces: ['Double-breasted jacket', 'Beaded shawl lapel', 'Bow tie', 'Black trousers'] },
  { n: '04', ...img('look-cream', 640, 1200), title: 'Cream double-breasted', person: 'Summer blazer', note: 'A cream double-breasted blazer with horn buttons, worn with chocolate trousers.', pieces: ['Double-breasted blazer', 'Horn buttons', 'Brown trousers', 'White shirt'] },
  { n: '05', ...img('look-navy', 640, 1200), title: 'Textured navy two-piece', person: 'Business and dinners', note: 'A navy textured two-piece with a peak lapel, a red patterned tie and matching pocket square.', pieces: ['2-piece suit', 'Peak-lapel jacket', 'Navy shirt', 'Patterned tie', 'Pocket square'] },
  { n: '06', ...img('look-trio', 640, 1200), title: 'Three suits, three colours', person: 'The groomsmen set', note: 'Charcoal, blue and chestnut three-piece suits, fitted together as a wedding party.', pieces: ['3-piece suits', 'Printed ties', 'Pocket squares', 'Leather shoes'] },
].map((l) => ({ ...l, href: waLink(`I'd like to ask about the look: ${l.title}.`) }))

/** The ambassador portrait: Sipho in a brown plaid jacket, seated beside a gold watch stand. */
export const ambassador = {
  src: asset('img/ambassador-888.webp'),
  srcSet: `${asset('img/ambassador-560.webp')} 560w, ${asset('img/ambassador-888.webp')} 888w`,
  alt: 'Sipho Snowy Ncube seated on a polished floor in a brown plaid jacket, tan trousers and brown leather lace-ups, holding a gold watch stand',
  pieces: ['Plaid jacket', 'Tan trousers', 'Leather lace-ups', 'Shirt and tie'],
}

export const reviews = [
  { name: 'Thandi Banda', stars: 5, long: true, body: [
    'Our experience with Signature Suits was nothing short of exceptional. From our very first enquiry on their WhatsApp platform to the warm and amazing welcome we received when we first walked into their shop, the service was truly top-notch.',
    'They went above and beyond in looking after all the groomsmen, as well as my Dad, the groom. Their patience, professionalism and attention to detail made the entire process so enjoyable and genuinely heart-warming.',
    'One thing I particularly loved was how inclusive and respectful the team was. Signature Suits caters for all body types, including plus-size gentlemen, and I was genuinely impressed by the way every client was treated with dignity and confidence. There was absolutely no body shaming or making anyone feel uncomfortable about their size. Instead, the focus was simply on finding what looked and felt good on each individual. That level of professionalism deserves to be applauded.',
    'And the suits! Signature Suits caters for all budgets, all tastes and all needs. We could have easily spent the whole day in that shop. There is something about seeing all those suits, shirts, shoes and accessories together that makes you suddenly realise that your wardrobe — and your fashion sense — could do with a complete makeover. You find one you love, then another… and suddenly you\'re thinking, "Well, I could definitely use that one too."',
    'Signature Suits, keep up the fantastic work. Your service, quality, variety and professionalism are truly commendable. We will definitely be back for more. Thank you, Signature Suits, for helping make our parents\' Wedding Anniversary celebration even more special. We highly recommend you!',
  ] },
  { name: 'Shylynn Murashiki', stars: 5, body: ['Signature Suits is amazing. I love their customer care. Their suit quality is the best in Zimbabwe. I love the options they have in store and the time it takes to complete an order. Thank you Signature Suits. I really recommend everyone gives them a try.'] },
  { name: 'Tafadzwa Muzhari', stars: 4, body: ['We came last minute for ceremonial shirts and they delivered well in time. Service was on point — all gents looked very smart.'] },
  { name: 'Bokang Ngwenya', stars: 4, body: ['Great quality suits and the customer service is good.'] },
  { name: 'Gift Gizox', stars: 5, body: ['Best suits in Bulawayo — great pricing, great design.'] },
]

export const services = [
  'Grooms suit', 'Bridal suit', '2-piece suit', '3-piece suit', 'Tuxedo', 'Lady suit', 'Shoes', 'Shirts & accessories', 'Women & kids', 'Something else',
]
