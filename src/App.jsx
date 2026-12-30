import { useEffect, useMemo, useRef, useState } from "react";
import logo from "./logo2.png"
import {
  allahNames,
  battleProfiles,
  battleSections,
  bookTitles,
  boysNames,
  communityFeedbacks,
  companionProfiles,
  girlsNames,
  hadithBooks,
  hadithsByBook,
  mosques,
  prophetNames,
  prophetProfiles,
} from "./islamicData";
import "./App.css";
import "./App-tab.css";
import "./App-mobile.css";

const photos = {
  mosque:
    "https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=1400&q=85",
  desert:
    "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=1400&q=85",
  library:
    "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1400&q=85",
  road: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=85",
  friends:
    "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=85",
  sunrise:
    "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1000&q=85",
  sunset:
    "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1000&q=85",
  quran:
    "https://images.unsplash.com/photo-1609599006353-e629aaabfeae?auto=format&fit=crop&w=1400&q=85",
};

const interfaceTranslations = {
  en: {
    language: "Language",
    donate: "Donate",
    backHome: "← Home",
    currentTime: "LOCAL TIME",
    upNext: "NEXT NAMAZ",
    azan: "AZAN",
    jamaah: "JAMAAH",
    sunrise: "Sunrise",
    zawal: "Zawal",
    sunset: "Sunset",
    tahajjud: "Tahajjud",
    midnight: "Midnight",
    categories: "Categories",
    nextPrayer: "Next Prayer",
    exploreAll: "Explore all →",
    dailyReminders: "Daily reminders",
    ayatOfTheDay: "AYAT OF THE DAY",
    hadithOfTheDay: "HADITH OF THE DAY",
    latestPosts: "Latest posts",
    seeAll: "See all →",
    feedbackTitle: "Feedback & testimonials",
    feedbackDescription:
      "Share a suggestion or tell us how Islam24 can serve you better.",
    feedbackPrivacy: "Feedback is saved only in this browser; it is not sent.",
    feedbackPlaceholder: "Write your feedback",
    saveFeedback: "Save feedback on this device",
    feedbackSaved:
      "Thank you. Your feedback is saved only for this browser session and has not been sent.",
    feedbackSaveError: "Could not save feedback in this browser.",
    aboutUs: "About us",
    help: "Help",
    privacy: "Privacy policy",
    disclaimer: "Disclaimer",
    tagline: "A thoughtful companion for learning, worship, and daily life.",
    footerExplore: "Explore",
    copyright: "All rights reserved.",
  },
  hi: {
    language: "भाषा",
    donate: "दान करें",
    backHome: "← होम",
    currentTime: "स्थानीय समय",
    upNext: "अगली नमाज़",
    azan: "अज़ान",
    jamaah: "जमाअत",
    sunrise: "सूर्योदय",
    zawal: "ज़वाल",
    sunset: "सूर्यास्त",
    tahajjud: "तहज्जुद",
    midnight: "आधी रात",
    categories: "श्रेणियाँ",
    nextPrayer: "अगली नमाज़",
    exploreAll: "सभी देखें →",
    dailyReminders: "आज की याद दिलाने वाली बातें",
    ayatOfTheDay: "आज की आयत",
    hadithOfTheDay: "आज की हदीस",
    latestPosts: "नवीनतम लेख",
    seeAll: "सभी देखें →",
    feedbackTitle: "सुझाव और प्रतिक्रिया",
    feedbackDescription:
      "अपना सुझाव दें या बताएं कि Islam24 आपकी बेहतर सेवा कैसे कर सकता है।",
    feedbackPrivacy:
      "प्रतिक्रिया केवल इसी ब्राउज़र में सेव होती है; भेजी नहीं जाती।",
    feedbackPlaceholder: "अपनी प्रतिक्रिया लिखें",
    saveFeedback: "इस डिवाइस पर प्रतिक्रिया सेव करें",
    feedbackSaved:
      "धन्यवाद। आपकी प्रतिक्रिया केवल इस ब्राउज़र सत्र में सेव है; इसे भेजा नहीं गया है।",
    feedbackSaveError: "इस ब्राउज़र में प्रतिक्रिया सेव नहीं हो सकी।",
    aboutUs: "हमारे बारे में",
    help: "सहायता",
    privacy: "गोपनीयता नीति",
    disclaimer: "अस्वीकरण",
    tagline: "सीखने, इबादत और दैनिक जीवन के लिए एक विचारशील साथी।",
    footerExplore: "देखें",
    copyright: "सर्वाधिकार सुरक्षित।",
  },
  ur: {
    language: "زبان",
    donate: "عطیہ دیں",
    backHome: "← ہوم",
    currentTime: "مقامی وقت",
    upNext: "اگلی نماز",
    azan: "اذان",
    jamaah: "جماعت",
    sunrise: "طلوع آفتاب",
    zawal: "زوال",
    sunset: "غروب آفتاب",
    tahajjud: "تہجد",
    midnight: "آدھی رات",
    categories: "موضوعات",
    nextPrayer: "اگلی نماز",
    exploreAll: "سب دیکھیں ←",
    dailyReminders: "روزانہ کی یاددہانیاں",
    ayatOfTheDay: "آج کی آیت",
    hadithOfTheDay: "آج کی حدیث",
    latestPosts: "تازہ تحریریں",
    seeAll: "سب دیکھیں ←",
    feedbackTitle: "آپ کی رائے",
    feedbackDescription:
      "اپنی تجویز دیں یا بتائیں کہ اسلام 24 آپ کی بہتر خدمت کیسے کر سکتا ہے۔",
    feedbackPrivacy:
      "رائے صرف اسی براؤزر میں محفوظ ہوتی ہے؛ بھیجی نہیں جاتی۔",
    feedbackPlaceholder: "اپنی رائے لکھیں",
    saveFeedback: "اس ڈیوائس پر رائے محفوظ کریں",
    feedbackSaved:
      "شکریہ۔ آپ کی رائے صرف اس براؤزر سیشن میں محفوظ ہے؛ اسے بھیجا نہیں گیا۔",
    feedbackSaveError: "اس براؤزر میں رائے محفوظ نہیں ہو سکی۔",
    aboutUs: "ہمارے بارے میں",
    help: "مدد",
    privacy: "رازداری کی پالیسی",
    disclaimer: "دستبرداری",
    tagline: "سیکھنے، عبادت اور روزمرہ زندگی کے لیے ایک بامقصد ساتھی۔",
    footerExplore: "مزید",
    copyright: "جملہ حقوق محفوظ ہیں۔",
  },
  ar: {
    language: "اللغة",
    donate: "تبرع",
    backHome: "الرئيسية ←",
    currentTime: "الوقت المحلي",
    upNext: "الصلاة القادمة",
    azan: "الأذان",
    jamaah: "الإقامة",
    sunrise: "الشروق",
    zawal: "الزوال",
    sunset: "الغروب",
    tahajjud: "التهجد",
    midnight: "منتصف الليل",
    categories: "الفئات",
    nextPrayer: "الصلاة القادمة",
    exploreAll: "استكشف الكل ←",
    dailyReminders: "تذكيرات يومية",
    ayatOfTheDay: "آية اليوم",
    hadithOfTheDay: "حديث اليوم",
    latestPosts: "أحدث المقالات",
    seeAll: "عرض الكل ←",
    feedbackTitle: "آراؤكم وملاحظاتكم",
    feedbackDescription:
      "شارك اقتراحًا أو أخبرنا كيف يمكن لإسلام 24 خدمتك بشكل أفضل.",
    feedbackPrivacy:
      "تُحفظ الملاحظات في هذا المتصفح فقط ولا يتم إرسالها.",
    feedbackPlaceholder: "اكتب ملاحظاتك",
    saveFeedback: "احفظ الملاحظات على هذا الجهاز",
    feedbackSaved:
      "شكرًا لك. حُفظت ملاحظاتك في جلسة المتصفح فقط ولم يتم إرسالها.",
    feedbackSaveError: "تعذر حفظ ملاحظاتك في هذا المتصفح.",
    aboutUs: "من نحن",
    help: "المساعدة",
    privacy: "سياسة الخصوصية",
    disclaimer: "إخلاء المسؤولية",
    tagline: "رفيق واعٍ للتعلم والعبادة والحياة اليومية.",
    footerExplore: "استكشف",
    copyright: "جميع الحقوق محفوظة.",
  },
};

const languageOptions = [
  ["en", "English"],
  ["hi", "हिन्दी"],
  ["ur", "اردو"],
  ["ar", "العربية"],
];

const footerPages = {
  about: {
    title: "About us",
    paragraphs: [
      "Islam24 brings Islamic learning, worship tools, and everyday reminders together in one accessible place.",
      "Our aim is to make it easier to explore trusted sources and useful topics with care and humility.",
    ],
  },
  help: {
    title: "Help",
    paragraphs: [
      "Use the categories and page links to browse Quran resources, hadith collections, prayer information, and articles.",
      "Prayer schedules are illustrative and can vary by location and calculation method. Consult a local mosque or qualified teacher when needed.",
    ],
  },
  privacy: {
    title: "Privacy policy",
    paragraphs: [
      "Islam24 stores preferences such as theme, language, and profile details locally in your browser. This demonstration does not send profile information to a server.",
      "Feedback entered on this page is kept only in the current browser session and is not submitted to Islam24.",
    ],
  },
  disclaimer: {
    title: "Disclaimer",
    paragraphs: [
      "Islam24 is provided for general educational purposes. Translations, summaries, sample prayer schedules, and historical details may require review against authoritative sources.",
      "This website is not a substitute for scholarly advice, professional services, or local religious guidance. Verify references and seek qualified advice for personal rulings.",
    ],
  },
};

const footerTitleKeys = {
  about: "aboutUs",
  help: "help",
  privacy: "privacy",
  disclaimer: "disclaimer",
};

const categoryLabels = {
  hi: {
    quran: "क़ुरआन",
    "pillars-of-islam": "इस्लाम के स्तंभ",
    "pillars-of-imaan": "ईमान के स्तंभ",
    namaz: "नमाज़",
    "allah-names": "अल्लाह के 99 नाम",
    donate: "दान करें",
    prayer: "नमाज़ के समय",
    prophets: "पैग़म्बर",
    books: "किताबें",
    caliphs: "ख़लीफ़ा",
    sahaba: "सहाबा",
    other: "सभी विषय",
    battles: "इस्लामी युद्ध",
    hajj: "हज",
    "history-of-islam": "इस्लाम का इतिहास",
    miracles: "इस्लामी चमत्कार",
    mosques: "मस्जिदें",
    names: "मुस्लिम नाम",
    muhaddis: "मुहद्दिस",
    posts: "लेख",
    "short-stories": "छोटी कहानियाँ",
    umrah: "उमरा",
    jannat: "जन्नत",
    jahannum: "जहन्नम",
    "dua-dhikr": "दुआ और ज़िक्र",
  },
  ur: {
    quran: "القرآن",
    "pillars-of-islam": "اسلام کے ارکان",
    "pillars-of-imaan": "ایمان کے ارکان",
    namaz: "نماز",
    "allah-names": "اللہ کے 99 نام",
    donate: "عطیہ",
    prayer: "نماز کے اوقات",
    prophets: "انبیاء",
    books: "کتابیں",
    caliphs: "خلفاء",
    sahaba: "صحابہ",
    other: "تمام موضوعات",
    battles: "اسلامی جنگیں",
    hajj: "حج",
    "history-of-islam": "اسلام کی تاریخ",
    miracles: "اسلامی معجزات",
    mosques: "مساجد",
    names: "مسلم نام",
    muhaddis: "محدثین",
    posts: "تحریریں",
    "short-stories": "مختصر کہانیاں",
    umrah: "عمرہ",
    jannat: "جنت",
    jahannum: "جہنم",
    "dua-dhikr": "دعا اور ذکر",
  },
  ar: {
    quran: "القرآن",
    "pillars-of-islam": "أركان الإسلام",
    "pillars-of-imaan": "أركان الإيمان",
    namaz: "الصلاة",
    "allah-names": "أسماء الله الحسنى",
    donate: "تبرع",
    prayer: "مواقيت الصلاة",
    prophets: "الأنبياء",
    books: "الكتب",
    caliphs: "الخلفاء",
    sahaba: "الصحابة",
    other: "كل الموضوعات",
    battles: "معارك إسلامية",
    hajj: "الحج",
    "history-of-islam": "تاريخ الإسلام",
    miracles: "معجزات إسلامية",
    mosques: "المساجد",
    names: "أسماء إسلامية",
    muhaddis: "علماء الحديث",
    posts: "مقالات",
    "short-stories": "قصص قصيرة",
    umrah: "العمرة",
    jannat: "الجنة",
    jahannum: "جهنم",
    "dua-dhikr": "الدعاء والذكر",
  },
};

function getInterfaceText(language, key) {
  return interfaceTranslations[language]?.[key] || interfaceTranslations.en[key];
}

function getCategoryLabel(language, page, label) {
  return categoryLabels[language]?.[page] || label;
}

const categories = [
  ["📖", "Al-Quran", "quran"],
  ["🕌", "Pillars: Islam", "pillars-of-islam"],
  ["🧭", "Pillars: Imaan", "pillars-of-imaan"],
  ["🕊️", "Prophets", "prophets"],
  ["📜", "Hadiths", "hadiths"],
  ["👥", "Sahaba", "sahaba"],
  ["🤲", "Dua & Dhikr", "dua-dhikr"],
  ["✨", "99 Names", "allah-names"],
];

const navigationDescriptions = {
  quran: "Read and reflect",
  "pillars-of-islam": "Five pillars of practice",
  "pillars-of-imaan": "Foundations of faith",
  prophets: "Stories and lessons",
  hadiths: "Prophetic narrations",
  sahaba: "Companions of the Prophet",
  "dua-dhikr": "Supplications and remembrance",
  "allah-names": "Names and meanings",
};

