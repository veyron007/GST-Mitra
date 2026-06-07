import { createI18n } from 'vue-i18n';

export const supportedLanguages = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'gar', label: 'गढ़वाली' },
  { code: 'kum', label: 'कुमाऊँनी' }
];

const messages = {
  en: {
    app: {
      name: 'GST Mitra',
      portal: 'Learning Portal',
      skip: 'Skip to content',
      language: 'Language',
      menu: 'Menu',
      offline: 'Offline mode',
      online: 'Back online'
    },
    nav: {
      home: 'Home',
      profile: 'Profile',
      login: 'Login',
      register: 'Register'
    },
    auth: {
      loginTitle: 'Sign in',
      registerTitle: 'Create account',
      name: 'Full name',
      email: 'Email',
      password: 'Password',
      phone: 'Phone',
      submitLogin: 'Sign in',
      submitRegister: 'Create account',
      logout: 'Sign out',
      welcome: 'Welcome back'
    },
    home: {
      heading: 'Learning dashboard',
      subheading: 'Track GST skills, open modules, and get support in your language.',
      modules: 'Available modules',
      search: 'Search modules',
      level: 'Level',
      minutes: '{count} min',
      progress: 'Progress',
      faq: 'Support FAQ',
      all: 'All'
    },
    module: {
      start: 'Open module',
      lessons: 'Lessons',
      quiz: 'Quiz',
      markComplete: 'Mark lesson complete',
      complete: 'Complete course',
      score: 'Score',
      passed: 'Passed',
      retry: 'Try again',
      next: 'Next',
      previous: 'Previous',
      feedback: 'Feedback',
      references: 'Official references'
    },
    video: {
      play: 'Play',
      pause: 'Pause',
      mute: 'Mute',
      unmute: 'Unmute',
      speed: 'Speed',
      captions: 'Captions'
    },
    chat: {
      title: 'GST support',
      placeholder: 'Ask about GST registration, invoices, returns...',
      send: 'Send',
      open: 'Open chat',
      close: 'Close chat'
    },
    profile: {
      title: 'Learner profile',
      learning: 'Learning progress',
      saved: 'Saved locally for offline continuity'
    },
    notifications: {
      login: 'Signed in successfully',
      register: 'Account created',
      progress: 'Progress saved',
      complete: 'Course completion recorded'
    }
  },
  hi: {
    app: {
      name: 'जीएसटी मित्र',
      portal: 'लर्निंग पोर्टल',
      skip: 'मुख्य सामग्री पर जाएँ',
      language: 'भाषा',
      menu: 'मेन्यू',
      offline: 'ऑफलाइन मोड',
      online: 'फिर ऑनलाइन'
    },
    nav: {
      home: 'होम',
      profile: 'प्रोफाइल',
      login: 'लॉगिन',
      register: 'रजिस्टर'
    },
    auth: {
      loginTitle: 'साइन इन',
      registerTitle: 'खाता बनाएँ',
      name: 'पूरा नाम',
      email: 'ईमेल',
      password: 'पासवर्ड',
      phone: 'फोन',
      submitLogin: 'साइन इन',
      submitRegister: 'खाता बनाएँ',
      logout: 'साइन आउट',
      welcome: 'वापसी पर स्वागत है'
    },
    home: {
      heading: 'लर्निंग डैशबोर्ड',
      subheading: 'GST कौशल ट्रैक करें, मॉड्यूल खोलें और अपनी भाषा में सहायता लें।',
      modules: 'उपलब्ध मॉड्यूल',
      search: 'मॉड्यूल खोजें',
      level: 'स्तर',
      minutes: '{count} मिनट',
      progress: 'प्रगति',
      faq: 'सहायता FAQ',
      all: 'सभी'
    },
    module: {
      start: 'मॉड्यूल खोलें',
      lessons: 'पाठ',
      quiz: 'क्विज',
      markComplete: 'पाठ पूरा करें',
      complete: 'कोर्स पूरा करें',
      score: 'स्कोर',
      passed: 'पास',
      retry: 'फिर प्रयास करें',
      next: 'अगला',
      previous: 'पिछला',
      feedback: 'फीडबैक',
      references: 'आधिकारिक संदर्भ'
    },
    video: {
      play: 'चलाएँ',
      pause: 'रोकें',
      mute: 'म्यूट',
      unmute: 'अनम्यूट',
      speed: 'गति',
      captions: 'कैप्शन'
    },
    chat: {
      title: 'GST सहायता',
      placeholder: 'GST पंजीकरण, इनवॉइस, रिटर्न के बारे में पूछें...',
      send: 'भेजें',
      open: 'चैट खोलें',
      close: 'चैट बंद करें'
    },
    profile: {
      title: 'लर्नर प्रोफाइल',
      learning: 'लर्निंग प्रगति',
      saved: 'ऑफलाइन निरंतरता के लिए स्थानीय रूप से सहेजा गया'
    },
    notifications: {
      login: 'साइन इन सफल',
      register: 'खाता बन गया',
      progress: 'प्रगति सहेजी गई',
      complete: 'कोर्स पूरा दर्ज हुआ'
    }
  },
  gar: {
    app: {
      name: 'जीएसटी मित्र',
      portal: 'सीखण पोर्टल',
      skip: 'मुख्य भाग पर जां',
      language: 'भाषा',
      menu: 'मेन्यू',
      offline: 'ऑफलाइन मोड',
      online: 'फेर ऑनलाइन'
    },
    nav: {
      home: 'घर',
      profile: 'प्रोफाइल',
      login: 'लॉगिन',
      register: 'रजिस्टर'
    },
    auth: {
      loginTitle: 'साइन इन',
      registerTitle: 'खाता बनावा',
      name: 'पूरा नाव',
      email: 'ईमेल',
      password: 'पासवर्ड',
      phone: 'फोन',
      submitLogin: 'साइन इन',
      submitRegister: 'खाता बनावा',
      logout: 'साइन आउट',
      welcome: 'फेर स्वागत छ'
    },
    home: {
      heading: 'सीखण डैशबोर्ड',
      subheading: 'GST कौशल देखौ, मॉड्यूल खोलौ अर आपणी भाषा मा मदद ल्यो।',
      modules: 'उपलब्ध मॉड्यूल',
      search: 'मॉड्यूल खोजौ',
      level: 'स्तर',
      minutes: '{count} मिनट',
      progress: 'प्रगति',
      faq: 'मदद FAQ',
      all: 'सब'
    },
    module: {
      start: 'मॉड्यूल खोलौ',
      lessons: 'पाठ',
      quiz: 'क्विज',
      markComplete: 'पाठ पूरा करौ',
      complete: 'कोर्स पूरा करौ',
      score: 'स्कोर',
      passed: 'पास',
      retry: 'फेर कोशिश',
      next: 'अगला',
      previous: 'पिछला',
      feedback: 'फीडबैक',
      references: 'आधिकारिक संदर्भ'
    },
    video: {
      play: 'चलावा',
      pause: 'रोकौ',
      mute: 'म्यूट',
      unmute: 'अनम्यूट',
      speed: 'गति',
      captions: 'कैप्शन'
    },
    chat: {
      title: 'GST मदद',
      placeholder: 'GST पंजीकरण, इनवॉइस, रिटर्न पूछौ...',
      send: 'भेजौ',
      open: 'चैट खोलौ',
      close: 'चैट बंद करौ'
    },
    profile: {
      title: 'लर्नर प्रोफाइल',
      learning: 'सीखण प्रगति',
      saved: 'ऑफलाइन खातिर स्थानीय रूप मा सहेज्या'
    },
    notifications: {
      login: 'साइन इन सफल',
      register: 'खाता बनी ग्या',
      progress: 'प्रगति सहेज दी',
      complete: 'कोर्स पूरा दर्ज'
    }
  },
  kum: {
    app: {
      name: 'जीएसटी मित्र',
      portal: 'सीखण पोर्टल',
      skip: 'मुख्य सामग्री में जाओ',
      language: 'भाषा',
      menu: 'मेन्यू',
      offline: 'ऑफलाइन मोड',
      online: 'फेर ऑनलाइन'
    },
    nav: {
      home: 'घर',
      profile: 'प्रोफाइल',
      login: 'लॉगिन',
      register: 'रजिस्टर'
    },
    auth: {
      loginTitle: 'साइन इन',
      registerTitle: 'खाता बनाओ',
      name: 'पूर नाम',
      email: 'ईमेल',
      password: 'पासवर्ड',
      phone: 'फोन',
      submitLogin: 'साइन इन',
      submitRegister: 'खाता बनाओ',
      logout: 'साइन आउट',
      welcome: 'वापसी पर स्वागत'
    },
    home: {
      heading: 'सीखण डैशबोर्ड',
      subheading: 'GST कौशल ट्रैक करो, मॉड्यूल खोलो और आपणी भाषा में मदद लो।',
      modules: 'उपलब्ध मॉड्यूल',
      search: 'मॉड्यूल खोजो',
      level: 'स्तर',
      minutes: '{count} मिनट',
      progress: 'प्रगति',
      faq: 'मदद FAQ',
      all: 'सब'
    },
    module: {
      start: 'मॉड्यूल खोलो',
      lessons: 'पाठ',
      quiz: 'क्विज',
      markComplete: 'पाठ पूरा करो',
      complete: 'कोर्स पूरा करो',
      score: 'स्कोर',
      passed: 'पास',
      retry: 'फेर प्रयास',
      next: 'अगला',
      previous: 'पिछला',
      feedback: 'फीडबैक',
      references: 'आधिकारिक संदर्भ'
    },
    video: {
      play: 'चलाओ',
      pause: 'रोकौ',
      mute: 'म्यूट',
      unmute: 'अनम्यूट',
      speed: 'गति',
      captions: 'कैप्शन'
    },
    chat: {
      title: 'GST मदद',
      placeholder: 'GST पंजीकरण, इनवॉइस, रिटर्न पूछो...',
      send: 'भेजो',
      open: 'चैट खोलो',
      close: 'चैट बंद करो'
    },
    profile: {
      title: 'लर्नर प्रोफाइल',
      learning: 'सीखण प्रगति',
      saved: 'ऑफलाइन खातिर स्थानीय रूप से सहेजा'
    },
    notifications: {
      login: 'साइन इन सफल',
      register: 'खाता बनी गय',
      progress: 'प्रगति सहेजि गय',
      complete: 'कोर्स पूरा दर्ज'
    }
  }
};

const savedLanguage = localStorage.getItem('gst-mitra-language') || 'en';

export default createI18n({
  legacy: false,
  locale: savedLanguage,
  fallbackLocale: 'en',
  messages
});
