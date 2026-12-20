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
    envelopeInitialsBengali: 'আ · অ',
    seoTitle: 'Abesh & Ananya | শুভ বিবাহের সাদর আমন্ত্রণ',
  },

  groom: {
    name: 'Abesh Purkait',
    bengaliName: 'আবেশ পুরকাইত',
    initials: 'আ',
    father: 'Sri Muchiram Purkait',
    mother: 'Smt. Mallika Purkait',
    fatherBengali: 'শ্রী মুচিরাম পুরকাইত',
    motherBengali: 'শ্রীমতী মল্লিকা পুরকাইত',
    familyName: 'Purkait Family',
    familyNameBengali: 'পুরকাইত পরিবার',
    familyAddress: 'Purkait House/Bari, Paschim Gopinathpur, Haripal, Hooghly, 712403, West Bengal, India',
    familyAddressBengali: 'পুরকাইত বাড়ি, পশ্চিম গোপীনাথপুর, হরিপাল, হুগলি, ৭১২৪০৩, পশ্চিমবঙ্গ',
    bio: 'A classical literature enthusiast and software director who believes every great story begins with kindness, warmth, and shared laughter.',
    image: './images/groom.jpg',
    alt: 'Abesh Purkait in an ivory embroidered silk panjabi, maroon uttariya, and traditional shola topor',
  } satisfies PersonProfile,

  bride: {
    name: 'Ananya Chatterjee',
    bengaliName: 'অনন্যা চট্টোপাধ্যায়',
    initials: 'অ',
    father: 'Sri Subir Chatterjee',
    mother: 'Smt. Debjani Chatterjee',
    fatherBengali: 'শ্রী সুবীর চট্টোপাধ্যায়',
    motherBengali: 'শ্রীমতী দেবযানী চট্টোপাধ্যায়',
    familyName: 'Chatterjee Family',
    familyNameBengali: 'চট্টোপাধ্যায় পরিবার',
    familyAddress: '14B Hindustan Park, Ballygunge, Kolkata 700029',
    familyAddressBengali: '১৪বি হিন্দুস্থান পার্ক, বালিগঞ্জ, কলকাতা ৭০০০২৯',
    grandparents: 'Late Sri Haripada & Smt. Renuka Chatterjee',
    bio: 'An architect with a heart rooted in Tagore melodies, heritage courtyards, and quiet monsoon afternoons over Darjeeling tea.',
    image: './images/bride.jpg',
    alt: 'Ananya Chatterjee in a crimson gold-woven Banarasi saree and traditional Bengali shola mukut',
  } satisfies PersonProfile,

  hero: {
    image: './images/hero-couple.jpg',
    alt: 'Royal Bengali bride and groom beneath a marigold-draped Kolkata rajbari mandap at twilight',
  },

  wedding: {
    date: '2027-02-14',
    time: '18:30',
    timezone: 'Asia/Kolkata',
    displayDate: 'Sunday, 14 February 2027',
    displayDateBengali: '৩০ মাঘ ১৪৩৩ · ১৪ ফেব্রুয়ারি ২০২৭',
    displayTime: '6:30 PM onwards (লগ্ন: রাত ৮:১২)',
    venue: 'Purkait House (পুরকাইত বাড়ি)',
    address: 'Paschim Gopinathpur, Haripal, Hooghly, 712403, West Bengal, India',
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
    familyContactLabel: "Purkait Family (Groom's Family · ছেলের পক্ষ)",
    displayPhone: '+91 98300 12345',
  },

  audio: {
    shehnai: './audio/bibaho-abhijan.mp3',
    enabled: true,
    defaultVolume: 0.85,
    title: 'বিবাহ অভিযান — Title Track',
    subtitle: 'Bibaho Abhijan · Wedding Soundtrack',
  },

  invitationText: {
    frontTitle: 'শুভ বিবাহ',
    frontSubtitle: 'সস্নেহে ও সশ্রদ্ধায় · ছেলের পক্ষ',
    openingLine1: 'সস্নেহে ও সশ্রদ্ধায়',
    openingLine2: 'আমাদের পরিবারের আনন্দের শুভক্ষণে',
    openingLead: 'আমাদের প্রিয় পুত্র',
    openingMid: 'এর শুভ পরিণয় উপলক্ষে',
    openingEnd:
      '-এর সহিত শুভ বিবাহ অনুষ্ঠানে আপনাদের সপরিবারে উপস্থিত থেকে নবদম্পতিকে আশীর্বাদ ও শুভেচ্ছা জানানোর জন্য সাদর আমন্ত্রণ জানাচ্ছি।',
    backHeading: 'শুভ বিবাহের সাদর আমন্ত্রণ',
    backBody1:
      'পরম করুণাময়ের অশেষ কৃপায় এবং আপনাদের আশীর্বাদে আমাদের পরিবারের পরম আনন্দের মুহূর্তে আমাদের প্রিয় পুত্র আবেশ পুরকাইত-এর সহিত অনন্যা চট্টোপাধ্যায়-এর শুভ বিবাহ অনুষ্ঠিত হতে চলেছে।',
    backBody2:
      'এই শুভ পরিণয় অনুষ্ঠানে আপনাদের সপরিবারে উপস্থিত থেকে নবদম্পতিকে আশীর্বাদ ও শুভেচ্ছা জানানোর জন্য সাদর আমন্ত্রণ জানাচ্ছি।',
    englishBlessing:
      'With immense joy and the blessings of the Almighty, our family warmly invites you and your loved ones to celebrate the upcoming wedding of our beloved son and bless the bride and groom.',
    regardsLine: 'বিনীত — পুরকাইত পরিবার (ছেলের পক্ষ)',
  },

  loveStory: [
    {
      id: 'first-meeting',
      step: '01',
      bengaliTitle: 'প্রথম দেখা',
      englishTitle: 'First Meeting',
      date: 'November 2022',
      location: 'South Kolkata Heritage Café',
      description:
        'A rainy autumn afternoon, two earthen cups of masala chai, and an unplanned conversation about Satyajit Ray films that lasted until the courtyard lanterns lit up.',
      image: './images/story-first-meeting.jpg',
      alt: 'Bengali couple sharing clay bhar tea and laughter inside a sunlit heritage Kolkata cafe',
    },
    {
      id: 'friendship',
      step: '02',
      bengaliTitle: 'বন্ধুত্ব',
      englishTitle: 'Friendship',
      date: 'March 2023',
      location: 'College Street & North Kolkata',
      description:
        'Strolls beneath colonial porticoes, hunting for rare Bangla poetry editions, and discovering that home could sound like someone else’s laughter.',
      image: './images/story-friendship.jpg',
      alt: 'Couple walking side by side at golden hour along Kolkata colonial arched porticoes',
    },
    {
      id: 'falling-in-love',
      step: '03',
      bengaliTitle: 'ভালোবাসা',
      englishTitle: 'Falling in Love',
      date: 'December 2024',
      location: 'Hooghly River Ghat Pavilion',
      description:
        'As dusk painted the river gold and temple bells echoed across the water, a quiet promise was made under warm fairy lights and scattered rose petals.',
      image: './images/story-love.jpg',
      alt: 'Romantic dusk proposal at a heritage riverside pavilion overlooking the Hooghly river',
    },
    {
      id: 'engagement',
      step: '04',
      bengaliTitle: 'আংটি বদল',
      englishTitle: 'Engagement',
      date: 'August 2026',
      location: 'Chatterjee Family Residence',
      description:
        'Blessed with dhak, shankhadhwani, uludhwani, and elders’ heartfelt Ashirbad, two families became one amid crimson silk, alta, and heirloom gold.',
      image: './images/story-engagement.jpg',
      alt: 'Bride and groom holding hands during Ashirbad adorned with red alta and shankha-pola bangles',
    },
    {
      id: 'wedding',
      step: '05',
      bengaliTitle: 'আসন্ন শুভ বিবাহ',
      englishTitle: 'The Wedding Day (Upcoming)',
      date: '14 February 2027',
      location: 'Purkait House, Haripal, Hooghly',
      description:
        'On 14 February 2027, beneath the sacred mandap glowing with diyas and marigolds, our beloved son begins his new chapter — and our family warmly invites you to bless the couple.',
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
      date: '2027-02-12',
      displayDate: 'Friday, 12 February 2027',
      startTime: '12:30',
      endTime: '15:30',
      displayTime: '12:30 PM – 3:30 PM',
      venue: 'Chatterjee Residence Courtyard',
      address: '14B Hindustan Park, Ballygunge, Kolkata 700029',
      description:
        'Join us for the joyous traditional pre-wedding feast to be served on heirloom kansa platters and banana leaves, celebrating family love and culinary heritage.',
      attire: 'Traditional Silk Saree / Kurta',
      image: './images/event-aiburobhat.jpg',
      alt: 'Traditional Bengali Aiburobhat feast served on antique kansa thali and banana leaf',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Hindustan+Park+Kolkata+700029',
    },
    {
      id: 'gaye-holud',
      label: 'EVENT 02',
      bengaliTitle: 'গায়ে হলুদ',
      englishTitle: 'Gaye Holud',
      date: '2027-02-14',
      displayDate: 'Sunday, 14 February 2027',
      startTime: '08:30',
      endTime: '12:00',
      displayTime: '8:30 AM – 12:00 PM',
      venue: 'Purkait House Courtyard',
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
      date: '2027-02-14',
      displayDate: 'Sunday, 14 February 2027',
      startTime: '18:30',
      endTime: '23:30',
      displayTime: '6:30 PM onwards · শুভ দৃষ্টি 8:12 PM',
      venue: 'Purkait House (পুরকাইত বাড়ি)',
      address: 'Paschim Gopinathpur, Haripal, Hooghly, 712403, West Bengal, India',
      description:
        'You are warmly invited to witness our son’s sacred Hindu wedding rituals — Bor Boron, Saat Paak, Shubho Drishti, Mala Bodol, and Sindoor Daan — under a marigold-canopied mandap.',
      attire: 'Royal Banarasi / Dhoti-Panjabi',
      image: './images/event-wedding.jpg',
      alt: 'Illuminated royal Bengali wedding mandap at night with sacred fire and alpana',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Paschim+Gopinathpur,+Haripal,+Hooghly,+712403,+West+Bengal,+India',
    },
    {
      id: 'bou-bhat',
      label: 'EVENT 04',
      bengaliTitle: 'বৌভাত',
      englishTitle: 'Bou Bhat',
      date: '2027-02-16',
      displayDate: 'Tuesday, 16 February 2027',
      startTime: '12:30',
      endTime: '16:00',
      displayTime: '12:30 PM – 4:00 PM',
      venue: 'Purkait House (পুরকাইত বাড়ি)',
      address: 'Paschim Gopinathpur, Haripal, Hooghly, 712403, West Bengal, India',
      description:
        'Join our family for the traditional daytime welcome feast as our daughter-in-law serves blessings, joy, and warm hospitality to all relatives and elders.',
      attire: 'Traditional Bengali Silk / Kurta',
      image: './images/prep-feast.jpg',
      alt: 'Traditional Bengali daytime feast served on kansa platters with brass lamp and alpana',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Paschim+Gopinathpur,+Haripal,+Hooghly,+712403,+West+Bengal,+India',
    },
    {
      id: 'reception',
      label: 'EVENT 05',
      bengaliTitle: 'রিসেপশন · প্রীতিভোজ',
      englishTitle: 'Grand Reception',
      date: '2027-02-16',
      displayDate: 'Tuesday, 16 February 2027',
      startTime: '19:00',
      endTime: '23:00',
      displayTime: '7:00 PM onwards',
      venue: 'Purkait House Lawn (পুরকাইত বাড়ি)',
      address: 'Paschim Gopinathpur, Haripal, Hooghly, 712403, West Bengal, India',
      description:
        'We cordially invite you to an enchanting evening of candlelit elegance, live classical music, photography, and a royal banquet celebrating our son and his bride.',
      attire: 'Evening Regal / Ethnic Formal',
      image: './images/event-reception.jpg',
      alt: 'Candlelit heritage reception courtyard under crystal chandeliers at twilight',
      mapsUrl:
        'https://www.google.com/maps/search/?api=1&query=Paschim+Gopinathpur,+Haripal,+Hooghly,+712403,+West+Bengal,+India',
    },
  ] satisfies WeddingEventItem[],

  gallery: [
    {
      id: 'gal-1',
      title: 'Awaiting the Sacred Union',
      bengaliCaption: 'শুভ লগ্নের অপেক্ষায়',
      category: 'Couple',
      image: './images/hero-couple.jpg',
      alt: 'Royal Bengali wedding vision beneath a twilight rajbari mandap',
      aspect: 'wide',
    },
    {
      id: 'gal-2',
      title: 'Bridal Banarasi Grace',
      bengaliCaption: 'কনের সাজের আভাস',
      category: 'Couple',
      image: './images/bride.jpg',
      alt: 'Editorial portrait of the bride in crimson Banarasi and shola mukut',
      aspect: 'portrait',
    },
    {
      id: 'gal-3',
      title: 'Our Beloved Son',
      bengaliCaption: 'বরের রাজকীয় সাজ',
      category: 'Couple',
      image: './images/groom.jpg',
      alt: 'Editorial portrait of the groom in ivory silk panjabi and shola topor',
      aspect: 'portrait',
    },
    {
      id: 'gal-4',
      title: 'Ashirbad Blessings',
      bengaliCaption: 'আশীর্বাদের শুভক্ষণে',
      category: 'Engagement',
      image: './images/story-engagement.jpg',
      alt: 'Close-up of Ashirbad hands adorned with red alta and shankha-pola',
      aspect: 'landscape',
    },
    {
      id: 'gal-5',
      title: 'The Promise by the River',
      bengaliCaption: 'নদীর ধারে গোধূলি',
      category: 'Pre-wedding',
      image: './images/story-love.jpg',
      alt: 'Romantic dusk proposal at a heritage riverside pavilion overlooking the Hooghly river',
      aspect: 'landscape',
    },
    {
      id: 'gal-6',
      title: 'Strolls on College Street',
      bengaliCaption: 'পুরোনো কলকাতার বিকেল',
      category: 'Pre-wedding',
      image: './images/story-friendship.jpg',
      alt: 'Couple walking beneath heritage colonial arches at golden hour',
      aspect: 'landscape',
    },
    {
      id: 'gal-7',
      title: 'First Cup of Chai',
      bengaliCaption: 'মাটির ভাঁড়ে প্রথম গল্প',
      category: 'Pre-wedding',
      image: './images/story-first-meeting.jpg',
      alt: 'Couple sharing tea in clay bhars inside a sunlit Kolkata courtyard cafe',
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
