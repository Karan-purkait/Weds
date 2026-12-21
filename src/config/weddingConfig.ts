export interface PersonProfile {
  name: string;
  bengaliName: string;
  initials: string;
  father: string;
  mother: string;
  fatherBengali: string;
  motherBengali: string;
  familyName: string;
  familyNameBengali: string;
  familyAddress?: string;
  familyAddressBengali?: string;
  grandparents?: string;
  grandparentsBengali?: string;
  bio: string;
  image: string;
  alt: string;
}

export interface LoveStoryItem {
  id: string;
  step: string;
  bengaliTitle: string;
  englishTitle: string;
  date: string;
  description: string;
  location: string;
  image: string;
  alt: string;
}

export interface WeddingEventItem {
  id: string;
  label: string;
  bengaliTitle: string;
  englishTitle: string;
  date: string; // YYYY-MM-DD
  displayDate: string;
  startTime: string; // HH:mm (24h IST)
  endTime: string; // HH:mm (24h IST)
  displayTime: string;
  venue: string;
  address: string;
  description: string;
  attire: string;
  image: string;
  alt: string;
  mapsUrl: string;
}

export type GalleryCategory =
  | 'Couple'
  | 'Engagement'
  | 'Pre-wedding'
  | 'Family'
  | 'Wedding preparations';

export interface GalleryItem {
  id: string;
  title: string;
  bengaliCaption: string;
  category: GalleryCategory;
  image: string;
  alt: string;
  aspect: 'portrait' | 'landscape' | 'wide';
}

