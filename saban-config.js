/* ============================================================================
   SABAN Food Court & Travel Lounge — Single-File Verified Configuration
   ----------------------------------------------------------------------------
   Updated with verified Google Maps, Justdial & printed SABAN Cafe menu card
   data (July 2026). All dishes, prices, ratings, addresses & Plus Codes come
   directly from verified public listings & menu signage.

   To update prices, hours, or add a separate direct Food Court WhatsApp line,
   edit this single file — no build step required.
   ============================================================================ */

window.SABAN_CONFIG = {
  business: {
    name: 'SABAN Food Court & Travel Lounge',
    tagline: {
      en: 'Good Food, Great Mood!',
      ta: 'நல்ல உணவு, இனிய மனநிலை!'
    },
    taglineSecondary: {
      en: 'Fuel Your Journey with Great Taste',
      ta: 'சுவையான உணவோடு உங்கள் பயணத்தைத் தொடங்குங்கள்'
    },
    signageTagline: 'TASTE IN HIGH WAYS',
    coords: { lat: 11.5854913, lng: 78.7389735 },
    plusCode: 'HPPQ+5H Deviakurichi, Tamil Nadu',
    googleMapsUrl:
      'https://www.google.com/maps/place/SABAN+FOOD+COURT+%26+TRAVEL+LOUNGE/@11.5850821,78.7374411,17.53z/data=!4m15!1m7!3m6!1s0x3bab77f79f8f5f11:0xc7a91bf296138fa7!2sSABAN+Cafe!8m2!3d11.5850297!4d78.717893!16s%2Fg%2F11h_5v83cy!3m6!1s0x3bab7701695aff55:0x8ecd2abc624145f1!8m2!3d11.5854913!4d78.7389735!10e9!16s%2Fg%2F11ypl3m188',

    // Verified SABAN Cafe / Group Contact (no separate Food Court number listed on Google Maps)
    isPhonePlaceholder: false,
    phoneRaw: '+917812810645',
    phoneDisplay: '+91 78128 10645',
    whatsappRaw: '917812810645',
    justdialForwarding: '07947431120',
    phoneNote: {
      en: 'Verified SABAN Cafe / Group contact. Verify WhatsApp availability for Food Court orders.',
      ta: 'சரிபார்க்கப்பட்ட SABAN Cafe / குழு தொடர்பு எண். Food Court வாட்ஸ்அப் ஆர்டர்களுக்கு உறுதிப்படுத்தவும்.'
    },

    hoursShort: {
      en: 'Open 24 Hours Daily',
      ta: '24 மணி நேரமும் திறந்திருக்கும்'
    },
    hoursFull: {
      en: 'Open 24 Hours (Daily) • Breakfast 7:30 AM – 11:30 AM',
      ta: '24 மணி நேரமும் (தினமும்) • காலை உணவு 7:30 AM – 11:30 AM'
    },
    hoursNote: {
      en: 'Individual counter timings (Nagur Biryani / Idli Illam / SABAN Café) may vary.',
      ta: 'கவுண்டர் நேரங்கள் (நாகூர் பிரியாணி / இட்லி இல்லம் / சபன் கஃபே) மாறுபடலாம்.'
    },

    locationShort: {
      en: 'NH-79, Deviakurichi / Thalaivasal',
      ta: 'NH-79, தேவியாக்குறிச்சி / தலைவாசல்'
    },
    address: {
      en: 'Opposite Thalaivasal Taluk Office, Salem–Chennai Highway (NH-79), near Trichy exit, Deviakurichi, Tamil Nadu 636112',
      ta: 'தலைவாசல் வட்டாட்சியர் அலுவலகம் எதிரில், சேலம்–சென்னை நெடுஞ்சாலை (NH-79), திருச்சி பிரிவு அருகில், தேவியாக்குறிச்சி, தமிழ்நாடு 636112'
    },
    landmark: {
      en: 'Plus Code: HPPQ+5H Deviakurichi, Tamil Nadu',
      ta: 'Plus Code: HPPQ+5H தேவியாக்குறிச்சி, தமிழ்நாடு'
    },
    verifiedAddressSchema: {
      '@type': 'PostalAddress',
      streetAddress: 'Opposite Thalaivasal Taluk Office, Salem–Chennai Highway (NH-79), near Trichy exit, Deviakurichi',
      addressLocality: 'Thalaivasal, Attur, Salem',
      addressRegion: 'TN',
      postalCode: '636112',
      addressCountry: 'IN'
    },

    // Verified live Google Maps rating (Food Court & Travel Lounge)
    verifiedRating: { value: '4.0', count: 34 },
    ratingPillText: {
      en: '4.0 (34 Google reviews)',
      ta: '4.0 (34 Google மதிப்புரைகள்)'
    },

    twoStopsText: {
      en: 'Food Court Lounge & SABAN Cafe',
      ta: 'உணவுக் கூடம் & சபன் கஃபே'
    },
    spotLabel: {
      en: 'Flagship Stop • 4.0 ★ (34 Google reviews)',
      ta: 'முதன்மை நிறுத்தம் • 4.0 ★ (34 Google மதிப்புரைகள்)'
    },
    spotDesc: {
      en: 'Open 24 Hours. Home to SABAN Café, Nagur Biryani & Idli Illam under one roof — plus Sleeping Pods & free highway parking.',
      ta: '24 மணி நேரமும் திறந்திருக்கும். சபன் கஃபே, நாகூர் பிரியாணி & இட்லி இல்லம், ஸ்லீப்பிங் பாட்ஸ் & இலவச பார்க்கிங்.'
    }
  },

  sisterCafe: {
    name: 'SABAN Cafe (சபன் கஃபே)',
    coords: { lat: 11.5850297, lng: 78.717893 },
    plusCode: 'HPP9+25 Manivilundhan, Tamil Nadu',
    phoneRaw: '+917812810645',
    phoneDisplay: '+91 78128 10645',
    hours: {
      en: '6:00 AM – 10:00 PM (Daily)',
      ta: 'காலை 6:00 – இரவு 10:00 (தினமும்)'
    },
    address: {
      en: 'Mettupalayam – Cuddalore Rd, Manivilundhan, Tamil Nadu 636121 (Located in: Maruthi Polytechnic College)',
      ta: 'மேட்டுப்பாளையம் – கடலூர் சாலை, மணிவிழுந்தான், தமிழ்நாடு 636121 (மாருதி பாலிடெக்னிக் கல்லூரி வளாகம்)'
    },
    googleRating: { value: '4.1', count: 543 },
    justdialRating: { value: '4.1', count: 547 },
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=11.5850297,78.717893',
    justdialUrl:
      'https://www.justdial.com/Salem/Saban-Cafe-Deviyakurichi/0427PX427-X427-230323064836-P3R3_BZDET',
    spotLabel: {
      en: 'Sister Outlet • 4.1 ★ (543 Google reviews)',
      ta: 'சகோதர கிளை • 4.1 ★ (543 Google மதிப்புரைகள்)'
    },
    spotDesc: {
      en: 'Open 6:00 AM – 10:00 PM daily (~2.30 km away). Known for tea, coffee, bread omelette, burgers, sandwiches, juices & retail snacks.',
      ta: 'காலை 6:00 – இரவு 10:00 (~2.30 கி.மீ தூரத்தில்). டீ, காபி, பிரெட் ஆம்லெட், பர்கர், சாண்ட்விச், ஜூஸ் & ஸ்நாக்ஸ்.'
    },
    summary: {
      en: '4.1 ★ (543 Google) · 6 AM – 10 PM · ~2.30 km away on NH-79',
      ta: '4.1 ★ (543 Google) · காலை 6 – இரவு 10 · ~2.30 கி.மீ தூரத்தில்'
    }
  },

  hero: {
    titleHtml: {
      en: 'Good Food, <em>Great Mood!</em><br />Fuel your journey on NH-79.',
      ta: 'நல்ல உணவு, <em>இனிய மனநிலை!</em><br />NH-79 பயணத்திற்குப் புத்துணர்ச்சி.'
    },
    subtitle: {
      en: 'Three favourites under one roof — SABAN Café, Nagur Biryani & Idli Illam — with Open 24 Hours highway service, Sleeping Pods, free car & bus parking, and verified printed café menu prices.',
      ta: 'ஒரே கூரையின் கீழ் சபன் கஃபே, நாகூர் பிரியாணி & இட்லி இல்லம் — 24 மணி நேர சேவை, ஸ்லீப்பிங் பாட்ஸ், இலவச பார்க்கிங் மற்றும் சரிபார்க்கப்பட்ட கஃபே மெனு விலைகள்.'
    }
  },

  // Real outlets under one roof at the Food Court
  outlets: [
    {
      name: { en: 'SABAN Café', ta: 'சபன் கஃபே' },
      badge: { en: 'Printed Menu Below', ta: 'விலைப் பட்டியல் கீழே' },
      desc: {
        en: 'Hot tea & coffee, bread omelette combos, sandwiches, burgers, loaded fries, wraps, cutlets, nuggets & fried momos.',
        ta: 'சூடான டீ, காபி, பிரெட் ஆம்லெட், சாண்ட்விச், பர்கர், லோடட் ஃப்ரைஸ், கட்லெட், நக்கெட்ஸ் & மோமோஸ்.'
      },
      image: 'assets/cafe-coffee.jpg'
    },
    {
      name: { en: 'Nagur Biryani', ta: 'நாகூர் பிரியாணி' },
      badge: { en: 'Partner Counter', ta: 'கவுண்டர் விற்பனை' },
      desc: {
        en: 'Dedicated biryani counter inside the food court serving hot highway meals. Ask at counter for live daily pricing & availability.',
        ta: 'உணவுக் கூடத்தின் உள்ளே சூடான பிரியாணி கவுண்டர். நேரடி விலைகளுக்கு கவுண்டரில் கேட்கவும்.'
      },
      image: 'assets/signature-biryani.jpg'
    },
    {
      name: { en: 'Idli Illam', ta: 'இட்லி இல்லம்' },
      badge: { en: 'Breakfast 7:30–11:30 AM', ta: 'காலை 7:30–11:30' },
      desc: {
        en: 'South Indian tiffin counter for early-morning highway travelers. Ask at counter for live breakfast items & prices.',
        ta: 'அதிகாலை பயணிகளுக்கான தென்னிந்திய டிபன் கவுண்டர். நேரடி விலைகளுக்கு கவுண்டரில் கேட்கவும்.'
      },
      image: 'assets/south-indian-feast.jpg'
    },
    {
      name: { en: 'Juices & Retail Shop', ta: 'ஜூஸ் & சிறப்பு விற்பனை' },
      badge: { en: 'Highway Finds', ta: 'பயணிகள் விருப்பம்' },
      desc: {
        en: 'Fresh fruit juices alongside dry fruits, imported/foreign snacks, attar & kids’ toys highlighted by travelers.',
        ta: 'ஃபிரெஷ் ஜூஸ், உலர் பழங்கள், வெளிநாட்டு ஸ்நாக்ஸ், அத்தர் மற்றும் குழந்தைகளுக்கான பொம்மைகள்.'
      },
      image: 'assets/grill-snacks.jpg'
    }
  ],

  // Confirmed amenities ONLY — zero unverified EV charging or Wi-Fi claims!
  amenities: [
    {
      icon: 'pod',
      title: { en: 'Sleeping Pods / Sleeper Pods', ta: 'ஸ்லீப்பிங் பாட்ஸ் வசதி' },
      desc: {
        en: 'Upper-floor rest pods with illuminated signage for tired long-distance highway travelers looking to recharge safely.',
        ta: 'நீண்ட தூர பயணிகள் பாதுகாப்பாக ஓய்வெடுக்க மேல் தளத்தில் ஸ்லீப்பிங் பாட்ஸ் வசதி.'
      }
    },
    {
      icon: 'parking',
      title: { en: 'Free Highway Parking', ta: 'இலவச நெடுஞ்சாலை பார்க்கிங்' },
      desc: {
        en: 'Spacious free parking right off NH-79 accommodating family cars, vans, and highway buses.',
        ta: 'NH-79 நெடுஞ்சாலையில் கார்கள், வேன்கள் மற்றும் பேருந்துகளுக்கு விசாலமான இலவச பார்க்கிங்.'
      }
    },
    {
      icon: 'utensils',
      title: { en: '3 Counters Under One Roof', ta: 'ஒரே கூரையில் 3 கவுண்டர்கள்' },
      desc: {
        en: 'SABAN Café, Nagur Biryani & Idli Illam together — from quick coffee & burgers to hearty meals and breakfast (7:30–11:30 AM).',
        ta: 'சபன் கஃபே, நாகூர் பிரியாணி மற்றும் இட்லி இல்லம் — டீ/காபி முதல் காலை டிபன் மற்றும் முழு உணவு வரை.'
      }
    },
    {
      icon: 'coffee',
      title: { en: 'Indoor & Outdoor Seating', ta: 'உட்புற & வெளிப்புற இருக்கைகள்' },
      desc: {
        en: 'Clean self-service food court (Order Here → Pay First → Self Service) with breezy outdoor ambience beside the highway.',
        ta: 'சுத்தமான சுய சேவை உணவுக் கூடம் மற்றும் நெடுஞ்சாலை அருகில் காற்றோட்டமான வெளிப்புற இருக்கைகள்.'
      }
    },
    {
      icon: 'family',
      title: { en: 'Veg Labelled & Kid-Friendly', ta: 'சைவம் குறியீடு & குழந்தைகள் நேயம்' },
      desc: {
        en: 'Clearly labelled vegetarian dishes and relaxed seating suited for families, elders, and group road trips.',
        ta: 'தெளிவாகக் குறிக்கப்பட்ட சைவ உணவுகள் மற்றும் குடும்பம், குழந்தைகளுக்கு ஏற்ற சூழல்.'
      }
    },
    {
      icon: 'clock',
      title: { en: 'Open 24 Hours Daily', ta: '24 மணி நேரமும் திறந்திருக்கும்' },
      desc: {
        en: 'Day-and-night Food Court pitstop along the Salem–Chennai corridor. (Note: wheelchair access is currently limited.)',
        ta: 'சேலம்–சென்னை சாலையில் இரவும் பகலும் திறந்திருக்கும். (சக்கர நாற்காலி அணுகல் தற்போது குறைவாக உள்ளது.)'
      }
    }
  ],

  menuCategories: [
    { id: 'all', label: { en: 'All Café (33)', ta: 'அனைத்தும் (33)' } },
    { id: 'beverages', label: { en: 'Hot Beverages', ta: 'சூடான பானங்கள்' } },
    { id: 'combo', label: { en: 'Special Combo', ta: 'சிறப்பு காம்போ' } },
    { id: 'sandwiches', label: { en: 'Sandwiches', ta: 'சாண்ட்விச்' } },
    { id: 'burgers', label: { en: 'Burgers', ta: 'பர்கர்' } },
    { id: 'fries', label: { en: 'Fries & Wraps', ta: 'ஃப்ரைஸ் & ரேப்' } },
    { id: 'cutlets', label: { en: 'Cutlets & Nuggets', ta: 'கட்லெட் & நக்கெட்ஸ்' } },
    { id: 'momos', label: { en: 'Fried Momos', ta: 'ஃப்ரைடு மோமோஸ்' } }
  ],

  // EVERY SINGLE item & exact ₹ price from SABAN Cafe's printed menu card (Jul 2026)
  menuItems: [
    // Hot Beverages (8)
    {
      id: 'black-tea',
      category: 'beverages',
      isVeg: true,
      price: 20,
      image: 'assets/dish-black-tea.jpg',
      name: { en: 'Black Tea', ta: 'பிளாக் டீ' },
      desc: { en: 'Freshly brewed aromatic black tea.', ta: 'சூடான மணமணக்கும் பிளாக் டீ.' }
    },
    {
      id: 'tea',
      category: 'beverages',
      isVeg: true,
      price: 20,
      sizes: [{ id: 'reg', label: { en: 'Reg', ta: 'சிறியது' }, price: 20 }, { id: 'lrg', label: { en: 'Lrg', ta: 'பெரியது' }, price: 30 }],
      image: 'assets/menu-tea.jpg',
      name: { en: 'Tea', ta: 'டீ (தேநீர்)' },
      desc: { en: 'Classic highway milk tea — Regular ₹20 / Large ₹30.', ta: 'சுவையான பால் டீ — சிறியது ₹20 / பெரியது ₹30.' }
    },
    {
      id: 'coffee',
      category: 'beverages',
      isVeg: true,
      price: 20,
      sizes: [{ id: 'reg', label: { en: 'Reg', ta: 'சிறியது' }, price: 20 }, { id: 'lrg', label: { en: 'Lrg', ta: 'பெரியது' }, price: 30 }],
      image: 'assets/cafe-coffee.jpg',
      badge: { en: 'Popular', ta: 'பிரபலம்' },
      badgeType: 'gold',
      name: { en: 'Coffee', ta: 'காபி' },
      desc: { en: 'Hot milk coffee brewed fresh — Regular ₹20 / Large ₹30.', ta: 'சூடான காபி — சிறியது ₹20 / பெரியது ₹30.' }
    },
    {
      id: 'ginger-tea',
      category: 'beverages',
      isVeg: true,
      price: 20,
      image: 'assets/dish-ginger-tea.jpg',
      name: { en: 'Ginger Tea', ta: 'இஞ்சி டீ' },
      desc: { en: 'Warming crushed-ginger milk tea for long drives.', ta: 'பயணக் களைப்பை நீக்கும் சூடான இஞ்சி டீ.' }
    },
    {
      id: 'lemon-tea',
      category: 'beverages',
      isVeg: true,
      price: 20,
      image: 'assets/dish-lemon-tea.jpg',
      name: { en: 'Lemon Tea', ta: 'லெமன் டீ' },
      desc: { en: 'Refreshing hot lemon-infused black tea.', ta: 'புத்துணர்ச்சி தரும் சூடான எலுமிச்சை டீ.' }
    },
    {
      id: 'mint-tea',
      category: 'beverages',
      isVeg: true,
      price: 20,
      image: 'assets/dish-mint-tea.jpg',
      name: { en: 'Mint Tea', ta: 'புதினா டீ' },
      desc: { en: 'Light, aromatic fresh mint tea.', ta: 'மணமணக்கும் புதினா டீ.' }
    },
    {
      id: 'horlicks',
      category: 'beverages',
      isVeg: true,
      price: 20,
      sizes: [{ id: 'reg', label: { en: 'Reg', ta: 'சிறியது' }, price: 20 }, { id: 'lrg', label: { en: 'Lrg', ta: 'பெரியது' }, price: 40 }],
      image: 'assets/dish-horlicks.jpg',
      name: { en: 'Horlicks', ta: 'ஹார்லிக்ஸ்' },
      desc: { en: 'Warm malted milk drink — Regular ₹20 / Large ₹40.', ta: 'சூடான ஹார்லிக்ஸ் — சிறியது ₹20 / பெரியது ₹40.' }
    },
    {
      id: 'boost',
      category: 'beverages',
      isVeg: true,
      price: 20,
      sizes: [{ id: 'reg', label: { en: 'Reg', ta: 'சிறியது' }, price: 20 }, { id: 'lrg', label: { en: 'Lrg', ta: 'பெரியது' }, price: 40 }],
      image: 'assets/dish-boost.jpg',
      name: { en: 'Boost', ta: 'பூஸ்ட்' },
      desc: { en: 'Energizing hot chocolate malt drink — Regular ₹20 / Large ₹40.', ta: 'சூடான பூஸ்ட் — சிறியது ₹20 / பெரியது ₹40.' }
    },

    // Special Combo (1)
    {
      id: 'lime-cheese-bread-omelette',
      category: 'combo',
      isVeg: false,
      price: 90,
      image: 'assets/menu-bread-omelette.jpg',
      badge: { en: 'Bestseller', ta: 'அதிக விற்பனை' },
      badgeType: 'spice',
      name: { en: 'Lime + Cheese Bread Omelette', ta: 'லைம் + சீஸ் பிரெட் ஆம்லெட்' },
      desc: { en: 'Signature SABAN Café highway combo — toasted cheese bread omelette served with fresh lime cooler.', ta: 'சபன் கஃபேயின் சிறப்பு காம்போ — சீஸ் பிரெட் ஆம்லெட்டுடன் ஃபிரெஷ் லைம்.' }
    },

    // Sandwiches (7)
    {
      id: 'veg-sandwich',
      category: 'sandwiches',
      isVeg: true,
      price: 80,
      image: 'assets/dish-veg-sandwich.jpg',
      name: { en: 'Veg Sandwich', ta: 'வெஜ் சாண்ட்விச்' },
      desc: { en: 'Toasted sandwich with crisp vegetables & house seasoning.', ta: 'காய்கறிகள் மற்றும் மசாலாவுடன் டோஸ்ட் செய்த சாண்ட்விச்.' }
    },
    {
      id: 'veg-cheese-sandwich',
      category: 'sandwiches',
      isVeg: true,
      price: 90,
      image: 'assets/dish-veg-cheese-sandwich.jpg',
      name: { en: 'Veg Cheese Sandwich', ta: 'வெஜ் சீஸ் சாண்ட்விச்' },
      desc: { en: 'Fresh veg filling layered with melted cheese.', ta: 'உருகிய சீஸ் மற்றும் காய்கறிகளுடன் சுவையான சாண்ட்விச்.' }
    },
    {
      id: 'chicken-sandwich',
      category: 'sandwiches',
      isVeg: false,
      price: 100,
      image: 'assets/dish-chicken-sandwich.jpg',
      badge: { en: 'Bestseller', ta: 'அதிக விற்பனை' },
      badgeType: 'spice',
      name: { en: 'Chicken Sandwich', ta: 'சிக்கன் சாண்ட்விச்' },
      desc: { en: 'Savory grilled chicken sandwich — a traveler favourite.', ta: 'பயணிகளின் விருப்பமான சிக்கன் சாண்ட்விச்.' }
    },
    {
      id: 'paneer-sandwich',
      category: 'sandwiches',
      isVeg: true,
      price: 110,
      image: 'assets/menu-sandwich.jpg',
      name: { en: 'Paneer Sandwich', ta: 'பன்னீர் சாண்ட்விச்' },
      desc: { en: 'Spiced soft paneer cubes toasted golden between slices.', ta: 'மசாலா பன்னீருடன் டோஸ்ட் செய்த சாண்ட்விச்.' }
    },
    {
      id: 'mushroom-sandwich',
      category: 'sandwiches',
      isVeg: true,
      price: 110,
      image: 'assets/dish-mushroom-sandwich.jpg',
      name: { en: 'Mushroom Sandwich', ta: 'காளான் சாண்ட்விச்' },
      desc: { en: 'Seasoned sauteed mushroom toasted sandwich.', ta: 'சுவையான காளான் மசாலா சாண்ட்விச்.' }
    },
    {
      id: 'chicken-cheese-sandwich',
      category: 'sandwiches',
      isVeg: false,
      price: 110,
      image: 'assets/dish-chicken-cheese-sandwich.jpg',
      name: { en: 'Chicken Cheese Sandwich', ta: 'சிக்கன் சீஸ் சாண்ட்விச்' },
      desc: { en: 'Juicy spiced chicken topped with melted cheese.', ta: 'சிக்கன் மற்றும் சீஸ் இணைந்த சுவையான சாண்ட்விச்.' }
    },
    {
      id: 'paneer-cheese-sandwich',
      category: 'sandwiches',
      isVeg: true,
      price: 120,
      image: 'assets/dish-paneer-cheese-sandwich.jpg',
      name: { en: 'Paneer Cheese Sandwich', ta: 'பன்னீர் சீஸ் சாண்ட்விச்' },
      desc: { en: 'Rich paneer filling with gooey toasted cheese.', ta: 'பன்னீர் மற்றும் சீஸ் நிறைந்த சாண்ட்விச்.' }
    },

    // Burgers (6)
    {
      id: 'veg-burger',
      category: 'burgers',
      isVeg: true,
      price: 100,
      image: 'assets/dish-veg-burger.jpg',
      name: { en: 'Veg Burger', ta: 'வெஜ் பர்கர்' },
      desc: { en: 'Crispy veggie patty in a soft toasted bun with sauce.', ta: 'மொறுமொறுப்பான வெஜ் பேட்டியுடன் சுவையான பர்கர்.' }
    },
    {
      id: 'veg-cheese-burger',
      category: 'burgers',
      isVeg: true,
      price: 110,
      image: 'assets/dish-veg-cheese-burger.jpg',
      name: { en: 'Veg Cheese Burger', ta: 'வெஜ் சீஸ் பர்கர்' },
      desc: { en: 'Classic crispy veg patty topped with a warm cheese slice.', ta: 'வெஜ் பேட்டி மற்றும் சீஸ் இணைந்த பர்கர்.' }
    },
    {
      id: 'chicken-burger',
      category: 'burgers',
      isVeg: false,
      price: 110,
      image: 'assets/dish-chicken-burger.jpg',
      name: { en: 'Chicken Burger', ta: 'சிக்கன் பர்கர்' },
      desc: { en: 'Tender crispy chicken patty layered with crisp lettuce & mayo.', ta: 'சிக்கன் பேட்டி மற்றும் மயோனைஸுடன் பர்கர்.' }
    },
    {
      id: 'paneer-burger',
      category: 'burgers',
      isVeg: true,
      price: 110,
      image: 'assets/dish-paneer-burger.jpg',
      name: { en: 'Paneer Burger', ta: 'பன்னீர் பர்கர்' },
      desc: { en: 'Spiced golden paneer patty served warm in a burger bun.', ta: 'சுவையான பன்னீர் பேட்டியுடன் பர்கர்.' }
    },
    {
      id: 'chicken-cheese-burger',
      category: 'burgers',
      isVeg: false,
      price: 120,
      image: 'assets/menu-burger.jpg',
      badge: { en: 'Bestseller', ta: 'அதிக விற்பனை' },
      badgeType: 'spice',
      name: { en: 'Chicken Cheese Burger', ta: 'சிக்கன் சீஸ் பர்கர்' },
      desc: { en: 'Fan-favourite crispy chicken burger loaded with melted cheese.', ta: 'சீஸ் மற்றும் சிக்கன் நிறைந்த பிரபல பர்கர்.' }
    },
    {
      id: 'paneer-cheese-burger',
      category: 'burgers',
      isVeg: true,
      price: 120,
      image: 'assets/dish-paneer-cheese-burger.jpg',
      name: { en: 'Paneer Cheese Burger', ta: 'பன்னீர் சீஸ் பர்கர்' },
      desc: { en: 'Hearty paneer patty paired with melted cheese.', ta: 'பன்னீர் மற்றும் சீஸ் சேர்த்த சுவையான பர்கர்.' }
    },

    // Fries & Sides (4)
    {
      id: 'french-fries',
      category: 'fries',
      isVeg: true,
      price: 90,
      image: 'assets/dish-french-fries.jpg',
      name: { en: 'French Fries', ta: 'ஃப்ரெஞ்சு ஃப்ரைஸ்' },
      desc: { en: 'Golden salted crispy fries — praised in Google reviews.', ta: 'மொறுமொறுப்பான பொன்னிற ஃப்ரெஞ்சு ஃப்ரைஸ்.' }
    },
    {
      id: 'masala-fries',
      category: 'fries',
      isVeg: true,
      price: 100,
      image: 'assets/dish-masala-fries.jpg',
      name: { en: 'Masala Fries', ta: 'மசாலா ஃப்ரைஸ்' },
      desc: { en: 'Crispy fries tossed with tangy peri-peri/house spice.', ta: 'காரசாரமான மசாலா தூவிய ஃப்ரெஞ்சு ஃப்ரைஸ்.' }
    },
    {
      id: 'chicken-cheese-wrap',
      category: 'fries',
      isVeg: false,
      price: 120,
      image: 'assets/grill-snacks.jpg',
      name: { en: 'Chicken Cheese Wrap', ta: 'சிக்கன் சீஸ் ரேப்' },
      desc: { en: 'Warm tortilla roll packed with spiced chicken & cheese.', ta: 'சிக்கன் மற்றும் சீஸ் நிறைந்த சுவையான ரேப்.' }
    },
    {
      id: 'loaded-fries',
      category: 'fries',
      isVeg: false,
      price: 150,
      image: 'assets/menu-loaded-fries.jpg',
      badge: { en: 'Bestseller', ta: 'அதிக விற்பனை' },
      badgeType: 'spice',
      name: { en: 'Loaded Fries', ta: 'லோடட் ஃப்ரைஸ்' },
      desc: { en: 'Crispy fries topped generously with sauces, cheese & savoury bites.', ta: 'சீஸ் மற்றும் சாஸ் நிறைந்த சிறப்பு லோடட் ஃப்ரைஸ்.' }
    },

    // Cutlets & Nuggets (4)
    {
      id: 'veg-cutlet',
      category: 'cutlets',
      isVeg: true,
      price: 40,
      image: 'assets/menu-cutlets-nuggets.jpg',
      name: { en: 'Veg Cutlet (2 pcs)', ta: 'வெஜ் கட்லெட் (2 எண்.)' },
      desc: { en: 'Golden spiced vegetable cutlets — great with evening tea.', ta: 'டீயுடன் அருந்த ஏற்ற மொறுமொறு வெஜ் கட்லெட்.' }
    },
    {
      id: 'chicken-cutlet',
      category: 'cutlets',
      isVeg: false,
      price: 59,
      image: 'assets/dish-chicken-cutlet.jpg',
      name: { en: 'Chicken Cutlet (2 pcs)', ta: 'சிக்கன் கட்லெட் (2 எண்.)' },
      desc: { en: 'Crispy outside, juicy spiced chicken inside.', ta: 'வெளியே மொறுமொறுப்பான சுவையான சிக்கன் கட்லெட்.' }
    },
    {
      id: 'veg-nuggets',
      category: 'cutlets',
      isVeg: true,
      price: 80,
      image: 'assets/dish-veg-nuggets.jpg',
      name: { en: 'Veg Nuggets (5 pcs)', ta: 'வெஜ் நக்கெட்ஸ் (5 எண்.)' },
      desc: { en: 'Crunchy golden bite-sized vegetable nuggets.', ta: 'குழந்தைகளுக்குப் பிடித்த மொறுமொறு வெஜ் நக்கெட்ஸ்.' }
    },
    {
      id: 'chicken-nuggets',
      category: 'cutlets',
      isVeg: false,
      price: 90,
      image: 'assets/dish-chicken-nuggets.jpg',
      name: { en: 'Chicken Nuggets (5 pcs)', ta: 'சிக்கன் நக்கெட்ஸ் (5 எண்.)' },
      desc: { en: 'Tender breaded chicken nuggets served crisp & hot.', ta: 'சுடச்சுட மொறுமொறுப்பான சிக்கன் நக்கெட்ஸ்.' }
    },

    // Fried Momos (3)
    {
      id: 'veg-momos',
      category: 'momos',
      isVeg: true,
      price: 80,
      image: 'assets/menu-momos.jpg',
      name: { en: 'Veg Momos (5 pcs)', ta: 'வெஜ் மோமோஸ் (5 எண்.)' },
      desc: { en: 'Crisp golden fried vegetable dumplings with chutney.', ta: 'மொறுமொறுப்பான ஃப்ரைடு வெஜ் மோமோஸ்.' }
    },
    {
      id: 'chicken-momos',
      category: 'momos',
      isVeg: false,
      price: 90,
      image: 'assets/dish-chicken-momos.jpg',
      name: { en: 'Chicken Momos (5 pcs)', ta: 'சிக்கன் மோமோஸ் (5 எண்.)' },
      desc: { en: 'Savory fried chicken momos served piping hot.', ta: 'சுவையான ஃப்ரைடு சிக்கன் மோமோஸ்.' }
    },
    {
      id: 'paneer-momos',
      category: 'momos',
      isVeg: true,
      price: 100,
      image: 'assets/dish-paneer-momos.jpg',
      name: { en: 'Paneer Momos (5 pcs)', ta: 'பன்னீர் மோமோஸ் (5 எண்.)' },
      desc: { en: 'Crunchy fried dumplings stuffed with spiced paneer.', ta: 'பன்னீர் ஸ்டஃபிங் நிறைந்த ஃப்ரைடு மோமோஸ்.' }
    }
  ],

  gallery: [
    {
      src: 'assets/hero-lounge.jpg',
      title: { en: 'SABAN Food Court at Dusk', ta: 'மாலை நேர SABAN தோற்றம்' },
      sub: { en: 'NH-79 Highway Stop • Deviakurichi', ta: 'NH-79 நெடுஞ்சாலை நிறுத்தம்' },
      alt: { en: 'Modern highway food court and travel lounge illuminated at dusk', ta: 'மாலை நேரத்தில் ஒளிரும் உணவுக் கூடம் மற்றும் ஓய்வகம்' }
    },
    {
      src: 'assets/cafe-coffee.jpg',
      title: { en: 'SABAN Café Hot Beverages', ta: 'சபன் கஃபே சூடான பானங்கள்' },
      sub: { en: 'Tea, Coffee, Ginger, Lemon & Mint Tea', ta: 'டீ, காபி, இஞ்சி & புதினா டீ' },
      alt: { en: 'South Indian filter coffee in brass tumbler beside latte and croissant', ta: 'காபி மற்றும் குரோசண்ட்' }
    },
    {
      src: 'assets/signature-biryani.jpg',
      title: { en: 'Nagur Biryani Counter', ta: 'நாகூர் பிரியாணி கவுண்டர்' },
      sub: { en: 'Fresh biryani under the same roof', ta: 'ஒரே கூரையில் சூடான பிரியாணி' },
      alt: { en: 'Chicken biryani served in clay handi with raita and salan', ta: 'மண் பானையில் பிரியாணி மற்றும் பச்சடி' }
    },
    {
      src: 'assets/south-indian-feast.jpg',
      title: { en: 'Idli Illam Breakfast', ta: 'இட்லி இல்லம் காலை உணவு' },
      sub: { en: 'Breakfast served 7:30 AM – 11:30 AM', ta: 'காலை 7:30 – 11:30 மணி வரை' },
      alt: { en: 'Masala dosa, idli, vada, chutneys and sambar on banana leaf', ta: 'வாழை இலையில் தோசை, இட்லி, வடை மற்றும் சாம்பார்' }
    },
    {
      src: 'assets/grill-snacks.jpg',
      title: { en: 'Burgers, Fries & Combos', ta: 'பர்கர், ஃப்ரைஸ் & காம்போக்கள்' },
      sub: { en: 'Loaded Fries, Wraps, Momos & Snacks', ta: 'லோடட் ஃப்ரைஸ், ரேப் & மோமோஸ்' },
      alt: { en: 'Tandoori platter, wrap, fries and chilled mint lime mocktail', ta: 'கிரில் ஸ்நாக்ஸ் மற்றும் குளிர் பானம்' }
    },
    {
      src: 'assets/travel-lounge-interior.jpg',
      title: { en: 'Travel Lounge Seating', ta: 'விசாலமான பயணிகள் ஓய்வகம்' },
      sub: { en: 'Restful stop + upper-floor Sleeping Pods', ta: 'ஓய்வகம் + ஸ்லீப்பிங் பாட்ஸ் வசதி' },
      alt: { en: 'Clean modern travel lounge interior with warm wood booths', ta: 'நவீன பயணிகள் ஓய்வகத்தின் உட்புறம்' }
    }
  ],

  // REAL attributed public Google Reviews (NO invented quotes!)
  highlights: {
    ctaTextHtml: {
      en: 'Verified ratings: <strong>Food Court &amp; Travel Lounge 4.0★ (34 Google reviews)</strong> · <strong>SABAN Cafe 4.1★ (543 Google reviews / 547 Justdial)</strong>.',
      ta: 'சரிபார்க்கப்பட்ட மதிப்பீடுகள்: <strong>Food Court 4.0★ (34 Google)</strong> · <strong>SABAN Cafe 4.1★ (543 Google / 547 Justdial)</strong>.'
    },
    items: [
      {
        author: 'theeraj singh',
        stars: 5,
        outlet: { en: 'Food Court · Google', ta: 'Food Court · Google' },
        text: {
          en: 'Clean, spacious highway food court with good variety, polite service, great atmosphere for family & friends, clearly labelled vegetarian dishes, and free parking.',
          ta: 'சுத்தமான, விசாலமான உணவுக் கூடம், நல்ல உணவு வகைகள், குடும்பத்தினருக்கு ஏற்ற சூழல், சைவ குறியீடு மற்றும் இலவச பார்க்கிங்.'
        }
      },
      {
        author: 'ChaLz',
        stars: 5,
        outlet: { en: 'Food Court · Google', ta: 'Food Court · Google' },
        text: {
          en: 'Highlights Saban Café, Nagur Biryani & Idli Illam together under one roof with plenty of parking, sleeping pods for highway travelers, and a kid-friendly setup.',
          ta: 'ஒரே கூரையின் கீழ் சபன் கஃபே, நாகூர் பிரியாணி & இட்லி இல்லம், தாராள பார்க்கிங், ஸ்லீப்பிங் பாட்ஸ் மற்றும் குழந்தைகளுக்கு ஏற்ற இடம்.'
        }
      },
      {
        author: 'Thamilarasu S',
        stars: 5,
        outlet: { en: 'Food Court · Google', ta: 'Food Court · Google' },
        text: {
          en: 'Praised the crispy French fries, refreshing orange juice, flavorful coffee, reasonable prices, polite staff, and convenient free parking.',
          ta: 'மொறுமொறுப்பான ஃப்ரெஞ்சு ஃப்ரைஸ், ஆரஞ்சு ஜூஸ், சுவையான காபி, நியாயமான விலைகள், அன்பான ஊழியர்கள் மற்றும் இலவச பார்க்கிங்.'
        }
      },
      {
        author: 'Thiyagu Muthusamy',
        stars: 5,
        outlet: { en: 'SABAN Cafe · Google', ta: 'SABAN Cafe · Google' },
        text: {
          en: 'Appreciates the snack lineup — bread omelette, sandwiches, and burgers paired with hot tea, coffee, and fresh juices.',
          ta: 'பிரெட் ஆம்லெட், சாண்ட்விச், பர்கர் உடன் சூடான டீ, காபி மற்றும் ஃபிரெஷ் ஜூஸ்.'
        }
      },
      {
        author: 'kalai sekaran',
        stars: 4,
        outlet: { en: 'SABAN Cafe · Google', ta: 'SABAN Cafe · Google' },
        text: {
          en: 'Stopped for a highway brunch — enjoyed the bread omelette and chicken subway sandwich, noting first-class service.',
          ta: 'நெடுஞ்சாலை பயண உணவு — பிரெட் ஆம்லெட், சிக்கன் சாண்ட்விச் மற்றும் சிறந்த சேவை.'
        }
      },
      {
        author: 'susanth k.v',
        stars: 4,
        outlet: { en: 'SABAN Cafe · Google', ta: 'SABAN Cafe · Google' },
        text: {
          en: 'Good coffee paired with a pleasant outdoor ambience right next to the highway and convenient parking.',
          ta: 'நல்ல காபி, நெடுஞ்சாலை அருகே இனிமையான வெளிப்புற சூழல் மற்றும் எளிதான பார்க்கிங்.'
        }
      }
    ]
  },

  groupPerks: [
    {
      icon: 'bus',
      title: { en: 'Free Car & Bus Parking', ta: 'இலவச கார் & பேருந்து பார்க்கிங்' },
      desc: {
        en: 'Easy NH-79 pull-in opposite Thalaivasal Taluk Office area with room for family convoys and buses.',
        ta: 'தலைவாசல் வட்டாட்சியர் அலுவலகம் எதிரில் NH-79 இல் கார்கள் மற்றும் பேருந்துகளுக்கு இலவச பார்க்கிங்.'
      }
    },
    {
      icon: 'utensils',
      title: { en: '3 Counters Together', ta: 'ஒரே இடத்தில் 3 கவுண்டர்கள்' },
      desc: {
        en: 'Mix & match SABAN Café snacks, Nagur Biryani meals, and Idli Illam breakfast (7:30–11:30 AM) in one halt.',
        ta: 'சபன் கஃபே, நாகூர் பிரியாணி மற்றும் இட்லி இல்லம் (காலை 7:30–11:30) அனைத்தும் ஒரே நிறுத்தத்தில்.'
      }
    },
    {
      icon: 'pod',
      title: { en: 'Rest Pods for Long Hauls', ta: 'நீண்ட பயண ஓய்வுப் பாட்ஸ்' },
      desc: {
        en: 'Upper-floor sleeping pods give tired drivers and overnight travelers a safe way to rest before driving on.',
        ta: 'இரவு நேரப் பயணிகள் மற்றும் ஓட்டுநர்கள் பாதுகாப்பாக ஓய்வெடுக்க மேல் தள ஸ்லீப்பிங் பாட்ஸ்.'
      }
    }
  ],

  faq: [
    {
      q: { en: 'What are the exact hours for both SABAN locations?', ta: 'இரு SABAN கிளைகளின் திறந்திருக்கும் நேரங்கள் என்ன?' },
      a: {
        en: 'SABAN Food Court & Travel Lounge (Deviakurichi / Thalaivasal) is Open 24 Hours daily, with Breakfast Hours from 7:30 AM – 11:30 AM. Nearby SABAN Cafe (Manivilundhan, ~2.30 km away) is open 6:00 AM – 10:00 PM daily.',
        ta: 'SABAN Food Court & Travel Lounge 24 மணி நேரமும் திறந்திருக்கும் (காலை உணவு 7:30 AM – 11:30 AM). அருகிலுள்ள SABAN Cafe (மணிவிழுந்தான், ~2.30 கி.மீ) தினமும் காலை 6:00 – இரவு 10:00 மணி வரை.'
      }
    },
    {
      q: { en: 'Which food counters are inside the Food Court & Travel Lounge?', ta: 'உணவுக் கூடத்தின் உள்ளே என்னென்ன கவுண்டர்கள் உள்ளன?' },
      a: {
        en: 'Guests can order from three counters under one roof: SABAN Café (full printed menu listed above), Nagur Biryani, and Idli Illam — plus fresh juices and a retail snack counter. Ordering follows a quick Order Here → Pay First → Self Service system.',
        ta: 'ஒரே கூரையில் 3 கவுண்டர்கள் உள்ளன: சபன் கஃபே (முழு விலைப் பட்டியல் மேலே), நாகூர் பிரியாணி மற்றும் இட்லி இல்லம். Order Here → Pay First → Self Service முறையில் செயல்படுகிறது.'
      }
    },
    {
      q: { en: 'Are Sleeping Pods and free parking available?', ta: 'ஸ்லீப்பிங் பாட்ஸ் மற்றும் இலவச பார்க்கிங் உள்ளதா?' },
      a: {
        en: 'Yes! Both free highway parking (cars & buses) and upper-floor Sleeping Pods / Sleeper Pods are confirmed at the Food Court & Travel Lounge. Please call ahead to check pod availability and tariff.',
        ta: 'ஆம்! இலவச பார்க்கிங் (கார்கள் & பேருந்துகள்) மற்றும் மேல் தள ஸ்லீப்பிங் பாட்ஸ் வசதி உள்ளது. கட்டணம் மற்றும் காலியிடத்தை அறிய அழைத்து உறுதிப்படுத்தவும்.'
      }
    },
    {
      q: { en: 'Is the venue wheelchair accessible?', ta: 'சக்கர நாற்காலி அணுகல் வசதி உள்ளதா?' },
      a: {
        en: 'According to Google Maps accessibility information, wheelchair access is currently limited at the venue. Families needing assistance can contact +91 78128 10645 before arriving.',
        ta: 'தற்போதைய Google Maps தகவல்படி, சக்கர நாற்காலி அணுகல் குறைவாக உள்ளது. உதவி தேவைப்பட்டால் +91 78128 10645 என்ற எண்ணில் முன்கூட்டியே தொடர்பு கொள்ளவும்.'
      }
    },
    {
      q: { en: 'Which phone number should I use for inquiries & WhatsApp pre-orders?', ta: 'விசாரணை மற்றும் வாட்ஸ்அப் ஆர்டர்களுக்கு எந்த எண்ணைப் பயன்படுத்த வேண்டும்?' },
      a: {
        en: 'Use +91 78128 10645 (verified SABAN Cafe / Group contact; no separate direct Food Court number is listed on Google Maps, so please verify WhatsApp order confirmation for Food Court pickup). Justdial forwarding for Saban Cafe is 07947431120.',
        ta: '+91 78128 10645 என்ற எண்ணைப் பயன்படுத்தவும் (SABAN Cafe / குழு தொடர்பு எண்; Food Court வாட்ஸ்அப் ஆர்டரை உறுதிப்படுத்தவும்). Justdial எண்: 07947431120.'
      }
    }
  ],

  ui: {
    en: {
      skip_to_content: 'Skip to main content',
      brand_sub: 'Food Court & Lounge',
      nav_bestsellers: 'Bestsellers',
      nav_reviews: 'Reviews',
      nav_amenities: 'Amenities',
      nav_menu: 'Menu',
      nav_story: 'Outlets',
      nav_gallery: 'Gallery',
      nav_groups: 'Groups',
      outlets_eyebrow: 'Under One Roof',
      outlets_title: 'Four reasons to pull in',
      bestsellers_eyebrow: 'Printed Menu Favourites',
      bestsellers_title: 'SABAN Café Bestsellers',
      bestsellers_lead: 'The four dishes marked Bestseller on SABAN Café’s printed menu card — ready to add straight to your WhatsApp bag.',
      strip_rating_label: 'Google Rating',
      rating_fc_count: '34 Google reviews',
      rating_cafe_count: '543 Google · 547 Justdial',
      story_photo_cap: 'Lounge seating & rest stop along the Salem–Chennai corridor.',
      story_tagline: 'Good Food, Great Mood! · Taste in High Ways',
      nav_location: 'Contact',
      nav_faq: 'FAQ',
      nav_order: 'Order',
      drawer_lang_label: 'Language / மொழி',
      drawer_order_btn: 'View Order Bag',
      btn_directions: 'Directions',
      btn_open_maps: 'Open in Google Maps',
      btn_call_now: 'Call +91 78128 10645',
      btn_whatsapp_short: 'WhatsApp',
      btn_google_reviews: 'Open Google Maps Listing',
      btn_justdial: 'Justdial Listing',
      btn_copy_coords: 'Copy Coordinates',
      btn_add: 'Add',
      btn_remove: 'Remove',
      hero_badge_stop: 'NH-79 · Open 24 Hours · Sleeping Pods',
      hero_cta_menu: 'View Real Menu (₹)',
      strip_hours_label: 'Food Court Hours',
      strip_loc_label: 'Highway Location',
      strip_perk_label: 'Two SABAN Stops',
      amenities_eyebrow: 'Confirmed Travel Lounge Features',
      amenities_title: 'Built for NH-79 travelers & families',
      amenities_subtitle: 'Good Food, Great Mood! A clean, spacious highway pitstop with 3 counters, free parking, and sleeping pods.',
      menu_eyebrow: 'Verified Printed Menu Card',
      menu_title: 'SABAN Café Menu & Exact Prices',
      menu_subtitle: 'Every item & ₹ price below comes directly from the printed SABAN Café menu card (Jul 2026). Order Here → Pay First → Self Service.',
      menu_sample_note: 'Verified printed prices for <strong>SABAN Café</strong> (33 unique dish photos). Nagur Biryani, Idli Illam, Fresh Juices & Retail Counter prices vary at counter.',
      view_order_cards: 'Order View',
      view_full_board: 'Menu Card (33)',
      btn_print_menu: 'Print Menu',
      board_kicker: 'Official Visual Menu Card',
      board_order_rule: 'Order Here → Pay First → Self Service',
      board_items_word: 'items',
      board_footer_note: 'All 33 prices match the printed SABAN Café menu card (Jul 2026). Partner counters: Nagur Biryani · Idli Illam (7:30–11:30 AM) · Fresh Juices & Retail Shop.',
      menu_empty: 'No items match this filter yet. Try switching categories or turning off Pure Veg Only.',
      filter_veg_only: 'Pure Veg Only',
      diet_veg: 'Veg',
      diet_nonveg: 'Non-Veg',
      preorder_title: 'Heading through Thalaivasal? Pre-build your bag.',
      preorder_desc: 'Add your tea, coffee, burgers, sandwiches or fries, pick your ETA, and send a formatted WhatsApp message to +91 78128 10645 (confirm Food Court counter pickup).',
      preorder_btn: 'Open Order Bag',
      partners_title: 'Also inside the Food Court & Travel Lounge',
      partners_note: 'Live prices vary — ask at counter',
      story_card_kicker: 'Taste in High Ways',
      story_card_val: '4.0 ★ & 4.1 ★',
      story_card_desc: 'Two verified Google Maps stops ~2.30 km apart on NH-79.',
      story_eyebrow: 'Two Verified Locations',
      story_title: '3 Counters. 2 Stops. One Trusted Brand.',
      story_desc: 'Stop at the 24-hour flagship Food Court & Travel Lounge (SABAN Café + Nagur Biryani + Idli Illam + Sleeping Pods) or nearby SABAN Cafe in Manivilundhan.',
      story_cta: 'See Both Addresses & Contacts',
      gallery_eyebrow: 'Visual Tour',
      gallery_title: 'A glimpse of the food & lounge',
      gallery_subtitle: 'Tap any photograph to view full screen. (Illustrative hospitality showcase photography.)',
      highlights_eyebrow: 'Verified Google Reviews',
      highlights_title: 'What real highway travelers say',
      highlights_subtitle: 'Summarized strictly from public Google Maps reviews for both SABAN stops — zero invented testimonials.',
      group_eyebrow: 'Group & Coach Stops',
      group_title: 'Arriving with a family convoy or bus?',
      group_subtitle: 'Send a quick heads-up with group size & ETA so our counters on NH-79 can prepare ahead.',
      form_name: 'Your Name',
      form_phone: 'Contact Number',
      form_size: 'Group Size',
      form_eta: 'Expected Arrival',
      form_pref: 'Meal Preference',
      form_notes: 'Notes (optional)',
      size_opt_1: '4–8 guests (Family Car)',
      size_opt_2: '9–18 guests (Tempo / Van)',
      size_opt_3: '19–35 guests (Mini Bus)',
      size_opt_4: '36+ guests (Tour Coach)',
      pref_opt_1: 'Mixed (Veg & Non-Veg)',
      pref_opt_2: 'Pure Veg Only',
      pref_opt_3: 'Coffee & Snacks Break Only',
      pref_opt_4: 'Biryani / Idli Illam Halt',
      form_submit_btn: 'Send Group Inquiry on WhatsApp',
      form_note: 'Opens WhatsApp to +91 78128 10645 (SABAN Cafe / Group Contact). Confirm Food Court counter availability directly.',
      loc_eyebrow: 'Addresses, Contacts & Hours',
      loc_title: 'Both SABAN stops on NH-79',
      loc_subtitle: 'Exact addresses, Google Plus Codes, opening hours, verified phone contact & direct navigation links.',
      loc_addr_label: 'Full Address',
      loc_hours_label: 'Opening Hours',
      loc_phone_label: 'Phone / WhatsApp',
      loc_plus_label: 'Plus Code',
      coords_label: 'Food Court GPS:',
      faq_eyebrow: 'Traveler FAQ',
      faq_title: 'Quick answers before you stop',
      footer_about: 'Good Food, Great Mood! NH-79 flagship Food Court & Travel Lounge (Open 24 Hours, Sleeping Pods) and sister SABAN Cafe (Manivilundhan).',
      footer_explore: 'Explore',
      footer_stops: 'Verified Links',
      footer_cafe_link: 'SABAN Cafe (Manivilundhan) ↗',
      footer_jd_link: 'Justdial (4.1★ · 547 ratings) ↗',
      footer_group_book: 'Group & Coach Inquiry',
      footer_visit: 'Contact & Hours',
      footer_note: 'Real menu prices & ratings verified from public listings (Jul 2026)',
      floating_cart_label: 'Order Bag',
      mbar_call: 'Call',
      mbar_dir: 'Directions',
      mbar_bag: 'Bag',
      mbar_menu_bag: 'Menu / Bag',
      cart_title: 'Your Order Bag',
      cart_sub: 'Exact printed SABAN Café ₹ prices',
      cart_empty_title: 'Your order bag is empty',
      cart_empty_desc: 'Browse the 33-item SABAN Café menu and tap "+ Add" to build a WhatsApp order.',
      cart_label_name: 'Your Name',
      cart_label_mode: 'Order Type',
      cart_label_eta: 'Estimated Arrival (ETA)',
      eta_15: '15 mins',
      eta_25: '25 mins',
      eta_45: '45 mins',
      eta_here: 'Already at the lounge',
      mode_dine: 'Dine-In (Self Service)',
      mode_take: 'Express Takeaway',
      cart_subtotal: 'Total (Printed Menu)',
      cart_send_wa: 'Send Order via WhatsApp',
      cart_foot_note: 'Order Here → Pay First → Self Service. Verify WhatsApp confirmation for Food Court pickup.',
      placeholder_tag: 'placeholder',
      toast_added: 'added to bag',
      toast_copied: 'GPS coordinates copied!',
      toast_fill_required: 'Please enter your name, phone number, and ETA.',
      toast_wa_opening: 'Opening WhatsApp with your group inquiry…'
    },
    ta: {
      skip_to_content: 'முக்கிய உள்ளடக்கத்திற்குச் செல்லவும்',
      brand_sub: 'உணவு & ஓய்வகம்',
      nav_bestsellers: 'சிறப்புகள்',
      nav_reviews: 'கருத்து',
      nav_amenities: 'வசதிகள்',
      nav_menu: 'மெனு',
      nav_story: 'கிளைகள்',
      nav_gallery: 'கேலரி',
      nav_groups: 'குழுக்கள்',
      outlets_eyebrow: 'ஒரே கூரையின் கீழ்',
      outlets_title: 'உணவுக் கூடத்தின் கவுண்டர்கள்',
      bestsellers_eyebrow: 'அச்சு மெனு சிறப்புகள்',
      bestsellers_title: 'சபன் கஃபே பெஸ்ட்செல்லர்கள்',
      bestsellers_lead: 'சபன் கஃபேயின் அச்சு மெனுவில் Bestseller எனக் குறிக்கப்பட்ட 4 பிரபல உணவுகள்.',
      strip_rating_label: 'Google மதிப்பீடு',
      rating_fc_count: '34 Google மதிப்புரைகள்',
      rating_cafe_count: '543 Google · 547 Justdial',
      story_photo_cap: 'சேலம்–சென்னை நெடுஞ்சாலையில் ஓய்வக இருக்கைகள்.',
      story_tagline: 'நல்ல உணவு, இனிய மனநிலை! · Taste in High Ways',
      nav_location: 'தொடர்பு',
      nav_faq: 'கேள்விகள்',
      nav_order: 'ஆர்டர்',
      drawer_lang_label: 'மொழி / Language',
      drawer_order_btn: 'ஆர்டர் பையைப் பார்க்க',
      btn_directions: 'வழித்தடம்',
      btn_open_maps: 'Google Maps இல் திறக்க',
      btn_call_now: 'அழைக்க +91 78128 10645',
      btn_whatsapp_short: 'வாட்ஸ்அப்',
      btn_google_reviews: 'Google Maps பக்கம்',
      btn_justdial: 'Justdial பக்கம்',
      btn_copy_coords: 'GPS நகலெடுக்க',
      btn_add: 'சேர்',
      btn_remove: 'நீக்கு',
      hero_badge_stop: 'NH-79 · 24 மணி சேவை · ஸ்லீப்பிங் பாட்ஸ்',
      hero_cta_menu: 'அசல் மெனு (₹)',
      strip_hours_label: 'Food Court நேரம்',
      strip_loc_label: 'நெடுஞ்சாலை முகவரி',
      strip_perk_label: 'இரு SABAN கிளைகள்',
      amenities_eyebrow: 'உறுதிசெய்யப்பட்ட வசதிகள்',
      amenities_title: 'NH-79 பயணிகள் & குடும்பங்களுக்கான நிறுத்தம்',
      amenities_subtitle: 'நல்ல உணவு, இனிய மனநிலை! ஒரே கூரையில் 3 கவுண்டர்கள், இலவச பார்க்கிங் மற்றும் ஸ்லீப்பிங் பாட்ஸ்.',
      menu_eyebrow: 'சரிபார்க்கப்பட்ட அச்சு மெனு',
      menu_title: 'சபன் கஃபே மெனு & துல்லிய விலைகள்',
      menu_subtitle: 'கீழே உள்ள அனைத்து உணவுகள் மற்றும் ₹ விலைகளும் சபன் கஃபேயின் அச்சு மெனுவில் இருந்து (ஜூலை 2026) எடுக்கப்பட்டவை.',
      menu_sample_note: '<strong>சபன் கஃபே</strong> அசல் மெனு விலைகள் (33 தனித்தனி உணவுப் படங்கள்). நாகூர் பிரியாணி, இட்லி இல்லம், ஜூஸ் & சில்லறை விற்பனை விலைகள் கவுண்டரில் கேட்கவும்.',
      view_order_cards: 'ஆர்டர் பார்வை',
      view_full_board: 'மெனு கார்டு (33)',
      btn_print_menu: 'அச்சிடுக',
      board_kicker: 'காட்சி மெனு அட்டை',
      board_order_rule: 'Order Here → Pay First → Self Service',
      board_items_word: 'வகைகள்',
      board_footer_note: 'அனைத்து 33 விலைகளும் சபன் கஃபே அச்சு மெனுவில் இருந்து (ஜூலை 2026). பிற கவுண்டர்கள்: நாகூர் பிரியாணி · இட்லி இல்லம் (7:30–11:30 AM) · ஜூஸ் & சில்லறை விற்பனை.',
      menu_empty: 'இந்தத் தேர்வில் உணவுகள் இல்லை. வேறு வகையைத் தேர்ந்தெடுக்கவும்.',
      filter_veg_only: 'சைவம் மட்டும்',
      diet_veg: 'சைவம்',
      diet_nonveg: 'அசைவம்',
      preorder_title: 'தலைவாசல் வழியே வருகிறீர்களா?',
      preorder_desc: 'டீ, காபி, பர்கர், சாண்ட்விச் அல்லது ஃப்ரைஸை பையில் சேர்த்து +91 78128 10645 எண்ணிற்கு வாட்ஸ்அப் அனுப்புங்கள்.',
      preorder_btn: 'ஆர்டர் பை திறக்க',
      partners_title: 'உணவுக் கூடத்தின் பிற கவுண்டர்கள்',
      partners_note: 'நேரடி விலைகள் கவுண்டரில் மாறுபடும்',
      story_card_kicker: 'Taste in High Ways',
      story_card_val: '4.0 ★ & 4.1 ★',
      story_card_desc: 'NH-79 சாலையில் ~2.30 கி.மீ இடைவெளியில் இரு Google Maps கிளைகள்.',
      story_eyebrow: 'இரண்டு சரிபார்க்கப்பட்ட கிளைகள்',
      story_title: '3 கவுண்டர்கள். 2 நிறுத்தங்கள். ஒரே நம்பகமான பிராண்ட்.',
      story_desc: '24 மணி நேர முதன்மை Food Court (சபன் கஃபே + நாகூர் பிரியாணி + இட்லி இல்லம் + ஸ்லீப்பிங் பாட்ஸ்) அல்லது அருகிலுள்ள மணிவிழுந்தான் SABAN Cafe.',
      story_cta: 'இரு முகவரிகள் & தொடர்பு எண்',
      gallery_eyebrow: 'காட்சி உலா',
      gallery_title: 'உணவு & ஓய்வகத்தின் ஒரு பார்வை',
      gallery_subtitle: 'பெரிதாகப் பார்க்க எந்தப் படத்தையும் தட்டவும். (மாதிரி காட்சிப் படங்கள்.)',
      highlights_eyebrow: 'உண்மையான Google மதிப்புரைகள்',
      highlights_title: 'நெடுஞ்சாலை பயணிகளின் கருத்துகள்',
      highlights_subtitle: 'போலி கருத்துகள் இல்லை — இரு கிளைகளின் பொதுவான Google Maps மதிப்புரைகளின் சுருக்கம்.',
      group_eyebrow: 'குழு & பேருந்து நிறுத்தங்கள்',
      group_title: 'பெரிய குடும்பம் அல்லது பேருந்தில் வருகிறீர்களா?',
      group_subtitle: 'குழு எண்ணிக்கை மற்றும் வரும் நேரத்தை முன்கூட்டியே தெரிவித்தால் தயாராக ஏற்பாடு செய்யலாம்.',
      form_name: 'உங்கள் பெயர்',
      form_phone: 'தொலைபேசி எண்',
      form_size: 'குழு எண்ணிக்கை',
      form_eta: 'வரும் நேரம்',
      form_pref: 'உணவு விருப்பம்',
      form_notes: 'குறிப்புகள் (விருப்பமானால்)',
      size_opt_1: '4–8 பேர் (குடும்ப கார்)',
      size_opt_2: '9–18 பேர் (வேன் / டெம்போ)',
      size_opt_3: '19–35 பேர் (மினி பஸ்)',
      size_opt_4: '36+ பேர் (சுற்றுலாப் பேருந்து)',
      pref_opt_1: 'கலப்பு (சைவம் & அசைவம்)',
      pref_opt_2: 'சைவம் மட்டும்',
      pref_opt_3: 'காபி & ஸ்நாக்ஸ் மட்டும்',
      pref_opt_4: 'பிரியாணி / இட்லி இல்லம்',
      form_submit_btn: 'வாட்ஸ்அப்பில் குழு தகவல் அனுப்ப',
      form_note: '+91 78128 10645 (சபன் கஃபே / குழு தொடர்பு) வாட்ஸ்அப் திறக்கும். Food Court கவுண்டர் இருப்பை உறுதிப்படுத்தவும்.',
      loc_eyebrow: 'முகவரிகள், தொடர்பு & நேரம்',
      loc_title: 'NH-79 இல் இரு SABAN நிறுத்தங்கள்',
      loc_subtitle: 'துல்லியமான முகவரிகள், Plus Codes, நேரங்கள், சரிபார்க்கப்பட்ட எண் மற்றும் வழித்தட இணைப்புகள்.',
      loc_addr_label: 'முழு முகவரி',
      loc_hours_label: 'திறந்திருக்கும் நேரம்',
      loc_phone_label: 'தொலைபேசி / வாட்ஸ்அப்',
      loc_plus_label: 'Plus Code',
      coords_label: 'Food Court GPS:',
      faq_eyebrow: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
      faq_title: 'நிறுத்துவதற்கு முன் விரைவான பதில்கள்',
      footer_about: 'நல்ல உணவு, இனிய மனநிலை! NH-79 Food Court & Travel Lounge (24 மணி நேரம், ஸ்லீப்பிங் பாட்ஸ்) & SABAN Cafe (மணிவிழுந்தான்).',
      footer_explore: 'பார்க்க',
      footer_stops: 'உறுதியான இணைப்புகள்',
      footer_cafe_link: 'SABAN Cafe (மணிவிழுந்தான்) ↗',
      footer_jd_link: 'Justdial (4.1★ · 547 மதிப்பீடுகள்) ↗',
      footer_group_book: 'குழு & பேருந்து விசாரணை',
      footer_visit: 'தொடர்பு & நேரம்',
      footer_note: 'பொதுப் பதிவுகள் & அச்சு மெனுவிலிருந்து சரிபார்க்கப்பட்டது (ஜூலை 2026)',
      floating_cart_label: 'ஆர்டர் பை',
      mbar_call: 'அழைக்க',
      mbar_dir: 'வழித்தடம்',
      mbar_bag: 'பை',
      mbar_menu_bag: 'மெனு / பை',
      cart_title: 'உங்கள் ஆர்டர் பை',
      cart_sub: 'சபன் கஃபே அசல் ₹ விலைகள்',
      cart_empty_title: 'உங்கள் பை காலியாக உள்ளது',
      cart_empty_desc: '33 வகை சபன் கஃபே மெனுவில் "+ சேர்" தட்டி வாட்ஸ்அப் ஆர்டர் தயாரிக்கவும்.',
      cart_label_name: 'உங்கள் பெயர்',
      cart_label_mode: 'ஆர்டர் வகை',
      cart_label_eta: 'வரும் நேரம் (ETA)',
      eta_15: '15 நிமிடங்களில்',
      eta_25: '25 நிமிடங்களில்',
      eta_45: '45 நிமிடங்களில்',
      eta_here: 'ஏற்கனவே வந்துவிட்டோம்',
      mode_dine: 'அமர்ந்து உண்பது (சுய சேவை)',
      mode_take: 'விரைவு பார்சல்',
      cart_subtotal: 'மொத்தம் (அச்சு மெனு)',
      cart_send_wa: 'வாட்ஸ்அப்பில் ஆர்டர் அனுப்ப',
      cart_foot_note: 'Order Here → Pay First → Self Service. Food Court இருப்பை வாட்ஸ்அப்பில் உறுதிப்படுத்தவும்.',
      placeholder_tag: 'மாதிரி எண்',
      toast_added: 'பையில் சேர்க்கப்பட்டது',
      toast_copied: 'GPS ஒருங்கிணைப்புகள் நகலெடுக்கப்பட்டன!',
      toast_fill_required: 'பெயர், தொலைபேசி எண் மற்றும் வரும் நேரத்தை உள்ளிடவும்.',
      toast_wa_opening: 'வாட்ஸ்அப் திறக்கப்படுகிறது…'
    }
  }
};
