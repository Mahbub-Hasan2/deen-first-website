/** The page `/download` and `/bn/download`, and the button for the app on the other pages. `store` takes over by itself once the app is in the Play Store. {version}, {date} and {size} are filled in from the newest release. */
export const download = {
  en: {
    how: "How to install it",
    status: "Free, for Android 8 and newer. Not in the Play Store yet, so you get it here.",
    title: "Download Duljah for Android, free and without ads",
    description: "Get the Duljah app for Android as an APK, straight from its maker: Quran, prayer times, Tasbih, Qibla and an app lock. Free, no ads, no account.",
    heading: "Duljah for your phone",
    lead: "The app is not in the Play Store yet. Until then you can get it here and use it in full.",
    soonLead: "Soon you can get the app here and use it in full, even before it is in the Play Store.",
    store: {
      button: "Get it in the Play Store",
      status: "Free, for Android 8 and newer.",
      lead: "The easiest way is the Play Store: it keeps the app up to date by itself.",
      file: "Or take the file from here",
      question: { q: "I have the app from this page. What now?", a: "Open Duljah in the Play Store and touch Update. Don’t remove the app first, then everything you recorded stays. To be safe, save a backup file in the settings of the app before." },
    },
    file: "Download the app",
    about: "Version {version}, {date}, {size} MB. For Android 8 and newer.",
    soon: "The app is not ready to download yet. The button will stand here on the day it is.",
    soonButton: "View it on GitHub",
    steps: {
      title: "Three steps and it is on your phone",
      list: [
        { name: "Download", text: "Touch the button above on your phone. Your browser may ask whether to keep the file, because it is an app." },
        { name: "Open the file", text: "Android asks once whether your browser may install apps. Allow it, go back, and touch Install. If Google Play Protect offers to scan the app, let it scan." },
        { name: "Begin", text: "Open Duljah, choose your city and what you want to do today. There is nothing to sign up for." },
      ],
    },
    questions: {
      title: "Good to know",
      list: [
        { q: "The app lock says “Restricted setting”", a: "Newer Android versions hold back some permissions for apps that do not come from a store. Open Settings, Apps, Duljah, touch the three dots at the top and choose “Allow restricted settings”. Then turn the permission on again. Only the app lock needs it; everything else works without." },
        { q: "How do I get a new version?", a: "An app from here does not update itself. Come back now and then, download the new one and install it over the old one. Don’t remove the old one first, then everything you recorded stays." },
        { store: true, q: "And when it is in the Play Store?", a: "Then this page will say so. We plan it so that the Play Store can update the app you have from here, and you keep your data. To be safe, save a backup file in the settings of the app now and then." },
        { q: "How do I know that the file is real?", a: "Take it only from this page or from the project on GitHub. The file has a fingerprint, SHA-256, that you can compare:", fingerprint: true },
        { q: "What does the app know about me?", a: "It has no account and no tracking, and your records stay on your phone. The [privacy policy] says it in full." },
      ],
    },
  },
  bn: {
    how: "কীভাবে ইনস্টল করবেন",
    status: "একদম ফ্রি, অ্যান্ড্রয়েড ৮ বা নতুন ফোনে। প্লে স্টোরে এখনো আসেনি, তাই এখান থেকেই নিন।",
    title: "দুলজাহ অ্যাপ ডাউনলোড: ফ্রি, বিজ্ঞাপন ছাড়া | অ্যান্ড্রয়েড",
    description: "দুলজাহ অ্যাপের APK সরাসরি নির্মাতার কাছ থেকে নিন: কুরআন, নামাজের সময়, তাসবিহ, কিবলা ও অ্যাপ লক। ফ্রি, বিজ্ঞাপন নেই, অ্যাকাউন্ট লাগে না।",
    heading: "দুলজাহ, আপনার ফোনে",
    lead: "অ্যাপটি প্লে স্টোরে এখনো আসেনি। ততদিন এখান থেকেই নিয়ে পুরোটা ব্যবহার করতে পারেন।",
    soonLead: "প্লে স্টোরে আসার আগেই, খুব শিগগির এখান থেকে অ্যাপটি নিতে পারবেন।",
    store: {
      button: "প্লে স্টোর থেকে নিন",
      status: "একদম ফ্রি, অ্যান্ড্রয়েড ৮ বা নতুন ফোনে।",
      lead: "সবচেয়ে সহজ পথ প্লে স্টোর। সেখান থেকে নিলে অ্যাপ নিজে থেকেই আপডেট হয়।",
      file: "অথবা এখান থেকে ফাইলটি নিন",
      question: { q: "এই পাতা থেকে আগেই নিয়েছি, এখন কী করব?", a: "প্লে স্টোরে দুলজাহ খুলে Update চাপুন। আগে অ্যাপটি মুছবেন না, তাহলে আপনার সব হিসাব থেকে যাবে। তবু নিশ্চিন্ত থাকতে আগে অ্যাপের সেটিংস থেকে একটি ব্যাকআপ ফাইল সেভ করে রাখুন।" },
    },
    file: "অ্যাপ ডাউনলোড করুন",
    about: "সংস্করণ {version}, {date}, {size} এমবি। অ্যান্ড্রয়েড ৮ বা নতুন ফোনের জন্য।",
    soon: "অ্যাপটি এখনো ডাউনলোডের জন্য তৈরি হয়নি। যেদিন হবে, বোতামটি এখানেই থাকবে।",
    soonButton: "GitHub-এ দেখুন",
    steps: {
      title: "তিন ধাপেই আপনার ফোনে",
      list: [
        { name: "ডাউনলোড করুন", text: "ফোন থেকে উপরের বোতামে চাপ দিন। এটি একটি অ্যাপ, তাই ব্রাউজার জিজ্ঞেস করতে পারে ফাইলটি রাখবেন কি না।" },
        { name: "ফাইলটি খুলুন", text: "ব্রাউজার থেকে অ্যাপ ইনস্টল করতে দেবেন কি না, অ্যান্ড্রয়েড একবার জিজ্ঞেস করবে। অনুমতি দিয়ে ফিরে আসুন, তারপর Install চাপুন। Google Play Protect অ্যাপটি পরীক্ষা করতে চাইলে করতে দিন।" },
        { name: "শুরু করুন", text: "দুলজাহ খুলে শহর বেছে নিন, আর আজ কী করতে চান ঠিক করুন। কোনো অ্যাকাউন্ট খুলতে হয় না।" },
      ],
    },
    questions: {
      title: "জেনে রাখা ভালো",
      list: [
        { q: "অ্যাপ লক চালু করতে গেলে “Restricted setting” লেখা আসে", a: "স্টোরের বাইরের অ্যাপের জন্য নতুন অ্যান্ড্রয়েড কিছু অনুমতি আটকে রাখে। ফোনের সেটিংস থেকে অ্যাপস, তারপর দুলজাহ খুলুন। উপরের তিনটি ডট চেপে “Allow restricted settings” বাছুন, তারপর অনুমতিটি আবার চালু করুন। এটি শুধু অ্যাপ লকের জন্য লাগে, বাকি সব এমনিতেই চলে।" },
        { q: "নতুন সংস্করণ কীভাবে পাব?", a: "এখান থেকে নেওয়া অ্যাপ নিজে নিজে আপডেট হয় না। মাঝে মাঝে এসে দেখুন, নতুনটি নামিয়ে পুরোনোটির ওপরেই ইনস্টল করুন। আগে পুরোনোটি মুছবেন না, তাহলে আপনার সব হিসাব থেকে যাবে।" },
        { store: true, q: "প্লে স্টোরে এলে কী হবে?", a: "এই পাতাতেই জানতে পারবেন। আমরা এমনভাবে করছি, যেন এখান থেকে নেওয়া অ্যাপটিও প্লে স্টোর থেকে আপডেট হয় আর আপনার হিসাব থেকে যায়। তবু নিশ্চিন্ত থাকতে মাঝে মাঝে অ্যাপের সেটিংস থেকে একটি ব্যাকআপ ফাইল সেভ করে রাখুন।" },
        { q: "ফাইলটি আসল কি না বুঝব কীভাবে?", a: "শুধু এই পাতা বা GitHub-এ এই প্রকল্প থেকেই নিন। ফাইলটির একটি আঙুলের ছাপ আছে, SHA-256, চাইলে মিলিয়ে দেখতে পারেন:", fingerprint: true },
        { q: "অ্যাপটি আমার সম্পর্কে কী জানে?", a: "অ্যাকাউন্ট নেই, ট্র্যাকিং নেই, আপনার সব হিসাব আপনার ফোনেই থাকে। পুরোটা লেখা আছে [গোপনীয়তা নীতিতে]।" },
      ],
    },
  },
};
