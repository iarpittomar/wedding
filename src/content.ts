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
    en: "With the blessings of Arti & Santosh Jaiswal (Lucknow) and Nutan & Vijendra Singh Tomar (Jaipur)",
    hi: "आरती एवं संतोष जायसवाल (लखनऊ) तथा नूतन एवं विजेंद्र सिंह तोमर (जयपुर) के स्नेहपूर्ण आशीर्वाद सहित",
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
      en: "FEBRUARY 14, 2027",
      hi: "१४ फरवरी २०२७",
    },
    calendarFooter: {
      en: "FEBRUARY 14, 2027 · BARAAT 4:00 PM",
      hi: "१४ फरवरी २०२७ · बारात शाम ४:०० बजे",
    },
    year: 2027,
    monthIndex: 1, // 0-indexed: February
    dayNumber: 14,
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
    blessing: "शुभ विवाह",
    prompt: {
      en: "Press the heart to open the invitation",
      hi: "निमंत्रण खोलने के लिए हृदय को स्पर्श करें",
    },
  },

  hero: {
    lead: {
      en: "We are getting married",
      hi: "हम परिणय सूत्र में बंधने जा रहे हैं",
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
        fallbackSrc: "/art/booth-1.jpg",
        alt: "Diliksha and Arpit smiling together",
      },
      {
        src: "/photos/strip-2.jpg",
        fallbackSrc: "/art/booth-2.jpg",
        alt: "Diliksha and Arpit candid portrait",
      },
      {
        src: "/photos/strip-3.jpg",
        fallbackSrc: "/art/booth-3.jpg",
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
        title: { en: "Haldi", hi: "हल्दी" },
        detail: {
          en: "Marigold petals & courtyard blessings",
          hi: "गेंदे के फूल और आँगन में मंगल आशीर्वाद",
        },
      },
      {
        id: "sangeet",
        icon: "sangeet",
        time: { en: "13 Feb · 7 PM", hi: "१३ फर · शाम ७ बजे" },
        title: { en: "Sangeet", hi: "संगीत संध्या" },
        detail: {
          en: "Music, family dances & lantern-lit revelry",
          hi: "नृत्य, संगीत और दीपों के बीच उत्सव",
        },
      },
      {
        id: "mehndi",
        icon: "mehndi",
        time: { en: "13 Feb · 5 PM", hi: "१२ फर · शाम ५ बजे" },
        title: { en: "Chuda Ceremony", hi: "मेहंदी" },
        detail: {
          en: "Henna artistry, folk songs & twilight tea",
          hi: "मेहंदी की रस्म, लोकगीत और साँझ की चाय",
        },
      },
      {
        id: "vivah",
        icon: "vivah",
        time: { en: "14 Feb · 4 PM", hi: "१४ फर · शाम ४ बजे" },
        title: { en: "Baraat & Vivah", hi: "बारात एवं विवाह" },
        detail: {
          en: "Royal procession & sacred pheras at dusk",
          hi: "शाही बारात और गोधूलि वेला में सात फेरे",
        },
      },
      {
        id: "reception",
        icon: "reception",
        time: { en: "14 Feb · 8 PM", hi: "१४ फर · रात ८ बजे" },
        title: { en: "Reception", hi: "स्वागत समारोह" },
        detail: {
          en: "Grand dinner & dancing under the stars",
          hi: "तारों के नीचे शाही भोज और उत्सव",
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
    style: {
      en: "Jaipur Royal · Heritage Festive",
      hi: "जयपुर शाही · पारंपरिक परिधान",
    },
    body: {
      en: "Sherwani, bandhgala, or tailored formal suit for gentlemen. Saree, lehenga, or evening gown for ladies. Embrace our palette of royal maroon, rose blush, and warm antique gold.",
      hi: "सज्जनों के लिए शेरवानी, बंदगला या फॉर्मल सूट। देवियों के लिए साड़ी, लहंगा या एलिगेंट गाउन। शाही मैरून, गुलाबी और सुनहरे रंगों के साथ उत्सव में चार चाँद लगाएँ।",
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
    subtitle: {
      en: "We would be happy to share this day together.",
      hi: "आपकी स्नेहिल उपस्थिति से यह पावन दिन पूर्ण होगा।",
    },
    credit: {
      en: "Crafted for Diliksha & Arpit · Jaipur",
      hi: "दिलिक्षा एवं अर्पित · जयपुर",
    },
    backToTop: {
      en: "Back to the top",
      hi: "शीर्ष पर लौटें",
    },
  },
} as const;

export type EventId = (typeof content.program.items)[number]["id"];
