export type Lang = "en" | "hi";

export type Side = "bride" | "groom";

export type ScheduleIconId =
  | "haldi"
  | "mehndi"
  | "sangeet"
  | "vivah"
  | "reception";

export type ScheduleItem = {
  id: ScheduleIconId;
  time: { en: string; hi: string };
  title: { en: string; hi: string };
  detail: { en: string; hi: string };
  icon: ScheduleIconId;
};

export type PhotoStripFrame = {
  src: string;
  fallbackSrc: string;
  alt: string;
};

export const content = {
  couple: {
    bride: {
      first: "Diliksha",
      last: "Jaiswal",
      full: "Diliksha Jaiswal",
      hindi: "दिलिक्षा",
    },
    groom: {
      first: "Arpit",
      last: "Tomar",
      full: "Arpit Tomar",
      hindi: "अर्पित",
    },
    display: {
      en: "Diliksha & Arpit",
      hi: "दिलिक्षा एवं अर्पित",
    },
    monogram: ["D", "A"] as const,
  },

  families: {
    en: "WITH THE BLESSINGS OF OUR FAMILIES",
    hi: "हमारे परिवार के स्नेहपूर्ण आशीर्वाद सहित",
  },

  date: {
    iso: "2027-02-14",
    stripStamp: "14/02/2027",
    slotReels: ["14", "FEB", "27"] as const,
    slotAriaLabel: {
      en: "The reels read February 14, 2027",
      hi: "१४ फरवरी २०२७",
    },
    fullUpper: {
      en: "FEBRUARY, 2027",
      hi: "१४ फरवरी २०२७",
    },
    calendarFooter: {
      en: "FEBRUARY 14, 2027 · BARAAT 4:00 PM",
      hi: "१४ फरवरी २०२७ · बारात शाम ४:०० बजे",
    },
    year: 2027,
    monthIndex: 1, // 0-indexed: February
    dayNumber: [13, 14],
  },

  venue: {
    name: {
      en: "Caleum Athrava Palace",
      hi: "कैलेम अथर्व पैलेस",
    },
    city: {
      en: "Jaipur, Rajasthan",
      hi: "जयपुर, राजस्थान",
    },
    description: {
      en: "A sunlit heritage palace in Jaipur framed by carved sandstone arches, blooming rose courtyards, and timeless royal grace.",
      hi: "जयपुर के तराशे हुए बलुआ पत्थर के मेहराबों, खिलते गुलाब आँगनों और शाही आभा से सजा एक भव्य विरासत महल।",
    },
    parkingNote: {
      en: "Valet parking is available at the main palace courtyard.",
      hi: "मुख्य महल प्रांगण पर वैले पार्किंग की सुविधा उपलब्ध है।",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Caleum+Athrava+Palace+Jaipur",
  },

  header: {
    brand: "D & A",
    musicLabel: { en: "Music", hi: "संगीत" },
    langToggle: { en: "EN", hi: "हिं" },
  },

  audio: {
    /** Drop your MP3 file at public/audio/wedding-song.mp3 (or change this path). */
    customTrackSrc: "/audio/wedding-song.mp3",
    volume: 0.45,
  },

  gate: {
    blessing: "॥ श्री गणेशाय नमः ॥",
    tapToReveal: {
      en: "Tap to Reveal",
      hi: "खोलने के लिए स्पर्श करें",
    },
    prompt: {
      en: "Tap the Ganesh mohar to reveal the invitation",
      hi: "निमंत्रण खोलने के लिए गणेश मोहर स्पर्श करें",
    },
    inviteLine1: {
      en: "The Jaiswal and Tomar family",
      hi: "जायसवाल एवं तोमर परिवार",
    },
    inviteLine2: {
      en: "invite you to celebrate the wedding of",
      hi: "आपको सस्नेह आमंत्रित करते हैं शुभ विवाह में",
    },
    cardDate: "14 · 02 · 2027",
  },

  hero: {
    lead: {
      en: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। ",
      hi: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।",
    },
    lead2: {
      en: "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥",
      hi: "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥",
    },
    scrollDown: {
      en: "Scroll down",
      hi: "नीचे स्क्रॉल करें",
    },
    /**
     * Drop your real couple photos into public/photos/strip-1.jpg, strip-2.jpg, strip-3.jpg
     * to automatically replace the default editorial frames.
     */
    stripFrames: [
      {
        src: "/photos/strip-1.jpg",
        fallbackSrc: "/art/booth-7.jpg",
        alt: "Diliksha and Arpit smiling together",
      },
      {
        src: "/photos/strip-2.jpg",
        fallbackSrc: "/art/closing3.jpg",
        alt: "Diliksha and Arpit candid portrait",
      },
      {
        src: "/photos/strip-3.jpg",
        fallbackSrc: "/art/booth-9.jpg",
        alt: "Diliksha and Arpit together",
      },
    ] satisfies PhotoStripFrame[],
  },

  letter: {
    greeting: {
      en: "Dear guest !",
      hi: "प्रिय अतिथि !",
    },
    body: {
      en: "We are delighted to invite you to share one of the most cherished chapters of our lives in Jaipur. Your presence, warmth, and blessings will make our celebration truly unforgettable.",
      hi: "जयपुर में हमारे जीवन के सबसे पावन और आनंदमय अध्याय के साक्षी बनने के लिए हम आपको सस्नेह आमंत्रित करते हैं। आपकी उपस्थिति और आशीर्वाद हमारे उत्सव को अविस्मरणीय बनाएंगे।",
    },
  },

  saveDate: {
    lead: {
      en: "Our Wedding Day",
      hi: "हमारा शुभ विवाह दिवस",
    },
    title: {
      en: "Save the Date",
      hi: "तिथि सहेजें",
    },
    spinHint: {
      en: "Tap the slot lever",
      hi: "हैंडल घुमाएँ",
    },
    calendarButton: {
      en: "Calendar",
      hi: "कैलेंडर",
    },
    addToCalendar: {
      en: "Add to calendar (.ics)",
      hi: "कैलेंडर में जोड़ें (.ics)",
    },
    dayHeartAria: {
      en: "Add 14 February 2027 to your calendar",
      hi: "१४ फरवरी २०२७ कैलेंडर में जोड़ें",
    },
    calendarAdded: {
      en: "Calendar invite downloaded",
      hi: "कैलेंडर आमंत्रण डाउनलोड हो गया",
    },
    envelope: {
      open: {
        en: "Open the envelope",
        hi: "लिफ़ाफ़ा खोलें",
      },
      close: {
        en: "Close the envelope",
        hi: "लिफ़ाफ़ा बंद करें",
      },
      hint: {
        en: "Tap the wax seal to open our keepsake date card",
        hi: "तिथि कार्ड देखने के लिए मोहर स्पर्श करें",
      },
      cardDay: "14",
      cardMonth: {
        en: "February 2027",
        hi: "फरवरी २०२७",
      },
      cardMeta: {
        en: "Sunday · Baraat 4:00 PM",
        hi: "रविवार · बारात शाम ४:०० बजे",
      },
      cardVenue: {
        en: "Caleum Athrava Palace · Jaipur",
        hi: "कैलेम अथर्व पैलेस · जयपुर",
      },
    },
  },

  countdown: {
    targetIso: "2027-02-14T14:00:00+05:30",
    lead: {
      en: "Counting every moment",
      hi: "हर पल की प्रतीक्षा",
    },
    title: {
      en: "Until the vows",
      hi: "शुभ विवाह तक",
    },
    ariaLabel: {
      en: "Countdown to Diliksha and Arpit's wedding ceremony",
      hi: "दिलिक्षा और अर्पित के विवाह समारोह की उलटी गिनती",
    },
    units: {
      days: { en: "Days", hi: "दिन" },
      hours: { en: "Hours", hi: "घंटे" },
      minutes: { en: "Mins", hi: "मिनट" },
      seconds: { en: "Secs", hi: "सेकंड" },
    },
    meta: {
      en: "14 February 2027 · 2:00 PM IST · Jaipur",
      hi: "१४ फरवरी २०२७ · दोपहर २:०० बजे · जयपुर",
    },
    arrived: {
      en: "The day is finally here — let the celebrations begin!",
      hi: "शुभ दिन आ गया — आइए उत्सव आरंभ करें!",
    },
  },

  celebrationCover: {
    eyebrow: {
      en: "Painted in sunshine",
      hi: "धूप में सजी यादें",
    },
    title: {
      en: "Before forever begins",
      hi: "हमेशा के बंधन से पहले",
    },
    body: {
      en: "Turmeric on our cheeks, henna on our hands, and every favorite person gathered close.",
      hi: "गालों पर हल्दी, हाथों में मेहंदी, और हर अज़ीज़ अपना करीब।",
    },
    cta: {
      en: "Swipe through our celebrations below",
      hi: "नीचे हमारे उत्सवों की झलक देखें",
    },
    imageAlt: {
      en: "Diliksha and Arpit on a grand staircase in black-and-white portrait",
      hi: "भव्य सीढ़ियों पर दिलिक्षा और अर्पित का श्याम-श्वेत चित्र",
    },
  },

  program: {
    title: {
      en: "Schedule of the celebrations",
      hi: "उत्सव की रूपरेखा",
    },
    items: [
      {
        id: "haldi",
        icon: "haldi",
        time: { en: "13 Feb · 11 AM", hi: "13 फर · सुबह ११ बजे" },
        title: { en: "Mela de Amor", hi: "हल्दी" },
        detail: {
          en: "Blooming affair of colors, flowers and fun.",
          hi: "गेंदे के फूल और आँगन में मंगल आशीर्वाद",
        },
      },
      {
        id: "sangeet",
        icon: "sangeet",
        time: { en: "13 Feb · 7 PM", hi: "१३ फर · शाम ७ बजे" },
        title: { en: "The Bollywood Affair", hi: "संगीत संध्या" },
        detail: {
          en: "Where every moment deserves a spotlight.",
          hi: "नृत्य, संगीत और दीपों के बीच उत्सव",
        },
      },
      {
        id: "mehndi",
        icon: "mehndi",
        time: { en: "14 Feb · 10 AM", hi: "१४ फर · सुबह १० बजे" },
        title: { en: "Kalira & Co.", hi: "कलिरा उत्सव" },
        detail: {
          en: "Beauty of Chooda and blessings of Kalira.",
          hi: "चूड़ा की सुंदरता और कलिरा के आशीर्वाद",
        },
      },
      {
        id: "vivah",
        icon: "vivah",
        time: { en: "14 Feb · 2 PM", hi: "१४ फर · दोपहर २ बजे" },
        title: { en: "The Valentine Vows", hi: "बारात एवं विवाह" },
        detail: {
          en: "A love story sealed with sacred vows.",
          hi: "शाही बारात और सात फेरे",
        },
      },
    ] satisfies ScheduleItem[],
  },

  location: {
    lead: { en: "Where?", hi: "स्थान" },
    title: { en: "Location", hi: "समारोह स्थल" },
    cta: { en: "Get directions", hi: "दिशा-निर्देश देखें" },
    sheetTitle: { en: "Find us", hi: "समारोह स्थल" },
    openMaps: { en: "Open in Google Maps", hi: "गूगल मैप्स में खोलें" },
  },

  dressCode: {
    lead: { en: "What to wear", hi: "परिधान" },
    title: { en: "Dress code", hi: "वेशभूषा" },
    switchHint: {
      en: "Toggle a ceremony below to explore its palette & attire",
      hi: "रंग और परिधान देखने के लिए किसी भी समारोह का बटन चालू करें",
    },
    emptyHint: {
      en: "Turn on a ceremony switch above to view outfit inspiration.",
      hi: "परिधान सुझाव देखने के लिए ऊपर कोई भी समारोह चुनें।",
    },
    style: {
      en: "Jaipur Royal · Heritage Festive",
      hi: "जयपुर शाही · पारंपरिक परिधान",
    },
    body: {
      en: "Sherwani, bandhgala, or tailored formal suit for gentlemen. Saree, lehenga, or evening gown for ladies. Embrace our palette of royal maroon, rose blush, and warm antique gold.",
      hi: "सज्जनों के लिए शेरवानी, बंदगला या फॉर्मल सूट। देवियों के लिए साड़ी, लहंगा या एलिगेंट गाउन। शाही मैरून, गुलाबी और सुनहरे रंगों के साथ उत्सव में चार चाँद लगाएँ।",
    },
    themes: [
      {
        id: "haldi" as const,
        label: { en: "Haldi", hi: "हल्दी" },
        eventTag: {
          en: "13 Feb · 11 AM · Mela de Amor",
          hi: "१३ फर · सुबह ११ बजे · हल्दी",
        },
        style: {
          en: "Shades of sunshine",
          hi: "धूप के रंगों के साथ उत्सव",
        },
        body: {
          en: "Bring the mela to life with shades of Yellow, Orange, and Pink. Think playful outfits that bring the carnival sprit to life.",
          hi: "पीला, नारंगी और गुलाबी रंगों के साथ हल्दी को जीवंत बनाएं। उत्सव के रंग बिखेरने के लिए जीवंत कुर्ते, हल्के लिनेन सेट या फूलों वाली साड़ी और लहंगे सोचें।",
        },
        palette: [
          { hex: "#f08030", label: { en: "Orange", hi: "नारंगी" } },
          { hex: "#f5cb42", label: { en: "Yellow", hi: "पीला" } },
          { hex: "#ea7f9e", label: { en: "Pink", hi: "गुलाबी" } },
        ],
      },
      {
        id: "sangeet" as const,
        label: { en: "Sangeet", hi: "संगीत" },
        eventTag: {
          en: "13 Feb · 7 PM · The Bollywood Affair",
          hi: "१३ फर · शाम ७ बजे · संगीत संध्या",
        },
        style: {
          en: "Blingy Night",
          hi: "झिलमिल रात का उत्सव",
        },
        body: {
          en: "Bring your bollywood star energy! Think Sequins, Metallic, and Shimmery outfits. Time to shine on the dance floor!",
          hi: "बॉलीवुड स्टार ऊर्जा लें! सीक्विन, मिरर-वर्क और शिमरी कुर्ते सोचें। डांस फ्लोर पर चमक लाएं!",
        },
        palette: [
          { hex: "#e8c87a", label: { en: "Shimmery", hi: "शिमरी" } },
          { hex: "#1d2230", label: { en: "Metallic", hi: "मेटलिक" } },
          { hex: "#cfd4df", label: { en: "Sequins", hi: "सीक्विन्स" } },
        ],
      },
      {
        id: "vivah" as const,
        label: { en: "Fere / Vivah", hi: "फेरे / विवाह" },
        eventTag: {
          en: "14 Feb · 2 PM · The Valentine Vows",
          hi: "१४ फर · दोपहर २ बजे · विवाह",
        },
        style: {
          en: "Touch of royalty",
          hi: "रॉयल्टी का स्पर्श",
        },
        body: {
          en: "Dress in timeless shades of Off-white, Beige, and Soft Sage Green. Think graceful Indian silhouettes and a hint of royal charm for a celebration of love.",
          hi: "ऑफ-व्हाइट, बेज और सॉफ्ट सेज ग्रीन रंगों के साथ उत्सव में चार चाँद लगाएँ। उत्सव में प्राचीन शाही आकार और रॉयल्टी चार्ज के साथ उत्सव में चार चाँद लगाएँ।",
        },
        palette: [
          { hex: "#F5F2E9", label: { en: "Off White", hi: "ऑफ व्हाइट" } },
          { hex: "#DCCBB5", label: { en: "Beige", hi: "बेज" } },
          { hex: "#B7C5AD", label: { en: "Sage Green", hi: "सेज ग्रीन" } },
        ],
      },
    ],
    inspiration: {
      en: "A little inspiration for our evening together.",
      hi: "हमारी उत्सव संध्या के लिए कुछ प्रेरणा।",
    },
    arrivalNote: {
      en: "Kindly follow the theme",
      hi: "कृपया बारात से ३० मिनट पूर्व पधारें।",
    },
  },

  rsvp: {
    title: {
      en: "Confirm your attendance",
      hi: "अपनी उपस्थिति दर्ज करें",
    },
    lead: {
      en: "Please let us know if you can join us in Jaipur.",
      hi: "कृपया हमें बताएं कि आप जयपुर में पधार सकेंगे या नहीं।",
    },
    nameLabel: {
      en: "Your first and last name",
      hi: "आपका पूरा नाम",
    },
    namePlaceholder: {
      en: "Aarav Mehta",
      hi: "आरव मेहता",
    },
    attendingLabel: {
      en: "Will you be able to come?",
      hi: "क्या आप पधार सकेंगे?",
    },
    yesLabel: {
      en: "Yes, with pleasure!",
      hi: "जी हाँ, सहर्ष!",
    },
    noLabel: {
      en: "Unfortunately, I can't.",
      hi: "क्षमा करें, असमर्थ हूँ।",
    },
    sideLabel: {
      en: "Whose side are you joining?",
      hi: "आप किस पक्ष से हैं?",
    },
    sides: [
      {
        id: "bride" as Side,
        label: { en: "Diliksha's family & friends", hi: "वधू पक्ष (दिलिक्षा)" },
      },
      {
        id: "groom" as Side,
        label: { en: "Arpit's family & friends", hi: "वर पक्ष (अर्पित)" },
      },
    ],
    guestsLabel: {
      en: "Number of guests",
      hi: "अतिथियों की संख्या",
    },
    messageLabel: {
      en: "Message or blessing (optional)",
      hi: "शुभकामना संदेश (ऐच्छिक)",
    },
    messagePlaceholder: {
      en: "Leave a warm note for Diliksha & Arpit...",
      hi: "दिलिक्षा और अर्पित के लिए शुभकामना लिखें...",
    },
    submit: {
      en: "Send",
      hi: "भेजें",
    },
    confirmedTitle: {
      en: "We've received your reply!",
      hi: "आपकी सूचना प्राप्त हुई!",
    },
    confirmedYes: {
      en: "Thank you, {name}. We cannot wait to celebrate with you at Caleum Athrava Palace.",
      hi: "धन्यवाद, {name}। कैलेम अथर्व पैलेस में आपके स्वागत की प्रतीक्षा रहेगी।",
    },
    confirmedNo: {
      en: "Thank you for letting us know, {name}. We will miss you dearly in Jaipur.",
      hi: "सूचित करने के लिए धन्यवाद, {name}। हम जयपुर में आपकी कमी महसूस करेंगे।",
    },
    editReply: {
      en: "Change your reply",
      hi: "उत्तर बदलें",
    },
  },

  closing: {
    eyebrow: {
      en: "Until we meet, with all our love",
      hi: "तब तक, ढेर सारे स्नेह सहित",
    },
    scratchPrompt: {
      en: "Scratch to reveal our hashtag",
      hi: "देखने के लिए स्क्रैच करें",
    },
    revealAction: {
      en: "Reveal keepsake",
      hi: "चित्र देखें",
    },
    revealedCaption: {
      en: "#ArpitKiDilKiIksha",
      hi: "#अर्पितकिदिलकिइक्षा",
    },
    subtitle: {
      en: "We can't wait to celebrate with you!",
      hi: "हम आपके साथ उत्सव करने के लिए उत्साही हैं",
    },
    credit: {
      en: "Diliksha & Arpit · Jaipur",
      hi: "दिलिक्षा एवं अर्पित · जयपुर",
    },
    backToTop: {
      en: "Back to the top",
      hi: "शीर्ष पर लौटें",
    },
  },
} as const;

export type EventId = (typeof content.program.items)[number]["id"];
