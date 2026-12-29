/**
 * One page for each thing people look for: /quran, /bn/quran and so on. Each says what the app does today, and
 * also what it does not do yet. Facts: docs/FEATURE_INVENTORY.md in the app's repository.
 */
type Text = {
  /** The name in the lists of links, with a line about it. */
  name: string;
  line: string;
  /** For search results: the words people type, in a sentence that is true. */
  title: string;
  description: string;
  heading: string;
  lead: string;
  alt: string;
  itemsTitle: string;
  items: { name: string; text: string }[];
  questions: { q: string; a: string }[];
};
export type Lang = "en" | "bn";
export type Topic = { slug: string; screen: "today" | "quran" | "prayer" | "amal" | "focus" | "qibla"; en: Text; bn: Text };

export const topics: Topic[] = [
  {
    slug: "quran",
    screen: "quran",
    en: {
      name: "Quran",
      line: "Arabic with English and Bengali translation, offline",
      title: "Quran app with translation, offline and without ads | Duljah",
      description: "Read the Quran offline on Android: Tanzil’s Arabic text, Madinah Mushaf lines, English and Bengali translation, search, and a Khatm plan. Free, no ads.",
      heading: "The Quran, always open at your place",
      lead: "Read without internet and without ads. Come back after an hour or a week, and the Mushaf is open at the ayah where you stopped.",
      alt: "The Quran page of the app: the Mushaf open at sura Al-Kahf, with the button “Read from here” and the Khatm at 34 %.",
      itemsTitle: "Reading made easy to come back to",
      items: [
        { name: "Two ways to read", text: "Ayah by ayah with its translation, or page by page in the lines of the Madinah Mushaf." },
        { name: "Translations", text: "English by Saheeh International and Bengali by Muhiuddin Khan. Turn on the ones you want." },
        { name: "Khatm plan", text: "Choose when you would like to finish. The app tells you how much to read today, and thirty small doors show each juz." },
        { name: "Search and favourites", text: "Search the Arabic without its marks, or either translation. Keep bookmarks and the suras you return to close at hand." },
      ],
      questions: [
        { q: "Does it work without internet?", a: "Yes. The whole text and both translations are in the app." },
        { q: "Where does the Arabic text come from?", a: "From the Tanzil Project, in the Uthmani script. It is kept exactly as published, and every build of the app checks that no letter has changed." },
        { q: "Can I listen to a recitation?", a: "Not yet. There is no Quran audio in the app today." },
      ],
    },
    bn: {
      name: "কুরআন শরিফ",
      line: "আরবি, বাংলা ও ইংরেজি অনুবাদসহ, অফলাইনে",
      title: "কুরআন শরিফ অ্যাপ: বাংলা অনুবাদসহ, অফলাইন ও বিজ্ঞাপনমুক্ত | দুলজাহ",
      description: "অফলাইনে কুরআন শরিফ পড়ুন বাংলা অনুবাদসহ। Tanzil-এর আরবি পাঠ, মদিনা মুসহাফের লাইন, সূরা খোঁজা ও খতমের পরিকল্পনা। ফ্রি অ্যান্ড্রয়েড অ্যাপ, বিজ্ঞাপন নেই।",
      heading: "কুরআন শরিফ, আপনার থামার জায়গাতেই খোলা",
      lead: "ইন্টারনেট ছাড়া, বিজ্ঞাপন ছাড়া পড়ুন। এক ঘণ্টা পরে ফিরুন বা এক সপ্তাহ পরে, মুসহাফ খোলা থাকবে ঠিক সেই আয়াতে।",
      alt: "অ্যাপের কুরআন পাতা: সূরা কাহফে মুসহাফ খোলা, সাথে “এখান থেকে পড়ি” বোতাম, খতম ৩৪%।",
      itemsTitle: "যেন বারবার ফিরে আসতে মন চায়",
      items: [
        { name: "দুইভাবে পড়া", text: "আয়াত ধরে অনুবাদসহ, অথবা মদিনা মুসহাফের লাইন অনুযায়ী পাতা ধরে। যেভাবে আপনার ভালো লাগে।" },
        { name: "বাংলা অনুবাদ", text: "মুহিউদ্দীন খানের বাংলা অনুবাদ আর Saheeh International-এর ইংরেজি অনুবাদ। যেটা চান, সেটা চালু রাখুন।" },
        { name: "কুরআন খতম", text: "কবে শেষ করতে চান ঠিক করুন, অ্যাপ বলে দেবে আজ কতটুকু পড়বেন। ত্রিশ পারার জন্য ত্রিশটি ছোট দরজা দেখায় কতদূর এলেন।" },
        { name: "খোঁজা ও প্রিয় সূরা", text: "হরকত ছাড়া আরবি লিখে বা অনুবাদের শব্দ দিয়ে খুঁজুন। বুকমার্ক আর প্রিয় সূরাগুলো হাতের কাছেই রাখুন।" },
      ],
      questions: [
        { q: "ইন্টারনেট ছাড়া কুরআন পড়া যাবে?", a: "হ্যাঁ। পুরো আরবি পাঠ ও দুটি অনুবাদ অ্যাপের ভেতরেই আছে।" },
        { q: "আরবি পাঠ কোথা থেকে নেওয়া?", a: "Tanzil প্রকল্প থেকে, উসমানি লিপিতে। যেভাবে প্রকাশিত, ঠিক সেভাবেই রাখা। একটি অক্ষরও যেন না বদলায়, অ্যাপ তৈরির সময় প্রতিবার তা মিলিয়ে দেখা হয়।" },
        { q: "তিলাওয়াত শোনা যাবে?", a: "এখনো না। অ্যাপে এই মুহূর্তে কুরআনের অডিও নেই।" },
      ],
    },
  },
  {
    slug: "app-lock",
    screen: "focus",
    en: {
      name: "App lock",
      line: "Quran and Amal before Facebook and YouTube",
      title: "Islamic app lock: Quran before Facebook and YouTube | Duljah",
      description: "An app lock for Muslims. The apps that take your time wait until today’s Quran and Amal are done. Three modes, focus times and daily limits. Free, no ads.",
      heading: "An app lock that puts the Quran first",
      lead: "Choose the apps that take your time. When you open one, today’s goal stands in front of it, with one button to begin.",
      alt: "The lock screen of the app: the Quran goal stands in the door with 2 pages left, and below it the button “Read now”.",
      itemsTitle: "As firm as you want it to be",
      items: [
        { name: "Gentle, balanced or strict", text: "Gentle always opens after a short pause. Balanced opens a few times a day. Strict leaves only the emergency unlock." },
        { name: "Focus times", text: "Set hours in which the chosen apps stay closed, for study, sleep or family. They can also wait for a while when a prayer time begins." },
        { name: "Daily limits", text: "Give an app a certain time each day. When it is over, it opens again after midnight." },
        { name: "Always open", text: "Phone, SMS, Settings and emergency calls can never be locked." },
      ],
      questions: [
        { q: "Can it lock any app?", a: "You choose the apps yourself, such as Facebook, YouTube or games. Messaging apps stand apart with a warning, because people may need to reach you there." },
        { q: "Is it a lock with a PIN to hide my apps?", a: "No. It does not hide or protect apps from other people. It helps you do first what you set out to do." },
        { q: "Can I get around it?", a: "Yes. Android always lets you turn off a permission or remove an app. The lock supports your own intention; it is not a guarantee." },
      ],
    },
    bn: {
      name: "অ্যাপ লক",
      line: "ফেসবুক, ইউটিউবের আগে কুরআন ও আমল",
      title: "ইসলামিক অ্যাপ লক: ফেসবুক, ইউটিউবের আগে কুরআন | দুলজাহ",
      description: "মুসলিমদের জন্য অ্যাপ লক। আজকের কুরআন ও আমল শেষ না হওয়া পর্যন্ত ফেসবুক, ইউটিউবের মতো অ্যাপ অপেক্ষা করে। তিনটি মোড, ফোকাস সময়, দৈনিক সীমা। ফ্রি।",
      heading: "যে অ্যাপ লক কুরআনকে আগে রাখে",
      lead: "যে অ্যাপগুলো আপনার সময় নিয়ে নেয়, সেগুলো বেছে নিন। খুলতে গেলেই সামনে আসবে আজকের লক্ষ্য, আর শুরু করার একটাই বোতাম।",
      alt: "অ্যাপের লক স্ক্রিন: দরজায় কুরআনের লক্ষ্য, আর ২ পৃষ্ঠা বাকি, নিচে “এখন পড়ি” বোতাম।",
      itemsTitle: "আপনি যতটা চান, ততটাই শক্ত",
      items: [
        { name: "হালকা, মধ্যম বা কঠোর", text: "হালকা মোডে একটু থেমে সব সময়ই খোলা যায়। মধ্যম মোডে দিনে কয়েকবার। কঠোর মোডে শুধু জরুরি আনলক।" },
        { name: "ফোকাস সময়", text: "পড়াশোনা, ঘুম বা পরিবারের সময়টুকুতে বাছাই করা অ্যাপ বন্ধ রাখুন। চাইলে নামাজের ওয়াক্ত শুরু হলেও কিছুক্ষণ অপেক্ষা করবে।" },
        { name: "দৈনিক সীমা", text: "কোনো অ্যাপ দিনে কতক্ষণ চালাবেন ঠিক করে দিন। সময় শেষ হলে আবার খুলবে রাত ১২টার পর।" },
        { name: "যা সব সময় খোলা", text: "ফোন, এসএমএস, সেটিংস আর জরুরি কল কখনোই লক হয় না।" },
      ],
      questions: [
        { q: "কোন কোন অ্যাপ লক করা যায়?", a: "ফেসবুক, ইউটিউব, গেম, যেগুলো চান আপনিই বেছে নেবেন। মেসেজের অ্যাপগুলো আলাদা রাখা আছে, কারণ সেখানে কারও আপনাকে জরুরি দরকার হতে পারে।" },
        { q: "এটা কি পাসওয়ার্ড দিয়ে অ্যাপ লুকানোর লক?", a: "না। অন্যের কাছ থেকে অ্যাপ লুকানো এর কাজ নয়। আপনি যা আগে করতে চেয়েছেন, সেটা আগে করতে এটি সাহায্য করে।" },
        { q: "চাইলে কি লক এড়ানো যায়?", a: "হ্যাঁ। অ্যান্ড্রয়েডে যেকোনো অনুমতি বন্ধ করা বা অ্যাপ মুছে ফেলা সব সময়ই সম্ভব। এই লক আপনার নিজের নিয়তকে সাহায্য করে, এটি গ্যারান্টি নয়।" },
      ],
    },
  },
  {
    slug: "prayer-times",
    screen: "prayer",
    en: {
      name: "Prayer times and Adhan",
      line: "Five prayers, reminders and your own Adhan",
      title: "Prayer times app with Adhan reminders, offline | Duljah",
      description: "Prayer times for your city, calculated offline with the method your country uses. Reminders, your own Adhan recording, Hanafi Asr and a widget. Free.",
      heading: "Prayer times and Adhan, wherever you are",
      lead: "See which prayer is next and how much time is left. The times are worked out on your phone, even without internet.",
      alt: "The prayer times page of the app: the times for Dhaka from Fajr to Isha stand in a large door, with Maghrib next.",
      itemsTitle: "So that no prayer takes you by surprise",
      items: [
        { name: "The method of your country", text: "It is already chosen when you pick your city. There are 19 methods, the Hanafi and the standard rule for Asr, and you can correct each time to match your mosque." },
        { name: "Reminders", text: "At the time of prayer, and some minutes before if you like. Quiet hours keep the night silent." },
        { name: "The Adhan you love", text: "The app brings one along, and you can add your own recording, with another one for Fajr if you wish. It stays silent when your phone is on silent or you are in a call." },
        { name: "Widget and record", text: "The next prayer on your home screen. And if you like, a private record of your five prayers that only you fill in." },
      ],
      questions: [
        { q: "Is there an Adhan in the app?", a: "Yes, one, called by Aaqib Azeez. It lacks the added words of Fajr, so by itself it does not sound at Fajr. For Fajr, or for all prayers, you can add an audio file from your phone, up to 15 minutes long." },
        { q: "Why do the times differ from my mosque?", a: "Mosques use different methods and sometimes add a few minutes. Choose another method or correct a single prayer. If your mosque gives other times, follow your mosque." },
        { q: "Does it need my location?", a: "No. You can choose your city from a list. If you prefer, the app reads your approximate place once." },
      ],
    },
    bn: {
      name: "নামাজের সময় ও আজান",
      line: "পাঁচ ওয়াক্তের সময়, রিমাইন্ডার ও নিজের আজান",
      title: "নামাজের সময়সূচি ও আজান অ্যাপ, অফলাইনে | দুলজাহ",
      description: "আপনার শহরের পাঁচ ওয়াক্ত নামাজের সময়সূচি, ইন্টারনেট ছাড়াই। ওয়াক্ত হলে রিমাইন্ডার, নিজের পছন্দের আজান, হানাফি আসর ও হোম স্ক্রিন উইজেট। ফ্রি অ্যাপ।",
      heading: "নামাজের সময় ও আজান, যেখানেই থাকুন",
      lead: "পরের নামাজ কখন, হাতে আর কত সময়, এক নজরেই দেখুন। সময়ের হিসাব হয় আপনার ফোনেই, ইন্টারনেট ছাড়াও।",
      alt: "অ্যাপের নামাজের সময়ের পাতা: বড় একটি দরজায় ঢাকার ফজর থেকে ইশার সময়, সামনে মাগরিব।",
      itemsTitle: "যেন কোনো ওয়াক্ত অজান্তে চলে না যায়",
      items: [
        { name: "আপনার দেশের নিয়মে", text: "শহর বাছলেই প্রচলিত পদ্ধতি নিজে থেকে ঠিক হয়ে যায়। ১৯টি পদ্ধতি আছে, আসরের জন্য হানাফি নিয়মও। মসজিদের সাথে মেলাতে প্রতিটি সময় ঠিক করে নেওয়া যায়।" },
        { name: "সময়মতো রিমাইন্ডার", text: "ওয়াক্ত হলে মনে করিয়ে দেয়, চাইলে কয়েক মিনিট আগেও। রাতে নীরব রাখার ব্যবস্থাও আছে।" },
        { name: "পছন্দের আজান", text: "অ্যাপে একটি আজান দেওয়া আছে, চাইলে নিজের পছন্দের রেকর্ডিংও যোগ করতে পারেন। ফজরের জন্য আলাদাও রাখা যায়। ফোন সাইলেন্টে বা কলে থাকলে বাজে না।" },
        { name: "উইজেট ও নামাজের হিসাব", text: "হোম স্ক্রিনেই পরের নামাজ। চাইলে পাঁচ ওয়াক্তের একটা ব্যক্তিগত হিসাব রাখুন, যা শুধু আপনিই লেখেন আর আপনিই দেখেন।" },
      ],
      questions: [
        { q: "অ্যাপে কি আজান দেওয়া আছে?", a: "হ্যাঁ, একটি আছে, দিয়েছেন আকিব আজিজ (Aaqib Azeez)। এতে ফজরের বাড়তি বাক্যটি নেই, তাই ফজরে এটি নিজে থেকে বাজে না। ফজর বা সব নামাজের জন্য ফোন থেকে নিজের পছন্দের অডিও ফাইল যোগ করতে পারেন, ১৫ মিনিট পর্যন্ত।" },
        { q: "মসজিদের সময়ের সাথে মেলে না কেন?", a: "সব মসজিদে এক পদ্ধতি চলে না, অনেক সময় কয়েক মিনিট যোগ করা হয়। পদ্ধতি বদলে নিন বা কোনো একটি নামাজের সময় ঠিক করে নিন। মসজিদ অন্য সময় দিলে মসজিদের সময়ই মানুন।" },
        { q: "লোকেশন চালু রাখতে হবে?", a: "না। তালিকা থেকে শহর বেছে নিলেই হয়। চাইলে অ্যাপ একবার আপনার আনুমানিক জায়গা দেখে নিতে পারে।" },
      ],
    },
  },
  {
    slug: "dua-adhkar",
    screen: "today",
    en: {
      name: "Dua and Adhkar",
      line: "Duas from the Quran, with their translation",
      title: "Dua and Adhkar app: duas from the Quran with translation | Duljah",
      description: "Duas from the Quran with Arabic, translation and their exact place, for morning, evening and night. Offline, free and without ads, in English and Bengali.",
      heading: "Duas from the Quran, for morning and night",
      lead: "When you look for words to turn to Allah with, they are here: in Arabic, with their translation and their place in the Quran.",
      alt: "The Today page of the app: Maghrib is next in the door, and today’s goals stand below it.",
      itemsTitle: "Words to hold on to",
      items: [
        { name: "Supplications of the Quran", text: "Gathered in one place. One touch opens each of them in the Quran, among the ayahs around it." },
        { name: "Morning, evening and night", text: "Passages of the Quran for the beginning and the end of the day, with the source for their time." },
        { name: "Part of your day", text: "Put your morning Adhkar on your Amal list, give it a reminder and tick it off when you are done." },
        { name: "Nothing invented", text: "The Arabic and the translations are the unchanged text of the Quran in the app. Nothing here was written by AI." },
      ],
      questions: [
        { q: "Are the morning and evening Adhkar from the hadith included?", a: "Not yet. They will be added after a qualified scholar has reviewed them. Until then the app has passages from the Quran." },
        { q: "Has a scholar reviewed the duas?", a: "Not yet, and the app says so on the page. The text is the Quran’s own; which passages stand there, and for which time, is still waiting for a scholar’s review." },
        { q: "Is there a pronunciation in English letters?", a: "No. It would have to be written by someone qualified, because a wrong sound can change the meaning." },
      ],
    },
    bn: {
      name: "দোয়া ও আজকার",
      line: "কুরআনের দোয়া, বাংলা অনুবাদসহ",
      title: "দোয়া ও আজকার অ্যাপ: কুরআনের দোয়া বাংলা অর্থসহ | দুলজাহ",
      description: "কুরআনের দোয়া আরবি ও বাংলা অর্থসহ, কোন সূরার কোন আয়াত তা-ও লেখা। সকাল, সন্ধ্যা ও রাতের জন্য আলাদা অংশ। অফলাইনে চলে, ফ্রি, বিজ্ঞাপন নেই।",
      heading: "কুরআনের দোয়া, সকাল থেকে রাত",
      lead: "আল্লাহর কাছে চাওয়ার ভাষা খুঁজছেন? কুরআনের দোয়াগুলো এখানে একসাথে আছে, আরবি, বাংলা অর্থ আর আয়াতের ঠিকানাসহ।",
      alt: "অ্যাপের আজ পাতা: দরজায় পরের নামাজ মাগরিব, নিচে আজকের লক্ষ্য।",
      itemsTitle: "মন ভার হলে, কথাগুলো হাতের কাছেই",
      items: [
        { name: "কুরআনে বর্ণিত দোয়া", text: "সব এক জায়গায়। একবার চাপ দিলেই দোয়াটি কুরআনে খুলে যায়, আগে-পরের আয়াতসহ।" },
        { name: "সকাল, সন্ধ্যা ও রাত", text: "দিনের শুরু ও শেষের জন্য কুরআনের কিছু অংশ, কোন সময়ে পড়া হয় তার সূত্রসহ।" },
        { name: "আপনার দিনের অংশ", text: "সকালের আজকার নিজের আমলের তালিকায় রাখুন, রিমাইন্ডার দিন, পড়া হলে টিক দিন।" },
        { name: "নিজে থেকে কিছু লেখা নয়", text: "আরবি ও অনুবাদ অ্যাপের কুরআনেরই অপরিবর্তিত পাঠ। এখানে কিছুই এআই দিয়ে লেখা নয়।" },
      ],
      questions: [
        { q: "হাদিসের সকাল-সন্ধ্যার আজকার (আযকার) আছে?", a: "এখনো নেই। একজন যোগ্য আলেমের যাচাইয়ের পরে যোগ হবে। ততদিন কুরআনের অংশগুলো আছে।" },
        { q: "দোয়াগুলো কি আলেম যাচাই করেছেন?", a: "এখনো না, আর অ্যাপের পাতাতেও তা লেখা আছে। পাঠ কুরআনেরই, তবে কোন অংশ কোন সময়ের জন্য থাকবে, সেই বাছাই আলেমের যাচাইয়ের অপেক্ষায়।" },
        { q: "বাংলা উচ্চারণ দেওয়া আছে?", a: "না। ভুল উচ্চারণে অর্থ বদলে যেতে পারে, তাই যোগ্য কেউ না লিখলে আমরা তা যোগ করি না।" },
      ],
    },
  },
  {
    slug: "tasbih",
    screen: "amal",
    en: {
      name: "Tasbih counter",
      line: "Count Dhikr without looking at the screen",
      title: "Tasbih counter and daily Dhikr app, free and offline | Duljah",
      description: "A digital Tasbih you can use without looking: tap anywhere, feel a light vibration at 33 and 100. Keep Istighfar, Durood and your own Amal. Free, no ads.",
      heading: "A Tasbih you can count on without looking",
      lead: "Tap anywhere on the screen and keep your heart with the words. A light touch tells you when you reach 33 or 100.",
      alt: "The Amal page of the app: 40 of 100 Istighfar counted, Durood done, Morning Adhkar still open.",
      itemsTitle: "For the Dhikr you want to keep up",
      items: [
        { name: "Tap anywhere", text: "The whole screen is the counter. It can vibrate lightly at every count, and a little stronger at 33, 100 and your goal." },
        { name: "Your own list", text: "Istighfar, Durood, Tasbih or anything else you want to do every day, each with its own target." },
        { name: "Its own reminder", text: "Give an Amal the time that suits you, after Fajr perhaps, or before you sleep." },
        { name: "Room to rest", text: "Pause a goal whenever you need to, without giving a reason. There is no streak to lose." },
      ],
      questions: [
        { q: "Is my count kept when I close the app?", a: "Yes. Today’s count is saved on your phone, and you go on where you stopped." },
        { q: "Can I add my own Dhikr?", a: "Yes. Give it a name and a daily target, or choose “done or not” for what is not counted." },
      ],
    },
    bn: {
      name: "তাসবিহ কাউন্টার",
      line: "পর্দায় না তাকিয়েই যিকির গোনা",
      title: "ডিজিটাল তাসবিহ কাউন্টার ও যিকির অ্যাপ, ফ্রি | দুলজাহ",
      description: "না তাকিয়েও গোনা যায় এমন ডিজিটাল তাসবিহ। পর্দার যেকোনো জায়গায় চাপ দিন, ৩৩ ও ১০০-তে হালকা কম্পন। ইস্তিগফার, দরুদ ও নিজের আমলের তালিকা। ফ্রি, অফলাইন।",
      heading: "যে তাসবিহ না তাকিয়েও গোনা যায়",
      lead: "পর্দার যেকোনো জায়গায় চাপ দিন, মনটা থাকুক যিকিরে। ৩৩ বা ১০০ হলে হাতেই টের পাবেন হালকা একটা কম্পন।",
      alt: "অ্যাপের আমল পাতা: ইস্তিগফার ১০০-র মধ্যে ৪০ বার হয়েছে, দরুদ শেষ, সকালের আযকার বাকি।",
      itemsTitle: "যে যিকির ধরে রাখতে চান, তার জন্য",
      items: [
        { name: "যেখানে খুশি চাপুন", text: "পুরো পর্দাটাই কাউন্টার। প্রতিবার হালকা কম্পন, আর ৩৩, ১০০ ও আপনার লক্ষ্যে পৌঁছালে একটু জোরে।" },
        { name: "নিজের আমলের তালিকা", text: "ইস্তিগফার, দরুদ, তাসবিহ বা প্রতিদিন করতে চান এমন যেকোনো আমল, প্রতিটির আলাদা লক্ষ্যসহ।" },
        { name: "আলাদা রিমাইন্ডার", text: "যে সময়টা আপনার জন্য সহজ, সেটাই দিন। ফজরের পর হোক, বা ঘুমের আগে।" },
        { name: "থামার সুযোগ", text: "দরকার হলে বিরতি নিন, কারণ বলতে হবে না। হারানোর মতো কোনো স্ট্রিক এখানে নেই।" },
      ],
      questions: [
        { q: "অ্যাপ বন্ধ করলে গোনা কি মুছে যায়?", a: "না। আজকের গোনা ফোনেই থেকে যায়, যেখানে থেমেছিলেন সেখান থেকেই আবার শুরু হয়।" },
        { q: "নিজের যিকির যোগ করা যায়?", a: "হ্যাঁ। নাম আর দিনের লক্ষ্য দিন। যা গোনার নয়, তার জন্য শুধু “হয়েছে” টিক দেওয়ার ব্যবস্থাও আছে।" },
      ],
    },
  },
  {
    slug: "qibla",
    screen: "qibla",
    en: {
      name: "Qibla compass",
      line: "The direction of the Kaaba, offline",
      title: "Qibla compass that works offline, free and without ads | Duljah",
      description: "Find the Qibla without internet. A compass that shows how far to turn, warns you when metal disturbs it, and lets you check with a map and the sun. Free app.",
      heading: "Find the Qibla, wherever you pray",
      lead: "In a new city or at a friend’s house, the compass shows how far to turn, even without internet.",
      alt: "The Qibla page of the app: turn right 35 degrees, with the Kaaba on the dial and the direction 278 degrees west.",
      itemsTitle: "A compass that is honest with you",
      items: [
        { name: "Turn left, turn right", text: "The page says in words and degrees how far to turn, until the Kaaba stands at the mark." },
        { name: "It warns you", text: "Metal, cars and speakers disturb a compass. The app tells you when you cannot rely on it, and what to do." },
        { name: "Check it another way", text: "Compare the direction with a map, or with where the sun stands now. Magnets cannot disturb the sun." },
        { name: "Works offline", text: "The direction is calculated on your phone, from your city or from your place, read once." },
      ],
      questions: [
        { q: "What if my phone has no compass?", a: "Some phones have none. You still see the direction in degrees and can use the map or the sun." },
        { q: "How exact is it?", a: "The direction itself is calculated to within a fifth of a degree. The compass in a phone can be wrong by several degrees or more, so take it as a help." },
      ],
    },
    bn: {
      name: "কিবলা কম্পাস",
      line: "কাবার দিক, ইন্টারনেট ছাড়াই",
      title: "কিবলা কম্পাস অ্যাপ: ইন্টারনেট ছাড়াই কিবলার দিক | দুলজাহ",
      description: "ইন্টারনেট ছাড়াই কিবলার দিক জানুন। কতটুকু ঘুরতে হবে দেখায়, কম্পাসে সমস্যা হলে জানিয়ে দেয়, মানচিত্র ও সূর্য দিয়েও মিলিয়ে নেওয়া যায়। ফ্রি, বিজ্ঞাপন নেই।",
      heading: "যেখানেই নামাজে দাঁড়ান, কিবলা চিনে নিন",
      lead: "নতুন শহরে হোক বা বন্ধুর বাসায়, কোন দিকে কতটুকু ঘুরবেন কম্পাসই দেখিয়ে দেবে। ইন্টারনেট ছাড়াও।",
      alt: "অ্যাপের কিবলা পাতা: ডানে ঘুরুন ৩৫ ডিগ্রি, কম্পাসে কাবা, কিবলার দিক ২৭৮ ডিগ্রি পশ্চিম।",
      itemsTitle: "যে কম্পাস আপনাকে সত্যিটা বলে",
      items: [
        { name: "ডানে না বামে", text: "কোন দিকে কত ডিগ্রি ঘুরবেন, সহজ কথায় লেখা থাকে, যতক্ষণ না কাবা ঠিক চিহ্নে আসে।" },
        { name: "ভুল হলে জানায়", text: "লোহা, গাড়ি বা স্পিকারের কাছে কম্পাস ভুল দেখায়। কখন ভরসা করা যাবে না আর তখন কী করবেন, অ্যাপই বলে দেয়।" },
        { name: "অন্যভাবে মিলিয়ে নিন", text: "মানচিত্র দেখে, অথবা সূর্য এখন কোথায় তা দেখে মেলানো যায়। চুম্বক তো সূর্যকে নড়াতে পারে না।" },
        { name: "অফলাইনে চলে", text: "হিসাব হয় ফোনেই। শহর বেছে নিন, অথবা জায়গাটা একবার দেখে নিতে দিন।" },
      ],
      questions: [
        { q: "ফোনে কম্পাস না থাকলে?", a: "কিছু ফোনে কম্পাস থাকে না। তখনো কিবলার দিক ডিগ্রিতে দেখা যায়, আর মানচিত্র বা সূর্য দিয়ে মিলিয়ে নেওয়া যায়।" },
        { q: "কতটা নিখুঁত?", a: "দিকের হিসাবে ভুল এক ডিগ্রির পাঁচ ভাগের এক ভাগের মধ্যে। তবে ফোনের কম্পাস নিজেই কয়েক ডিগ্রি বা তার বেশি ভুল দেখাতে পারে, তাই এটিকে সহায়ক হিসেবে নিন।" },
      ],
    },
  },
  {
    slug: "ramadan",
    screen: "today",
    en: {
      name: "Ramadan and Hijri calendar",
      line: "Suhoor, Iftar, fasts and Hijri dates",
      title: "Ramadan app: Suhoor and Iftar times, Hijri calendar | Duljah",
      description: "Suhoor and Iftar times for your city, a countdown to Iftar, the timetable of the whole month, a private fasting record and a Hijri calendar. Free, offline.",
      heading: "Ramadan, from the first Suhoor to the last Iftar",
      lead: "How long until Iftar? When does Suhoor end? One glance, and you can go back to your family, your Quran and your Dua.",
      alt: "The Today page of the app: Maghrib is next in the door, and today’s goals stand below it.",
      itemsTitle: "For the month we wait for all year",
      items: [
        { name: "Suhoor and Iftar", text: "Times for your city with a countdown and reminders. If you like, leave yourself a few minutes of care." },
        { name: "The whole month", text: "A timetable of every day of Ramadan, on your phone, without internet." },
        { name: "Fasting record", text: "Write down your fasts and the days you want to make up. Only you see it." },
        { name: "Hijri calendar", text: "Today’s Hijri date and the whole month. If your country announced another first day, choose it, and the whole app follows." },
      ],
      questions: [
        { q: "When does Ramadan begin?", a: "The app shows the expected day from its calculation. The real day depends on the sighting of the moon, so follow the announcement where you live." },
        { q: "Can I count the fasts I have to make up?", a: "Yes, it adds up what you write down. For who has to make up a day, and how, ask a scholar you trust." },
      ],
    },
    bn: {
      name: "রমজান ও হিজরি ক্যালেন্ডার",
      line: "সেহরি, ইফতার, রোজা ও আরবি তারিখ",
      title: "রমজানের সময়সূচি: সেহরি, ইফতার ও হিজরি ক্যালেন্ডার | দুলজাহ",
      description: "আপনার শহরের সেহরি ও ইফতারের সময়সূচি, ইফতারের আর কত বাকি, পুরো রমজানের ক্যালেন্ডার, রোজার হিসাব ও আজকের আরবি তারিখ। ফ্রি অ্যাপ, অফলাইনে চলে।",
      heading: "প্রথম সেহরি থেকে শেষ ইফতার, আপনার পাশে",
      lead: "ইফতারের আর কত বাকি? সেহরির শেষ সময় কখন? এক নজর দেখে নিন, তারপর ফিরে যান পরিবার, কুরআন আর দোয়ার কাছে।",
      alt: "অ্যাপের আজ পাতা: দরজায় পরের নামাজ মাগরিব, নিচে আজকের লক্ষ্য।",
      itemsTitle: "সারা বছর যে মাসের অপেক্ষা",
      items: [
        { name: "সেহরি ও ইফতার", text: "আপনার শহরের সময়, আর কত বাকি তা আর রিমাইন্ডারসহ। চাইলে সাবধানতার জন্য কয়েক মিনিট হাতে রাখুন।" },
        { name: "পুরো মাসের সময়সূচি", text: "রমজানের প্রতিটি দিনের সময় এক পাতায়, ইন্টারনেট ছাড়াই।" },
        { name: "রোজার হিসাব", text: "কোন রোজা রাখলেন আর কোনগুলো কাজা করতে চান, লিখে রাখুন। শুধু আপনিই দেখবেন।" },
        { name: "হিজরি ক্যালেন্ডার", text: "আজকের আরবি তারিখ ও পুরো মাস। আপনার দেশে মাস অন্য দিনে শুরু হলে সেটা বেছে নিন, পুরো অ্যাপ সেই মতো চলবে।" },
      ],
      questions: [
        { q: "রমজান কবে শুরু?", a: "অ্যাপ হিসাব করে সম্ভাব্য দিন দেখায়। আসল দিন চাঁদ দেখার ওপর নির্ভর করে, তাই আপনার এলাকার ঘোষণা মেনে চলুন।" },
        { q: "কাজা রোজার হিসাব রাখা যায়?", a: "হ্যাঁ, আপনি যা লেখেন অ্যাপ তা যোগ করে দেখায়। কার কোন রোজা কীভাবে কাজা করতে হবে, তা বিশ্বস্ত কোনো আলেমের কাছে জেনে নিন।" },
      ],
    },
  },
];
