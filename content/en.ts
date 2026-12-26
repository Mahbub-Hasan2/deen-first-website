export const en = {
  lang: "en",
  path: "/",
  locale: "en",
  title: "Deen First: Quran, prayer times and Islamic app lock",
  description: "You want to read Quran, but your phone takes the time? Deen First is for you. Quran, prayer times, Tasbih, Qibla and an app lock in one free Android app. No ads.",
  /** The other language, named in its own words. */
  other: { lang: "bn", href: "/bn", label: "বাংলা" },
  nav: {
    skip: "Skip to the content",
    top: "Deen First, top of the page",
    main: "Main",
    footer: "Footer",
    github: "Deen First on GitHub",
    about: "About",
    features: "Features",
    openSource: "Open source",
    privacy: "Privacy",
  },
  /** The slogan of the app; it closes the page. */
  slogan: "Your Deen before your screen",
  hero: {
    /** Speaks to the people the app is for. The hard spaces keep the lines whole where it breaks. */
    title: "You want to read\u00a0Quran.\nYour phone takes\u00a0over.",
    text: "Deen First is made for you. Before Facebook or YouTube opens, it gently reminds you that today’s Quran is still waiting.",
    button: "View it on GitHub",
    status: "A free Android app for Muslims. Still being built, not in the stores yet.",
  },
  about: {
    title: "Does this sound like you?",
    /** Moments in which readers know themselves, without blame: the thought, then how it goes on. */
    moments: [
      ["I promise myself to read Quran every day.", "It lasts a few days, and then I lose hold of it."],
      ["I want to sit a little after prayer and make Dhikr.", "My hand is on the phone before I notice."],
      ["The light is off,", "and I realise I never opened the Mushaf today."],
      ["I can’t do without my phone.", "I only want the time for Allah to come first."],
    ],
    answer: "Then this app was made for you.",
    text: "Your heart is already in the right place. What helps is a companion. Let it begin today with two pages. You decide how much, and Deen First puts it ahead of everything that keeps you busy.",
  },
  focus: {
    title: "Before your hand finds the phone, let your heart find its way back",
    text: [
      "You tap that familiar app. Today, instead of a video, a quiet door stands before you, and on it is your own intention. You read two pages, you say Istighfar, and slowly the dark door fills with light.",
      "Which apps wait behind the door, and how firmly it holds, is up to you. Phone, SMS, Settings and emergency calls are always open. The door only reminds you. The step is yours.",
    ],
    demo: {
      waits: "This app is waiting",
      opened: "This app is open now",
      closed: "First what you intended for today, then this app.",
      open: "Alhamdulillah, today’s goals are done. Your apps are open until midnight.",
      hint: "Touch one and watch the light come in.",
      goals: [
        { name: "Quran", detail: "2 pages" },
        { name: "Istighfar", detail: "100 times" },
        { name: "Durood", detail: "33 times" },
      ],
    },
  },
  /** The day in the living door. Times: Dhaka, 26 December 2026, as the app calculates them. */
  day: {
    label: "From Fajr to night, by your side",
    hint: "Choose a time of day, and the sky in the door changes with it.",
    next: "Next prayer",
    prayers: [
      { name: "Fajr", time: "5:18" },
      { name: "Dhuhr", time: "12:00" },
      { name: "Asr", time: "3:43" },
      { name: "Maghrib", time: "5:19" },
      { name: "Isha", time: "6:40" },
    ],
    moments: [
      {
        at: "5:40 am",
        left: "6 h 20 min left",
        title: "In the quiet after Fajr",
        text: "The world is still calm. Open the app and you see which prayer is next and how much time you have. It is worked out the way your country usually does it, even without internet. If you like, it calls you when the time comes.",
      },
      {
        at: "12:30 pm",
        left: "3 h 13 min left",
        title: "Two minutes with the Quran, in the middle of it all",
        text: "The Mushaf is open at the ayah where you stopped yesterday, as if it had waited for you. The translation is there too, so the words can reach you. Planning a Khatm? The app tells you how much to read today.",
      },
      {
        at: "4:00 pm",
        left: "1 h 19 min left",
        title: "On the bus, on the road, in the kitchen",
        text: "Keep Istighfar, Durood or any Amal you love on your own list. You can count without looking at the screen, so your heart stays with the words. If a day slips by, begin again tomorrow. Nothing is lost here.",
      },
      {
        at: "5:09 pm",
        left: "10 min left",
        title: "Those last minutes before Iftar",
        text: "Everyone is waiting. How long now? One glance tells you. The whole month’s Suhoor and Iftar times and a record of your fasts are there too. All year round there is a Hijri calendar and a Qibla compass that tells you when not to rely on it.",
      },
      {
        at: "8:00 pm",
        left: "9 h 18 min left",
        title: "Before you sleep, a little peace",
        text: "Everything you finished today has lit a little more of the path. Perhaps it was not much, but today you tried. The light only follows your own list. What worship is truly worth, Allah knows.",
      },
    ],
  },
  screens: {
    title: "Come in and look around",
    list: [
      {
        name: "Today",
        text: "The next prayer in the door, and behind it the sky of this very hour. Below are today’s small goals.",
        alt: "The Today page: Maghrib is next in the door, one of five prayers is marked, and one of four goals is done.",
      },
      {
        name: "Quran",
        text: "Open where you left off. One touch, and you are back among the ayahs.",
        alt: "The Quran page: the Mushaf open at sura Al-Kahf, with the button “Read from here” and the Khatm at 34 %.",
      },
      {
        name: "Prayer times",
        text: "Fajr to Isha, the whole day at a glance, with a note on how the times were worked out.",
        alt: "The prayer times page: the times for Dhaka from Fajr to Isha stand in a large door, with Maghrib next.",
      },
      {
        name: "Amal",
        text: "With every count, the small door fills with a little more light.",
        alt: "The Amal page: 40 of 100 Istighfar counted, Durood done, Morning Adhkar still open.",
      },
      {
        name: "Progress",
        text: "Thirty juz, thirty doors. As you read, they light up one after another.",
        alt: "The Progress page: 34 % of the Khatm read, with 14 of the 30 doors full of light.",
      },
      {
        name: "Deen Focus",
        text: "A short pause before that familiar app. Today’s goal, and one button to begin.",
        alt: "The lock screen: the Quran goal stands in the door with 2 pages left, and below it the button “Read now”.",
      },
    ],
  },
  /** The links to the pages of `content/topics.ts`. */
  topics: {
    title: "What are you looking for?",
    questions: "What people ask",
    more: "There is more in the app",
  },
  promises: {
    title: "A clean place for your worship",
    list: [
      { name: "No ads, no cost", text: "Ads don’t belong next to a page of Quran. So there are none, and no subscription and nothing to buy. There never will be." },
      { name: "No one is watching", text: "Your worship is between you and Allah. There is no account and no tracking. Everything you record stays on your phone." },
      { name: "No one to beat", text: "No points, no comparing, no losing. If a day is missed, don’t be hard on yourself. Tomorrow is a new start." },
      { name: "Your word is enough", text: "The app never claims that you have read or prayed. Whatever you tell it, it believes you." },
    ],
    /** Text in [brackets] becomes the link to the privacy policy. */
    internet: "One more thing, plainly said. The app works without internet. When there is a connection, it reads just two public files to keep Hijri dates and prayer times correct: one from this project on GitHub, and Google’s holiday calendar of your country. You can turn that off. The [privacy policy] says what each of them can see.",
    privacyPath: "PRIVACY.md",
  },
  source: {
    title: "This app belongs to all of us",
    text: [
      "It began with a dream: that a good app would reach every mother, father, brother, sister and friend who wants to walk this path. So all of its code is open. Anyone may read it, use it, change it and pass it on (GNU GPL, version 3 or later).",
      "The Arabic text of the Quran comes from Tanzil. The text and its translations are kept exactly as published, and no religious content in the app is written by AI.",
    ],
    button: "View the source on GitHub",
    help: [
      { path: "docs/ADDING_A_LANGUAGE.md", label: "Bring it to your language", text: "It speaks English, Bengali and Arabic. With your help it can reach more people." },
      { path: "docs/REMAINING_EXTERNAL_REQUIREMENTS.md", label: "Share your knowledge", text: "Religious content needs a source and a scholar’s review. See what is still open." },
      { path: "CONTRIBUTING.md", label: "Help build it", text: "Code, design, or just pointing out a small mistake: all of it helps a lot." },
    ],
  },
  footer: {
    /** The last words of the page: a wish, not a teaching. */
    wish: "May Allah accept our small efforts. Ameen.",
    text: "With you as you try to put your Deen first, every day. Free for everyone.",
    /** Text in [brackets] becomes a link: first Tanzil, then the source of this site. */
    note: "© 2026 Munir Uddin Mahbub and contributors. Quran text from [Tanzil]. This page uses no cookies or trackers, and [its source is open] too.",
  },
};

export type Content = typeof en;
