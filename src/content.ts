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
  style?: { scale?: number };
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
    hi: "दोनों परिवारों के प्यार और आशीर्वाद के साथ",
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
      hi: "फरवरी २०२७",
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
      en: "Inspired by the royal heritage of Rajasthan, It reflects the grandeur of Rajputana architecture and vibrant Rajasthani culture.",
      hi: "जयपुर का एक प्यारा शाही महल — जहाँ हर कोने में सुकून, खिलते फूल और खूबसूरत माहौल है।",
    },
    parkingNote: {
      en: "Valet parking is available at the main palace courtyard.",
      hi: "मेन गेट पर वैले पार्किंग की सुविधा है।",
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
    /** Drop your audio file at public/audio/wedding-song.m4a (or change this path). */
    customTrackSrc: "/audio/wedding-song.m4a",
    volume: 0.45,
  },

  gate: {
    blessing: "॥ श्री गणेशाय नमः ॥",
    tapToReveal: {
      en: "Tap to Reveal",
      hi: "खोलने के लिए टैप करें",
    },
    prompt: {
      en: "Tap the Ganesh mohar to reveal the invitation",
      hi: "कार्ड खोलने के लिए गणेश मोहर पर टैप करें",
    },
    inviteLine1: {
      en: "The Jaiswal and Tomar family",
      hi: "जायसवाल और तोमर परिवार",
    },
    inviteLine2: {
      en: "invite you to celebrate the wedding of",
      hi: "आपको हमारी शादी में दिल से बुला रहे हैं",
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
        fallbackSrc: "/art/booth-11.jpg",
        alt: "Diliksha and Arpit smiling together",
        style: { scale: 1.4 },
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
      en: "Khamma Ghani Sa!",
      hi: "खम्मा घणी सा।,",
    },
    body: {
      en: "Get ready for a celebration full of royal charm, Bollywood drama, endless dancing and unforgettable memories. Bring your festive spirit and leave your worries behind. The celebrations won’t be complete without you!",
      hi: "तैयार हो जाइए शाही अंदाज़, बॉलीवुड के तड़के, ढेर सारे नाच-गाने और यादगार पलों से भरे जश्न के लिए! अपने साथ खुशियाँ और मस्ती लेकर आइए। आपके बिना ये जश्न अधूरा रहेगा! ",
    },
  },

  coupleSection: {
    lead: {
      en: "Story",
      hi: "कहानी",
    },
    title: {
      en: "Two Worlds, One Story",
      hi: "दो अलग दुनिया, एक खूबसूरत कहानी",
    },
    bride: {
      role: { en: "Meet the Bride", hi: "दुल्हन" },
      name: { en: "Diliksha Jaiswal", hi: "दिलिक्षा जायसवाल" },
      tagline: {
        en: "Design Team Lead | Creative Soul",
        hi: "डिज़ाइन टीम लीड | रचनात्मक मिज़ाज",
      },
      bio: {
        en: "A fashion enthusiast with an eye for all things beautiful, a love for celebrations and a personality that’s always a little extra. She loves turning ordinary moments into special memories and believes life should always have a touch of colour and creativity.",
        hi: "रंगों से प्यार, खूबसूरती की परख और हर छोटी-बड़ी खुशी को जश्न बना देने का हुनर। अपने अंदाज़ में जीने वाली, सपनों को सजाने वाली और ज़िंदगी में थोड़ी सी चमक और ढेर सारी खुशियाँ जोड़ने वाली।",
      },
      /** Drop a solo portrait at public/photos/bride.jpg to replace the auto-cropped photo */
      photoSrc: "/photos/bride.png",
      fallbackSrc: "/art/bride-2.jpg",
      alt: { en: "Diliksha Jaiswal", hi: "दिलिक्षा जायसवाल" },
    },
    groom: {
      role: { en: "Meet the Groom", hi: "दूल्हा" },
      name: { en: "Arpit Singh Tomar", hi: "अर्पित सिंह तोमर" },
      tagline: {
        en: "Principal Software Engineer | The Problem Solver",
        hi: "प्रिंसिपल सॉफ्टवेयर इंजीनियर | सुलझे हुए ख़यालों वाले",
      },
      bio: {
        en: "A techie by profession, a simple soul by nature. Grounded, easygoing and someone who likes to keep things sorted. While he spends his days solving complex problems with code, he’s found his favourite constant in her.",
        hi: "पेशे से तकनीक की दुनिया का हिस्सा, मगर दिल से बेहद सरल। अपने उसूलों से जुड़े, सादगी पसंद और हर उलझन को सुलझाने का हुनर रखने वाले। शायद इसीलिए ज़िंदगी ने भी इनके हिस्से में एक ऐसी कहानी लिखी, जिसे सुलझाने की नहीं, बस निभाने की ज़रूरत है।",
      },
      /** Drop a solo portrait at public/photos/groom.jpg to replace the auto-cropped photo */
      photoSrc: "/photos/groom.jpg",
      fallbackSrc: "/art/groom.jpg",
      alt: { en: "Arpit Singh Tomar", hi: "अर्पित सिंह तोमर" },
    },
    us: {
      title: {
        en: "And Then...",
        hi: "और फिर…",
      },
      body1: {
        en: "Different personalities, different worlds, and one beautiful story. What started as a chance connection turned into six years of friendship, laughter, love and togetherness.",
        hi: "दो अलग मिज़ाज, दो अलग दुनिया और एक रिश्ता, जिसने धीरे-धीरे अपनी खूबसूरत जगह बना ली।",
      },
      body2: {
        en: "",
        hi: "एक मुलाकात से शुरू हुआ सफ़र, दोस्ती, शरारतों, हँसी और अनगिनत यादों के साथ छह सालों में इतना ख़ास बन गया कि अब इसे उम्रभर का नाम देने की बारी है।",
      },
      closing: {
        en: "Now, we’re all set to turn this love story into a forever celebration!",
        hi: "अब समय आ गया है इस प्रेम कहानी को सदा के उत्सव में बदलने का।",
      },
    },
  },

  saveDate: {
    lead: {
      en: "Wedding Day",
      hi: "शादी का दिन",
    },
    title: {
      en: "Save the Date",
      hi: "तारीख नोट कर लीजिए",
    },
    spinHint: {
      en: "Tap the slot lever",
      hi: "हैंडल घुमाकर देखें",
    },
    calendarButton: {
      en: "Calendar",
      hi: "कैलेंडर",
    },
    addToCalendar: {
      en: "Add to calendar (.ics)",
      hi: "कैलेंडर में सेव करें (.ics)",
    },
    dayHeartAria: {
      en: "Add 14 February 2027 to your calendar",
      hi: "१४ फरवरी २०२७ को कैलेंडर में सेव करें",
    },
    calendarAdded: {
      en: "Calendar invite downloaded",
      hi: "कैलेंडर में सेव हो गया",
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
        hi: "तारीख देखने के लिए मोहर पर टैप करें",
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
      hi: "इंतज़ार की घड़ियाँ",
    },
    title: {
      en: "Until the vows",
      hi: "बस कुछ ही दिन बाकी",
    },
    ariaLabel: {
      en: "Countdown to Diliksha and Arpit's wedding ceremony",
      hi: "दिलिक्षा और अर्पित की शादी का काउंटडाउन",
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
      hi: "आखिर वो दिन आ ही गया — चलिए जश्न मनाते हैं!",
    },
  },

  celebrationCover: {
    eyebrow: {
      en: "Painted in sunshine",
      hi: "धूप और खुशियों के रंग",
    },
    title: {
      en: "Before forever begins",
      hi: "नई शुरुआत से पहले",
    },
    body: {
      en: "Turmeric on our cheeks, henna on our hands, and every favorite person gathered close.",
      hi: "गालों पर हल्दी, हाथों में मेहंदी, और हर अपना बिल्कुल पास।",
    },
    cta: {
      en: "Swipe through our celebrations below",
      hi: "नीचे देखिए सारे कार्यक्रम",
    },
    imageAlt: {
      en: "Diliksha and Arpit on a grand staircase in black-and-white portrait",
      hi: "सीढ़ियों पर दिलिक्षा और अर्पित की प्यारी तस्वीर",
    },
  },

  program: {
    title: {
      en: "Schedule of the celebrations",
      hi: "शादी के कार्यक्रम",
    },
    items: [
      {
        id: "haldi",
        icon: "haldi",
        time: { en: "13 Feb · 11 AM", hi: "१३ फर · सुबह ११ बजे" },
        title: { en: "Mela de Amor", hi: "हल्दी का मेला" },
        detail: {
          en: "Blooming affair of colors, flowers and fun.",
          hi: "फूल, रंग, मस्ती और ढेर सारा प्यार।",
        },
      },
      {
        id: "sangeet",
        icon: "sangeet",
        time: { en: "13 Feb · 7 PM", hi: "१३ फर · शाम ७ बजे" },
        title: { en: "The Bollywood Affair", hi: "संगीत नाइट" },
        detail: {
          en: "Where every moment deserves a spotlight.",
          hi: "बॉलीवुड गाने, धमाकेदार डांस और मस्त शाम।",
        },
      },
      {
        id: "mehndi",
        icon: "mehndi",
        time: { en: "14 Feb · 10 AM", hi: "१४ फर · सुबह १० बजे" },
        title: { en: "Kalira & Co.", hi: "चूड़ा और कलिरा" },
        detail: {
          en: "Beauty of Chooda and blessings of Kalira.",
          hi: "प्यारी रस्में, हँसी-खुशी और बड़ों का आशीर्वाद।",
        },
      },
      {
        id: "vivah",
        icon: "vivah",
        time: { en: "14 Feb · 2 PM", hi: "१४ फर · दोपहर २ बजे" },
        title: { en: "The Valentine Vows", hi: "फेरे और शादी" },
        detail: {
          en: "A love story sealed with sacred vows.",
          hi: "सात फेरों के साथ एक खूबसूरत नई शुरुआत।",
        },
      },
    ] satisfies ScheduleItem[],
  },

  location: {
    lead: { en: "Where?", hi: "कहाँ मिलना है?" },
    title: { en: "Location", hi: "जगह का पता" },
    cta: { en: "Get directions", hi: "रास्ता देखें" },
    sheetTitle: { en: "Find us", hi: "यहाँ पधारिए" },
    openMaps: { en: "Open in Google Maps", hi: "गूगल मैप्स में खोलें" },
  },

  dressCode: {
    lead: { en: "What to wear", hi: "क्या पहनकर आएँ" },
    title: { en: "Dress code", hi: "ड्रेस कोड" },
    switchHint: {
      en: "Toggle a ceremony below to explore its palette & attire",
      hi: "हर कार्यक्रम के रंग और कपड़े देखने के लिए बटन ऑन करें",
    },
    emptyHint: {
      en: "Turn on a ceremony switch above to view outfit inspiration.",
      hi: "ऊपर किसी भी कार्यक्रम पर टैप करके ड्रेस कोड देखें।",
    },
    style: {
      en: "Jaipur Royal · Heritage Festive",
      hi: "जयपुर रॉयल · खास पारंपरिक अंदाज़",
    },
    body: {
      en: "Sherwani, bandhgala, or tailored formal suit for gentlemen. Saree, lehenga, or evening gown for ladies. Embrace our palette of royal maroon, rose blush, and warm antique gold.",
      hi: "लड़कों के लिए शेरवानी, बंदगला या सूट। लड़कियों के लिए साड़ी, लहंगा या गाउन। अपने पसंदीदा रंगों के साथ इस दिन को और भी खास बनाएँ।",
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
          hi: "धूप जैसे खिले रंग",
        },
        body: {
          en: "Bring the mela to life with shades of Yellow, Orange, and Pink. Think playful outfits that bring the carnival sprit to life.",
          hi: "पीला, नारंगी या गुलाबी — कुछ भी हल्का, रंगीन और मज़ेदार पहनें ताकि हल्दी का माहौल और भी खिल उठे।",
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
          hi: "१३ फर · शाम ७ बजे · संगीत नाइट",
        },
        style: {
          en: "Blingy Night",
          hi: "चमचमाती शाम",
        },
        body: {
          en: "Bring your bollywood star energy! Think Sequins, Metallic, and Shimmery outfits. Time to shine on the dance floor!",
          hi: "बॉलीवुड स्टार वाला अंदाज़ दिखाइए! सीक्विन, शिमर या चमकदार कपड़े पहनिए — आज की रात डांस फ्लोर पर छा जाना है।",
        },
        palette: [
          { hex: "#e8c87a", label: { en: "Shimmery", hi: "शिमरी" } },
          { hex: "#1d2230", label: { en: "Metallic", hi: "मेटैलिक" } },
          { hex: "#cfd4df", label: { en: "Sequins", hi: "सीक्विन" } },
        ],
      },
      {
        id: "vivah" as const,
        label: { en: "Wedding", hi: "शादी" },
        eventTag: {
          en: "14 Feb · 2 PM · The Valentine Vows",
          hi: "१४ फर · दोपहर २ बजे · शादी",
        },
        style: {
          en: "Touch of royalty",
          hi: "सादगी में शाही अंदाज़",
        },
        body: {
          en: "Dress in timeless shades of Off-white, Beige, and Soft Sage Green. Think graceful Indian silhouettes and a hint of royal charm for a celebration of love.",
          hi: "ऑफ-व्हाइट, बेज या हल्के सेज ग्रीन रंग पहनिए। कुछ प्यारा पारंपरिक और एलिगेंट जो इस खास दिन को और खूबसूरत बना दे।",
        },
        palette: [
          { hex: "#F5F2E9", label: { en: "Off White", hi: "ऑफ-व्हाइट" } },
          { hex: "#DCCBB5", label: { en: "Beige", hi: "बेज" } },
          { hex: "#B7C5AD", label: { en: "Sage Green", hi: "सेज ग्रीन" } },
        ],
      },
    ],
    inspiration: {
      en: "Let each celebration have its own look and feel.",
      hi: "हर कार्यक्रम के लिए अपना अंदाज़ दिखाएँ।",
    },
    arrivalNote: {
      en: "Kindly follow the theme",
      hi: "प्यार से रिक्वेस्ट है कि थीम को फॉलो करें।",
    },
  },

  rsvp: {
    /**
     * Paste your deployed Google Apps Script Web App URL here
     * (or set VITE_RSVP_SHEET_URL in Netlify environment variables).
     * See google-sheet-rsvp.gs for the 2-minute setup script.
     */
    sheetWebhookUrl:
      "https://script.google.com/macros/s/AKfycbxWsioQVZENpD7I_3e2P0tX0DJ2fcT3EiDI_ME6iCobO-tuMMPRXZeIZZ8qh2jfDodM/exec",
    title: {
      en: "Confirm your attendance",
      hi: "क्या आप आ रहे हैं?",
    },
    lead: {
      en: "Meli Minimaa aur Maamusha ki Shadi me Jalool Jalool aana - Anamya",
      hi: "मेली मिनिमा एवं मामुशा की शादी में जलूल जलूल आना - अनाम्या",
    },
    nameLabel: {
      en: "Your first and last name",
      hi: "आपका पूरा नाम",
    },
    namePlaceholder: {
      en: "Anamya Jaiswal",
      hi: "अनाम्या जायसवाल",
    },
    attendingLabel: {
      en: "Will you be able to come?",
      hi: "क्या आप शामिल हो पाएँगे?",
    },
    yesLabel: {
      en: "Yes, with pleasure!",
      hi: "हाँ बिल्कुल, ज़रूर आएँगे!",
    },
    noLabel: {
      en: "Unfortunately, I can't.",
      hi: "माफ़ कीजिए, नहीं आ पाएँगे।",
    },
    sideLabel: {
      en: "Whose side are you joining?",
      hi: "आप किस तरफ़ से हैं?",
    },
    sides: [
      {
        id: "bride" as Side,
        label: { en: "Diliksha's family & friends", hi: "दिलिक्षा की तरफ़ से" },
      },
      {
        id: "groom" as Side,
        label: { en: "Arpit's family & friends", hi: "अर्पित की तरफ़ से" },
      },
    ],
    guestsLabel: {
      en: "Number of guests",
      hi: "कुल कितने लोग आ रहे हैं?",
    },
    messageLabel: {
      en: "Message or blessing (optional)",
      hi: "हमारे लिए कोई प्यारा संदेश (चाहें तो)",
    },
    messagePlaceholder: {
      en: "Leave a warm note for Diliksha & Arpit...",
      hi: "दिलिक्षा और अर्पित के लिए कुछ प्यारा लिखिए...",
    },
    submit: {
      en: "Send",
      hi: "भेज दें",
    },
    sending: {
      en: "Saving...",
      hi: "भेज रहे हैं...",
    },
    syncError: {
      en: "Your reply is saved on this device, but we couldn't reach our guest sheet right now. Please try again in a moment.",
      hi: "आपका जवाब इस फ़ोन में सेव हो गया है, पर अभी शीट तक नहीं पहुँच पाया। कृपया थोड़ी देर में फिर से कोशिश करें।",
    },
    confirmedTitle: {
      en: "We've received your reply!",
      hi: "हमें आपका जवाब मिल गया!",
    },
    confirmedYes: {
      en: "Thank you, {name}. We cannot wait to celebrate with you at Caleum Athrava Palace.",
      hi: "शुक्रिया {name}! कैलेम अथर्व पैलेस में आपका बेसब्री से इंतज़ार रहेगा।",
    },
    confirmedNo: {
      en: "Thank you for letting us know, {name}. We will miss you dearly in Jaipur.",
      hi: "बताने के लिए शुक्रिया {name}। जयपुर में हमें आपकी बहुत कमी खलेगी।",
    },
    editReply: {
      en: "Change your reply",
      hi: "जवाब बदलें",
    },
  },

  closing: {
    eyebrow: {
      en: "Until we meet, with all our love",
      hi: "तब तक, ढेर सारा प्यार",
    },
    scratchPrompt: {
      en: "Scratch to reveal our hashtag",
      hi: "हैशटैग देखने के लिए स्क्रैच करें",
    },
    revealAction: {
      en: "Reveal keepsake",
      hi: "हैशटैग दिखाएँ",
    },
    revealedCaption: {
      en: "#ArpitKeDilKiIksha",
      hi: "#अर्पित_की_दिल_की_इच्छा",
    },
    subtitle: {
      en: "We can't wait to celebrate with you!",
      hi: "आपके साथ जश्न मनाने का हम बेसब्री से इंतज़ार कर रहे हैं!",
    },
    credit: {
      en: "Built with love by the bride and groom",
      hi: "दिलिक्षा और अर्पित द्वारा बनाया गया",
    },
    backToTop: {
      en: "Back to the top",
      hi: "ऊपर जाएँ",
    },
  },
} as const;

export type EventId = (typeof content.program.items)[number]["id"];
