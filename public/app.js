/* =========================================================================
   1. LOCALIZATION & WELLNESS PILLAR DEFINITIONS
   ========================================================================= */
const I18N = {
  en: {
    appName: 'Sahwell',
    home: 'Home',
    feed: 'Nearby Feed',
    mapSuffix: 'km Map',
    community: 'Community',
    levels: 'Levels',
    helpNow: 'Help Now',
    sendHelp: 'Send Help',
    newPost: 'NEW POST',
    sharePost: 'Share',
    healthLevels: 'HEALTH LEVELS',
    menu: 'MENU',
    shareTipHeading: 'Share Knowledge or Plant Tip',
    shareTipTitlePh: 'Title (e.g., Balcony composting in a clay pot)',
    shareTipTextPh: 'Share your practical experience...',
    allTopics: 'All Topics',
    allNearby: 'All Nearby',
    darkMode: 'Dark Mode',
    language: 'Language',
    discoveryRadius: 'Discovery Radius',
    profileData: 'Profile Data',
    activityLog: 'Activity Log',
    reportBlock: 'Report / Block',
    logOut: 'Log Out',
    saveProfile: 'Save Profile',
    logOutProfile: 'Log Out of Profile',
    km: 'km',
    all: 'All',
    valid24h: '24h Valid',
    expired: 'Expired',
    dataMetrics: 'DATA METRICS',
    scoreLevelTrends: 'Score Level Trends',
    periodWeekly: 'Weekly',
    periodMonthly: 'Monthly',
    periodYearly: 'Yearly',
    downloadHealthReport: 'DOWNLOAD HEALTH REPORT',
    dailyCheckIn: 'Daily Check-in',
    catFood: 'Food',
    catWater: 'Water',
    catHealth: 'Health',
    catTools: 'Tools',
    catRide: 'Ride',
    catEducation: 'Education',
    catLift: 'Lift',
    catOthers: 'Others',
    googleSignIn: 'GOOGLE SIGN-IN',
    loginWelcome: 'Welcome to your 10 km circle',
    loginDesc: 'Sign in securely with your Google account to connect with nearby neighbors and persist your daily wellness levels on the server.',
    googleNotConfiguredTitle: 'Google Sign-In Not Configured',
    googleNotConfiguredHint: 'Set GOOGLE_CLIENT_ID on the server to enable Google OAuth sign-in.',
    authServerUnavailableTitle: 'Server Temporarily Unavailable',
    authServerUnavailableHint: 'Could not reach the Sahwell server to load sign-in settings. Please try again.',
    retryConnection: 'Retry Connection',
    micUnavailable: 'Microphone unavailable or permission denied.',
    micUploadFailed: 'Could not upload voice note. Please try again.',
    kmAway: 'km away',
    locationNotShared: 'Location not shared',
    activePins: 'Active Pins',
    ghostMode: 'Ghost Mode',
    replySingular: 'reply',
    replyPlural: 'replies',
    emptyFeedTitle: 'Your neighborhood circle is quiet right now',
    emptyFeedHint: 'Tap + below to post a Need or Give Help within {radius} km, or adjust your radius in the menu.',
    emptyMapTitle: 'No location-tagged posts nearby yet',
    emptyMapHint: 'Posts with shared GPS coordinates within your radius will appear gently on this radar.',
    emptyCommunityTitle: 'No community tips shared yet',
    emptyCommunityHint: 'Be the first neighbor to share a practical plant tip, eco habit, or local experience above.',
    overallBalance: 'Overall Balance',
    checkInToBegin: 'Complete your first daily check-in to begin',
    noCheckinsYet: 'No check-ins recorded yet',
    noCheckinsHint: 'Tap Daily Check-in above to log your 6 wellness pillars and track your trends.',
    emptyReplies: 'No replies yet. Take a calm moment to offer help if you can.',
    emptyComments: 'No comments yet. Start a kind conversation below.',
    emptyActivity: 'No activity recorded yet. Your posts, replies, and check-ins will appear here.',
    emptyBlocked: 'No blocked users. Your community circle is clear.',
    recentActivity: 'Recent Activity',
    blockedUsers: 'Blocked Users',
    commentsTitle: 'Comments',
    splashTagline: 'Help Nearby • Grow Together • Live Well',
    splashConnecting: 'Connecting to Sahwell Server...',
    splashTapContinue: 'Tap anywhere to continue',
    languageUpdated: 'Language updated',
    themeLight: 'Light',
    themeDark: 'Dark',
    onboardingSkip: 'Skip',
    onboardingBack: 'Back',
    onboardingNext: 'Next →',
    onboardingDone: "Got it! Let's Start",
    onb1Badge: '1 / 3 • HYPER-LOCAL HELP',
    onb1Title: 'Help Nearby — Food, Water & Essentials',
    onb1Desc: 'Connect with neighbors within a 10 km radius. Posts auto-expire after 24 hours so urgent needs get fast support.',
    onb2Badge: '2 / 3 • COMMUNITY WISDOM',
    onb2Title: 'Share Tips, Photos & Experience',
    onb2Desc: 'Exchange practical gardening ideas, eco habits, and helpful skills with people around your neighborhood.',
    onb3Badge: '3 / 3 • INNER BALANCE',
    onb3Title: 'Track Your 6 Wellness Levels',
    onb3Desc: 'Reflect daily on Nothingness, Pureness, Gratitude, Balance Energy, Kindness, and Physical Activity.',
    loginBrandTagline: 'Hyper-local community help & holistic wellness',
    chipLocalHelp: '10 km Local Help',
    chipCommunityTips: 'Community Tips',
    chipWellnessLevels: '6 Wellness Levels',
    signingInTitle: 'Signing you in securely...',
    signingInHint: 'Verifying your Google account and loading your neighborhood circle.',
    signInFailedTitle: 'Sign-in did not complete',
    signInRetryHint: 'Please try signing in with Google again.',
    gsiLoadError: 'Unable to load Google Sign-In. Check network or Authorized JavaScript Origins.',
    gsiRetryBtn: 'Retry Google Sign-In',
    quickTour: 'Quick Tour',
    loginPrivacyFooter: 'Private sessions • Approximate 10 km location privacy',
    welcomeToast: 'Welcome to Sahwell! 🌱',
    loggedOutToast: 'Logged out successfully',
    syncTooltip: 'Refresh nearby updates',
    syncedToast: 'Feed & community up to date'
  },
  hi: {
    appName: 'सहवेल (Sahwell)',
    home: 'होम',
    feed: 'पास की मदद',
    mapSuffix: 'किमी मैप',
    community: 'समुदाय',
    levels: 'स्वास्थ्य स्तर',
    helpNow: 'अभी मदद करें',
    sendHelp: 'मदद भेजें',
    newPost: 'नई पोस्ट',
    sharePost: 'साझा करें',
    healthLevels: 'स्वास्थ्य स्तर',
    menu: 'मेनू',
    shareTipHeading: 'ज्ञान या पौधों की टिप साझा करें',
    shareTipTitlePh: 'शीर्षक (जैसे, बालकनी में कम्पोस्टिंग)',
    shareTipTextPh: 'अपना व्यावहारिक अनुभव लिखें...',
    allTopics: 'सभी विषय',
    allNearby: 'पास की सभी',
    darkMode: 'डार्क मोड',
    language: 'भाषा',
    discoveryRadius: 'खोज दायरा',
    profileData: 'प्रोफ़ाइल डेटा',
    activityLog: 'गतिविधि लॉग',
    reportBlock: 'रिपोर्ट / ब्लॉक',
    logOut: 'लॉग आउट',
    saveProfile: 'प्रोफ़ाइल सहेजें',
    logOutProfile: 'प्रोफ़ाइल से लॉग आउट करें',
    km: 'किमी',
    all: 'सभी',
    valid24h: '24 घंटे मान्य',
    expired: 'समाप्त',
    dataMetrics: 'डेटा मेट्रिक्स',
    scoreLevelTrends: 'स्कोर स्तर रुझान',
    periodWeekly: 'साप्ताहिक',
    periodMonthly: 'मासिक',
    periodYearly: 'वार्षिक',
    downloadHealthReport: 'स्वास्थ्य रिपोर्ट डाउनलोड करें',
    dailyCheckIn: 'दैनिक चेक-इन',
    catFood: 'भोजन',
    catWater: 'पानी',
    catHealth: 'स्वास्थ्य',
    catTools: 'औज़ार',
    catRide: 'सवारी',
    catEducation: 'शिक्षा',
    catLift: 'लिफ्ट',
    catOthers: 'अन्य',
    googleSignIn: 'गूगल साइन-इन',
    loginWelcome: 'अपने 10 किमी दायरे में आपका स्वागत है',
    loginDesc: 'पास के पड़ोसियों से जुड़ने और अपने दैनिक स्वास्थ्य स्तर सहेजने के लिए अपने Google खाते से सुरक्षित रूप से साइन इन करें।',
    googleNotConfiguredTitle: 'Google साइन-इन कॉन्फ़िगर नहीं है',
    googleNotConfiguredHint: 'Google OAuth साइन-इन चालू करने के लिए सर्वर पर GOOGLE_CLIENT_ID सेट करें।',
    authServerUnavailableTitle: 'सर्वर अस्थायी रूप से अनुपलब्ध है',
    authServerUnavailableHint: 'साइन-इन सेटिंग्स लोड करने के लिए सहवेल सर्वर से संपर्क नहीं हो सका। कृपया पुनः प्रयास करें।',
    retryConnection: 'पुनः प्रयास करें',
    micUnavailable: 'माइक्रोफ़ोन उपलब्ध नहीं है या अनुमति अस्वीकृत है।',
    micUploadFailed: 'वॉइस नोट अपलोड नहीं हो सका। कृपया पुनः प्रयास करें।',
    kmAway: 'किमी दूर',
    locationNotShared: 'स्थान साझा नहीं किया गया',
    activePins: 'सक्रिय पिन',
    ghostMode: 'घोस्ट मोड',
    replySingular: 'जवाब',
    replyPlural: 'जवाब',
    emptyFeedTitle: 'आपका पड़ोस दायरा अभी शांत है',
    emptyFeedHint: '{radius} किमी के भीतर मदद मांगने या देने के लिए नीचे + दबाएं, या मेनू में खोज दायरा बदलें।',
    emptyMapTitle: 'पास में अभी कोई स्थान-टैग पोस्ट नहीं है',
    emptyMapHint: 'आपके दायरे में साझा किए गए GPS स्थान वाली पोस्ट इस रडार पर दिखाई देंगी।',
    emptyCommunityTitle: 'अभी तक कोई सामुदायिक सुझाव साझा नहीं किया गया',
    emptyCommunityHint: 'ऊपर पौधों की टिप, पर्यावरण आदत या अनुभव साझा करने वाले पहले पड़ोसी बनें।',
    overallBalance: 'समग्र संतुलन',
    checkInToBegin: 'शुरू करने के लिए अपना पहला दैनिक चेक-इन पूरा करें',
    noCheckinsYet: 'अभी तक कोई चेक-इन दर्ज नहीं है',
    noCheckinsHint: 'अपने 6 स्वास्थ्य स्तंभ दर्ज करने और रुझान देखने के लिए ऊपर दैनिक चेक-इन दबाएं।',
    emptyReplies: 'अभी तक कोई जवाब नहीं है। यदि आप मदद कर सकते हैं तो पहला संदेश भेजें।',
    emptyComments: 'अभी तक कोई टिप्पणी नहीं है। नीचे संवाद शुरू करें।',
    emptyActivity: 'अभी तक कोई गतिविधि दर्ज नहीं है। आपकी पोस्ट, जवाब और चेक-इन यहां दिखेंगे।',
    emptyBlocked: 'कोई ब्लॉक किया गया उपयोगकर्ता नहीं है।',
    recentActivity: 'हाल की गतिविधि',
    blockedUsers: 'ब्लॉक किए गए उपयोगकर्ता',
    commentsTitle: 'टिप्पणियाँ',
    splashTagline: 'पास की मदद • साथ बढ़ें • स्वस्थ रहें',
    splashConnecting: 'सहवेल सर्वर से जुड़ रहा है...',
    splashTapContinue: 'आगे बढ़ने के लिए कहीं भी टैप करें',
    languageUpdated: 'भाषा अपडेट हो गई',
    themeLight: 'लाइट',
    themeDark: 'डार्क',
    onboardingSkip: 'छोड़ें',
    onboardingBack: 'पीछे',
    onboardingNext: 'आगे →',
    onboardingDone: 'समझ गया! शुरू करें',
    onb1Badge: '1 / 3 • पास की मदद',
    onb1Title: 'पास की मदद — भोजन, पानी और ज़रूरतें',
    onb1Desc: '10 किमी दायरे में पड़ोसियों से जुड़ें। ज़रूरी मदद जल्दी मिले इसलिए पोस्ट 24 घंटे बाद स्वतः समाप्त हो जाती हैं।',
    onb2Badge: '2 / 3 • सामुदायिक ज्ञान',
    onb2Title: 'सुझाव, फ़ोटो और अनुभव साझा करें',
    onb2Desc: 'अपने पड़ोस के लोगों के साथ बागवानी के व्यावहारिक विचार, पर्यावरण आदतें और उपयोगी कौशल बांटें।',
    onb3Badge: '3 / 3 • आंतरिक संतुलन',
    onb3Title: 'अपने 6 स्वास्थ्य स्तर ट्रैक करें',
    onb3Desc: 'शून्यता, शुद्धता, कृतज्ञता, संतुलित ऊर्जा, दयालुता और शारीरिक गतिविधि पर रोज़ चिंतन करें।',
    loginBrandTagline: 'पड़ोस की मदद और समग्र स्वास्थ्य',
    chipLocalHelp: '10 किमी स्थानीय मदद',
    chipCommunityTips: 'समुदाय सुझाव',
    chipWellnessLevels: '6 स्वास्थ्य स्तर',
    signingInTitle: 'सुरक्षित रूप से साइन इन हो रहा है...',
    signingInHint: 'आपके Google खाते की पुष्टि और पड़ोस दायरा लोड हो रहा है।',
    signInFailedTitle: 'साइन-इन पूरा नहीं हो सका',
    signInRetryHint: 'कृपया Google से फिर से साइन इन करने का प्रयास करें।',
    gsiLoadError: 'Google साइन-इन लोड नहीं हो सका। नेटवर्क या Authorized JavaScript Origins जांचें।',
    gsiRetryBtn: 'Google साइन-इन फिर से आज़माएं',
    quickTour: 'त्वरित परिचय',
    loginPrivacyFooter: 'निजी सत्र • लगभग 10 किमी स्थान गोपनीयता',
    welcomeToast: 'सहवेल में स्वागत है! 🌱',
    loggedOutToast: 'सफलतापूर्वक लॉग आउट हो गया',
    syncTooltip: 'ताज़ा अपडेट सिंक करें',
    syncedToast: 'फ़ीड और समुदाय अपडेट हो गए'
  },
  pa: {
    appName: 'ਸਹਵੈੱਲ (Sahwell)',
    home: 'ਹੋਮ',
    feed: 'ਨੇੜਲੀ ਮਦਦ',
    mapSuffix: 'ਕਿਮੀ ਨਕਸ਼ਾ',
    community: 'ਭਾਈਚਾਰਾ',
    levels: 'ਸਿਹਤ ਪੱਧਰ',
    helpNow: 'ਹੁਣੇ ਮਦਦ ਕਰੋ',
    sendHelp: 'ਮਦਦ ਭੇਜੋ',
    newPost: 'ਨਵੀਂ ਪੋਸਟ',
    sharePost: 'ਸਾਂਝਾ ਕਰੋ',
    healthLevels: 'ਸਿਹਤ ਪੱਧਰ',
    menu: 'ਮੇਨੂ',
    shareTipHeading: 'ਗਿਆਨ ਜਾਂ ਪੌਦਿਆਂ ਦੀ ਟਿਪ ਸਾਂਝੀ ਕਰੋ',
    shareTipTitlePh: 'ਸਿਰਲੇਖ (ਜਿਵੇਂ, ਬਾਲਕਨੀ ਵਿੱਚ ਖਾਦ)',
    shareTipTextPh: 'ਆਪਣਾ ਤਜਰਬਾ ਸਾਂਝਾ ਕਰੋ...',
    allTopics: 'ਸਾਰੇ ਵਿਸ਼ੇ',
    allNearby: 'ਨੇੜਲੀਆਂ ਸਾਰੀਆਂ',
    darkMode: 'ਡਾਰਕ ਮੋਡ',
    language: 'ਭਾਸ਼ਾ',
    discoveryRadius: 'ਖੋਜ ਘੇਰਾ',
    profileData: 'ਪ੍ਰੋਫਾਈਲ ਡਾਟਾ',
    activityLog: 'ਗਤੀਵਿਧੀ ਲੌਗ',
    reportBlock: 'ਰਿਪੋਰਟ / ਬਲੌਕ',
    logOut: 'ਲੌਗ ਆਊਟ',
    saveProfile: 'ਪ੍ਰੋਫਾਈਲ ਸੇਵ ਕਰੋ',
    logOutProfile: 'ਪ੍ਰੋਫਾਈਲ ਤੋਂ ਲੌਗ ਆਊਟ ਕਰੋ',
    km: 'ਕਿਮੀ',
    all: 'ਸਾਰੇ',
    valid24h: '24 ਘੰਟੇ ਵੈਧ',
    expired: 'ਮਿਆਦ ਪੁੱਗੀ',
    dataMetrics: 'ਡਾਟਾ ਮੈਟ੍ਰਿਕਸ',
    scoreLevelTrends: 'ਸਕੋਰ ਪੱਧਰ ਰੁਝਾਨ',
    periodWeekly: 'ਹਫ਼ਤਾਵਾਰੀ',
    periodMonthly: 'ਮਹੀਨਾਵਾਰ',
    periodYearly: 'ਸਾਲਾਨਾ',
    downloadHealthReport: 'ਸਿਹਤ ਰਿਪੋਰਟ ਡਾਊਨਲੋਡ ਕਰੋ',
    dailyCheckIn: 'ਰੋਜ਼ਾਨਾ ਚੈੱਕ-ਇਨ',
    catFood: 'ਭੋਜਨ',
    catWater: 'ਪਾਣੀ',
    catHealth: 'ਸਿਹਤ',
    catTools: 'ਔਜ਼ਾਰ',
    catRide: 'ਸਵਾਰੀ',
    catEducation: 'ਸਿੱਖਿਆ',
    catLift: 'ਲਿਫਟ',
    catOthers: 'ਹੋਰ',
    googleSignIn: 'ਗੂਗਲ ਸਾਈਨ-ਇਨ',
    loginWelcome: 'ਆਪਣੇ 10 ਕਿਮੀ ਘੇਰੇ ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ',
    loginDesc: 'ਨੇੜਲੇ ਗੁਆਂਢੀਆਂ ਨਾਲ ਜੁੜਨ ਅਤੇ ਆਪਣੇ ਰੋਜ਼ਾਨਾ ਸਿਹਤ ਪੱਧਰ ਸੁਰੱਖਿਅਤ ਕਰਨ ਲਈ ਆਪਣੇ Google ਖਾਤੇ ਨਾਲ ਸੁਰੱਖਿਅਤ ਸਾਈਨ ਇਨ ਕਰੋ।',
    googleNotConfiguredTitle: 'Google ਸਾਈਨ-ਇਨ ਸੈੱਟਅੱਪ ਨਹੀਂ ਹੈ',
    googleNotConfiguredHint: 'Google OAuth ਸਾਈਨ-ਇਨ ਚਾਲੂ ਕਰਨ ਲਈ ਸਰਵਰ ਉੱਤੇ GOOGLE_CLIENT_ID ਸੈੱਟ ਕਰੋ।',
    authServerUnavailableTitle: 'ਸਰਵਰ ਅਸਥਾਈ ਤੌਰ ਤੇ ਉਪਲਬਧ ਨਹੀਂ ਹੈ',
    authServerUnavailableHint: 'ਸਾਈਨ-ਇਨ ਸੈਟਿੰਗਾਂ ਲੋਡ ਕਰਨ ਲਈ ਸਹਵੈੱਲ ਸਰਵਰ ਨਾਲ ਸੰਪਰਕ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
    retryConnection: 'ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ',
    micUnavailable: 'ਮਾਈਕ੍ਰੋਫ਼ੋਨ ਉਪਲਬਧ ਨਹੀਂ ਹੈ ਜਾਂ ਇਜਾਜ਼ਤ ਨਹੀਂ ਮਿਲੀ।',
    micUploadFailed: 'ਵੌਇਸ ਨੋਟ ਅਪਲੋਡ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
    kmAway: 'ਕਿਮੀ ਦੂਰ',
    locationNotShared: 'ਟਿਕਾਣਾ ਸਾਂਝਾ ਨਹੀਂ ਕੀਤਾ ਗਿਆ',
    activePins: 'ਸਰਗਰਮ ਪਿੰਨ',
    ghostMode: 'ਗੋਸਟ ਮੋਡ',
    replySingular: 'ਜਵਾਬ',
    replyPlural: 'ਜਵਾਬ',
    emptyFeedTitle: 'ਤੁਹਾਡਾ ਗੁਆਂਢੀ ਘੇਰਾ ਇਸ ਵੇਲੇ ਸ਼ਾਂਤ ਹੈ',
    emptyFeedHint: '{radius} ਕਿਮੀ ਦੇ ਅੰਦਰ ਮਦਦ ਮੰਗਣ ਜਾਂ ਦੇਣ ਲਈ ਹੇਠਾਂ + ਦਬਾਓ, ਜਾਂ ਮੇਨੂ ਵਿੱਚ ਖੋਜ ਘੇਰਾ ਬਦਲੋ।',
    emptyMapTitle: 'ਨੇੜੇ ਅਜੇ ਕੋਈ ਟਿਕਾਣਾ-ਟੈਗ ਪੋਸਟ ਨਹੀਂ ਹੈ',
    emptyMapHint: 'ਤੁਹਾਡੇ ਘੇਰੇ ਵਿੱਚ ਸਾਂਝੇ ਕੀਤੇ GPS ਟਿਕਾਣੇ ਵਾਲੀਆਂ ਪੋਸਟਾਂ ਇਸ ਰਡਾਰ ਉੱਤੇ ਦਿਖਾਈ ਦੇਣਗੀਆਂ।',
    emptyCommunityTitle: 'ਅਜੇ ਤੱਕ ਕੋਈ ਭਾਈਚਾਰਕ ਸੁਝਾਅ ਸਾਂਝਾ ਨਹੀਂ ਕੀਤਾ ਗਿਆ',
    emptyCommunityHint: 'ਉੱਪਰ ਪੌਦਿਆਂ ਦੀ ਟਿਪ, ਕੁਦਰਤ-ਪੱਖੀ ਆਦਤ ਜਾਂ ਤਜਰਬਾ ਸਾਂਝਾ ਕਰਨ ਵਾਲੇ ਪਹਿਲੇ ਗੁਆਂਢੀ ਬਣੋ।',
    overallBalance: 'ਸਮੁੱਚਾ ਸੰਤੁਲਨ',
    checkInToBegin: 'ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਆਪਣਾ ਪਹਿਲਾ ਰੋਜ਼ਾਨਾ ਚੈੱਕ-ਇਨ ਪੂਰਾ ਕਰੋ',
    noCheckinsYet: 'ਅਜੇ ਤੱਕ ਕੋਈ ਚੈੱਕ-ਇਨ ਦਰਜ ਨਹੀਂ ਹੈ',
    noCheckinsHint: 'ਆਪਣੇ 6 ਸਿਹਤ ਪੱਧਰ ਦਰਜ ਕਰਨ ਅਤੇ ਰੁਝਾਨ ਦੇਖਣ ਲਈ ਉੱਪਰ ਰੋਜ਼ਾਨਾ ਚੈੱਕ-ਇਨ ਦਬਾਓ।',
    emptyReplies: 'ਅਜੇ ਤੱਕ ਕੋਈ ਜਵਾਬ ਨਹੀਂ ਹੈ। ਜੇ ਤੁਸੀਂ ਮਦਦ ਕਰ ਸਕਦੇ ਹੋ ਤਾਂ ਪਹਿਲਾ ਸੁਨੇਹਾ ਭੇਜੋ।',
    emptyComments: 'ਅਜੇ ਤੱਕ ਕੋਈ ਟਿੱਪਣੀ ਨਹੀਂ ਹੈ। ਹੇਠਾਂ ਗੱਲਬਾਤ ਸ਼ੁਰੂ ਕਰੋ।',
    emptyActivity: 'ਅਜੇ ਤੱਕ ਕੋਈ ਗਤੀਵਿਧੀ ਦਰਜ ਨਹੀਂ ਹੈ। ਤੁਹਾਡੀਆਂ ਪੋਸਟਾਂ, ਜਵਾਬ ਅਤੇ ਚੈੱਕ-ਇਨ ਇੱਥੇ ਦਿਖਾਈ ਦੇਣਗੇ।',
    emptyBlocked: 'ਕੋਈ ਬਲੌਕ ਕੀਤਾ ਵਰਤੋਂਕਾਰ ਨਹੀਂ ਹੈ।',
    recentActivity: 'ਤਾਜ਼ਾ ਗਤੀਵਿਧੀ',
    blockedUsers: 'ਬਲੌਕ ਕੀਤੇ ਵਰਤੋਂਕਾਰ',
    commentsTitle: 'ਟਿੱਪਣੀਆਂ',
    splashTagline: 'ਨੇੜਲੀ ਮਦਦ • ਇਕੱਠੇ ਵਧੋ • ਤੰਦਰੁਸਤ ਰਹੋ',
    splashConnecting: 'ਸਹਵੈੱਲ ਸਰਵਰ ਨਾਲ ਜੁੜ ਰਿਹਾ ਹੈ...',
    splashTapContinue: 'ਅੱਗੇ ਵਧਣ ਲਈ ਕਿਤੇ ਵੀ ਟੈਪ ਕਰੋ',
    languageUpdated: 'ਭਾਸ਼ਾ ਅੱਪਡੇਟ ਹੋ ਗਈ',
    themeLight: 'ਲਾਈਟ',
    themeDark: 'ਡਾਰਕ',
    onboardingSkip: 'ਛੱਡੋ',
    onboardingBack: 'ਪਿੱਛੇ',
    onboardingNext: 'ਅੱਗੇ →',
    onboardingDone: 'ਸਮਝ ਗਿਆ! ਸ਼ੁਰੂ ਕਰੀਏ',
    onb1Badge: '1 / 3 • ਨੇੜਲੀ ਮਦਦ',
    onb1Title: 'ਨੇੜਲੀ ਮਦਦ — ਭੋਜਨ, ਪਾਣੀ ਅਤੇ ਲੋੜਾਂ',
    onb1Desc: '10 ਕਿਮੀ ਘੇਰੇ ਵਿੱਚ ਗੁਆਂਢੀਆਂ ਨਾਲ ਜੁੜੋ। ਜ਼ਰੂਰੀ ਲੋੜਾਂ ਨੂੰ ਜਲਦੀ ਮਦਦ ਮਿਲਣ ਲਈ ਪੋਸਟਾਂ 24 ਘੰਟਿਆਂ ਬਾਅਦ ਆਪਣੇ-ਆਪ ਸਮਾਪਤ ਹੋ ਜਾਂਦੀਆਂ ਹਨ।',
    onb2Badge: '2 / 3 • ਭਾਈਚਾਰਕ ਸੂਝ',
    onb2Title: 'ਸੁਝਾਅ, ਫੋਟੋਆਂ ਅਤੇ ਤਜਰਬਾ ਸਾਂਝਾ ਕਰੋ',
    onb2Desc: 'ਆਪਣੇ ਗੁਆਂਢ ਦੇ ਲੋਕਾਂ ਨਾਲ ਬਾਗਬਾਨੀ ਦੇ ਵਿਹਾਰਕ ਵਿਚਾਰ, ਕੁਦਰਤ-ਪੱਖੀ ਆਦਤਾਂ ਅਤੇ ਹੁਨਰ ਸਾਂਝੇ ਕਰੋ।',
    onb3Badge: '3 / 3 • ਅੰਦਰੂਨੀ ਸੰਤੁਲਨ',
    onb3Title: 'ਆਪਣੇ 6 ਸਿਹਤ ਪੱਧਰ ਟਰੈਕ ਕਰੋ',
    onb3Desc: 'ਸ਼ਾਂਤੀ, ਸ਼ੁੱਧਤਾ, ਸ਼ੁਕਰਗੁਜ਼ਾਰੀ, ਸੰਤੁਲਿਤ ਊਰਜਾ, ਦਿਆਲਤਾ ਅਤੇ ਸਰੀਰਕ ਗਤੀਵਿਧੀ ਉੱਤੇ ਰੋਜ਼ਾਨਾ ਧਿਆਨ ਦਿਓ।',
    loginBrandTagline: 'ਨੇੜਲੀ ਭਾਈਚਾਰਕ ਮਦਦ ਅਤੇ ਸਮੁੱਚੀ ਤੰਦਰੁਸਤੀ',
    chipLocalHelp: '10 ਕਿਮੀ ਨੇੜਲੀ ਮਦਦ',
    chipCommunityTips: 'ਭਾਈਚਾਰਕ ਸੁਝਾਅ',
    chipWellnessLevels: '6 ਸਿਹਤ ਪੱਧਰ',
    signingInTitle: 'ਸੁਰੱਖਿਅਤ ਸਾਈਨ ਇਨ ਹੋ ਰਿਹਾ ਹੈ...',
    signingInHint: 'ਤੁਹਾਡੇ Google ਖਾਤੇ ਦੀ ਪੁਸ਼ਟੀ ਅਤੇ ਗੁਆਂਢੀ ਘੇਰਾ ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ।',
    signInFailedTitle: 'ਸਾਈਨ-ਇਨ ਪੂਰਾ ਨਹੀਂ ਹੋ ਸਕਿਆ',
    signInRetryHint: 'ਕਿਰਪਾ ਕਰਕੇ Google ਨਾਲ ਦੁਬਾਰਾ ਸਾਈਨ ਇਨ ਕਰਨ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
    gsiLoadError: 'Google ਸਾਈਨ-ਇਨ ਲੋਡ ਨਹੀਂ ਹੋ ਸਕਿਆ। ਨੈੱਟਵਰਕ ਜਾਂ Authorized JavaScript Origins ਜਾਂਚੋ।',
    gsiRetryBtn: 'Google ਸਾਈਨ-ਇਨ ਦੁਬਾਰਾ ਚਲਾਓ',
    quickTour: 'ਤੇਜ਼ ਝਲਕ',
    loginPrivacyFooter: 'ਨਿੱਜੀ ਸੈਸ਼ਨ • ਅੰਦਾਜ਼ਨ 10 ਕਿਮੀ ਟਿਕਾਣਾ ਗੋਪਨੀਯਤਾ',
    welcomeToast: 'ਸਹਵੈੱਲ ਵਿੱਚ ਜੀ ਆਇਆਂ ਨੂੰ! 🌱',
    loggedOutToast: 'ਸਫਲਤਾਪੂਰਵਕ ਲੌਗ ਆਊਟ ਹੋ ਗਿਆ',
    syncTooltip: 'ਨਵੇਂ ਅੱਪਡੇਟ ਸਿੰਕ ਕਰੋ',
    syncedToast: 'ਫ਼ੀਡ ਅਤੇ ਭਾਈਚਾਰਾ ਅੱਪਡੇਟ ਹੋ ਗਏ'
  }
};

