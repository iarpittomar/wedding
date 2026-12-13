/**
 * All invitation copy lives in this file.
 * Replace the sample Udaipur wedding with the real names, dates, and wishes.
 */

export type Side = "bride" | "groom";

export type DressSwatch = "marigold" | "leaf" | "maroon" | "gold" | "ivory";

export type SectionId = "story" | "events" | "gallery" | "blessings" | "rsvp";

export type IllustrationId =
  | "mehndi"
  | "palace"
  | "diya"
  | "jaimala"
  | "marigold";

export type Family = {
  id: Side;
  names: string;
  role: string;
  city: string;
};

export type StoryBeat = {
  id: string;
  title: string;
  when: string;
  place: string;
  body: string;
};

export type WeddingEvent = {
  id: string;
  name: string;
  hindi: string;
  /** Shown on the itinerary, e.g. "Thursday, 18 February". */
  day: string;
  time: string;
  place: string;
  dress: {
    label: string;
    swatch: DressSwatch;
  };
  /** One line on what the ritual means. */
  meaning: string;
};

export type GalleryIllustration = {
  kind: "illustration";
  id: IllustrationId;
  title: string;
  caption: string;
};

export type GalleryPhoto = {
  kind: "photo";
  /** Served from public/, e.g. "/photos/portrait.jpg". */
  src: string;
  alt: string;
  caption: string;
};

export type SeededBlessing = {
  id: string;
  name: string;
  wish: string;
  lang: "en" | "hi";
};

export type RsvpSide = {
  id: Side;
  label: string;
};