export const weddingConfig = {
  site: {
    hostSide: 'groom' as const,
    hostBadgeBengali: 'ছেলের পক্ষ · বরের পরিবারের পক্ষ হতে',
    hostBadgeEnglish: "From the Groom's Family",
    taglineBengali: 'শুভ বিবাহ',
    taglineSubBengali: 'সস্নেহে ও সশ্রদ্ধায়',
    taglineEnglish: "Cordially Invited by the Groom's Family",
    heroHeadingBengali: 'শুভ বিবাহের সাদর আমন্ত্রণ',
    heroSubtitleBengali: 'আমাদের প্রিয় পুত্রের শুভ পরিণয়',
    heroSubtitleEnglish:
      'With immense joy and blessings, our family cordially invites you to celebrate the wedding of our beloved son.',
    heroInviteLine:
      'Together with our families, we invite you to witness the beginning of a beautiful journey.',
    envelopeInitialsBengali: 'আ · প',
    seoTitle: 'Abesh & Prativa | শুভ বিবাহের সাদর আমন্ত্রণ',
  },

  groom: {
    name: 'Abesh Purkait',
    bengaliName: 'আবেশ পুরকাইত',
    initials: 'আ',
    father: 'Sri Muchiram Purkait',
    mother: 'Smt. Mallika Purkait',
    fatherBengali: 'শ্রীযুক্ত মুচিরাম পুরকাইত',
    motherBengali: 'শ্রীমতী মল্লিকা পুরকাইত',
    familyName: 'Purkait Family',
    familyNameBengali: 'পুরকাইত পরিবার',
    familyAddress: 'Mohan Kuthir (Purkait House), Paschim Gopinathpur, Haripal, Hooghly, 712403, West Bengal, India',
    familyAddressBengali: 'মোহন কুঠির (পুরকাইত বাড়ি), পশ্চিম গোপীনাথপুর, হরিপাল, হুগলী, ৭১২৪০৩',
    grandparents: 'Late Sri Manmohan Purkait & Late Smt. Anilabala Purkait',
    grandparentsBengali: 'স্বর্গীয় মনমোহন পুরকাইত ও স্বর্গীয়া অনিলাবালা পুরকাইত',
    bio: 'A classical literature enthusiast and software director who believes every great story begins with kindness, warmth, and shared laughter.',
    image: './images/abesh-bor.jpg',
    alt: 'Abesh Purkait in an ivory embroidered silk panjabi, maroon uttariya, pearl mala, and traditional shola topor',
  } satisfies PersonProfile,

  bride: {
    name: 'Prativa Ghosh',
    bengaliName: 'প্রতিভা ঘোষ',
    initials: 'প',
    father: 'Sri Ujjwal Ghosh',
    mother: 'Smt. Chanda Ghosh',
    fatherBengali: 'শ্রীযুক্ত উজ্জ্বল ঘোষ',
    motherBengali: 'শ্রীমতী ছন্দা ঘোষ',
    familyName: 'Ghosh Family',
    familyNameBengali: 'ঘোষ পরিবার',
    familyAddress: 'Mojpur, Dattapur, Tarakeswar, Hooghly, West Bengal',
    familyAddressBengali: 'মোজপুর, দত্তপুর, তারকেশ্বর, হুগলী',
    bio: 'A warm, graceful soul rooted in family values, Tagore melodies, and timeless Bengali traditions.',
    image: './images/prativa-kone.jpg',
    alt: 'Prativa Ghosh in a crimson gold-woven Banarasi saree, layered gold jewelry, shankha-pola, and traditional Bengali shola mukut',
  } satisfies PersonProfile,

  hero: {
    image: './images/hero-couple.jpg',
    alt: 'Royal Bengali bride and groom beneath a marigold-draped Kolkata rajbari mandap at twilight',
  },

  wedding: {
    date: '2027-01-31',
    time: '18:30',
    timezone: 'Asia/Kolkata',
    displayDate: 'Sunday, 31 January 2027',
    displayDateBengali: '১৬ ই মাঘ, ১৪৩৩ · ৩১ শে জানুয়ারী, ২০২৭',
    displayTime: 'রবিবার সন্ধ্যায় · 6:30 PM onwards',
    receptionDate: 'Friday, 29 January 2027',
    receptionDateBengali: '১৪ ই মাঘ, ১৪৩৩ · ২৯ শে জানুয়ারী, ২০২৭ (বিবাহ বাসর: তারকেশ্বর)',
    venue: 'Mohan Kuthir (মোহন কুঠির)',
    address: 'Paschim Gopinathpur, Haripal, Hooghly, 712403, West Bengal, India',
    weddingVenue: 'Mojpur, Dattapur, Tarakeswar, Hooghly',
    weddingVenueBengali: 'মোজপুর, দত্তপুর, তারকেশ্বর, হুগলী',
    directionsNoteBengali:
      'লোকনাথ স্টেশন থেকে অটোতে ২০ মিনিট অথবা ২৬ নং রাস্তায় হাজড়ামোড় বাসস্টপেজ থেকে ৫ মিঃ হাঁটা পথ।',
    directionsNoteEnglish:
      '20 minutes by auto from Loknath Station, or a 5-minute walk from Hazra More Bus Stop on Route 26.',
    lat: 22.8019,
    lng: 88.0531,
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Paschim+Gopinathpur,+Haripal,+Hooghly,+712403,+West+Bengal,+India',
    mapsEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=88.0431%2C22.7949%2C88.0631%2C22.8089&layer=mapnik&marker=22.8019%2C88.0531',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=Paschim%20Gopinathpur%2C%20Haripal%2C%20Hooghly%2C%20712403%2C%20West%20Bengal%2C%20India&hl=en&z=15&output=embed',
  },

  contact: {
    // Replace with the groom's family WhatsApp number (country code + number, no "+" or spaces)
    whatsappNumber: '919830012345',
    familyContactLabel: 'Sri Haradhan Purkait · Purkait Family (ছেলের পক্ষ)',
    invitedByName: 'Sri Haradhan Purkait',
    invitedByBengali: 'শ্রীযুক্ত হারাধন পুরকাইত',
    displayPhone: '+91 98300 12345',
  },

  audio: {
    shehnai: './audio/tumi-amar-chirosathi.mp3',
    enabled: true,
    defaultVolume: 0.85,
    title: 'তুমি আমার চিরসাথী',
    subtitle: 'Tumi Amar Chirosathi · Subho Drishti',
  },

  invitationText: {
    frontTitle: 'শুভ বিবাহ',
    frontSubtitle: 'সস্নেহে ও সশ্রদ্ধায় · ছেলের পক্ষ',
    openingLine1: 'সবিনয় নিবেদন',
    openingLine2: 'সৃষ্টিকর্তার আশীর্বাদে ও প্রজাপতি ঋষির সুরমূর্ছনায়',
    openingLead: 'আমার ভ্রাতা শ্রীযুক্ত মুচিরাম পুরকাইত এর পুত্র কল্যাণীয়',
    openingMid: '-এর সহিত কল্যাণীয়া',
    openingEnd:
      '-র শুভ পরিণয় সু-সম্পন্ন হইবে। আগামী ১৬ ই মাঘ, ১৪৩৩ (৩১ শে জানুয়ারী, ২০২৭) রবিবার সন্ধ্যায় প্রীতিভোজে সপরিবারে উপস্থিত থেকে আশীর্বাদ করিবেন।',
    backHeading: '॥ শ্রীশ্রীপ্রজাপতয়ে নমঃ ॥',
    backBody1:
      'সবিনয় নিবেদন, মহাশয় / মহাশয়া, সৃষ্টিকর্তার আশীর্বাদে প্রজাপতি ঋষির সুরমূর্ছনায় আগামী ১৪ ই মাঘ, ১৪৩৩ (২৯ শে জানুয়ারী, ২০২৭) শুক্রবার আমার ভ্রাতা শ্রীযুক্ত মুচিরাম পুরকাইত এর পুত্র কল্যাণীয় আবেশ-এর সহিত মোজপুর, দত্তপুর, তারকেশ্বর, হুগলী নিবাসী শ্রীযুক্ত উজ্জ্বল ঘোষ মহাশয়ের কন্যা কল্যাণীয়া প্রতিভা-র শুভ পরিণয় সু-সম্পন্ন হইবে।',
    backBody2:
      'এতদুপলক্ষে আগামী ১৬ ই মাঘ, ১৪৩৩ (৩১ শে জানুয়ারী, ২০২৭) রবিবার সন্ধ্যায় মিলন মধুর শুভক্ষণে আপনি / আপনারা সবান্ধবে উপস্থিত থেকে সনাতন জীবন পথের এই দুই পথিককে আশীর্বাদ করে এবং প্রীতিভোজে যোগদান করে বাধিত করিবেন। পত্রদ্বারা নিমন্ত্রণের ত্রুটি মার্জনীয়।',
    englishBlessing:
      'With the blessings of the Almighty, Sri Haradhan Purkait & the Purkait Family cordially invite you and your family to bless Abesh & Prativa and join us for the Reception (প্রীতিভোজ) on Sunday, 31 January 2027 at Mohan Kuthir.',
    regardsLine: 'বিনীত — শ্রীযুক্ত হারাধন পুরকাইত (পশ্চিম গোপীনাথপুর, হরিপাল, হুগলী)',
  },

  loveStory: [
    {
      id: 'first-meeting',
      step: '01',
      bengaliTitle: 'প্রথম দেখা',
      englishTitle: 'First Meeting',
      date: '2018',
      location: 'School-Days Tuition',
      description:
        'Golden dappled sunlight outside tuition class during school days, notebooks held close, backpacks slung over shoulders, and two shy walks side by side that quietly began a lifelong story.',
      image: './images/abesh-prativa-college-first-meet.jpg',
      alt: 'Abesh Purkait and Prativa Ghosh walking together outside tuition class during school days',
    },
    {
      id: 'friendship',
      step: '02',
      bengaliTitle: 'বন্ধুত্ব',
      englishTitle: 'Friendship',
      date: '2019',
      location: 'College Street & North Kolkata',
      description:
        'Strolls beneath colonial porticoes, hunting for rare Bangla poetry editions, and discovering that home could sound like someone else’s laughter.',
      image: './images/abesh-prativa-bondhutto.jpg',
      alt: 'Abesh Purkait and Prativa Ghosh smiling warmly together',
    },
    {
      id: 'falling-in-love',
      step: '03',
      bengaliTitle: 'ভালোবাসা',
      englishTitle: 'Falling in Love',
      date: '2020',
      location: 'Hooghly River Ghat Pavilion',
      description:
        'As dusk painted the river gold and temple bells echoed across the water, a quiet promise was made under warm fairy lights and scattered rose petals.',
      image: './images/abesh-prativa-valobasa.jpg',
      alt: 'Abesh Purkait and Prativa Ghosh together in crimson and gold traditional attire beneath floral drapes and fairy lights',
    },
    {
      id: 'engagement',
      step: '04',
      bengaliTitle: 'আংটি বদল',
      englishTitle: 'Engagement',
      date: '2026',
      location: 'Ghosh Family Residence',
      description:
        'Blessed with dhak, shankhadhwani, uludhwani, and elders’ heartfelt Ashirbad, two families became one amid crimson silk, alta, and heirloom gold.',
      image: './images/story-engagement-anamika.jpg',
      alt: 'Bride and groom holding hands during Ashirbad with the gold engagement ring on her ring finger (অনামিকা), red alta, and shankha-pola bangles',
    },
    {
      id: 'wedding',
      step: '05',
      bengaliTitle: 'আসন্ন শুভ বিবাহ',
      englishTitle: 'The Wedding Day (Upcoming)',
      date: '29 January 2027 (১৪ ই মাঘ, ১৪৩৩)',
      location: 'Mojpur, Dattapur, Tarakeswar, Hooghly',
      description:
        'On Friday, 29 January 2027 (১৪ ই মাঘ, ১৪৩৩), our beloved Abesh unites with Prativa in sacred wedlock — followed by Phoolsajya & Preetibhoj at Mohan Kuthir on Sunday, 31 January 2027.',
      image: './images/event-wedding.jpg',
      alt: 'Grand royal Bengali wedding mandap awaiting the evening ceremony with diyas and marigolds',
    },
  ] satisfies LoveStoryItem[],

  events: [
    {
      id: 'aiburobhat',
      label: 'EVENT 01',
      bengaliTitle: 'আইবুড়োভাত',
      englishTitle: 'Aiburobhat',
      date: '2027-01-28',
      displayDate: 'Thursday, 28 January 2027 (১৩ ই মাঘ, ১৪৩৩)',
      startTime: '12:30',
      endTime: '15:30',
      displayTime: '12:30 PM – 3:30 PM',
      venue: 'Mohan Kuthir (মোহন কুঠির)',
      address: 'Paschim Gopinathpur, Haripal, Hooghly, 712403, West Bengal, India',
      description:
        'Join us for the joyous traditional pre-wedding feast served on heirloom kansa platters and banana leaves, celebrating family love and culinary heritage.',
      attire: 'Traditional Silk Saree / Kurta',
      image: './images/event-aiburobhat.jpg',
      alt: 'Traditional Bengali Aiburobhat feast served on antique kansa thali and banana leaf',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Paschim+Gopinathpur,+Haripal,+Hooghly,+712403,+West+Bengal,+India',
    },
    {
      id: 'gaye-holud',
      label: 'EVENT 02',
      bengaliTitle: 'গাত্রহরিদ্রা · গায়ে হলুদ',
      englishTitle: 'Gaye Holud',
      date: '2027-01-29',
      displayDate: 'Friday, 29 January 2027 (১৪ ই মাঘ, ১৪৩৩)',
      startTime: '08:30',
      endTime: '12:00',
      displayTime: 'Morning · 8:30 AM – 12:00 PM',
      venue: 'Mohan Kuthir (মোহন কুঠির)',
      address: 'Paschim Gopinathpur, Haripal, Hooghly, 712403, West Bengal, India',
      description:
        'Come be part of a sunlit morning drenched in sacred turmeric, marigold garlands, conch shells, and ceremonial tatta offerings ushering in prosperity and radiance.',
      attire: 'Marigold Yellow, Ivory & Crimson',
      image: './images/event-holud.jpg',
      alt: 'Bengali Gaye Holud tatta platter with turmeric paste, betel leaves, marigolds, and shankha',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Paschim+Gopinathpur,+Haripal,+Hooghly,+712403,+West+Bengal,+India',
    },
    {
      id: 'shubho-bibaho',
      label: 'EVENT 03',
      bengaliTitle: 'শুভ বিবাহ',
      englishTitle: 'Wedding Ceremony',
      date: '2027-01-29',
      displayDate: 'Friday, 29 January 2027 (১৪ ই মাঘ, ১৪৩৩)',
      startTime: '18:30',
      endTime: '23:30',
      displayTime: 'Evening onwards',
      venue: 'বিবাহ বাসর · Mojpur, Dattapur',
      address: 'Mojpur, Dattapur, Tarakeswar, Hooghly, West Bengal',
      description:
        'You are warmly invited to witness Abesh’s sacred Hindu wedding rituals — Bor Boron, Saat Paak, Shubho Drishti, Mala Bodol, and Sindoor Daan — at the bride’s residence in Tarakeswar.',
      attire: 'Royal Banarasi / Dhoti-Panjabi',
      image: './images/event-wedding.jpg',
      alt: 'Illuminated royal Bengali wedding mandap at night with sacred fire and alpana',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Mojpur+Dattapur+Tarakeswar+Hooghly+West+Bengal',
    },
    {
      id: 'bou-bhat',
      label: 'EVENT 04',
      bengaliTitle: 'বৌভাত · আপ্যায়ন',
      englishTitle: 'Bou Bhat',
      date: '2027-01-31',
      displayDate: 'Sunday, 31 January 2027 (১৬ ই মাঘ, ১৪৩৩)',
      startTime: '12:30',
      endTime: '16:00',
      displayTime: '12:30 PM – 4:00 PM',
      venue: 'Mohan Kuthir (মোহন কুঠির)',
      address: 'Paschim Gopinathpur, Haripal, Hooghly, 712403, West Bengal, India',
      description:
        'Join our family for the traditional daytime welcome feast at Mohan Kuthir as our daughter-in-law serves blessings, joy, and warm hospitality to all relatives and elders.',
      attire: 'Traditional Bengali Silk / Kurta',
      image: './images/prep-feast.jpg',
      alt: 'Traditional Bengali daytime feast served on kansa platters with brass lamp and alpana',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Paschim+Gopinathpur,+Haripal,+Hooghly,+712403,+West+Bengal,+India',
    },
    {
      id: 'reception',
      label: 'EVENT 05',
      bengaliTitle: 'ফুলশয্যা ও প্রীতিভোজ',
      englishTitle: 'Phoolsajya & Grand Reception',
      date: '2027-01-31',
      displayDate: 'Sunday, 31 January 2027 (১৬ ই মাঘ, ১৪৩৩)',
      startTime: '18:30',
      endTime: '23:00',
      displayTime: 'Evening (রবিবার সন্ধ্যায়) · 6:30 PM onwards',
      venue: 'আপ্যায়ন স্থান: মোহন কুঠির (Mohan Kuthir)',
      address: 'Paschim Gopinathpur, Haripal, Hooghly, 712403, West Bengal, India',
      description:
        'We cordially invite you and your family to bless Abesh & Prativa and join our evening Preetibhoj & Phoolsajya celebration at Mohan Kuthir, Paschim Gopinathpur, Haripal.',
      attire: 'Evening Regal / Ethnic Formal',
      image: './images/event-reception.jpg',
      alt: 'Candlelit heritage reception courtyard under crystal chandeliers at twilight',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Paschim+Gopinathpur,+Haripal,+Hooghly,+712403,+West+Bengal,+India',
    },
  ] satisfies WeddingEventItem[],

  gallery: [
    {
      id: 'gal-2',
      title: 'Bridal Banarasi Grace',
      bengaliCaption: 'কনের সাজের আভাস',
      category: 'Couple',
      image: './images/prativa-kone.jpg',
      alt: 'Prativa Ghosh in a crimson gold-woven Banarasi saree, layered gold jewelry, shankha-pola, and traditional Bengali shola mukut',
      aspect: 'portrait',
    },
    {
      id: 'gal-3',
      title: 'Our Beloved Son',
      bengaliCaption: 'বরের রাজকীয় সাজ',
      category: 'Couple',
      image: './images/abesh-bor.jpg',
      alt: 'Abesh Purkait in an ivory embroidered silk panjabi, maroon uttariya, pearl mala, and traditional shola topor',
      aspect: 'portrait',
    },
    {
      id: 'gal-4',
      title: 'Ashirbad Blessings',
      bengaliCaption: 'আশীর্বাদের শুভক্ষণে',
      category: 'Engagement',
      image: './images/story-engagement-anamika.jpg',
      alt: 'Close-up of Ashirbad hands with the gold engagement ring on her ring finger (অনামিকা), red alta, and shankha-pola',
      aspect: 'landscape',
    },
    {
      id: 'gal-5',
      title: 'Abesh & Prativa — Love',
      bengaliCaption: 'ভালোবাসার রঙিন ক্ষণ',
      category: 'Pre-wedding',
      image: './images/abesh-prativa-valobasa.jpg',
      alt: 'Abesh Purkait and Prativa Ghosh together in crimson and gold traditional attire beneath floral drapes and fairy lights',
      aspect: 'portrait',
    },
    {
      id: 'gal-6',
      title: 'Abesh & Prativa — Friendship',
      bengaliCaption: 'বন্ধুত্বের মিষ্টি মুহূর্ত',
      category: 'Pre-wedding',
      image: './images/abesh-prativa-bondhutto.jpg',
      alt: 'Abesh Purkait and Prativa Ghosh smiling warmly together',
      aspect: 'landscape',
    },
    {
      id: 'gal-7',
      title: 'Abesh & Prativa — School-Days Tuition',
      bengaliCaption: 'স্কুল জীবনের টিউশনে প্রথম দেখা',
      category: 'Pre-wedding',
      image: './images/abesh-prativa-college-first-meet.jpg',
      alt: 'Abesh Purkait and Prativa Ghosh walking together outside tuition class during school days',
      aspect: 'landscape',
    },
    {
      id: 'gal-8',
      title: 'The Mandap Awaits You',
      bengaliCaption: 'সাজানো শুভ মণ্ডপ',
      category: 'Wedding preparations',
      image: './images/event-wedding.jpg',
      alt: 'Royal Bengali mandap being readied for the evening Shubho Bibaho ceremony',
      aspect: 'wide',
    },
    {
      id: 'gal-9',
      title: 'Gaye Holud Tatta Prep',
      bengaliCaption: 'হলুদ বরণ ও তত্ত্বের সাজ',
      category: 'Wedding preparations',
      image: './images/event-holud.jpg',
      alt: 'Brass tatta platter with turmeric paste, betel leaves, conch shell, and marigolds',
      aspect: 'landscape',
    },
    {
      id: 'gal-10',
      title: 'Aiburobhat Feast Preview',
      bengaliCaption: 'আইবুড়োভাতের আয়োজন',
      category: 'Family',
      image: './images/event-aiburobhat.jpg',
      alt: 'Traditional Bengali Aiburobhat kansa thali served on a banana leaf',
      aspect: 'landscape',
    },
    {
      id: 'gal-11',
      title: 'Bou Bhat Evening Setting',
      bengaliCaption: 'বৌভাতের সন্ধ্যার আমন্ত্রণ',
      category: 'Family',
      image: './images/event-reception.jpg',
      alt: 'Candlelit courtyard banquet setting under crystal chandeliers for Bou Bhat',
      aspect: 'landscape',
    },
    {
      id: 'gal-12',
      title: 'Traditional Kansa Hospitality',
      bengaliCaption: 'ঐতিহ্যবাহী কাঁসার আপ্যায়ন',
      category: 'Wedding preparations',
      image: './images/prep-feast.jpg',
      alt: 'Artfully prepared Bengali wedding feast with brass lamp and alpana',
      aspect: 'landscape',
    },
  ] satisfies GalleryItem[],
};

export type WeddingConfig = typeof weddingConfig;