const posts = [
  {
    tag: "Quran reflection",
    title: "Finding hope through patience",
    summary: "A gentle reminder to meet difficult moments with hope and trust.",
    time: "3 min read · Ash-Sharh 94:5–6",
    image: photos.road,
    content: [
      "Difficult moments can make the way ahead feel uncertain. The Quran reminds us that hardship is not the end of the story, and that hope can remain beside us as we take the next step.",
      "Patience does not mean ignoring pain or facing every burden alone. It can mean asking for support, taking practical steps, and trusting that ease may come in ways we do not yet see.",
    ],
    quote: "For indeed, with hardship [will be] ease.",
    reference: "The Holy Quran, 94:5–6",
  },
  {
    tag: "Daily character",
    title: "Kindness brings us close",
    summary: "Small acts of care can bring warmth to the people around us.",
    time: "4 min read · Sahih al-Bukhari 13",
    image: photos.friends,
    content: [
      "Kindness often appears in small choices: listening carefully, offering help, or speaking gently. These actions can make the people around us feel seen and valued.",
      "The Prophet ﷺ taught care for others as part of faith. A simple act of consideration can strengthen trust and bring warmth to a home or community.",
    ],
  },
  {
    tag: "Mindful living",
    title: "Make room for gratitude",
    summary: "Pause to notice everyday blessings that are easy to overlook.",
    time: "3 min read · Al-Baqarah 2:152",
    image: photos.sunrise,
    content: [
      "Gratitude begins with noticing what is already present: a moment of rest, a kind word, or the people who support us. Pausing to recognize these gifts can change how we meet an ordinary day.",
      "The Quran connects remembrance and gratitude. Make a little room to reflect on what you appreciate and to express thanks through words and good actions.",
    ],
  },
  {
    tag: "Daily practice",
    title: "Find calm in remembrance",
    summary: "Make a little space in a busy day to remember Allah.",
    time: "3 min read · Ar-Ra’d 13:28",
    image: photos.sunset,
    content: [
      "A busy day can leave little space to pause. Setting aside a few quiet moments for remembrance can help bring attention back to what matters most.",
      "Start with a manageable routine, such as a short supplication or a few minutes of reflection. Consistency matters more than making a practice difficult to maintain.",
    ],
  },
  ...[
    {
      tag: "Quran reflection",
      title: "Begin again with sincere intention",
      summary: "A renewed intention can give ordinary actions a meaningful direction.",
      image: photos.quran,
      reference: "Sahih al-Bukhari 1",
      quote: "Actions are judged by intentions.",
      content: [
        "A fresh start does not require a perfect plan. It can begin with a clear intention to seek what is good and to act with care.",
        "When a task feels ordinary, remember why you chose it. Renewing a sincere intention can bring purpose to work, learning, and service.",
      ],
    },
    {
      tag: "Daily character",
      title: "Choose gentle words",
      summary: "Thoughtful speech can protect dignity and strengthen relationships.",
      image: photos.friends,
      reference: "Quran 17:53",
      quote: "Tell My servants to say that which is best.",
      content: [
        "Words can comfort, encourage, or wound. Pausing before responding gives us a chance to choose language that is honest without being harsh.",
        "Gentleness does not mean avoiding every difficult conversation. It means speaking with respect and giving others room to be heard.",
      ],
    },
    {
      tag: "Mindful living",
      title: "Make time for reflection",
      summary: "A quiet pause can help you notice what deserves your attention.",
      image: photos.sunrise,
      reference: "Quran 59:18",
      quote: "Let every soul look to what it has put forth for tomorrow.",
      content: [
        "A few minutes of reflection can help you see where your time and energy are going. Consider what brought benefit and what you might do differently.",
        "Keep reflection balanced: acknowledge mistakes, make amends where possible, and choose one practical step for the day ahead.",
      ],
    },
    {
      tag: "Daily practice",
      title: "Keep good deeds consistent",
      summary: "Small acts done regularly can become a steady source of good.",
      image: photos.road,
      reference: "Sahih al-Bukhari 6464",
      quote: "The most beloved deeds are those done consistently.",
      content: [
        "It is easy to begin with a routine that is too demanding. A small practice that fits your life is more likely to continue.",
        "Choose one beneficial action you can repeat: a short reading, helping someone, or setting aside time for prayer and remembrance.",
      ],
    },
    {
      tag: "Quran reflection",
      title: "Trust Allah while taking action",
      summary: "Reliance and practical effort can go together.",
      image: photos.desert,
      reference: "Quran 3:159",
      quote: "Then when you have decided, rely upon Allah.",
      content: [
        "Trust does not ask us to ignore our responsibilities. We can seek advice, prepare carefully, and make a sound decision.",
        "After doing what is within our ability, we can place the outcome in Allah’s care and meet uncertainty with patience.",
      ],
    },
    {
      tag: "Daily character",
      title: "Honour the trust you are given",
      summary: "Reliability in small responsibilities helps build lasting trust.",
      image: photos.library,
      reference: "Quran 4:58",
      quote: "Allah commands you to render trusts to whom they are due.",
      content: [
        "A trust may be a responsibility at home, a promise to a friend, or something shared with you at work. Treating it carefully shows respect for others.",
        "If you cannot meet a commitment, communicate early and honestly. Taking responsibility is an important part of keeping trust.",
      ],
    },
    {
      tag: "Mindful living",
      title: "Let gratitude shape your day",
      summary: "Notice blessings and let appreciation lead to beneficial action.",
      image: photos.sunset,
      reference: "Quran 14:7",
      quote: "If you are grateful, I will surely increase you.",
      content: [
        "Gratitude can begin with noticing what is often taken for granted: safety, companionship, food, or the chance to learn.",
        "Let appreciation become action. Share what you can, thank those who help you, and use your abilities in ways that benefit others.",
      ],
    },
    {
      tag: "Daily practice",
      title: "Make room for the Quran",
      summary: "A small, steady reading habit can deepen understanding over time.",
      image: photos.quran,
      reference: "Quran 38:29",
      quote: "A blessed Book which We have revealed to you, that they might reflect upon its verses.",
      content: [
        "You do not need to read a large amount at once. Begin with a manageable passage and take time to consider its meaning.",
        "Use a reliable translation or commentary when you need help, and let learning lead to thoughtful practice rather than a race to finish.",
      ],
    },
    {
      tag: "Daily character",
      title: "Give people the benefit of care",
      summary: "Listening with patience can help us respond more fairly.",
      image: photos.friends,
      reference: "Quran 49:12",
      content: [
        "We rarely know every detail behind another person’s words or actions. Before assuming the worst, pause and consider whether a respectful question could clarify the situation.",
        "Good assumptions do not mean accepting harm or ignoring facts. They help us avoid unfair suspicion while still setting healthy boundaries.",
      ],
    },
    {
      tag: "Mindful living",
      title: "Patience is an active choice",
      summary: "Patience can mean continuing wisely through a difficult moment.",
      image: photos.road,
      reference: "Quran 2:153",
      quote: "Indeed, Allah is with the patient.",
      content: [
        "Patience is not the absence of sadness or the denial of hardship. It can include asking for help and taking the next responsible step.",
        "When a situation cannot be changed immediately, focus on what is within reach and seek support from people you trust.",
      ],
    },
    {
      tag: "Daily practice",
      title: "Make prayer a point of return",
      summary: "Prayer offers a regular moment to pause and turn toward Allah.",
      image: photos.mosque,
      reference: "Quran 29:45",
      content: [
        "The daily prayers mark moments of worship across the day. Preparing for them can help create a pause amid work, study, and family life.",
        "If you are building consistency, start with practical reminders and learn the essentials from a trusted teacher. Progress can be steady and compassionate.",
      ],
    },
    {
      tag: "Daily character",
      title: "Forgive without forgetting wisdom",
      summary: "Forgiveness can release resentment while still allowing wise boundaries.",
      image: photos.sunset,
      reference: "Quran 42:40",
      content: [
        "Forgiveness is a personal process and should not be demanded from someone who has been hurt. It can take time, and safety must come first.",
        "Where reconciliation is appropriate, honest accountability and changed behaviour matter. It is also possible to let go of bitterness while keeping necessary boundaries.",
      ],
    },
    {
      tag: "Mindful living",
      title: "Seek knowledge with humility",
      summary: "Learning grows when curiosity is joined with care and good sources.",
      image: photos.library,
      reference: "Quran 20:114",
      quote: "My Lord, increase me in knowledge.",
      content: [
        "A sincere learner asks questions, checks sources, and recognizes when a matter requires guidance from someone qualified.",
        "Knowledge is not only collected; it should shape conduct. Let what you learn encourage honesty, mercy, and service.",
      ],
    },
    {
      tag: "Daily character",
      title: "Care for your neighbours",
      summary: "Consideration and practical help can make a neighbourhood stronger.",
      image: photos.friends,
      reference: "Sahih al-Bukhari 6014",
      content: [
        "Neighbourly care may be simple: checking in, keeping shared spaces clean, or offering help when someone is unwell.",
        "People around us may have different needs and backgrounds. Ask respectfully what would help, and honour their privacy and comfort.",
      ],
    },
    {
      tag: "Quran reflection",
      title: "Use your words to reconcile",
      summary: "A fair and gentle conversation can help repair strained relationships.",
      image: photos.sunrise,
      reference: "Quran 49:10",
      content: [
        "When conflict arises, listening to each person and checking the facts can prevent misunderstanding from growing.",
        "Reconciliation should be pursued with fairness and without pressuring anyone to accept harm. A trusted mediator can sometimes help.",
      ],
    },
    {
      tag: "Daily practice",
      title: "Share what you can",
      summary: "Generosity includes time, attention, encouragement, and material help.",
      image: photos.road,
      reference: "Quran 2:261",
      content: [
        "Giving does not have to be large to matter. A useful skill, a kind message, or a little time can ease someone’s day.",
        "Give in a way that respects the recipient’s dignity. Avoid making help a source of embarrassment or expecting praise in return.",
      ],
    },
  ].map((post) => ({
    ...post,
    time: `3 min read · ${post.reference}`,
  })),
];

const postsPerPage = 10;
const postsPageCount = Math.ceil(posts.length / postsPerPage);

const dailyAyats = [
  { text: "Indeed, with hardship comes ease.", reference: "Ash-Sharh 94:5–6" },
  {
    text: "Allah does not burden a soul beyond its capacity. asas asajss ah lorem10 sanga dajdgae kdhad adjye ",
    reference: "Al-Baqarah 2:286",
  },
  {
    text: "Indeed, Allah is with the patient.",
    reference: "Al-Baqarah 2:153",
  },
  {
    text: "Remember Me; I will remember you.",
    reference: "Al-Baqarah 2:152",
  },
  {
    text: "Surely, in the remembrance of Allah do hearts find comfort.",
    reference: "Ar-Ra'd 13:28",
  },
  {
    text: "Call upon Me; I will respond to you.",
    reference: "Ghafir 40:60",
  },
  {
    text: "Whoever relies upon Allah, He is sufficient for them.",
    reference: "At-Talaq 65:3",
  },
  {
    text: "Indeed, Allah loves those who rely upon Him.",
    reference: "Al-Imran 3:159",
  },
  {
    text: "And your Lord is going to give you, and you will be satisfied.",
    reference: "Ad-Duha 93:5",
  },
  {
    text: "Indeed, prayer prohibits immorality and wrongdoing.",
    reference: "Al-Ankabut 29:45",
  },
];

const dailyHadiths = [
  {
    text: "Deeds are judged by intentions, and each person receives according to what they intended.",
    reference: "Sahih al-Bukhari 1",
  },
  {
    text: "Faith includes wishing for others the good that you wish for yourself.",
    reference: "Sahih al-Bukhari 13",
  },
  {
    text: "Make matters easy, and do not drive people away.",
    reference: "Sahih al-Bukhari 69",
  },
  {
    text: "Modesty is a branch of faith.",
    reference: "Sahih Muslim 35",
  },
  {
    text: "Purification is part of faith.",
    reference: "Sahih Muslim 223",
  },
  {
    text: "Acts of charity include everyday goodness and remembrance.",
    reference: "Sahih Muslim 1006",
  },
  {
    text: "The one who begins a good practice receives its reward and the reward of those who follow it.",
    reference: "Sahih Muslim 1017",
  },
  {
    text: "Those who show mercy to others will receive mercy from Allah.",
    reference: "Sahih Muslim 2319",
  },
  {
    text: "Charity does not diminish wealth, and humility raises a person's honor.",
    reference: "Sahih Muslim 2588",
  },
  {
    text: "Gentleness beautifies whatever it is present in.",
    reference: "Sahih Muslim 2593",
  },
];

const dailyReminderRotationInterval = 2 * 60 * 1000;

const prayers = [
  { icon: "🌅", name: "Fajr", jamaahTime: "05:55 AM", jamaahMinutes: 385 },
  { icon: "☀️", name: "Dhuhr", jamaahTime: "01:15 PM", jamaahMinutes: 810 },
  { icon: "🌤️", name: "Asr", jamaahTime: "03:20 PM", jamaahMinutes: 940 },
  { icon: "🌇", name: "Maghrib", jamaahTime: "05:23 PM", jamaahMinutes: 1058 },
  { icon: "🌙", name: "Isha", jamaahTime: "07:30 PM", jamaahMinutes: 1185 },
];

const sunTimesLocation = {
  latitude: 26.8467,
  latitude: 27.2993674,
  longitude: 80.9462,
  longitude: 83.0847162,
};

function getSunTimeMinutes(value) {
  const match = typeof value === "string" && value.match(/T(\d{2}):(\d{2})/);
  if (!match) {
    throw new Error("The sun-times service returned an invalid time.");
  }
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) {
    throw new Error("The sun-times service returned an invalid time.");
  }
  return hour * 60 + minute;
}

function formatClockTime(totalMinutes) {
  const normalizedMinutes = ((totalMinutes % 1440) + 1440) % 1440;
  const hour = Math.floor(normalizedMinutes / 60);
  const minute = normalizedMinutes % 60;
  return `${String(hour % 12 || 12).padStart(2, "0")}:${String(minute).padStart(
    2,
    "0",
  )} ${hour >= 12 ? "PM" : "AM"}`;
}

function formatSunTime(value) {
  return formatClockTime(getSunTimeMinutes(value));
}

function formatZawalTime(sunrise, sunset) {
  const sunriseMinutes = getSunTimeMinutes(sunrise);
  const sunsetMinutes = getSunTimeMinutes(sunset);
  if (sunsetMinutes <= sunriseMinutes) {
    throw new Error("The sun-times service returned an invalid day.");
  }
  return formatClockTime(Math.round((sunriseMinutes + sunsetMinutes) / 2));
}

const pagePaths = {
  home: "/",
  about: "/about",
  help: "/help",
  privacy: "/privacy",
  disclaimer: "/disclaimer",
  feedback: "/feedback",
  prayer: "/prayer",
  quran: "/quran",
  mosques: "/mosques",
  "allah-names": "/allah-names",
  donate: "/donate",
  names: "/names",
  prophets: "/prophets",
  books: "/books",
  battles: "/battles",
  sahaba: "/sahaba",
  caliphs: "/caliphs",
  "pillars-of-islam": "/pillars-of-islam",
  "pillars-of-imaan": "/pillars-of-imaan",
  posts: "/posts",
  other: "/other",
  hadiths: "/hadiths",
  wallpapers: "/wallpapers",
  namaz: "/namaz",
  hajj: "/hajj",
  umrah: "/umrah",
  "hajj-umrah": "/hajj",
  jannat: "/jannat",
  jahannum: "/jahannum",
  "history-of-islam": "/history-of-islam",
  muhaddis: "/muhaddis",
  miracles: "/miracles",
  "short-stories": "/short-stories",
  "dua-dhikr": "/dua-dhikr",
};

const pageInfo = {
  feedback: [
    "COMMUNITY VOICES",
    "Feedback & testimonials",
    photos.friends,
  ],
  prayer: ["DAILY WORSHIP", "Prayer times", photos.sunrise],
  quran: ["THE HOLY QURAN", "The Holy Quran", photos.quran],
  mosques: ["PLACES OF WORSHIP", "Mosques around the world", photos.mosque],
  "allah-names": [
    "THE MOST BEAUTIFUL NAMES",
    "99 Names of Allah",
    photos.quran,
  ],
  donate: ["A LITTLE KINDNESS GOES A LONG WAY", "Donate", photos.friends],
  names: ["MEANINGS AND INSPIRATION", "Boys & Girls Names", photos.friends],
  prophets: ["MESSENGERS OF ALLAH", "Prophets in Islam", photos.desert],
  books: ["YOUR ISLAMIC LIBRARY", "Islamic Books", photos.library],
  battles: [
    "A JOURNEY THROUGH HISTORY",
    "Battles in Islamic History",
    photos.desert,
  ],
  sahaba: ["THE BEST OF GENERATIONS", "The Companions", photos.mosque],
  caliphs: [
    "A LEGACY OF LEADERSHIP",
    "The Rightly Guided Caliphs",
    photos.library,
  ],
  "pillars-of-islam": [
    "THE FOUNDATIONS OF PRACTICE",
    "Pillars of Islam",
    photos.mosque,
  ],
  "pillars-of-imaan": ["CORE BELIEFS", "Pillars of Imaan", photos.quran],
  posts: ["READ · REFLECT · REMEMBER", "Daily Posts", photos.road],
  other: ["EXPLORE ISLAM24", "All categories", photos.library],
  hadiths: ["HADITH COLLECTIONS", "Hadiths", photos.library],
  namaz: ["DAILY WORSHIP", "Namaz (Salah)", photos.mosque],
  "hajj-umrah": ["PILGRIMAGE", "Hajj & Umrah", photos.mosque],
  jannat: ["THE HEREAFTER", "Jannat", photos.sunrise],
  jahannum: ["THE HEREAFTER", "Jahannum", photos.sunset],
  "history-of-islam": ["PEOPLE AND EVENTS", "History of Islam", photos.library],
  muhaddis: ["PRESERVERS OF HADITH", "Muhaddis", photos.library],
  miracles: ["SIGNS BY ALLAH'S PERMISSION", "Miracles in Islam", photos.quran],
  "short-stories": ["AUTHENTIC NARRATIONS", "Short Stories", photos.library],
  wallpapers: ["ISLAMIC WALLPAPERS", "Phone wallpapers", photos.mosque],
  "dua-dhikr": ["REMEMBRANCE & SUPPLICATION", "Dua & Dhikr", photos.quran],
};

const pageDescriptions = {
  feedback: "Read feedback from people using Islam24.",
  prayer:
    "Prayer times use the displayed schedule. Sunrise and sunset are calculated automatically for Lucknow.",
  quran: "Read Arabic and English translations, and play recitation for each ayah.",
  mosques: "Explore notable mosques, their history, location, and photographs.",
  "allah-names": "Explore the beautiful names of Allah with English meanings.",
  donate: "Choose a trusted charitable organization and verify its details before donating.",
  names: "Browse names and their commonly used meanings.",
  prophets: "Quran-based notes are shown with references. Dates are included only when reliable.",
  books: "Browse hadith collections, Quran translations, and other Islamic books.",
  battles: "Select an event to see its date, sides, leaders, outcome, and location.",
  sahaba: "Biographical details are approximate where early historical sources differ.",
  caliphs: "Learn about the four Rightly Guided Caliphs.",
  "pillars-of-islam": "Explore the five pillars of Islam. Select a tile to read more.",
  "pillars-of-imaan": "Explore the six pillars of Imaan. Select a tile to read more.",
  posts: "Reflections and reminders for everyday life.",
  other: "Browse all learning topics and sections.",
  hadiths: "Browse narrations from six well-known hadith collections. Numbering and grading can differ between editions and scholars.",
  wallpapers: "Download high-resolution Islamic wallpapers, cropped for a 9:16 phone screen.",
  namaz: "A basic introduction to the five daily prayers and their form.",
  "hajj-umrah":
    "An introductory guide to Hajj and Umrah. Ask a qualified guide about personal rulings.",
  jannat: "Quranic teachings about Paradise, without unsupported descriptions.",
  jahannum: "Quranic teachings about the Fire and accountability.",
  "history-of-islam": "A concise timeline; historical dates can vary between sources.",
  muhaddis: "Meet major hadith scholars and learn how hadith collections are studied.",
  miracles: "Examples explicitly described in the Quran, with their references.",
  "short-stories": "Brief stories from rigorously authenticated hadith, with source references.",
  "dua-dhikr": "Read selected supplications and remembrance in Arabic with English meanings and references.",
};

const allCategories = [
  ["📖", "Al-Quran", "quran"],
  ["🛡️", "Battles", "battles"],
  ["📚", "Books", "books"],
  ["👑", "Caliphs", "caliphs"],
  ["🤲", "Donate", "donate"],
  ["🤲", "Dua & Dhikr", "dua-dhikr"],
  ["📜", "Hadiths", "hadiths"],
  ["🕋", "Hajj & Umrah", "hajj-umrah"],
  ["📜", "History: Islam", "history-of-islam"],
  ["🔥", "Jahannum", "jahannum"],
  ["🌿", "Jannat", "jannat"],
  ["✨", "Miracles: Islam", "miracles"],
  ["🕌", "Mosques", "mosques"],
  ["📚", "Muhaddis", "muhaddis"],
  ["🧒", "Muslim Names", "names"],
  ["🕌", "Namaz", "namaz"],
  ["🧭", "Pillars: Imaan", "pillars-of-imaan"],
  ["🌟", "Pillars: Islam", "pillars-of-islam"],
  ["📝", "Posts", "posts"],
  ["🕰️", "Prayer times", "prayer"],
  ["🕊️", "Prophets", "prophets"],
  ["👥", "Sahaba", "sahaba"],
  ["🖼️", "Wallpapers", "wallpapers"],
  ["✨", "99 Names", "allah-names"],
];

