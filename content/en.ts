export const en = {
  lang: "en",
  path: "/",
  locale: "en",
  title: "Deen First: your Deen before your screen",
  description:
    "A free, open-source Android app for Muslims. The Quran and Amal you set for the day come first, then the apps that pull you away. No ads, no account.",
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
    text: "Deen First puts the Quran and Amal you set for the day ahead of the apps that pull you away.",
    button: "View it on GitHub",
    status: "A free Android app, still being built in the open. Not in the stores yet.",
  },
  about: {
    title: "Most of us mean to read, to pray on time, to remember. Then we pick up the phone.",
    text: [
      "Deen First does not ask you to give up your phone. It asks for an order. You decide what your day should hold, and that comes first. Everything else can wait a little.",
      "It is an Android app for Muslims, made so that good tools for daily worship belong to everyone: free, open, and gentle in how they speak to you.",
    ],
    /** The slogan in Bengali; the Bengali page already opens with it. */
    slogan: "আপনার স্ক্রিনের আগে আপনার দ্বীন",
  },
  focus: {
    title: "The door before the app",
    text: [
      "This is what sets Deen First apart. Choose the apps that take your time. When you open one, a door stands in front of it, and light rises as you finish what you set for today.",
      "You choose how firm it is, from a short pause to strict. Phone, SMS, Settings and emergency calls are never held back. It is there to help your own intention; it is not a guarantee.",
    ],
    demo: {
      closed: "Your own goals for today come first, then this app.",
      open: "Today’s goals are done. Your apps are open until midnight.",
      hint: "Try it: tick what is done.",
      goals: [
        { name: "Quran", detail: "2 pages" },
        { name: "Istighfar", detail: "100 times" },
        { name: "Durood", detail: "33 times" },
      ],
    },
  },
  /** The day in the living door. Times: Dhaka, 26 December 2026, as the app calculates them. */
  day: {
    label: "A day with Deen First",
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
        title: "Prayer times that explain themselves",
        text: "Calculated on your phone with the usual method of your country, and the page says which one. A reminder comes when you want it.",
      },
      {
        left: "3 h 13 min left",
        title: "The Quran, a little every day",
        text: "Unchanged Arabic text from Tanzil, ayah by ayah or in the lines of the Madinah Mushaf, with English and Bengali translations. Your place is kept, and a Khatm plan tells you how much to read today.",
      },
      {
        left: "1 h 19 min left",
        title: "Your own Amal, counted calmly",
        text: "Make a list of what you want to keep up, with a counter you can use without looking at it. Pause whenever you need to. There is no streak to lose.",
      },
      {
        left: "1 h left",
        title: "Suhoor, Iftar and the Qibla",
        text: "In Ramadan the door shows the time left until Iftar, with the whole month behind it. All year there is a Hijri calendar, a record of your fasts, and a compass that says how far it can be trusted.",
      },
      {
        left: "9 h 18 min left",
        title: "What you finish lights the way",
        text: "Each goal you complete adds light to the path out of the door. It follows the list you made for today. It never measures what your worship is worth.",
      },
    ],
  },
  screens: {
    title: "The app, as it looks today",
    list: [
      {
        name: "Today",
        text: "The next prayer stands in the door, and the sky behind it is the sky of that hour. Below it are your goals for the day, each with one button.",
        alt: "The Today page: Maghrib is next in the door, one of five prayers is marked, and one of four goals is done.",
      },
      {
        name: "Quran",
        text: "The Mushaf lies open at your place. One touch and you read on from there. A bar for each juz shows how far your Khatm has come.",
        alt: "The Quran page: the Mushaf open at sura Al-Kahf, with the button “Read from here” and the Khatm at 34 %.",
      },
      {
        name: "Prayer times",
        text: "The whole day on one line, and below it what the times are based on: the method, the source and the place.",
        alt: "The prayer times page: the times for Dhaka from Fajr to Isha stand in a large door, with Maghrib next.",
      },
      {
        name: "Amal",
        text: "The count fills a small door with light. Add your own Amal, or begin with one of the suggestions.",
        alt: "The Amal page: 40 of 100 Istighfar counted, Durood done, Morning Adhkar still open.",
      },
      {
        name: "Progress",
        text: "Thirty doors for the thirty juz. The light in each shows how much of it you have read in this Khatm.",
        alt: "The Progress page: 34 % of the Khatm read, with 14 of the 30 doors full of light.",
      },
      {
        name: "Deen Focus",
        text: "This is what you see when you open an app that waits: the next goal, and one button that takes you to it.",
        alt: "The lock screen: the Quran goal stands in the door with 2 pages left, and below it the button “Read now”.",
      },
    ],
  },
  promises: {
    title: "What you will not find in it",
    list: [
      { name: "No price", text: "No ads, subscriptions or paid version. That is a rule of the project, not an offer for now." },
      { name: "No account", text: "Nothing to sign up for, no analytics and no tracking. What you read, count and pray stays on your phone." },
      { name: "No scores", text: "No points, no lost streaks, no comparing yourself with others. A missed day is not a failure." },
      { name: "No pretending", text: "The app never claims that you have read or prayed. Only you can say that, and it trusts you." },
    ],
    /** Text in [brackets] becomes the link to the privacy policy. */
    internet:
      "To be exact: the app works offline. When there is internet, it reads two public files to keep Hijri dates and prayer times correct, one from this project on GitHub and Google’s holiday calendar of your country. You can turn that off. The [privacy policy] says what each of them can see.",
    privacyPath: "PRIVACY.md",
  },
  source: {
    title: "Open to everyone, and open to read",
    text: [
      "Trust should not depend on our word. All the code is public under the GNU General Public License, version 3 or later: anyone may use it, study it, change it and share it, and what grows from it stays free as well.",
      "The app is still being built, in the open. The Quran text and its translations are kept exactly as published, and no religious content is written by AI.",
    ],
    button: "View the source on GitHub",
    help: [
      { path: "docs/ADDING_A_LANGUAGE.md", label: "Add a language", text: "The app speaks English, Bengali and Arabic. More can follow." },
      { path: "docs/REMAINING_EXTERNAL_REQUIREMENTS.md", label: "Share your knowledge", text: "Religious content needs a source and a scholar’s review. This is what is still open." },
      { path: "CONTRIBUTING.md", label: "Improve the app", text: "Code, design and bug reports are welcome. Start with the ground rules." },
    ],
  },
  footer: {
    text: "Helping Muslims put their Deen first, every day. Free for everyone.",
    /** Text in [brackets] becomes a link: first Tanzil, then the source of this site. */
    note: "© 2026 Munir Uddin Mahbub and contributors. Quran text from [Tanzil]. This page uses no cookies or trackers, and [its source is open] too.",
  },
};

export type Content = typeof en;