const WELLNESS_PILLARS = [
  { key: 'nothingness', label: 'Nothingness', region: 'Crown', icon: '🟣', barHex: '#A855F7', textClass: 'text-purple-600 dark:text-purple-400', glowCx: 180, glowCy: 24, baseR: 8, spanR: 11 },
  { key: 'pureness', label: 'Pureness', region: 'Throat', icon: '🩵', barHex: '#38BDF8', textClass: 'text-sky-600 dark:text-sky-400', glowCx: 180, glowCy: 95, baseR: 14, spanR: 15 },
  { key: 'gratitude', label: 'Gratitude', region: 'Heart', icon: '💗', barHex: '#F43F5E', textClass: 'text-rose-600 dark:text-rose-400', glowCx: 180, glowCy: 135, baseR: 16, spanR: 18 },
  { key: 'balanceEnergy', label: 'Balance Energy', region: 'Solar Plexus', icon: '✨', barHex: '#FACC15', textClass: 'text-amber-600 dark:text-amber-400', glowCx: 180, glowCy: 176, baseR: 16, spanR: 18 },
  { key: 'kindness', label: 'Kindness', region: 'Palm', icon: '🧡', barHex: '#FB923C', textClass: 'text-orange-600 dark:text-orange-400', glowCx: 121, glowCy: 195, baseR: 8, spanR: 10 },
  { key: 'physicalActivity', label: 'Physical Activity', region: 'Legs', icon: '💚', barHex: '#4ADE80', textClass: 'text-emerald-600 dark:text-emerald-400', glowCx: 196, glowCy: 256, baseR: 18, spanR: 20 }
];

/* =========================================================================
   2. APPLICATION STATE & API CLIENT
   ========================================================================= */
const ONBOARDING_SEEN_KEY = 'sahwell_onboarding_seen';
const THEME_PREF_KEY = 'sahwell_theme';
const LANG_PREF_KEY = 'sahwell_language';

function readStorage(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {}
}

function hasSeenOnboarding() {
  return readStorage(ONBOARDING_SEEN_KEY) === '1';
}

function markOnboardingSeen() {
  writeStorage(ONBOARDING_SEEN_KEY, '1');
}

const state = {
  screen: 'splash', // splash | onboarding | login | main
  onboardingStep: 0,
  isLoggedIn: false,
  isBooting: true,
  isSigningIn: false,
  isSyncing: false,
  loginError: '',
  gsiLoadError: false,
  authConfig: { googleClientId: null, configured: false, loadError: null },
  theme: 'light',
  language: 'en',
  fullWidthDesktop: false,
  radiusKm: 10,
  locationPrivacy: true,
  notificationsEnabled: true,
  userCoords: { lat: null, lng: null },
  activeTab: 'home', // home | community | levels
  homeSubTab: 'feed', // feed | map | community
  feedFilter: 'All',
  mapFilter: 'All',
  communityFilter: 'All',
  selectedMapPinId: null,
  profile: {
    id: '',
    name: '',
    email: '',
    location: '',
    bio: ''
  },
  feedPosts: [],
  communityPosts: [],
  health: {
    chartPeriod: 'Weekly',
    pillars: {
      nothingness: 0,
      pureness: 0,
      gratitude: 0,
      balanceEnergy: 0,
      kindness: 0,
      physicalActivity: 0
    },
    history: { Weekly: [], Monthly: [], Yearly: [] }
  },
  activityLog: [],
  blockedUsers: []
};

let splashAutoTimer = null;
let liveSyncTimer = null;

const API_TIMEOUT_MS = 25000;

function parseApiErrorMessage(status, rawText, parsedData) {
  if (parsedData && typeof parsedData === 'object' && typeof parsedData.error === 'string' && parsedData.error.trim()) {
    return parsedData.error.trim();
  }
  if (status === 413) {
    return 'Upload is too large (413). Please choose a smaller image.';
  }
  if (status === 502 || status === 503 || status === 504) {
    return `Server is temporarily unavailable (${status}). Please try again in a moment.`;
  }
  if (status >= 500) {
    return `Server error (${status}). Please try again in a moment.`;
  }
  const trimmed = typeof rawText === 'string' ? rawText.trim() : '';
  const isHtml = /<!doctype|<html|<head|<body|<title/i.test(trimmed);
  if (trimmed && !isHtml && trimmed.length <= 200) {
    return trimmed;
  }
  return `Request failed (${status})`;
}

async function apiRequest(path, options = {}) {
  const { timeoutMs: customTimeoutMs, signal: externalSignal, ...fetchOptions } = options;
  const timeoutMs = Number.isFinite(customTimeoutMs) && customTimeoutMs > 0 ? customTimeoutMs : API_TIMEOUT_MS;
  const headers = { ...(fetchOptions.headers || {}) };
  if (fetchOptions.body && !(fetchOptions.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  const controller = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, timeoutMs);

  let onExternalAbort = null;
  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort();
    } else {
      onExternalAbort = () => controller.abort();
      externalSignal.addEventListener('abort', onExternalAbort, { once: true });
    }
  }

  try {
    const res = await fetch(path, {
      ...fetchOptions,
      headers,
      signal: controller.signal,
      credentials: 'same-origin',
      body:
        fetchOptions.body && typeof fetchOptions.body !== 'string' && !(fetchOptions.body instanceof FormData)
          ? JSON.stringify(fetchOptions.body)
          : fetchOptions.body
    });

    const rawText = await res.text().catch(() => '');
    let data = {};
    let parsedJson = false;
    if (rawText) {
      try {
        const parsed = JSON.parse(rawText);
        if (parsed && typeof parsed === 'object') {
          data = parsed;
          parsedJson = true;
        }
      } catch {
        parsedJson = false;
      }
    } else {
      parsedJson = true;
    }

    if (!res.ok) {
      if (res.status >= 500) {
        console.error('[Sahwell API]', fetchOptions.method || 'GET', path, res.status, parsedJson ? data : rawText);
      }
      if (
        res.status === 401 &&
        path !== '/api/bootstrap' &&
        path !== '/api/auth/google' &&
        path !== '/api/auth/session'
      ) {
        closeModal();
        closeDrawer();
        state.isLoggedIn = false;
        state.screen = 'login';
        render();
      }
      const err = new Error(parseApiErrorMessage(res.status, rawText, parsedJson ? data : null));
      err.status = res.status;
      throw err;
    }

    if (!parsedJson) {
      const err = new Error('Unexpected response from server. Please try again.');
      err.status = res.status;
      throw err;
    }

    return data;
  } catch (err) {
    if (timedOut) {
      const timeoutErr = new Error('Request timed out. Please check your connection and try again.');
      timeoutErr.status = 408;
      timeoutErr.isTimeout = true;
      throw timeoutErr;
    }
    if (err && err.name === 'TypeError' && !err.status) {
      const netErr = new Error('Unable to reach server. Please check your connection.');
      netErr.isNetworkError = true;
      throw netErr;
    }
    throw err;
  } finally {
    clearTimeout(timer);
    if (externalSignal && onExternalAbort) {
      externalSignal.removeEventListener('abort', onExternalAbort);
    }
  }
}