const duaDhikrContent = {
  dua: [
    {
      title: "A supplication for good in both lives",
      arabic:
        "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
      english:
        "Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.",
      reference: "Quran 2:201",
    },
    {
      title: "A prayer for knowledge",
      arabic: "رَبِّ زِدْنِي عِلْمًا",
      english: "My Lord, increase me in knowledge.",
      reference: "Quran 20:114",
    },
    {
      title: "A supplication for forgiveness",
      arabic:
        "رَبَّنَا ظَلَمْنَا أَنْفُسَنَا وَإِنْ لَمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ",
      english:
        "Our Lord, we have wronged ourselves. If You do not forgive us and have mercy on us, we will surely be among the losers.",
      reference: "Quran 7:23",
    },
    {
      title: "Asking for pardon and well-being",
      arabic:
        "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ",
      english:
        "O Allah, I ask You for pardon and well-being in this world and the Hereafter.",
      reference: "Sunan Abi Dawud 5074",
    },
    {
      title: "Seeking refuge from worry and debt",
      arabic:
        "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ، وَالْعَجْزِ وَالْكَسَلِ، وَالْجُبْنِ وَالْبُخْلِ، وَضَلَعِ الدَّيْنِ وَغَلَبَةِ الرِّجَالِ",
      english:
        "O Allah, I seek refuge in You from anxiety and sorrow, incapacity and laziness, cowardice and miserliness, the burden of debt, and being overpowered by people.",
      reference: "Sahih al-Bukhari 6369",
    },
    ...[
      [
        "A prayer for steadfast hearts",
        "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً إِنَّكَ أَنْتَ الْوَهَّابُ",
        "Our Lord, do not let our hearts deviate after You have guided us, and grant us mercy from Yourself. You are the Bestower.",
        "Quran 3:8",
      ],
      [
        "A prayer for forgiveness",
        "رَبَّنَا إِنَّنَا آمَنَّا فَاغْفِرْ لَنَا ذُنُوبَنَا وَقِنَا عَذَابَ النَّارِ",
        "Our Lord, we have believed, so forgive us our sins and protect us from the punishment of the Fire.",
        "Quran 3:16",
      ],
      [
        "A prayer to be counted among the witnesses",
        "رَبَّنَا آمَنَّا بِمَا أَنْزَلْتَ وَاتَّبَعْنَا الرَّسُولَ فَاكْتُبْنَا مَعَ الشَّاهِدِينَ",
        "Our Lord, we believe in what You have revealed and follow the messenger, so include us among the witnesses.",
        "Quran 3:53",
      ],
      [
        "A prayer for patience and victory",
        "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا وَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
        "Our Lord, pour patience upon us, make our steps firm, and grant us victory over the disbelieving people.",
        "Quran 2:250",
      ],
      [
        "A prayer for acceptance",
        "رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ",
        "Our Lord, accept this from us. You are the All-Hearing, the All-Knowing.",
        "Quran 2:127",
      ],
      [
        "A prayer to establish prayer",
        "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي رَبَّنَا وَتَقَبَّلْ دُعَاءِ",
        "My Lord, make me an establisher of prayer, and also my descendants. Our Lord, accept my supplication.",
        "Quran 14:40",
      ],
      [
        "A prayer for forgiveness for family",
        "رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ الْحِسَابُ",
        "Our Lord, forgive me, my parents, and the believers on the Day the account is established.",
        "Quran 14:41",
      ],
      [
        "A prayer for mercy and guidance",
        "رَبَّنَا آتِنَا مِنْ لَدُنْكَ رَحْمَةً وَهَيِّئْ لَنَا مِنْ أَمْرِنَا رَشَدًا",
        "Our Lord, grant us mercy from Yourself and guide us to a right course in our affairs.",
        "Quran 18:10",
      ],
      [
        "A prayer for mercy",
        "رَبِّ اغْفِرْ وَارْحَمْ وَأَنْتَ خَيْرُ الرَّاحِمِينَ",
        "My Lord, forgive and have mercy; You are the Best of those who show mercy.",
        "Quran 23:118",
      ],
      [
        "A prayer for a righteous family",
        "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",
        "Our Lord, grant us comfort in our spouses and children and make us examples for the righteous.",
        "Quran 25:74",
      ],
      [
        "A prayer for gratitude and good deeds",
        "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَى وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ",
        "My Lord, inspire me to be grateful for Your favor upon me and my parents, and to do righteous deeds that please You.",
        "Quran 27:19",
      ],
      [
        "A prayer for provision",
        "رَبِّ إِنِّي لِمَا أَنْزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ",
        "My Lord, I am truly in need of whatever good You may send down to me.",
        "Quran 28:24",
      ],
      [
        "A prayer for forgiveness and protection",
        "رَبَّنَا وَسِعْتَ كُلَّ شَيْءٍ رَحْمَةً وَعِلْمًا فَاغْفِرْ لِلَّذِينَ تَابُوا وَاتَّبَعُوا سَبِيلَكَ وَقِهِمْ عَذَابَ الْجَحِيمِ",
        "Our Lord, You encompass all things in mercy and knowledge, so forgive those who repent and follow Your way, and protect them from the punishment of the Fire.",
        "Quran 40:7",
      ],
      [
        "A prayer for believers who came before us",
        "رَبَّنَا اغْفِرْ لَنَا وَلِإِخْوَانِنَا الَّذِينَ سَبَقُونَا بِالْإِيمَانِ",
        "Our Lord, forgive us and our brothers and sisters who preceded us in faith.",
        "Quran 59:10",
      ],
      [
        "A prayer for perfect light and forgiveness",
        "رَبَّنَا أَتْمِمْ لَنَا نُورَنَا وَاغْفِرْ لَنَا إِنَّكَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
        "Our Lord, perfect our light for us and forgive us. You have power over all things.",
        "Quran 66:8",
      ],
      [
        "A prayer for parents and believers",
        "رَبِّ اغْفِرْ لِي وَلِوَالِدَيَّ وَلِمَنْ دَخَلَ بَيْتِيَ مُؤْمِنًا وَلِلْمُؤْمِنِينَ وَالْمُؤْمِنَاتِ",
        "My Lord, forgive me, my parents, whoever enters my home as a believer, and all believing men and women.",
        "Quran 71:28",
      ],
      [
        "A prayer for protection from wrongdoing",
        "رَبَّنَا لَا تَجْعَلْنَا فِتْنَةً لِلْقَوْمِ الظَّالِمِينَ وَنَجِّنَا بِرَحْمَتِكَ مِنَ الْقَوْمِ الْكَافِرِينَ",
        "Our Lord, do not make us a trial for the wrongdoing people, and save us by Your mercy from the disbelieving people.",
        "Quran 10:85–86",
      ],
      [
        "A prayer for protection from injustice",
        "رَبَّنَا لَا تَجْعَلْنَا مَعَ الْقَوْمِ الظَّالِمِينَ",
        "Our Lord, do not place us among the wrongdoing people.",
        "Quran 7:47",
      ],
      [
        "A prayer for ease in speaking",
        "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي وَاحْلُلْ عُقْدَةً مِنْ لِسَانِي يَفْقَهُوا قَوْلِي",
        "My Lord, expand my chest, make my task easy, and untie the knot from my tongue so they may understand my speech.",
        "Quran 20:25–28",
      ],
      [
        "The supplication of Yunus",
        "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
        "There is no god worthy of worship except You. Glory be to You; I have surely been among the wrongdoers.",
        "Quran 21:87",
      ],
      [
        "A prayer for a child and family",
        "رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنْتَ خَيْرُ الْوَارِثِينَ",
        "My Lord, do not leave me alone, though You are the Best of inheritors.",
        "Quran 21:89",
      ],
      [
        "Seeking refuge from troubling whispers",
        "رَبِّ أَعُوذُ بِكَ مِنْ هَمَزَاتِ الشَّيَاطِينِ وَأَعُوذُ بِكَ رَبِّ أَنْ يَحْضُرُونِ",
        "My Lord, I seek refuge in You from the whispers of the devils, and I seek refuge in You from their presence.",
        "Quran 23:97–98",
      ],
      [
        "A prayer for forgiveness and firmness",
        "رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا فِي أَمْرِنَا وَثَبِّتْ أَقْدَامَنَا وَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
        "Our Lord, forgive our sins and excesses, make our steps firm, and grant us victory over the disbelieving people.",
        "Quran 3:147",
      ],
      [
        "A prayer for pardon and mercy",
        "رَبَّنَا لَا تُؤَاخِذْنَا إِنْ نَسِينَا أَوْ أَخْطَأْنَا رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا",
        "Our Lord, do not hold us accountable if we forget or make a mistake. Our Lord, do not place upon us a burden.",
        "Quran 2:286",
      ],
      [
        "Remembering Allah in creation",
        "رَبَّنَا مَا خَلَقْتَ هَذَا بَاطِلًا سُبْحَانَكَ فَقِنَا عَذَابَ النَّارِ",
        "Our Lord, You did not create this without purpose. Glory be to You, so protect us from the punishment of the Fire.",
        "Quran 3:191",
      ],
    ].map(([title, arabic, english, reference]) => ({
      title,
      arabic,
      english,
      reference,
    })),
  ],
  dhikr: [
    {
      title: "Glorifying and praising Allah",
      arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
      english: "Glory be to Allah and praise belongs to Him. ( 100/day )",
      reference:
        // "Sahih Muslim 2691; the hadith mentions saying it one hundred times in a day.",
        "Sahih Muslim 2691",
    },
    {
      title: "Words beloved to Allah",
      arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ",
      english:
        "Glory be to Allah and praise belongs to Him; glory be to Allah, the Magnificent.",
      reference: "Sahih al-Bukhari 6682; Sahih Muslim 2694",
    },
    {
      title: "Affirming the oneness of Allah",
      arabic:
        "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
      english:
        "There is no god worthy of worship except Allah alone, without partner. To Him belongs all dominion and praise, and He has power over all things.",
      reference: "Sahih al-Bukhari 3293; Sahih Muslim 2691",
    },
    {
      title: "Words to say after prayer",
      arabic:
        "سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَاللَّهُ أَكْبَرُ",
      english: "Glory be to Allah; praise belongs to Allah; Allah is the Greatest. ( 33 times each )",
      reference:
        // "Sahih Muslim 597; the narration describes saying each phrase thirty-three times after prayer.",
        "Sahih Muslim 597",
    },
    {
      title: "Seeking forgiveness",
      arabic: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ",
      english: "I seek Allah's forgiveness and repent to Him.",
      reference:
        "Sahih al-Bukhari 6307; the Prophet ﷺ frequently sought forgiveness.",
    },
    ...[
      [
        "Allah is sufficient for us",
        "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
        "Allah is sufficient for us, and He is the best Disposer of affairs.",
        "Quran 3:173",
      ],
      [
        "A treasure from Paradise",
        "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
        "There is no power and no strength except through Allah.",
        "Sahih al-Bukhari 6384; Sahih Muslim 2704",
      ],
      [
        "Glory be to Allah",
        "سُبْحَانَ اللَّهِ",
        "Glory be to Allah.",
        "Quran 17:44",
      ],
      [
        "All praise belongs to Allah",
        "الْحَمْدُ لِلَّهِ",
        "All praise belongs to Allah.",
        "Quran 1:2; Sahih Muslim 223",
      ],
      [
        "Allah is the Greatest",
        "اللَّهُ أَكْبَرُ",
        "Allah is the Greatest.",
        "Sahih Muslim 597",
      ],
      [
        "There is no god but Allah",
        "لَا إِلَهَ إِلَّا اللَّهُ",
        "There is no god worthy of worship except Allah.",
        "Sahih al-Bukhari 844; Sahih Muslim 593",
      ],
      [
        "Seeking Allah's forgiveness",
        "أَسْتَغْفِرُ اللَّهَ",
        "I seek Allah's forgiveness.",
        "Sahih Muslim 591",
      ],
      [
        "Glorifying Allah morning and evening",
        "سُبْحَانَ اللَّهِ حِينَ تُمْسُونَ وَحِينَ تُصْبِحُونَ",
        "Glory be to Allah in the evening and in the morning.",
        "Quran 30:17",
      ],
      [
        "A phrase of reliance",
        "تَوَكَّلْتُ عَلَى اللَّهِ",
        "I place my trust in Allah.",
        "Quran 11:56",
      ],
      [
        "A phrase of glorification",
        "سُبْحَانَ اللَّهِ الْعَظِيمِ",
        "Glory be to Allah, the Magnificent.",
        "Sahih al-Bukhari 6682; Sahih Muslim 2694",
      ],
      [
        "A phrase of praise",
        "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
        "Glory be to Allah and praise belongs to Him.",
        "Sahih al-Bukhari 6405; Sahih Muslim 2691",
      ],
      [
        "A phrase beloved to Allah",
        "سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ",
        "Glory be to Allah, praise belongs to Allah, there is no god worthy of worship except Allah, and Allah is the Greatest.",
        "Sahih Muslim 2137",
      ],
      [
        "Seeking refuge in Allah's perfect words",
        "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
        "I seek refuge in the perfect words of Allah from the evil of what He created.",
        "Sahih Muslim 2708",
      ],
      [
        "Beginning in Allah's name",
        "بِسْمِ اللَّهِ",
        "In the name of Allah.",
        "Quran 1:1",
      ],
      [
        "A declaration of Allah's oneness",
        "قُلْ هُوَ اللَّهُ أَحَدٌ",
        "Say: He is Allah, the One.",
        "Quran 112:1",
      ],
      [
        "Seeking refuge in the Lord of daybreak",
        "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ",
        "Say: I seek refuge in the Lord of daybreak.",
        "Quran 113:1",
      ],
      [
        "Seeking refuge in the Lord of humankind",
        "قُلْ أَعُوذُ بِرَبِّ النَّاسِ",
        "Say: I seek refuge in the Lord of humankind.",
        "Quran 114:1",
      ],
      [
        "Allah's most beautiful names",
        "وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَى فَادْعُوهُ بِهَا",
        "To Allah belong the most beautiful names, so call upon Him by them.",
        "Quran 7:180",
      ],
      [
        "Remembering Allah often",
        "يَا أَيُّهَا الَّذِينَ آمَنُوا اذْكُرُوا اللَّهَ ذِكْرًا كَثِيرًا",
        "O believers, remember Allah with abundant remembrance.",
        "Quran 33:41",
      ],
      [
        "Remembering Allah after prayer",
        "فَإِذَا قَضَيْتُمُ الصَّلَاةَ فَاذْكُرُوا اللَّهَ",
        "When you have finished the prayer, remember Allah.",
        "Quran 4:103",
      ],
      [
        "The best words after the Quran",
        "لَا إِلَهَ إِلَّا اللَّهُ",
        "The best remembrance is: There is no god worthy of worship except Allah.",
        "Jami at-Tirmidhi 3383",
      ],
      [
        "Words that fill the scale",
        "الْحَمْدُ لِلَّهِ تَمْلَأُ الْمِيزَانَ",
        "All praise belongs to Allah; it fills the scale.",
        "Sahih Muslim 223",
      ],
      [
        "Glorification and praise of Allah",
        "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ",
        "Glory be to Allah and praise belongs to Him, as many times as His creation.",
        "Sahih Muslim 2726",
      ],
      [
        "A morning remembrance",
        "اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا",
        "O Allah, by You we enter the morning and by You we enter the evening.",
        "Sunan Abi Dawud 5068; Jami at-Tirmidhi 3391",
      ],
      [
        "A remembrance of the Prophet Ibrahim",
        "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
        "There is no god worthy of worship except Allah alone, without partner.",
        "Sahih al-Bukhari 6404; Sahih Muslim 2691",
      ],
    ].map(([title, arabic, english, reference]) => ({
      title,
      arabic,
      english,
      reference,
    })),
  ],
  benefits: [
    {
      title: "Remembrance keeps the heart alive",
      arabic:
        "مَثَلُ الَّذِي يَذْكُرُ رَبَّهُ وَالَّذِي لَا يَذْكُرُ رَبَّهُ مَثَلُ الْحَيِّ وَالْمَيِّتِ",
      english:
        "The example of the one who remembers his Lord and the one who does not is like that of the living and the dead.",
      hinglish:
        "Jo apne Rabb ka zikr karta hai aur jo nahin karta, un dono ki misaal zinda aur murda ki tarah hai.",
      reference: "Sahih al-Bukhari 6407",
    },
    {
      title: "Allah remembers those who remember Him",
      arabic: "أَنَا مَعَهُ إِذَا ذَكَرَنِي",
      english: "I am with him when he remembers Me.",
      hinglish: "Jab woh Mera zikr karta hai, to Main uske saath hota hoon.",
      reference: "Sahih al-Bukhari 7405; Sahih Muslim 2675",
    },
    {
      title: "Remembrance brings forgiveness",
      arabic:
        "مَنْ قَالَ سُبْحَانَ اللَّهِ وَبِحَمْدِهِ فِي يَوْمٍ مِائَةَ مَرَّةٍ حُطَّتْ خَطَايَاهُ وَإِنْ كَانَتْ مِثْلَ زَبَدِ الْبَحْرِ",
      english:
        "Whoever says “Glory and praise be to Allah” one hundred times in a day, their sins are forgiven even if they are like the foam of the sea.",
      hinglish:
        "Jo shakhs ek din mein sau martaba “SubhanAllahi wa bihamdihi” kahe, uske gunah mita diye jaate hain, chahe woh samundar ke jhaag jitne hon.",
      reference: "Sahih al-Bukhari 6405; Sahih Muslim 2691",
    },
  ],
};

