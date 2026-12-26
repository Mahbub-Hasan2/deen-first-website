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
  /** What one video can do, told as a small scene. It is a wish, not a promise. */
  scene: { title: string; lines: string[]; end: string };
  app: { title: string; text: string; steps: { name: string; text: string }[] };
  why: { title: string; items: { name: string; text: string }[] };
  start: { title: string; steps: { name: string; text: string; link: string; href: string }[] };
  doubts: { title: string; list: { q: string; a: string }[] };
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
    button: "First, see what it does",
    note: "Everything is ready for you. It is all free to use.",
    alt: "The lock screen of the app: the Quran goal stands in the door with 2 pages left, and below it the button “Read now”.",
    invite: {
      title: "Do you make videos or write posts?",
      text: "Someone scrolling tonight may open the Quran again because of one video of yours. We explain the app to you, and everything you need for the video is ready.",
      button: "See how you can help",
    },
    scene: {
      title: "Imagine someone tonight",
      lines: [
        "It is late. Someone is lying in bed, scrolling from one video to the next.",
        "Then yours comes. You ask, very calmly: “When did you last open the Quran?”",
        "The thumb stops. Perhaps they have been asking themselves the same thing for a long time.",
        "They put the phone down and pick up the Mushaf. Just one page.",
      ],
      end: "You may never know their name. But it began with your video.",
    },
    app: {
      title: "What does Deen First do?",
      text: "In one sentence: it puts today’s Quran and Amal ahead of the apps that take your time. Try it here, then you can explain it to anyone.",
      steps: [
        { name: "You decide for today", text: "Perhaps two pages of Quran and a hundred Istighfar. As much as you can manage." },
        { name: "You choose the apps that wait", text: "Facebook, YouTube, games. Phone calls and SMS always stay open." },
        { name: "Your goal comes first", text: "Open one of them, and today’s goal stands before it. When it is done, your apps are open." },
      ],
    },
    why: {
      title: "Why make a video about it?",
      items: [
        { name: "Everyone knows this feeling", text: "You meant to read Quran, and an hour went by on the phone. You don’t have to explain it. Your viewers live it, and they will have something to say." },
        { name: "You can recommend it with a clear heart", text: "No ads, no subscription, no tracking, and all of the code is open. You are not selling anything to the people who trust you." },
        { name: "The work is half done", text: "Ideas, scripts, captions and pictures are ready below. Bring your voice and your own way of telling it." },
        { name: "Your work stays yours", text: "Say what you honestly think. You may use everything here for free, even if your video earns money." },
      ],
    },
    start: {
      title: "Three steps to your video",
      steps: [
        { name: "Choose an idea", text: "Four ideas that need nothing but your phone.", link: "See the ideas", href: "#ideas" },
        { name: "Take a script and the pictures", text: "Change the words until they sound like you.", link: "Go to the scripts", href: "#scripts" },
        { name: "Publish it with the link", text: "Copy a caption, the link is already in it.", link: "Copy a caption", href: "#captions" },
      ],
    },
    doubts: {
      title: "Perhaps you are thinking",
      list: [
        { q: "“My channel is small.”", a: "That is fine. The people who follow you know you, and a word from someone they know counts for a lot." },
        { q: "“I don’t want to show my face.”", a: "You don’t have to. Your voice over the screenshots is enough, or just a poster with a caption." },
        { q: "“Will I be paid?”", a: "No. The app earns nothing, so we cannot pay, and we would rather say so now. If you help, it is because you believe in it." },
        { q: "“The app isn’t out yet. Why now?”", a: "Because the question already matters: how much of our day does the phone take? You can speak about that today. Or prepare your video now and publish it when the app is out." },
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
    button: "আগে অ্যাপটা বুঝে নিন",
    note: "আপনার জন্য সব তৈরি আছে, একদম ফ্রি।",
    alt: "অ্যাপের লক স্ক্রিন: দরজায় কুরআনের লক্ষ্য, আর ২ পৃষ্ঠা বাকি, নিচে “এখন পড়ি” বোতাম।",
    invite: {
      title: "আপনি কি ভিডিও বানান বা লেখেন?",
      text: "আজ রাতে ফোনে ডুবে থাকা কেউ হয়তো আপনার একটা ভিডিও দেখেই আবার কুরআন খুলবে। অ্যাপটা আমরা সহজ করে বুঝিয়ে দেব, ভিডিওর জন্য যা লাগে তা-ও তৈরি আছে।",
      button: "কীভাবে পাশে থাকবেন, দেখুন",
    },
    scene: {
      title: "আজ রাতের কথা ভাবুন",
      lines: [
        "অনেক রাত। কেউ একজন বিছানায় শুয়ে একটার পর একটা ভিডিও দেখে যাচ্ছে।",
        "হঠাৎ আপনার ভিডিওটা এল। আপনি খুব শান্ত গলায় বললেন, “শেষ কবে কুরআন খুলেছেন?”",
        "আঙুলটা থেমে গেল। এই প্রশ্নটা হয়তো সে নিজেকেও অনেকদিন ধরে করছে।",
        "ফোনটা রেখে সে মুসহাফটা হাতে নিল। মাত্র একটা পৃষ্ঠা।",
      ],
      end: "তার নাম হয়তো কোনোদিন জানবেন না। কিন্তু শুরুটা হয়েছিল আপনার ভিডিও থেকে।",
    },
    app: {
      title: "Deen First আসলে কী করে?",
      text: "এক কথায়: যে অ্যাপগুলো আপনার সময় নিয়ে নেয়, তাদের আগে রাখে আজকের কুরআন ও আমল। এখানেই চাপ দিয়ে দেখুন, তারপর যে কাউকে সহজেই বোঝাতে পারবেন।",
      steps: [
        { name: "আজ কতটুকু, আপনিই ঠিক করেন", text: "হতে পারে দুই পৃষ্ঠা কুরআন আর একশ বার ইস্তিগফার। যতটুকু আপনি পারবেন।" },
        { name: "কোন অ্যাপ অপেক্ষা করবে, বেছে দেন", text: "ফেসবুক, ইউটিউব, গেম। ফোনকল আর এসএমএস সব সময় খোলা থাকে।" },
        { name: "আগে আসে আপনার লক্ষ্য", text: "ওই অ্যাপ খুলতে গেলে সামনে আসে আজকের লক্ষ্য। শেষ হলেই অ্যাপ খোলা।" },
      ],
    },
    why: {
      title: "এটা নিয়ে ভিডিও বানাবেন কেন?",
      items: [
        { name: "এই কষ্টটা সবার চেনা", text: "কুরআন পড়ব ভেবেছিলাম, এক ঘণ্টা চলে গেল ফোনে। এটা কাউকে বোঝাতে হয় না। দর্শক নিজেই এর ভেতর দিয়ে যান, তাই তাঁদেরও বলার কিছু থাকবে।" },
        { name: "নিশ্চিন্ত মনে বলতে পারবেন", text: "বিজ্ঞাপন নেই, সাবস্ক্রিপশন নেই, কেউ ট্র্যাক করে না, পুরো কোডও খোলা। যাঁরা আপনাকে বিশ্বাস করেন, তাঁদের কাছে আপনি কিছু বিক্রি করছেন না।" },
        { name: "অর্ধেক কাজ করাই আছে", text: "আইডিয়া, স্ক্রিপ্ট, ক্যাপশন, ছবি, সব নিচে তৈরি। আপনি শুধু আপনার কণ্ঠ আর বলার ধরনটা নিয়ে আসুন।" },
        { name: "ভিডিও আপনার, কথাও আপনার", text: "মন থেকে যা মনে হয়, তা-ই বলুন। এখানকার সবকিছু ফ্রিতে ব্যবহার করতে পারবেন, ভিডিও থেকে আয় হলেও।" },
      ],
    },
    start: {
      title: "তিন ধাপেই আপনার ভিডিও",
      steps: [
        { name: "একটা আইডিয়া বেছে নিন", text: "চারটি আইডিয়া আছে, লাগবে শুধু হাতের ফোনটা।", link: "আইডিয়াগুলো দেখুন", href: "#ideas" },
        { name: "স্ক্রিপ্ট ও ছবি নিন", text: "কথাগুলো বদলে নিন, যতক্ষণ না নিজের মতো শোনায়।", link: "স্ক্রিপ্টে যান", href: "#scripts" },
        { name: "লিংকসহ পোস্ট করুন", text: "ক্যাপশন কপি করলেই হবে, লিংক ভেতরেই আছে।", link: "ক্যাপশন নিন", href: "#captions" },
      ],
    },
    doubts: {
      title: "হয়তো ভাবছেন",
      list: [
        { q: "“আমার চ্যানেল তো ছোট”", a: "তাতে কী! যাঁরা আপনাকে দেখেন, তাঁরা আপনাকে চেনেন। আর চেনা মানুষের একটা কথার দাম অনেক।" },
        { q: "“ক্যামেরার সামনে আসতে চাই না”", a: "আসতে হবে না। স্ক্রিনশটের ওপর আপনার কণ্ঠই যথেষ্ট, অথবা শুধু একটা পোস্টার আর ক্যাপশন।" },
        { q: "“এর জন্য কি টাকা পাব?”", a: "না। অ্যাপটা থেকে কোনো আয় নেই, তাই আমরা টাকা দিতে পারি না। কথাটা আগেই বলে রাখা ভালো। পাশে থাকলে থাকবেন মন থেকে।" },
        { q: "“অ্যাপ তো এখনো আসেনি, এখন কেন?”", a: "কারণ প্রশ্নটা আজকেরই: আমাদের দিনের কতটুকু ফোনে চলে যায়? এ নিয়ে আজই বলা যায়। চাইলে ভিডিওটা এখন বানিয়ে রাখুন, অ্যাপ এলে প্রকাশ করবেন।" },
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
