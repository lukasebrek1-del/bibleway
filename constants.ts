
import { Language, BibleTranslation, Verse, CrossReference, PrayerRequest, Testimony, Quiz, Church } from './types';

export const APP_NAME = "BIBLEWAY";

export const SUPPORTED_LANGUAGES: Language[] = [
  { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', dir: 'ltr' },
  { code: 'fr', name: 'French', nativeName: 'Français', dir: 'ltr' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', dir: 'ltr' },
  { code: 'zh-CN', name: 'Chinese (Simplified)', nativeName: '简体中文', dir: 'ltr' },
  { code: 'zh-TW', name: 'Chinese (Traditional)', nativeName: '繁體中文', dir: 'ltr' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', dir: 'ltr' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', dir: 'rtl' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', dir: 'ltr' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', dir: 'ltr' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', dir: 'ltr' },
  { code: 'ko', name: 'Korean', nativeName: '한국어', dir: 'ltr' },
  { code: 'it', name: 'Italian', nativeName: 'Italiano', dir: 'ltr' },
  { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', dir: 'ltr' },
  { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt', dir: 'ltr' },
  { code: 'ur', name: 'Urdu', nativeName: 'اردو', dir: 'rtl' },
  { code: 'fa', name: 'Persian', nativeName: 'فارسی', dir: 'rtl' },
  { code: 'th', name: 'Thai', nativeName: 'ไทย', dir: 'ltr' },
  { code: 'pl', name: 'Polish', nativeName: 'Polski', dir: 'ltr' },
  { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', dir: 'ltr' },
  { code: 'el', name: 'Greek', nativeName: 'Ελληνικά', dir: 'ltr' },
  { code: 'sv', name: 'Swedish', nativeName: 'Svenska', dir: 'ltr' },
  { code: 'da', name: 'Danish', nativeName: 'Dansk', dir: 'ltr' },
  { code: 'no', name: 'Norwegian', nativeName: 'Norsk', dir: 'ltr' },
  { code: 'fi', name: 'Finnish', nativeName: 'Suomi', dir: 'ltr' },
  { code: 'cs', name: 'Czech', nativeName: 'Čеština', dir: 'ltr' },
  { code: 'sk', name: 'Slovak', nativeName: 'Slovenčina', dir: 'ltr' },
  { code: 'hu', name: 'Hungarian', nativeName: 'Magyar', dir: 'ltr' },
  { code: 'ro', name: 'Romanian', nativeName: 'Română', dir: 'ltr' },
  { code: 'bg', name: 'Bulgarian', nativeName: 'Български', dir: 'ltr' },
  { code: 'sr', name: 'Serbian', nativeName: 'Српски', dir: 'ltr' },
  { code: 'hr', name: 'Croatian', nativeName: 'Hrvatski', dir: 'ltr' },
  { code: 'bs', name: 'Bosnian', nativeName: 'Bosanski', dir: 'ltr' },
  { code: 'sl', name: 'Slovenian', nativeName: 'Slovenščina', dir: 'ltr' },
  { code: 'lt', name: 'Lithuanian', nativeName: 'Lietuvių', dir: 'ltr' },
  { code: 'lv', name: 'Latvian', nativeName: 'Latviešu', dir: 'ltr' },
  { code: 'et', name: 'Estonian', nativeName: 'Eesti', dir: 'ltr' },
  { code: 'is', name: 'Icelandic', nativeName: 'Íslenska', dir: 'ltr' },
  { code: 'mt', name: 'Maltese', nativeName: 'Malti', dir: 'ltr' },
  { code: 'he', name: 'Hebrew', nativeName: 'עברית', dir: 'rtl' },
  { code: 'ku', name: 'Kurdish', nativeName: 'Kurdî', dir: 'ltr' },
  { code: 'ps', name: 'Pashto', nativeName: 'پښتو', dir: 'rtl' },
  { code: 'hy', name: 'Armenian', nativeName: 'Հայերեն', dir: 'ltr' },
  { code: 'ka', name: 'Georgian', nativeName: 'ქართული', dir: 'ltr' },
  { code: 'az', name: 'Azerbaijani', nativeName: 'Azərbaycanca', dir: 'ltr' },
  { code: 'uz', name: 'Uzbek', nativeName: 'Oʻzbekcha', dir: 'ltr' },
  { code: 'tk', name: 'Turkmen', nativeName: 'Türkmençe', dir: 'ltr' },
  { code: 'tg', name: 'Tajik', nativeName: 'Тоҷикӣ', dir: 'ltr' },
  { code: 'ky', name: 'Kyrgyz', nativeName: 'Кыргызча', dir: 'ltr' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', dir: 'ltr' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', dir: 'ltr' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', dir: 'ltr' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', dir: 'ltr' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', dir: 'ltr' },
  { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', dir: 'ltr' },
  { code: 'si', name: 'Sinhala', nativeName: 'සිංහල', dir: 'ltr' },
  { code: 'ne', name: 'Nepali', nativeName: 'नेपाली', dir: 'ltr' },
  { code: 'km', name: 'Khmer', nativeName: 'ខ្መែរ', dir: 'ltr' },
  { code: 'lo', name: 'Lao', nativeName: 'ລາວ', dir: 'ltr' },
  { code: 'my', name: 'Burmese', nativeName: 'မြန်မာစာ', dir: 'ltr' },
  { code: 'ms', name: 'Malay', nativeName: 'Bahasa Melayu', dir: 'ltr' },
  { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia', dir: 'ltr' },
  { code: 'tl', name: 'Tagalog', nativeName: 'Tagalog', dir: 'ltr' },
  { code: 'mn', name: 'Mongolian', nativeName: 'Монгол', dir: 'ltr' },
  { code: 'sw', name: 'Swahili', nativeName: 'Kiswahili', dir: 'ltr' },
  { code: 'ha', name: 'Hausa', nativeName: 'Hausa', dir: 'ltr' },
  { code: 'yo', name: 'Yoruba', nativeName: 'Yorùbá', dir: 'ltr' },
  { code: 'ig', name: 'Igbo', nativeName: 'Igbo', dir: 'ltr' },
  { code: 'zu', name: 'Zulu', nativeName: 'isiZulu', dir: 'ltr' },
  { code: 'xh', name: 'Xhosa', nativeName: 'isiXhosa', dir: 'ltr' },
  { code: 'am', name: 'Amharic', nativeName: 'አማርኛ', dir: 'ltr' },
  { code: 'so', name: 'Somali', nativeName: 'Soomaali', dir: 'ltr' },
  { code: 'om', name: 'Oromo', nativeName: 'Oromoo', dir: 'ltr' },
  { code: 'sn', name: 'Shona', nativeName: 'chiShona', dir: 'ltr' },
  { code: 'mg', name: 'Malagasy', nativeName: 'Malagasy', dir: 'ltr' },
  { code: 'wo', name: 'Wolof', nativeName: 'Wolof', dir: 'ltr' },
  { code: 'ti', name: 'Tigrinya', nativeName: 'ትግርኛ', dir: 'ltr' },
  { code: 'mi', name: 'Maori', nativeName: 'Te Reo Māori', dir: 'ltr' },
  { code: 'haw', name: 'Hawaiian', nativeName: 'ʻŌlelo Hawaiʻi', dir: 'ltr' },
  { code: 'nv', name: 'Navajo', nativeName: 'Diné bizaad', dir: 'ltr' },
  { code: 'qu', name: 'Quechua', nativeName: 'Runa Simi', dir: 'ltr' },
  { code: 'gn', name: 'Guarani', nativeName: 'Avañe\'ẽ', dir: 'ltr' },
  { code: 'ay', name: 'Aymara', nativeName: 'Aymar aru', dir: 'ltr' },
  { code: 'iu', name: 'Inuktitut', nativeName: 'ᐃᓄᒃᑎᑐᑦ', dir: 'ltr' },
  { code: 'cr', name: 'Cree', nativeName: 'Nēhiyawēwin', dir: 'ltr' },
  { code: 'nah', name: 'Nahuatl', nativeName: 'Nāhuatl', dir: 'ltr' },
  { code: 'arn', name: 'Mapudungun', nativeName: 'Mapudungun', dir: 'ltr' },
  { code: 'fj', name: 'Fijian', nativeName: 'Na Vosa Vakaviti', dir: 'ltr' },
  { code: 'sm', name: 'Samoan', nativeName: 'Gagana Sāmoa', dir: 'ltr' },
  { code: 'to', name: 'Tongan', nativeName: 'Lea Faka-Tonga', dir: 'ltr' },
  { code: 'ty', name: 'Tahitian', nativeName: 'Reo Tahiti', dir: 'ltr' },
  { code: 'hmn', name: 'Hmong', nativeName: 'Hmoob', dir: 'ltr' },
  { code: 'ceb', name: 'Cebuano', nativeName: 'Sinugboanon', dir: 'ltr' },
  { code: 'ht', name: 'Haitian Creole', nativeName: 'Kreyòl Ayisyen', dir: 'ltr' },
  { code: 'lb', name: 'Luxembourgish', nativeName: 'Lëtzebuergesch', dir: 'ltr' },
  { code: 'eo', name: 'Esperanto', nativeName: 'Esperanto', dir: 'ltr' }
];

export const BIBLE_TRANSLATIONS: BibleTranslation[] = [
  { code: 'NIV', name: 'New International Version', lang: 'en' },
  { code: 'KJV', name: 'King James Version', lang: 'en' },
  { code: 'ESV', name: 'English Standard Version', lang: 'en' },
  { code: 'NKJV', name: 'New King James Version', lang: 'en' },
  { code: 'RVR60', name: 'Reina-Valera 1960', lang: 'es' },
  { code: 'LSG', name: 'Louis Segond', lang: 'fr' },
  { code: 'AA', name: 'Almeida Atualizada', lang: 'pt' },
  { code: 'CUV', name: 'Chinese Union Version', lang: 'zh-CN' },
];

export const UI_STRINGS: Record<string, any> = {
  en: {
    home: 'Home',
    bible: 'Bible',
    community: 'Community',
    theWay: 'The Way',
    map: 'Map',
    profile: 'Profile',
    settings: 'Settings',
    login: 'Login',
    signup: 'Sign Up',
    logout: 'Sign Out',
    darkMode: 'Dark Mode',
    language: 'Language',
    selectLanguage: 'Select Language',
    findChurch: 'Find a Church',
    salvationSteps: 'Steps to Peace',
    shareTheGospel: 'Share the Gospel',
    email: 'Email',
    password: 'Password',
    fullName: 'Full Name',
    streak: 'Daily Streak',
    journey: 'My Journey',
    verseOfTheDay: 'Verse of the Day',
    nearby: 'Nearby',
    foundNearby: '3 Real Churches Near You',
    noChurchesFound: 'No churches found nearby.',
    updateLocation: 'Update Location',
    locatingYou: 'Locating you...',
    dailyPrayer: 'Daily Prayer',
    listenToPrayer: 'Listen to Prayer',
    translation: 'Translation',
    close: 'Close',
    welcome: 'Welcome back',
    createAccount: 'Create your account',
    alreadyHaveAccount: 'Already have an account?',
    dontHaveAccount: "Don't have an account?",
    sharingTitle: "Discover the Way to Peace",
    sharingBody: "I found this on BIBLEWAY and wanted to share it with you.",
    godsLove: "God's Love",
    mansProblem: "Man's Problem",
    godsSolution: "God's Solution",
    mansResponse: "Man's Response",
    searchChurches: "Search for churches...",
    locationFound: "Location Found",
    waitingForLocation: "Waiting for location...",
    locationAccessDenied: "Location access denied.",
    findingChurches: "Finding real churches nearby...",
    readChapter: "Read Chapter",
    prayerWall: "Prayer Wall",
    days: "Days",
    sharePrayer: "Share Prayer",
    shareVerse: "Share Verse",
    badges: "My Badges",
    shareViaWhatsApp: "WhatsApp",
    shareViaEmail: "Email",
    shareViaSMS: "SMS",
    shareViaViber: "Viber",
    copyLink: "Copy Link",
    bookmarkVerse: "Bookmark",
    bookmarkAdded: "Added to Bookmarks",
    playbackSpeed: "Speed"
  }
};

export const MOCK_VERSES: Verse[] = [
  { 
    id: 'jhn-3-16', 
    book: 'John', 
    chapter: 3, 
    verse: 16, 
    text: 'For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.', 
    translation: 'NIV',
    textByLang: {
      en: 'For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.'
    }
  }
];

export const MOCK_PRAYERS_TEXT: Record<string, string> = {
  en: "Heavenly Father, we thank You for this day. Guide our steps, fill our hearts with Your peace, and let Your light shine through us to others. Amen."
};

export const BADGE_DEFINITIONS = [
  { id: 'first-step', title: 'First Step', iconName: 'footprints', color: 'bg-indigo-100 text-indigo-600', category: 'HABIT' },
  { id: 'week-word', title: 'Week of Word', iconName: 'scroll', color: 'bg-emerald-100 text-emerald-600', category: 'HABIT' },
  { id: 'heart-gold', title: 'Heart of Gold', iconName: 'heart', color: 'bg-pink-100 text-pink-600', category: 'COMMUNITY' }
];

export const DAILY_READING_PLAN = [
  { day: 1, reference: 'John 1', title: 'The Word Became Flesh' },
  { day: 2, reference: 'John 2', title: 'Jesus Changes Water to Wine' },
  { day: 3, reference: 'John 3', title: 'Jesus Teaches Nicodemus' },
];

export const MOCK_CROSS_REFERENCES: Record<string, CrossReference[]> = {
  'John-3-16': [
    { verse: 'Romans 5:8', text: 'But God demonstrates his own love for us...' },
    { verse: '1 John 4:9', text: 'This is how God showed his love among us...' }
  ]
};

export const GENERIC_CROSS_REFERENCES: CrossReference[] = [
  { verse: 'Psalm 119:105', text: 'Your word is a lamp for my feet...' }
];

export const MOCK_PRAYERS: PrayerRequest[] = [
  { id: 'p1', authorName: 'Sarah', text: 'Praying for my family\'s health.', category: 'Health', prayerCount: 5, createdAt: '2h ago', isAnonymous: false, type: 'Request' }
];

export const MOCK_TESTIMONIES: Testimony[] = [
  { id: 't1', authorName: 'Mark', title: 'Healed!', body: 'I was sick but God healed me.', likes: 12, createdAt: '1d ago' }
];

export const MOCK_QUIZZES: Quiz[] = [
  {
    id: 'q1',
    title: 'Gospels Basics',
    difficulty: 'Easy',
    questions: [
      {
        question: 'Who is the author of the 4th Gospel?',
        options: ['Matthew', 'Mark', 'Luke', 'John'],
        correctIndex: 3,
        explanation: 'John is the author of the fourth Gospel.',
        verseReference: 'John 21:24'
      }
    ]
  }
];

export const MOCK_CHURCHES: Church[] = [
  { id: 'c1', name: 'Grace Community', denomination: 'Non-Denominational', address: '123 Grace Ln', distance: '1.2 miles' }
];