const topicContent = {
  namaz: [
    {
      title: "The five daily prayers",
      paragraphs: [
        "Salah is performed at five prescribed times: Fajr, Dhuhr, Asr, Maghrib, and Isha. The Quran instructs believers to establish prayer and teaches that prayer is prescribed at appointed times.",
      ],
      reference: "Quran 2:43; 4:103",
    },
    {
      title: "Preparing and praying",
      paragraphs: [
        "Preparation includes purification, facing the Qiblah when able, and praying within the correct time. The prayer includes standing, recitation, bowing, and prostration; the details are learned from the Prophet’s teaching.",
      ],
      reference: "Quran 5:6; Sahih al-Bukhari 631",
    },
    {
      title: "Learn with reliable guidance",
      paragraphs: [
        "Some practical details differ among recognized schools of Islamic law. Learn the prayer step by step from a trusted teacher or reliable guide, and ask a qualified scholar about personal circumstances.",
      ],
      reference: "The Prophet ﷺ said: “Pray as you have seen me praying.” Sahih al-Bukhari 631",
    },
  ],
  "hajj-umrah": [
    {
      title: "What is Hajj?",
      paragraphs: [
        "Hajj is the pilgrimage to Makkah during its appointed days in Dhul-Hijjah. It is an obligation once in a lifetime for a Muslim who is physically and financially able to undertake it.",
      ],
      reference: "Quran 3:97; Sahih al-Bukhari 8",
    },
    {
      title: "Core rites",
      paragraphs: [
        "The rites include entering ihram, standing at Arafah, staying at Muzdalifah, the days at Mina, and tawaf and sa’i. The order and details matter; pilgrims should learn the rites from a reliable guide before travelling.",
      ],
      reference: "Quran 2:196–203; Sahih Muslim 1218",
    },
    {
      title: "Prepare responsibly",
      paragraphs: [
        "Hajj has practical and legal details that can vary by circumstance and school of law. Follow official health and travel guidance and consult a qualified scholar for personal questions.",
      ],
      reference: "For individual rulings, consult a qualified scholar.",
    },
    {
      title: "What is Umrah?",
      paragraphs: [
        "Umrah is a pilgrimage to the Sacred Mosque involving ihram, tawaf around the Ka’bah, sa’i between Safa and Marwah, and cutting or shortening the hair to complete the rites.",
      ],
      reference: "Quran 2:196; Sahih al-Bukhari 1783",
    },
    {
      title: "Plan and learn",
      paragraphs: [
        "Learn the steps and ihram rules before travel, check current Saudi entry and health requirements, and use trusted guidance for questions about missed rites or special circumstances.",
      ],
      reference: "Rite details: Sahih Muslim 1218",
    },
  ],
  jannat: [
    {
      title: "Hope in Allah’s mercy",
      paragraphs: [
        "The Quran describes Paradise as the lasting home prepared by Allah for the people of faith and righteousness. Its blessings are greater than what people can fully imagine.",
      ],
      reference: "Quran 32:17; 9:72",
    },
    {
      title: "Faith and good deeds",
      paragraphs: [
        "Islam teaches hope in Allah’s mercy alongside sincere faith, repentance, and good deeds. No one should claim certainty about another person’s final judgment.",
      ],
      reference: "Quran 2:82; 39:53",
    },
  ],
  jahannum: [
    {
      title: "A serious warning",
      paragraphs: [
        "The Quran warns of the Fire and the consequences of rejecting guidance and persisting in wrongdoing. These warnings call people to accountability, repentance, and justice.",
      ],
      reference: "Quran 3:131; 99:7–8",
    },
    {
      title: "Balance fear with hope",
      paragraphs: [
        "The Quran also emphasizes that Allah is Most Merciful and forbids despairing of His mercy. Avoid declaring specific people destined for punishment; judgment belongs to Allah.",
      ],
      reference: "Quran 39:53; 6:164",
    },
  ],
  "history-of-islam": [
    {
      title: "The Prophetic mission",
      paragraphs: [
        "Islamic tradition dates the beginning of Quranic revelation to the early 7th century CE in Makkah. The Hijrah to Madinah in 622 CE marks the start of the Islamic calendar.",
      ],
      reference: "Quran 96:1–5; Sahih al-Bukhari 3",
    },
    {
      title: "The early Muslim community",
      paragraphs: [
        "After Prophet Muhammad’s ﷺ death in 11 AH / 632 CE, the Muslim community was led by the Rightly Guided Caliphs. Later Muslim societies developed across many regions, languages, and scholarly traditions.",
      ],
      reference: "Dates follow commonly used historical chronology.",
    },
    {
      title: "Read history critically",
      paragraphs: [
        "Historical chronicles can differ in dates and accounts. Compare reliable scholarship, distinguish primary reports from later retellings, and avoid treating disputed stories as established fact.",
      ],
      reference: "Specific events are described in the Battles and Caliphs sections.",
    },
  ],
  muhaddis: [
    {
      title: "Imam al-Bukhari",
      paragraphs: [
        "Muhammad ibn Isma’il al-Bukhari compiled Sahih al-Bukhari, a major Sunni hadith collection. His work is arranged in chapters and includes his selection of reports he considered authentic.",
      ],
      reference: "Sahih al-Bukhari; see its introduction and chapter headings.",
    },
    {
      title: "Imam Muslim",
      paragraphs: [
        "Muslim ibn al-Hajjaj compiled Sahih Muslim, another major collection of rigorously selected reports, often presenting related chains and wordings together.",
      ],
      reference: "Sahih Muslim; see its introduction.",
    },
    {
      title: "Abu Dawud and other compilers",
      paragraphs: [
        "Abu Dawud, al-Tirmidhi, al-Nasa’i, and Ibn Majah compiled widely studied Sunan collections. A report’s presence in a collection does not by itself mean every narration in it has the same grade; consult scholarly grading and context.",
      ],
      reference: "Sunan Abi Dawud; Jami’ al-Tirmidhi; Sunan al-Nasa’i; Sunan Ibn Majah.",
    },
  ],
  miracles: [
    {
      title: "A sign given to Musa عليه السلام",
      paragraphs: [
        "The Quran recounts that Musa’s staff became a manifest serpent by Allah’s permission, as a sign to Pharaoh and his chiefs.",
      ],
      reference: "Quran 7:106–108; 20:17–23",
    },
    {
      title: "Signs given to Isa عليه السلام",
      paragraphs: [
        "The Quran says Isa healed the blind and the leper and brought the dead to life by Allah’s permission. The repeated qualification makes clear that the signs occur only by Allah’s leave.",
      ],
      reference: "Quran 3:49; 5:110",
    },
    {
      title: "The Quran’s careful standard",
      paragraphs: [
        "When sharing accounts described as miracles, use Quranic verses or sound hadith and cite them. Popular stories without reliable sources should not be presented as established Islamic teaching.",
      ],
      reference: "Quran 17:36",
    },
  ],
};

const prophetIcons = {
  Adam: "🌿",
  Idrees: "📜",
  Nuh: "⛵",
  Hood: "🌬️",
  Swaleh: "🐪",
  Ibraheem: "🕋",
  Loot: "🏘️",
  Ismaeel: "🕋",
  Ishaq: "🌟",
  Yaqoob: "👨‍👦",
  Yusuf: "🌙",
  Ayyub: "🌱",
  "Shu’ayb": "⚖️",
  Musa: "🌊",
  Harun: "🗣️",
  "Dhul-Kifl": "🌴",
  Dawud: "🛡️",
  Sulayman: "🐜",
  Ilyas: "⛰️",
  "Al-Yasa": "🌱",
  Yunus: "🐟",
  Zakariya: "🤲",
  Yahya: "📖",
  Eesa: "🕊️",
  Muhammad: "🕌",
};

const companions = Object.keys(companionProfiles);

const companionIcons = {
  "Abu Bakr as-Siddiq RA": "🕊️",
  "Umar ibn al-Khattab RA": "⚖️",
  "Uthman ibn Affan RA": "📖",
  "Ali ibn Abi Talib RA": "🦁",
  "Talha ibn Ubaydullah RA": "🛡️",
  "Zubayr ibn al-Awwam RA": "⚔️",
  "Abdurrahman ibn Awf RA": "🤲",
  "Sa’ad ibn Abi Waqqas RA": "🏹",
  "Sa’id ibn Zayd RA": "🌿",
  "Abu Ubaydah ibn Jarrah RA": "🔑",
};

const caliphProfiles = Object.fromEntries(
  [
    "Abu Bakr as-Siddiq RA",
    "Umar ibn al-Khattab RA",
    "Uthman ibn Affan RA",
    "Ali ibn Abi Talib RA",
  ].map((name) => [name, companionProfiles[name]]),
);
const caliphs = Object.keys(caliphProfiles);

const islamPillars = [
  {
    title: "Shahada",
    detail:
      "The testimony that none has the right to be worshipped but Allah, and that Muhammad is the Messenger of Allah. It is the foundation of a Muslim’s faith.",
    details: [
      "The first part affirms that worship is due to Allah alone. It rejects directing acts of worship to anyone else.",
      "The second part affirms Muhammad ﷺ as Allah’s Messenger and calls Muslims to follow his authentic teaching.",
      "The testimony is more than words: it is professed sincerely, understood, and reflected in belief and conduct.",
    ],
    practice:
      "Learn the meaning of the testimony, renew it sincerely, and use it as a guide when choosing what to worship and whose guidance to follow.",
    reference: "Sahih al-Bukhari 8; Sahih Muslim 16",
  },
  {
    title: "Salah · Prayer",
    detail:
      "The five prescribed daily prayers structure worship throughout the day and are performed facing the Ka'bah.",
    details: [
      "The five obligatory prayers are Fajr, Dhuhr, Asr, Maghrib, and Isha, each performed within its prescribed time.",
      "Prayer includes standing, recitation, bowing, and prostration, with the worshipper facing the Ka'bah when able.",
      "Ritual purification and the proper conditions of prayer are part of preparing for salah.",
    ],
    practice:
      "Plan around local prayer times, learn the essential recitations and movements, and ask a qualified teacher about details you are unsure of.",
    reference: "Quran 2:43; Sahih al-Bukhari 8",
  },
  {
    title: "Zakat",
    detail:
      "The obligatory giving of a prescribed share of qualifying wealth to eligible recipients, subject to its conditions.",
    details: [
      "Zakat is an act of worship and a right of eligible recipients, not simply an optional donation.",
      "Its calculation depends on the type of wealth, applicable threshold, and other conditions explained in Islamic jurisprudence.",
      "The Quran identifies categories of eligible recipients, including the poor and people in debt.",
    ],
    practice:
      "Keep clear records of qualifying assets and seek guidance from a knowledgeable scholar or a trusted zakat organization for your circumstances.",
    reference: "Quran 9:60; Sahih al-Bukhari 8",
  },
  {
    title: "Sawm · Fasting",
    detail:
      "Fasting from dawn until sunset during Ramadan is an act of worship prescribed for Muslims, with exemptions described in Islamic law.",
    details: [
      "The fast includes abstaining from food, drink, and other specified acts from true dawn until sunset.",
      "The Quran describes fasting as a means toward developing taqwa and provides guidance for illness and travel.",
      "Fasting is accompanied by prayer, Quran recitation, charity, and good conduct; it is not only abstaining from food.",
    ],
    practice:
      "Check the local start and sunset times, prepare for the fast responsibly, and ask a qualified scholar about health needs or exemptions.",
    reference: "Quran 2:183–185; Sahih al-Bukhari 8",
  },
  {
    title: "Hajj · Pilgrimage",
    detail:
      "Pilgrimage to the Sacred House in Makkah is required once in a lifetime for those who are able to undertake it.",
    details: [
      "Hajj takes place at specific dates in Dhul-Hijjah and includes prescribed rites at Makkah, Mina, Arafat, and Muzdalifah.",
      "The obligation applies to a person who has the ability to perform it; scholars discuss what ability entails.",
      "Hajj commemorates devotion to Allah and brings pilgrims together in shared acts of worship.",
    ],
    practice:
      "Study the rites with a reliable guide before traveling, plan for health and safety, and follow current official travel instructions.",
    reference: "Quran 3:97; Sahih al-Bukhari 8",
  },
];

const imaanPillars = [
  {
    title: "Belief in Allah",
    detail:
      "Belief in Allah’s existence, oneness, lordship, and the names and attributes affirmed in the Quran and authentic Sunnah.",
    details: [
      "Allah alone is the Creator and Sustainer, and worship is directed to Him alone.",
      "Muslims affirm Allah’s names and attributes as taught in revelation, without likening Him to creation.",
      "This belief is the foundation for worship, reliance, gratitude, and accountability.",
    ],
    practice:
      "Learn about Allah through the Quran and sound teachings, call upon Him, and direct acts of worship to Him alone.",
    reference: "Quran 112:1–4; Sahih Muslim 8",
  },
  {
    title: "Belief in Angels",
    detail:
      "Belief that angels are real creations of Allah who carry out the duties assigned to them.",
    details: [
      "Angels are created by Allah and are not divine beings or objects of worship.",
      "Revelation names angels including Jibril, who brought revelation to the prophets.",
      "The Quran and Sunnah describe angels carrying out different tasks by Allah’s command.",
    ],
    practice:
      "Remember that knowledge of the angels comes from revelation; avoid presenting popular stories about them as established fact.",
    reference: "Quran 2:285; Sahih Muslim 8",
  },
  {
    title: "Belief in Books",
    detail:
      "Belief in the scriptures Allah revealed to His messengers, including the Quran, which Muslims regard as the final revelation.",
    details: [
      "Muslims believe Allah sent revelation to guide people through His messengers.",
      "The Quran names earlier revelations including the Tawrah, Zabur, and Injil.",
      "The Quran is the final revelation and the criterion by which Muslims follow divine guidance.",
    ],
    practice:
      "Read and learn the Quran with a reliable translation and tafsir, and treat its guidance with respect and care.",
    reference: "Quran 2:285; Sahih Muslim 8",
  },
  {
    title: "Belief in Prophets",
    detail:
      "Belief in the messengers Allah sent to guide people, without rejecting any of those He named.",
    details: [
      "Messengers called their people to worship Allah and conveyed the guidance entrusted to them.",
      "Muslims believe in all the messengers named in revelation and do not reject any of them.",
      "Muhammad ﷺ is the final prophet and messenger in Islamic belief.",
    ],
    practice:
      "Learn from the Quranic accounts of the prophets and follow the authentic Sunnah of Muhammad ﷺ.",
    reference: "Quran 2:285; Sahih Muslim 8",
  },
  {
    title: "Belief in the Last Day",
    detail:
      "Belief in resurrection and the final return to Allah for judgment and recompense.",
    details: [
      "The Last Day includes resurrection and people being brought before Allah.",
      "Deeds are judged with perfect justice, and people receive their recompense by Allah’s judgment and mercy.",
      "The Quran repeatedly connects belief in Allah with belief in the Last Day.",
    ],
    practice:
      "Let accountability encourage repentance, fulfilling other people’s rights, and doing good without despairing of Allah’s mercy.",
    reference: "Quran 2:285; Sahih Muslim 8",
  },
  {
    title: "Belief in divine decree · Qadr",
    detail:
      "Belief in Allah’s knowledge and decree, while affirming human responsibility for choices and deeds.",
    details: [
      "Allah’s knowledge encompasses all things, and nothing occurs outside His will and decree.",
      "Islam also affirms that people make real choices and are accountable for what they intentionally do.",
      "Belief in Qadr is not a reason to abandon effort or excuse wrongdoing.",
    ],
    practice:
      "Take responsible steps, seek help, and place trust in Allah regarding outcomes beyond your control.",
    reference: "Quran 54:49; Sahih Muslim 8",
  },
];

function slugify(value) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function getRoute(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const postMatch = path.match(/^\/posts\/([a-z0-9-]+)$/);
  if (postMatch) {
    const post = posts.find((item) => slugify(item.title) === postMatch[1]);
    return post ? { page: "article", post } : { page: "not-found" };
  }
  const route = Object.entries(pagePaths).find(
    ([, routePath]) => routePath === path,
  );
  return route ? { page: route[0] } : { page: "not-found" };
}

function formatTime(totalMinutes) {
  const normalizedMinutes = ((totalMinutes % 1440) + 1440) % 1440;
  const date = new Date(Date.UTC(2020, 0, 1, 0, normalizedMinutes));
  return date.toLocaleTimeString("en-IN-u-ca-islamic-umalqura", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  });
}

function getMinutesInTimeZone(date, timeZone) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const hour = Number(parts.find((part) => part.type === "hour")?.value);
  const minute = Number(parts.find((part) => part.type === "minute")?.value);
  return hour * 60 + minute;
}

function getAzanMinutes(prayer) {
  return prayer.jamaahMinutes - (prayer.name === "Fajr" ? 30 : 15);
}

function getNextPrayer(now) {
  const currentMinutes = getMinutesInTimeZone(now, "Asia/Kolkata");
  const nextPrayer = prayers.find(
    (prayer) => getAzanMinutes(prayer) > currentMinutes,
  );
  const prayer = nextPrayer || prayers[0];
  const dayOffset = nextPrayer ? 0 : 24 * 60;
  return {
    ...prayer,
    azan: formatTime(getAzanMinutes(prayer) + dayOffset),
    jamaah: formatTime(prayer.jamaahMinutes + dayOffset),
  };
}

function getNightPrayerTimes() {
  const fajr = prayers.find((prayer) => prayer.name === "Fajr");
  const maghrib = prayers.find((prayer) => prayer.name === "Maghrib");
  const maghribAzan = getAzanMinutes(maghrib);
  const fajrNextDayAzan = getAzanMinutes(fajr) + 24 * 60;
  const nightDuration = fajrNextDayAzan - maghribAzan;
  return [
    {
      icon: "🌙",
      name: "Tahajjud",
      time: formatTime(maghribAzan + (nightDuration * 2) / 3),
    },
    {
      icon: "🌌",
      name: "Midnight",
      time: formatTime(maghribAzan + nightDuration / 2),
    },
  ];
}

function formatAudioTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

function readProfile() {
  try {
    const savedProfile = JSON.parse(
      localStorage.getItem("islam24-profile") || "{}",
    );
    return {
      fullName: savedProfile.fullName || "Arsh",
      age: savedProfile.age || "",
      location: savedProfile.location || "",
      gender: savedProfile.gender || "",
      occupation: savedProfile.occupation || "",
      bio: savedProfile.bio || "",
    };
  } catch {
    return {
      fullName: "Arsh",
      age: "",
      location: "",
      gender: "",
      occupation: "",
      bio: "",
    };
  }
}

function readLanguage() {
  const savedLanguage = localStorage.getItem("islam24-language");
  return languageOptions.some(([code]) => code === savedLanguage)
    ? savedLanguage
    : "en";
}

