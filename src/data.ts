// ============================================================================
// VEŠKERÉ TEXTY, FOTKY, KUPONY A DOPIS PRO TÝNKU
// Vše můžeš snadno upravit tady na jednom místě.
// ============================================================================

export type ClassicCouponIcon = 'film' | 'utensils' | 'crown';
export type SpicyCouponIcon = 'flame' | 'sparkles' | 'moon' | 'heart';
export type BucketItemIcon = 'plane' | 'home' | 'compass';

export interface BucketListItem {
  id: string;
  title: string;
  note: string;
  icon: BucketItemIcon;
}

export interface PhotoItem {
  id: number;
  src: string;
  alt: string;
  rotation: number;
}

export interface ClassicCoupon {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: ClassicCouponIcon;
  code: string;
}

export interface SpicyCoupon {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: SpicyCouponIcon;
  code: string;
}

// Začátek našeho společného příběhu: 10. prosince 2025 00:00:00 (lokální čas)
export const ANNIVERSARY_START = {
  year: 2025,
  month: 12, // prosinec (1–12)
  day: 10,
  hour: 0,
  minute: 0,
  second: 0,
} as const;

export const AUDIO_CONFIG = {
  src: './audio/mystery-of-love.mp3',
  title: 'Mystery of Love',
  artist: 'Sufjan Stevens',
  tapPrompt: 'Ťukni kamkoliv pro hudbu 🎵',
} as const;

export const HERO_CONTENT = {
  badge: '10. prosince 2025 • 1. výročí',
  title: 'Náš první rok, Týnko',
  subtitle:
    'Rok plný smíchu, objetí a chvil, na které nikdy nezapomenu. Děkuju, že jsi moje láska, můj klid i ten nejkrásnější domov.',
  counterTitle: 'Spolu už přesně',
  counterLiveLabel: 'Každou sekundu s tebou',
  scrollCue: 'Naše společné momenty',
} as const;

export const GALLERY_CONTENT = {
  eyebrow: 'Vzpomínky',
  title: 'Galerie našich momentů',
  subtitle: 'Dvanáct malých střípků z našeho prvního společného roku. Klikni na fotku pro zvětšení.',
} as const;

export const KISS_SHOWER_CONTENT = {
  buttonLabel: 'Poslat Adámkovi pusu',
  footerButtonLabel: 'Poslat ještě jednu pusu',
  counterLabel: 'Poslaných pusinek',
  messages: [
    'Pusa doručena přímo k Adámkovi 💋',
    'Adámek tě v duchu pevně objímá 🤍',
    'Posílám jednu ještě větší zpátky, Týnko 🌸',
    'Tvoje pusa je ten nejkrásnější dárek ❤️',
    'Miluju tě čím dál víc, sluníčko moje ✨',
  ],
} as const;

export const BUCKET_LIST_CONTENT = {
  eyebrow: 'Co nás čeká dál',
  title: 'Náš malý bucket list',
  subtitle: 'Pár snů, které si spolu chci splnit.',
  pendingLabel: 'Čeká na nás',
  doneLabel: 'Splněno',
  items: [
    {
      id: 'bucket-japan',
      title: 'Japonsko',
      note: 'Tokio, rozkvetlé sakury, dobrý ramen a naše společné dobrodružství.',
      icon: 'plane',
    },
    {
      id: 'bucket-home',
      title: 'Společné bydlení',
      note: 'Náš vlastní útulný domov, společná rána a večery jen pro nás dva.',
      icon: 'home',
    },
    {
      id: 'bucket-mystery',
      title: 'Mystery výlet',
      note: 'Tajné místo a překvapení, které odhalím až těsně před odjezdem.',
      icon: 'compass',
    },
  ] as BucketListItem[],
} as const;

export const PHOTOS: PhotoItem[] = [
  { id: 1, src: './images/photo-9.webp', alt: 'Naše vzpomínka 1', rotation: -2.6 },
  { id: 2, src: './images/photo-10.webp', alt: 'Naše vzpomínka 2', rotation: 2.1 },
  { id: 3, src: './images/photo-11.webp', alt: 'Naše vzpomínka 3', rotation: -1.7 },
  { id: 4, src: './images/photo-12.webp', alt: 'Naše vzpomínka 4', rotation: 2.7 },
  { id: 5, src: './images/photo-1.webp', alt: 'Naše vzpomínka 5', rotation: -2.3 },
  { id: 6, src: './images/photo-2.webp', alt: 'Naše vzpomínka 6', rotation: 1.5 },
  { id: 7, src: './images/photo-3.webp', alt: 'Naše vzpomínka 7', rotation: 2.4 },
  { id: 8, src: './images/photo-4.webp', alt: 'Naše vzpomínka 8', rotation: -2.8 },
  { id: 9, src: './images/photo-5.webp', alt: 'Naše vzpomínka 9', rotation: 1.9 },
  { id: 10, src: './images/photo-6.webp', alt: 'Naše vzpomínka 10', rotation: -1.5 },
  { id: 11, src: './images/photo-8.webp', alt: 'Naše vzpomínka 11', rotation: 2.5 },
  { id: 12, src: './images/photo-7.webp', alt: 'Naše vzpomínka 12', rotation: -2.1 },
];