function hydrateFromServer(payload) {
  if (!payload) return;
  if (payload.user) {
    state.profile = {
      id: payload.user.id,
      name: payload.user.name,
      email: payload.user.email,
      location: payload.user.location,
      bio: payload.user.bio
    };
    const prefs = payload.user.preferences || {};
    state.theme = prefs.theme || 'light';
    state.language = prefs.language || 'en';
    writeStorage(THEME_PREF_KEY, state.theme);
    writeStorage(LANG_PREF_KEY, state.language);
    state.radiusKm = Number(prefs.radiusKm || 10);
    state.locationPrivacy = prefs.locationPrivacy !== undefined ? Boolean(prefs.locationPrivacy) : true;
    state.notificationsEnabled = prefs.notificationsEnabled !== undefined ? Boolean(prefs.notificationsEnabled) : true;
    state.fullWidthDesktop = Boolean(prefs.fullWidthDesktop);
  }
  if (Array.isArray(payload.feedPosts)) state.feedPosts = payload.feedPosts;
  if (Array.isArray(payload.communityPosts)) state.communityPosts = payload.communityPosts;
  if (payload.health) state.health = payload.health;
  if (Array.isArray(payload.activityLog)) state.activityLog = payload.activityLog;
  if (Array.isArray(payload.blockedUsers)) state.blockedUsers = payload.blockedUsers;
  applyFrameModeFromState();
}

async function syncServerPreferences(patch) {
  try {
    const res = await apiRequest('/api/profile', { method: 'PATCH', body: patch });
    if (res.feedPosts) state.feedPosts = res.feedPosts;
    if (res.communityPosts) state.communityPosts = res.communityPosts;
    if (res.user) {
      state.profile.name = res.user.name;
      state.profile.location = res.user.location;
    }
    return true;
  } catch (err) {
    showToast(err.message, 'error');
    return false;
  }
}

async function refreshDataFromServer(silent = false) {
  if (!state.isLoggedIn || state.isSyncing) return;
  if (silent) {
    const activeEl = document.activeElement;
    const isTyping = activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA' || activeEl.tagName === 'SELECT');
    const modalOpen = !document.getElementById('modalOverlay')?.classList.contains('hidden');
    if (isTyping || modalOpen) return;
  }

  state.isSyncing = true;
  const syncBtn = document.getElementById('headerSyncBtn');
  const syncIcon = document.getElementById('headerSyncIcon');
  if (!silent && syncBtn) syncBtn.disabled = true;
  if (!silent && syncIcon) syncIcon.classList.add('animate-spin', 'text-emerald-600', 'dark:text-emerald-400');

  try {
    const payload = await apiRequest(appendCoordsQuery('/api/bootstrap'));
    hydrateFromServer(payload);
    state.isSyncing = false;
    render();
    if (!silent) showToast(t('syncedToast'), 'info');
  } catch (err) {
    state.isSyncing = false;
    if (!silent) showToast(err.message, 'error');
  } finally {
    state.isSyncing = false;
    const btnAfter = document.getElementById('headerSyncBtn');
    const iconAfter = document.getElementById('headerSyncIcon');
    if (btnAfter) btnAfter.disabled = false;
    if (iconAfter) iconAfter.classList.remove('animate-spin', 'text-emerald-600', 'dark:text-emerald-400');
  }
}

function appendCoordsQuery(path) {
  if (state.userCoords && Number.isFinite(state.userCoords.lat) && Number.isFinite(state.userCoords.lng)) {
    const sep = path.includes('?') ? '&' : '?';
    return `${path}${sep}lat=${encodeURIComponent(state.userCoords.lat)}&lng=${encodeURIComponent(state.userCoords.lng)}`;
  }
  return path;
}

let geoRequested = false;
function requestBrowserLocation(onResolved) {
  if (!navigator.geolocation) return;
  if (geoRequested && state.userCoords.lat !== null) return;
  geoRequested = true;
  try {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos && pos.coords ? pos.coords.latitude : null;
        const lng = pos && pos.coords ? pos.coords.longitude : null;
        if (Number.isFinite(lat) && Number.isFinite(lng)) {
          state.userCoords = { lat, lng };
          if (typeof onResolved === 'function') onResolved(lat, lng);
        }
      },
      () => {},
      { enableHighAccuracy: false, timeout: 6000, maximumAge: 300000 }
    );
  } catch {}
}

async function syncResolvedCoords(lat, lng) {
  if (!state.isLoggedIn) return;
  try {
    const res = await apiRequest('/api/profile', { method: 'PATCH', body: { lat, lng } });
    if (res && Array.isArray(res.feedPosts)) {
      state.feedPosts = res.feedPosts;
      const activeEl = document.activeElement;
      const isTyping = activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA' || activeEl.tagName === 'SELECT');
      const modalOpen = !document.getElementById('modalOverlay')?.classList.contains('hidden');
      if (!isTyping && !modalOpen) render();
    }
  } catch {}
}

/* =========================================================================
   3. CORE UTILITIES (Translation, Escaping, Toast, Theme, Frame)
   ========================================================================= */
function t(key) {
  return (I18N[state.language] && I18N[state.language][key]) || I18N.en[key] || key;
}

function tCategory(cat) {
  const key = `cat${cat}`;
  return (I18N[state.language] && I18N[state.language][key]) || I18N.en[key] || cat;
}