const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com", icon: "facebook" },
  { name: "Instagram", href: "https://www.instagram.com", icon: "instagram" },
  { name: "YouTube", href: "https://www.youtube.com", icon: "youtube" },
  { name: "X", href: "https://x.com", icon: "x" },
  { name: "WhatsApp", href: "https://www.whatsapp.com", icon: "whatsapp" },
];

function SocialMediaLinks({ className }) {
  return (
    <div className={className} role="group" aria-label="Social media">
      {socialLinks.map(({ name, href, icon }) => (
        <a
          aria-label={name}
          href={href}
          key={name}
          rel="noreferrer"
          target="_blank"
        >
          <SocialIcon icon={icon} />
        </a>
      ))}
    </div>
  );
}

function SocialIcon({ icon }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icon === "facebook" && (
        <path
          d="M14 21v-8h2.7l.4-3H14V8.1c0-.9.3-1.5 1.5-1.5h1.7V3.9c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 4V10H8.5v3h2.6v8H14Z"
          fill="currentColor"
          stroke="none"
        />
      )}
      {icon === "instagram" && (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="18" cy="6.5" r="0.8" fill="currentColor" />
        </>
      )}
      {icon === "youtube" && (
        <>
          <rect x="2.5" y="5" width="19" height="14" rx="4" />
          <path d="m10 9 5 3-5 3V9Z" />
        </>
      )}
      {icon === "x" && <path d="M4 3h4.5l11.5 18h-4.5L4 3Zm0 18L20 3" />}
      {icon === "whatsapp" && (
        <>
          <path d="M20.3 11.8a8.3 8.3 0 0 1-12.2 7.3L3 20l1-4.9a8.3 8.3 0 1 1 16.3-3.3Z" />
          <path d="M8.5 8.2c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2 0 .4-.1.6l-.5.6c-.2.2-.2.4 0 .6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.3.6-.1.5-.4 1.2-.9 1.5-.5.4-1.1.5-1.8.3-1-.3-2.2-.8-3.5-2-1.1-1-2-2.3-2.2-3.3-.2-.9.1-1.8.6-2.4Z" />
        </>
      )}
      {icon === "copy" && (
        <>
          <rect x="8" y="8" width="13" height="13" rx="2" />
          <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
        </>
      )}
    </svg>
  );
}