export const COUPONS_SECTION_CONTENT = {
  eyebrow: 'Dárky jen pro tebe',
  title: 'Kupony pro moji Týnku',
  subtitle: 'Platí kdykoliv si vzpomeneš. Stačí na kupon kliknout, uplatnit ho a já se o zbytek postarám.',
  classicHeading: 'Klasické kupony',
  classicBadge: 'Pro krásné společné chvíle',
  spicyBadge: 'For Mommy',
  spicyHeading: 'Spicy edice pro Mommy',
  spicySubtitle: 'Až zavřeme dveře a zhasnou světla... jen pro nás dva.',
  redeemButton: 'Uplatnit kupon',
  redeemedLabel: 'Uplatněno',
  resetButton: 'Obnovit všechny kupony',
  resetConfirm: 'Opravdu chceš všechny kupony znovu obnovit?',
} as const;

export const CLASSIC_COUPONS: ClassicCoupon[] = [
  {
    id: 'classic-movie',
    title: 'Výběr filmu / seriálu',
    subtitle: 'bez jediného protestu',
    description:
      'Celý večer koukáme přesně na to, na co máš náladu ty — plus neomezený servis s pitím a něčím dobrým k tomu.',
    icon: 'film',
    code: 'KUPON • 01',
  },
  {
    id: 'classic-dinner',
    title: 'Pozvánka na jídlo',
    subtitle: 'podle tvého výběru, na můj účet',
    description:
      'Ať už dostaneš chuť na romantickou večeři, brunch nebo oblíbený dezert, místo vybíráš jen a jen ty.',
    icon: 'utensils',
    code: 'KUPON • 02',
  },
  {
    id: 'classic-evening',
    title: 'Večer podle tvých pravidel',
    subtitle: 'ty velíš, já poslouchám',
    description:
      'Program, hudba, nálada i každý detail celého večera je plně ve tvých rukou. Jsem celý tvůj.',
    icon: 'crown',
    code: 'KUPON • 03',
  },
];

export const SPICY_COUPONS: SpicyCoupon[] = [
  {
    id: 'spicy-massage',
    title: 'Masáž celého těla s otevřeným koncem',
    subtitle: 'Jen pro Mommy',
    description:
      'Voňavý olej, teplé ruce, žádný spěch a plná pozornost každému centimetru. Končíme přesně tehdy, kdy řekne Mommy.',
    icon: 'flame',
    code: 'VIP • 01',
  },
  {
    id: 'spicy-obedience',
    title: 'Dneska velí Mommy – absolutní poslušnost',
    subtitle: 'Bez jediného „ne“',
    description:
      'Žádné výmluvy a žádné odmlouvání. Každé tvoje přání i rozkaz jsou dneska pro mě ten nejsladší zákon.',
    icon: 'sparkles',
    code: 'VIP • 02',
  },
  {
    id: 'spicy-private-night',
    title: 'Soukromý večer bez mobilů a bez pravidel',
    subtitle: 'Za zavřenými dveřmi',
    description:
      'Telefony v letovém režimu, tlumené světlo, žádný časový limit a celá noc vyhrazená jen pro nás dva a tvoji fantazii.',
    icon: 'moon',
    code: 'VIP • 03',
  },
  {
    id: 'spicy-secret-wish',
    title: 'Splněné tajné přání na počkání',
    subtitle: 'Kdykoliv pošeptáš',
    description:
      'Máš v hlavě něco, o čem jsi zatím jen přemýšlela? Stačí mi to pošeptat do ucha, Mommy, a splním ti to do posledního detailu.',
    icon: 'heart',
    code: 'VIP • 04',
  },
];

export const LETTER_CONTENT = {
  eyebrow: 'Od srdce',
  title: 'Dopis pro tebe',
  envelopeTo: 'Pro moji Týnku',
  envelopeHint: 'Klikni na pečeť a otevři dopis',
  closeButton: 'Zavřít zpět do obálky',
  dateLabel: '10. prosince 2026',
  salutation: 'Ahoj Týnko,',

  // SEM NAPIŠ SVŮJ DOPIS PRO TÝNKU
  // Každý řetězec v poli `paragraphs` je jeden odstavec dopisu.
  paragraphs: [
    '10. 12. budeme spolu jeden celý rok. Byl to ten nejkrásnější rok mého života, moc jsem si ho s tebou užil — i přes to všechno špatné to bylo moc krásné. Pamatuju si náš každý první moment.',
    'Uteklo to moc rychle a doufám, že se naše kroky budou posouvat dál a dál a časem spolu budeme ještě déle než teď.',
    'Znamenáš pro mě fakt moc, vážím si tě a jsi fakt sluníčko v mém životě. Těším se na všechno další, co spolu máme před sebou, a děkuju, že jsi právě se mnou.',
  ],

  closing: 'Miluju tě nejvíc na světě,',
  signature: 'Tvůj Adámek ❤️',
} as const;

export const FOOTER_CONTENT = {
  text: 'Vytvořeno s láskou pro Týnku • Adámek',
  subtext: '10. 12. 2025 — navždy',
} as const;
