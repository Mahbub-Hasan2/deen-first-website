import type { Lang } from "./topics";

/** The page for people who make videos and posts, `/share` and `/bn/share`. Everything in it can be said truthfully before the app is published. */
type Creators = {
  name: string;
  title: string;
  description: string;
  heading: string;
  lead: string;
  button: string;
  note: string;
  alt: string;
  invite: { title: string; text: string; button: string };
  why: { title: string; items: { name: string; text: string }[] };
  scripts: { title: string; text: string; list: { name: string; text: string }[] };
  ideas: { title: string; list: { name: string; text: string }[] };
  kit: { title: string; text: string; posters: string[]; post: string; story: string; all: string; allText: string; logo: string; icon: string };
  captions: { title: string; list: string[] };
  permission: { title: string; text: string[]; asksTitle: string; asks: string[] };
  send: { title: string; text: string; message: string; copy: string };
  copy: string;
  copied: string;
};

export const creators: Record<Lang, Creators> = {
  en: {
    name: "For creators",
    title: "Share Deen First: free scripts, pictures and captions for creators",
    description: "Make a video or a post about Deen First, the free Islamic app without ads. Ready scripts, captions, posters, screenshots and logo, free to use in your content.",
    heading: "Your voice can bring someone back to the Quran",
    lead: "Deen First has no ads and nothing to sell, so it grows only when people tell each other. If you make videos or write posts, you can carry it further than we ever could.",
    button: "Get the pictures",
    note: "Free to use, also in videos that earn money.",
    alt: "The lock screen of the app: the Quran goal stands in the door with 2 pages left, and below it the button “Read now”.",
    invite: {
      title: "Do you make videos or write posts?",
      text: "Scripts, captions and pictures are ready for you. Take them, make them your own, and help this app reach someone who needs it.",
      button: "See what is ready for you",
    },
    why: {
      title: "Something you can recommend with a clear heart",
      items: [
        { name: "Nobody earns from it", text: "No ads, no subscription, nothing to buy. You are not selling anything to the people who trust you." },
        { name: "It respects them", text: "No account and no tracking. What people record stays on their own phone." },
        { name: "Everything is open", text: "The whole code can be read by anyone. You don’t have to take our word for it." },
        { name: "Almost everyone knows the feeling", text: "You meant to read Quran, and an hour went by on the phone. Your viewers will know what you are talking about." },
      ],
    },
    scripts: {
      title: "Say it in your own words, or start with these",
      text: "Change whatever you like. It is best when it sounds like you.",
      list: [
        {
          name: "Short video, about 30 seconds",
          text: "Be honest. How many times did you open Facebook today?\nAnd how many times did you open the Quran?\n\nI’m not judging you. I ask myself the same thing.\n\nThere is an app being made for exactly this. It’s called Deen First. You choose the apps that take your time, and before they open, it reminds you of today’s Quran.\n\nIt’s free, and there are no ads. It’s not in the stores yet, but you can already see it. The link is in the description.\n\nSend this to the friend you want to read Quran with.",
        },
        {
          name: "Longer video, about 1 minute",
          text: "We all make this promise: from tomorrow I will read Quran every day.\nThen tomorrow comes, the phone is in our hand, and the day is gone.\n\nMaybe we don’t lack the will. Maybe we need something that reminds us at the right moment.\n\nThat is the idea of Deen First. You decide how much you want to do today, perhaps two pages of Quran and a hundred Istighfar. When you open YouTube or Facebook, your own goal stands there first. Phone calls and SMS are never blocked.\n\nIt also has prayer times, a Qibla compass, a Tasbih counter and Suhoor and Iftar times, and it works without internet.\n\nWhat I like most: no ads, no account, and all of its code is open.\n\nThe app is still being built and is not in the stores yet. Have a look at the website, the link is below. And tell me in the comments: which app takes most of your time?",
        },
      ],
    },
    ideas: {
      title: "Ideas for your next video",
      list: [
        { name: "My screen time, honestly", text: "Show your own screen time of last week. Then ask how much of it could have been Quran." },
        { name: "One question on the street", text: "“Which app do you open first in the morning?” Let people answer, without making anyone feel small." },
        { name: "Two pages take this long", text: "Read two pages with a clock running. Many will be surprised how little time it is." },
        { name: "Seven days, Quran before Facebook", text: "Try it yourself for a week and tell what happened, the hard days too. You can start without the app, and do it again with the app when it is out." },
      ],
    },
    kit: {
      title: "Pictures, ready to post",
      text: "Touch one to save it.",
      posters: ["You want to read Quran. Your phone takes over.", "An app lock that puts the Quran first", "The Quran, always open at your place"],
      post: "Post",
      story: "Story and Reels",
      all: "Download everything",
      allText: "All posters, seven screenshots and the logo in one ZIP file",
      logo: "Logo",
      icon: "Icon",
    },
    captions: {
      title: "Captions to copy",
      list: [
        "You want to read Quran, and your phone takes the time? You are not alone.\n\nDeen First is a free app being made for us: Quran first, then everything else. No ads, no account.\n\nHave a look: {link}\n\n#DeenFirst #Quran #Muslim",
        "What if YouTube waited until you had read your two pages?\n\nThat is Deen First, a free Islamic app without ads. Coming to Android.\n\n{link}\n\n#DeenFirst #IslamicApp #QuranDaily",
      ],
    },
    permission: {
      title: "Yes, you may use all of it",
      text: [
        "You may use the logo, screenshots, posters and texts on this page for free in videos, posts and articles about Deen First, also when your video, channel or page earns money. You don’t have to ask first, and you may crop and resize the pictures.",
        "This permission is given by Munir Uddin Mahbub, the maker of Deen First. It is for content about the app. Please don’t use the name or logo for another app or product, or in a way that suggests you speak for Deen First. For every other use, the licence stays CC BY-NC-SA 4.0.",
      ],
      asksTitle: "Three small requests",
      asks: [
        "Say only what the app really does. There is no built-in Adhan recording, no Quran audio and no adhkar from the hadith yet.",
        "Say what you truly think. If something is not good, say that too. It helps us make it better.",
        "Please don’t promise a reward in the name of the app, and don’t shame anyone. A gentle reminder reaches further.",
      ],
    },
    send: {
      title: "No channel? Tell one person.",
      text: "One message to a friend, or to your family group, is a beginning too.",
      message: "Assalamu alaikum! I found a free Islamic app that is being made: before Facebook or YouTube opens, it reminds you of today’s Quran. No ads. Have a look:",
      copy: "Copy the link",
    },
    copy: "Copy",
    copied: "Copied",
  },
  bn: {
    name: "প্রচারে সঙ্গী হোন",
    title: "Deen First প্রচারে সঙ্গী হোন: ফ্রি স্ক্রিপ্ট, ছবি ও ক্যাপশন",
    description: "বিজ্ঞাপনমুক্ত ফ্রি ইসলামিক অ্যাপ Deen First নিয়ে ভিডিও বা পোস্ট বানান। তৈরি স্ক্রিপ্ট, ক্যাপশন, পোস্টার, স্ক্রিনশট ও লোগো, সবই ফ্রিতে ব্যবহার করতে পারবেন।",
    heading: "আপনার একটা ভিডিওতে কেউ হয়তো আবার কুরআন খুলবে",
    lead: "Deen First-এ বিজ্ঞাপন নেই, বিক্রি করার কিছুও নেই। তাই এটি ছড়ায় শুধু মানুষের মুখে মুখে। আপনি ভিডিও বানান বা লেখেন? তাহলে আমরা যেখানে পৌঁছাতে পারি না, আপনি পারবেন।",
    button: "ছবিগুলো নিন",
    note: "ব্যবহার একদম ফ্রি, ভিডিও থেকে আয় হলেও।",
    alt: "অ্যাপের লক স্ক্রিন: দরজায় কুরআনের লক্ষ্য, আর ২ পৃষ্ঠা বাকি, নিচে “এখন পড়ি” বোতাম।",
    invite: {
      title: "আপনি কি ভিডিও বানান বা লেখেন?",
      text: "স্ক্রিপ্ট, ক্যাপশন আর ছবি আপনার জন্য তৈরি করে রেখেছি। নিন, নিজের মতো সাজান, আর অ্যাপটা পৌঁছে দিন এমন কারও কাছে, যার এটা দরকার।",
      button: "আপনার জন্য কী আছে দেখুন",
    },
    why: {
      title: "যা নিশ্চিন্ত মনে মানুষকে বলতে পারেন",
      items: [
        { name: "কারও ব্যবসা নয়", text: "বিজ্ঞাপন নেই, সাবস্ক্রিপশন নেই, কেনার কিছু নেই। যাঁরা আপনাকে বিশ্বাস করেন, তাঁদের কাছে আপনি কিছু বিক্রি করছেন না।" },
        { name: "মানুষকে সম্মান করে", text: "অ্যাকাউন্ট লাগে না, কেউ ট্র্যাক করে না। যে যা লিখে রাখেন, তা তাঁর নিজের ফোনেই থাকে।" },
        { name: "সবকিছু খোলা", text: "পুরো কোড যে কেউ দেখতে পারেন। শুধু আমাদের মুখের কথায় বিশ্বাস করতে হবে না।" },
        { name: "এই কষ্টটা সবার চেনা", text: "কুরআন পড়ব ভেবেছিলাম, এক ঘণ্টা চলে গেল ফোনে। আপনি কী বলছেন, দর্শক এক কথাতেই বুঝবেন।" },
      ],
    },
    scripts: {
      title: "নিজের ভাষায় বলুন, শুরুটা এখান থেকে",
      text: "যেভাবে খুশি বদলে নিন। আপনার নিজের মতো শোনালেই সবচেয়ে ভালো।",
      list: [
        {
          name: "ছোট ভিডিও, প্রায় ৩০ সেকেন্ড",
          text: "সত্যি করে বলেন তো, আজ ফেসবুক কতবার খুলেছেন?\nআর কুরআন?\n\nআপনাকে লজ্জা দিচ্ছি না। প্রশ্নটা আমি নিজেকেও করি।\n\nঠিক এই জায়গাটার জন্যই একটা অ্যাপ তৈরি হচ্ছে, নাম Deen First। যে অ্যাপগুলো আপনার সময় নিয়ে নেয়, সেগুলো বেছে দেবেন। খুলতে গেলেই সে আগে মনে করিয়ে দেবে আজকের কুরআনের কথা।\n\nএকদম ফ্রি, কোনো বিজ্ঞাপন নেই। স্টোরে এখনো আসেনি, তবে কেমন হচ্ছে এখনই দেখতে পারেন। লিংক ডেসক্রিপশনে।\n\nযার সাথে মিলে কুরআন পড়তে চান, ভিডিওটা তাকে পাঠিয়ে দিন।",
        },
        {
          name: "একটু বড় ভিডিও, প্রায় ১ মিনিট",
          text: "আমরা সবাই একটা কথা নিজেকে দিই: কাল থেকে প্রতিদিন কুরআন পড়ব।\nতারপর কাল আসে, হাতে ফোন আসে, আর দিনটা চলে যায়।\n\nহয়তো আমাদের ইচ্ছার অভাব নেই। হয়তো দরকার এমন কিছু, যা ঠিক সময়ে মনে করিয়ে দেবে।\n\nDeen First-এর ভাবনাটা এটাই। আজ কতটুকু করবেন, আপনিই ঠিক করবেন। ধরেন দুই পৃষ্ঠা কুরআন আর একশ বার ইস্তিগফার। এরপর ইউটিউব বা ফেসবুক খুলতে গেলে আগে সামনে আসবে আপনার নিজের সেই লক্ষ্য। ফোনকল আর এসএমএস কখনো আটকায় না।\n\nসাথে আছে নামাজের সময়, কিবলা, তাসবিহ, সেহরি-ইফতারের সময়, আর চলে ইন্টারনেট ছাড়াই।\n\nআমার সবচেয়ে ভালো লেগেছে যেটা: বিজ্ঞাপন নেই, অ্যাকাউন্ট লাগে না, আর পুরো কোড সবার জন্য খোলা।\n\nঅ্যাপটা এখনো তৈরি হচ্ছে, স্টোরে আসেনি। ওয়েবসাইটটা দেখে আসতে পারেন, লিংক নিচে। আর কমেন্টে লিখুন, কোন অ্যাপটা আপনার সবচেয়ে বেশি সময় নেয়?",
        },
      ],
    },
    ideas: {
      title: "পরের ভিডিওর জন্য কিছু ভাবনা",
      list: [
        { name: "আমার স্ক্রিন টাইম, খোলাখুলি", text: "গত সপ্তাহের নিজের স্ক্রিন টাইম দেখান। তারপর প্রশ্ন করুন, এর কতটুকু কুরআনের হতে পারত?" },
        { name: "রাস্তায় একটাই প্রশ্ন", text: "“সকালে উঠে প্রথমে কোন অ্যাপ খোলেন?” মানুষকে বলতে দিন, কাউকে ছোট না করে।" },
        { name: "দুই পৃষ্ঠা পড়তে কতক্ষণ লাগে?", text: "ঘড়ি চালিয়ে দুই পৃষ্ঠা পড়ুন। এত কম সময় লাগে দেখে অনেকেই অবাক হবেন।" },
        { name: "৭ দিন, ফেসবুকের আগে কুরআন", text: "নিজে এক সপ্তাহ চেষ্টা করে কী হলো বলুন, কঠিন দিনগুলোর কথাও। অ্যাপ ছাড়াই এখন শুরু করা যায়, অ্যাপ এলে আবার অ্যাপ নিয়ে করবেন।" },
      ],
    },
    kit: {
      title: "পোস্ট করার জন্য তৈরি ছবি",
      text: "যেটা ভালো লাগে, চাপ দিয়ে নামিয়ে নিন।",
      posters: ["কুরআন পড়তে চান, সময় চলে যায় ফোনে?", "যে অ্যাপ লক কুরআনকে আগে রাখে", "কুরআন শরিফ, আপনার থামার জায়গাতেই খোলা"],
      post: "পোস্ট",
      story: "স্টোরি ও রিলস",
      all: "সব একসাথে নামান",
      allText: "সব পোস্টার, সাতটি স্ক্রিনশট ও লোগো, একটি ZIP ফাইলে",
      logo: "লোগো",
      icon: "আইকন",
    },
    captions: {
      title: "কপি করার মতো ক্যাপশন",
      list: [
        "কুরআন পড়তে চান, অথচ সময় চলে যায় ফোনে? আপনি একা নন।\n\nআমাদের জন্যই তৈরি হচ্ছে ফ্রি একটা অ্যাপ, Deen First। আগে কুরআন, তারপর বাকি সব। বিজ্ঞাপন নেই, অ্যাকাউন্ট লাগে না।\n\nদেখে আসুন: {link}\n\n#DeenFirst #কুরআন #ইসলামিক_অ্যাপ",
        "দুই পৃষ্ঠা কুরআন পড়া পর্যন্ত ইউটিউব যদি অপেক্ষা করত?\n\nএটাই Deen First, বিজ্ঞাপনমুক্ত ফ্রি ইসলামিক অ্যাপ। অ্যান্ড্রয়েডে আসছে ইনশাআল্লাহ।\n\n{link}\n\n#DeenFirst #কুরআন #দ্বীন",
      ],
    },
    permission: {
      title: "হ্যাঁ, সবই ব্যবহার করতে পারবেন",
      text: [
        "এই পাতার লোগো, স্ক্রিনশট, পোস্টার ও লেখা Deen First নিয়ে বানানো ভিডিও, পোস্ট বা লেখায় ফ্রিতে ব্যবহার করতে পারবেন, আপনার ভিডিও, চ্যানেল বা পেজ থেকে আয় হলেও। আগে জিজ্ঞেস করতে হবে না। ছবি কেটে বা ছোট-বড় করেও নিতে পারেন।",
        "এই অনুমতি দিচ্ছেন Deen First-এর নির্মাতা মুনির উদ্দিন মাহবুব। এটি শুধু এই অ্যাপ নিয়ে বানানো কন্টেন্টের জন্য। নাম বা লোগো অন্য কোনো অ্যাপ বা পণ্যে ব্যবহার করবেন না, আর এমনভাবেও নয় যেন মনে হয় আপনি Deen First-এর পক্ষ থেকে বলছেন। অন্য সব ব্যবহারে আগের লাইসেন্সই থাকছে: CC BY-NC-SA 4.0।",
      ],
      asksTitle: "ছোট তিনটি অনুরোধ",
      asks: [
        "অ্যাপ যা করে, শুধু সেটাই বলুন। অ্যাপে এখনো আজানের রেকর্ডিং, কুরআনের অডিও ও হাদিসের আজকার নেই।",
        "মন থেকে যা মনে হয়, তা-ই বলুন। কিছু ভালো না লাগলে সেটাও। তাতে অ্যাপটা আরও ভালো হবে।",
        "অ্যাপের নামে সওয়াবের প্রতিশ্রুতি দেবেন না, কাউকে লজ্জাও দেবেন না। নরম কথা অনেক দূর যায়।",
      ],
    },
    send: {
      title: "চ্যানেল নেই? একজনকে বলুন।",
      text: "একজন বন্ধুকে বা পরিবারের গ্রুপে একটা মেসেজ, সেটাও একটা শুরু।",
      message: "আসসালামু আলাইকুম! একটা ফ্রি ইসলামিক অ্যাপ তৈরি হচ্ছে: ফেসবুক বা ইউটিউব খোলার আগে আজকের কুরআনের কথা মনে করিয়ে দেয়। কোনো বিজ্ঞাপন নেই। দেখে আসুন:",
      copy: "লিংক কপি করুন",
    },
    copy: "কপি করুন",
    copied: "কপি হয়েছে",
  },
};