function App() {
  const [route, setRoute] = useState(() => getRoute(window.location.pathname));
  const [selectedProphet, setSelectedProphet] = useState("");
  const [selectedCompanion, setSelectedCompanion] = useState("");
  const [selectedBattle, setSelectedBattle] = useState("");
  const [selectedCaliph, setSelectedCaliph] = useState("");
  const [selectedMosque, setSelectedMosque] = useState(mosques[0]);
  const [selectedHadithBook, setSelectedHadithBook] = useState("bukhari");
  const [selectedHadithPage, setSelectedHadithPage] = useState(1);
  const [postsPage, setPostsPage] = useState(1);
  const [now, setNow] = useState(() => new Date());
  const [dailyReminderIndex, setDailyReminderIndex] = useState(0);
  const [language, setLanguage] = useState(readLanguage);
  const [sunTimes, setSunTimes] = useState({
    sunrise: "--:--",
    sunset: "--:--",
    zawal: "--:--",
  });
  const [sunTimesError, setSunTimesError] = useState("");
  const [profile, setProfile] = useState(readProfile);
  const [profileOpen, setProfileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("islam24-theme") === "dark",
  );
  const [surahs, setSurahs] = useState([]);
  const [surahNumber, setSurahNumber] = useState(1);
  const [parahNumber, setParahNumber] = useState(0);
  const [readerAyahs, setReaderAyahs] = useState([]);
  const [quranLoading, setQuranLoading] = useState(false);
  const [quranError, setQuranError] = useState("");
  const [audioQueue, setAudioQueue] = useState([]);
  const [audioQueueIndex, setAudioQueueIndex] = useState(0);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioCurrentTime, setAudioCurrentTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [audioError, setAudioError] = useState("");
  const [shareMessage, setShareMessage] = useState("");
  const [savedPosts, setSavedPosts] = useState({});
  const audioRef = useRef(null);
  const article = route.post || posts[0];
  const topicPage =
    route.page === "hajj" || route.page === "umrah"
      ? "hajj-umrah"
      : route.page;
  const nextPrayer = useMemo(() => getNextPrayer(now), [now]);
  const nightPrayerTimes = useMemo(() => getNightPrayerTimes(), []);
  const dailyAyat = dailyAyats[dailyReminderIndex];
  const dailyHadith = dailyHadiths[dailyReminderIndex];
  const t = (key) => getInterfaceText(language, key);


const navigate = (page, path = pagePaths[page]) => {
  if (!path) {
    throw new Error(`No route is configured for "${page}".`);
  }
  window.history.pushState(null, "", path);
  setRoute({ page });
  setSelectedProphet("");
  setSelectedCompanion("");
  setSelectedBattle("");
  setSelectedCaliph("");
  setShareMessage("");
  setMenuOpen(false);
  if (page === "posts") setPostsPage(1);
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const openArticle = (post) => {
  navigate("article", `/posts/${slugify(post.title)}`);
  setRoute({ page: "article", post });
};

useEffect(() => {
  const onPopState = () => {
    setRoute(getRoute(window.location.pathname));
    setSelectedProphet("");
    setSelectedCompanion("");
    setSelectedBattle("");
    setSelectedCaliph("");
  };
  window.addEventListener("popstate", onPopState);
  return () => window.removeEventListener("popstate", onPopState);
}, []);

useEffect(() => {
  const timer = window.setInterval(() => setNow(new Date()), 30_000);
  return () => window.clearInterval(timer);
}, []);

useEffect(() => {
  const timer = window.setInterval(() => {
    setDailyReminderIndex((index) => (index + 1) % dailyAyats.length);
  }, dailyReminderRotationInterval);
  return () => window.clearInterval(timer);
}, []);

useEffect(() => {
  const controller = new AbortController();
  const url = new URL("https://api.open-meteo.com/v1/forecast");
  url.search = new URLSearchParams({
    latitude: String(sunTimesLocation.latitude),
    longitude: String(sunTimesLocation.longitude),
    daily: "sunrise,sunset",
    timezone: "Asia/Kolkata",
    forecast_days: "1",
  }).toString();

  const loadSunTimes = async () => {
    try {
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) {
        throw new Error("The sun-times service could not be reached.");
      }
      const result = await response.json();
      const sunrise = result.daily?.sunrise?.[0];
      const sunset = result.daily?.sunset?.[0];
      if (!sunrise || !sunset) {
        throw new Error("The sun-times service returned incomplete data.");
      }
      setSunTimes({
        sunrise: formatSunTime(sunrise),
        sunset: formatSunTime(sunset),
        zawal: formatZawalTime(sunrise, sunset),
      });
      setSunTimesError("");
    } catch (error) {
      if (error.name !== "AbortError") {
        setSunTimesError("Sunrise and sunset could not be loaded.");
      }
    }
  };

  loadSunTimes();
  const timer = window.setInterval(loadSunTimes, 24 * 60 * 60 * 1000);
  return () => {
    window.clearInterval(timer);
    controller.abort();
  };
}, []);

useEffect(() => {
  document.documentElement.dataset.theme = darkMode ? "dark" : "light";
  localStorage.setItem("islam24-theme", darkMode ? "dark" : "light");
}, [darkMode]);

useEffect(() => {
  const isRtl = language === "ar" || language === "ur";
  document.documentElement.lang = language;
  document.documentElement.dir = isRtl ? "rtl" : "ltr";
  localStorage.setItem("islam24-language", language);
}, [language]);

useEffect(() => {
  if (route.page !== "quran") return undefined;
  const controller = new AbortController();
  fetch("https://api.alquran.cloud/v1/surah", { signal: controller.signal })
    .then((response) => {
      if (!response.ok) throw new Error("Could not load the surah list.");
      return response.json();
    })
    .then((result) => {
      if (result.code !== 200 || !Array.isArray(result.data)) {
        throw new Error(
          "The Quran service returned an unexpected surah list.",
        );
      }
      setSurahs(result.data);
    })
    .catch((error) => {
      if (error.name !== "AbortError") setQuranError(error.message);
    });
  return () => controller.abort();
}, [route.page]);

useEffect(() => {
  if (route.page !== "quran") return undefined;
  const controller = new AbortController();
  setQuranLoading(true);
  setQuranError("");
  setReaderAyahs([]);
  setAudioQueue([]);
  setAudioQueueIndex(0);
  setAudioPlaying(false);
  setAudioCurrentTime(0);
  setAudioDuration(0);

  const loadVerses = async () => {
    try {
      const editions = ["quran-uthmani", "en.sahih", "ar.alafasy"];
      let editionData;
      if (parahNumber) {
        editionData = await Promise.all(
          editions.map(async (edition) => {
            const response = await fetch(
              `https://api.alquran.cloud/v1/juz/${parahNumber}/${edition}`,
              { signal: controller.signal },
            );
            if (!response.ok) {
              throw new Error("Could not load Quran verses for this Parah.");
            }
            const result = await response.json();
            if (result.code !== 200 || !result.data?.ayahs) {
              throw new Error(
                "The Quran service returned incomplete Parah data.",
              );
            }
            return result.data;
          }),
        );
      } else {
        const response = await fetch(
          `https://api.alquran.cloud/v1/surah/${surahNumber}/editions/${editions.join(",")}`,
          { signal: controller.signal },
        );
        if (!response.ok) throw new Error("Could not load Quran verses.");
        const result = await response.json();
        if (result.code !== 200 || !Array.isArray(result.data)) {
          throw new Error(
            "The Quran service returned incomplete verse data.",
          );
        }
        editionData = result.data;
      }

      const [arabic, translation, recitation] = editionData;
      if (
        !arabic?.ayahs?.length ||
        !translation?.ayahs ||
        !recitation?.ayahs
      ) {
        throw new Error("The Quran service returned incomplete verse data.");
      }
      const verses = arabic.ayahs.map((ayah, index) => ({
        ...ayah,
        translation: translation.ayahs[index]?.text || "",
        audio: recitation.ayahs[index]?.audio || "",
      }));
      setReaderAyahs(verses);
      const playableAyahs = verses.filter((ayah) => ayah.audio);
      setAudioQueue(playableAyahs);
      setAudioQueueIndex(0);
      if (!playableAyahs.length) {
        setAudioError(
          "Recitation audio is not available for this selection.",
        );
      } else {
        setAudioError("");
      }
    } catch (error) {
      if (error.name !== "AbortError") setQuranError(error.message);
    } finally {
      if (!controller.signal.aborted) setQuranLoading(false);
    }
  };
  loadVerses();

  return () => controller.abort();
}, [route.page, surahNumber, parahNumber]);

useEffect(() => {
  const audio = audioRef.current;
  if (!audio || !audioQueue[audioQueueIndex]) return;
  if (!audioPlaying) {
    audio.pause();
    return;
  }
  audio.play().catch(() => {
    setAudioPlaying(false);
    setAudioError(
      "Audio could not start. Use the player controls to try again.",
    );
  });
}, [audioQueue, audioQueueIndex, audioPlaying]);

useEffect(() => {
  if (!profileOpen) return undefined;
  const closeOnEscape = (event) => {
    if (event.key === "Escape") setProfileOpen(false);
  };
  window.addEventListener("keydown", closeOnEscape);
  return () => window.removeEventListener("keydown", closeOnEscape);
}, [profileOpen]);

useEffect(() => {
  if (!menuOpen) return undefined;
  const closeOnEscape = (event) => {
    if (event.key === "Escape") setMenuOpen(false);
  };
  window.addEventListener("keydown", closeOnEscape);
  return () => window.removeEventListener("keydown", closeOnEscape);
}, [menuOpen]);

const showHero = (page, title) => {
  const [eyebrow, defaultTitle, image] = pageInfo[page] || [];
  return (

    // HEADER
    
    <header
      className={`page-hero ${page}`}
      style={image ? { "--hero-image": `url("${image}")` } : undefined}
    >
      <button className="back-link" onClick={() => navigate("home")}>
        {t("backHome")}
      </button>
      {/* <span className="eyebrow">{eyebrow}</span> */}
      <h1>{title || getCategoryLabel(language, page, defaultTitle)}</h1>
      <p>{pageDescriptions[page]}</p>
    </header>
  );
};

const handleProfileSave = (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const updatedProfile = Object.fromEntries(formData.entries());
  try {
    localStorage.setItem("islam24-profile", JSON.stringify(updatedProfile));
  } catch {
    window.alert("Could not save your profile on this device.");
    return;
  }
  setProfile(updatedProfile);
  setProfileOpen(false);
};

const copyArticleLink = async (
  message = "Article link copied.",
) => {
  try {
    await navigator.clipboard.writeText(window.location.href);
    setShareMessage(message);
  } catch {
    setShareMessage(
      "Could not copy the link. Check browser clipboard permissions.",
    );
  }
};

const toggleAudioPlayback = () => {
  if (!audioQueue.length) return;
  setAudioError("");
  setAudioPlaying((playing) => !playing);
};

const skipAudio = (offset) => {
  const nextIndex = audioQueueIndex + offset;
  if (nextIndex < 0 || nextIndex >= audioQueue.length) return;
  setAudioError("");
  setAudioCurrentTime(0);
  setAudioDuration(0);
  setAudioQueueIndex(nextIndex);
  setAudioPlaying(true);
};

const handleAudioEnded = () => {
  if (audioQueueIndex + 1 >= audioQueue.length) {
    setAudioPlaying(false);
    return;
  }
  setAudioCurrentTime(0);
  setAudioDuration(0);
  setAudioQueueIndex((index) => index + 1);
  setAudioPlaying(true);
};

  return (
    <div className="app-shell">

      <LiveDateStrip />

      {/* HEADER */}

      <header className="topbar">

        {/* LOGO */}
        <div className="brand" onClick={() => navigate("home")} aria-label="Go to home">
          <img className="brand-logo" src={logo} alt="Islam24" />
        </div>

        <div className="topbar-actions">
          <button className="donate-nav-button" type="button" aria-current={route.page === "donate" ? "page" : undefined} onClick={() => navigate("donate")} >
            <span className="donate-nav-icon" aria-hidden="true"> 🤲 </span>
            Donate
          </button>
          <button
            className="theme-toggle"
            onClick={() => setDarkMode((enabled) => !enabled)}
            aria-label={`Switch to ${darkMode ? "light" : "dark"} mode`}
            aria-pressed={darkMode}
            title={`Switch to ${darkMode ? "light" : "dark"} mode`}>
            <svg
              aria-hidden="true"
              className="theme-toggle-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {darkMode ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
                </>
              ) : (
                <path d="M20.1 15.1A8.5 8.5 0 0 1 8.9 3.9 8.5 8.5 0 1 0 20.1 15.1Z" />
              )}
            </svg>
          </button>

          <div className="menu-container">
            <button
              className="menu-toggle"
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="site-navigation-menu"
              onClick={() => setMenuOpen((isOpen) => !isOpen)}
            >
              <span />
              <span />
            </button>
            {menuOpen && (
              <nav className="site-navigation-menu" id="site-navigation-menu" aria-label="Site navigation" >
                <div className="site-navigation-heading">

                  <span className="site-navigation-heading-icon" aria-hidden="true">
                    ✨
                  </span>

                  <div>
                    <strong>Explore Islam24</strong>
                    <span>Learning, prayer and reflection</span>
                  </div>
                </div>
                <div className="site-navigation-grid">
                  {categories.map(([icon, label, page]) => (
                    <button
                      className="site-navigation-link"
                      key={page}
                      type="button"
                      aria-current={route.page === page ? "page" : undefined}
                      onClick={() => navigate(page)}
                    >
                      <span className="site-navigation-link-icon" aria-hidden="true">
                        {icon}
                      </span>
                      <span className="site-navigation-link-label">
                        {getCategoryLabel(language, page, label)}
                        <small>{navigationDescriptions[page]}</small>
                      </span>
                      <span className="site-navigation-link-arrow" aria-hidden="true">
                        ›
                      </span>
                    </button>
                  ))}
                </div>
                <div className="site-navigation-footer">
                  <span aria-hidden="true">☾</span>
                  <span>Take a moment to learn something new today.</span>
                </div>
              </nav>
            )}
          </div>

          {/* {route.page !== "home" && (
            <LanguageSelector language={language} onChange={setLanguage} t={t} />
          )} */}


        </div>

      </header>

      <main className="main-content">
        {footerPages[route.page] && (

          <section className="footer-page panel">
            <h1>{t(footerTitleKeys[route.page])}</h1>
            {footerPages[route.page].paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        )}

        {route.page === "home" && (
          <>
            <HomePrayerOverview nightPrayerTimes={nightPrayerTimes} language={language} nextPrayer={nextPrayer} onPrayerClick={() => navigate("prayer")} onLanguageChange={setLanguage} sunTimes={sunTimes}
              sunTimesError={sunTimesError} t={t}/>

            {/* NEXT PRAYER TIMES */}

            <section className="section-block prayer-home-section">
              <PrayerHighlight prayer={nextPrayer} onClick={() => navigate("prayer")} t={t}/>
            </section>

            {/* HOME : CATEGORIES */}

            <section className="section-block" aria-label={t("categories")}>
              <div className="section-heading">
                <h2>{t("categories")}</h2>
                <button onClick={() => navigate("other")}>{t("exploreAll")}</button>
              </div>
              <div className="category-grid">
                {categories.map(([icon, label, page]) => (
                  <button className="category-card" key={page} onClick={() => navigate(page)} >
                    <span className="category-icon" aria-hidden="true"> {icon} </span>
                    <span>{getCategoryLabel(language, page, label)}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* DAILY AYATs & DADITHs */}

            <section className="daily-highlights" aria-label={t("dailyReminders")} >
              <article className="daily-card ayat-card" style={{ "--card-image": `url("${photos.sunrise}")` }} >
                <span className="eyebrow">{t("ayatOfTheDay")}</span>
                <p>“{dailyAyat.text}”</p>
                <small>{dailyAyat.reference}</small>
              </article>
              <DailyHadith t={t} hadith={dailyHadith} />
            </section>

            {/* FEEDBACKs */}

            <FeedbackSection t={t} onSeeAll={() => navigate("feedback")} />

            {/* CONTACT US */}

            {/* <section>
              <div className="section-heading">
                <h3>Connect with us</h3>
              </div>
              <div>
                <h2>Lets join us on...</h2>
                <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Similique explicabo aut reprehenderit accusamus aliquam atque, voluptas asperiores ullam magni quis consequatur enim? Perfer impedit blanditiis, voluptatibus neque nemo sequi totam beatae vitae eaque odio. Consequuntur enim itaque fugiat voluptatem repellat blanditiis quisquam ut cupiditate vero odit. Vitae accusantium mollitia saepe cum fuga quam, deserunt quae fugit omnis, porro nostrum eligendi neque enim.</p>
              </div>
            </section> */}

            {/* DAILY POSTs */}

            <section className="home-posts-section">
              <div className="section-heading">
                <h2>{t("latestPosts")}</h2>
                <button onClick={() => navigate("posts")}>{t("seeAll")}</button>
              </div>
              <PostGrid posts={posts.slice(0, 4)} onSelect={openArticle} />
            </section>
          </>
        )}

        {route.page === "feedback" && (
          <>
            {showHero("feedback")}
            <FeedbackSection t={t} showAll />
          </>
        )}

        {route.page === "prayer" && (
          <>
            {showHero("prayer")}
            <p className="location-note">
              The displayed prayer schedule gives Jamaat times. Azaan is 15
              minutes earlier, except Fajr which is 30 minutes earlier.
              Sunrise and sunset are calculated automatically for Lucknow.
              Midnight is halfway between Maghrib and the next Fajr; Tahajjud
              begins when the final third of the night starts.
            </p>

            {/* PRAYER TIMINGs */}

            <h2 className="prayer-list-heading">
              5 Prayer Jamaat Timings:
            </h2>
            <section className="prayer-list" aria-label="Daily prayer times">
              {prayers.map((prayer) => (
                <div className="prayer-row" key={prayer.name}>
                  <span className="prayer-emoji" aria-hidden="true">
                    {prayer.icon}
                  </span>
                  <strong>{prayer.name}</strong>
                  <span>{prayer.jamaahTime}</span>
                </div>
              ))}
            </section>

            {/* OTHER TIMINGs */}

            <h2 className="prayer-list-heading">
              Other Timings:
            </h2>
            <section
              className="prayer-auxiliary-grid"
              aria-label="Sunrise, sunset, and night prayer times"
            >
              <div className="prayer-row auxiliary-prayer">
                <span className="prayer-emoji" aria-hidden="true">
                  🌄
                </span>
                <strong>Sunrise</strong>
                <span>{sunTimes.sunrise}</span>
              </div>
              <div className="prayer-row auxiliary-prayer">
                <span className="prayer-emoji" aria-hidden="true">
                  🌅
                </span>
                <strong>Sunset</strong>
                <span>{sunTimes.sunset}</span>
              </div>
              {nightPrayerTimes.map((prayer) => (
                <div className="prayer-row auxiliary-prayer" key={prayer.name}>
                  <span className="prayer-emoji" aria-hidden="true">
                    {prayer.icon}
                  </span>
                  <strong>{prayer.name}</strong>
                  <span>{prayer.time}</span>
                </div>
              ))}
            </section>
            {sunTimesError && (
              <p className="sun-times-error" role="status">
                {sunTimesError}
              </p>
            )}
          </>
        )}

        {route.page === "quran" && (
          <>
            {showHero("quran")}
            <section className="panel quran-controls">
              <div className="select-row">
                <label>
                  Surah
                  <select
                    value={parahNumber ? "" : surahNumber}
                    onChange={(event) => {
                      setParahNumber(0);
                      setSurahNumber(Number(event.target.value));
                    }}
                  >
                    {surahs.map((surah) => (
                      <option key={surah.number} value={surah.number}>
                        {surah.number}. {surah.englishName}
                      </option>
                    ))}
                  </select>
                </label>
                <label>
                  Parah
                  <select
                    value={parahNumber}
                    onChange={(event) =>
                      setParahNumber(Number(event.target.value))
                    }
                  >
                    <option value={0}>Choose Parah</option>
                    {Array.from({ length: 30 }, (_, index) => (
                      <option key={index + 1} value={index + 1}>
                        Parah {index + 1}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              {quranLoading && (
                <p className="inline-note">Loading Quran verses…</p>
              )}
              {quranError && (
                <p className="error-message" role="alert">
                  {quranError} Check your internet connection and try again.
                </p>
              )}
              {audioError && (
                <p className="error-message" role="alert">
                  {audioError}
                </p>
              )}
              {audioQueue.length > 0 && (
                <div className="quran-player">
                  <div className="player-status">
                    <span>
                      Ayah {audioQueueIndex + 1} of {audioQueue.length}
                    </span>
                    <span className="player-actions">
                      <button
                        className="player-icon-button"
                        onClick={() => skipAudio(-1)}
                        disabled={audioQueueIndex === 0}
                        aria-label="Previous ayah"
                        title="Previous ayah"
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M6 5v14M19 6l-9 6 9 6z" />
                        </svg>
                      </button>
                      <button
                        className="player-icon-button player-toggle-button"
                        onClick={toggleAudioPlayback}
                        aria-label={
                          audioPlaying ? "Pause recitation" : "Play recitation"
                        }
                        title={audioPlaying ? "Pause" : "Play"}
                      >
                        {audioPlaying ? (
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M8 5h3v14H8zM15 5h3v14h-3z" />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="m8 5 12 7-12 7z" />
                          </svg>
                        )}
                      </button>
                      <button
                        className="player-icon-button"
                        onClick={() => skipAudio(1)}
                        disabled={audioQueueIndex >= audioQueue.length - 1}
                        aria-label="Next ayah"
                        title="Next ayah"
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M18 5v14M5 6l9 6-9 6z" />
                        </svg>
                      </button>
                    </span>
                  </div>
                  <audio
                    ref={audioRef}
                    src={audioQueue[audioQueueIndex]?.audio}
                    onEnded={handleAudioEnded}
                    onPlay={() => setAudioPlaying(true)}
                    onTimeUpdate={(event) =>
                      setAudioCurrentTime(event.currentTarget.currentTime)
                    }
                    onLoadedMetadata={(event) =>
                      setAudioDuration(event.currentTarget.duration)
                    }
                    onError={() =>
                      setAudioError(
                        "This recitation could not be loaded. Try another ayah or check your connection.",
                      )
                    }
                  >
                    Your browser does not support audio playback.
                  </audio>
                  <input
                    type="range"
                    className="audio-progress"
                    min="0"
                    max={audioDuration || 0}
                    step="0.1"
                    value={Math.min(audioCurrentTime, audioDuration)}
                    disabled={!audioDuration}
                    onChange={(event) => {
                      const nextTime = Number(event.target.value);
                      audioRef.current.currentTime = nextTime;
                      setAudioCurrentTime(nextTime);
                    }}
                    aria-label="Recitation progress"
                  />
                  <div className="audio-time-labels" aria-live="off">
                    <span>{formatAudioTime(audioCurrentTime)}</span>
                    <span>{formatAudioTime(audioDuration)}</span>
                  </div>
                </div>
              )}
            </section>
            {!quranLoading && readerAyahs.length > 0 && (
              <section className="panel surah-panel">
                <h2>
                  {parahNumber
                    ? `Parah ${parahNumber}`
                    : `${surahNumber}. ${
                        surahs.find((surah) => surah.number === surahNumber)
                          ?.englishName || "Surah"
                      }`}
                </h2>
                {readerAyahs.map((ayah) => (
                  <article className="verse" key={ayah.number}>
                    <div className="verse-heading">
                      <span className="ayah-number">
                        {ayah.surah?.englishName
                          ? `${ayah.surah.englishName} · ${ayah.numberInSurah}`
                          : ayah.numberInSurah}
                      </span>
                    </div>
                    <p className="arabic" lang="ar" dir="rtl">
                      {ayah.text}
                    </p>
                    <p>{ayah.translation}</p>
                  </article>
                ))}
              </section>
            )}
          </>
        )}

        {route.page === "mosques" && (
          <>
            {showHero("mosques")}
            <div className="mosque-explorer">
              <section className="mosque-grid" aria-label="Mosque list">
                {mosques.map((mosque) => (
                  <div className="mosque-entry" key={mosque.name}>
                    <button
                      className={`mosque-card mosque-select ${
                        selectedMosque?.name === mosque.name ? "selected" : ""
                      }`}
                      onClick={() => setSelectedMosque(mosque)}
                      aria-pressed={selectedMosque?.name === mosque.name}
                    >
                      <img src={mosque.url} alt="" loading="lazy" />
                      <span className="mosque-select-name">{mosque.name}</span>
                      <span className="mosque-select-location">
                        {mosque.city}, {mosque.country}
                      </span>
                    </button>
                  </div>
                ))}
              </section>
              {selectedMosque ? (
                <article className="mosque-detail-card panel">
                  <img
                    src={selectedMosque.url}
                    alt={selectedMosque.name}
                    loading="lazy"
                  />
                  <div className="mosque-copy">
                    <h2>{selectedMosque.name}</h2>
                    <p className="mosque-location">
                      {selectedMosque.city}, {selectedMosque.country}
                    </p>
                    <p>{selectedMosque.detail}</p>
                    <dl className="mosque-facts">
                      <div>
                        <dt>Established</dt>
                        <dd>{selectedMosque.period}</dd>
                      </div>
                    </dl>
                    <p className="mosque-image-attribution">
                      Photo by{" "}
                      <a
                        href={selectedMosque.source}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {selectedMosque.credit}
                      </a>{" "}
                      ·{" "}
                      <a
                        href={selectedMosque.licenseUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {selectedMosque.license}
                      </a>
                    </p>
                  </div>
                </article>
              ) : (
                <SelectionPanel
                  empty="Choose a mosque"
                  description="Select a mosque from the list to see its location, history, and photo details."
                />
              )}
            </div>
          </>
        )}

        {route.page === "allah-names" && (
          <>
            {showHero("allah-names")}
            <div className="names-grid allah-grid">
              {allahNames.map(([name, meaning], index) => (
                <article className="name-card" key={name}>
                  <span className="name-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2>{name}</h2>
                  <p>{meaning}</p>
                </article>
              ))}
            </div>
          </>
        )}

        {route.page === "names" && (
          <>
            {showHero("names")}
            <NameList title="Boys' names" names={boysNames} />
            <NameList title="Girls' names" names={girlsNames} />
          </>
        )}

        {route.page === "donate" && (
          <>
            {showHero("donate")}
            <section className="panel donation-panel">
              <div className="donation-heading">
                <span className="donation-icon" aria-hidden="true">🤲</span>
                <div>
                  <span className="donation-eyebrow">SUPPORT WITH SINCERITY</span>
                  <h2>Give with care</h2>
                  <p>
                    If you choose to contribute, review the details carefully.
                    This website does not process donations or card payments.
                  </p>
                </div>
              </div>
              <div className="donation-content-grid">
                <section className="donation-account-card" aria-labelledby="donation-account-title">
                  <div className="donation-section-heading">
                    <span aria-hidden="true">🏦</span>
                    <div>
                      <h3 id="donation-account-title">Account details</h3>
                      <p>Bank transfer information</p>
                    </div>
                  </div>
                  <dl className="detail-list donation-details">
                    <DetailRow label="Account name" value="Arshad Waseem" />
                    <DetailRow label="Account number" value="3681152474" />
                    <DetailRow label="IFSC code" value="CBIN0257416" />
                    <DetailRow label="Branch" value="Naugarh" />
                    <DetailRow label="Account type" value="Savings" />
                  </dl>
                  <section className="accepted-cards" aria-labelledby="accepted-cards-title">
                    <div className="accepted-cards-heading">
                      <strong id="accepted-cards-title">Cards accepted</strong>
                      <span>For reference</span>
                    </div>
                    <div className="accepted-card-brands" aria-label="Visa, Mastercard, and RuPay">
                      <span className="accepted-card-brand visa" role="img" aria-label="Visa">
                        VISA
                      </span>
                      <span className="accepted-card-brand mastercard" role="img" aria-label="Mastercard">
                        <span className="mastercard-symbol" aria-hidden="true" />
                        <span className="card-brand-caption" aria-hidden="true">mastercard</span>
                      </span>
                      <span className="accepted-card-brand rupay" role="img" aria-label="RuPay">
                        <span>Ru</span><span>Pay</span>
                      </span>
                    </div>
                    <small>Card payments are not available on this website.</small>
                  </section>
                </section>
                <div className="donation-payment-stack">
                  <section className="donation-qr-card" aria-labelledby="donation-qr-title">
                    <div className="donation-section-heading">
                      <span aria-hidden="true">▦</span>
                      <div>
                        <h3 id="donation-qr-title">QR code preview</h3>
                        <p>QR preview</p>
                      </div>
                    </div>
                    <div className="demo-payment-qr">
                      <DemoQrCode />
                      <strong>Demo QR code</strong>
                      <span>Not scannable for payment</span>
                    </div>
                  </section>
                  <p className="donation-safety-note">
                    Please independently verify the recipient and account details before sending money.
                  </p>
                </div>
              </div>
            </section>
          </>
        )}

        {route.page === "books" && (
          <>
            {showHero("books")}
            <p className="intro-copy">
              Choose a collection or language to browse its available edition.
            </p>
            {["Hadith", "Quran", "Other Books"].map((category) => (
              <section className="book-category" key={category}>
                <h2>{category}</h2>
                <div className="book-grid">
                  {bookTitles
                    .filter((book) => book.subject === category)
                    .map((book) => (
                      <a
                        className="book-card panel"
                        href={book.url}
                        key={book.title}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span className="book-icon" aria-hidden="true">
                          {book.icon}
                        </span>
                        <h3>{book.title}</h3>
                      </a>
                    ))}
                </div>
              </section>
            ))}
          </>
        )}

        {route.page === "battles" && (
          <>
            {showHero("battles")}
            {battleSections.map((section) => (
              <section className="list-section" key={section.title}>
                <h2>{section.title}</h2>
                <div className="simple-grid compact-list-grid battle-grid">
                  {section.events.map((battle) => (
                    <button className={`simple-card battle-card ${
                        selectedBattle === battle ? "selected" : ""
                      }`}
                      key={battle} onClick={() => setSelectedBattle(battle)}>
                      <span>{battle}</span>
                      <span className="chevron">›</span>
                    </button>
                  ))}
                </div>
              </section>
            ))}
            {selectedBattle ? (
              <BattleDetails
                name={selectedBattle}
                profile={battleProfiles[selectedBattle]}
              />
            ) : (
              <SelectionPanel
                empty="Choose a battle or campaign"
                description="Select an event to view its historical details."
              />
            )}
          </>
        )}

        {route.page === "prophets" && (
          <>
            {showHero("prophets")}
            <section className="list-section">
              <h2>The 25 prophets named in the Quran</h2>
              <p className="intro-copy">
                The Quran does not preserve a biography for every prophet. We
                show documented notes and references rather than add unsupported
                details to reach a number.
              </p>
              <div className="simple-grid compact-list-grid">
                {prophetNames.map((name) => (
                  <button
                    className={`simple-card prophet-card ${
                      selectedProphet === name ? "selected" : "" }`}
                    key={name} onClick={() => setSelectedProphet(name)}>
                    <span className="prophet-icon" aria-hidden="true">{prophetIcons[name] || "🌙"}</span>
                    <span>Hazrat {name}{" "}<span className="arabic-small" lang="ar">
                        عليه السلام
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </section>
            {selectedProphet ? (
              <ProphetDetails
                name={selectedProphet}
                profile={prophetProfiles[selectedProphet]}
              />
            ) : (
              <SelectionPanel
                empty="Choose a prophet"
                description="Select a name to see the sourced profile."
              />
            )}
          </>
        )}

        {route.page === "sahaba" && (
          <>
            {showHero("sahaba")}
            <section className="list-section">
              <h2>The ten companions</h2>
              <div className="simple-grid compact-list-grid">
                {companions.map((name) => (
                  <button
                    className={`simple-card ${
                      selectedCompanion === name ? "selected" : ""
                    }`}
                    key={name}
                    onClick={() => setSelectedCompanion(name)}
                  >
                    <span className="sahaba-icon" aria-hidden="true">
                      {companionIcons[name] || "🌙"}
                    </span>
                    <span>{name}</span>
                  </button>
                ))}
              </div>
            </section>
            {selectedCompanion ? (
              <CompanionDetails
                name={selectedCompanion}
                profile={companionProfiles[selectedCompanion]}
              />
            ) : (
              <SelectionPanel
                empty="Choose a companion"
                description="Select a name to see biographical details."
              />
            )}
          </>
        )}

        {route.page === "caliphs" && (
          <>
            {showHero("caliphs")}
            <section className="list-section">
              <h2>The four Rightly Guided Caliphs</h2>
              <div className="simple-grid">
                {caliphs.map((name) => (
                  <button
                    className={`simple-card caliph-card ${
                      selectedCaliph === name ? "selected" : ""
                    }`}
                    key={name}
                    onClick={() => setSelectedCaliph(name)}
                  >
                    <span className="sahaba-icon" aria-hidden="true">
                      {companionIcons[name] || "👑"}
                    </span>
                    <span>{name}</span>
                    <span className="chevron" aria-hidden="true">›</span>
                  </button>
                ))}
              </div>
            </section>
            {selectedCaliph ? (
              <CompanionDetails
                name={selectedCaliph}
                profile={caliphProfiles[selectedCaliph]}
              />
            ) : (
              <SelectionPanel
                empty="Choose a caliph"
                description="Select a tile to see the caliph’s father, birth, death, age, nicknames, and important notes."
              />
            )}
          </>
        )}

        {(route.page === "pillars-of-islam" ||
          route.page === "pillars-of-imaan") && (
          <PillarsPage
            page={route.page}
            showHero={showHero}
            items={
              route.page === "pillars-of-islam" ? islamPillars : imaanPillars
            }
          />
        )}

        {route.page === "other" && (
          <>
            {showHero("other")}
            <div className="category-grid all-category-grid">
              {allCategories.map(([icon, label, page]) => (
                <button
                  className="category-card"
                  key={page}
                  onClick={() => navigate(page)}
                >
                  <span className="category-icon" aria-hidden="true">
                    {icon}
                  </span>
                  <span>{getCategoryLabel(language, page, label)}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {route.page === "hadiths" && (
          <HadithPage
            showHero={showHero}
            selectedBook={selectedHadithBook}
            selectedPage={selectedHadithPage}
            onSelectBook={(bookId) => {
              setSelectedHadithBook(bookId);
              setSelectedHadithPage(1);
            }}
            onSelectPage={setSelectedHadithPage}
          />
        )}

        {route.page === "dua-dhikr" && <DuaDhikrPage showHero={showHero} />}

        {route.page === "wallpapers" && (
          <WallpaperPage showHero={showHero} />
        )}

        {topicContent[topicPage] && (
          <TopicPage
            page={topicPage}
            showHero={showHero}
            sections={topicContent[topicPage]}
          />
        )}

        {route.page === "posts" && (
          <>
            {showHero("posts")}
            <div className="section-heading posts-heading">
              <h2>Stories for the heart</h2>
              <span className="sparkle" aria-hidden="true">
                ✦
              </span>
            </div>
            <PostGrid
              posts={posts.slice(
                (postsPage - 1) * postsPerPage,
                postsPage * postsPerPage,
              )}
              onSelect={openArticle}
            />
            <nav className="posts-pagination" aria-label="Posts pages">
              <button
                onClick={() => setPostsPage((page) => Math.max(1, page - 1))}
                disabled={postsPage === 1}
                aria-label="Previous posts page"
              >
                Previous
              </button>
              {Array.from(
                { length: postsPageCount },
                (_, index) => index + 1,
              ).map((page) => (
                <button
                  key={page}
                  className={postsPage === page ? "selected" : ""}
                  onClick={() => {
                    setPostsPage(page);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  aria-current={postsPage === page ? "page" : undefined}
                  aria-label={`Posts page ${page}`}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() =>
                  setPostsPage((page) =>
                    Math.min(postsPageCount, page + 1),
                  )
                }
                disabled={postsPage === postsPageCount}
                aria-label="Next posts page"
              >
                Next
              </button>
            </nav>
          </>
        )}

        {route.page === "article" && (
          <>
            {showHero("posts", article.title)}
            <article className="article-content panel">
              <img className="article-image" src={article.image} alt="" />
              <div className="article-copy">
                <span className="article-tag">{article.tag}</span>
                <p className="article-summary">{article.summary}</p>
                <small>{article.time}</small>
                {article.content.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {article.quote && (
                  <blockquote>
                    “{article.quote}”<cite> — {article.reference}</cite>
                  </blockquote>
                )}
                <button
                  className={`save-button ${
                    savedPosts[article.title] ? "saved" : ""
                  }`}
                  onClick={() =>
                    setSavedPosts((current) => ({
                      ...current,
                      [article.title]: !current[article.title],
                    }))
                  }
                >
                  {savedPosts[article.title]
                    ? "✓ Saved for later"
                    : "♡ Save reflection"}
                </button>
                <section
                  className="article-sharing"
                  aria-label="Share this article"
                >
                  <h2>Share this reflection</h2>
                  <div className="share-actions">
                    <a
                      aria-label="Share on Facebook"
                      title="Share on Facebook"
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                        window.location.href,
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <SocialIcon icon="facebook" />
                    </a>
                    <button
                      type="button"
                      aria-label="Copy link to share on Instagram"
                      title="Copy link to share on Instagram"
                      onClick={() =>
                        copyArticleLink(
                          "Article link copied. Open Instagram and paste it into your post or story.",
                        )
                      }
                    >
                      <SocialIcon icon="instagram" />
                    </button>
                    <a
                      aria-label="Share on WhatsApp"
                      title="Share on WhatsApp"
                      href={`https://wa.me/?text=${encodeURIComponent(
                        `${article.title} ${window.location.href}`,
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <SocialIcon icon="whatsapp" />
                    </a>
                    <a
                      aria-label="Share on X"
                      title="Share on X"
                      href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                        article.title,
                      )}&url=${encodeURIComponent(window.location.href)}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <SocialIcon icon="x" />
                    </a>
                    <button
                      type="button"
                      aria-label="Copy article link"
                      title="Copy article link"
                      onClick={() => copyArticleLink()}
                    >
                      <SocialIcon icon="copy" />
                    </button>
                  </div>
                  {shareMessage && (
                    <p className="share-message" role="status">
                      {shareMessage}
                    </p>
                  )}
                </section>
              </div>
            </article>
          </>
        )}

        {route.page === "not-found" && (
          <section className="panel not-found">
            <h1>Page not found</h1>
            <p>This page does not exist or may have moved.</p>
            <button className="primary-button" onClick={() => navigate("home")}>
              Return home
            </button>
          </section>
        )}
      </main>

      <SiteFooter
        logo={logo}
        onNavigate={navigate}
        t={t}
      />
      <ScrollProgressButton />

      {/* <nav className="bottom-nav" aria-label="Quick navigation">
        {[
          ["posts", "Posts", "▤"],
          ["donate", "Donate", "♡"],
          ["quran", "Quran", "▤"],
        ].map(([page, label, icon]) => (
          <button
            className={`nav-item ${route.page === page ? "active" : ""}`}
            key={page}
            onClick={() => navigate(page)}
            aria-label={label}
            aria-current={route.page === page ? "page" : undefined}
          >
            <span aria-hidden="true">{icon}</span>
            <small>{label}</small>
          </button>
        ))}
      </nav> */}

      {profileOpen && (
        <div
          className="profile-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setProfileOpen(false);
          }}
        >
          <section
            className="profile-modal panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-title"
          >
            <div className="modal-heading">
              <div>
                <span className="eyebrow">YOUR ACCOUNT</span>
                <h2 id="profile-title">Your profile</h2>
              </div>
              <button
                className="modal-close"
                onClick={() => setProfileOpen(false)}
                aria-label="Close profile"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleProfileSave} className="profile-form">
              <label>
                Full name
                <input
                  name="fullName"
                  defaultValue={profile.fullName}
                  required
                />
              </label>
              <label>
                Age
                <input
                  name="age"
                  type="number"
                  min="1"
                  max="120"
                  defaultValue={profile.age}
                />
              </label>
              <label>
                Location
                <input name="location" defaultValue={profile.location} />
              </label>
              <label>
                Gender
                <select name="gender" defaultValue={profile.gender}>
                  <option value="">Prefer not to say</option>
                  <option value="Woman">Woman</option>
                  <option value="Man">Man</option>
                  <option value="Non-binary">Non-binary</option>
                  <option value="Other">Other</option>
                </select>
              </label>
              <label>
                Occupation
                <input name="occupation" defaultValue={profile.occupation} />
              </label>
              <label className="profile-full-width">
                About you
                <textarea name="bio" rows="3" defaultValue={profile.bio} />
              </label>
              <div className="profile-actions profile-full-width">
                <button
                  className="secondary-button"
                  type="button"
                  onClick={() => setProfileOpen(false)}
                >
                  Cancel
                </button>
                <button className="primary-button" type="submit">
                  Save profile
                </button>
              </div>
              <p className="profile-privacy profile-full-width">
                Your profile is stored only in this browser.
              </p>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}

function useLiveNow() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return now;
}

function LiveDateStrip() {
  const now = useLiveNow();
  const indianDate = new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric", 
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(now);
  const islamicDate = new Intl.DateTimeFormat("en-IN-u-ca-islamic-umalqura", {
    calendar: "islamic-umalqura",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(now);

  return (
    <div className="top-info-bar">
      <time dateTime={now.toISOString()} aria-label={`Gregorian date: ${indianDate}`}>
        {indianDate}
      </time>
      <time dateTime={now.toISOString()} aria-label={`Islamic date: ${islamicDate}`}>
        {islamicDate}
      </time>
    </div>
  );
}

function LanguageSelector({ language, onChange, t }) {
  return (
    <label className="language-control">
      <span className="sr-only">{t("language")}</span>
      <select
        value={language}
        onChange={(event) => onChange(event.target.value)}
        aria-label={t("language")}
      >
        {languageOptions.map(([code, label]) => (
          <option key={code} value={code}>
            {label}
          </option>
        ))}
      </select>
    </label>
  );
}

function HomePrayerOverview({
  nightPrayerTimes,
  language,
  nextPrayer,
  onPrayerClick,
  onLanguageChange,
  sunTimes,
  sunTimesError,
  t,
}) {
  const now = useLiveNow();
  const locale = language === "en" ? "en-IN-u-ca-islamic-umalqura" : language;
  const currentTimeFormatter = new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
  });
  const currentTimeParts = currentTimeFormatter.formatToParts(now);
  const nightTimes = nightPrayerTimes.map((prayer) => ({
    ...prayer,
    title: t(prayer.name === "Tahajjud" ? "tahajjud" : "midnight"),
  }));
  const times = [
    { title: t("sunrise"), time: sunTimes.sunrise, icon: "🌅" },
    { title: t("zawal"), time: sunTimes.zawal, icon: "☀️" },
    { title: t("sunset"), time: sunTimes.sunset, icon: "🌇" },
    ...nightTimes.map((prayer) => ({
      title: prayer.title,
      time: prayer.time,
      icon: prayer.icon,
    })),
    {
      title: `${t("nextPrayer")}: ${nextPrayer.name}`,
      time: nextPrayer.azan,
      icon: nextPrayer.icon,
      isNextPrayer: true,
    },
  ];

  return (
    <section
      className="home-prayer-overview"
      style={{ "--prayer-overview-image": `url("${photos.sunrise}")` }}
      aria-label="Current time and daily prayer times"
    >
      {/* <LanguageSelector
        language={language}
        onChange={onLanguageChange}
        t={t}
      /> */}
      <div className="prayer-overview-current">
        <span className="eyebrow">📍Lucknow</span>
        <time dateTime={now.toISOString()}>
          {currentTimeParts.map((part, index) =>
            part.type === "dayPeriod" ? (
              <small className="time-period" key={index}>
                {part.value}
              </small>
            ) : (
              part.value
            ),
          )}
        </time>
        <p className="home-tag">Islam24 – Your Daily Companion for Authentic Islamic Knowledge, Guidance and Inspiration.</p>
      </div>
      <div className="prayer-overview-times">
        {times.map((item) => (
          item.isNextPrayer ? (
            <button
              aria-label={`${t("nextPrayer")}: ${nextPrayer.name} at ${nextPrayer.azan}`}
              className="prayer-overview-time prayer-overview-next-time"
              key={item.title}
              onClick={onPrayerClick}
              type="button"
            >
              <div>
                <span aria-hidden="true">{item.icon}</span>
              </div>
              <div>
                <small>{item.title}</small>
                <strong>{item.time}</strong>
              </div>
            </button>
          ) : (
            <div className="prayer-overview-time" key={item.title}>
            <div>
              <span aria-hidden="true">{item.icon}</span>
            </div>
            <div>
              <small>{item.title}</small>
              <strong>{item.time}</strong>
            </div>
            </div>
          )
        ))}
      </div>
      {sunTimesError && (
        <p className="sun-times-error" role="status">
          {sunTimesError}
        </p>
      )}
    </section>
  );
}

function FeedbackSection({ t, onSeeAll, showAll = false }) {
  const feedbackItems = showAll
    ? communityFeedbacks
    : communityFeedbacks.slice(0, 4);

  return (
    <section className="feedback-section">
      <div className="section-heading">
        <h2>{t("feedbackTitle")}</h2>
        {!showAll && (
          <button type="button" onClick={onSeeAll}>
            {t("seeAll")}
          </button>
        )}
      </div>

      <div className="feedback-testimonials" aria-label="Reader feedback">
        {feedbackItems.map((item) => (
          <article className="feedback-testimonial" key={item.name}>
            <p>“{item.quote}”</p>
            <div className="feedback-reviewer">
              <span>{item.name}</span>
              <div
                className="feedback-testimonial-rating"
                role="img"
                aria-label={`${item.rating} out of 5 stars`}
              >
                {"★".repeat(item.rating)}
              </div>
            </div>
          </article>
        ))}
      </div>

    </section>
  );
}

function SiteFooter({ logo, onNavigate, t }) {
  const secondaryLinks = [
    ["about", "aboutUs"],
    ["help", "help"],
    ["privacy", "privacy"],
    ["disclaimer", "disclaimer"],
  ];

  return (

    <footer className="site-footer">
      <div className="site-footer-content">
        <button
          className="site-footer-brand"
          type="button"
          onClick={() => onNavigate("home")}
          aria-label="Islam24 home"
        >
          <img src={logo} alt="Islam24" />
        </button>
        <nav className="site-footer-legal" aria-label="Legal and help links">
          {secondaryLinks.map(([page, key]) => (
            <a
              href={pagePaths[page]}
              key={page}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(page);
              }}
            >
              {t(key)}
            </a>
          ))}
        </nav>
        <SocialMediaLinks className="site-footer-socials" />
      </div>
      <div className="site-footer-copyright">
        Copyright © {new Date().getFullYear()} Islam24. {t("copyright")}
      </div>
    </footer>

  );
}

function ScrollProgressButton() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateScrollState = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrollTop = window.scrollY;
      setProgress(
        scrollableHeight > 0
          ? Math.min(1, Math.max(0, scrollTop / scrollableHeight))
          : 0,
      );
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, []);

  const circumference = 2 * Math.PI * 28;

  return (
    <button
      className="scroll-progress-button"
      type="button"
      aria-label={`Go to top. Page ${Math.round(progress * 100)}% scrolled`}
      title="Go to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <svg
        className="scroll-progress-arrow"
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
      <svg aria-hidden="true" viewBox="0 0 64 64">
        <circle className="scroll-progress-track" cx="32" cy="32" r="28" />
        <circle
          className="scroll-progress-value"
          cx="32"
          cy="32"
          r="28"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - progress)}
        />
      </svg>
    </button>
  );
}

function PrayerHighlight({ prayer, onClick, t }) {
  return (
    <button
      className="prayer-highlight"
      aria-label={`${t("nextPrayer")}: ${prayer.name} at ${prayer.azan}`}
      onClick={onClick}
      style={{ "--card-image": `url("${photos.sunrise}")` }}
    >
      {prayers.map((prayerTime) => {
        const isUpcoming = prayerTime.name === prayer.name;

        return (
          <span
            key={prayerTime.name}
            className={isUpcoming ? "is-upcoming" : undefined}
            aria-current={isUpcoming ? "true" : undefined}
            title={isUpcoming ? t("upNext") : undefined}
          >
            <small>{prayerTime.name}</small>
            <strong>{formatTime(getAzanMinutes(prayerTime))}</strong>
          </span>
        );
      })}
    </button>
  );
}

function PillarsPage({ page, showHero, items }) {
  const [selectedPillar, setSelectedPillar] = useState(items[0]);
  const pillarTabRefs = useRef([]);
  const selectedIndex = items.indexOf(selectedPillar);

  return (
    <>
      {showHero(page)}
      <div
        className={`pillar-grid ${
          items.length === 5 ? "pillar-grid-islam" : "pillar-grid-imaan"
        }`}
        role="tablist"
        aria-label="Pillars"
      >
        {items.map((item, index) => (
          <button
            className={`pillar-tile ${
              selectedPillar?.title === item.title ? "selected" : ""
            }`}
            key={item.title}
            onClick={() => setSelectedPillar(item)}
            id={`pillar-tab-${index}`}
            role="tab"
            aria-selected={selectedPillar?.title === item.title}
            aria-controls="pillar-details"
            tabIndex={selectedPillar?.title === item.title ? 0 : -1}
            ref={(element) => {
              pillarTabRefs.current[index] = element;
            }}
            onKeyDown={(event) => {
              let nextIndex;
              if (event.key === "ArrowRight") {
                nextIndex = (index + 1) % items.length;
              } else if (event.key === "ArrowLeft") {
                nextIndex = (index - 1 + items.length) % items.length;
              } else if (event.key === "Home") {
                nextIndex = 0;
              } else if (event.key === "End") {
                nextIndex = items.length - 1;
              } else {
                return;
              }
              event.preventDefault();
              setSelectedPillar(items[nextIndex]);
              pillarTabRefs.current[nextIndex]?.focus();
            }}
          >
            <span className="pillar-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <strong>{item.title}</strong>
          </button>
        ))}
      </div>

      <section
        className="panel detail-panel pillar-detail"
        id="pillar-details"
        role="tabpanel"
        aria-labelledby={`pillar-tab-${selectedIndex}`}
        aria-live="polite"
      >
        <h2>{selectedPillar.title}</h2>
        <p>{selectedPillar.detail}</p>
        <h3>Key details</h3>
        <ul className="profile-points">
          {selectedPillar.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
        <h3>Putting it into practice</h3>
        <p>{selectedPillar.practice}</p>
        <p className="detail-reference">
          Reference: {selectedPillar.reference}
        </p>
      </section>
    </>
  );
}

function DuaDhikrPage({ showHero }) {
  const [selectedTab, setSelectedTab] = useState("dua");
  const tabs = [
    { id: "dua", label: "Dua", icon: "dua" },
    { id: "dhikr", label: "Dhikr", icon: "dhikr" },
    { id: "benefits", label: "Benefits", icon: "benefits" },
    // { id: "dua-imp", label: "Dua Imp" },
  ];

  return (
    <>
      {showHero("dua-dhikr")}
      <div className="dua-dhikr-tabs" role="tablist" aria-label="Dua and Dhikr">
        {tabs.map((tab) => (
          <button
            aria-controls="dua-dhikr-panel"
            aria-selected={selectedTab === tab.id}
            className="dua-dhikr-tab"
            id={`dua-dhikr-tab-${tab.id}`}
            key={tab.id}
            onClick={() => setSelectedTab(tab.id)}
            role="tab"
            tabIndex={selectedTab === tab.id ? 0 : -1}
            type="button"
          >
            <DuaDhikrTabIcon name={tab.icon} />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
      <section
        aria-labelledby={`dua-dhikr-tab-${selectedTab}`}
        className="dua-dhikr-list"
        id="dua-dhikr-panel"
        role="tabpanel"
        tabIndex={0}
      >
        {duaDhikrContent[selectedTab].map((item, index) => (
          <article className="dua-dhikr-card panel" key={item.title}>
            <span className="dua-dhikr-number" aria-label={`Item ${index + 1}`}>
              {String(index + 1).padStart(2, "0")}
            </span>
            {/* {selectedTab === "benefits" && (
              <span className="dua-dhikr-benefit-icon" aria-hidden="true">
                <DuaDhikrTabIcon name="benefits" />
              </span>
            )} */}
            <h2>{item.title}</h2>
            {item.arabic && (
              <p className="dua-dhikr-arabic" dir="rtl" lang="ar">
                {item.arabic}
              </p>
            )}
            <p className="dua-dhikr-english" lang="en">
              {item.english}
            </p>
            {item.hinglish && (
              <p className="dua-dhikr-hinglish" lang="hi-Latn">
                <strong>Hinglish:</strong> {item.hinglish}
              </p>
            )}
            <small className="dua-dhikr-reference">{item.reference}</small>
          </article>
        ))}
      </section>
    </>
  );
}

function DuaDhikrTabIcon({ name }) {
  return (
    <svg
      aria-hidden="true"
      className="dua-dhikr-tab-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === "dua" && (
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
      )}
      {name === "dhikr" && (
        <>
          <path d="M20 7h-5V2" />
          <path d="M20 7a8.5 8.5 0 0 0-14.5-2L4 7" />
          <path d="M4 17h5v5" />
          <path d="M4 17a8.5 8.5 0 0 0 14.5 2L20 17" />
        </>
      )}
      {name === "benefits" && (
        <>
          <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
          <path d="m19 14 1.1 2.9L23 18l-2.9 1.1L19 22l-1.1-2.9L15 18l2.9-1.1L19 14Z" />
        </>
      )}
    </svg>
  );
}

function TopicPage({ page, showHero, sections }) {
  return (
    <>
      {showHero(page)}
      <div className="topic-grid">
        {sections.map((section) => (
          <section className="panel detail-panel topic-card" key={section.title}>
            <h2>{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="detail-reference">{section.reference}</p>
          </section>
        ))}
      </div>
    </>
  );
}

function HadithPage({
  showHero,
  selectedBook,
  selectedPage,
  onSelectBook,
  onSelectPage,
}) {
  const book = hadithBooks.find((item) => item.id === selectedBook);

  if (!book) {
    throw new Error(`Unknown hadith collection: "${selectedBook}".`);
  }

  const hadiths = hadithsByBook[book.id];
  const pageSize = 10;
  const pageCount = Math.ceil(hadiths.length / pageSize);
  const pageStart = (selectedPage - 1) * pageSize;
  const pageHadiths = hadiths.slice(pageStart, pageStart + pageSize);

  return (
    <>
      {showHero("hadiths")}
      <div className="hadith-tabs" role="group" aria-label="Hadith books">
        {hadithBooks.map((item) => (
          <button
            className={selectedBook === item.id ? "selected" : ""}
            key={item.id}
            onClick={() => onSelectBook(item.id)}
            aria-pressed={selectedBook === item.id}
          >
            <span className="hadith-tab-icon" aria-hidden="true">
              {item.icon}
            </span>
            {item.label}
          </button>
        ))}
      </div>
      <section
        className="hadith-compiler panel"
        aria-labelledby="hadith-compiler-name"
      >
        <h2 id="hadith-compiler-name">{book.compiler}</h2>
        <p>{book.biography}</p>
      </section>
      <section className="hadith-post-grid" aria-label={`${book.name} hadiths`}>
        {pageHadiths.map((hadith, index) => (
          <article className="panel hadith-post-card" key={`${book.id}-${hadith.number}`}>
            <span className="hadith-serial">
              Hadith {String(pageStart + index + 1).padStart(2, "0")}
            </span>
            <p className="hadith-summary">{hadith.summary}</p>
            <p className="hadith-reference">
              <strong>Reference:</strong> {book.label} {hadith.number},{" "}
              <strong> &nbsp; &nbsp; Status:</strong> {hadith.status}
            </p>
          </article>
        ))}
      </section>
      {pageCount > 1 && (
        <nav
          className="posts-pagination hadith-pagination"
          aria-label={`${book.name} hadith pages`}
        >
          <button
            type="button"
            onClick={() => onSelectPage((page) => Math.max(1, page - 1))}
            disabled={selectedPage === 1}
            aria-label="Previous hadith page"
          >
            Previous
          </button>
          {Array.from({ length: pageCount }, (_, index) => index + 1).map(
            (page) => (
              <button
                type="button"
                key={page}
                className={selectedPage === page ? "selected" : ""}
                onClick={() => onSelectPage(page)}
                aria-current={selectedPage === page ? "page" : undefined}
                aria-label={`Hadith page ${page}`}
              >
                {page}
              </button>
            ),
          )}
          <button
            type="button"
            onClick={() =>
              onSelectPage((page) => Math.min(pageCount, page + 1))
            }
            disabled={selectedPage === pageCount}
            aria-label="Next hadith page"
          >
            Next
          </button>
        </nav>
      )}
    </>
  );
}

const wallpaperWidth = 2160;
const wallpaperHeight = 3840;
const wallpaperAspectRatio = wallpaperWidth / wallpaperHeight;

async function fetchWallpapers(signal) {
  const url = new URL("https://commons.wikimedia.org/w/api.php");
  url.search = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: "mosque filetype:bitmap",
    gsrnamespace: "6",
    gsrlimit: "50",
    prop: "imageinfo",
    iiprop: "url|size|extmetadata",
    iiurlwidth: "900",
    format: "json",
    origin: "*",
  });

  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error("Could not load wallpapers from Wikimedia Commons.");
  }

  const result = await response.json();
  if (result.errors?.length) {
    throw new Error("The wallpaper service returned an error.");
  }

  const pages = Object.values(result.query?.pages || {});
  const wallpapers = pages.flatMap((page) => {
    const image = page.imageinfo?.[0];
    if (
      !image?.url ||
      !image.thumburl ||
      !Number.isFinite(image.width) ||
      !Number.isFinite(image.height) ||
      image.width < wallpaperWidth ||
      image.height < wallpaperHeight ||
      image.width / image.height < wallpaperAspectRatio ||
      image.width / image.height > 0.9
    ) {
      return [];
    }

    return [
      {
        id: page.pageid,
        title: page.title.replace(/^File:/, ""),
        sourceUrl: image.url,
        previewUrl: image.thumburl,
        pageUrl: image.descriptionurl,
        width: image.width,
        height: image.height,
        license: image.extmetadata?.LicenseShortName?.value || "See source page",
      },
    ];
  });

  return { wallpapers };
}

function chooseWallpapersForRefresh(candidates) {
  const randomized = [...candidates];
  for (let index = randomized.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [randomized[index], randomized[swapIndex]] = [
      randomized[swapIndex],
      randomized[index],
    ];
  }

  let warning = "";
  let previousIds = [];
  try {
    const storedIds = window.sessionStorage.getItem("islam24-wallpapers");
    if (storedIds) {
      const parsedIds = JSON.parse(storedIds);
      if (!Array.isArray(parsedIds)) {
        throw new Error("The saved wallpaper list has an invalid format.");
      }
      previousIds = parsedIds;
    }
  } catch {
    warning =
      "Could not remember the previous wallpaper set in this browser, so a refresh may repeat images.";
  }

  const previousSet = new Set(previousIds);
  const selected = randomized.filter((wallpaper) => !previousSet.has(wallpaper.id));
  const selectedWallpapers = selected.slice(0, 6);
  if (selectedWallpapers.length < 6) {
    const selectedIds = new Set(selectedWallpapers.map((wallpaper) => wallpaper.id));
    selectedWallpapers.push(
      ...randomized
        .filter((wallpaper) => !selectedIds.has(wallpaper.id))
        .slice(0, 6 - selectedWallpapers.length),
    );
  }

  try {
    window.sessionStorage.setItem(
      "islam24-wallpapers",
      JSON.stringify(selectedWallpapers.map((wallpaper) => wallpaper.id)),
    );
  } catch {
    warning =
      "Could not remember the previous wallpaper set in this browser, so a refresh may repeat images.";
  }

  return { wallpapers: selectedWallpapers, warning };
}

async function downloadWallpaper(wallpaper) {
  const image = new Image();
  image.crossOrigin = "anonymous";
  const imageLoaded = new Promise((resolve, reject) => {
    image.onload = resolve;
    image.onerror = () =>
      reject(new Error("Could not load the full-resolution image for download."));
  });
  image.src = wallpaper.sourceUrl;
  await imageLoaded;

  if (
    image.naturalWidth < wallpaperWidth ||
    image.naturalHeight < wallpaperHeight
  ) {
    throw new Error("The source image is not large enough for an Ultra HD crop.");
  }

  const sourceRatio = image.naturalWidth / image.naturalHeight;
  const cropWidth =
    sourceRatio > wallpaperAspectRatio
      ? image.naturalHeight * wallpaperAspectRatio
      : image.naturalWidth;
  const cropHeight = cropWidth / wallpaperAspectRatio;
  const cropX = (image.naturalWidth - cropWidth) / 2;
  const cropY = (image.naturalHeight - cropHeight) / 2;
  const canvas = document.createElement("canvas");
  canvas.width = wallpaperWidth;
  canvas.height = wallpaperHeight;

  const context = canvas.getContext("2d");
  if (!context) {
    throw new Error("Your browser could not prepare the wallpaper download.");
  }

  context.drawImage(
    image,
    cropX,
    cropY,
    cropWidth,
    cropHeight,
    0,
    0,
    wallpaperWidth,
    wallpaperHeight,
  );
  const blob = await new Promise((resolve) =>
    canvas.toBlob(resolve, "image/jpeg", 0.94),
  );
  if (!blob) {
    throw new Error("Could not create the wallpaper download.");
  }

  const downloadUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = downloadUrl;
  link.download = `${wallpaper.title.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "")}-Islam24.jpg`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
}

function WallpaperPage({ showHero }) {
  const [wallpapers, setWallpapers] = useState([]);
  const [retryKey, setRetryKey] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [downloadError, setDownloadError] = useState("");
  const [selectionWarning, setSelectionWarning] = useState("");
  const [downloadingId, setDownloadingId] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setError("");
    setSelectionWarning("");
    setWallpapers([]);
    fetchWallpapers(controller.signal)
      .then(({ wallpapers: candidates }) => {
        const { wallpapers: nextWallpapers, warning } =
          chooseWallpapersForRefresh(candidates);
        setWallpapers(nextWallpapers);
        setSelectionWarning(warning);
      })
      .catch((requestError) => {
        if (requestError.name !== "AbortError") setError(requestError.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsLoading(false);
      });

    return () => controller.abort();
  }, [retryKey]);

  const handleDownload = async (wallpaper) => {
    setDownloadingId(wallpaper.id);
    setDownloadError("");
    try {
      await downloadWallpaper(wallpaper);
    } catch (downloadFailure) {
      setDownloadError(downloadFailure.message);
    } finally {
      setDownloadingId(null);
    }
  };

  return (
    <>
      {showHero("wallpapers")}
      {isLoading && <p role="status">Finding high-resolution wallpapers…</p>}
      {error && (
        <div className="wallpaper-error" role="alert">
          <p>{error}</p>
          <button
            className="secondary-button"
            type="button"
            onClick={() => setRetryKey((key) => key + 1)}
          >
            Try again
          </button>
        </div>
      )}
      {selectionWarning && (
        <p className="wallpaper-error" role="status">
          {selectionWarning}
        </p>
      )}
      {!isLoading && !error && wallpapers.length === 0 && (
        <p className="wallpaper-empty">
          No mosque images matching the 9:16 Ultra HD requirements were found.
          Try again later to check for new images.
        </p>
      )}
      {downloadError && (
        <p className="wallpaper-error" role="alert">
          {downloadError}
        </p>
      )}
      <div className="wallpaper-grid">
        {wallpapers.map((wallpaper) => (
          <article className="wallpaper-card panel" key={wallpaper.id}>
            <img
              src={wallpaper.previewUrl}
              alt={wallpaper.title}
              loading="lazy"
            />
            <button
              className="wallpaper-download-button"
              type="button"
              onClick={() => handleDownload(wallpaper)}
              disabled={downloadingId !== null}
              aria-label={
                downloadingId === wallpaper.id
                  ? `Preparing download: ${wallpaper.title}`
                  : `Download ${wallpaper.title}`
              }
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <path d="m7 10 5 5 5-5" />
                <path d="M12 15V3" />
              </svg>
            </button>
          </article>
        ))}
      </div>
    </>
  );
}

function DailyHadith({ t, hadith }) {
  return (
    <article
      className="daily-card hadith-card"
      style={{ "--card-image": `url("${photos.sunrise}")` }}
    >
      <span className="eyebrow">{t("hadithOfTheDay")}</span>
      <p>“{hadith.text}”</p>
      <small>{hadith.reference}</small>
    </article>
  );
}

function DemoQrCode() {
  const modules = Array.from({ length: 21 }, (_, y) =>
    Array.from({ length: 21 }, (_, x) => {
      const finder = [
        [0, 0],
        [14, 0],
        [0, 14],
      ].find(
        ([left, top]) =>
          x >= left && x < left + 7 && y >= top && y < top + 7,
      );

      if (finder) {
        const localX = x - finder[0];
        const localY = y - finder[1];
        return (
          localX === 0 ||
          localX === 6 ||
          localY === 0 ||
          localY === 6 ||
          (localX >= 2 &&
            localX <= 4 &&
            localY >= 2 &&
            localY <= 4)
        );
      }

      return (x * 17 + y * 31 + x * y * 7) % 11 < 5;
    }),
  );

  return (
    <div className="demo-qr-frame">
      <div
        className="demo-qr-code"
        role="img"
        aria-label="Decorative demo QR code. It cannot be scanned for payment."
      >
        {modules.flatMap((row, y) =>
          row.map((isDark, x) => (
            <span
              className={isDark ? "demo-qr-module is-dark" : "demo-qr-module"}
              key={`${x}-${y}`}
            />
          )),
        )}
      </div>
    </div>
  );
}

function PostGrid({ posts, onSelect }) {
  return (
    <div className="post-grid">
      {posts.map((post) => (
        <button
          className="post-card"
          key={post.title}
          onClick={() => onSelect(post)}
          aria-label={`Read ${post.title}, tagged ${post.tag}`}
        >
          <img src={post.image} alt="" loading="lazy" />
          <span className="post-tag">{post.tag}</span>
          <div className="post-card-copy">
            <h3>{post.title}</h3>
          </div>
        </button>
      ))}
    </div>
  );
}

function BattleDetails({ name, profile }) {
  if (!profile) {
    return (
      <SelectionPanel
        selected={name}
        empty=""
        description="No verified details are available for this event."
      />
    );
  }
  return (
    <section className="panel detail-panel">
      <h2>{name}</h2>
      <dl className="detail-list">
        <DetailRow label="Year" value={profile.year} />
        <DetailRow label="Against" value={profile.against} />
        <DetailRow label="Leaders" value={profile.leaders} />
        <DetailRow label="Outcome" value={profile.winner} />
        <DetailRow label="Location" value={profile.location} />
      </dl>
      <p>{profile.summary}</p>
      <p className="detail-reference">Sources: {profile.reference}</p>
    </section>
  );
}

function ProphetDetails({ name, profile }) {
  if (!profile) {
    return (
      <SelectionPanel
        selected={name}
        empty=""
        description="No sourced profile is available."
      />
    );
  }
  return (
    <section className="panel detail-panel">
      <h2>
        <span className="prophet-icon" aria-hidden="true">
          {prophetIcons[name] || "🌙"}
        </span>
        Hazrat {name} عليه السلام
      </h2>
      <dl className="detail-list">
        <DetailRow label="Birth" value={profile.birth} />
        <DetailRow label="Death" value={profile.death} />
      </dl>
      <p>{profile.summary}</p>
      <h3>Quran-based notes ({profile.points.length})</h3>
      <ul className="profile-points">
        {profile.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <p className="detail-reference">
        Quran references: {profile.references}. The Quran gives limited
        biographical details for some prophets, so available note counts vary.
        Dates and details not established by reliable sources are not guessed.
      </p>
    </section>
  );
}

function CompanionDetails({ name, profile }) {
  if (!profile) {
    return (
      <SelectionPanel
        selected={name}
        empty=""
        description="No sourced profile is available."
      />
    );
  }
  return (
    <section className="panel detail-panel">
      <h2>{name}</h2>
      <dl className="detail-list">
        <DetailRow label="Father" value={profile.father} />
        <DetailRow label="Birth" value={profile.birth} />
        <DetailRow label="Death" value={profile.death} />
        <DetailRow label="Total age" value={profile.age} />
        <DetailRow label="Nicknames" value={profile.nicknames} />
      </dl>
      <h3>Important notes</h3>
      <ul className="profile-points">
        {profile.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <p className="detail-reference">
        Early historical sources sometimes differ; dates and ages are
        approximate where appropriate.
      </p>
    </section>
  );
}

function NameList({ title, names }) {
  return (
    <section className="list-section">
      <h2>{title}</h2>
      <div className="names-grid">
        {names.map(([name, meaning], index) => (
          <article className="name-card" key={name}>
            <span className="name-index">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3>{name}</h3>
            <p>{meaning}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function SelectionPanel({ selected, empty, description }) {
  return (
    <section className="panel selection-panel">
      <h2>{selected || empty}</h2>
      <p>{description}</p>
    </section>
  );
}

function DetailRow({ label, value }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{value || "Not reliably recorded"}</dd>
    </div>
  );
}

export default App;