function escapeHTML(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(msg, type = 'success') {
  const box = document.getElementById('toastContainer');
  if (!box) return;
  const el = document.createElement('div');
  const bg = type === 'error' ? 'bg-rose-600' : type === 'info' ? 'bg-slate-900' : 'bg-emerald-600';
  el.className = `${bg} text-white text-xs font-extrabold px-4 py-2.5 rounded-full shadow-lg text-center animate-fade-in`;
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

function applyTheme() {
  document.documentElement.classList.toggle('dark', state.theme === 'dark');
}

async function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  writeStorage(THEME_PREF_KEY, state.theme);
  applyTheme();
  render();
  if (state.isLoggedIn) await syncServerPreferences({ theme: state.theme });
}

function applyFrameModeFromState() {
  const shell = document.getElementById('appShell');
  const label = document.getElementById('frameToggleLabel');
  if (!shell) return;
  if (state.fullWidthDesktop) {
    shell.classList.remove('md:max-w-[430px]', 'md:rounded-[40px]', 'md:border-[8px]', 'md:h-[92vh]', 'md:max-h-[860px]');
    shell.classList.add('md:max-w-3xl', 'md:h-[96vh]', 'md:rounded-3xl');
    if (label) label.textContent = 'Mobile Frame';
  } else {
    shell.classList.add('md:max-w-[430px]', 'md:rounded-[40px]', 'md:border-[8px]', 'md:h-[92vh]', 'md:max-h-[860px]');
    shell.classList.remove('md:max-w-3xl', 'md:h-[96vh]', 'md:rounded-3xl');
    if (label) label.textContent = 'Full Width';
  }
}

async function toggleFrameMode() {
  state.fullWidthDesktop = !state.fullWidthDesktop;
  applyFrameModeFromState();
  if (state.isLoggedIn) await syncServerPreferences({ fullWidthDesktop: state.fullWidthDesktop });
}

function getRemaining24h(createdAt) {
  const msLeft = Number(createdAt) + 24 * 3600 * 1000 - Date.now();
  if (msLeft <= 0) return 'Expired';
  const hrs = Math.floor(msLeft / 3600000);
  const mins = Math.floor((msLeft % 3600000) / 60000);
  return `${hrs}h ${mins}m left`;
}

function getOverallHealthScore() {
  const p = state.health.pillars;
  const vals = WELLNESS_PILLARS.map((item) => Number(p[item.key] || 0));
  return Math.round(vals.reduce((a, b) => a + b, 0) / vals.length);
}

function getCategoryBadge(cat) {
  const map = {
    Food: { icon: '🍲', pill: 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300', pinBg: '#F43F5E' },
    Water: { icon: '💧', pill: 'bg-sky-100 text-sky-700 dark:bg-sky-950/70 dark:text-sky-300', pinBg: '#0284C7' },
    Health: { icon: '❤️', pill: 'bg-red-100 text-red-700 dark:bg-red-950/70 dark:text-red-300', pinBg: '#DC2626' },
    Tools: { icon: '🛠️', pill: 'bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300', pinBg: '#D97706' },
    Ride: { icon: '🚗', pill: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300', pinBg: '#059669' },
    Education: { icon: '📚', pill: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300', pinBg: '#4F46E5' },
    Lift: { icon: '📦', pill: 'bg-purple-100 text-purple-700 dark:bg-purple-950/70 dark:text-purple-300', pinBg: '#7C3AED' },
    Others: { icon: '✨', pill: 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200', pinBg: '#475569' }
  };
  return map[cat] || map.Others;
}

/* =========================================================================
   4. CUSTOM SVG ARTWORK (Sahwell Logo & 6-Pillar Human Silhouette)
   ========================================================================= */
function getSahwellLogoSVG(size = 84) {
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="sahwellSoleGrad" x1="15" y1="55" x2="95" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#10B981"/>
          <stop offset="48%" stop-color="#10B981"/>
          <stop offset="52%" stop-color="#F43F5E"/>
          <stop offset="100%" stop-color="#E11D48"/>
        </linearGradient>
        <linearGradient id="sahwellToeTop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#10B981"/>
          <stop offset="100%" stop-color="#059669"/>
        </linearGradient>
      </defs>
      <path d="M52 46 C55 34, 62 24, 72 18" stroke="#059669" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M51 34 C42 29, 39 18, 45 10 C53 15, 55 26, 51 34 Z" fill="#10B981" stroke="#0F172A" stroke-width="2"/>
      <path d="M64 26 C63 16, 70 8, 79 7 C80 16, 73 24, 64 26 Z" fill="#34D399" stroke="#0F172A" stroke-width="2"/>
      <path d="M18 74 C16 58, 34 54, 49 60 C62 65, 70 46, 84 52 C98 58, 97 86, 80 99 C61 113, 21 103, 18 74 Z"
            fill="url(#sahwellSoleGrad)" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
      <ellipse cx="90" cy="31" rx="8.5" ry="10.5" transform="rotate(22 90 31)" fill="url(#sahwellToeTop)" stroke="#0F172A" stroke-width="2.2"/>
      <ellipse cx="103" cy="45" rx="6.5" ry="7.8" transform="rotate(28 103 45)" fill="#10B981" stroke="#0F172A" stroke-width="2"/>
      <ellipse cx="107" cy="60" rx="5.5" ry="6.5" transform="rotate(32 107 60)" fill="#F43F5E" stroke="#0F172A" stroke-width="2"/>
      <ellipse cx="105" cy="74" rx="4.8" ry="5.6" transform="rotate(36 105 74)" fill="#F43F5E" stroke="#0F172A" stroke-width="2"/>
      <ellipse cx="99" cy="86" rx="4.2" ry="4.8" transform="rotate(40 99 86)" fill="#F43F5E" stroke="#0F172A" stroke-width="2"/>
    </svg>
  `;
}

function getWellnessSilhouetteSVG(pillars, interactive = false, activeKey = null) {
  const p = pillars || state.health.pillars;
  const op = (val) => (0.22 + (Number(val || 0) / 100) * 0.78).toFixed(2);
  const rad = (val, base, span) => (base + (Number(val || 0) / 100) * span).toFixed(1);
  const clickAttr = (key) =>
    interactive ? `style="cursor:pointer; transition: transform 0.25s cubic-bezier(0.22,1,0.36,1);" onclick="focusWellnessMetric('${key}')"` : '';
  const isAct = (key) => activeKey === key;

  return `
    <svg id="wellnessBodySVG" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 350" class="w-full max-w-[335px] mx-auto select-none overflow-visible">
      <defs>
        <radialGradient id="auraNothingness" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#A855F7" stop-opacity="${op(p.nothingness)}"/>
          <stop offset="55%" stop-color="#C084FC" stop-opacity="${(op(p.nothingness) * 0.45).toFixed(2)}"/>
          <stop offset="100%" stop-color="#A855F7" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="auraPureness" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#38BDF8" stop-opacity="${op(p.pureness)}"/>
          <stop offset="60%" stop-color="#7DD3FC" stop-opacity="${(op(p.pureness) * 0.4).toFixed(2)}"/>
          <stop offset="100%" stop-color="#38BDF8" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="auraGratitude" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#F43F5E" stop-opacity="${op(p.gratitude)}"/>
          <stop offset="60%" stop-color="#FDA4AF" stop-opacity="${(op(p.gratitude) * 0.4).toFixed(2)}"/>
          <stop offset="100%" stop-color="#2DD4BF" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="auraBalance" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FACC15" stop-opacity="${op(p.balanceEnergy)}"/>
          <stop offset="60%" stop-color="#FDE047" stop-opacity="${(op(p.balanceEnergy) * 0.4).toFixed(2)}"/>
          <stop offset="100%" stop-color="#FACC15" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="auraKindness" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FB923C" stop-opacity="${op(p.kindness)}"/>
          <stop offset="60%" stop-color="#FDBA74" stop-opacity="${(op(p.kindness) * 0.4).toFixed(2)}"/>
          <stop offset="100%" stop-color="#FB923C" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="auraActivity" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#4ADE80" stop-opacity="${op(p.physicalActivity)}"/>
          <stop offset="60%" stop-color="#86EFAC" stop-opacity="${(op(p.physicalActivity) * 0.4).toFixed(2)}"/>
          <stop offset="100%" stop-color="#4ADE80" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="jinwooHairGrad" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stop-color="#1E1B4B"/>
          <stop offset="50%" stop-color="#0F172A"/>
          <stop offset="100%" stop-color="#020617"/>
        </linearGradient>
        <linearGradient id="jinwooSkinGrad" x1="0.15" y1="0" x2="0.85" y2="1">
          <stop offset="0%" stop-color="#FDE8DC"/>
          <stop offset="55%" stop-color="#F5D0BC"/>
          <stop offset="100%" stop-color="#E7B89E"/>
        </linearGradient>
        <linearGradient id="jinwooPantsGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1E293B"/>
          <stop offset="55%" stop-color="#0F172A"/>
          <stop offset="100%" stop-color="#020617"/>
        </linearGradient>
        <linearGradient id="jinwooStrokeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#A855F7" stop-opacity="0.9"/>
          <stop offset="38%" stop-color="#38BDF8" stop-opacity="0.9"/>
          <stop offset="72%" stop-color="#FB923C" stop-opacity="0.85"/>
          <stop offset="100%" stop-color="#34D399" stop-opacity="0.9"/>
        </linearGradient>
        <linearGradient id="meridianLine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#A855F7" stop-opacity="0.75"/>
          <stop offset="30%" stop-color="#38BDF8" stop-opacity="0.7"/>
          <stop offset="55%" stop-color="#F43F5E" stop-opacity="0.7"/>
          <stop offset="80%" stop-color="#FACC15" stop-opacity="0.7"/>
          <stop offset="100%" stop-color="#4ADE80" stop-opacity="0.75"/>
        </linearGradient>
        <clipPath id="jinwooTorsoClip">
          <path d="M171 83 L189 83 L192 93 C206 96, 218 102, 224 111 C229 119, 231 134, 233 156 L234 188 L239 198 C241 201, 238 203, 236 200 L232 194 L235 208 C236 211, 233 212, 231 209 L229 198 L230 212 C230 215, 227 215, 226 212 L225 198 L224 210 C223 212, 221 211, 221 208 L220 188 L218 156 L213 123 L204 194 L156 194 L147 123 L142 156 L140 188 L139 208 C139 211, 137 212, 136 210 L135 198 L134 212 C133 215, 130 215, 130 212 L131 198 L129 209 C127 212, 124 211, 125 208 L128 194 L124 200 C122 203, 119 201, 121 198 L126 188 L127 156 C129 134, 131 119, 136 111 C142 102, 154 96, 168 93 Z"/>
        </clipPath>
        <clipPath id="jinwooPantsClip">
          <path d="M156 194 L204 194 L208 258 L201 324 L185 324 L181 224 L179 224 L175 324 L159 324 L152 258 Z"/>
        </clipPath>
      </defs>

      <ellipse cx="180" cy="341" rx="44" ry="5.5" fill="#312E81" opacity="0.26"/>
      <ellipse cx="180" cy="184" rx="74" ry="142" fill="url(#auraNothingness)" opacity="0.22" class="aura-breathe"/>

      <g class="figure-float">
        <circle id="glow_nothingness" cx="180" cy="20" r="${rad(p.nothingness, 10, 12)}" fill="url(#auraNothingness)" class="smooth-svg-node aura-breathe"/>
        <circle cx="180" cy="20" r="3.6" fill="#A855F7" opacity="0.95"/>

        <path d="M159 324 L155 336 C153 340, 160 341, 168 340 C173 339, 175 333, 175 324 Z" fill="#020617" stroke="#6366F1" stroke-width="1.2"/>
        <path d="M201 324 L205 336 C207 340, 200 341, 192 340 C187 339, 185 333, 185 324 Z" fill="#020617" stroke="#6366F1" stroke-width="1.2"/>

        <path d="M156 194 L204 194 L208 258 L201 324 L185 324 L181 224 L179 224 L175 324 L159 324 L152 258 Z"
              fill="url(#jinwooPantsGrad)" stroke="url(#jinwooStrokeGrad)" stroke-width="1.5" stroke-linejoin="round"/>
        <path d="M164 210 L161 262 L165 316 M196 210 L199 262 L195 316"
              stroke="#475569" stroke-width="0.95" stroke-linecap="round" opacity="0.55" fill="none"/>

        <rect x="155" y="190" width="50" height="5.5" rx="2.75" fill="#020617" stroke="#6366F1" stroke-width="1"/>

        <path d="M171 83 L189 83 L192 93 C206 96, 218 102, 224 111 C229 119, 231 134, 233 156 L234 188 L239 198 C241 201, 238 203, 236 200 L232 194 L235 208 C236 211, 233 212, 231 209 L229 198 L230 212 C230 215, 227 215, 226 212 L225 198 L224 210 C223 212, 221 211, 221 208 L220 188 L218 156 L213 123 L204 194 L156 194 L147 123 L142 156 L140 188 L139 208 C139 211, 137 212, 136 210 L135 198 L134 212 C133 215, 130 215, 130 212 L131 198 L129 209 C127 212, 124 211, 125 208 L128 194 L124 200 C122 203, 119 201, 121 198 L126 188 L127 156 C129 134, 131 119, 136 111 C142 102, 154 96, 168 93 Z"
              fill="url(#jinwooSkinGrad)" stroke="url(#jinwooStrokeGrad)" stroke-width="1.6" stroke-linejoin="round"/>

        <path d="M166 97 Q174 100 178 99 M194 97 Q186 100 182 99" stroke="#C08A6E" stroke-width="1.1" stroke-linecap="round" fill="none"/>
        <path d="M156 123 Q168 130 178 126 M204 123 Q192 130 182 126" stroke="#C08A6E" stroke-width="1.15" stroke-linecap="round" fill="none"/>
        <path d="M180 128 L180 184 M170 142 L171 183 M190 142 L189 183 M172 154 L188 154 M172 166 L188 166 M174 178 L186 178"
              stroke="#C08A6E" stroke-width="0.95" stroke-linecap="round" fill="none" opacity="0.65"/>

        <g clip-path="url(#jinwooTorsoClip)">
          <circle id="glow_pureness" cx="180" cy="95" r="${rad(p.pureness, 15, 15)}" fill="url(#auraPureness)" class="smooth-svg-node aura-breathe"/>
          <circle id="glow_gratitude" cx="180" cy="135" r="${rad(p.gratitude, 18, 19)}" fill="url(#auraGratitude)" class="smooth-svg-node aura-breathe"/>
          <circle id="glow_balanceEnergy" cx="180" cy="176" r="${rad(p.balanceEnergy, 18, 19)}" fill="url(#auraBalance)" class="smooth-svg-node aura-breathe"/>
          <circle id="glow_kindness" cx="132" cy="195" r="${rad(p.kindness, 11, 12)}" fill="url(#auraKindness)" class="smooth-svg-node aura-breathe"/>
        </g>
        <g clip-path="url(#jinwooPantsClip)">
          <circle id="glow_physicalActivity" cx="193" cy="256" r="${rad(p.physicalActivity, 20, 21)}" fill="url(#auraActivity)" class="smooth-svg-node aura-breathe"/>
        </g>

        <path d="M172 74 L188 74 L190 86 L170 86 Z" fill="url(#jinwooSkinGrad)"/>
        <path d="M164 50 C164 41, 196 41, 196 50 L195 65 C193 74, 185 80, 180 81 C175 80, 167 74, 165 65 Z"
              fill="url(#jinwooSkinGrad)" stroke="#C08A6E" stroke-width="1.1"/>
        <path d="M167 56 L176 58 M193 56 L184 58" stroke="#0F172A" stroke-width="1.5" stroke-linecap="round"/>
        <ellipse cx="172" cy="60.5" rx="2.4" ry="1.4" fill="#38BDF8"/>
        <ellipse cx="188" cy="60.5" rx="2.4" ry="1.4" fill="#38BDF8"/>
        <circle cx="172" cy="60.5" r="0.9" fill="#FFFFFF"/>
        <circle cx="188" cy="60.5" r="0.9" fill="#FFFFFF"/>
        <path d="M175 72 Q180 73 185 72" stroke="#9A6B56" stroke-width="1.2" stroke-linecap="round" fill="none"/>

        <path d="M163 60 C160 51, 161 42, 166 36 C170 30, 176 28, 182 28 C189 28, 195 31, 198 37 C201 43, 200 52, 197 60 L195 51 C192 48, 189 53, 186 58 L184 48 C181 49, 179 56, 177 60 L175 48 C172 50, 169 55, 167 59 L165 51 Z"
              fill="url(#jinwooHairGrad)" stroke="#1E1B4B" stroke-width="1.2" stroke-linejoin="round"/>
        <path d="M173 35 Q179 33 187 36 M170 43 L168 54 M181 42 L180 55 M190 43 L192 53"
              stroke="#4338CA" stroke-width="1.1" stroke-linecap="round" opacity="0.7" fill="none"/>

        <line x1="180" y1="24" x2="180" y2="208" stroke="url(#meridianLine)" stroke-width="1.3" stroke-dasharray="2.5 3"/>

        <circle cx="180" cy="95" r="3.4" fill="#38BDF8" stroke="#FFFFFF" stroke-width="1"/>
        <circle cx="180" cy="135" r="3.8" fill="#F43F5E" stroke="#FFFFFF" stroke-width="1"/>
        <circle cx="180" cy="176" r="3.5" fill="#EAB308" stroke="#FFFFFF" stroke-width="1"/>
        <circle cx="132" cy="195" r="3.6" fill="#FB923C" stroke="#FFFFFF" stroke-width="1"/>
        <circle cx="193" cy="256" r="3.5" fill="#22C55E" stroke="#FFFFFF" stroke-width="1"/>
      </g>

      <g id="callout_nothingness" ${clickAttr('nothingness')}>
        <polyline points="104,42 122,42 138,24 166,24" fill="none" stroke="#A855F7" stroke-width="${isAct('nothingness') ? '2.2' : '1.3'}"/>
        <polygon points="20,30 98,30 107,42 98,54 20,54" fill="#F3E8FF" stroke="#A855F7" stroke-width="${isAct('nothingness') ? '2.2' : '1.3'}"/>
        <text x="60" y="46" text-anchor="middle" fill="#6B21A8" font-size="11" font-weight="800">Nothingness</text>
      </g>

      <g id="callout_pureness" ${clickAttr('pureness')}>
        <line x1="106" y1="95" x2="164" y2="95" stroke="#38BDF8" stroke-width="${isAct('pureness') ? '2.2' : '1.3'}"/>
        <polygon points="34,83 100,83 109,95 100,107 34,107" fill="#E0F2FE" stroke="#38BDF8" stroke-width="${isAct('pureness') ? '2.2' : '1.3'}"/>
        <text x="68" y="99" text-anchor="middle" fill="#0369A1" font-size="11" font-weight="800">Pureness</text>
      </g>

      <g id="callout_gratitude" ${clickAttr('gratitude')}>
        <line x1="196" y1="132" x2="254" y2="132" stroke="#F43F5E" stroke-width="${isAct('gratitude') ? '2.2' : '1.3'}"/>
        <polygon points="260,120 325,120 334,132 325,144 260,144 251,132" fill="#FFE4E6" stroke="#F43F5E" stroke-width="${isAct('gratitude') ? '2.2' : '1.3'}"/>
        <text x="292" y="136" text-anchor="middle" fill="#BE123C" font-size="11" font-weight="800">Gratitude</text>
      </g>

      <g id="callout_balanceEnergy" ${clickAttr('balanceEnergy')}>
        <line x1="196" y1="176" x2="254" y2="176" stroke="#EAB308" stroke-width="${isAct('balanceEnergy') ? '2.2' : '1.3'}"/>
        <polygon points="260,164 345,164 354,176 345,188 260,188 251,176" fill="#FEF9C3" stroke="#EAB308" stroke-width="${isAct('balanceEnergy') ? '2.2' : '1.3'}"/>
        <text x="302" y="180" text-anchor="middle" fill="#A16207" font-size="10.5" font-weight="800">Balance Energy</text>
      </g>

      <g id="callout_kindness" ${clickAttr('kindness')}>
        <line x1="84" y1="195" x2="126" y2="195" stroke="#FB923C" stroke-width="${isAct('kindness') ? '2.2' : '1.3'}"/>
        <polygon points="16,183 78,183 87,195 78,207 16,207" fill="#FFEDD5" stroke="#FB923C" stroke-width="${isAct('kindness') ? '2.2' : '1.3'}"/>
        <text x="48" y="199" text-anchor="middle" fill="#C2410C" font-size="11" font-weight="800">Kindness</text>
      </g>

      <g id="callout_physicalActivity" ${clickAttr('physicalActivity')}>
        <line x1="198" y1="254" x2="252" y2="254" stroke="#22C55E" stroke-width="${isAct('physicalActivity') ? '2.2' : '1.3'}"/>
        <polygon points="258,242 347,242 356,254 347,266 258,266 249,254" fill="#DCFCE7" stroke="#22C55E" stroke-width="${isAct('physicalActivity') ? '2.2' : '1.3'}"/>
        <text x="302" y="258" text-anchor="middle" fill="#15803D" font-size="10.5" font-weight="800">Physical Activity</text>
      </g>
    </svg>
  `;
}

/* =========================================================================
   5. MASTER VIEW ROUTER & SPLASH / ONBOARDING / GOOGLE LOGIN SCREENS
   ========================================================================= */
function render() {
  applyTheme();
  const root = document.getElementById('viewRoot');
  if (!root) return;

  if (state.screen === 'splash') {
    renderSplash(root);
    return;
  }
  if (state.screen === 'onboarding') {
    renderOnboarding(root);
    return;
  }
  if (state.screen === 'login') {
    renderLogin(root);
    return;
  }
  renderMainApp(root);
}

function finishSplash() {
  clearTimeout(splashAutoTimer);
  if (state.isBooting) return;
  if (state.isLoggedIn) {
    state.screen = 'main';
  } else {
    state.onboardingStep = 0;
    state.screen = hasSeenOnboarding() ? 'login' : 'onboarding';
  }
  render();
}

function renderSplash(root) {
  root.innerHTML = `
    <div onclick="finishSplash()" class="flex-1 flex flex-col items-center justify-center p-8 text-center cursor-pointer bg-gradient-to-b from-emerald-50/70 via-[#FAF9F6] to-[#FAF9F6] dark:from-emerald-950/30 dark:via-slate-900 dark:to-slate-900 animate-fade-in">
      ${getSahwellLogoSVG(124)}
      <h1 class="text-3xl font-extrabold tracking-tight mt-4 text-slate-900 dark:text-white">
        Sah<span class="text-emerald-600">well</span>
      </h1>
      <p class="text-xs font-bold text-slate-600 dark:text-slate-300 mt-1.5">
        ${escapeHTML(t('splashTagline'))}
      </p>
      <div class="mt-10 flex items-center gap-2 text-xs font-extrabold text-emerald-700 dark:text-emerald-400">
        <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 pulse-ring"></span>
        <span>${escapeHTML(state.isBooting ? t('splashConnecting') : t('splashTapContinue'))}</span>
      </div>
    </div>
  `;
  clearTimeout(splashAutoTimer);
  if (!state.isBooting) {
    const splashDelayMs = hasSeenOnboarding() ? 600 : 1400;
    splashAutoTimer = setTimeout(() => {
      if (state.screen === 'splash') finishSplash();
    }, splashDelayMs);
  }
}

function renderAuthTopBar(leftHtml = '') {
  const langs = [
    { code: 'en', label: 'EN' },
    { code: 'hi', label: 'हिन्दी' },
    { code: 'pa', label: 'ਪੰਜਾਬੀ' }
  ];
  const isDark = state.theme === 'dark';

  return `
    <header class="w-full max-w-xl mx-auto flex flex-wrap items-center justify-between gap-2 pb-2 shrink-0">
      <div class="flex items-center min-w-0">${leftHtml}</div>
      <div class="flex items-center gap-1.5 ml-auto">
        <div class="inline-flex items-center p-0.5 rounded-full bg-white/90 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-xs" role="group" aria-label="${escapeHTML(t('language'))}">
          ${langs
            .map(
              (l) => `
            <button type="button" onclick="setAppLanguage('${l.code}')" class="px-2 py-1 rounded-full text-[11px] font-bold transition-colors ${
              state.language === l.code
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }" aria-pressed="${state.language === l.code ? 'true' : 'false'}">
              ${l.label}
            </button>
          `
            )
            .join('')}
        </div>
        <button type="button" onclick="toggleTheme()" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/90 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-200 hover:border-emerald-400 dark:hover:border-emerald-500 shadow-xs transition" aria-label="${escapeHTML(t('darkMode'))}" title="${escapeHTML(t('darkMode'))}">
          <span>${isDark ? '☀️' : '🌙'}</span>
          <span class="hidden sm:inline">${escapeHTML(isDark ? t('themeLight') : t('themeDark'))}</span>
        </button>
      </div>
    </header>
  `;
}

function renderOnboarding(root) {
  const slides = [
    {
      badge: t('onb1Badge'),
      emoji: '🍲💧',
      title: t('onb1Title'),
      desc: t('onb1Desc')
    },
    {
      badge: t('onb2Badge'),
      emoji: '🌱🤝',
      title: t('onb2Title'),
      desc: t('onb2Desc')
    },
    {
      badge: t('onb3Badge'),
      emoji: '🧘📊',
      title: t('onb3Title'),
      desc: t('onb3Desc')
    }
  ];
  const step = Math.min(2, Math.max(0, state.onboardingStep));
  const cur = slides[step];
  const isLast = step === 2;

  const brandPill = `
    <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/90 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700 shadow-xs">
      ${getSahwellLogoSVG(20)}
      <span class="text-xs font-extrabold tracking-tight text-slate-800 dark:text-slate-100">Sahwell</span>
    </div>
  `;

  root.innerHTML = `
    <div class="flex-1 flex flex-col p-4 sm:p-6 bg-gradient-to-b from-emerald-50/60 via-[#FAF9F6] to-[#FAF9F6] dark:from-emerald-950/20 dark:via-slate-900 dark:to-slate-900 animate-fade-in overflow-y-auto no-scrollbar">
      ${renderAuthTopBar(brandPill)}

      <div class="w-full max-w-md mx-auto flex-1 flex flex-col justify-between py-2">
        <div class="flex items-center justify-between gap-2 pt-1">
          <span class="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-200 text-[10px] font-extrabold tracking-wider">${escapeHTML(cur.badge)}</span>
          <button type="button" onclick="skipOnboarding()" class="text-xs font-extrabold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-2.5 py-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition">${escapeHTML(t('onboardingSkip'))}</button>
        </div>

        <div class="text-center space-y-4 my-auto px-2 py-6">
          <div class="w-28 h-28 mx-auto rounded-3xl bg-white dark:bg-slate-800 border border-emerald-100 dark:border-slate-700 flex items-center justify-center text-4xl shadow-sm">
            ${cur.emoji}
          </div>
          <h2 class="text-2xl font-extrabold leading-snug text-slate-900 dark:text-white">${escapeHTML(cur.title)}</h2>
          <p class="text-xs sm:text-[13px] font-medium text-slate-600 dark:text-slate-300 leading-relaxed max-w-xs mx-auto">${escapeHTML(cur.desc)}</p>
        </div>

        <div class="space-y-4 pb-1">
          <div class="flex justify-center gap-2">
            ${[0, 1, 2]
              .map(
                (i) => `
              <button type="button" onclick="state.onboardingStep=${i}; render();" aria-label="Slide ${i + 1}" class="h-2 rounded-full transition-all duration-300 ${i === step ? 'w-6 bg-emerald-600' : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'}"></button>
            `
              )
              .join('')}
          </div>

          <div class="flex gap-2.5">
            ${step > 0 ? `<button type="button" onclick="state.onboardingStep--; render();" class="flex-1 py-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-extrabold transition">${escapeHTML(t('onboardingBack'))}</button>` : ''}
            <button type="button" onclick="${isLast ? 'skipOnboarding()' : 'state.onboardingStep++; render();'}" class="flex-[2] py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-lg shadow-emerald-600/20 transition">
              ${escapeHTML(isLast ? t('onboardingDone') : t('onboardingNext'))}
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function skipOnboarding() {
  markOnboardingSeen();
  state.onboardingStep = 0;
  state.loginError = '';
  state.screen = state.isLoggedIn ? 'main' : 'login';
  render();
}

function openOnboardingTour() {
  state.onboardingStep = 0;
  state.loginError = '';
  state.screen = 'onboarding';
  render();
}

function renderLogin(root) {
  const hasRealGoogle = Boolean(state.authConfig && state.authConfig.googleClientId);
  const tourBtn = `
    <button type="button" onclick="openOnboardingTour()" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-200 hover:border-emerald-400 dark:hover:border-emerald-500 shadow-xs transition">
      <span>✨</span>
      <span>${escapeHTML(t('quickTour'))}</span>
    </button>
  `;

  root.innerHTML = `
    <div class="flex-1 flex flex-col p-4 sm:p-6 bg-gradient-to-b from-emerald-50/75 via-[#FAF9F6] to-[#FAF9F6] dark:from-emerald-950/30 dark:via-slate-900 dark:to-slate-900 animate-fade-in overflow-y-auto no-scrollbar">
      ${renderAuthTopBar(tourBtn)}

      <div class="w-full max-w-md mx-auto flex-1 flex flex-col justify-between py-2">
        <div class="text-center mt-2 sm:mt-4">
          <div class="inline-flex items-center justify-center w-24 h-24 rounded-3xl bg-white/95 dark:bg-slate-800/90 border border-emerald-100 dark:border-emerald-900/50 shadow-sm">
            ${getSahwellLogoSVG(74)}
          </div>
          <h1 class="text-2xl sm:text-3xl font-extrabold tracking-tight mt-3 text-slate-900 dark:text-white">SAHWELL</h1>
          <p class="text-xs sm:text-[13px] font-semibold text-slate-600 dark:text-slate-300 mt-1">${escapeHTML(t('loginBrandTagline'))}</p>

          <div class="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mt-3.5">
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-200 shadow-xs">
              <span>📍</span><span>${escapeHTML(t('chipLocalHelp'))}</span>
            </span>
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-200 shadow-xs">
              <span>🌱</span><span>${escapeHTML(t('chipCommunityTips'))}</span>
            </span>
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/95 dark:bg-slate-800/90 border border-slate-200/90 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-200 shadow-xs">
              <span>🧘</span><span>${escapeHTML(t('chipWellnessLevels'))}</span>
            </span>
          </div>
        </div>

        <div class="bg-white dark:bg-slate-800/95 rounded-3xl p-5 sm:p-6 shadow-lg shadow-emerald-950/5 dark:shadow-black/30 border border-slate-200/80 dark:border-slate-700 text-center space-y-4 my-4">
          <span class="inline-block px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-200 text-[10px] font-extrabold tracking-wider">
            ${escapeHTML(t('googleSignIn'))}
          </span>
          <h2 class="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">${escapeHTML(t('loginWelcome'))}</h2>
          <p class="text-xs sm:text-[13px] font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
            ${escapeHTML(t('loginDesc'))}
          </p>

          ${
            state.isSigningIn
              ? `
            <div class="py-4 px-4 rounded-2xl bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-200/80 dark:border-emerald-800/60 flex flex-col items-center gap-2.5 animate-fade-in" role="status" aria-live="polite">
              <div class="w-8 h-8 rounded-full border-[3px] border-emerald-200 dark:border-emerald-800 border-t-emerald-600 dark:border-t-emerald-400 animate-spin"></div>
              <p class="text-xs font-extrabold text-emerald-900 dark:text-emerald-200">${escapeHTML(t('signingInTitle'))}</p>
              <p class="text-[11px] font-medium text-slate-600 dark:text-slate-300">${escapeHTML(t('signingInHint'))}</p>
            </div>
          `
              : hasRealGoogle
                ? `
            ${
              state.loginError
                ? `
              <div class="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-800 text-left space-y-1 animate-fade-in" role="alert">
                <div class="flex items-start justify-between gap-2">
                  <p class="text-xs font-extrabold text-rose-800 dark:text-rose-200">⚠️ ${escapeHTML(t('signInFailedTitle'))}</p>
                  <button type="button" onclick="state.loginError=''; render();" class="text-[11px] font-bold text-rose-700 dark:text-rose-300 hover:underline shrink-0" aria-label="Dismiss">✕</button>
                </div>
                <p class="text-[11px] font-medium text-rose-700 dark:text-rose-300 leading-snug">${escapeHTML(state.loginError)}</p>
                <p class="text-[11px] font-semibold text-slate-600 dark:text-slate-300">${escapeHTML(t('signInRetryHint'))}</p>
              </div>
            `
                : ''
            }
            <div id="gsiButtonContainer" class="flex justify-center items-center min-h-[52px] py-1">
              <div class="h-[44px] w-[280px] rounded-full animate-pulse gsi-shimmer-sheen bg-slate-200 dark:bg-slate-700 border border-slate-300/70 dark:border-slate-600 flex items-center justify-center gap-2.5 px-4" aria-hidden="true">
                <span class="w-4 h-4 rounded-full bg-slate-300 dark:bg-slate-600"></span>
                <span class="h-3 w-36 rounded-full bg-slate-300 dark:bg-slate-600"></span>
              </div>
            </div>
          `
                : state.authConfig && state.authConfig.loadError
                  ? `
            <div class="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 space-y-2 text-center">
              <div class="text-xl">⚠️</div>
              <p class="text-xs font-extrabold text-rose-800 dark:text-rose-200">${escapeHTML(t('authServerUnavailableTitle'))}</p>
              <p class="text-[11px] font-medium text-rose-700 dark:text-rose-300 leading-relaxed">${escapeHTML(t('authServerUnavailableHint'))}</p>
              <p class="text-[10px] font-semibold text-rose-600 dark:text-rose-400">${escapeHTML(state.authConfig.loadError)}</p>
              <button type="button" onclick="retryAuthConfigLoad()" class="mt-1 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition">
                ${escapeHTML(t('retryConnection'))}
              </button>
            </div>
          `
                  : `
            <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-700 space-y-1.5 text-center">
              <div class="text-xl">🔐</div>
              <p class="text-xs font-extrabold text-slate-800 dark:text-slate-100">${escapeHTML(t('googleNotConfiguredTitle'))}</p>
              <p class="text-[11px] font-medium text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHTML(t('googleNotConfiguredHint'))}</p>
            </div>
          `
          }
        </div>

        <p class="text-center text-[11px] font-semibold text-slate-600 dark:text-slate-300 pb-1">
          ${escapeHTML(t('loginPrivacyFooter'))}
        </p>
      </div>
    </div>
  `;

  if (hasRealGoogle && !state.isSigningIn) {
    initGoogleIdentityButton();
  }
}

let gsiScriptPromise = null;

function preloadGoogleIdentityScript() {
  const clientId = state.authConfig && state.authConfig.googleClientId;
  if (!clientId) return Promise.resolve(false);
  if (window.google && window.google.accounts && window.google.accounts.id) {
    state.gsiLoadError = false;
    return Promise.resolve(true);
  }
  if (gsiScriptPromise && !state.gsiLoadError) {
    return gsiScriptPromise;
  }

  state.gsiLoadError = false;
  const existing = document.getElementById('gsiClientScript');
  if (existing && existing.dataset.failed === 'true') {
    existing.remove();
  }

  gsiScriptPromise = new Promise((resolve) => {
    const current = document.getElementById('gsiClientScript');
    if (current) {
      if (window.google && window.google.accounts && window.google.accounts.id) {
        state.gsiLoadError = false;
        resolve(true);
        return;
      }
      current.addEventListener(
        'load',
        () => {
          state.gsiLoadError = false;
          resolve(true);
        },
        { once: true }
      );
      current.addEventListener(
        'error',
        () => {
          current.dataset.failed = 'true';
          state.gsiLoadError = true;
          gsiScriptPromise = null;
          resolve(false);
        },
        { once: true }
      );
      return;
    }

    const s = document.createElement('script');
    s.id = 'gsiClientScript';
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true;
    s.defer = true;
    s.onload = () => {
      state.gsiLoadError = false;
      resolve(true);
    };
    s.onerror = () => {
      s.dataset.failed = 'true';
      state.gsiLoadError = true;
      gsiScriptPromise = null;
      resolve(false);
    };
    document.head.appendChild(s);
  });

  return gsiScriptPromise;
}

function retryGoogleScriptLoad() {
  state.gsiLoadError = false;
  gsiScriptPromise = null;
  const existing = document.getElementById('gsiClientScript');
  if (existing) existing.remove();
  render();
}

function initGoogleIdentityButton() {
  const clientId = state.authConfig && state.authConfig.googleClientId;
  if (!clientId || state.isSigningIn) return;

  const renderBtn = () => {
    if (state.screen !== 'login' || state.isSigningIn) return;
    const target = document.getElementById('gsiButtonContainer');
    if (!target || !window.google || !window.google.accounts || !window.google.accounts.id) return;

    target.innerHTML = '';
    window.google.accounts.id.initialize({
      client_id: clientId,
      ux_mode: 'popup',
      callback: async (response) => {
        if (!response || !response.credential) {
          state.isSigningIn = false;
          state.loginError = t('signInRetryHint');
          render();
          showToast(state.loginError, 'error');
          return;
        }
        state.isSigningIn = true;
        state.loginError = '';
        render();
        try {
          const payload = await apiRequest('/api/auth/google', {
            method: 'POST',
            body: { idToken: response.credential }
          });
          state.isSigningIn = false;
          state.loginError = '';
          state.isLoggedIn = true;
          state.screen = 'main';
          state.activeTab = 'home';
          hydrateFromServer(payload);
          startLiveSync();
          if (state.userCoords.lat !== null && state.userCoords.lng !== null) {
            syncResolvedCoords(state.userCoords.lat, state.userCoords.lng);
          } else {
            requestBrowserLocation(syncResolvedCoords);
          }
          render();
          showToast(t('welcomeToast'));
        } catch (err) {
          state.isSigningIn = false;
          state.loginError = (err && err.message) || t('signInRetryHint');
          render();
          showToast(state.loginError, 'error');
        }
      }
    });
    window.google.accounts.id.renderButton(target, {
      theme: state.theme === 'dark' ? 'filled_black' : 'outline',
      size: 'large',
      shape: 'pill',
      width: 280
    });
  };

  if (window.google && window.google.accounts && window.google.accounts.id) {
    renderBtn();
    return;
  }

  preloadGoogleIdentityScript().then((loaded) => {
    if (loaded) {
      renderBtn();
    } else {
      const target = document.getElementById('gsiButtonContainer');
      if (target && state.screen === 'login' && !state.isSigningIn) {
        target.innerHTML = `
          <div class="w-full max-w-[300px] p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 space-y-2 text-center">
            <p class="text-xs font-semibold text-rose-700 dark:text-rose-300">${escapeHTML(t('gsiLoadError'))}</p>
            <button type="button" onclick="retryGoogleScriptLoad()" class="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition">
              ${escapeHTML(t('gsiRetryBtn'))}
            </button>
          </div>
        `;
      }
    }
  });
}

/* =========================================================================
   6. MAIN APP SHELL (Header, Scroll Area & Bottom Navigation Bar)
   ========================================================================= */
function renderMainApp(root) {
  root.innerHTML = `
    <header class="px-4 py-3 bg-[#FAF9F6] dark:bg-slate-900 border-b border-slate-200/70 dark:border-slate-800 flex items-center justify-between shrink-0">
      <button onclick="openDrawer()" class="p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-200 shadow-xs active:scale-95 transition" aria-label="Open Menu">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><path stroke-linecap="round" d="M4 6h16M4 12h12M4 18h16"/></svg>
      </button>

      <button onclick="state.activeTab='home'; state.homeSubTab='feed'; render();" class="flex items-center gap-2">
        ${getSahwellLogoSVG(28)}
        <span class="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">${t('appName')}</span>
      </button>

      <div class="flex items-center gap-2">
        <button id="headerSyncBtn" type="button" onclick="refreshDataFromServer(false)" ${state.isSyncing ? 'disabled' : ''} class="w-9 h-9 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-300 hover:border-emerald-300 dark:hover:border-emerald-700 shadow-xs active:scale-95 transition flex items-center justify-center disabled:opacity-70" title="${escapeHTML(t('syncTooltip'))}" aria-label="${escapeHTML(t('syncTooltip'))}">
          <svg id="headerSyncIcon" class="w-4 h-4 ${state.isSyncing ? 'animate-spin text-emerald-600 dark:text-emerald-400' : ''}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
            <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
            <path d="M16 16h5v5" />
          </svg>
        </button>
        <button type="button" onclick="state.activeTab='home'; state.homeSubTab='map'; render();" class="inline-flex items-center gap-1 h-9 px-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100/70 dark:hover:bg-emerald-900/50 text-xs font-extrabold active:scale-95 transition">
          <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span>${state.radiusKm} ${t('km')}</span>
        </button>
      </div>
    </header>

    <main id="tabContent" class="flex-1 overflow-y-auto no-scrollbar pb-24"></main>

    <nav class="absolute bottom-0 left-0 right-0 h-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-t border-slate-200/80 dark:border-slate-800 px-3 pb-2 flex items-center justify-around z-30">
      <button onclick="state.activeTab='home'; render();" class="flex flex-col items-center justify-center gap-0.5 w-16 ${state.activeTab === 'home' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}">
        <span class="text-xl">🏠</span>
        <span class="text-[11px] font-extrabold">${t('home')}</span>
      </button>

      <button onclick="openCreatePostModal()" class="w-14 h-14 -mt-6 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-white text-2xl font-extrabold shadow-lg border-4 border-[#FAF9F6] dark:border-slate-900 flex items-center justify-center active:scale-90 transition" title="Create Post">
        +
      </button>

      <button onclick="state.activeTab='community'; render();" class="flex flex-col items-center justify-center gap-0.5 w-16 ${state.activeTab === 'community' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}">
        <span class="text-xl">🤝</span>
        <span class="text-[11px] font-extrabold">${t('community')}</span>
      </button>

      <button onclick="state.activeTab='levels'; render();" class="flex flex-col items-center justify-center gap-0.5 w-16 ${state.activeTab === 'levels' ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'}">
        <span class="text-xl">📊</span>
        <span class="text-[11px] font-extrabold">${t('levels')}</span>
      </button>
    </nav>
  `;

  const tabContainer = document.getElementById('tabContent');
  if (state.activeTab === 'home') {
    renderHomeTab(tabContainer);
  } else if (state.activeTab === 'community') {
    renderCommunityTab(tabContainer, false);
  } else if (state.activeTab === 'levels') {
    renderLevelsTab(tabContainer);
  }
}

/* =========================================================================
   7. HOME TAB (24h Nearby Feed + 10 km Radar Map + Community Preview)
   ========================================================================= */
function renderHomeTab(container) {
  const subTabs = [
    { id: 'feed', label: '🔥 ' + t('feed') },
    { id: 'map', label: `🗺️ ${state.radiusKm} ${t('mapSuffix')}` },
    { id: 'community', label: '🌱 ' + t('community') }
  ];
  container.innerHTML = `
    <div class="p-4 space-y-4 animate-fade-in">
      <div class="grid grid-cols-3 p-1 rounded-2xl bg-slate-200/70 dark:bg-slate-800 gap-1">
        ${subTabs
          .map(
            (tab) => `
          <button onclick="state.homeSubTab='${tab.id}'; render();" class="py-2 px-2 rounded-xl text-[11px] font-extrabold transition ${state.homeSubTab === tab.id ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs' : 'text-slate-500 dark:text-slate-400'}">
            ${tab.label}
          </button>
        `
          )
          .join('')}
      </div>

      <div id="homeSubContent"></div>
    </div>
  `;

  const subBox = document.getElementById('homeSubContent');
  if (state.homeSubTab === 'feed') {
    renderFeedView(subBox);
  } else if (state.homeSubTab === 'map') {
    renderMapView(subBox);
  } else {
    renderCommunityTab(subBox, true);
  }
}

function renderFeedView(container) {
  const cats = ['All', 'Food', 'Water', 'Health', 'Tools', 'Ride', 'Education', 'Lift', 'Others'];
  const visible = state.feedPosts.filter((p) => {
    if (state.blockedUsers.includes(p.author)) return false;
    if (p.distance !== null && p.distance !== undefined && p.distance > state.radiusKm) return false;
    if (state.feedFilter !== 'All' && p.category !== state.feedFilter) return false;
    return true;
  });

  container.innerHTML = `
    <div class="flex gap-2 overflow-x-auto no-scrollbar pb-1">
      ${cats
        .map(
          (c) => `
        <button onclick="state.feedFilter='${c}'; render();" class="px-3.5 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap border transition ${state.feedFilter === c ? 'bg-slate-900 dark:bg-emerald-600 text-white border-transparent' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'}">
          ${c === 'All' ? t('allNearby') : `${getCategoryBadge(c).icon} ${tCategory(c)}`}
        </button>
      `
        )
        .join('')}
    </div>

    <div class="space-y-3 mt-2">
      ${
        visible.length === 0
          ? `
        <div class="bg-white dark:bg-slate-800 rounded-3xl p-8 text-center border border-slate-100 dark:border-slate-700 space-y-2">
          <div class="text-3xl">🌿</div>
          <p class="text-sm font-extrabold text-slate-800 dark:text-slate-100">${t('emptyFeedTitle')}</p>
          <p class="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">${t('emptyFeedHint').replace('{radius}', state.radiusKm)}</p>
        </div>
      `
          : visible
              .map((post) => {
                const badge = getCategoryBadge(post.category);
                const isNeed = post.type === 'NEED';
                const rem = getRemaining24h(post.createdAt);
                const hasDistance = post.distance !== null && post.distance !== undefined;
                const distLabel = hasDistance ? `${post.distance} ${t('kmAway')}` : t('locationNotShared');
                const replyWord = post.replies.length === 1 ? t('replySingular') : t('replyPlural');
                return `
          <article class="bg-white dark:bg-slate-800 rounded-3xl p-4 shadow-sm border border-slate-100 dark:border-slate-700 space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <span class="px-2.5 py-1 rounded-full text-[10px] font-extrabold ${isNeed ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'}">
                ${isNeed ? '🆘 NEED' : '💚 GIVE HELP'} • ${badge.icon} ${escapeHTML(tCategory(post.category))}
              </span>
              <span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-700 ${rem === 'Expired' ? 'text-rose-500' : 'text-slate-500 dark:text-slate-300'}">
                ⏱ ${rem === 'Expired' ? t('expired') : `${t('valid24h')} • ${rem}`}
              </span>
            </div>

            <h3 class="text-[15px] font-extrabold leading-snug text-slate-900 dark:text-white">${escapeHTML(post.title)}</h3>
            <p class="text-xs text-slate-500 dark:text-slate-300 leading-relaxed">${escapeHTML(post.reason)}</p>

            ${post.image ? `<img src="${escapeHTML(post.image)}" alt="Post media" class="w-full h-36 object-cover rounded-2xl border border-slate-100 dark:border-slate-700" />` : ''}

            <div class="pt-2 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between gap-2">
              <div class="min-w-0">
                <div class="text-xs font-extrabold text-slate-800 dark:text-slate-100 truncate">${escapeHTML(post.author)}</div>
                <div class="text-[11px] font-semibold text-slate-400">📍 ${distLabel} • ${post.replies.length} ${replyWord}</div>
              </div>
              <div class="flex items-center gap-1.5 shrink-0">
                ${
                  post.isOwner
                    ? `<button onclick="deleteFeedPost('${escapeHTML(post.id)}')" class="px-3 py-2 rounded-full text-xs font-extrabold bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-rose-100 hover:text-rose-700 transition">Resolve ✓</button>`
                    : ''
                }
                <button onclick="openHelpModal('${escapeHTML(post.id)}')" class="px-4 py-2 rounded-full text-xs font-extrabold text-white shadow-sm active:scale-95 transition ${isNeed ? 'bg-rose-600 hover:bg-rose-700' : 'bg-emerald-600 hover:bg-emerald-700'}">
                  ${t('helpNow')}
                </button>
              </div>
            </div>
          </article>
        `;
              })
              .join('')
      }
    </div>
  `;
}

async function deleteFeedPost(postId) {
  try {
    const res = await apiRequest(`/api/feed/${encodeURIComponent(postId)}`, { method: 'DELETE' });
    state.feedPosts = res.feedPosts;
    state.activityLog = res.activityLog;
    render();
    showToast('Post marked resolved and removed ✓', 'info');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function renderMapView(container) {
  const cats = ['All', 'Food', 'Water', 'Health', 'Ride', 'Tools', 'Education', 'Lift', 'Others'];
  const filtered = state.feedPosts.filter((p) => {
    if (state.blockedUsers.includes(p.author)) return false;
    if (p.x === null || p.x === undefined || p.y === null || p.y === undefined || p.distance === null || p.distance === undefined) return false;
    if (p.distance > state.radiusKm) return false;
    if (state.mapFilter !== 'All' && p.category !== state.mapFilter) return false;
    return true;
  });
  const selected = filtered.find((p) => p.id === state.selectedMapPinId) || filtered[0] || null;

  container.innerHTML = `
    <div class="bg-white dark:bg-slate-800 rounded-3xl p-4 shadow-sm border border-slate-100 dark:border-slate-700 space-y-3">
      <div class="flex items-center justify-between">
        <span class="text-xs font-extrabold text-slate-800 dark:text-slate-100">Nearby Radar (${state.radiusKm} ${t('km')})</span>
        <span class="px-2.5 py-1 rounded-full bg-sky-100 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 text-[10px] font-extrabold">
          ${state.locationPrivacy ? `🟢 ${filtered.length} ${t('activePins')}` : `👻 ${t('ghostMode')}`}
        </span>
      </div>

      <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
        ${cats
          .map(
            (c) => `
          <button onclick="state.mapFilter='${c}'; render();" class="px-3 py-1 rounded-full text-[11px] font-extrabold whitespace-nowrap border ${state.mapFilter === c ? 'bg-slate-900 dark:bg-emerald-600 text-white border-transparent' : 'bg-slate-50 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600'}">
            ${c === 'All' ? t('all') : `${getCategoryBadge(c).icon} ${tCategory(c)}`}
          </button>
        `
          )
          .join('')}
      </div>

      <div class="relative w-[290px] h-[290px] mx-auto rounded-full border-4 border-sky-500 bg-gradient-to-br from-emerald-50/70 via-sky-50/50 to-rose-50/50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 overflow-hidden shadow-inner">
        <div class="absolute inset-[46px] rounded-full border border-dashed border-slate-400/40 pointer-events-none"></div>
        <div class="absolute inset-[94px] rounded-full border border-dashed border-slate-400/40 pointer-events-none"></div>

        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10">
          <div class="w-4 h-4 rounded-full bg-sky-600 border-2 border-white shadow"></div>
          <span class="text-[9px] font-extrabold bg-white dark:bg-slate-800 px-1.5 rounded-full mt-0.5 shadow-xs">You</span>
        </div>

        ${filtered
          .map((p) => {
            const badge = getCategoryBadge(p.category);
            const isSel = selected && selected.id === p.id;
            return `
            <button onclick="state.selectedMapPinId='${escapeHTML(p.id)}'; render();" style="left:${p.x}%; top:${p.y}%;" class="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-20 transition-transform ${isSel ? 'scale-115' : 'hover:scale-110'}">
              <div style="background:${badge.pinBg};" class="w-8 h-8 rounded-full text-white flex items-center justify-center text-sm border-2 border-white shadow-md">
                ${badge.icon}
              </div>
              <span class="text-[9px] font-extrabold bg-white/95 dark:bg-slate-800/95 px-1.5 rounded-md mt-0.5 shadow-xs">${p.distance} ${t('km')}</span>
            </button>
          `;
          })
          .join('')}
      </div>

      ${
        selected
          ? `
        <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between gap-2">
          <div class="min-w-0">
            <div class="text-[10px] font-extrabold text-emerald-600">${escapeHTML(selected.type)} • ${selected.distance} ${t('km')}</div>
            <div class="text-xs font-extrabold truncate text-slate-900 dark:text-white">${escapeHTML(selected.title)}</div>
            <div class="text-[11px] text-slate-400">By ${escapeHTML(selected.author)}</div>
          </div>
          <button onclick="openHelpModal('${escapeHTML(selected.id)}')" class="shrink-0 px-3.5 py-2 rounded-full bg-emerald-600 text-white text-xs font-extrabold">
            ${t('helpNow')}
          </button>
        </div>
      `
          : `
        <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700 text-center space-y-1">
          <p class="text-xs font-extrabold text-slate-700 dark:text-slate-200">${t('emptyMapTitle')}</p>
          <p class="text-[11px] text-slate-400 leading-relaxed">${t('emptyMapHint')}</p>
        </div>
      `
      }
    </div>
  `;
}

/* =========================================================================
   8. HELP NOW MODAL (Text Reply + Real Mic / Fallback Voice Note)
   ========================================================================= */
let voiceRecTimer = null;
let voiceRecSecs = 0;
let activeMediaRecorder = null;
let recordedChunks = [];
let isRequestingMic = false;

function openModal(html) {
  const overlay = document.getElementById('modalOverlay');
  const content = document.getElementById('modalContent');
  if (!overlay || !content) return;
  content.innerHTML = html;
  overlay.classList.remove('hidden');
}

function closeModal() {
  clearInterval(voiceRecTimer);
  voiceRecTimer = null;
  voiceRecSecs = 0;
  isRequestingMic = false;
  if (activeMediaRecorder) {
    if (activeMediaRecorder.state !== 'inactive') {
      try {
        activeMediaRecorder.stop();
      } catch {}
    }
    if (activeMediaRecorder._stream) {
      try {
        activeMediaRecorder._stream.getTracks().forEach((tr) => tr.stop());
      } catch {}
    }
  }
  activeMediaRecorder = null;
  recordedChunks = [];
  const overlay = document.getElementById('modalOverlay');
  if (overlay) overlay.classList.add('hidden');
}

function openHelpModal(postId) {
  const post = state.feedPosts.find((p) => p.id === postId);
  if (!post) return;
  const distMeta =
    post.distance !== null && post.distance !== undefined
      ? `${post.distance} ${t('kmAway')}`
      : t('locationNotShared');
  openModal(`
    <div class="p-5 space-y-4 overflow-y-auto">
      <div class="flex items-center justify-between">
        <span class="px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold">24H VALID THREAD</span>
        <button onclick="closeModal()" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-extrabold">✕</button>
      </div>

      <div>
        <h3 class="text-base font-extrabold text-slate-900 dark:text-white">${escapeHTML(post.title)}</h3>
        <p class="text-xs text-slate-500 mt-0.5">Posted by ${escapeHTML(post.author)} • ${distMeta}</p>
      </div>

      <div class="max-h-48 overflow-y-auto space-y-2">
        ${
          post.replies.length === 0
            ? `
          <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 text-center text-xs text-slate-400">
            ${t('emptyReplies')}
          </div>
        `
            : post.replies
                .map(
                  (r) => `
          <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 space-y-1.5">
            <div class="flex justify-between text-[11px] font-extrabold">
              <span>${escapeHTML(r.author)}</span>
              <span class="text-slate-400">${escapeHTML(r.time)}</span>
            </div>
            <div class="text-xs text-slate-700 dark:text-slate-200">${r.isVoice ? `🎙️ <em>${escapeHTML(r.text)}</em>` : escapeHTML(r.text)}</div>
            ${r.audioUrl ? `<audio controls preload="none" src="${escapeHTML(r.audioUrl)}" class="w-full h-8"></audio>` : ''}
          </div>
        `
                )
                .join('')
        }
      </div>

      <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 flex items-center justify-between gap-2">
        <span id="voiceStatusLabel" class="text-xs font-bold text-slate-600 dark:text-slate-300">🎙️ Quick Voice Note</span>
        <button id="voiceRecBtn" onclick="toggleVoiceNote('${escapeHTML(post.id)}')" class="px-3.5 py-1.5 rounded-full bg-slate-900 dark:bg-emerald-600 text-white text-xs font-extrabold">
          Mic
        </button>
      </div>

      <div class="flex gap-2">
        <input id="helpReplyInput" type="text" placeholder="Write how you can help..." onkeydown="if(event.key==='Enter'){event.preventDefault();submitHelpReply('${escapeHTML(post.id)}');}" class="flex-1 px-3.5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold outline-none border border-slate-200 dark:border-slate-700" />
        <button onclick="submitHelpReply('${escapeHTML(post.id)}')" class="px-4 py-2.5 rounded-2xl bg-emerald-600 text-white text-xs font-extrabold">
          ${t('sendHelp')}
        </button>
      </div>
    </div>
  `);
}

async function toggleVoiceNote(postId) {
  const lbl = document.getElementById('voiceStatusLabel');
  const btn = document.getElementById('voiceRecBtn');

  if (isRequestingMic) return;

  if (!voiceRecTimer) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      showToast(t('micUnavailable'), 'error');
      return;
    }

    isRequestingMic = true;
    if (btn) btn.disabled = true;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      recordedChunks = [];
      activeMediaRecorder = recorder;
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) recordedChunks.push(e.data);
      };
      recorder._stream = stream;
      recorder.start();
    } catch {
      activeMediaRecorder = null;
      recordedChunks = [];
      showToast(t('micUnavailable'), 'error');
      if (btn) btn.disabled = false;
      isRequestingMic = false;
      return;
    }

    isRequestingMic = false;
    if (btn) btn.disabled = false;
    voiceRecSecs = 1;
    if (lbl) lbl.textContent = '🔴 Recording... 0:01';
    if (btn) {
      btn.textContent = 'Stop & Send';
      btn.classList.remove('bg-slate-900', 'dark:bg-emerald-600');
      btn.classList.add('bg-rose-600');
    }

    voiceRecTimer = setInterval(() => {
      voiceRecSecs++;
      if (lbl) lbl.textContent = `🔴 Recording... 0:${String(voiceRecSecs).padStart(2, '0')}`;
    }, 1000);
    return;
  }

  const dur = voiceRecSecs;
  clearInterval(voiceRecTimer);
  voiceRecTimer = null;
  voiceRecSecs = 0;

  if (lbl) lbl.textContent = '🎙️ Quick Voice Note';
  if (btn) {
    btn.textContent = 'Mic';
    btn.classList.remove('bg-rose-600');
    btn.classList.add('bg-slate-900', 'dark:bg-emerald-600');
    btn.disabled = true;
  }

  let audioUrl = '';
  try {
    if (activeMediaRecorder && activeMediaRecorder.state !== 'inactive') {
      const rec = activeMediaRecorder;
      activeMediaRecorder = null;
      await new Promise((resolve) => {
        rec.onstop = resolve;
        rec.stop();
      });
      if (rec._stream) rec._stream.getTracks().forEach((tr) => tr.stop());
      if (recordedChunks.length > 0) {
        const blob = new Blob(recordedChunks, { type: rec.mimeType || 'audio/webm' });
        const dataUrl = await blobToDataUrl(blob);
        const up = await apiRequest('/api/uploads', { method: 'POST', body: { dataUrl } });
        audioUrl = up.url || '';
      }
    }
  } catch {
    audioUrl = '';
  } finally {
    recordedChunks = [];
    if (btn) btn.disabled = false;
  }

  if (!audioUrl) {
    showToast(t('micUploadFailed'), 'error');
    return;
  }

  try {
    const res = await apiRequest(`/api/feed/${encodeURIComponent(postId)}/replies`, {
      method: 'POST',
      body: {
        text: `Voice note (0:${String(dur).padStart(2, '0')})`,
        isVoice: true,
        audioUrl,
        durationSec: dur
      }
    });
    state.feedPosts = res.feedPosts;
    state.activityLog = res.activityLog;
    render();
    openHelpModal(postId);
    showToast('Voice note sent! 💚');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function submitHelpReply(postId) {
  const inp = document.getElementById('helpReplyInput');
  const val = inp ? inp.value.trim() : '';
  if (!val) {
    showToast('Please enter a message or use Mic', 'error');
    return;
  }
  try {
    const res = await apiRequest(`/api/feed/${encodeURIComponent(postId)}/replies`, {
      method: 'POST',
      body: { text: val, isVoice: false }
    });
    state.feedPosts = res.feedPosts;
    state.activityLog = res.activityLog;
    render();
    openHelpModal(postId);
    showToast('Help reply sent! 💚');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

/* =========================================================================
   9. CREATE POST MODAL (+ FAB: Need Help / Give Help + 30-Word Limit + Photo)
   ========================================================================= */
let draftPost = { type: 'NEED', category: 'Food', title: '', reason: '', image: '' };

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
}

const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;
const MAX_IMAGE_DIMENSION = 1400;

function getDataUrlByteLength(dataUrl) {
  if (typeof dataUrl !== 'string') return 0;
  const commaIdx = dataUrl.indexOf(',');
  if (commaIdx === -1) return 0;
  const base64 = dataUrl.slice(commaIdx + 1);
  const padding = base64.endsWith('==') ? 2 : base64.endsWith('=') ? 1 : 0;
  return Math.max(0, Math.floor((base64.length * 3) / 4) - padding);
}

function loadImageFromFile(file) {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Could not decode selected image.'));
    };
    img.src = objectUrl;
  });
}

async function prepareImageUploadDataUrl(file) {
  if (!file) throw new Error('No image selected.');
  if (file.type && !file.type.startsWith('image/')) {
    throw new Error('Please choose a valid image file.');
  }

  const mimeLower = (file.type || '').toLowerCase();
  if (mimeLower === 'image/gif' && file.size <= MAX_UPLOAD_BYTES) {
    const gifUrl = await blobToDataUrl(file);
    if (getDataUrlByteLength(gifUrl) <= MAX_UPLOAD_BYTES) {
      return gifUrl;
    }
  }

  const allowedDirect = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
  let img;
  try {
    img = await loadImageFromFile(file);
  } catch {
    if ((allowedDirect.includes(mimeLower) || mimeLower === 'image/gif') && file.size <= MAX_UPLOAD_BYTES) {
      const rawUrl = await blobToDataUrl(file);
      if (getDataUrlByteLength(rawUrl) <= MAX_UPLOAD_BYTES) {
        return rawUrl;
      }
    }
    throw new Error('Image could not be processed or exceeds 4 MB. Please choose a smaller JPG, PNG, or WebP photo.');
  }

  const origW = img.naturalWidth || img.width || 0;
  const origH = img.naturalHeight || img.height || 0;
  if (!origW || !origH) {
    throw new Error('Selected image has invalid dimensions.');
  }

  const maxSide = Math.max(origW, origH);
  if (allowedDirect.includes(mimeLower) && maxSide <= MAX_IMAGE_DIMENSION && file.size <= 350 * 1024) {
    const directUrl = await blobToDataUrl(file);
    if (getDataUrlByteLength(directUrl) <= MAX_UPLOAD_BYTES) {
      return directUrl;
    }
  }

  const scale = maxSide > MAX_IMAGE_DIMENSION ? MAX_IMAGE_DIMENSION / maxSide : 1;
  const targetW = Math.max(1, Math.round(origW * scale));
  const targetH = Math.max(1, Math.round(origH * scale));

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    if (allowedDirect.includes(mimeLower) && file.size <= MAX_UPLOAD_BYTES) {
      const fallbackUrl = await blobToDataUrl(file);
      if (getDataUrlByteLength(fallbackUrl) <= MAX_UPLOAD_BYTES) return fallbackUrl;
    }
    throw new Error('Image is too large (max 4 MB). Please choose a smaller photo.');
  }

  const probeCanvas = document.createElement('canvas');
  probeCanvas.width = 1;
  probeCanvas.height = 1;
  const supportsWebp = probeCanvas.toDataURL('image/webp', 0.8).startsWith('data:image/webp');
  const outMime = supportsWebp && (mimeLower === 'image/png' || mimeLower === 'image/webp') ? 'image/webp' : 'image/jpeg';

  if (outMime === 'image/jpeg') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, targetW, targetH);
  }
  ctx.drawImage(img, 0, 0, targetW, targetH);

  const qualities = [0.82, 0.68, 0.52];
  for (const q of qualities) {
    const candidate = canvas.toDataURL(outMime, q);
    if (getDataUrlByteLength(candidate) <= MAX_UPLOAD_BYTES) {
      return candidate;
    }
  }

  throw new Error('Image is still over 4 MB after compression. Please choose a smaller photo.');
}

async function uploadPreparedPhoto(ev, onUploaded) {
  const input = ev && ev.target;
  const file = input && input.files && input.files[0];
  try {
    if (!file) return;
    const dataUrl = await prepareImageUploadDataUrl(file);
    const up = await apiRequest('/api/uploads', { method: 'POST', body: { dataUrl } });
    onUploaded(up.url);
  } catch (err) {
    showToast((err && err.message) || 'Could not upload photo.', 'error');
  } finally {
    if (input) input.value = '';
  }
}

function openCreatePostModal() {
  const overlay = document.getElementById('modalOverlay');
  const isAlreadyOpen = overlay && !overlay.classList.contains('hidden');
  const prevBody = isAlreadyOpen ? document.getElementById('createPostModalBody') : null;
  const prevScrollTop = prevBody ? prevBody.scrollTop : 0;
  const cats = ['Food', 'Water', 'Health', 'Tools', 'Ride', 'Education', 'Lift', 'Others'];
  const words = draftPost.reason.trim() ? draftPost.reason.trim().split(/\s+/).length : 0;

  openModal(`
    <div class="flex flex-col max-h-full overflow-hidden">
      <div class="px-5 pt-5 pb-3 flex items-center justify-between shrink-0 border-b border-slate-100 dark:border-slate-800">
        <h3 class="text-base font-extrabold text-slate-900 dark:text-white">${t('newPost')}</h3>
        <button onclick="closeModal()" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-extrabold">✕</button>
      </div>

      <div id="createPostModalBody" class="p-5 space-y-3.5 overflow-y-auto flex-1">
        <div class="grid grid-cols-2 gap-2.5">
          ${['NEED', 'GIVE HELP']
            .map((tp) => {
              const active = draftPost.type === tp;
              return `
              <button onclick="draftPost.type='${tp}'; openCreatePostModal();" class="py-2.5 rounded-2xl text-xs font-extrabold border-2 transition ${active ? (tp === 'NEED' ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300' : 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300') : 'border-slate-200 dark:border-slate-700 text-slate-500'}">
                ${tp === 'NEED' ? '🆘 Need Help' : '💚 Give Help'}
              </button>
            `;
            })
            .join('')}
        </div>

        <div>
          <label class="text-[11px] font-extrabold text-slate-400 uppercase block mb-1.5">Category</label>
          <div class="grid grid-cols-4 gap-1.5">
            ${cats
              .map((c) => {
                const active = draftPost.category === c;
                return `
                <button onclick="draftPost.category='${c}'; openCreatePostModal();" class="p-2 rounded-xl border text-[11px] font-extrabold text-center transition ${active ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300' : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'}">
                  <div class="text-base">${getCategoryBadge(c).icon}</div>
                  <div class="truncate">${tCategory(c)}</div>
                </button>
              `;
              })
              .join('')}
          </div>
        </div>

        <input type="text" placeholder="Short title (e.g., Need 2 water cans)" value="${escapeHTML(draftPost.title)}" oninput="draftPost.title=this.value" class="w-full px-3.5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-bold outline-none border border-slate-200 dark:border-slate-700" />

        <div>
          <div class="flex justify-between text-[11px] font-extrabold mb-1">
            <span class="text-slate-400">Reason</span>
            <span id="postWordCount" class="${words >= 30 ? 'text-rose-500' : 'text-emerald-600'}">${words} / 30 words max</span>
          </div>
          <textarea rows="2" placeholder="Explain clearly in 30 words or less..." oninput="handleDraftReason(this)" class="w-full px-3.5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold outline-none border border-slate-200 dark:border-slate-700">${escapeHTML(draftPost.reason)}</textarea>
        </div>

        <div class="space-y-2">
          <div class="flex gap-2">
            <label class="flex-1 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-center cursor-pointer border border-slate-200 dark:border-slate-700">
              📷 + Add Photo
              <input type="file" accept="image/*" class="hidden" onchange="handleDraftPhotoUpload(event)" />
            </label>
            ${draftPost.image ? `<button onclick="draftPost.image=''; openCreatePostModal();" class="px-3 py-2.5 rounded-2xl bg-rose-100 text-rose-700 text-xs font-extrabold">✕</button>` : ''}
          </div>
          ${draftPost.image ? `<img src="${escapeHTML(draftPost.image)}" alt="Preview" class="w-full h-24 object-cover rounded-2xl" />` : ''}
        </div>
      </div>

      <div class="p-4 pt-3 border-t border-slate-100 dark:border-slate-800 shrink-0 bg-white dark:bg-slate-900">
        <button id="submitFeedBtn" onclick="submitNewFeedPost()" class="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold tracking-wide shadow-lg">
          POST TO NEARBY FEED
        </button>
      </div>
    </div>
  `);
  const nextBody = document.getElementById('createPostModalBody');
  if (nextBody && prevScrollTop > 0) {
    nextBody.scrollTop = prevScrollTop;
  }
}

function handleDraftReason(el) {
  const words = el.value.trim() ? el.value.trim().split(/\s+/) : [];
  if (words.length > 30) {
    el.value = words.slice(0, 30).join(' ');
    showToast('30 words max limit reached', 'info');
  }
  draftPost.reason = el.value;
  const cnt = document.getElementById('postWordCount');
  const len = el.value.trim() ? el.value.trim().split(/\s+/).length : 0;
  if (cnt) cnt.textContent = `${len} / 30 words max`;
}

async function handleDraftPhotoUpload(ev) {
  await uploadPreparedPhoto(ev, (url) => {
    draftPost.image = url;
    openCreatePostModal();
    showToast('Photo uploaded 📷', 'info');
  });
}

async function submitNewFeedPost() {
  if (!draftPost.title.trim() || !draftPost.reason.trim()) {
    showToast('Please enter a title and reason', 'error');
    return;
  }
  const btn = document.getElementById('submitFeedBtn');
  if (btn) btn.disabled = true;
  try {
    const body = {
      type: draftPost.type,
      category: draftPost.category,
      title: draftPost.title.trim(),
      reason: draftPost.reason.trim(),
      image: draftPost.image
    };
    if (state.userCoords && Number.isFinite(state.userCoords.lat) && Number.isFinite(state.userCoords.lng)) {
      body.lat = state.userCoords.lat;
      body.lng = state.userCoords.lng;
    }
    const res = await apiRequest(appendCoordsQuery('/api/feed'), {
      method: 'POST',
      body
    });
    state.feedPosts = res.feedPosts;
    state.activityLog = res.activityLog;
    draftPost = { type: 'NEED', category: 'Food', title: '', reason: '', image: '' };
    state.activeTab = 'home';
    state.homeSubTab = 'feed';
    closeModal();
    render();
    showToast('Posted live to Nearby Feed! 🌱');
  } catch (err) {
    showToast(err.message, 'error');
  } finally {
    if (btn) btn.disabled = false;
  }
}

/* =========================================================================
   10. COMMUNITY TAB (Tips, Media Upload, Thanks, Comments & Repost)
   ========================================================================= */
let draftCommunity = { title: '', text: '', category: 'Tips & Tricks (Grow Plants)', image: '' };

function renderCommunityTab(container, isEmbedded = false) {
  const cats = ['All', 'Tips & Tricks (Grow Plants)', 'Knowledge & Experience'];
  const filtered = state.communityPosts.filter((c) => {
    if (state.blockedUsers.includes(c.author)) return false;
    if (state.communityFilter !== 'All' && c.category !== state.communityFilter) return false;
    return true;
  });

  container.innerHTML = `
    <div class="${isEmbedded ? 'space-y-3' : 'p-4 space-y-4 animate-fade-in'}">
      <div class="bg-white dark:bg-slate-800 rounded-3xl p-4 shadow-sm border border-slate-100 dark:border-slate-700 space-y-2.5">
        <div class="text-xs font-extrabold text-slate-800 dark:text-slate-100">${t('shareTipHeading')}</div>
        <input id="commTitleInp" type="text" value="${escapeHTML(draftCommunity.title)}" oninput="draftCommunity.title=this.value" placeholder="${t('shareTipTitlePh')}" class="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 text-xs font-bold outline-none border border-slate-200 dark:border-slate-700" />
        <textarea id="commTextInp" rows="2" oninput="draftCommunity.text=this.value" placeholder="${t('shareTipTextPh')}" class="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 text-xs font-semibold outline-none border border-slate-200 dark:border-slate-700">${escapeHTML(draftCommunity.text)}</textarea>

        <div class="flex gap-2">
          <label class="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-[11px] font-extrabold cursor-pointer">
            📷 + Add Photo
            <input type="file" accept="image/*" class="hidden" onchange="handleCommPhotoUpload(event)" />
          </label>
          ${draftCommunity.image ? `<button onclick="draftCommunity.image=''; render();" class="px-2.5 py-1.5 rounded-xl bg-rose-100 text-rose-700 text-[11px] font-extrabold">✕</button>` : ''}
        </div>
        ${draftCommunity.image ? `<img src="${escapeHTML(draftCommunity.image)}" alt="Preview" class="w-full h-28 object-cover rounded-2xl" />` : ''}

        <div class="flex gap-2">
          <select id="commCatSel" onchange="draftCommunity.category=this.value" class="flex-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 text-[11px] font-extrabold border border-slate-200 dark:border-slate-700">
            <option value="Tips & Tricks (Grow Plants)" ${draftCommunity.category === 'Tips & Tricks (Grow Plants)' ? 'selected' : ''}>🌱 Tips & Tricks (Grow Plants)</option>
            <option value="Knowledge & Experience" ${draftCommunity.category === 'Knowledge & Experience' ? 'selected' : ''}>💡 Knowledge & Experience</option>
          </select>
          <button onclick="publishCommunityTip()" class="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold">
            ${t('sharePost')}
          </button>
        </div>
      </div>

      <div class="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        ${cats
          .map(
            (c) => `
          <button onclick="state.communityFilter='${c}'; render();" class="px-3.5 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap border ${state.communityFilter === c ? 'bg-slate-900 dark:bg-emerald-600 text-white border-transparent' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'}">
            ${c === 'All' ? t('allTopics') : c}
          </button>
        `
          )
          .join('')}
      </div>

      <div class="space-y-3">
        ${
          filtered.length === 0
            ? `
          <div class="bg-white dark:bg-slate-800 rounded-3xl p-8 text-center border border-slate-100 dark:border-slate-700 space-y-2">
            <div class="text-3xl">🌱</div>
            <p class="text-sm font-extrabold text-slate-800 dark:text-slate-100">${t('emptyCommunityTitle')}</p>
            <p class="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">${t('emptyCommunityHint')}</p>
          </div>
        `
            : filtered
                .map(
                  (post) => `
          <article class="bg-white dark:bg-slate-800 rounded-3xl p-4 shadow-sm border border-slate-100 dark:border-slate-700 space-y-2.5">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2.5">
                <div class="w-8 h-8 rounded-full ${post.avatarColor || 'bg-emerald-600'} text-white text-xs font-extrabold flex items-center justify-center">
                  ${escapeHTML((post.author || '?').charAt(0))}
                </div>
                <div>
                  <div class="text-xs font-extrabold text-slate-900 dark:text-white">${escapeHTML(post.author)}</div>
                  <div class="text-[10px] font-semibold text-slate-400">${escapeHTML(post.timeAgo)} • ${escapeHTML(post.category)}</div>
                </div>
              </div>
              ${
                post.isOwner
                  ? `<button onclick="deleteCommunityPost('${escapeHTML(post.id)}')" class="text-[11px] font-bold text-slate-400 hover:text-rose-500">🗑️ Delete</button>`
                  : `<button onclick="openReportConfirmModal('${escapeHTML(post.id)}')" class="text-[11px] font-bold text-slate-400 hover:text-rose-500">🚩 Report</button>`
              }
            </div>

            <h3 class="text-sm font-extrabold text-slate-900 dark:text-white">${escapeHTML(post.title)}</h3>
            <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHTML(post.text)}</p>

            ${post.image ? `<img src="${escapeHTML(post.image)}" alt="Community" class="w-full h-36 object-cover rounded-2xl" />` : ''}

            <div class="pt-2 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between gap-1.5">
              <button onclick="toggleCommThanks('${escapeHTML(post.id)}')" class="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-[11px] font-extrabold ${post.thanked ? 'text-rose-600' : ''}">
                🙏 Thanks (${post.thanks})
              </button>
              <button onclick="openCommCommentsModal('${escapeHTML(post.id)}')" class="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-[11px] font-extrabold">
                💬 Comment (${post.comments.length})
              </button>
              <button onclick="toggleCommRepost('${escapeHTML(post.id)}')" class="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-[11px] font-extrabold ${post.reposted ? 'text-emerald-600' : ''}">
                🔁 Repost (${post.reposts})
              </button>
            </div>
          </article>
        `
                )
                .join('')
        }
      </div>
    </div>
  `;
}

