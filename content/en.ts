export const en = {
  lang: "en",
  path: "/",
  locale: "en",
  title: "Deen First: your Deen before your screen",
  description: "You mean to read, then the phone takes the day. Deen First puts today’s Quran and Amal first and everything else after. A free Android app for Muslims, with no ads and no account.",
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
  hero: {
    title: "Your Deen before your screen",
    text: "Don’t let the day slip away into your phone. First a little Quran, a little Dhikr. Everything else can come after.",
    button: "View it on GitHub",
    status: "A free Android app for Muslims. Still being built, not in the stores yet.",
  },
  about: {
    title: "You meant to read a little Quran today. Then you picked up your phone, and somehow it was night.",
    text: [
      "We all have days like that. The heart wants to turn back to Allah, and still one video leads to the next until the time is gone.",
      "Deen First looks after that good intention. You don’t have to give up your phone, and you don’t have to start big. Just decide what today should hold, even if it is only two pages. That comes first, and then the rest.",
    ],
  },
  focus: {
    title: "Pause for a moment and remember why",
    text: [
      "Your thumb goes to that familiar app out of habit. Today a door appears first, and on it is the goal you chose yourself. You read a little, you make some Dhikr, and the door fills with light.",
      "Which apps wait behind the door, and how firmly it holds, is up to you. Phone, SMS, Settings and emergency calls are always open. The door reminds you. The step is yours.",
    ],
    demo: {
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
        left: "6 h 20 min left",
        title: "After dawn, the next prayer in mind",
        text: "Open the app and you see which prayer is next and how much time you have. It is worked out the way your country usually does it, even without internet. If you like, it reminds you when the time comes.",
      },
      {
        left: "3 h 13 min left",
        title: "A little Quran between two tasks",
        text: "The Mushaf is open at the ayah where you stopped yesterday, with English and Bengali translations so you can follow the meaning. Planning a Khatm? The app tells you how much to read today.",
      },
      {
        left: "1 h 19 min left",
        title: "Dhikr while you walk",
        text: "Keep Istighfar, Durood or any Amal you love on your own list. You can count without looking at the screen, so your mind stays with the words. If you miss a day, begin again the next. Nothing is lost.",
      },
      {
        left: "1 h left",
        title: "In Ramadan, from Suhoor to Iftar",
        text: "See at a glance how long it is until Iftar, with the whole month’s times and a record of your fasts beside it. All year round there is a Hijri calendar and a Qibla compass that tells you when not to rely on it.",
      },
      {
        left: "9 h 18 min left",
        title: "At the end of the day, a path full of light",
        text: "Everything you finished today has lit a little more of the path. It is a good thing to see before you sleep. The light only follows your own list. What worship is truly worth, Allah knows.",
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
  promises: {
    title: "What we left out on purpose",
    list: [
      { name: "No price", text: "Ads don’t belong next to a page of Quran. So there are none, and no subscription and nothing to buy. There never will be." },
      { name: "No watching", text: "Your worship is between you and Allah. There is no account and no tracking. Everything you record stays on your phone." },
      { name: "No contest", text: "No points, and nobody to compare yourself with. If a day is missed, don’t be hard on yourself. Begin again tomorrow." },
      { name: "No false praise", text: "The app never claims that you have read or prayed. It takes your word for it." },
    ],
    /** Text in [brackets] becomes the link to the privacy policy. */
    internet: "One more thing, plainly said. The app works without internet. When there is a connection, it reads just two public files to keep Hijri dates and prayer times correct: one from this project on GitHub, and Google’s holiday calendar of your country. You can turn that off. The [privacy policy] says what each of them can see.",
    privacyPath: "PRIVACY.md",
  },
  source: {
    title: "This app belongs to all of us",
    text: [
      "It began with a wish: that a good app for our Deen should reach everyone. So all of its code is open. Anyone may read it, use it, change it and pass it on (GNU GPL, version 3 or later).",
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
    wish: "May Allah accept our small efforts.",
    text: "With you as you try to put your Deen first, every day. Free for everyone.",
    /** Text in [brackets] becomes a link: first Tanzil, then the source of this site. */
    note: "© 2026 Munir Uddin Mahbub and contributors. Quran text from [Tanzil]. This page uses no cookies or trackers, and [its source is open] too.",
  },
};

export type Content = typeof en;