export const content = {
  couple: {
    bride: {
      first: "Diliksha",
      last: "Jaiswal",
      full: "Diliksha Jaiswal",
    },
    groom: {
      first: "Arpit",
      last: "Tomar",
      full: "Arpit Tomar",
    },
    /** Letters on the envelope seal and the letter inside. */
    monogram: ["D", "A"],
    joining: "&",
  },

  families: [
    {
      id: "bride",
      names: "Arti & Santosh Jaiswal",
      role: "Parents of the bride",
      city: "Lucknow",
    },
    {
      id: "groom",
      names: "Nutan & Vijendra Singh Tomar",
      role: "Parents of the groom",
      city: "Jaipur",
    },
  ] satisfies Family[],

  /**
   * Live countdown target: the wedding day in India Standard Time.
   * 20 February 2027, 00:00 IST.
   */
  countdownTo: "2027-02-14T00:00:00+05:30",

  when: {
    weekday: "Sunday",
    date: "14 February 2027",
    label: "Sunday, 14 February 2027",
  },

  venue: {
    name: "Caleum Athrava Palace",
    city: "Jaipur",
    label: "Caleum Athrava Palace, Jaipur",
  },

  opening: {
    blessing: "शुभ विवाह",
    line: "Tap the seal",
    seal: "Open the invitation",
    soundOn: "Sound on",
    soundOff: "Sound off",
  },

  hero: {
    blessing: "शुभ विवाह",
    invitation:
      "With the blessings of Arti & Santosh Jaiswal of Lucknow and Nutan & Vijendra Singh Tomar of Jaipur",
  },

  note: {
    prompt: "A note from us",
    hint: "Scratch to read",
    revealButton: "Read the note",
    message:
      "The letters always smelled faintly of rain. This one is simpler. We are getting married on 14 February 2027 at Caleum Athrava Palace, Jaipur, and we want you there for every song.",
    signOff: "Diliksha & Arpit",
  },

  nav: [
    { id: "story", label: "Story", hindi: "प्रेम कथा" },
    { id: "events", label: "Events", hindi: "कार्यक्रम" },
    { id: "gallery", label: "Gallery", hindi: "चित्र" },
    { id: "blessings", label: "Blessings", hindi: "आशीर्वाद" },
    { id: "rsvp", label: "RSVP", hindi: "उत्तर" },
  ] satisfies { id: SectionId; label: string; hindi: string }[],

  story: {
    id: "story" as const,
    hindi: "प्रेम कथा",
    title: "Our story",
    beats: [
      {
        id: "college-fest",
        title: "A college fest in Delhi",
        when: "Winter 2018",
        place: "Delhi",
        body: "Diliksha was tuning a violin behind the stage. Arpit was meant to introduce the next band and stayed for the soundcheck. They argued, kindly, about whether the monsoon or the desert makes a better love song, and missed the headliner.",
      },
      {
        id: "monsoon-letters",
        title: "Letters in the monsoon",
        when: "2019–2021",
        place: "Chennai & Jaipur",
        body: "Work sent them to different cities. Through two monsoons they wrote real letters: platform numbers, filter-coffee orders, and the small news that does not fit in a text. The envelopes always smelled faintly of rain.",
      },
      {
        id: "amer-fort",
        title: "A question at Amer Fort",
        when: "October 2024",
        place: "Amer Fort, Jaipur",
        body: "At dusk, above the sandstone courtyards of Amer, Arpit asked Diliksha to build a home that could hold both their cities. She said yes before he finished the sentence. The fort lights came on as if they had been waiting.",
      },
      {
        id: "families",
        title: "Two families, one table",
        when: "Spring 2025",
        place: "Chennai",
        body: "Arti and Santosh laid a banana leaf. Nutan and Vijendra Singh Tomar arrived with a box of Jaipur ghewar. Between the payasam and the second round of stories, the wedding stopped being a plan and became a promise.",
      },
    ] satisfies StoryBeat[],
  },

  events: {
    id: "events" as const,
    hindi: "कार्यक्रम",
    title: "The celebrations",
    intro: "Four days at the haveli, from turmeric to the first dance.",
    items: [
      {
        id: "haldi",
        name: "Haldi",
        hindi: "हल्दी",
        day: "Thursday, 18 February",
        time: "10:00 in the morning",
        place: "Courtyard, Bagh-e-Noor Haveli",
        dress: { label: "Yellow", swatch: "marigold" },
        meaning:
          "A paste of turmeric and flowers is applied to Diliksha and Arpit, a bright blessing for health and a joyful start.",
      },
      {
        id: "mehndi",
        name: "Mehndi",
        hindi: "मेहंदी",
        day: "Thursday, 18 February",
        time: "5:00 in the evening",
        place: "Garden pavilion, Bagh-e-Noor Haveli",
        dress: { label: "Green", swatch: "leaf" },
        meaning:
          "Henna is traced on the bride’s hands while the families sing. Tradition says the deeper the colour, the stronger the bond.",
      },
      {
        id: "sangeet",
        name: "Sangeet",
        hindi: "संगीत",
        day: "Friday, 19 February",
        time: "7:00 in the evening",
        place: "Haveli courtyard",
        dress: { label: "Festive jewel tones", swatch: "maroon" },
        meaning:
          "Both families take the floor: songs, dances, and the last unhurried night before the wedding day.",
      },
      {
        id: "vivah",
        name: "Baraat & Vivah",
        hindi: "बारात और विवाह",
        day: "Saturday, 20 February",
        time: "Baraat at 4:00; pheras at 6:30 in the evening",
        place: "Bagh-e-Noor Haveli, Udaipur",
        dress: { label: "Maroon, ivory, and gold", swatch: "gold" },
        meaning:
          "Arpit’s baraat arrives at the haveli, and the couple takes seven steps around the sacred fire.",
      },
      {
        id: "reception",
        name: "Reception",
        hindi: "स्वागत",
        day: "Saturday, 20 February",
        time: "9:00 in the evening",
        place: "Lakeside terrace, Bagh-e-Noor Haveli",
        dress: { label: "Festive formals", swatch: "ivory" },
        meaning:
          "Dinner, dancing, and the first evening Diliksha and Arpit greet you as a married couple.",
      },
    ] satisfies WeddingEvent[],
  },

  gallery: {
    id: "gallery" as const,
    hindi: "चित्र",
    title: "Moments",
    intro:
      "Drawn for the invitation. Add your own photographs below when you have them.",
    illustrations: [
      {
        kind: "illustration",
        id: "mehndi",
        title: "Mehndi",
        caption: "A henna pattern for the evening",
      },
      {
        kind: "illustration",
        id: "palace",
        title: "The haveli",
        caption: "A palace arch over the courtyard",
      },
      {
        kind: "illustration",
        id: "diya",
        title: "Diyas",
        caption: "A row of lamps along the steps",
      },
      {
        kind: "illustration",
        id: "jaimala",
        title: "Jaimala",
        caption: "The exchange of wedding garlands",
      },
      {
        kind: "illustration",
        id: "marigold",
        title: "Marigolds",
        caption: "A garland at the gate",
      },
    ] satisfies GalleryIllustration[],
    /**
     * Drop image files in public/photos and list them here.
     * They render in the same grid as the illustrations.
     * Leave this empty to show only the original drawings.
     */
    photos: [] satisfies GalleryPhoto[],
  },

  blessings: {
    id: "blessings" as const,
    hindi: "आशीर्वाद",
    title: "Blessings",
    prompt: "Leave a wish for Diliksha and Arpit.",
    nameLabel: "Your name",
    wishLabel: "Your wish",
    submit: "Add your blessing",
    seeded: [
      {
        id: "lakshmi",
        name: "Lakshmi Iyer",
        wish: "बेटी, तेरा घर हँसी से भरा रहे। May your home always sound like people who love you.",
        lang: "hi",
      },
      {
        id: "vikram",
        name: "Vikram Sharma",
        wish: "दो घरों की खुशियाँ अब एक हों। शुभ विवाह।",
        lang: "hi",
      },
      {
        id: "sunita",
        name: "Sunita Sharma",
        wish: "Keep a little Jaipur and a little Chennai in every room you share.",
        lang: "en",
      },
      {
        id: "priya",
        name: "Priya Nair",
        wish: "From a noisy Delhi fest to this quiet haveli — we always knew. Love you both.",
        lang: "en",
      },
    ] satisfies SeededBlessing[],
  },

  rsvp: {
    id: "rsvp" as const,
    hindi: "उत्तर",
    title: "RSVP",
    intro: "Tell us you are coming. Your reply stays on this device.",
    nameLabel: "Your name",
    sideLabel: "Whose side are you on?",
    guestsLabel: "Number of guests",
    eventsLabel: "Which celebrations will you join?",
    noteLabel: "A note for the couple",
    noteOptional: "Optional",
    submit: "Send your reply",
    sides: [
      { id: "bride", label: "Diliksha’s family & friends" },
      { id: "groom", label: "Arpit’s family & friends" },
    ] satisfies RsvpSide[],
    confirmation: "Thank you, {name}. We have saved your reply on this device.",
  },
} as const;

export type WeddingContent = typeof content;

export type EventId = (typeof content.events.items)[number]["id"];