async function handleCommPhotoUpload(ev) {
  await uploadPreparedPhoto(ev, (url) => {
    draftCommunity.image = url;
    render();
    showToast('Photo attached 📷', 'info');
  });
}

async function publishCommunityTip() {
  const title = draftCommunity.title.trim();
  const text = draftCommunity.text.trim();
  const cat = draftCommunity.category || 'Tips & Tricks (Grow Plants)';
  if (!title || !text) {
    showToast('Please enter both title and experience', 'error');
    return;
  }
  try {
    const res = await apiRequest('/api/community', {
      method: 'POST',
      body: { title, text, category: cat, image: draftCommunity.image }
    });
    state.communityPosts = res.communityPosts;
    state.activityLog = res.activityLog;
    draftCommunity = { title: '', text: '', category: 'Tips & Tricks (Grow Plants)', image: '' };
    render();
    showToast('Shared with Community! 🌱');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function deleteCommunityPost(id) {
  try {
    const res = await apiRequest(`/api/community/${encodeURIComponent(id)}`, { method: 'DELETE' });
    state.communityPosts = res.communityPosts;
    state.activityLog = res.activityLog;
    render();
    showToast('Community post deleted', 'info');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function openReportConfirmModal(id) {
  const post = state.communityPosts.find((p) => p.id === id);
  if (!post) return;
  openModal(`
    <div class="p-5 space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-extrabold text-slate-900 dark:text-white">🚩 Report & Block User?</h3>
        <button onclick="closeModal()" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-extrabold">✕</button>
      </div>
      <p class="text-xs text-slate-500 dark:text-slate-300 leading-relaxed">
        Reporting this post will block <strong>${escapeHTML(post.author)}</strong> and hide their posts from your Nearby Feed and Community. You can unblock them anytime from the Menu.
      </p>
      <div class="flex gap-2">
        <button onclick="closeModal()" class="flex-1 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-extrabold">Cancel</button>
        <button onclick="reportCommunityPost('${escapeHTML(post.id)}')" class="flex-1 py-3 rounded-2xl bg-rose-600 text-white text-xs font-extrabold">Report & Block</button>
      </div>
    </div>
  `);
}

async function toggleCommThanks(id) {
  try {
    const res = await apiRequest(`/api/community/${encodeURIComponent(id)}/thanks`, { method: 'POST' });
    state.communityPosts = res.communityPosts;
    render();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function toggleCommRepost(id) {
  try {
    const res = await apiRequest(`/api/community/${encodeURIComponent(id)}/repost`, { method: 'POST' });
    state.communityPosts = res.communityPosts;
    render();
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function reportCommunityPost(id) {
  try {
    const res = await apiRequest(`/api/community/${encodeURIComponent(id)}/report`, { method: 'POST' });
    state.blockedUsers = res.blockedUsers;
    state.communityPosts = res.communityPosts;
    state.feedPosts = res.feedPosts;
    closeModal();
    render();
    showToast('User reported and blocked', 'info');
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function openCommCommentsModal(id) {
  const post = state.communityPosts.find((p) => p.id === id);
  if (!post) return;
  openModal(`
    <div class="p-5 space-y-3">
      <div class="flex items-center justify-between">
        <h3 class="text-sm font-extrabold">${t('commentsTitle')} (${post.comments.length})</h3>
        <button onclick="closeModal()" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-extrabold">✕</button>
      </div>
      <div class="max-h-48 overflow-y-auto space-y-2">
        ${
          post.comments.length === 0
            ? `<p class="text-xs text-slate-400 text-center py-3">${t('emptyComments')}</p>`
            : post.comments
                .map(
                  (c) => `
          <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800">
            <div class="flex justify-between text-[11px] font-extrabold">
              <span>${escapeHTML(c.author)}</span>
              <span class="text-slate-400 font-semibold">${escapeHTML(c.time || '')}</span>
            </div>
            <div class="text-xs text-slate-600 dark:text-slate-300">${escapeHTML(c.text)}</div>
          </div>
        `
                )
                .join('')
        }
      </div>
      <div class="flex gap-2">
        <input id="commCommentInp" type="text" placeholder="Add a comment..." onkeydown="if(event.key==='Enter'){event.preventDefault();addCommComment('${escapeHTML(post.id)}');}" class="flex-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold outline-none" />
        <button onclick="addCommComment('${escapeHTML(post.id)}')" class="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold">Post</button>
      </div>
    </div>
  `);
}

async function addCommComment(id) {
  const val = (document.getElementById('commCommentInp')?.value || '').trim();
  if (!val) return;
  try {
    const res = await apiRequest(`/api/community/${encodeURIComponent(id)}/comments`, {
      method: 'POST',
      body: { text: val }
    });
    state.communityPosts = res.communityPosts;
    render();
    openCommCommentsModal(id);
  } catch (err) {
    showToast(err.message, 'error');
  }
}

/* =========================================================================
   11. LEVELS TAB, INTERACTIVE FOCUS, SLIDER-ONLY CHECK-IN & PNG REPORT
   ========================================================================= */
let activeWellnessMetricKey = null;
let checkInDraftPillars = null;

function focusWellnessMetric(key) {
  activeWellnessMetricKey = key;
  render();
  requestAnimationFrame(() => {
    const row = document.getElementById(`metric_row_${key}`);
    if (row) row.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

function renderLevelsTab(container) {
  const p = state.health.pillars;
  const score = getOverallHealthScore();
  const period = state.health.chartPeriod || 'Weekly';
  const chartData = (state.health.history && state.health.history[period]) || [];
  const periods = ['Weekly', 'Monthly', 'Yearly'];

  const metricRowsHtml = WELLNESS_PILLARS.map((item) => {
    const val = Number(p[item.key] || 0);
    const isFocused = activeWellnessMetricKey === item.key;
    const rowCls = isFocused
      ? 'bg-emerald-50/90 dark:bg-emerald-950/40 ring-1 ring-emerald-400/60'
      : 'hover:bg-slate-50 dark:hover:bg-slate-900/50';
    return `
      <div id="metric_row_${item.key}" onclick="focusWellnessMetric('${item.key}')"
           class="px-2 py-1 rounded-xl transition-all duration-200 cursor-pointer flex items-center gap-2.5 ${rowCls}">
        <div class="w-28 shrink-0 flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full shrink-0" style="background:${item.barHex};"></span>
          <span class="text-[11px] font-bold text-slate-700 dark:text-slate-200 truncate">${item.label}</span>
        </div>

        <div class="flex-1 h-1.5 rounded-full bg-slate-200/90 dark:bg-slate-700 overflow-hidden">
          <div class="h-full rounded-full transition-all duration-500 ease-out" style="width:${val}%; background:${item.barHex};"></div>
        </div>

        <span class="w-9 text-right text-[11px] font-extrabold ${item.textClass}">${val}%</span>
      </div>
    `;
  }).join('');

  const periodButtonsHtml = periods
    .map((per) => {
      const btnCls =
        period === per ? 'bg-white dark:bg-slate-600 text-emerald-600 dark:text-emerald-300 shadow-sm' : 'text-slate-500';
      return `
      <button onclick="changeChartPeriod('${per}')" class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${btnCls}">
        ${t(`period${per}`)}
      </button>
    `;
    })
    .join('');

  const chartBarsHtml = chartData
    .map(
      (d) => `
    <div class="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
      <span class="text-[10px] font-bold text-slate-500">${d.val}</span>
      <div class="w-full max-w-[28px] rounded-t-xl bg-gradient-to-t from-emerald-600 to-teal-400 transition-all duration-500" style="height:${d.val}%"></div>
      <span class="text-[10px] font-semibold text-slate-400">${escapeHTML(d.label)}</span>
    </div>
  `
    )
    .join('');

  const scoreSubtitleHtml =
    score === 0
      ? `<p class="text-[11px] font-semibold text-slate-400">${t('checkInToBegin')}</p>`
      : `<p class="text-[11px] font-semibold text-slate-400">${t('overallBalance')}: <span class="text-emerald-600 dark:text-emerald-400 font-extrabold">${score}%</span></p>`;

  const chartSectionHtml =
    chartData.length === 0
      ? `
        <div class="rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700 p-5 text-center space-y-1.5">
          <div class="text-2xl">📊</div>
          <p class="text-xs font-extrabold text-slate-700 dark:text-slate-200">${t('noCheckinsYet')}</p>
          <p class="text-[11px] text-slate-400 leading-relaxed">${t('noCheckinsHint')}</p>
        </div>
      `
      : `
        <div class="h-36 flex items-end justify-around gap-2 pt-4 px-1">
          ${chartBarsHtml}
        </div>
      `;

  container.innerHTML = `
    <div class="p-4 space-y-4 animate-fade-in">
      <div class="bg-white dark:bg-slate-800 rounded-3xl p-4 shadow-sm border border-slate-100 dark:border-slate-700">
        <div class="flex items-center justify-between mb-2">
          <div>
            <h2 class="text-sm font-extrabold tracking-wide text-slate-900 dark:text-white">${t('healthLevels')}</h2>
            ${scoreSubtitleHtml}
          </div>
          <button onclick="openCheckInModal()" class="px-3.5 py-2 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-sm active:scale-95 transition">
            ✨ ${t('dailyCheckIn')}
          </button>
        </div>

        ${getWellnessSilhouetteSVG(p, true, activeWellnessMetricKey)}

        <div class="mt-2 bg-white/95 dark:bg-slate-800/95 backdrop-blur rounded-2xl p-3 shadow-sm border border-slate-200/80 dark:border-slate-700 space-y-2">
          <div class="flex items-center justify-between pb-1 border-b border-slate-100 dark:border-slate-700/80">
            <div class="flex items-center gap-1.5 text-[11px] font-extrabold tracking-wider text-slate-800 dark:text-slate-100 uppercase">
              <svg class="w-3.5 h-3.5 text-emerald-600" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><path stroke-linecap="round" d="M4 20h16M7 16v-5m5 5V7m5 9v-8"/></svg>
              <span>${t('dataMetrics')}</span>
            </div>
            <button onclick="openCheckInModal()" class="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 hover:underline">
              Synced via Check-in ✎
            </button>
          </div>

          <div class="space-y-1.5">
            ${metricRowsHtml}
          </div>
        </div>
      </div>

      <div class="bg-white dark:bg-slate-800 rounded-3xl p-4 shadow-sm border border-slate-100 dark:border-slate-700 space-y-4">
        <div class="flex items-center justify-between">
          <span class="text-xs font-extrabold uppercase text-slate-500">${t('scoreLevelTrends')}</span>
          <div class="flex bg-slate-100 dark:bg-slate-700 p-1 rounded-xl gap-1">
            ${periodButtonsHtml}
          </div>
        </div>

        ${chartSectionHtml}
      </div>

      <button onclick="downloadHealthReport()" class="w-full py-3.5 rounded-2xl bg-slate-900 dark:bg-emerald-600 text-white text-sm font-extrabold tracking-wide shadow-lg flex items-center justify-center gap-2 active:scale-[0.98] transition">
        <span>⬇️</span><span>${t('downloadHealthReport')}</span>
      </button>
    </div>
  `;
}

async function changeChartPeriod(period) {
  state.health.chartPeriod = period;
  render();
  try {
    const res = await apiRequest('/api/wellness/period', { method: 'PATCH', body: { period } });
    state.health = res.health;
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function openCheckInModal() {
  checkInDraftPillars = { ...state.health.pillars };
  openModal(`
    <div class="p-5 space-y-4 overflow-y-auto">
      <div class="flex items-center justify-between">
        <div>
          <h3 class="text-base font-extrabold text-slate-900 dark:text-white">✨ Daily Wellness Check-in</h3>
          <p class="text-[11px] text-slate-400 font-semibold">Adjust sliders to sync your Data Metrics</p>
        </div>
        <button onclick="closeModal()" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-extrabold">✕</button>
      </div>

      <div class="space-y-3">
        ${WELLNESS_PILLARS.map((item) => {
          const val = Number(checkInDraftPillars[item.key] || 0);
          return `
            <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 space-y-1.5">
              <div class="flex items-center justify-between text-xs font-extrabold">
                <span class="flex items-center gap-1.5">
                  <span class="w-2.5 h-2.5 rounded-full" style="background:${item.barHex};"></span>
                  <span>${item.label}</span>
                </span>
                <span id="checkin_val_${item.key}" class="${item.textClass}">${val}%</span>
              </div>
              <input type="range" min="0" max="100" value="${val}" style="accent-color:${item.barHex};"
                     oninput="updateCheckInSlider('${item.key}', this.value)"
                     class="w-full h-2 rounded-lg cursor-pointer" />
            </div>
          `;
        }).join('')}
      </div>

      <button id="saveCheckInBtn" onclick="saveCheckIn()" class="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold tracking-wide shadow-lg">
        SAVE & SYNC DATA METRICS
      </button>
    </div>
  `);
}

function updateCheckInSlider(key, val) {
  if (!checkInDraftPillars) checkInDraftPillars = { ...state.health.pillars };
  checkInDraftPillars[key] = Number(val);
  const lbl = document.getElementById(`checkin_val_${key}`);
  if (lbl) lbl.textContent = `${val}%`;
}

async function saveCheckIn() {
  const payload = checkInDraftPillars || state.health.pillars;
  const btn = document.getElementById('saveCheckInBtn');
  if (btn) btn.disabled = true;
  try {
    const res = await apiRequest('/api/wellness/checkin', { method: 'PUT', body: payload });
    state.health = res.health;
    state.activityLog = res.activityLog;
    checkInDraftPillars = null;
    closeModal();
    render();
    showToast(`Wellness synced! Balance: ${res.overallScore}%`);
  } catch (err) {
    showToast(err.message, 'error');
  } finally {
    if (btn) btn.disabled = false;
  }
}

function downloadHealthReport() {
  const canvas = document.getElementById('reportCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const p = state.health.pillars;
  const score = getOverallHealthScore();

  const drawReportAndSave = (silhouetteImg) => {
    ctx.fillStyle = '#FAF9F6';
    ctx.fillRect(0, 0, 800, 1000);

    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 30px Inter, sans-serif';
    ctx.fillText('SAHWELL HEALTH LEVELS REPORT', 48, 64);

    ctx.fillStyle = '#64748B';
    ctx.font = '600 16px Inter, sans-serif';
    ctx.fillText(`${state.profile.name} • Overall Balance: ${score}% • ${new Date().toLocaleDateString()}`, 48, 94);

    if (silhouetteImg) {
      ctx.drawImage(silhouetteImg, 180, 115, 440, 430);
    }

    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(48, 565, 704, 385, 24);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 18px Inter, sans-serif';
    ctx.fillText('DATA METRICS', 80, 608);

    WELLNESS_PILLARS.forEach((item, idx) => {
      const y = 655 + idx * 48;
      const val = Number(p[item.key] || 0);
      ctx.fillStyle = '#334155';
      ctx.font = 'bold 16px Inter, sans-serif';
      ctx.fillText(item.label, 80, y);

      ctx.fillStyle = '#E2E8F0';
      ctx.beginPath();
      ctx.roundRect(250, y - 13, 390, 14, 7);
      ctx.fill();

      ctx.fillStyle = item.barHex;
      ctx.beginPath();
      ctx.roundRect(250, y - 13, (390 * val) / 100, 14, 7);
      ctx.fill();

      ctx.fillStyle = item.barHex;
      ctx.font = 'bold 16px Inter, sans-serif';
      ctx.fillText(`${val}%`, 660, y);
    });

    const link = document.createElement('a');
    link.download = `sahwell-health-report-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast('Health Report PNG downloaded! ⬇️');
  };

  const svgMarkup = getWellnessSilhouetteSVG(p, false);
  const svgBlob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);
  const img = new Image();
  img.onload = () => {
    URL.revokeObjectURL(url);
    drawReportAndSave(img);
  };
  img.onerror = () => {
    URL.revokeObjectURL(url);
    drawReportAndSave(null);
  };
  img.src = url;
}

/* =========================================================================
   12. SLIDE-OUT MENU DRAWER & PROFILE LOGOUT
   ========================================================================= */
function openDrawer() {
  const overlay = document.getElementById('drawerOverlay');
  const drawer = document.getElementById('menuDrawer');
  if (!overlay || !drawer) return;

  drawer.innerHTML = `
    <div class="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
      <div class="flex items-center gap-2.5">
        ${getSahwellLogoSVG(34)}
        <div>
          <div class="text-sm font-extrabold text-slate-900 dark:text-white">${escapeHTML(state.profile.name)}</div>
          <div class="text-[11px] font-semibold text-slate-400 truncate max-w-[165px]">${escapeHTML(state.profile.email)}</div>
        </div>
      </div>
      <button onclick="closeDrawer()" class="w-8 h-8 rounded-full bg-slate-200/70 dark:bg-slate-800 text-xs font-extrabold">✕</button>
    </div>

    <div class="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
      <div class="p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between">
        <span class="text-xs font-extrabold">🌓 ${t('darkMode')}</span>
        <button onclick="toggleTheme(); openDrawer();" class="px-3 py-1 rounded-full text-[11px] font-extrabold ${state.theme === 'dark' ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'}">
          ${state.theme === 'dark' ? 'ON' : 'OFF'}
        </button>
      </div>

      <div class="p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-2">
        <div class="text-xs font-extrabold">🌐 ${t('language')}</div>
        <div class="grid grid-cols-3 gap-1.5">
          ${[
            { code: 'en', label: 'English' },
            { code: 'hi', label: 'हिन्दी' },
            { code: 'pa', label: 'ਪੰਜਾਬੀ' }
          ]
            .map(
              (l) => `
            <button onclick="setAppLanguage('${l.code}')" class="py-1.5 rounded-xl text-[11px] font-extrabold ${state.language === l.code ? 'bg-emerald-600 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'}">
              ${l.label}
            </button>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
        <div class="flex justify-between text-xs font-extrabold">
          <span>📍 ${t('discoveryRadius')}</span>
          <span id="drawerRadiusLbl" class="text-emerald-600">${state.radiusKm} ${t('km')}</span>
        </div>
        <input type="range" min="1" max="10" value="${state.radiusKm}"
               oninput="state.radiusKm=Number(this.value); document.getElementById('drawerRadiusLbl').textContent=this.value+' '+t('km');"
               onchange="updateRadiusKm(this.value)"
               class="w-full accent-emerald-600" />
      </div>

      <button onclick="closeDrawer(); openProfileModal();" class="w-full p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between text-xs font-extrabold">
        <span>👤 ${t('profileData')}</span><span class="text-slate-400">›</span>
      </button>

      <button onclick="closeDrawer(); openActivityModal();" class="w-full p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between text-xs font-extrabold">
        <span>📜 ${t('activityLog')}</span><span class="text-slate-400">›</span>
      </button>

      <button onclick="closeDrawer(); openBlockedModal();" class="w-full p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between text-xs font-extrabold">
        <span>🚫 ${t('reportBlock')} (${state.blockedUsers.length})</span><span class="text-slate-400">›</span>
      </button>

      ${
        !isRunningStandalonePWA()
          ? `<button onclick="triggerPWAInstall()" class="w-full p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 flex items-center justify-between text-xs font-extrabold">
               <span>📲 ${deferredInstallPrompt ? 'Install Sahwell App' : 'Install as Mobile App'}</span><span>›</span>
             </button>`
          : ''
      }
    </div>

    <div class="p-4 border-t border-slate-200 dark:border-slate-800">
      <button onclick="logoutUser()" class="w-full py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shadow-sm">
        ${t('logOut')}
      </button>
    </div>
  `;

  overlay.classList.remove('hidden');
  requestAnimationFrame(() => drawer.classList.remove('-translate-x-full'));
}

async function setAppLanguage(code) {
  if (!['en', 'hi', 'pa'].includes(code)) return;
  state.language = code;
  writeStorage(LANG_PREF_KEY, code);
  if (state.isLoggedIn) {
    closeDrawer();
  }
  render();
  if (state.isLoggedIn) {
    await syncServerPreferences({ language: code });
  }
  showToast(t('languageUpdated'));
}

async function updateRadiusKm(val) {
  state.radiusKm = Number(val);
  await syncServerPreferences({ radiusKm: state.radiusKm });
  render();
}

function closeDrawer() {
  const overlay = document.getElementById('drawerOverlay');
  const drawer = document.getElementById('menuDrawer');
  if (drawer) drawer.classList.add('-translate-x-full');
  setTimeout(() => {
    if (overlay) overlay.classList.add('hidden');
  }, 260);
}

function openProfileModal() {
  openModal(`
    <div class="p-5 space-y-3">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-extrabold">👤 ${t('profileData')}</h3>
        <button onclick="closeModal()" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-extrabold">✕</button>
      </div>
      <input id="profNameInp" type="text" value="${escapeHTML(state.profile.name)}" placeholder="Full Name" class="w-full px-3.5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-bold border border-slate-200 dark:border-slate-700" />
      <input type="text" value="${escapeHTML(state.profile.email)}" readonly class="w-full px-3.5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold opacity-70 border border-slate-200 dark:border-slate-700" />
      <input id="profLocInp" type="text" value="${escapeHTML(state.profile.location)}" placeholder="City / Location" class="w-full px-3.5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-bold border border-slate-200 dark:border-slate-700" />
      <button id="saveProfileBtn" onclick="saveProfileEdit()" class="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold">${t('saveProfile')}</button>
      <button onclick="logoutUser()" class="w-full py-3 rounded-2xl bg-rose-600 text-white text-xs font-extrabold">${t('logOutProfile')}</button>
    </div>
  `);
}

async function saveProfileEdit() {
  const name = (document.getElementById('profNameInp')?.value || '').trim();
  const location = (document.getElementById('profLocInp')?.value || '').trim();
  if (!name) {
    showToast('Name cannot be empty', 'error');
    return;
  }
  const btn = document.getElementById('saveProfileBtn');
  if (btn) btn.disabled = true;
  try {
    const ok = await syncServerPreferences({ name, location });
    if (ok) {
      closeModal();
      render();
      showToast('Profile updated!');
    }
  } finally {
    if (btn) btn.disabled = false;
  }
}

function openActivityModal() {
  openModal(`
    <div class="p-5 space-y-3">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-extrabold">📜 ${t('recentActivity')}</h3>
        <button onclick="closeModal()" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-extrabold">✕</button>
      </div>
      <div class="max-h-60 overflow-y-auto space-y-2">
        ${
          state.activityLog.length === 0
            ? `<p class="text-xs text-slate-400 text-center py-3">${t('emptyActivity')}</p>`
            : state.activityLog
                .slice(0, 15)
                .map(
                  (a) => `
          <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 flex justify-between gap-2 text-xs">
            <span class="font-semibold">${escapeHTML(a.text)}</span>
            <span class="text-slate-400 text-[10px] shrink-0">${escapeHTML(a.time)}</span>
          </div>
        `
                )
                .join('')
        }
      </div>
    </div>
  `);
}

function openBlockedModal() {
  openModal(`
    <div class="p-5 space-y-3">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-extrabold">🚫 ${t('blockedUsers')}</h3>
        <button onclick="closeModal()" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-extrabold">✕</button>
      </div>
      <div class="space-y-2">
        ${
          state.blockedUsers.length === 0
            ? `<p class="text-xs text-slate-400 text-center py-3">${t('emptyBlocked')}</p>`
            : state.blockedUsers
                .map(
                  (u, idx) => `
          <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-between text-xs font-bold">
            <span>${escapeHTML(u)}</span>
            <button onclick="unblockUserByIndex(${idx})" class="text-emerald-600 font-extrabold">Unblock</button>
          </div>
        `
                )
                .join('')
        }
      </div>
    </div>
  `);
}

async function unblockUserByIndex(idx) {
  const name = state.blockedUsers[idx];
  if (!name) return;
  try {
    const res = await apiRequest(`/api/blocks/${encodeURIComponent(name)}`, { method: 'DELETE' });
    state.blockedUsers = res.blockedUsers;
    state.feedPosts = res.feedPosts;
    state.communityPosts = res.communityPosts;
    openBlockedModal();
    render();
    showToast(`Unblocked ${name}`);
  } catch (err) {
    showToast(err.message, 'error');
  }
}

async function logoutUser() {
  try {
    await apiRequest('/api/auth/logout', { method: 'POST' });
  } catch {}
  try {
    window.google?.accounts?.id?.disableAutoSelect?.();
  } catch {}
  clearInterval(liveSyncTimer);
  liveSyncTimer = null;
  closeDrawer();
  closeModal();
  state.isLoggedIn = false;
  state.isSigningIn = false;
  state.loginError = '';
  state.onboardingStep = 0;
  state.screen = 'login';
  state.profile = { id: '', name: '', email: '', location: '', bio: '' };
  state.feedPosts = [];
  state.communityPosts = [];
  state.health = {
    chartPeriod: 'Weekly',
    pillars: {
      nothingness: 0,
      pureness: 0,
      gratitude: 0,
      balanceEnergy: 0,
      kindness: 0,
      physicalActivity: 0
    },
    history: { Weekly: [], Monthly: [], Yearly: [] }
  };
  state.activityLog = [];
  state.blockedUsers = [];
  render();
  showToast(t('loggedOutToast'), 'info');
}

/* =========================================================================
   13. PWA SERVICE WORKER, INSTALL PROMPT & BOOT APPLICATION
   ========================================================================= */
let deferredInstallPrompt = null;

function isRunningStandalonePWA() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  );
}

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredInstallPrompt = e;
});

window.addEventListener('appinstalled', () => {
  deferredInstallPrompt = null;
  showToast('Sahwell installed! 📲');
});

async function triggerPWAInstall() {
  if (deferredInstallPrompt) {
    try {
      await deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      closeDrawer();
      return;
    } catch {
      deferredInstallPrompt = null;
    }
  }
  closeDrawer();
  openModal(`
    <div class="p-5 space-y-3">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-extrabold">📲 Install Sahwell App</h3>
        <button onclick="closeModal()" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-extrabold">✕</button>
      </div>
      <p class="text-xs text-slate-500 dark:text-slate-300 leading-relaxed">
        <strong>Android / Chrome / Edge:</strong> Open browser menu (⋮) → tap <em>Install app</em> or <em>Add to Home screen</em>.<br/><br/>
        <strong>iPhone / Safari:</strong> Tap the Share button → select <em>Add to Home Screen</em>.
      </p>
      <button onclick="closeModal()" class="w-full py-3 rounded-2xl bg-emerald-600 text-white text-xs font-extrabold">Got it</button>
    </div>
  `);
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }
}

function startLiveSync() {
  clearInterval(liveSyncTimer);
  liveSyncTimer = setInterval(() => {
    if (state.isLoggedIn && document.visibilityState === 'visible') {
      refreshDataFromServer(true);
    }
  }, 30000);
}

async function loadAuthConfig() {
  try {
    const cfg = await apiRequest('/api/auth/config');
    state.authConfig = {
      googleClientId: (cfg && cfg.googleClientId) || null,
      configured: Boolean(cfg && cfg.configured),
      loadError: null
    };
    return true;
  } catch (err) {
    state.authConfig = {
      googleClientId: null,
      configured: false,
      loadError: (err && err.message) || 'Unable to reach server.'
    };
    return false;
  }
}

async function retryAuthConfigLoad() {
  const ok = await loadAuthConfig();
  if (ok && state.authConfig.googleClientId) {
    preloadGoogleIdentityScript();
  }
  render();
  if (!ok && state.authConfig.loadError) {
    showToast(state.authConfig.loadError, 'error');
  }
}

async function bootSahwellApp() {
  const savedTheme = readStorage(THEME_PREF_KEY);
  if (savedTheme === 'light' || savedTheme === 'dark') {
    state.theme = savedTheme;
  }
  const savedLang = readStorage(LANG_PREF_KEY);
  if (savedLang === 'en' || savedLang === 'hi' || savedLang === 'pa') {
    state.language = savedLang;
  }

  registerServiceWorker();
  applyTheme();
  render();
  requestBrowserLocation(syncResolvedCoords);

  await loadAuthConfig();
  if (state.authConfig.googleClientId) {
    preloadGoogleIdentityScript();
  }

  try {
    const payload = await apiRequest(appendCoordsQuery('/api/auth/session'));
    if (payload && payload.authenticated) {
      hydrateFromServer(payload);
      state.isLoggedIn = true;
      state.isBooting = false;
      state.screen = 'main';
      startLiveSync();
      if (state.userCoords.lat !== null && state.userCoords.lng !== null) {
        syncResolvedCoords(state.userCoords.lat, state.userCoords.lng);
      }
    } else {
      state.isLoggedIn = false;
      state.isBooting = false;
      state.screen = 'splash';
    }
  } catch {
    state.isLoggedIn = false;
    state.isBooting = false;
    state.screen = 'splash';
  }

  render();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootSahwellApp);
} else {
  bootSahwellApp();
}
