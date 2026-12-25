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
    getHelp: 'Get Help',
    sendHelp: 'Send Help',
    sendRequest: 'Send Request',
    newPost: 'NEW POST',
    sharePost: 'Share',
    healthLevels: 'HEALTH LEVELS',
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
    signOutAllDevices: 'Sign out all devices',
    deleteAccount: 'Delete Account',
    deleteAccountConfirmTitle: 'Delete Account Permanently?',
    deleteAccountConfirmDesc:
      'This will permanently delete your profile, active sessions, Nearby Feed posts, replies, Community posts, comments, wellness history, and uploaded media. This cannot be undone.',
    deleteAccountConfirmBtn: 'Yes, Delete My Account',
    accountDeletedToast: 'Your account and data have been permanently deleted.',
    loggedOutAllToast: 'Signed out from all devices',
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
    loginDesc:
      'Sign in securely with your Google account to connect with nearby neighbors and persist your daily wellness levels on the server.',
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
    ghostModeDesc: 'Hide approximate coordinates from profile & new posts',
    notifications: 'Notifications',
    privacyPolicy: 'Privacy Policy',
    termsOfService: 'Terms of Service',
    childSafety: 'Child Safety',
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
    onb1Desc:
      'Connect with neighbors within a 10 km radius. Posts auto-expire after 24 hours so urgent needs get fast support.',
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
    syncedToast: 'Feed & community up to date',
    frameFullWidth: 'Full Width',
    frameMobile: 'Mobile Frame',
    fullNamePh: 'Full Name',
    cityLocationPh: 'City / Location',
    bioLabel: 'Bio',
    bioPlaceholder: 'Short bio (how you like to help neighbors, up to 200 chars)',
    cancel: 'Cancel',
    reportBtn: 'Report',
    deleteBtn: 'Delete',
    resolveBtn: 'Resolve ✓',
    reportBlockTitle: 'Report & Block User?',
    reportFeedConfirmDesc:
      'Reporting this post will block {author} and hide their posts from your Nearby Feed and Community. You can unblock them anytime from the Menu.',
    reportCommConfirmDesc:
      'Reporting this post will block {author} and hide their posts from your Nearby Feed and Community. You can unblock them anytime from the Menu.',
    reportBlockBtn: 'Report & Block',
    reportBlockedToast: 'User reported and blocked',
    replyDeletedToast: 'Reply deleted',
    commentDeletedToast: 'Comment deleted',
    unblockBtn: 'Unblock',
    postBtn: 'Post',
    addCommentPh: 'Add a comment...',
    writeHelpPh: 'Write how you can help...',
    writeRequestPh: 'Write what you need or pickup note...',
    quickVoiceNote: 'Quick Voice Note',
    micBtn: 'Mic',
    stopSendBtn: 'Stop & Send',
    recordingLabel: 'Recording...',
    valid24hThread: '24H VALID THREAD',
    needBadge: 'NEED',
    giveHelpBadge: 'GIVE HELP',
    nearbyRadar: 'Nearby Radar',
    youLabel: 'You',
    byAuthor: 'By',
    categoryLabel: 'Category',
    needHelpBtn: 'Need Help',
    giveHelpBtn: 'Give Help',
    postTitlePh: 'Short title (e.g., Need 2 water cans)',
    postReasonLabel: 'Reason',
    wordsMaxSuffix: '30 words max',
    postReasonPh: 'Explain clearly in 30 words or less...',
    addPhotoBtn: '+ Add Photo',
    uploadPhotoBtn: 'Upload Photo',
    useCameraBtn: 'Use Camera',
    cameraTitle: 'Take Photo',
    cameraStarting: 'Starting camera...',
    capturePhotoBtn: 'Capture Photo',
    capturingPhotoBtn: 'Saving Photo...',
    flipCameraBtn: 'Switch Camera',
    cameraBackBtn: 'Back',
    deviceCameraFallbackBtn: 'Device Camera / Choose File',
    cameraUnavailableHint: 'Live camera is unavailable or permission was denied. Use Device Camera / Choose File below.',
    cameraCaptureFailed: 'Could not capture photo from camera. Try Device Camera / Choose File below.',
    cameraFrontLabel: 'Front',
    cameraRearLabel: 'Rear',
    photoUploadedToast: 'Photo uploaded 📷',
    postToFeedBtn: 'POST TO NEARBY FEED',
    catTipPlants: 'Tips & Tricks (Grow Plants)',
    catKnowledgeExp: 'Knowledge & Experience',
    thanksBtn: 'Thanks',
    commentBtn: 'Comment',
    repostBtn: 'Repost',
    dailyCheckInTitle: 'Daily Wellness Check-in',
    dailyCheckInSub: 'Adjust sliders to sync your Data Metrics',
    saveSyncMetrics: 'SAVE & SYNC DATA METRICS',
    syncedViaCheckin: 'Synced via Check-in ✎',
    installAppBtn: 'Install Sahwell App',
    installMobileBtn: 'Install as Mobile App',
    onLabel: 'ON',
    offLabel: 'OFF',
    gotIt: 'Got it',
    pillarNothingness: 'Nothingness',
    pillarPureness: 'Pureness',
    pillarGratitude: 'Gratitude',
    pillarBalanceEnergy: 'Balance Energy',
    pillarKindness: 'Kindness',
    pillarPhysicalActivity: 'Physical Activity',
    foodSafetyModalTitle: 'Food Safety Rules',
    foodSafetyIntro: 'Keep neighbors safe when sharing food:',
    foodSafetyRule1Title: '#1 food safety rule',
    foodSafetyRule1Desc: "Only share food you'd be happy to eat yourself. Not 100% sure? Don't list it.",
    foodSafetyRule2Title: 'Allergens',
    foodSafetyRule2Desc: "Accurate allergen info, check packaging, if unsure don't guess.",
    foodSafetyRule3Title: 'Date marks',
    foodSafetyRule3Desc: 'When sharing food from home: never list after a "Use By" safety date; "Best Before" or undated items are ok only if they still look and smell fresh.',
    foodSafetyRule4Title: 'Temperature control',
    foodSafetyRule4Desc: 'Keep chilled food at/below 5°C (41°F); frozen food at/below -18°C (0°F).',
    foodSafetyRule5Title: 'Spot an issue? Report it',
    foodSafetyRule5Desc: "Use the 🚩 flag button on listings to report items that don't meet standards.",
    foodSafetyAgreeReturnBtn: 'Agree & Return to Post',
    foodSafetyBackBtn: 'Back',
    foodSafetyBannerTitle: 'Food Sharing Safety',
    foodSafetyBannerHint: 'Please review and confirm our 5 Food Safety Rules before sharing food.',
    readFoodSafetyRulesBtn: 'Read Food Safety Rules',
    foodSafetyConsentLabel: 'I have read and agree to follow the 5 Food Safety Rules for this food listing.',
    foodSafetyRequiredError: 'Please accept the Food Safety Rules before sharing food.',
    foodSafetyPill: 'Food Safety',
    foodSafetyMenuBtn: 'Food Safety Rules',
    pickupTimeLabel: 'Pickup Time',
    pickupFromLabel: 'From',
    pickupToLabel: 'To',
    pickupPresetMorning: '9 AM – 12 PM',
    pickupPresetAfternoon: '12 PM – 5 PM',
    pickupPresetEvening: '5 PM – 9 PM',
    pickupTimePreviewEmpty: 'Select pickup window',
    pickupTimeRequiredErr: 'Please select pickup time',
    pickupTimeInvalidErr: 'Pickup end time must be after start time',
    giveHelpValidationErr: 'Please enter a title and select pickup time',
    feedValidationErr: 'Please enter a title and reason'
  },
  hi: {
    appName: 'सहवेल (Sahwell)',
    home: 'होम',
    feed: 'पास की मदद',
    mapSuffix: 'किमी मैप',
    community: 'समुदाय',
    levels: 'स्वास्थ्य स्तर',
    helpNow: 'अभी मदद करें',
    getHelp: 'मदद लें',
    sendHelp: 'मदद भेजें',
    sendRequest: 'अनुरोध भेजें',
    newPost: 'नई पोस्ट',
    sharePost: 'साझा करें',
    healthLevels: 'स्वास्थ्य स्तर',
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
    signOutAllDevices: 'सभी डिवाइस से लॉग आउट करें',
    deleteAccount: 'खाता हटाएं',
    deleteAccountConfirmTitle: 'खाता स्थायी रूप से हटाएं?',
    deleteAccountConfirmDesc:
      'इससे आपकी प्रोफ़ाइल, सक्रिय सत्र, पास की मदद पोस्ट, जवाब, समुदाय पोस्ट, टिप्पणियाँ, स्वास्थ्य इतिहास और अपलोड की गई मीडिया स्थायी रूप से हट जाएगी। इसे वापस नहीं किया जा सकता।',
    deleteAccountConfirmBtn: 'हाँ, मेरा खाता हटाएं',
    accountDeletedToast: 'आपका खाता और डेटा स्थायी रूप से हटा दिया गया है।',
    loggedOutAllToast: 'सभी डिवाइस से लॉग आउट हो गया',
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
    loginDesc:
      'पास के पड़ोसियों से जुड़ने और अपने दैनिक स्वास्थ्य स्तर सहेजने के लिए अपने Google खाते से सुरक्षित रूप से साइन इन करें।',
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
    ghostModeDesc: 'प्रोफ़ाइल और नई पोस्ट से अनुमानित स्थान छिपाएं',
    notifications: 'सूचनाएं',
    privacyPolicy: 'गोपनीयता नीति',
    termsOfService: 'सेवा की शर्तें',
    childSafety: 'बाल सुरक्षा',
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
    syncedToast: 'फ़ीड और समुदाय अपडेट हो गए',
    frameFullWidth: 'पूर्ण चौड़ाई',
    frameMobile: 'मोबाइल फ़्रेम',
    fullNamePh: 'पूरा नाम',
    cityLocationPh: 'शहर / स्थान',
    bioLabel: 'परिचय',
    bioPlaceholder: 'संक्षिप्त परिचय (पड़ोसियों की मदद कैसे करते हैं, अधिकतम 200 अक्षर)',
    cancel: 'रद्द करें',
    reportBtn: 'रिपोर्ट',
    deleteBtn: 'हटाएं',
    resolveBtn: 'पूर्ण ✓',
    reportBlockTitle: 'उपयोगकर्ता को रिपोर्ट व ब्लॉक करें?',
    reportFeedConfirmDesc:
      'इस पोस्ट की रिपोर्ट करने से {author} ब्लॉक हो जाएंगे और उनकी पोस्ट आपकी पास की मदद और समुदाय से छिप जाएंगी। आप मेनू से कभी भी अनब्लॉक कर सकते हैं।',
    reportCommConfirmDesc:
      'इस पोस्ट की रिपोर्ट करने से {author} ब्लॉक हो जाएंगे और उनकी पोस्ट आपकी पास की मदद और समुदाय से छिप जाएंगी। आप मेनू से कभी भी अनब्लॉक कर सकते हैं।',
    reportBlockBtn: 'रिपोर्ट व ब्लॉक करें',
    reportBlockedToast: 'उपयोगकर्ता रिपोर्ट और ब्लॉक हो गया',
    replyDeletedToast: 'जवाब हटाया गया',
    commentDeletedToast: 'टिप्पणी हटाई गई',
    unblockBtn: 'अनब्लॉक',
    postBtn: 'पोस्ट करें',
    addCommentPh: 'टिप्पणी लिखें...',
    writeHelpPh: 'लिखें कि आप कैसे मदद कर सकते हैं...',
    writeRequestPh: 'लिखें कि आपको क्या चाहिए या पिकअप समय...',
    quickVoiceNote: 'त्वरित वॉइस नोट',
    micBtn: 'माइक',
    stopSendBtn: 'रोकें व भेजें',
    recordingLabel: 'रिकॉर्ड हो रहा है...',
    valid24hThread: '24 घंटे मान्य थ्रेड',
    needBadge: 'ज़रूरत',
    giveHelpBadge: 'मदद दें',
    nearbyRadar: 'पास का रडार',
    youLabel: 'आप',
    byAuthor: 'द्वारा',
    categoryLabel: 'श्रेणी',
    needHelpBtn: 'मदद चाहिए',
    giveHelpBtn: 'मदद दें',
    postTitlePh: 'संक्षिप्त शीर्षक (जैसे, 2 पानी के डिब्बे चाहिए)',
    postReasonLabel: 'कारण',
    wordsMaxSuffix: 'अधिकतम 30 शब्द',
    postReasonPh: '30 शब्दों या कम में स्पष्ट लिखें...',
    addPhotoBtn: '+ फ़ोटो जोड़ें',
    uploadPhotoBtn: 'फ़ोटो अपलोड',
    useCameraBtn: 'कैमरा खोलें',
    cameraTitle: 'फ़ोटो लें',
    cameraStarting: 'कैमरा शुरू हो रहा है...',
    capturePhotoBtn: 'फ़ोटो खींचें',
    capturingPhotoBtn: 'फ़ोटो सहेजी जा रही है...',
    flipCameraBtn: 'कैमरा बदलें',
    cameraBackBtn: 'वापस',
    deviceCameraFallbackBtn: 'डिवाइस कैमरा / फ़ाइल चुनें',
    cameraUnavailableHint: 'लाइव कैमरा उपलब्ध नहीं है या अनुमति नहीं मिली। नीचे डिवाइस कैमरा / फ़ाइल चुनें का उपयोग करें।',
    cameraCaptureFailed: 'कैमरे से फ़ोटो नहीं ली जा सकी। नीचे डिवाइस कैमरा / फ़ाइल चुनें आज़माएं।',
    cameraFrontLabel: 'फ़्रंट',
    cameraRearLabel: 'रियर',
    photoUploadedToast: 'फ़ोटो अपलोड हो गई 📷',
    postToFeedBtn: 'पास की मदद में पोस्ट करें',
    catTipPlants: 'टिप्स व ट्रिक्स (पौधे उगाएं)',
    catKnowledgeExp: 'ज्ञान व अनुभव',
    thanksBtn: 'धन्यवाद',
    commentBtn: 'टिप्पणी',
    repostBtn: 'रीपोस्ट',
    dailyCheckInTitle: 'दैनिक स्वास्थ्य चेक-इन',
    dailyCheckInSub: 'अपने डेटा मेट्रिक्स सिंक करने के लिए स्लाइडर समायोजित करें',
    saveSyncMetrics: 'सहेजें व डेटा सिंक करें',
    syncedViaCheckin: 'चेक-इन से सिंक ✎',
    installAppBtn: 'सहवेल ऐप इंस्टॉल करें',
    installMobileBtn: 'मोबाइल ऐप के रूप में इंस्टॉल करें',
    onLabel: 'चालू',
    offLabel: 'बंद',
    gotIt: 'समझ गया',
    pillarNothingness: 'शून्यता',
    pillarPureness: 'शुद्धता',
    pillarGratitude: 'कृतज्ञता',
    pillarBalanceEnergy: 'संतुलित ऊर्जा',
    pillarKindness: 'दयालुता',
    pillarPhysicalActivity: 'शारीरिक गतिविधि',
    foodSafetyModalTitle: 'खाद्य सुरक्षा नियम',
    foodSafetyIntro: 'भोजन साझा करते समय पड़ोसियों की सुरक्षा सुनिश्चित करें:',
    foodSafetyRule1Title: '#1 खाद्य सुरक्षा नियम',
    foodSafetyRule1Desc: 'केवल वही भोजन साझा करें जिसे आप स्वयं खाने में सहज हों। 100% निश्चित नहीं हैं? तो पोस्ट न करें।',
    foodSafetyRule2Title: 'एलर्जन (Allergens)',
    foodSafetyRule2Desc: 'सही एलर्जन जानकारी दें, पैकेजिंग जांचें, यदि सुनिश्चित नहीं हैं तो अंदाज़ा न लगाएं।',
    foodSafetyRule3Title: 'तिथि चिह्न (Date marks)',
    foodSafetyRule3Desc: 'घर का भोजन साझा करते समय: "Use By" सुरक्षा तिथि के बाद कभी पोस्ट न करें; "Best Before" या बिना तिथि वाला भोजन केवल तभी साझा करें जब वह देखने और सूंघने में ताज़ा लगे।',
    foodSafetyRule4Title: 'तापमान नियंत्रण',
    foodSafetyRule4Desc: 'ठंडे भोजन को 5°C (41°F) या उससे कम पर रखें; फ्रोज़न भोजन को -18°C (0°F) या उससे कम पर रखें।',
    foodSafetyRule5Title: 'कोई समस्या दिखे? रिपोर्ट करें',
    foodSafetyRule5Desc: 'मानकों पर खरे न उतरने वाले भोजन की रिपोर्ट करने के लिए पोस्ट पर 🚩 फ़्लैग बटन का उपयोग करें।',
    foodSafetyAgreeReturnBtn: 'सहमत हों और पोस्ट पर लौटें',
    foodSafetyBackBtn: 'वापस',
    foodSafetyBannerTitle: 'खाद्य साझा सुरक्षा',
    foodSafetyBannerHint: 'भोजन साझा करने से पहले कृपया हमारे 5 खाद्य सुरक्षा नियम पढ़ें और स्वीकार करें।',
    readFoodSafetyRulesBtn: 'खाद्य सुरक्षा नियम पढ़ें',
    foodSafetyConsentLabel: 'मैंने 5 खाद्य सुरक्षा नियम पढ़ लिए हैं और इस खाद्य पोस्ट के लिए उनका पालन करने से सहमत हूं।',
    foodSafetyRequiredError: 'कृपया भोजन साझा करने से पहले खाद्य सुरक्षा नियमों को स्वीकार करें।',
    foodSafetyPill: 'खाद्य सुरक्षा',
    foodSafetyMenuBtn: 'खाद्य सुरक्षा नियम',
    pickupTimeLabel: 'पिकअप समय',
    pickupFromLabel: 'से',
    pickupToLabel: 'तक',
    pickupPresetMorning: '9 AM – 12 PM',
    pickupPresetAfternoon: '12 PM – 5 PM',
    pickupPresetEvening: '5 PM – 9 PM',
    pickupTimePreviewEmpty: 'पिकअप समय चुनें',
    pickupTimeRequiredErr: 'कृपया पिकअप समय चुनें',
    pickupTimeInvalidErr: 'पिकअप समाप्ति समय प्रारंभ समय के बाद होना चाहिए',
    giveHelpValidationErr: 'कृपया शीर्षक दर्ज करें और पिकअप समय चुनें',
    feedValidationErr: 'कृपया शीर्षक और कारण दर्ज करें'
  },
  pa: {
    appName: 'ਸਹਵੈੱਲ (Sahwell)',
    home: 'ਹੋਮ',
    feed: 'ਨੇੜਲੀ ਮਦਦ',
    mapSuffix: 'ਕਿਮੀ ਨਕਸ਼ਾ',
    community: 'ਭਾਈਚਾਰਾ',
    levels: 'ਸਿਹਤ ਪੱਧਰ',
    helpNow: 'ਹੁਣੇ ਮਦਦ ਕਰੋ',
    getHelp: 'ਮਦਦ ਲਓ',
    sendHelp: 'ਮਦਦ ਭੇਜੋ',
    sendRequest: 'ਬੇਨਤੀ ਭੇਜੋ',
    newPost: 'ਨਵੀਂ ਪੋਸਟ',
    sharePost: 'ਸਾਂਝਾ ਕਰੋ',
    healthLevels: 'ਸਿਹਤ ਪੱਧਰ',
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
    signOutAllDevices: 'ਸਾਰੇ ਡਿਵਾਈਸਾਂ ਤੋਂ ਲੌਗ ਆਊਟ ਕਰੋ',
    deleteAccount: 'ਖਾਤਾ ਮਿਟਾਓ',
    deleteAccountConfirmTitle: 'ਖਾਤਾ ਪੱਕੇ ਤੌਰ ਤੇ ਮਿਟਾਉਣਾ ਹੈ?',
    deleteAccountConfirmDesc:
      'ਇਸ ਨਾਲ ਤੁਹਾਡਾ ਪ੍ਰੋਫਾਈਲ, ਸਰਗਰਮ ਸੈਸ਼ਨ, ਨੇੜਲੀ ਮਦਦ ਪੋਸਟਾਂ, ਜਵਾਬ, ਭਾਈਚਾਰਾ ਪੋਸਟਾਂ, ਟਿੱਪਣੀਆਂ, ਸਿਹਤ ਇਤਿਹਾਸ ਅਤੇ ਅੱਪਲੋਡ ਕੀਤੀ ਮੀਡੀਆ ਪੱਕੇ ਤੌਰ ਤੇ ਮਿਟ ਜਾਵੇਗੀ।',
    deleteAccountConfirmBtn: 'ਹਾਂ, ਮੇਰਾ ਖਾਤਾ ਮਿਟਾਓ',
    accountDeletedToast: 'ਤੁਹਾਡਾ ਖਾਤਾ ਅਤੇ ਡਾਟਾ ਪੱਕੇ ਤੌਰ ਤੇ ਮਿਟਾ ਦਿੱਤਾ ਗਿਆ ਹੈ।',
    loggedOutAllToast: 'ਸਾਰੇ ਡਿਵਾਈਸਾਂ ਤੋਂ ਲੌਗ ਆਊਟ ਹੋ ਗਿਆ',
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
    loginDesc:
      'ਨੇੜਲੇ ਗੁਆਂਢੀਆਂ ਨਾਲ ਜੁੜਨ ਅਤੇ ਆਪਣੇ ਰੋਜ਼ਾਨਾ ਸਿਹਤ ਪੱਧਰ ਸੁਰੱਖਿਅਤ ਕਰਨ ਲਈ ਆਪਣੇ Google ਖਾਤੇ ਨਾਲ ਸੁਰੱਖਿਅਤ ਸਾਈਨ ਇਨ ਕਰੋ।',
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
    ghostModeDesc: 'ਪ੍ਰੋਫਾਈਲ ਅਤੇ ਨਵੀਆਂ ਪੋਸਟਾਂ ਤੋਂ ਅੰਦਾਜ਼ਨ ਟਿਕਾਣਾ ਲੁਕਾਓ',
    notifications: 'ਸੂਚਨਾਵਾਂ',
    privacyPolicy: 'ਗੋਪਨੀਯਤਾ ਨੀਤੀ',
    termsOfService: 'ਸੇਵਾ ਦੀਆਂ ਸ਼ਰਤਾਂ',
    childSafety: 'ਬਾਲ ਸੁਰੱਖਿਆ',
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
    syncedToast: 'ਫ਼ੀਡ ਅਤੇ ਭਾਈਚਾਰਾ ਅੱਪਡੇਟ ਹੋ ਗਏ',
    frameFullWidth: 'ਪੂਰੀ ਚੌੜਾਈ',
    frameMobile: 'ਮੋਬਾਈਲ ਫ਼੍ਰੇਮ',
    fullNamePh: 'ਪੂਰਾ ਨਾਮ',
    cityLocationPh: 'ਸ਼ਹਿਰ / ਟਿਕਾਣਾ',
    bioLabel: 'ਜਾਣ-ਪਛਾਣ',
    bioPlaceholder: 'ਛੋਟੀ ਜਾਣ-ਪਛਾਣ (ਤੁਸੀਂ ਗੁਆਂਢੀਆਂ ਦੀ ਮਦਦ ਕਿਵੇਂ ਕਰਦੇ ਹੋ, ਵੱਧ ਤੋਂ ਵੱਧ 200 ਅੱਖਰ)',
    cancel: 'ਰੱਦ ਕਰੋ',
    reportBtn: 'ਰਿਪੋਰਟ',
    deleteBtn: 'ਮਿਟਾਓ',
    resolveBtn: 'ਹੱਲ ✓',
    reportBlockTitle: 'ਵਰਤੋਂਕਾਰ ਨੂੰ ਰਿਪੋਰਟ ਅਤੇ ਬਲੌਕ ਕਰੀਏ?',
    reportFeedConfirmDesc:
      'ਇਸ ਪੋਸਟ ਦੀ ਰਿਪੋਰਟ ਕਰਨ ਨਾਲ {author} ਬਲੌਕ ਹੋ ਜਾਣਗੇ ਅਤੇ ਉਨ੍ਹਾਂ ਦੀਆਂ ਪੋਸਟਾਂ ਤੁਹਾਡੀ ਨੇੜਲੀ ਮਦਦ ਅਤੇ ਭਾਈਚਾਰੇ ਤੋਂ ਲੁਕ ਜਾਣਗੀਆਂ। ਤੁਸੀਂ ਮੇਨੂ ਵਿੱਚੋਂ ਕਦੇ ਵੀ ਅਨਬਲੌਕ ਕਰ ਸਕਦੇ ਹੋ।',
    reportCommConfirmDesc:
      'ਇਸ ਪੋਸਟ ਦੀ ਰਿਪੋਰਟ ਕਰਨ ਨਾਲ {author} ਬਲੌਕ ਹੋ ਜਾਣਗੇ ਅਤੇ ਉਨ੍ਹਾਂ ਦੀਆਂ ਪੋਸਟਾਂ ਤੁਹਾਡੀ ਨੇੜਲੀ ਮਦਦ ਅਤੇ ਭਾਈਚਾਰੇ ਤੋਂ ਲੁਕ ਜਾਣਗੀਆਂ। ਤੁਸੀਂ ਮੇਨੂ ਵਿੱਚੋਂ ਕਦੇ ਵੀ ਅਨਬਲੌਕ ਕਰ ਸਕਦੇ ਹੋ।',
    reportBlockBtn: 'ਰਿਪੋਰਟ ਅਤੇ ਬਲੌਕ',
    reportBlockedToast: 'ਵਰਤੋਂਕਾਰ ਰਿਪੋਰਟ ਅਤੇ ਬਲੌਕ ਕੀਤਾ ਗਿਆ',
    replyDeletedToast: 'ਜਵਾਬ ਮਿਟਾਇਆ ਗਿਆ',
    commentDeletedToast: 'ਟਿੱਪਣੀ ਮਿਟਾਈ ਗਈ',
    unblockBtn: 'ਅਨਬਲੌਕ',
    postBtn: 'ਪੋਸਟ ਕਰੋ',
    addCommentPh: 'ਟਿੱਪਣੀ ਲਿਖੋ...',
    writeHelpPh: 'ਲਿਖੋ ਕਿ ਤੁਸੀਂ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦੇ ਹੋ...',
    writeRequestPh: 'ਲਿਖੋ ਕਿ ਤੁਹਾਨੂੰ ਕੀ ਚਾਹੀਦਾ ਹੈ ਜਾਂ ਪਿਕਅੱਪ ਸਮਾਂ...',
    quickVoiceNote: 'ਤੁਰੰਤ ਵੌਇਸ ਨੋਟ',
    micBtn: 'ਮਾਈਕ',
    stopSendBtn: 'ਰੋਕੋ ਅਤੇ ਭੇਜੋ',
    recordingLabel: 'ਰਿਕਾਰਡ ਹੋ ਰਿਹਾ ਹੈ...',
    valid24hThread: '24 ਘੰਟੇ ਵੈਧ ਥ੍ਰੈਡ',
    needBadge: 'ਲੋੜ',
    giveHelpBadge: 'ਮਦਦ ਦਿਓ',
    nearbyRadar: 'ਨੇੜਲਾ ਰਡਾਰ',
    youLabel: 'ਤੁਸੀਂ',
    byAuthor: 'ਵੱਲੋਂ',
    categoryLabel: 'ਸ਼੍ਰੇਣੀ',
    needHelpBtn: 'ਮਦਦ ਚਾਹੀਦੀ ਹੈ',
    giveHelpBtn: 'ਮਦਦ ਦਿਓ',
    postTitlePh: 'ਛੋਟਾ ਸਿਰਲੇਖ (ਜਿਵੇਂ, 2 ਪਾਣੀ ਦੇ ਡੱਬੇ ਚਾਹੀਦੇ ਹਨ)',
    postReasonLabel: 'ਕਾਰਨ',
    wordsMaxSuffix: 'ਵੱਧ ਤੋਂ ਵੱਧ 30 ਸ਼ਬਦ',
    postReasonPh: '30 ਸ਼ਬਦਾਂ ਜਾਂ ਘੱਟ ਵਿੱਚ ਸਾਫ਼ ਲਿਖੋ...',
    addPhotoBtn: '+ ਫੋਟੋ ਜੋੜੋ',
    uploadPhotoBtn: 'ਫੋਟੋ ਅੱਪਲੋਡ',
    useCameraBtn: 'ਕੈਮਰਾ ਵਰਤੋ',
    cameraTitle: 'ਫੋਟੋ ਖਿੱਚੋ',
    cameraStarting: 'ਕੈਮਰਾ ਸ਼ੁਰੂ ਹੋ ਰਿਹਾ ਹੈ...',
    capturePhotoBtn: 'ਫੋਟੋ ਖਿੱਚੋ',
    capturingPhotoBtn: 'ਫੋਟੋ ਸੇਵ ਹੋ ਰਹੀ ਹੈ...',
    flipCameraBtn: 'ਕੈਮਰਾ ਬਦਲੋ',
    cameraBackBtn: 'ਪਿੱਛੇ',
    deviceCameraFallbackBtn: 'ਡਿਵਾਈਸ ਕੈਮਰਾ / ਫ਼ਾਈਲ ਚੁਣੋ',
    cameraUnavailableHint: 'ਲਾਈਵ ਕੈਮਰਾ ਉਪਲਬਧ ਨਹੀਂ ਹੈ ਜਾਂ ਇਜਾਜ਼ਤ ਨਹੀਂ ਮਿਲੀ। ਹੇਠਾਂ ਡਿਵਾਈਸ ਕੈਮਰਾ / ਫ਼ਾਈਲ ਚੁਣੋ ਵਰਤੋ।',
    cameraCaptureFailed: 'ਕੈਮਰੇ ਤੋਂ ਫੋਟੋ ਨਹੀਂ ਲਈ ਜਾ ਸਕੀ। ਹੇਠਾਂ ਡਿਵਾਈਸ ਕੈਮਰਾ / ਫ਼ਾਈਲ ਚੁਣੋ ਵਰਤੋ।',
    cameraFrontLabel: 'ਫਰੰਟ',
    cameraRearLabel: 'ਰਿਅਰ',
    photoUploadedToast: 'ਫੋਟੋ ਅੱਪਲੋਡ ਹੋ ਗਈ 📷',
    postToFeedBtn: 'ਨੇੜਲੀ ਮਦਦ ਵਿੱਚ ਪੋਸਟ ਕਰੋ',
    catTipPlants: 'ਟਿਪਸ ਅਤੇ ਟ੍ਰਿਕਸ (ਪੌਦੇ ਉਗਾਓ)',
    catKnowledgeExp: 'ਗਿਆਨ ਅਤੇ ਤਜਰਬਾ',
    thanksBtn: 'ਧੰਨਵਾਦ',
    commentBtn: 'ਟਿੱਪਣੀ',
    repostBtn: 'ਰੀਪੋਸਟ',
    dailyCheckInTitle: 'ਰੋਜ਼ਾਨਾ ਸਿਹਤ ਚੈੱਕ-ਇਨ',
    dailyCheckInSub: 'ਆਪਣੇ ਡਾਟਾ ਮੈਟ੍ਰਿਕਸ ਸਿੰਕ ਕਰਨ ਲਈ ਸਲਾਈਡਰ ਸੈੱਟ ਕਰੋ',
    saveSyncMetrics: 'ਸੇਵ ਕਰੋ ਅਤੇ ਡਾਟਾ ਸਿੰਕ ਕਰੋ',
    syncedViaCheckin: 'ਚੈੱਕ-ਇਨ ਰਾਹੀਂ ਸਿੰਕ ✎',
    installAppBtn: 'ਸਹਵੈੱਲ ਐਪ ਇੰਸਟਾਲ ਕਰੋ',
    installMobileBtn: 'ਮੋਬਾਈਲ ਐਪ ਵਜੋਂ ਇੰਸਟਾਲ ਕਰੋ',
    onLabel: 'ਚਾਲੂ',
    offLabel: 'ਬੰਦ',
    gotIt: 'ਸਮਝ ਗਿਆ',
    pillarNothingness: 'ਸ਼ਾਂਤੀ',
    pillarPureness: 'ਸ਼ੁੱਧਤਾ',
    pillarGratitude: 'ਸ਼ੁਕਰਗੁਜ਼ਾਰੀ',
    pillarBalanceEnergy: 'ਸੰਤੁਲਿਤ ਊਰਜਾ',
    pillarKindness: 'ਦਿਆਲਤਾ',
    pillarPhysicalActivity: 'ਸਰੀਰਕ ਗਤੀਵਿਧੀ',
    foodSafetyModalTitle: 'ਭੋਜਨ ਸੁਰੱਖਿਆ ਨਿਯਮ',
    foodSafetyIntro: 'ਭੋਜਨ ਸਾਂਝਾ ਕਰਦੇ ਸਮੇਂ ਗੁਆਂਢੀਆਂ ਦੀ ਸੁਰੱਖਿਆ ਯਕੀਨੀ ਬਣਾਓ:',
    foodSafetyRule1Title: '#1 ਭੋਜਨ ਸੁਰੱਖਿਆ ਨਿਯਮ',
    foodSafetyRule1Desc: 'ਸਿਰਫ਼ ਉਹੀ ਭੋਜਨ ਸਾਂਝਾ ਕਰੋ ਜੋ ਤੁਸੀਂ ਆਪ ਖਾਣ ਵਿੱਚ ਖੁਸ਼ ਹੋਵੋ। 100% ਯਕੀਨ ਨਹੀਂ ਹੈ? ਤਾਂ ਸੂਚੀ ਵਿੱਚ ਨਾ ਪਾਓ।',
    foodSafetyRule2Title: 'ਐਲਰਜੀ ਜਾਣਕਾਰੀ (Allergens)',
    foodSafetyRule2Desc: 'ਐਲਰਜੀ ਬਾਰੇ ਸਹੀ ਜਾਣਕਾਰੀ ਦਿਓ, ਪੈਕੇਜਿੰਗ ਚੈੱਕ ਕਰੋ, ਜੇ ਪੱਕਾ ਨਹੀਂ ਪਤਾ ਤਾਂ ਅੰਦਾਜ਼ਾ ਨਾ ਲਗਾਓ।',
    foodSafetyRule3Title: 'ਤਾਰੀਖ਼ ਦੇ ਨਿਸ਼ਾਨ (Date marks)',
    foodSafetyRule3Desc: 'ਘਰ ਦਾ ਭੋਜਨ ਸਾਂਝਾ ਕਰਦੇ ਸਮੇਂ: "Use By" ਸੁਰੱਖਿਆ ਤਾਰੀਖ਼ ਤੋਂ ਬਾਅਦ ਕਦੇ ਪੋਸਟ ਨਾ ਕਰੋ; "Best Before" ਜਾਂ ਬਿਨਾਂ ਤਾਰੀਖ਼ ਵਾਲਾ ਭੋਜਨ ਸਿਰਫ਼ ਤਾਂ ਹੀ ਸਾਂਝਾ ਕਰੋ ਜੇ ਦੇਖਣ ਅਤੇ ਸੁੰਘਣ ਵਿੱਚ ਤਾਜ਼ਾ ਲੱਗੇ।',
    foodSafetyRule4Title: 'ਤਾਪਮਾਨ ਕੰਟਰੋਲ',
    foodSafetyRule4Desc: 'ਠੰਢੇ ਭੋਜਨ ਨੂੰ 5°C (41°F) ਜਾਂ ਘੱਟ ਉੱਤੇ ਰੱਖੋ; ਫ਼ਰੋਜ਼ਨ ਭੋਜਨ ਨੂੰ -18°C (0°F) ਜਾਂ ਘੱਟ ਉੱਤੇ ਰੱਖੋ।',
    foodSafetyRule5Title: 'ਕੋਈ ਸਮੱਸਿਆ ਦਿਖੇ? ਰਿਪੋਰਟ ਕਰੋ',
    foodSafetyRule5Desc: 'ਮਿਆਰਾਂ ਉੱਤੇ ਖਰੇ ਨਾ ਉਤਰਨ ਵਾਲੇ ਭੋਜਨ ਦੀ ਰਿਪੋਰਟ ਕਰਨ ਲਈ ਪੋਸਟ ਉੱਤੇ 🚩 ਫਲੈਗ ਬਟਨ ਵਰਤੋ।',
    foodSafetyAgreeReturnBtn: 'ਸਹਿਮਤ ਹੋਵੋ ਅਤੇ ਪੋਸਟ ਉੱਤੇ ਵਾਪਸ ਜਾਓ',
    foodSafetyBackBtn: 'ਪਿੱਛੇ',
    foodSafetyBannerTitle: 'ਭੋਜਨ ਸਾਂਝਾ ਸੁਰੱਖਿਆ',
    foodSafetyBannerHint: 'ਭੋਜਨ ਸਾਂਝਾ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਕਿਰਪਾ ਕਰਕੇ ਸਾਡੇ 5 ਭੋਜਨ ਸੁਰੱਖਿਆ ਨਿਯਮ ਪੜ੍ਹੋ ਅਤੇ ਸਵੀਕਾਰ ਕਰੋ।',
    readFoodSafetyRulesBtn: 'ਭੋਜਨ ਸੁਰੱਖਿਆ ਨਿਯਮ ਪੜ੍ਹੋ',
    foodSafetyConsentLabel: 'ਮੈਂ 5 ਭੋਜਨ ਸੁਰੱਖਿਆ ਨਿਯਮ ਪੜ੍ਹ ਲਏ ਹਨ ਅਤੇ ਇਸ ਭੋਜਨ ਪੋਸਟ ਲਈ ਉਨ੍ਹਾਂ ਦੀ ਪਾਲਣਾ ਕਰਨ ਲਈ ਸਹਿਮਤ ਹਾਂ।',
    foodSafetyRequiredError: 'ਕਿਰਪਾ ਕਰਕੇ ਭੋਜਨ ਸਾਂਝਾ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਭੋਜਨ ਸੁਰੱਖਿਆ ਨਿਯਮਾਂ ਨੂੰ ਸਵੀਕਾਰ ਕਰੋ।',
    foodSafetyPill: 'ਭੋਜਨ ਸੁਰੱਖਿਆ',
    foodSafetyMenuBtn: 'ਭੋਜਨ ਸੁਰੱਖਿਆ ਨਿਯਮ',
    pickupTimeLabel: 'ਪਿਕਅੱਪ ਸਮਾਂ',
    pickupFromLabel: 'ਤੋਂ',
    pickupToLabel: 'ਤੱਕ',
    pickupPresetMorning: '9 AM – 12 PM',
    pickupPresetAfternoon: '12 PM – 5 PM',
    pickupPresetEvening: '5 PM – 9 PM',
    pickupTimePreviewEmpty: 'ਪਿਕਅੱਪ ਸਮਾਂ ਚੁਣੋ',
    pickupTimeRequiredErr: 'ਕਿਰਪਾ ਕਰਕੇ ਪਿਕਅੱਪ ਸਮਾਂ ਚੁਣੋ',
    pickupTimeInvalidErr: 'ਪਿਕਅੱਪ ਸਮਾਪਤੀ ਸਮਾਂ ਸ਼ੁਰੂਆਤੀ ਸਮੇਂ ਤੋਂ ਬਾਅਦ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ',
    giveHelpValidationErr: 'ਕਿਰਪਾ ਕਰਕੇ ਸਿਰਲੇਖ ਦਰਜ ਕਰੋ ਅਤੇ ਪਿਕਅੱਪ ਸਮਾਂ ਚੁਣੋ',
    feedValidationErr: 'ਕਿਰਪਾ ਕਰਕੇ ਸਿਰਲੇਖ ਅਤੇ ਕਾਰਨ ਦਰਜ ਕਰੋ'
  }
};

const WELLNESS_PILLARS = [
  { key: 'nothingness', labelKey: 'pillarNothingness', label: 'Nothingness', region: 'Crown', icon: '🟣', barHex: '#A855F7', textClass: 'text-purple-700 dark:text-purple-300', glowCx: 180, glowCy: 24, baseR: 8, spanR: 11 },
  { key: 'pureness', labelKey: 'pillarPureness', label: 'Pureness', region: 'Throat', icon: '🩵', barHex: '#38BDF8', textClass: 'text-sky-700 dark:text-sky-300', glowCx: 180, glowCy: 95, baseR: 14, spanR: 15 },
  { key: 'gratitude', labelKey: 'pillarGratitude', label: 'Gratitude', region: 'Heart', icon: '💗', barHex: '#F43F5E', textClass: 'text-rose-700 dark:text-rose-300', glowCx: 180, glowCy: 135, baseR: 16, spanR: 18 },
  { key: 'balanceEnergy', labelKey: 'pillarBalanceEnergy', label: 'Balance Energy', region: 'Solar Plexus', icon: '✨', barHex: '#FACC15', textClass: 'text-amber-700 dark:text-amber-300', glowCx: 180, glowCy: 176, baseR: 16, spanR: 18 },
  { key: 'kindness', labelKey: 'pillarKindness', label: 'Kindness', region: 'Palm', icon: '🧡', barHex: '#FB923C', textClass: 'text-orange-700 dark:text-orange-300', glowCx: 121, glowCy: 195, baseR: 8, spanR: 10 },
  { key: 'physicalActivity', labelKey: 'pillarPhysicalActivity', label: 'Physical Activity', region: 'Legs', icon: '💚', barHex: '#4ADE80', textClass: 'text-emerald-700 dark:text-emerald-300', glowCx: 196, glowCy: 256, baseR: 18, spanR: 20 }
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

function createInitialHealth() {
  return {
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
  health: createInitialHealth(),
  activityLog: [],
  blockedUsers: []
};

let splashAutoTimer = null;
let liveSyncTimer = null;
let activeModalSession = 0;
let lastRenderedRoute = { screen: null, activeTab: null, homeSubTab: null };
let geoRequested = false;
let draftPost = { type: 'NEED', category: 'Food', title: '', reason: '', pickupFrom: '', pickupTo: '', image: '', foodSafetyAccepted: false };
let draftCommunity = { title: '', text: '', category: 'Tips & Tricks (Grow Plants)', image: '' };
let activeWellnessMetricKey = null;
let checkInDraftPillars = null;

const API_TIMEOUT_MS = 25000;
const inFlightActions = new Set();

async function runWithActionLock(lockKey, btnEl, fn) {
  if (inFlightActions.has(lockKey)) return;
  inFlightActions.add(lockKey);
  const targetBtn = btnEl && 'disabled' in btnEl ? btnEl : null;
  if (targetBtn) targetBtn.disabled = true;
  try {
    return await fn();
  } finally {
    inFlightActions.delete(lockKey);
    if (targetBtn && targetBtn.isConnected) targetBtn.disabled = false;
  }
}

function resetSessionState() {
  clearInterval(liveSyncTimer);
  liveSyncTimer = null;
  clearTimeout(splashAutoTimer);
  splashAutoTimer = null;
  closeDrawer();
  closeModal();
  state.isLoggedIn = false;
  state.isSigningIn = false;
  state.isSyncing = false;
  state.loginError = '';
  state.onboardingStep = 0;
  state.screen = 'login';
  state.activeTab = 'home';
  state.homeSubTab = 'feed';
  state.feedFilter = 'All';
  state.mapFilter = 'All';
  state.communityFilter = 'All';
  state.selectedMapPinId = null;
  state.radiusKm = 10;
  state.locationPrivacy = true;
  state.notificationsEnabled = true;
  state.fullWidthDesktop = false;
  state.userCoords = { lat: null, lng: null };
  geoRequested = false;
  state.profile = { id: '', name: '', email: '', location: '', bio: '' };
  state.feedPosts = [];
  state.communityPosts = [];
  state.health = createInitialHealth();
  state.activityLog = [];
  state.blockedUsers = [];
  draftPost = { type: 'NEED', category: 'Food', title: '', reason: '', pickupFrom: '', pickupTo: '', image: '', foodSafetyAccepted: false };
  draftCommunity = { title: '', text: '', category: 'Tips & Tricks (Grow Plants)', image: '' };
  activeWellnessMetricKey = null;
  checkInDraftPillars = null;
  lastRenderedRoute = { screen: null, activeTab: null, homeSubTab: null };
  applyFrameModeFromState();
}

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
      const normalizedApiPath = String(path || '').split('?')[0];
      if (
        res.status === 401 &&
        normalizedApiPath !== '/api/bootstrap' &&
        normalizedApiPath !== '/api/auth/google' &&
        normalizedApiPath !== '/api/auth/session'
      ) {
        resetSessionState();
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
      location: payload.user.location || '',
      bio: payload.user.bio || ''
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
    if (!state.locationPrivacy) {
      state.userCoords = { lat: null, lng: null };
      geoRequested = false;
    }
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
    const res = await apiRequest(appendCoordsQuery('/api/profile'), { method: 'PATCH', body: patch });
    if (res.feedPosts) state.feedPosts = res.feedPosts;
    if (res.communityPosts) state.communityPosts = res.communityPosts;
    if (res.user) {
      hydrateFromServer({ user: res.user });
    }
    return true;
  } catch (err) {
    showToast(err.message, 'error');
    return false;
  }
}

function isUserActivelyTypingOrInModal() {
  const activeEl = document.activeElement;
  const isTyping = activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA' || activeEl.tagName === 'SELECT');
  const modalOpen = !document.getElementById('modalOverlay')?.classList.contains('hidden');
  return Boolean(isTyping || modalOpen);
}

async function refreshDataFromServer(silent = false) {
  if (!state.isLoggedIn || state.isSyncing) return;
  if (silent && isUserActivelyTypingOrInModal()) return;

  state.isSyncing = true;
  const syncBtn = document.getElementById('headerSyncBtn');
  const syncIcon = document.getElementById('headerSyncIcon');
  if (!silent && syncBtn) syncBtn.disabled = true;
  if (!silent && syncIcon) syncIcon.classList.add('animate-spin', 'text-emerald-700', 'dark:text-emerald-400');

  try {
    const payload = await apiRequest(appendCoordsQuery('/api/bootstrap'));
    hydrateFromServer(payload);
    state.isSyncing = false;
    if (!(silent && isUserActivelyTypingOrInModal())) {
      render();
    }
    if (!silent) showToast(t('syncedToast'), 'info');
  } catch (err) {
    state.isSyncing = false;
    if (!silent) showToast(err.message, 'error');
  } finally {
    state.isSyncing = false;
    const btnAfter = document.getElementById('headerSyncBtn');
    const iconAfter = document.getElementById('headerSyncIcon');
    if (btnAfter) btnAfter.disabled = false;
    if (iconAfter) iconAfter.classList.remove('animate-spin', 'text-emerald-700', 'dark:text-emerald-400');
  }
}

function appendCoordsQuery(path) {
  if (state.locationPrivacy === false) return path;
  if (state.userCoords && Number.isFinite(state.userCoords.lat) && Number.isFinite(state.userCoords.lng)) {
    const sep = path.includes('?') ? '&' : '?';
    return `${path}${sep}lat=${encodeURIComponent(state.userCoords.lat)}&lng=${encodeURIComponent(state.userCoords.lng)}`;
  }
  return path;
}

function requestBrowserLocation(onResolved) {
  if (state.locationPrivacy === false) return;
  if (!navigator.geolocation) return;
  if (geoRequested && state.userCoords.lat !== null) return;
  geoRequested = true;
  try {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        if (state.locationPrivacy === false) return;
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
  if (!state.isLoggedIn || state.locationPrivacy === false) return;
  try {
    const prevFeedDigest = JSON.stringify(state.feedPosts.map((p) => [p.id, p.distance, p.x, p.y]));
    const res = await apiRequest('/api/profile', { method: 'PATCH', body: { lat, lng } });
    if (state.locationPrivacy === false) return;
    if (res && Array.isArray(res.feedPosts)) {
      state.feedPosts = res.feedPosts;
      const nextFeedDigest = JSON.stringify(state.feedPosts.map((p) => [p.id, p.distance, p.x, p.y]));
      if (nextFeedDigest !== prevFeedDigest && !isUserActivelyTypingOrInModal()) {
        render();
      }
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

function tCommunityCategory(cat) {
  if (cat === 'Knowledge & Experience') return t('catKnowledgeExp');
  return t('catTipPlants');
}

function tPillarLabel(key) {
  const found = WELLNESS_PILLARS.find((item) => item.key === key);
  return found ? t(found.labelKey) : key;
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

let activeToastTimer = null;

function showToast(msg, type = 'success') {
  const box = document.getElementById('toastContainer');
  if (!box) return;
  if (activeToastTimer) {
    clearTimeout(activeToastTimer);
    activeToastTimer = null;
  }
  box.innerHTML = '';
  const el = document.createElement('div');
  const bg = type === 'error' ? 'bg-rose-600' : type === 'info' ? 'bg-slate-900' : 'bg-emerald-700';
  el.className = `${bg} text-white text-xs font-extrabold px-4 py-2.5 rounded-full shadow-lg text-center animate-fade-in`;
  el.textContent = msg;
  box.appendChild(el);
  activeToastTimer = setTimeout(() => {
    activeToastTimer = null;
    el.remove();
  }, 2600);
}

function applyTheme() {
  document.documentElement.classList.toggle('dark', state.theme === 'dark');
  document.documentElement.lang = state.language || 'en';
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
  if (label) {
    label.textContent = state.fullWidthDesktop ? t('frameMobile') : t('frameFullWidth');
  }
  if (!shell) return;
  if (state.fullWidthDesktop) {
    shell.classList.remove('md:max-w-[430px]', 'md:rounded-[40px]', 'md:border-[8px]', 'md:h-[92vh]', 'md:max-h-[860px]');
    shell.classList.add('md:max-w-3xl', 'md:h-[96vh]', 'md:rounded-3xl');
  } else {
    shell.classList.add('md:max-w-[430px]', 'md:rounded-[40px]', 'md:border-[8px]', 'md:h-[92vh]', 'md:max-h-[860px]');
    shell.classList.remove('md:max-w-3xl', 'md:h-[96vh]', 'md:rounded-3xl');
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
    Food: { icon: '🍲', pill: 'bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300', pinBg: '#E11D48' },
    Water: { icon: '💧', pill: 'bg-sky-100 text-sky-700 dark:bg-sky-950/70 dark:text-sky-300', pinBg: '#0284C7' },
    Health: { icon: '❤️', pill: 'bg-red-100 text-red-700 dark:bg-red-950/70 dark:text-red-300', pinBg: '#DC2626' },
    Tools: { icon: '🛠️', pill: 'bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300', pinBg: '#B45309' },
    Ride: { icon: '🚗', pill: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300', pinBg: '#047857' },
    Education: { icon: '📚', pill: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300', pinBg: '#4F46E5' },
    Lift: { icon: '📦', pill: 'bg-purple-100 text-purple-700 dark:bg-purple-950/70 dark:text-purple-300', pinBg: '#7C3AED' },
    Others: { icon: '✨', pill: 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200', pinBg: '#475569' }
  };
  return map[cat] || map.Others;
}

/* =========================================================================
   4. CUSTOM SVG ARTWORK (Sahwell Logo & 6-Pillar Human Silhouette)
   ========================================================================= */
let sahwellLogoUid = 0;

function getSahwellLogoSVG(size = 84) {
  const uid = ++sahwellLogoUid;
  const soleGradId = `sahwellSoleGrad_${uid}`;
  const toeTopGradId = `sahwellToeTop_${uid}`;
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="shrink-0">
      <defs>
        <linearGradient id="${soleGradId}" x1="15" y1="55" x2="95" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#10B981"/>
          <stop offset="48%" stop-color="#10B981"/>
          <stop offset="52%" stop-color="#F43F5E"/>
          <stop offset="100%" stop-color="#E11D48"/>
        </linearGradient>
        <linearGradient id="${toeTopGradId}" x1="80" y1="20" x2="100" y2="45" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#10B981"/>
          <stop offset="100%" stop-color="#059669"/>
        </linearGradient>
      </defs>
      <g transform="translate(-5 -4)">
        <path d="M18 74 C16 58, 34 54, 49 60 C62 65, 70 46, 84 52 C98 58, 97 86, 80 99 C61 113, 21 103, 18 74 Z"
              fill="url(#${soleGradId})" stroke="#0F172A" stroke-width="2.6" stroke-linejoin="round"/>
        <ellipse cx="90" cy="31" rx="8.5" ry="10.5" transform="rotate(22 90 31)" fill="url(#${toeTopGradId})" stroke="#0F172A" stroke-width="2.2"/>
        <ellipse cx="103" cy="45" rx="6.5" ry="7.8" transform="rotate(28 103 45)" fill="#10B981" stroke="#0F172A" stroke-width="2"/>
        <ellipse cx="107" cy="60" rx="5.5" ry="6.5" transform="rotate(32 107 60)" fill="#F43F5E" stroke="#0F172A" stroke-width="2"/>
        <ellipse cx="105" cy="74" rx="4.8" ry="5.6" transform="rotate(36 105 74)" fill="#F43F5E" stroke="#0F172A" stroke-width="2"/>
        <ellipse cx="99" cy="86" rx="4.2" ry="4.8" transform="rotate(40 99 86)" fill="#F43F5E" stroke="#0F172A" stroke-width="2"/>
      </g>
    </svg>
  `;
}

function getWellnessSilhouetteSVG(pillars, interactive = false, activeKey = null) {
  const p = pillars || state.health.pillars;
  const op = (val) => (0.24 + (Number(val || 0) / 100) * 0.76).toFixed(2);
  const rad = (val, base, span) => (base + (Number(val || 0) / 100) * span).toFixed(1);
  const avgVal = Math.round(
    (Number(p.nothingness || 0) +
      Number(p.pureness || 0) +
      Number(p.gratitude || 0) +
      Number(p.balanceEnergy || 0) +
      Number(p.kindness || 0) +
      Number(p.physicalActivity || 0)) /
      6
  );
  const calloutAttrs = (key) =>
    interactive
      ? `role="button" tabindex="0" aria-label="${escapeHTML(tPillarLabel(key))}" data-action="focus-metric" data-key="${key}" class="cursor-pointer transition-transform focus:outline-none"`
      : '';
  const isAct = (key) => activeKey === key;
  const fontSz = state.language === 'en' ? '10' : '9';

  return `
    <svg id="wellnessBodySVG" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 350" class="w-full max-w-[340px] mx-auto select-none overflow-visible">
      <defs>
        <radialGradient id="ambientHaloGrad" cx="50%" cy="48%" r="50%">
          <stop offset="0%" stop-color="#10B981" stop-opacity="${(0.10 + (avgVal / 100) * 0.16).toFixed(2)}"/>
          <stop offset="55%" stop-color="#38BDF8" stop-opacity="0.06"/>
          <stop offset="100%" stop-color="#A855F7" stop-opacity="0"/>
        </radialGradient>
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
          <stop offset="100%" stop-color="#F43F5E" stop-opacity="0"/>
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
          <stop offset="0%" stop-color="#22C55E" stop-opacity="${op(p.physicalActivity)}"/>
          <stop offset="60%" stop-color="#86EFAC" stop-opacity="${(op(p.physicalActivity) * 0.4).toFixed(2)}"/>
          <stop offset="100%" stop-color="#22C55E" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="serenityBodyGrad" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stop-color="#0F766E"/>
          <stop offset="48%" stop-color="#115E59"/>
          <stop offset="100%" stop-color="#1E293B"/>
        </linearGradient>
        <linearGradient id="serenityEdgeGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#C084FC" stop-opacity="0.9"/>
          <stop offset="35%" stop-color="#38BDF8" stop-opacity="0.9"/>
          <stop offset="68%" stop-color="#FB7185" stop-opacity="0.85"/>
          <stop offset="100%" stop-color="#34D399" stop-opacity="0.95"/>
        </linearGradient>
        <linearGradient id="meridianLine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#A855F7" stop-opacity="0.85"/>
          <stop offset="28%" stop-color="#38BDF8" stop-opacity="0.8"/>
          <stop offset="52%" stop-color="#F43F5E" stop-opacity="0.8"/>
          <stop offset="76%" stop-color="#FACC15" stop-opacity="0.8"/>
          <stop offset="100%" stop-color="#22C55E" stop-opacity="0.85"/>
        </linearGradient>
        <clipPath id="serenityFigureClip">
          <path d="M180 41 C191.5 41, 200 50, 200 62 C200 72.5, 192.5 81, 183 82.8 L183 89 C199 91.5, 212 100, 219 113 L236 154 C242 169, 239 186, 228 197 L214 209 C229 216, 241 229, 244 245 C247 262, 234 277, 215 278 L145 278 C126 277, 113 262, 116 245 C119 229, 131 216, 146 209 L132 197 C121 186, 118 169, 124 154 L141 113 C148 100, 161 91.5, 177 89 L177 82.8 C167.5 81, 160 72.5, 160 62 C160 50, 168.5 41, 180 41 Z"/>
        </clipPath>
      </defs>

      <!-- Serene Mandala Backdrop & Grounding Shadow -->
      <circle cx="180" cy="176" r="118" fill="url(#ambientHaloGrad)"/>
      <circle cx="180" cy="176" r="106" fill="none" stroke="#10B981" stroke-width="1" stroke-dasharray="4 6" opacity="0.28"/>
      <circle cx="180" cy="176" r="78" fill="none" stroke="#38BDF8" stroke-width="1" opacity="0.22"/>
      <ellipse cx="180" cy="300" rx="68" ry="8" fill="#0F766E" opacity="0.16"/>
      <ellipse cx="180" cy="296" rx="46" ry="5" fill="#10B981" opacity="0.18"/>

      <g class="figure-float">
        <!-- Crown Halo & Orb (Nothingness) -->
        <circle cx="180" cy="24" r="13" fill="none" stroke="#C084FC" stroke-width="1" stroke-dasharray="2.5 3" opacity="0.55"/>
        <circle id="glow_nothingness" cx="180" cy="24" r="${rad(p.nothingness, 11, 13)}" fill="url(#auraNothingness)" class="smooth-svg-node aura-breathe"/>

        <!-- Meditative Seated Figure: Head, Flowing Torso, Calm Arms & Crossed Base -->
        <path d="M180 41 C191.5 41, 200 50, 200 62 C200 72.5, 192.5 81, 183 82.8 L183 89 C199 91.5, 212 100, 219 113 L236 154 C242 169, 239 186, 228 197 L214 209 C229 216, 241 229, 244 245 C247 262, 234 277, 215 278 L145 278 C126 277, 113 262, 116 245 C119 229, 131 216, 146 209 L132 197 C121 186, 118 169, 124 154 L141 113 C148 100, 161 91.5, 177 89 L177 82.8 C167.5 81, 160 72.5, 160 62 C160 50, 168.5 41, 180 41 Z"
              fill="url(#serenityBodyGrad)" stroke="url(#serenityEdgeGrad)" stroke-width="1.8" stroke-linejoin="round"/>

        <!-- Subtle Inner Posture Contours (Arms, Poised Hands & Crossed Legs) -->
        <path d="M150 124 C143 145, 137 166, 142 180 C147 192, 161 198, 175 198"
              fill="none" stroke="#99F6E4" stroke-width="1.2" stroke-linecap="round" opacity="0.42"/>
        <path d="M210 124 C217 145, 223 166, 218 180 C213 192, 199 198, 185 198"
              fill="none" stroke="#99F6E4" stroke-width="1.2" stroke-linecap="round" opacity="0.42"/>
        <path d="M133 252 C148 242, 166 244, 180 256 C194 244, 212 242, 227 252"
              fill="none" stroke="#5EEAD4" stroke-width="1.3" stroke-linecap="round" opacity="0.45"/>

        <!-- Clipped Inner Pillar Radiance -->
        <g clip-path="url(#serenityFigureClip)">
          <circle id="glow_pureness" cx="180" cy="98" r="${rad(p.pureness, 15, 16)}" fill="url(#auraPureness)" class="smooth-svg-node aura-breathe"/>
          <circle id="glow_gratitude" cx="180" cy="140" r="${rad(p.gratitude, 18, 20)}" fill="url(#auraGratitude)" class="smooth-svg-node aura-breathe"/>
          <circle id="glow_balanceEnergy" cx="180" cy="184" r="${rad(p.balanceEnergy, 18, 20)}" fill="url(#auraBalance)" class="smooth-svg-node aura-breathe"/>
          <circle id="glow_kindness" cx="136" cy="204" r="${rad(p.kindness, 14, 15)}" fill="url(#auraKindness)" class="smooth-svg-node aura-breathe"/>
          <circle id="glow_physicalActivity" cx="196" cy="256" r="${rad(p.physicalActivity, 19, 21)}" fill="url(#auraActivity)" class="smooth-svg-node aura-breathe"/>
        </g>

        <!-- Central Energy Channel & Node Cores -->
        <line x1="180" y1="28" x2="180" y2="256" stroke="url(#meridianLine)" stroke-width="1.5" stroke-dasharray="2.5 3.5" opacity="0.85"/>
        <circle cx="180" cy="24" r="4.5" fill="#A855F7" stroke="#FFFFFF" stroke-width="1.3"/>
        <circle cx="180" cy="98" r="4.2" fill="#38BDF8" stroke="#FFFFFF" stroke-width="1.3"/>
        <circle cx="180" cy="140" r="4.8" fill="#F43F5E" stroke="#FFFFFF" stroke-width="1.3"/>
        <circle cx="180" cy="184" r="4.4" fill="#EAB308" stroke="#FFFFFF" stroke-width="1.3"/>
        <circle cx="136" cy="204" r="4.2" fill="#FB923C" stroke="#FFFFFF" stroke-width="1.3"/>
        <circle cx="196" cy="256" r="4.4" fill="#22C55E" stroke="#FFFFFF" stroke-width="1.3"/>
      </g>

      <!-- Rounded Interactive Callout Pills (WCAG AA Contrast & EN/HI/PA Safe Widths) -->
      <g id="callout_nothingness" ${calloutAttrs('nothingness')}>
        <polyline points="110,36 128,36 146,24 171,24" fill="none" stroke="#A855F7" stroke-width="${isAct('nothingness') ? '2.2' : '1.4'}" stroke-linecap="round"/>
        <circle cx="171" cy="24" r="2.2" fill="#A855F7"/>
        <rect x="8" y="23" width="102" height="26" rx="13" fill="#FAF5FF" stroke="#A855F7" stroke-width="${isAct('nothingness') ? '2.2' : '1.4'}"/>
        <text x="59" y="39.5" text-anchor="middle" fill="#6B21A8" font-size="${fontSz}" font-weight="800">${escapeHTML(tPillarLabel('nothingness'))}</text>
      </g>

      <g id="callout_pureness" ${calloutAttrs('pureness')}>
        <line x1="106" y1="98" x2="171" y2="98" stroke="#0EA5E9" stroke-width="${isAct('pureness') ? '2.2' : '1.4'}" stroke-linecap="round"/>
        <circle cx="171" cy="98" r="2.2" fill="#0EA5E9"/>
        <rect x="10" y="85" width="96" height="26" rx="13" fill="#F0F9FF" stroke="#38BDF8" stroke-width="${isAct('pureness') ? '2.2' : '1.4'}"/>
        <text x="58" y="101.5" text-anchor="middle" fill="#0369A1" font-size="${fontSz}" font-weight="800">${escapeHTML(tPillarLabel('pureness'))}</text>
      </g>

      <g id="callout_gratitude" ${calloutAttrs('gratitude')}>
        <line x1="189" y1="140" x2="252" y2="140" stroke="#F43F5E" stroke-width="${isAct('gratitude') ? '2.2' : '1.4'}" stroke-linecap="round"/>
        <circle cx="189" cy="140" r="2.2" fill="#F43F5E"/>
        <rect x="252" y="127" width="98" height="26" rx="13" fill="#FFF1F2" stroke="#F43F5E" stroke-width="${isAct('gratitude') ? '2.2' : '1.4'}"/>
        <text x="301" y="143.5" text-anchor="middle" fill="#9F1239" font-size="${fontSz}" font-weight="800">${escapeHTML(tPillarLabel('gratitude'))}</text>
      </g>

      <g id="callout_balanceEnergy" ${calloutAttrs('balanceEnergy')}>
        <line x1="189" y1="184" x2="244" y2="184" stroke="#EAB308" stroke-width="${isAct('balanceEnergy') ? '2.2' : '1.4'}" stroke-linecap="round"/>
        <circle cx="189" cy="184" r="2.2" fill="#EAB308"/>
        <rect x="244" y="171" width="108" height="26" rx="13" fill="#FEFCE8" stroke="#EAB308" stroke-width="${isAct('balanceEnergy') ? '2.2' : '1.4'}"/>
        <text x="298" y="187.5" text-anchor="middle" fill="#854D0E" font-size="${fontSz}" font-weight="800">${escapeHTML(tPillarLabel('balanceEnergy'))}</text>
      </g>

      <g id="callout_kindness" ${calloutAttrs('kindness')}>
        <line x1="104" y1="204" x2="128" y2="204" stroke="#FB923C" stroke-width="${isAct('kindness') ? '2.2' : '1.4'}" stroke-linecap="round"/>
        <circle cx="128" cy="204" r="2.2" fill="#FB923C"/>
        <rect x="8" y="191" width="96" height="26" rx="13" fill="#FFF7ED" stroke="#FB923C" stroke-width="${isAct('kindness') ? '2.2' : '1.4'}"/>
        <text x="56" y="207.5" text-anchor="middle" fill="#9A3412" font-size="${fontSz}" font-weight="800">${escapeHTML(tPillarLabel('kindness'))}</text>
      </g>

      <g id="callout_physicalActivity" ${calloutAttrs('physicalActivity')}>
        <line x1="205" y1="256" x2="240" y2="256" stroke="#22C55E" stroke-width="${isAct('physicalActivity') ? '2.2' : '1.4'}" stroke-linecap="round"/>
        <circle cx="205" cy="256" r="2.2" fill="#22C55E"/>
        <rect x="240" y="243" width="112" height="26" rx="13" fill="#F0FDF4" stroke="#22C55E" stroke-width="${isAct('physicalActivity') ? '2.2' : '1.4'}"/>
        <text x="296" y="259.5" text-anchor="middle" fill="#166534" font-size="${fontSz}" font-weight="800">${escapeHTML(tPillarLabel('physicalActivity'))}</text>
      </g>
    </svg>
  `;
}

/* =========================================================================
   5. MASTER VIEW ROUTER & SPLASH / ONBOARDING / GOOGLE LOGIN SCREENS
   ========================================================================= */
function render() {
  applyTheme();
  applyFrameModeFromState();
  const root = document.getElementById('viewRoot');
  if (!root) return;

  if (state.screen === 'splash') {
    lastRenderedRoute = { screen: 'splash', activeTab: null, homeSubTab: null };
    renderSplash(root);
    return;
  }
  if (state.screen === 'onboarding') {
    lastRenderedRoute = { screen: 'onboarding', activeTab: null, homeSubTab: null };
    renderOnboarding(root);
    return;
  }
  if (state.screen === 'login') {
    lastRenderedRoute = { screen: 'login', activeTab: null, homeSubTab: null };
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
    <div role="button" tabindex="0" data-action="finish-splash" aria-label="${escapeHTML(t('splashTapContinue'))}" class="flex-1 flex flex-col items-center justify-center p-8 text-center cursor-pointer bg-gradient-to-b from-emerald-50/70 via-[#FAF9F6] to-[#FAF9F6] dark:from-emerald-950/30 dark:via-slate-900 dark:to-slate-900 animate-fade-in focus:outline-none">
      ${getSahwellLogoSVG(124)}
      <h1 class="text-3xl font-extrabold tracking-tight mt-4 text-slate-900 dark:text-white">
        Sah<span class="text-emerald-700 dark:text-emerald-400">well</span>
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
            <button type="button" data-action="set-language" data-lang="${l.code}" class="px-2 py-1 rounded-full text-[11px] font-bold transition-colors ${
              state.language === l.code
                ? 'bg-emerald-700 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }" aria-pressed="${state.language === l.code ? 'true' : 'false'}">
              ${l.label}
            </button>
          `
            )
            .join('')}
        </div>
        <button type="button" data-action="toggle-theme" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white/90 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-200 hover:border-emerald-400 dark:hover:border-emerald-500 shadow-xs transition" aria-label="${escapeHTML(t('darkMode'))}" title="${escapeHTML(t('darkMode'))}">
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
          <button type="button" data-action="skip-onboarding" class="text-xs font-extrabold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white px-2.5 py-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition">${escapeHTML(t('onboardingSkip'))}</button>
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
              <button type="button" data-action="set-onboarding-step" data-step="${i}" aria-label="Slide ${i + 1}" class="h-2 rounded-full transition-all duration-300 ${i === step ? 'w-6 bg-emerald-700' : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'}"></button>
            `
              )
              .join('')}
          </div>

          <div class="flex gap-2.5">
            ${step > 0 ? `<button type="button" data-action="onboarding-prev" class="flex-1 py-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-extrabold transition">${escapeHTML(t('onboardingBack'))}</button>` : ''}
            <button type="button" data-action="${isLast ? 'skip-onboarding' : 'onboarding-next'}" class="flex-[2] py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-lg shadow-emerald-700/20 transition">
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
    <button type="button" data-action="open-tour" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 text-[11px] font-bold text-slate-700 dark:text-slate-200 hover:border-emerald-400 dark:hover:border-emerald-500 shadow-xs transition">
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
              <div class="w-8 h-8 rounded-full border-[3px] border-emerald-200 dark:border-emerald-800 border-t-emerald-700 dark:border-t-emerald-400 animate-spin"></div>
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
                  <button type="button" data-action="dismiss-login-error" class="text-[11px] font-bold text-rose-700 dark:text-rose-300 hover:underline shrink-0" aria-label="Dismiss">✕</button>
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
              <p class="text-[10px] font-semibold text-rose-700 dark:text-rose-300">${escapeHTML(state.authConfig.loadError)}</p>
              <button type="button" data-action="retry-auth-config" class="mt-1 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold transition">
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
          ${escapeHTML(t('loginPrivacyFooter'))} •
          <a href="/privacy" class="underline text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 font-bold">
            ${escapeHTML(t('privacyPolicy'))}
          </a>
          •
          <a href="/terms" class="underline text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 font-bold">
            ${escapeHTML(t('termsOfService'))}
          </a>
          •
          <a href="/child-safety" class="underline text-emerald-700 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 font-bold">
            ${escapeHTML(t('childSafety'))}
          </a>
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

let initializedGsiClientId = null;
let initializedGsiApi = null;

function initGoogleIdentityButton() {
  const clientId = state.authConfig && state.authConfig.googleClientId;
  if (!clientId || state.isSigningIn) return;

  const renderBtn = () => {
    if (state.screen !== 'login' || state.isSigningIn) return;
    const target = document.getElementById('gsiButtonContainer');
    const gsiId = window.google && window.google.accounts && window.google.accounts.id;
    if (!target || !gsiId) return;

    target.innerHTML = '';
    if (initializedGsiClientId !== clientId || initializedGsiApi !== gsiId) {
      gsiId.initialize({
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
            if (state.locationPrivacy !== false) {
              if (state.userCoords.lat !== null && state.userCoords.lng !== null) {
                syncResolvedCoords(state.userCoords.lat, state.userCoords.lng);
              } else {
                requestBrowserLocation(syncResolvedCoords);
              }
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
      initializedGsiClientId = clientId;
      initializedGsiApi = gsiId;
    }
    gsiId.renderButton(target, {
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
            <button type="button" data-action="retry-gsi" class="px-3.5 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold transition">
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
  const prevTabContainer = document.getElementById('tabContent');
  const isSameView =
    lastRenderedRoute.screen === 'main' &&
    lastRenderedRoute.activeTab === state.activeTab &&
    (state.activeTab !== 'home' || lastRenderedRoute.homeSubTab === state.homeSubTab);
  const prevScrollTop = isSameView && prevTabContainer ? prevTabContainer.scrollTop : 0;

  lastRenderedRoute = {
    screen: 'main',
    activeTab: state.activeTab,
    homeSubTab: state.homeSubTab
  };

  root.innerHTML = `
    <header class="px-3 sm:px-4 py-3 bg-[#FAF9F6] dark:bg-slate-900 border-b border-slate-200/70 dark:border-slate-800 flex items-center justify-between gap-2 shrink-0">
      <button type="button" data-action="open-drawer" class="shrink-0 p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-700 dark:text-slate-200 shadow-xs active:scale-95 transition" aria-label="Open Menu">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" d="M4 6h16M4 12h12M4 18h16"/></svg>
      </button>

      <button type="button" data-action="go-home-feed" class="flex items-center gap-1.5 sm:gap-2 min-w-0">
        ${getSahwellLogoSVG(28)}
        <span class="font-extrabold text-[15px] sm:text-lg tracking-tight text-slate-900 dark:text-white truncate">${escapeHTML(t('appName'))}</span>
      </button>

      <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <button id="headerSyncBtn" type="button" data-action="sync-now" ${state.isSyncing ? 'disabled' : ''} class="w-9 h-9 shrink-0 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-emerald-700 dark:hover:text-emerald-300 hover:border-emerald-300 dark:hover:border-emerald-700 shadow-xs active:scale-95 transition flex items-center justify-center disabled:opacity-70" title="${escapeHTML(t('syncTooltip'))}" aria-label="${escapeHTML(t('syncTooltip'))}">
          <svg id="headerSyncIcon" class="w-4 h-4 ${state.isSyncing ? 'animate-spin text-emerald-700 dark:text-emerald-400' : ''}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
            <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
            <path d="M16 16h5v5" />
          </svg>
        </button>
        <button type="button" data-action="go-home-map" class="inline-flex items-center gap-1 h-9 px-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200/80 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100/70 dark:hover:bg-emerald-900/50 text-xs font-extrabold whitespace-nowrap shrink-0 active:scale-95 transition">
          <svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span>${state.radiusKm} ${escapeHTML(t('km'))}</span>
        </button>
      </div>
    </header>

    <main id="tabContent" class="flex-1 overflow-y-auto no-scrollbar pb-24"></main>

    <nav class="absolute bottom-0 left-0 right-0 h-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur border-t border-slate-200/80 dark:border-slate-800 px-3 pb-2 flex items-center justify-around z-30" aria-label="Main navigation">
      <button type="button" data-action="set-tab" data-tab="home" class="flex flex-col items-center justify-center gap-0.5 w-16 ${state.activeTab === 'home' ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-600 dark:text-slate-300'}" aria-current="${state.activeTab === 'home' ? 'page' : 'false'}">
        <span class="text-xl" aria-hidden="true">🏠</span>
        <span class="text-[11px] font-extrabold">${escapeHTML(t('home'))}</span>
      </button>

      <button type="button" data-action="open-create-post" class="w-14 h-14 -mt-6 rounded-full bg-gradient-to-br from-emerald-700 to-teal-700 text-white text-2xl font-extrabold shadow-lg border-4 border-[#FAF9F6] dark:border-slate-900 flex items-center justify-center active:scale-90 transition" title="${escapeHTML(t('newPost'))}" aria-label="${escapeHTML(t('newPost'))}">
        +
      </button>

      <button type="button" data-action="set-tab" data-tab="community" class="flex flex-col items-center justify-center gap-0.5 w-16 ${state.activeTab === 'community' ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-600 dark:text-slate-300'}" aria-current="${state.activeTab === 'community' ? 'page' : 'false'}">
        <span class="text-xl" aria-hidden="true">🤝</span>
        <span class="text-[11px] font-extrabold">${escapeHTML(t('community'))}</span>
      </button>

      <button type="button" data-action="set-tab" data-tab="levels" class="flex flex-col items-center justify-center gap-0.5 w-16 ${state.activeTab === 'levels' ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-600 dark:text-slate-300'}" aria-current="${state.activeTab === 'levels' ? 'page' : 'false'}">
        <span class="text-xl" aria-hidden="true">📊</span>
        <span class="text-[11px] font-extrabold">${escapeHTML(t('levels'))}</span>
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

  if (tabContainer && prevScrollTop > 0) {
    tabContainer.scrollTop = prevScrollTop;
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
      <div class="grid grid-cols-3 p-1 rounded-2xl bg-slate-200/70 dark:bg-slate-800 gap-1" role="tablist">
        ${subTabs
          .map(
            (tab) => `
          <button type="button" role="tab" aria-selected="${state.homeSubTab === tab.id ? 'true' : 'false'}" data-action="set-subtab" data-subtab="${tab.id}" class="py-2 px-2 rounded-xl text-[11px] font-extrabold transition ${state.homeSubTab === tab.id ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-xs' : 'text-slate-600 dark:text-slate-300'}">
            ${escapeHTML(tab.label)}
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
        <button type="button" data-action="set-feed-filter" data-filter="${c}" class="px-3.5 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap border transition ${state.feedFilter === c ? 'bg-slate-900 dark:bg-emerald-700 text-white border-transparent' : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'}">
          ${c === 'All' ? escapeHTML(t('allNearby')) : `${getCategoryBadge(c).icon} ${escapeHTML(tCategory(c))}`}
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
          <p class="text-sm font-extrabold text-slate-800 dark:text-slate-100">${escapeHTML(t('emptyFeedTitle'))}</p>
          <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-xs mx-auto">${escapeHTML(t('emptyFeedHint').replace('{radius}', String(state.radiusKm)))}</p>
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
              <span class="px-2.5 py-1 rounded-full text-[10px] font-extrabold ${isNeed ? 'bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-200' : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-200'}">
                ${isNeed ? `🆘 ${escapeHTML(t('needBadge'))}` : `💚 ${escapeHTML(t('giveHelpBadge'))}`} • ${badge.icon} ${escapeHTML(tCategory(post.category))}
              </span>
              <span class="px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-700 ${rem === 'Expired' ? 'text-rose-700 dark:text-rose-300' : 'text-slate-600 dark:text-slate-300'}">
                ⏱ ${rem === 'Expired' ? escapeHTML(t('expired')) : `${escapeHTML(t('valid24h'))} • ${escapeHTML(rem)}`}
              </span>
            </div>

            <h3 class="text-[15px] font-extrabold leading-snug text-slate-900 dark:text-white">${escapeHTML(post.title)}</h3>
            ${post.type === 'GIVE HELP' && /^\d{1,2}:\d{2}\s[AP]M\s+to\s+\d{1,2}:\d{2}\s[AP]M$/i.test(String(post.reason || '').trim())
              ? `<p class="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/60 px-2.5 py-1 rounded-xl w-fit">🕒 ${escapeHTML(t('pickupTimeLabel'))}: ${escapeHTML(post.reason)}</p>`
              : `<p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHTML(post.reason)}</p>`}

            ${post.image ? `<img src="${escapeHTML(post.image)}" alt="Post media" class="w-full h-36 object-cover rounded-2xl border border-slate-100 dark:border-slate-700" />` : ''}

            <div class="pt-2.5 border-t border-slate-100 dark:border-slate-700 space-y-2">
              <div class="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5">
                <div class="text-xs font-extrabold text-slate-800 dark:text-slate-100 truncate min-w-0">${escapeHTML(post.author)}</div>
                <div class="text-[11px] font-semibold text-slate-600 dark:text-slate-300 shrink-0">📍 ${escapeHTML(distLabel)} • ${post.replies.length} ${escapeHTML(replyWord)}</div>
              </div>
              <div class="flex flex-wrap items-center justify-between gap-1.5">
                ${
                  post.type === 'GIVE HELP' && post.category === 'Food'
                    ? `<button type="button" data-action="open-food-safety" class="px-2.5 py-1.5 rounded-full text-[11px] font-extrabold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition whitespace-nowrap">🛡️ ${escapeHTML(t('foodSafetyPill'))}</button>`
                    : ''
                }
                <div class="flex flex-wrap items-center justify-end gap-1.5 ml-auto">
                  ${
                    post.isOwner
                      ? `<button type="button" data-action="delete-feed-post" data-id="${escapeHTML(post.id)}" class="px-3 py-1.5 rounded-full text-xs font-extrabold bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-rose-100 hover:text-rose-700 transition whitespace-nowrap">${escapeHTML(t('resolveBtn'))}</button>`
                      : `<button type="button" data-action="open-report-feed" data-id="${escapeHTML(post.id)}" aria-label="${escapeHTML(t('reportBtn'))}" title="${escapeHTML(t('reportBtn'))}" class="px-2.5 py-1.5 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-rose-100 hover:text-rose-700 dark:hover:bg-rose-950/60 dark:hover:text-rose-300 transition">🚩</button>`
                  }
                  <button type="button" data-action="open-help-modal" data-id="${escapeHTML(post.id)}" class="px-4 py-1.5 rounded-full text-xs font-extrabold text-white shadow-sm active:scale-95 transition whitespace-nowrap ${isNeed ? 'bg-rose-600 hover:bg-rose-700' : 'bg-emerald-700 hover:bg-emerald-800'}">
                    ${escapeHTML(isNeed ? t('helpNow') : t('getHelp'))}
                  </button>
                </div>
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

async function deleteFeedPost(postId, btnEl) {
  await runWithActionLock(`delete-feed:${postId}`, btnEl, async () => {
    try {
      const res = await apiRequest(appendCoordsQuery(`/api/feed/${encodeURIComponent(postId)}`), { method: 'DELETE' });
      state.feedPosts = res.feedPosts;
      state.activityLog = res.activityLog;
      render();
      showToast('Post marked resolved and removed ✓', 'info');
    } catch (err) {
      showToast(err.message, 'error');
    }
  });
}

function hashIdToUnit(id) {
  const str = String(id || '');
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

function computeJitteredMapPins(posts) {
  if (!Array.isArray(posts) || posts.length === 0) return [];
  const sorted = [...posts].sort((a, b) => String(a.id).localeCompare(String(b.id)));
  const clusters = [];
  const threshold = 13;

  for (const post of sorted) {
    const px = Number(post.x);
    const py = Number(post.y);
    let targetCluster = null;
    for (const cl of clusters) {
      const dist = Math.hypot(px - cl.cx, py - cl.cy);
      if (dist < threshold) {
        targetCluster = cl;
        break;
      }
    }
    if (targetCluster) {
      const n = targetCluster.items.length;
      targetCluster.cx = (targetCluster.cx * n + px) / (n + 1);
      targetCluster.cy = (targetCluster.cy * n + py) / (n + 1);
      targetCluster.items.push(post);
    } else {
      clusters.push({ cx: px, cy: py, items: [post] });
    }
  }

  const posMap = new Map();
  const CENTER = 50;
  const MIN_CENTER_DIST = 20;
  const MAX_CENTER_DIST = 38;
  const MIN_PIN_SEP = 15;
  const clampCoord = (val) => Math.max(12, Math.min(88, Number(val.toFixed(1))));
  const clampToRing = (x, y, seedKey) => {
    const dx = x - CENTER;
    const dy = y - CENTER;
    const dist = Math.hypot(dx, dy);
    const angle = dist < 0.01 ? hashIdToUnit(seedKey) * Math.PI * 2 : Math.atan2(dy, dx);
    const clampedDist = Math.max(MIN_CENTER_DIST, Math.min(MAX_CENTER_DIST, dist));
    return {
      x: CENTER + clampedDist * Math.cos(angle),
      y: CENTER + clampedDist * Math.sin(angle)
    };
  };

  const placed = [];
  for (const cl of clusters) {
    if (cl.items.length === 1) {
      const p = cl.items[0];
      const pt = clampToRing(Number(p.x), Number(p.y), p.id);
      placed.push({ id: p.id, x: pt.x, y: pt.y });
    } else {
      const k = cl.items.length;
      const baseAngle = hashIdToUnit(cl.items[0].id) * Math.PI * 2;
      const centerDist = Math.hypot(cl.cx - CENTER, cl.cy - CENTER);
      const ringRadius = centerDist < MIN_CENTER_DIST ? Math.max(MIN_CENTER_DIST, Math.min(32, 15 + k * 2)) : Math.min(18, 9 + k * 1.4);
      const ringCx = centerDist < MIN_CENTER_DIST ? CENTER : cl.cx;
      const ringCy = centerDist < MIN_CENTER_DIST ? CENTER : cl.cy;
      cl.items.forEach((p, idx) => {
        const angle = baseAngle + (2 * Math.PI * idx) / k;
        const pt = clampToRing(ringCx + ringRadius * Math.cos(angle), ringCy + ringRadius * Math.sin(angle), p.id);
        placed.push({ id: p.id, x: pt.x, y: pt.y });
      });
    }
  }

  for (let iter = 0; iter < 12; iter++) {
    let moved = false;
    for (let i = 0; i < placed.length; i++) {
      for (let j = i + 1; j < placed.length; j++) {
        const a = placed[i];
        const b = placed[j];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        if (dist < MIN_PIN_SEP) {
          const angle = dist < 0.01 ? hashIdToUnit(`${a.id}:${b.id}`) * Math.PI * 2 : Math.atan2(dy, dx);
          const push = (MIN_PIN_SEP - dist) / 2 + 0.1;
          a.x -= push * Math.cos(angle);
          a.y -= push * Math.sin(angle);
          b.x += push * Math.cos(angle);
          b.y += push * Math.sin(angle);
          moved = true;
        }
      }
    }
    for (const item of placed) {
      const pt = clampToRing(item.x, item.y, item.id);
      item.x = pt.x;
      item.y = pt.y;
    }
    if (!moved) break;
  }

  for (const item of placed) {
    posMap.set(item.id, { dispX: clampCoord(item.x), dispY: clampCoord(item.y) });
  }

  return posts.map((p) => {
    const pos = posMap.get(p.id) || { dispX: p.x, dispY: p.y };
    return { ...p, dispX: pos.dispX, dispY: pos.dispY };
  });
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
  const jittered = computeJitteredMapPins(filtered);
  const selected = jittered.find((p) => p.id === state.selectedMapPinId) || jittered[0] || null;

  container.innerHTML = `
    <div class="bg-white dark:bg-slate-800 rounded-3xl p-4 shadow-sm border border-slate-100 dark:border-slate-700 space-y-3">
      <div class="flex items-center justify-between">
        <span class="text-xs font-extrabold text-slate-800 dark:text-slate-100">${escapeHTML(t('nearbyRadar'))} (${state.radiusKm} ${escapeHTML(t('km'))})</span>
        <span class="px-2.5 py-1 rounded-full bg-sky-100 dark:bg-sky-950/70 text-sky-800 dark:text-sky-200 text-[10px] font-extrabold">
          ${state.locationPrivacy ? `🟢 ${jittered.length} ${escapeHTML(t('activePins'))}` : `👻 ${escapeHTML(t('ghostMode'))}`}
        </span>
      </div>

      <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
        ${cats
          .map(
            (c) => `
          <button type="button" data-action="set-map-filter" data-filter="${c}" class="px-3 py-1 rounded-full text-[11px] font-extrabold whitespace-nowrap border ${state.mapFilter === c ? 'bg-slate-900 dark:bg-emerald-700 text-white border-transparent' : 'bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-600'}">
            ${c === 'All' ? escapeHTML(t('all')) : `${getCategoryBadge(c).icon} ${escapeHTML(tCategory(c))}`}
          </button>
        `
          )
          .join('')}
      </div>

      <div class="relative w-full max-w-[290px] aspect-square mx-auto rounded-full border-4 border-sky-500 bg-gradient-to-br from-emerald-50/70 via-sky-50/50 to-rose-50/50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 overflow-hidden shadow-inner">
        <div class="absolute inset-[16%] rounded-full border border-dashed border-slate-400/40 pointer-events-none"></div>
        <div class="absolute inset-[33%] rounded-full border border-dashed border-slate-400/40 pointer-events-none"></div>

        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10 pointer-events-none">
          <div class="w-4 h-4 rounded-full bg-sky-600 border-2 border-white shadow"></div>
          <span class="text-[9px] font-extrabold bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 px-1.5 rounded-full mt-0.5 shadow-xs">${escapeHTML(t('youLabel'))}</span>
        </div>

        ${jittered
          .map((p) => {
            const badge = getCategoryBadge(p.category);
            const isSel = selected && selected.id === p.id;
            return `
            <button type="button" data-action="select-map-pin" data-id="${escapeHTML(p.id)}" aria-label="${p.distance} ${escapeHTML(t('km'))} - ${escapeHTML(p.title)}" style="left:${p.dispX}%; top:${p.dispY}%;" class="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-20 transition-transform ${isSel ? 'scale-[1.15]' : 'hover:scale-110'}">
              <div style="background:${badge.pinBg};" aria-hidden="true" class="w-8 h-8 rounded-full text-white flex items-center justify-center text-sm border-2 border-white shadow-md">
                ${badge.icon}
              </div>
              <span class="text-[9px] font-extrabold bg-white/95 dark:bg-slate-800/95 text-slate-800 dark:text-slate-100 px-1.5 rounded-md mt-0.5 shadow-xs">${p.distance} ${escapeHTML(t('km'))}</span>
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
            <div class="text-[10px] font-extrabold text-emerald-700 dark:text-emerald-400">${escapeHTML(selected.type)} • ${selected.distance} ${escapeHTML(t('km'))}</div>
            <div class="text-xs font-extrabold truncate text-slate-900 dark:text-white">${escapeHTML(selected.title)}</div>
            <div class="text-[11px] text-slate-600 dark:text-slate-300">${escapeHTML(t('byAuthor'))} ${escapeHTML(selected.author)}</div>
          </div>
          <button type="button" data-action="open-help-modal" data-id="${escapeHTML(selected.id)}" class="shrink-0 px-3.5 py-2 rounded-full ${selected.type === 'NEED' ? 'bg-rose-600 hover:bg-rose-700' : 'bg-emerald-700 hover:bg-emerald-800'} text-white text-xs font-extrabold">
            ${escapeHTML(selected.type === 'NEED' ? t('helpNow') : t('getHelp'))}
          </button>
        </div>
      `
          : `
        <div class="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700 text-center space-y-1">
          <p class="text-xs font-extrabold text-slate-700 dark:text-slate-200">${escapeHTML(t('emptyMapTitle'))}</p>
          <p class="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHTML(t('emptyMapHint'))}</p>
        </div>
      `
      }
    </div>
  `;
}

/* =========================================================================
   8. HELP NOW MODAL (Text Reply + Real Mic Voice Note + Delete Own Reply)
   ========================================================================= */
let voiceRecTimer = null;
let voiceRecSecs = 0;
let activeMediaRecorder = null;
let recordedChunks = [];
let isRequestingMic = false;

function stopActiveVoiceRecording() {
  clearInterval(voiceRecTimer);
  voiceRecTimer = null;
  voiceRecSecs = 0;
  isRequestingMic = false;
  if (activeMediaRecorder) {
    const rec = activeMediaRecorder;
    activeMediaRecorder = null;
    try {
      rec.onstop = null;
      rec.ondataavailable = null;
    } catch {}
    if (typeof rec._resolveStop === 'function') {
      try {
        rec._resolveStop();
      } catch {}
    }
    if (rec.state !== 'inactive') {
      try {
        rec.stop();
      } catch {}
    }
    if (rec._stream) {
      try {
        rec._stream.getTracks().forEach((tr) => tr.stop());
      } catch {}
    }
  }
  recordedChunks = [];
}

function openModal(html) {
  stopActiveVoiceRecording();
  stopActiveCameraStream();
  activeModalSession += 1;
  const overlay = document.getElementById('modalOverlay');
  const content = document.getElementById('modalContent');
  if (!overlay || !content) return;
  content.innerHTML = html;
  const heading = content.querySelector('h2, h3');
  content.setAttribute('aria-label', (heading && heading.textContent ? heading.textContent.trim() : '') || 'Dialog');
  overlay.classList.remove('hidden');
}

function closeModal() {
  stopActiveVoiceRecording();
  stopActiveCameraStream();
  activeModalSession += 1;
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
        <span class="px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-200 text-[10px] font-extrabold">${escapeHTML(t('valid24hThread'))}</span>
        <button type="button" data-action="close-modal" aria-label="Close" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-slate-700 dark:text-slate-200">✕</button>
      </div>

      <div>
        <h3 class="text-base font-extrabold text-slate-900 dark:text-white">${escapeHTML(post.title)}</h3>
        <p class="text-xs text-slate-600 dark:text-slate-300 mt-0.5">${escapeHTML(t('byAuthor'))} ${escapeHTML(post.author)} • ${escapeHTML(distMeta)}</p>
      </div>

      <div class="max-h-48 overflow-y-auto space-y-2">
        ${
          post.replies.length === 0
            ? `
          <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 text-center text-xs text-slate-600 dark:text-slate-300">
            ${escapeHTML(t('emptyReplies'))}
          </div>
        `
            : post.replies
                .map(
                  (r) => `
          <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 space-y-1.5">
            <div class="flex items-center justify-between gap-2 text-[11px] font-extrabold">
              <span>${escapeHTML(r.author)}</span>
              <div class="flex items-center gap-2">
                <span class="text-slate-600 dark:text-slate-300">${escapeHTML(r.time)}</span>
                ${
                  r.isOwner
                    ? `<button type="button" data-action="delete-feed-reply" data-post-id="${escapeHTML(post.id)}" data-reply-id="${escapeHTML(r.id)}" aria-label="${escapeHTML(t('deleteBtn'))}" title="${escapeHTML(t('deleteBtn'))}" class="text-slate-600 dark:text-slate-300 hover:text-rose-700 dark:hover:text-rose-300 transition">🗑️</button>`
                    : ''
                }
              </div>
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
        <span id="voiceStatusLabel" class="text-xs font-bold text-slate-700 dark:text-slate-200">🎙️ ${escapeHTML(t('quickVoiceNote'))}</span>
        <button id="voiceRecBtn" type="button" data-action="toggle-voice-note" data-id="${escapeHTML(post.id)}" class="px-3.5 py-1.5 rounded-full bg-slate-900 dark:bg-emerald-700 text-white text-xs font-extrabold">
          ${escapeHTML(t('micBtn'))}
        </button>
      </div>

      <div class="flex gap-2">
        <input id="helpReplyInput" type="text" data-enter-action="submit-help-reply" data-id="${escapeHTML(post.id)}" placeholder="${escapeHTML(post.type === 'NEED' ? t('writeHelpPh') : t('writeRequestPh'))}" class="flex-1 px-3.5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold outline-none border border-slate-200 dark:border-slate-700" />
        <button type="button" data-action="submit-help-reply" data-id="${escapeHTML(post.id)}" class="px-4 py-2.5 rounded-2xl ${post.type === 'NEED' ? 'bg-rose-600 hover:bg-rose-700' : 'bg-emerald-700 hover:bg-emerald-800'} text-white text-xs font-extrabold">
          ${escapeHTML(post.type === 'NEED' ? t('sendHelp') : t('sendRequest'))}
        </button>
      </div>
    </div>
  `);
}

async function deleteFeedReply(postId, replyId, btnEl) {
  await runWithActionLock(`delete-reply:${postId}:${replyId}`, btnEl, async () => {
    try {
      const res = await apiRequest(
        appendCoordsQuery(`/api/feed/${encodeURIComponent(postId)}/replies/${encodeURIComponent(replyId)}`),
        { method: 'DELETE' }
      );
      state.feedPosts = res.feedPosts;
      state.activityLog = res.activityLog;
      render();
      const overlay = document.getElementById('modalOverlay');
      if (overlay && !overlay.classList.contains('hidden')) {
        if (state.feedPosts.some((p) => p.id === postId)) {
          openHelpModal(postId);
        } else {
          closeModal();
        }
      }
      showToast(t('replyDeletedToast'), 'info');
    } catch (err) {
      showToast(err.message, 'error');
    }
  });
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

    const sessionAtStart = activeModalSession;
    isRequestingMic = true;
    if (btn) btn.disabled = true;
    let stream = null;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (sessionAtStart !== activeModalSession) {
        try {
          stream.getTracks().forEach((tr) => tr.stop());
        } catch {}
        isRequestingMic = false;
        return;
      }
      const recorder = new MediaRecorder(stream);
      recordedChunks = [];
      activeMediaRecorder = recorder;
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) recordedChunks.push(e.data);
      };
      recorder._stream = stream;
      recorder.start();
    } catch {
      if (stream) {
        try {
          stream.getTracks().forEach((tr) => tr.stop());
        } catch {}
      }
      activeMediaRecorder = null;
      recordedChunks = [];
      showToast(t('micUnavailable'), 'error');
      if (btn) btn.disabled = false;
      isRequestingMic = false;
      return;
    }

    if (sessionAtStart !== activeModalSession) {
      stopActiveVoiceRecording();
      return;
    }

    isRequestingMic = false;
    if (btn) btn.disabled = false;
    voiceRecSecs = 1;
    if (lbl) lbl.textContent = `🔴 ${t('recordingLabel')} 0:01`;
    if (btn) {
      btn.textContent = t('stopSendBtn');
      btn.classList.remove('bg-slate-900', 'dark:bg-emerald-700');
      btn.classList.add('bg-rose-600');
    }

    voiceRecTimer = setInterval(() => {
      if (sessionAtStart !== activeModalSession) {
        stopActiveVoiceRecording();
        return;
      }
      voiceRecSecs++;
      if (lbl) lbl.textContent = `🔴 ${t('recordingLabel')} 0:${String(voiceRecSecs).padStart(2, '0')}`;
    }, 1000);
    return;
  }

  const stopSession = activeModalSession;
  const dur = voiceRecSecs;
  clearInterval(voiceRecTimer);
  voiceRecTimer = null;
  voiceRecSecs = 0;

  if (lbl) lbl.textContent = `🎙️ ${t('quickVoiceNote')}`;
  if (btn) {
    btn.textContent = t('micBtn');
    btn.classList.remove('bg-rose-600');
    btn.classList.add('bg-slate-900', 'dark:bg-emerald-700');
    btn.disabled = true;
  }

  const rec = activeMediaRecorder;
  let audioUrl = '';
  try {
    if (rec) {
      if (rec.state !== 'inactive') {
        await new Promise((resolve) => {
          const done = () => {
            rec.onstop = null;
            rec._resolveStop = null;
            resolve();
          };
          rec._resolveStop = done;
          rec.onstop = done;
          try {
            rec.stop();
          } catch {
            done();
          }
        });
      }
      if (stopSession === activeModalSession && recordedChunks.length > 0) {
        const blob = new Blob(recordedChunks, { type: rec.mimeType || 'audio/webm' });
        const dataUrl = await blobToDataUrl(blob);
        if (stopSession === activeModalSession) {
          const up = await apiRequest('/api/uploads', { method: 'POST', body: { dataUrl } });
          audioUrl = up.url || '';
        }
      }
    }
  } catch {
    audioUrl = '';
  } finally {
    if (rec && rec._stream) {
      try {
        rec._stream.getTracks().forEach((tr) => tr.stop());
      } catch {}
    }
    if (activeMediaRecorder === rec) {
      activeMediaRecorder = null;
    }
    recordedChunks = [];
  }

  if (stopSession !== activeModalSession) return;

  if (!audioUrl) {
    if (btn && btn.isConnected && stopSession === activeModalSession) btn.disabled = false;
    showToast(t('micUploadFailed'), 'error');
    return;
  }

  try {
    const res = await apiRequest(appendCoordsQuery(`/api/feed/${encodeURIComponent(postId)}/replies`), {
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
    if (stopSession === activeModalSession) {
      if (state.feedPosts.some((p) => p.id === postId)) {
        openHelpModal(postId);
      } else {
        closeModal();
      }
    }
    showToast('Voice note sent! 💚');
  } catch (err) {
    showToast(err.message, 'error');
  } finally {
    if (btn && btn.isConnected && stopSession === activeModalSession) {
      btn.disabled = false;
    }
  }
}

async function submitHelpReply(postId, btnEl) {
  const inp = document.getElementById('helpReplyInput');
  const val = inp ? inp.value.trim() : '';
  if (!val) {
    showToast('Please enter a message or use Mic', 'error');
    return;
  }
  const submitBtn = btnEl || document.querySelector('#modalContent [data-action="submit-help-reply"]');
  await runWithActionLock(`help-reply:${postId}`, submitBtn, async () => {
    try {
      const res = await apiRequest(appendCoordsQuery(`/api/feed/${encodeURIComponent(postId)}/replies`), {
        method: 'POST',
        body: { text: val, isVoice: false }
      });
      state.feedPosts = res.feedPosts;
      state.activityLog = res.activityLog;
      render();
      if (state.feedPosts.some((p) => p.id === postId)) {
        openHelpModal(postId);
      } else {
        closeModal();
      }
      showToast('Help reply sent! 💚');
    } catch (err) {
      showToast(err.message, 'error');
    }
  });
}

/* =========================================================================
   9. CREATE POST MODAL (+ FAB: Need Help / Give Help + 30-Word Limit + Photo)
   ========================================================================= */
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

function encodeSourceToUploadDataUrl(source, origW, origH, preferWebp = false) {
  if (!origW || !origH) {
    throw new Error('Selected image has invalid dimensions.');
  }

  const maxSide = Math.max(origW, origH);
  const scale = maxSide > MAX_IMAGE_DIMENSION ? MAX_IMAGE_DIMENSION / maxSide : 1;
  const targetW = Math.max(1, Math.round(origW * scale));
  const targetH = Math.max(1, Math.round(origH * scale));

  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  let outMime = 'image/jpeg';
  if (preferWebp) {
    const probeCanvas = document.createElement('canvas');
    probeCanvas.width = 1;
    probeCanvas.height = 1;
    if (probeCanvas.toDataURL('image/webp', 0.8).startsWith('data:image/webp')) {
      outMime = 'image/webp';
    }
  }

  if (outMime === 'image/jpeg') {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, targetW, targetH);
  }
  ctx.drawImage(source, 0, 0, targetW, targetH);

  const qualities = [0.82, 0.68, 0.52];
  for (const q of qualities) {
    const candidate = canvas.toDataURL(outMime, q);
    if (getDataUrlByteLength(candidate) <= MAX_UPLOAD_BYTES) {
      return candidate;
    }
  }

  return '';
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

  const preferWebp = mimeLower === 'image/png' || mimeLower === 'image/webp';
  const encoded = encodeSourceToUploadDataUrl(img, origW, origH, preferWebp);
  if (encoded === null) {
    if (allowedDirect.includes(mimeLower) && file.size <= MAX_UPLOAD_BYTES) {
      const fallbackUrl = await blobToDataUrl(file);
      if (getDataUrlByteLength(fallbackUrl) <= MAX_UPLOAD_BYTES) return fallbackUrl;
    }
    throw new Error('Image is too large (max 4 MB). Please choose a smaller photo.');
  }
  if (!encoded) {
    throw new Error('Image is still over 4 MB after compression. Please choose a smaller photo.');
  }
  return encoded;
}

async function uploadImageDataUrl(dataUrl) {
  const up = await apiRequest('/api/uploads', { method: 'POST', body: { dataUrl } });
  return up.url;
}

async function uploadPreparedPhoto(ev, onUploaded) {
  const input = ev && ev.target;
  const file = input && input.files && input.files[0];
  try {
    if (!file) return;
    const dataUrl = await prepareImageUploadDataUrl(file);
    const url = await uploadImageDataUrl(dataUrl);
    onUploaded(url);
  } catch (err) {
    showToast((err && err.message) || 'Could not upload photo.', 'error');
  } finally {
    if (input) input.value = '';
  }
}

let activeCameraStream = null;
let cameraFacingMode = 'environment';
let cameraCaptureTarget = 'feed';
let cameraStreamSession = 0;
let isCapturingCameraFrame = false;

function stopActiveCameraStream() {
  cameraStreamSession += 1;
  isCapturingCameraFrame = false;
  if (activeCameraStream) {
    const stream = activeCameraStream;
    activeCameraStream = null;
    try {
      stream.getTracks().forEach((tr) => tr.stop());
    } catch {}
  }
  const video = document.getElementById('cameraPreviewVideo');
  if (video) {
    try {
      video.onloadedmetadata = null;
      video.onloadeddata = null;
      video.onplaying = null;
      video.onerror = null;
      video.pause();
      video.srcObject = null;
    } catch {}
  }
}

function syncDraftFormValuesFromDom(target) {
  if (target === 'feed') {
    const titleInp = document.getElementById('draftTitleInp');
    const reasonInp = document.getElementById('draftReasonInp');
    const pickupFromInp = document.getElementById('draftPickupFromInp');
    const pickupToInp = document.getElementById('draftPickupToInp');
    const foodSafetyChk = document.getElementById('draftFoodSafetyChk');
    if (titleInp) draftPost.title = titleInp.value;
    if (reasonInp) {
      const words = reasonInp.value.trim() ? reasonInp.value.trim().split(/\s+/) : [];
      draftPost.reason = words.length > 30 ? words.slice(0, 30).join(' ') : reasonInp.value;
    }
    if (pickupFromInp) draftPost.pickupFrom = pickupFromInp.value;
    if (pickupToInp) draftPost.pickupTo = pickupToInp.value;
    if (foodSafetyChk) draftPost.foodSafetyAccepted = Boolean(foodSafetyChk.checked);
    return;
  }
  const commTitleInp = document.getElementById('commTitleInp');
  const commTextInp = document.getElementById('commTextInp');
  const commCatSel = document.getElementById('commCatSel');
  if (commTitleInp) draftCommunity.title = commTitleInp.value;
  if (commTextInp) draftCommunity.text = commTextInp.value;
  if (commCatSel) draftCommunity.category = commCatSel.value || draftCommunity.category;
}

function applyCapturedPhotoToTarget(target, url, sessionAtStart) {
  if (target === 'feed') {
    draftPost.image = url;
    if (sessionAtStart === activeModalSession) {
      openCreatePostModal();
    }
  } else {
    draftCommunity.image = url;
    if (sessionAtStart === activeModalSession) {
      closeModal();
      render();
    }
  }
  showToast(t('photoUploadedToast'), 'info');
}

function showCameraFallbackState(message) {
  const loadingEl = document.getElementById('cameraLoadingState');
  const fallbackEl = document.getElementById('cameraFallbackState');
  const fallbackTextEl = document.getElementById('cameraFallbackMessage');
  const captureBtn = document.getElementById('captureCameraBtn');
  if (loadingEl) loadingEl.classList.add('hidden');
  if (fallbackTextEl) fallbackTextEl.textContent = message || t('cameraUnavailableHint');
  if (fallbackEl) fallbackEl.classList.remove('hidden');
  if (captureBtn) captureBtn.disabled = true;
}

async function startCameraPreviewStream() {
  const video = document.getElementById('cameraPreviewVideo');
  const loadingEl = document.getElementById('cameraLoadingState');
  const fallbackEl = document.getElementById('cameraFallbackState');
  const captureBtn = document.getElementById('captureCameraBtn');
  const facingLbl = document.getElementById('cameraFacingLabel');

  if (facingLbl) {
    facingLbl.textContent = cameraFacingMode === 'user' ? t('cameraFrontLabel') : t('cameraRearLabel');
  }
  if (loadingEl) loadingEl.classList.remove('hidden');
  if (fallbackEl) fallbackEl.classList.add('hidden');
  if (captureBtn) captureBtn.disabled = true;

  if (!video || !navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
    showCameraFallbackState(t('cameraUnavailableHint'));
    return;
  }

  const modalSessionAtStart = activeModalSession;
  const streamSessionAtStart = cameraStreamSession;
  let stream;

  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: cameraFacingMode } },
      audio: false
    });
  } catch {
    if (modalSessionAtStart !== activeModalSession || streamSessionAtStart !== cameraStreamSession) {
      return;
    }
    stopActiveCameraStream();
    showCameraFallbackState(t('cameraUnavailableHint'));
    return;
  }

  if (modalSessionAtStart !== activeModalSession || streamSessionAtStart !== cameraStreamSession) {
    try {
      stream.getTracks().forEach((tr) => tr.stop());
    } catch {}
    return;
  }

  activeCameraStream = stream;

  const markStreamReady = () => {
    if (modalSessionAtStart !== activeModalSession || streamSessionAtStart !== cameraStreamSession) {
      return;
    }
    const curLoading = document.getElementById('cameraLoadingState');
    const curCapture = document.getElementById('captureCameraBtn');
    if (curLoading) curLoading.classList.add('hidden');
    if (curCapture) curCapture.disabled = false;
  };

  video.onerror = () => {
    if (modalSessionAtStart !== activeModalSession || streamSessionAtStart !== cameraStreamSession) {
      return;
    }
    stopActiveCameraStream();
    showCameraFallbackState(t('cameraUnavailableHint'));
  };

  video.onloadedmetadata = () => {
    if (modalSessionAtStart !== activeModalSession || streamSessionAtStart !== cameraStreamSession) {
      return;
    }
    const playPromise = typeof video.play === 'function' ? video.play() : null;
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        if (modalSessionAtStart !== activeModalSession || streamSessionAtStart !== cameraStreamSession) {
          return;
        }
        stopActiveCameraStream();
        showCameraFallbackState(t('cameraUnavailableHint'));
      });
    }
    if (video.videoWidth > 0 && video.videoHeight > 0) {
      markStreamReady();
    }
  };

  video.onloadeddata = markStreamReady;
  video.onplaying = markStreamReady;
  video.srcObject = stream;
}

function openCameraCaptureModal(target = 'feed') {
  const normalizedTarget = target === 'community' ? 'community' : 'feed';
  syncDraftFormValuesFromDom(normalizedTarget);
  cameraCaptureTarget = normalizedTarget;
  cameraFacingMode = 'environment';

  openModal(`
    <div class="flex flex-col max-h-full overflow-hidden">
      <div class="px-4 py-3.5 flex items-center justify-between gap-2 shrink-0 border-b border-slate-100 dark:border-slate-800">
        <button type="button" data-action="close-camera-capture" class="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition">
          ← ${escapeHTML(t('cameraBackBtn'))}
        </button>
        <div class="flex items-center gap-1.5 min-w-0">
          <h3 class="text-sm font-extrabold text-slate-900 dark:text-white truncate">${escapeHTML(t('cameraTitle'))}</h3>
          <span id="cameraFacingLabel" class="px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 text-[10px] font-extrabold shrink-0">${escapeHTML(t('cameraRearLabel'))}</span>
        </div>
        <button type="button" data-action="close-modal" aria-label="Close" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-slate-700 dark:text-slate-200 shrink-0">✕</button>
      </div>

      <div class="p-4 space-y-3 overflow-y-auto flex-1">
        <div class="relative w-full aspect-[4/3] max-h-[48vh] rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
          <video id="cameraPreviewVideo" autoplay playsinline muted class="w-full h-full object-cover"></video>

          <div id="cameraLoadingState" class="absolute inset-0 bg-slate-950/85 flex flex-col items-center justify-center gap-2 p-4 text-center">
            <span class="text-2xl" aria-hidden="true">📸</span>
            <p class="text-xs font-bold text-slate-100">${escapeHTML(t('cameraStarting'))}</p>
          </div>

          <div id="cameraFallbackState" class="hidden absolute inset-0 bg-slate-900/95 flex flex-col items-center justify-center gap-2 p-5 text-center">
            <span class="text-2xl" aria-hidden="true">📷</span>
            <p id="cameraFallbackMessage" class="text-xs font-semibold text-slate-100 leading-relaxed max-w-xs">${escapeHTML(t('cameraUnavailableHint'))}</p>
          </div>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <button id="switchCameraBtn" type="button" data-action="switch-camera-facing" class="px-3.5 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-extrabold text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-700/70 transition">
            🔄 ${escapeHTML(t('flipCameraBtn'))}
          </button>
          <button id="captureCameraBtn" type="button" data-action="capture-camera-photo" disabled class="flex-1 min-w-[140px] py-3 px-4 rounded-2xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white text-xs font-extrabold shadow-lg transition">
            📸 ${escapeHTML(t('capturePhotoBtn'))}
          </button>
        </div>

        <div class="pt-1">
          <button id="cameraFallbackBtn" type="button" data-action="trigger-camera-fallback" class="w-full py-2.5 px-3 rounded-2xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-extrabold text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-700/70 transition">
            📁 ${escapeHTML(t('deviceCameraFallbackBtn'))}
          </button>
          <input id="cameraFallbackInput" type="file" accept="image/*" capture="environment" data-change-action="camera-fallback-photo" class="hidden" />
        </div>
      </div>
    </div>
  `);

  startCameraPreviewStream();
}

function closeCameraCaptureModal() {
  stopActiveCameraStream();
  if (cameraCaptureTarget === 'feed') {
    openCreatePostModal();
  } else {
    closeModal();
  }
}

function switchCameraFacingMode() {
  if (isCapturingCameraFrame) return;
  cameraFacingMode = cameraFacingMode === 'environment' ? 'user' : 'environment';
  stopActiveCameraStream();
  startCameraPreviewStream();
}

async function captureCameraPhoto() {
  if (isCapturingCameraFrame) return;
  const video = document.getElementById('cameraPreviewVideo');
  const captureBtn = document.getElementById('captureCameraBtn');
  const switchBtn = document.getElementById('switchCameraBtn');
  const fallbackBtn = document.getElementById('cameraFallbackBtn');
  const targetAtCapture = cameraCaptureTarget;
  const modalSessionAtCapture = activeModalSession;

  if (!video || !video.videoWidth || !video.videoHeight) {
    showToast(t('cameraCaptureFailed'), 'error');
    return;
  }

  let dataUrl;
  try {
    dataUrl = encodeSourceToUploadDataUrl(video, video.videoWidth, video.videoHeight, false);
  } catch {
    dataUrl = '';
  }

  if (!dataUrl) {
    stopActiveCameraStream();
    showCameraFallbackState(t('cameraCaptureFailed'));
    showToast(t('cameraCaptureFailed'), 'error');
    return;
  }

  stopActiveCameraStream();
  isCapturingCameraFrame = true;
  if (captureBtn) {
    captureBtn.disabled = true;
    captureBtn.textContent = t('capturingPhotoBtn');
  }
  if (switchBtn) switchBtn.disabled = true;
  if (fallbackBtn) fallbackBtn.disabled = true;

  try {
    const url = await uploadImageDataUrl(dataUrl);
    if (modalSessionAtCapture !== activeModalSession) return;
    applyCapturedPhotoToTarget(targetAtCapture, url, modalSessionAtCapture);
  } catch (err) {
    if (modalSessionAtCapture !== activeModalSession) return;
    if (switchBtn) switchBtn.disabled = false;
    if (fallbackBtn) fallbackBtn.disabled = false;
    if (captureBtn) {
      captureBtn.disabled = true;
      captureBtn.textContent = `📸 ${t('capturePhotoBtn')}`;
    }
    const msg = (err && err.message) || t('cameraCaptureFailed');
    showCameraFallbackState(msg);
    showToast(msg, 'error');
  } finally {
    isCapturingCameraFrame = false;
  }
}

async function handleCameraFallbackUpload(ev) {
  const targetAtUpload = cameraCaptureTarget;
  const modalSessionAtUpload = activeModalSession;
  stopActiveCameraStream();
  await uploadPreparedPhoto(ev, (url) => {
    applyCapturedPhotoToTarget(targetAtUpload, url, modalSessionAtUpload);
  });
}

function openFoodSafetyModal(returnToDraft = false) {
  if (returnToDraft) {
    syncDraftFormValuesFromDom('feed');
  } else {
    closeDrawer();
  }

  const sections = [
    {
      num: '1',
      icon: '🛡️',
      title: t('foodSafetyRule1Title'),
      desc: t('foodSafetyRule1Desc'),
      cardClass: 'bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800',
      badgeClass: 'bg-emerald-700 text-white'
    },
    {
      num: '2',
      icon: '🌾',
      title: t('foodSafetyRule2Title'),
      desc: t('foodSafetyRule2Desc'),
      cardClass: 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700',
      badgeClass: 'bg-slate-700 dark:bg-slate-600 text-white'
    },
    {
      num: '3',
      icon: '📅',
      title: t('foodSafetyRule3Title'),
      desc: t('foodSafetyRule3Desc'),
      cardClass: 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700',
      badgeClass: 'bg-slate-700 dark:bg-slate-600 text-white'
    },
    {
      num: '4',
      icon: '❄️',
      title: t('foodSafetyRule4Title'),
      desc: t('foodSafetyRule4Desc'),
      cardClass: 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700',
      badgeClass: 'bg-slate-700 dark:bg-slate-600 text-white'
    },
    {
      num: '5',
      icon: '🚩',
      title: t('foodSafetyRule5Title'),
      desc: t('foodSafetyRule5Desc'),
      cardClass: 'bg-amber-50/80 dark:bg-amber-950/35 border-amber-200 dark:border-amber-800',
      badgeClass: 'bg-amber-700 text-white'
    }
  ];

  openModal(`
    <div id="foodSafetyModal" class="flex flex-col max-h-full overflow-hidden">
      <div class="px-5 pt-5 pb-3 flex items-center justify-between gap-2 shrink-0 border-b border-slate-100 dark:border-slate-800">
        <div class="flex items-center gap-2 min-w-0">
          <span class="text-lg" aria-hidden="true">🍽️</span>
          <h3 class="text-base font-extrabold text-slate-900 dark:text-white truncate">${escapeHTML(t('foodSafetyModalTitle'))}</h3>
        </div>
        <button type="button" data-action="close-modal" aria-label="Close" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-slate-700 dark:text-slate-200 shrink-0">✕</button>
      </div>

      <div class="p-5 space-y-3 overflow-y-auto flex-1" tabindex="0" role="region" aria-label="${escapeHTML(t('foodSafetyModalTitle'))}">
        <p class="text-xs font-bold text-slate-700 dark:text-slate-200 leading-relaxed">${escapeHTML(t('foodSafetyIntro'))}</p>
        ${sections
          .map(
            (sec) => `
          <section class="p-3.5 rounded-2xl border ${sec.cardClass} space-y-1.5">
            <div class="flex items-center gap-2">
              <span class="inline-flex items-center justify-center w-5 h-5 rounded-full text-[11px] font-extrabold shrink-0 ${sec.badgeClass}">${sec.num}</span>
              <h4 class="text-xs font-extrabold text-slate-900 dark:text-white">${sec.icon} ${escapeHTML(sec.title)}</h4>
            </div>
            <p class="text-xs font-medium text-slate-700 dark:text-slate-200 leading-relaxed">${escapeHTML(sec.desc)}</p>
          </section>
        `
          )
          .join('')}
      </div>

      <div class="p-4 pt-3 border-t border-slate-100 dark:border-slate-800 shrink-0 bg-white dark:bg-slate-900">
        ${
          returnToDraft
            ? `
          <div class="flex items-center gap-2.5">
            <button type="button" data-action="food-safety-back" class="px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-extrabold transition">
              ${escapeHTML(t('foodSafetyBackBtn'))}
            </button>
            <button type="button" data-action="agree-food-safety" class="flex-1 py-3 px-4 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-lg transition">
              ${escapeHTML(t('foodSafetyAgreeReturnBtn'))}
            </button>
          </div>
        `
            : `
          <button type="button" data-action="close-modal" class="w-full py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold transition">
            ${escapeHTML(t('gotIt'))}
          </button>
        `
        }
      </div>
    </div>
  `);
}

function parseTimeToMinutes(hhmm) {
  const match = String(hhmm || '').trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return null;
  const h24 = Number(match[1]);
  const mins = Number(match[2]);
  if (h24 < 0 || h24 > 23 || mins < 0 || mins > 59) return null;
  return h24 * 60 + mins;
}

function isPickupRangeInvalid(fromVal, toVal) {
  const fromMins = parseTimeToMinutes(fromVal);
  const toMins = parseTimeToMinutes(toVal);
  return fromMins !== null && toMins !== null && fromMins >= toMins;
}

function formatTime12h(hhmm) {
  const totalMins = parseTimeToMinutes(hhmm);
  if (totalMins === null) return '';
  const h24 = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 || 12;
  return `${h12}:${String(mins).padStart(2, '0')} ${period}`;
}

function buildPickupTimeRange(fromVal, toVal) {
  const fromMins = parseTimeToMinutes(fromVal);
  const toMins = parseTimeToMinutes(toVal);
  if (fromMins === null || toMins === null || fromMins >= toMins) return '';
  const fromFmt = formatTime12h(fromVal);
  const toFmt = formatTime12h(toVal);
  return fromFmt && toFmt ? `${fromFmt} to ${toFmt}` : '';
}

function updatePickupPresetButtonsDom() {
  document.querySelectorAll('[data-action="set-pickup-preset"]').forEach((btn) => {
    const active =
      draftPost.pickupFrom === (btn.dataset.from || '') &&
      draftPost.pickupTo === (btn.dataset.to || '');
    btn.className = `px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all ${
      active
        ? 'bg-emerald-600 text-white border-emerald-600'
        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
    }`;
  });
}

function updatePickupPreviewDom() {
  const preview = document.getElementById('draftPickupPreview');
  if (preview) {
    const invalid = isPickupRangeInvalid(draftPost.pickupFrom, draftPost.pickupTo);
    const range = buildPickupTimeRange(draftPost.pickupFrom, draftPost.pickupTo);
    preview.textContent = invalid ? t('pickupTimeInvalidErr') : range || t('pickupTimePreviewEmpty');
    preview.className = `${
      invalid ? 'text-rose-700 dark:text-rose-400' : 'text-emerald-700 dark:text-emerald-400'
    } truncate`;
  }
  updatePickupPresetButtonsDom();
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
        <h3 class="text-base font-extrabold text-slate-900 dark:text-white">${escapeHTML(t('newPost'))}</h3>
        <button type="button" data-action="close-modal" aria-label="Close" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-slate-700 dark:text-slate-200">✕</button>
      </div>

      <div id="createPostModalBody" class="p-5 space-y-3.5 overflow-y-auto flex-1">
        <div class="grid grid-cols-2 gap-2.5">
          ${['NEED', 'GIVE HELP']
            .map((tp) => {
              const active = draftPost.type === tp;
              return `
              <button type="button" data-action="set-draft-type" data-type="${tp}" class="py-2.5 rounded-2xl text-xs font-extrabold border-2 transition ${active ? (tp === 'NEED' ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300' : 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300') : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'}">
                ${tp === 'NEED' ? `🆘 ${escapeHTML(t('needHelpBtn'))}` : `💚 ${escapeHTML(t('giveHelpBtn'))}`}
              </button>
            `;
            })
            .join('')}
        </div>

        <div>
          <label class="text-[11px] font-extrabold text-slate-600 dark:text-slate-300 uppercase block mb-1.5">${escapeHTML(t('categoryLabel'))}</label>
          <div class="grid grid-cols-4 gap-1.5">
            ${cats
              .map((c) => {
                const active = draftPost.category === c;
                return `
                <button type="button" data-action="set-draft-category" data-category="${c}" class="px-1 py-2 rounded-xl border text-[10px] sm:text-[11px] font-extrabold text-center transition ${active ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300' : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'}">
                  <div class="text-base">${getCategoryBadge(c).icon}</div>
                  <div class="truncate">${escapeHTML(tCategory(c))}</div>
                </button>
              `;
              })
              .join('')}
          </div>
        </div>

        ${
          draftPost.type === 'GIVE HELP' && draftPost.category === 'Food'
            ? `
          <div id="draftFoodSafetyBanner" class="p-3 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 space-y-2.5">
            <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5">
              <div class="min-w-0 flex-1">
                <div class="text-xs font-extrabold text-emerald-900 dark:text-emerald-100">🍽️ ${escapeHTML(t('foodSafetyBannerTitle'))}</div>
                <p class="text-[11px] font-semibold text-slate-700 dark:text-slate-200 leading-snug mt-0.5">${escapeHTML(t('foodSafetyBannerHint'))}</p>
              </div>
              <button type="button" data-action="open-food-safety" data-return-draft="1" class="self-start sm:self-auto inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200 text-[11px] font-extrabold hover:bg-emerald-100/70 dark:hover:bg-emerald-900/60 transition shrink-0">
                🛡️ ${escapeHTML(t('readFoodSafetyRulesBtn'))}
              </button>
            </div>
            <label for="draftFoodSafetyChk" class="flex items-start gap-2.5 pt-2 border-t border-emerald-200/80 dark:border-emerald-800/80 cursor-pointer">
              <input id="draftFoodSafetyChk" type="checkbox" data-change-action="draft-food-safety" ${draftPost.foodSafetyAccepted ? 'checked' : ''} class="mt-0.5 w-4 h-4 rounded accent-emerald-700 shrink-0 cursor-pointer" />
              <span class="text-xs font-bold text-slate-800 dark:text-slate-100 leading-snug">${escapeHTML(t('foodSafetyConsentLabel'))}</span>
            </label>
          </div>
        `
            : ''
        }

        <input id="draftTitleInp" type="text" data-input-action="draft-title" placeholder="${escapeHTML(t('postTitlePh'))}" value="${escapeHTML(draftPost.title)}" class="w-full px-3.5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-bold outline-none border border-slate-200 dark:border-slate-700" />

        ${draftPost.type === 'GIVE HELP' ? `
        <div id="draftPickupTimeSection" class="space-y-2">
          <div class="flex items-center justify-between gap-2 text-[11px] font-extrabold">
            <span class="text-slate-600 dark:text-slate-300 shrink-0">🕒 ${escapeHTML(t('pickupTimeLabel'))}</span>
            <span id="draftPickupPreview" class="${isPickupRangeInvalid(draftPost.pickupFrom, draftPost.pickupTo) ? 'text-rose-700 dark:text-rose-400' : 'text-emerald-700 dark:text-emerald-400'} truncate">${escapeHTML(isPickupRangeInvalid(draftPost.pickupFrom, draftPost.pickupTo) ? t('pickupTimeInvalidErr') : buildPickupTimeRange(draftPost.pickupFrom, draftPost.pickupTo) || t('pickupTimePreviewEmpty'))}</span>
          </div>
          <div class="grid grid-cols-2 gap-2">
            <div>
              <label for="draftPickupFromInp" class="block text-[10px] font-bold text-slate-600 dark:text-slate-400 mb-1">${escapeHTML(t('pickupFromLabel'))}</label>
              <input id="draftPickupFromInp" type="time" value="${escapeHTML(draftPost.pickupFrom)}" data-input-action="draft-pickup-from" data-change-action="draft-pickup-from" class="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-900 dark:text-white outline-none border border-slate-200 dark:border-slate-700" />
            </div>
            <div>
              <label for="draftPickupToInp" class="block text-[10px] font-bold text-slate-600 dark:text-slate-400 mb-1">${escapeHTML(t('pickupToLabel'))}</label>
              <input id="draftPickupToInp" type="time" value="${escapeHTML(draftPost.pickupTo)}" data-input-action="draft-pickup-to" data-change-action="draft-pickup-to" class="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-900 dark:text-white outline-none border border-slate-200 dark:border-slate-700" />
            </div>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${[
              { from: '09:00', to: '12:00', key: 'pickupPresetMorning' },
              { from: '12:00', to: '17:00', key: 'pickupPresetAfternoon' },
              { from: '17:00', to: '21:00', key: 'pickupPresetEvening' }
            ].map((p) => {
              const active = draftPost.pickupFrom === p.from && draftPost.pickupTo === p.to;
              return `<button type="button" data-action="set-pickup-preset" data-from="${p.from}" data-to="${p.to}" class="px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all ${active ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'}">${escapeHTML(t(p.key))}</button>`;
            }).join('')}
          </div>
        </div>
        ` : `
        <div>
          <div class="flex justify-between text-[11px] font-extrabold mb-1">
            <label for="draftReasonInp" class="text-slate-600 dark:text-slate-300">${escapeHTML(t('postReasonLabel'))}</label>
            <span id="postWordCount" class="${words >= 30 ? 'text-rose-700 dark:text-rose-400' : 'text-emerald-700 dark:text-emerald-400'}">${words} / ${escapeHTML(t('wordsMaxSuffix'))}</span>
          </div>
          <textarea id="draftReasonInp" rows="2" data-input-action="draft-reason" placeholder="${escapeHTML(t('postReasonPh'))}" class="w-full px-3.5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold outline-none border border-slate-200 dark:border-slate-700">${escapeHTML(draftPost.reason)}</textarea>
        </div>
        `}

        <div class="space-y-2">
          <div class="flex flex-wrap items-center gap-2">
            <label class="flex-1 min-w-[120px] py-2.5 px-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-center cursor-pointer border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-700/70 transition">
              🖼️ ${escapeHTML(t('uploadPhotoBtn'))}
              <input id="draftPhotoInput" type="file" accept="image/*" data-change-action="draft-photo" class="hidden" />
            </label>
            <button type="button" data-action="open-camera-capture" data-target="feed" class="flex-1 min-w-[120px] py-2.5 px-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-xs font-extrabold text-center border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 hover:bg-emerald-100/80 dark:hover:bg-emerald-900/60 transition">
              📸 ${escapeHTML(t('useCameraBtn'))}
            </button>
            ${draftPost.image ? `<button type="button" data-action="clear-draft-photo" aria-label="Remove photo" class="shrink-0 px-3 py-2.5 rounded-2xl bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 text-xs font-extrabold">✕</button>` : ''}
          </div>
          ${draftPost.image ? `<img src="${escapeHTML(draftPost.image)}" alt="Preview" class="w-full h-24 object-cover rounded-2xl" />` : ''}
        </div>
      </div>

      <div class="p-4 pt-3 border-t border-slate-100 dark:border-slate-800 shrink-0 bg-white dark:bg-slate-900">
        <button id="submitFeedBtn" type="button" data-action="submit-feed-post" class="w-full py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold tracking-wide shadow-lg">
          ${escapeHTML(t('postToFeedBtn'))}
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
  if (cnt) {
    cnt.textContent = `${len} / ${t('wordsMaxSuffix')}`;
    cnt.className = len >= 30 ? 'text-rose-700 dark:text-rose-400' : 'text-emerald-700 dark:text-emerald-400';
  }
}

async function handleDraftPhotoUpload(ev) {
  await uploadPreparedPhoto(ev, (url) => {
    syncDraftFormValuesFromDom('feed');
    draftPost.image = url;
    openCreatePostModal();
    showToast('Photo uploaded 📷', 'info');
  });
}

async function submitNewFeedPost() {
  syncDraftFormValuesFromDom('feed');
  const isGiveHelp = draftPost.type === 'GIVE HELP';
  if (isGiveHelp && isPickupRangeInvalid(draftPost.pickupFrom, draftPost.pickupTo)) {
    showToast(t('pickupTimeInvalidErr'), 'error');
    return;
  }
  const pickupRange = isGiveHelp ? buildPickupTimeRange(draftPost.pickupFrom, draftPost.pickupTo) : '';
  const effectiveReason = isGiveHelp ? pickupRange : draftPost.reason.trim();
  if (!draftPost.title.trim() || !effectiveReason) {
    if (isGiveHelp) {
      showToast(draftPost.title.trim() ? t('pickupTimeRequiredErr') : t('giveHelpValidationErr'), 'error');
    } else {
      showToast(t('feedValidationErr'), 'error');
    }
    return;
  }
  if (isGiveHelp && draftPost.category === 'Food' && !draftPost.foodSafetyAccepted) {
    showToast(t('foodSafetyRequiredError'), 'error');
    const chk = document.getElementById('draftFoodSafetyChk');
    if (chk) chk.focus();
    return;
  }
  const btn = document.getElementById('submitFeedBtn');
  if (btn) btn.disabled = true;
  try {
    const body = {
      type: draftPost.type,
      category: draftPost.category,
      title: draftPost.title.trim(),
      reason: effectiveReason,
      image: draftPost.image
    };
    if (isGiveHelp && draftPost.category === 'Food') {
      body.foodSafetyAccepted = true;
    }
    if (
      state.locationPrivacy !== false &&
      state.userCoords &&
      Number.isFinite(state.userCoords.lat) &&
      Number.isFinite(state.userCoords.lng)
    ) {
      body.lat = state.userCoords.lat;
      body.lng = state.userCoords.lng;
    }
    const res = await apiRequest(appendCoordsQuery('/api/feed'), {
      method: 'POST',
      body
    });
    state.feedPosts = res.feedPosts;
    state.activityLog = res.activityLog;
    draftPost = { type: 'NEED', category: 'Food', title: '', reason: '', pickupFrom: '', pickupTo: '', image: '', foodSafetyAccepted: false };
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
        <div class="text-xs font-extrabold text-slate-800 dark:text-slate-100">${escapeHTML(t('shareTipHeading'))}</div>
        <input id="commTitleInp" type="text" data-input-action="comm-title" value="${escapeHTML(draftCommunity.title)}" placeholder="${escapeHTML(t('shareTipTitlePh'))}" class="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 text-xs font-bold outline-none border border-slate-200 dark:border-slate-700" />
        <textarea id="commTextInp" rows="2" data-input-action="comm-text" placeholder="${escapeHTML(t('shareTipTextPh'))}" class="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 text-xs font-semibold outline-none border border-slate-200 dark:border-slate-700">${escapeHTML(draftCommunity.text)}</textarea>

        <div class="flex flex-wrap items-center gap-2">
          <label class="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-700 text-[11px] font-extrabold text-slate-700 dark:text-slate-200 cursor-pointer border border-slate-200 dark:border-slate-600 hover:bg-slate-200/70 dark:hover:bg-slate-600/70 transition">
            🖼️ ${escapeHTML(t('uploadPhotoBtn'))}
            <input id="commPhotoInput" type="file" accept="image/*" data-change-action="comm-photo" class="hidden" />
          </label>
          <button type="button" data-action="open-camera-capture" data-target="community" class="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-[11px] font-extrabold text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100/80 dark:hover:bg-emerald-900/60 transition">
            📸 ${escapeHTML(t('useCameraBtn'))}
          </button>
          ${draftCommunity.image ? `<button type="button" data-action="clear-comm-photo" aria-label="Remove photo" class="px-2.5 py-1.5 rounded-xl bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 text-[11px] font-extrabold">✕</button>` : ''}
        </div>
        ${draftCommunity.image ? `<img src="${escapeHTML(draftCommunity.image)}" alt="Preview" class="w-full h-28 object-cover rounded-2xl" />` : ''}

        <div class="flex gap-2">
          <select id="commCatSel" data-change-action="comm-category" aria-label="${escapeHTML(t('categoryLabel'))}" class="flex-1 min-w-0 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 text-[11px] font-extrabold border border-slate-200 dark:border-slate-700">
            <option value="Tips & Tricks (Grow Plants)" ${draftCommunity.category === 'Tips & Tricks (Grow Plants)' ? 'selected' : ''}>🌱 ${escapeHTML(t('catTipPlants'))}</option>
            <option value="Knowledge & Experience" ${draftCommunity.category === 'Knowledge & Experience' ? 'selected' : ''}>💡 ${escapeHTML(t('catKnowledgeExp'))}</option>
          </select>
          <button type="button" data-action="publish-comm-tip" class="shrink-0 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold">
            ${escapeHTML(t('sharePost'))}
          </button>
        </div>
      </div>

      <div class="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        ${cats
          .map(
            (c) => `
          <button type="button" data-action="set-comm-filter" data-filter="${escapeHTML(c)}" class="px-3.5 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap border ${state.communityFilter === c ? 'bg-slate-900 dark:bg-emerald-700 text-white border-transparent' : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'}">
            ${c === 'All' ? escapeHTML(t('allTopics')) : escapeHTML(tCommunityCategory(c))}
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
            <p class="text-sm font-extrabold text-slate-800 dark:text-slate-100">${escapeHTML(t('emptyCommunityTitle'))}</p>
            <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-xs mx-auto">${escapeHTML(t('emptyCommunityHint'))}</p>
          </div>
        `
            : filtered
                .map((post) => {
                  const avatarCls = post.avatarColor === 'bg-emerald-600' ? 'bg-emerald-700' : post.avatarColor || 'bg-emerald-700';
                  return `
          <article class="bg-white dark:bg-slate-800 rounded-3xl p-4 shadow-sm border border-slate-100 dark:border-slate-700 space-y-2.5">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2.5">
                <div class="w-8 h-8 rounded-full ${escapeHTML(avatarCls)} text-white text-xs font-extrabold flex items-center justify-center">
                  ${escapeHTML((post.author || '?').charAt(0))}
                </div>
                <div>
                  <div class="text-xs font-extrabold text-slate-900 dark:text-white">${escapeHTML(post.author)}</div>
                  <div class="text-[10px] font-semibold text-slate-600 dark:text-slate-300">${escapeHTML(post.timeAgo)} • ${escapeHTML(tCommunityCategory(post.category))}</div>
                </div>
              </div>
              ${
                post.isOwner
                  ? `<button type="button" data-action="delete-comm-post" data-id="${escapeHTML(post.id)}" class="text-[11px] font-bold text-slate-600 dark:text-slate-300 hover:text-rose-700 dark:hover:text-rose-300">🗑️ ${escapeHTML(t('deleteBtn'))}</button>`
                  : `<button type="button" data-action="open-report-comm" data-id="${escapeHTML(post.id)}" class="text-[11px] font-bold text-slate-600 dark:text-slate-300 hover:text-rose-700 dark:hover:text-rose-300">🚩 ${escapeHTML(t('reportBtn'))}</button>`
              }
            </div>

            <h3 class="text-sm font-extrabold text-slate-900 dark:text-white">${escapeHTML(post.title)}</h3>
            <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHTML(post.text)}</p>

            ${post.image ? `<img src="${escapeHTML(post.image)}" alt="Community" class="w-full h-36 object-cover rounded-2xl" />` : ''}

            <div class="pt-2 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between gap-1.5">
              <button type="button" data-action="toggle-comm-thanks" data-id="${escapeHTML(post.id)}" class="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-[11px] font-extrabold ${post.thanked ? 'text-rose-700 dark:text-rose-300' : 'text-slate-700 dark:text-slate-200'}">
                🙏 ${escapeHTML(t('thanksBtn'))} (${post.thanks})
              </button>
              <button type="button" data-action="open-comm-comments" data-id="${escapeHTML(post.id)}" class="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-[11px] font-extrabold text-slate-700 dark:text-slate-200">
                💬 ${escapeHTML(t('commentBtn'))} (${post.comments.length})
              </button>
              <button type="button" data-action="toggle-comm-repost" data-id="${escapeHTML(post.id)}" class="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-700 text-[11px] font-extrabold ${post.reposted ? 'text-emerald-700 dark:text-emerald-300' : 'text-slate-700 dark:text-slate-200'}">
                🔁 ${escapeHTML(t('repostBtn'))} (${post.reposts})
              </button>
            </div>
          </article>
        `;
                })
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

async function publishCommunityTip(btnEl) {
  const title = draftCommunity.title.trim();
  const text = draftCommunity.text.trim();
  const cat = draftCommunity.category || 'Tips & Tricks (Grow Plants)';
  if (!title || !text) {
    showToast('Please enter both title and experience', 'error');
    return;
  }
  const submitBtn = btnEl || document.querySelector('[data-action="publish-comm-tip"]');
  await runWithActionLock('publish-comm-tip', submitBtn, async () => {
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
  });
}

async function deleteCommunityPost(id, btnEl) {
  await runWithActionLock(`delete-comm:${id}`, btnEl, async () => {
    try {
      const res = await apiRequest(`/api/community/${encodeURIComponent(id)}`, { method: 'DELETE' });
      state.communityPosts = res.communityPosts;
      state.activityLog = res.activityLog;
      render();
      showToast('Community post deleted', 'info');
    } catch (err) {
      showToast(err.message, 'error');
    }
  });
}

function openReportConfirmModal(id, kind = 'community') {
  const list = kind === 'feed' ? state.feedPosts : state.communityPosts;
  const post = list.find((p) => p.id === id);
  if (!post) return;
  const descTemplate = kind === 'feed' ? t('reportFeedConfirmDesc') : t('reportCommConfirmDesc');
  const descHtml = escapeHTML(descTemplate).replace('{author}', `<strong>${escapeHTML(post.author)}</strong>`);

  openModal(`
    <div class="p-5 space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-extrabold text-slate-900 dark:text-white">🚩 ${escapeHTML(t('reportBlockTitle'))}</h3>
        <button type="button" data-action="close-modal" aria-label="Close" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-slate-700 dark:text-slate-200">✕</button>
      </div>
      <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
        ${descHtml}
      </p>
      <div class="flex gap-2">
        <button type="button" data-action="close-modal" class="flex-1 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-slate-700 dark:text-slate-200">${escapeHTML(t('cancel'))}</button>
        <button type="button" data-action="confirm-report-post" data-kind="${escapeHTML(kind)}" data-id="${escapeHTML(post.id)}" class="flex-1 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold">${escapeHTML(t('reportBlockBtn'))}</button>
      </div>
    </div>
  `);
}

async function toggleCommThanks(id, btnEl) {
  await runWithActionLock(`comm-thanks:${id}`, btnEl, async () => {
    try {
      const res = await apiRequest(`/api/community/${encodeURIComponent(id)}/thanks`, { method: 'POST' });
      state.communityPosts = res.communityPosts;
      render();
    } catch (err) {
      showToast(err.message, 'error');
    }
  });
}

async function toggleCommRepost(id, btnEl) {
  await runWithActionLock(`comm-repost:${id}`, btnEl, async () => {
    try {
      const res = await apiRequest(`/api/community/${encodeURIComponent(id)}/repost`, { method: 'POST' });
      state.communityPosts = res.communityPosts;
      render();
    } catch (err) {
      showToast(err.message, 'error');
    }
  });
}

async function reportPostByKind(id, kind, btnEl) {
  const endpoint =
    kind === 'feed'
      ? appendCoordsQuery(`/api/feed/${encodeURIComponent(id)}/report`)
      : appendCoordsQuery(`/api/community/${encodeURIComponent(id)}/report`);
  await runWithActionLock(`report:${kind}:${id}`, btnEl, async () => {
    try {
      const res = await apiRequest(endpoint, { method: 'POST' });
      state.blockedUsers = res.blockedUsers;
      state.communityPosts = res.communityPosts;
      state.feedPosts = res.feedPosts;
      closeModal();
      render();
      showToast(t('reportBlockedToast'), 'info');
    } catch (err) {
      showToast(err.message, 'error');
    }
  });
}

function openCommCommentsModal(id) {
  const post = state.communityPosts.find((p) => p.id === id);
  if (!post) return;
  openModal(`
    <div class="p-5 space-y-3">
      <div class="flex items-center justify-between">
        <h3 class="text-sm font-extrabold text-slate-900 dark:text-white">${escapeHTML(t('commentsTitle'))} (${post.comments.length})</h3>
        <button type="button" data-action="close-modal" aria-label="Close" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-slate-700 dark:text-slate-200">✕</button>
      </div>
      <div class="max-h-48 overflow-y-auto space-y-2">
        ${
          post.comments.length === 0
            ? `<p class="text-xs text-slate-600 dark:text-slate-300 text-center py-3">${escapeHTML(t('emptyComments'))}</p>`
            : post.comments
                .map(
                  (c) => `
          <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800">
            <div class="flex items-center justify-between gap-2 text-[11px] font-extrabold">
              <span>${escapeHTML(c.author)}</span>
              <div class="flex items-center gap-2">
                <span class="text-slate-600 dark:text-slate-300 font-semibold">${escapeHTML(c.time || '')}</span>
                ${
                  c.isOwner
                    ? `<button type="button" data-action="delete-comm-comment" data-post-id="${escapeHTML(post.id)}" data-comment-id="${escapeHTML(c.id)}" aria-label="${escapeHTML(t('deleteBtn'))}" title="${escapeHTML(t('deleteBtn'))}" class="text-slate-600 dark:text-slate-300 hover:text-rose-700 dark:hover:text-rose-300 transition">🗑️</button>`
                    : ''
                }
              </div>
            </div>
            <div class="text-xs text-slate-700 dark:text-slate-200">${escapeHTML(c.text)}</div>
          </div>
        `
                )
                .join('')
        }
      </div>
      <div class="flex gap-2">
        <input id="commCommentInp" type="text" data-enter-action="add-comm-comment" data-id="${escapeHTML(post.id)}" placeholder="${escapeHTML(t('addCommentPh'))}" class="flex-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold outline-none border border-slate-200 dark:border-slate-700" />
        <button type="button" data-action="add-comm-comment" data-id="${escapeHTML(post.id)}" class="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold">${escapeHTML(t('postBtn'))}</button>
      </div>
    </div>
  `);
}

async function addCommComment(id, btnEl) {
  const val = (document.getElementById('commCommentInp')?.value || '').trim();
  if (!val) return;
  const submitBtn = btnEl || document.querySelector('#modalContent [data-action="add-comm-comment"]');
  await runWithActionLock(`comm-comment:${id}`, submitBtn, async () => {
    try {
      const res = await apiRequest(`/api/community/${encodeURIComponent(id)}/comments`, {
        method: 'POST',
        body: { text: val }
      });
      state.communityPosts = res.communityPosts;
      render();
      if (state.communityPosts.some((p) => p.id === id)) {
        openCommCommentsModal(id);
      } else {
        closeModal();
      }
    } catch (err) {
      showToast(err.message, 'error');
    }
  });
}

async function deleteCommComment(postId, commentId, btnEl) {
  await runWithActionLock(`delete-comm-comment:${postId}:${commentId}`, btnEl, async () => {
    try {
      const res = await apiRequest(`/api/community/${encodeURIComponent(postId)}/comments/${encodeURIComponent(commentId)}`, {
        method: 'DELETE'
      });
      state.communityPosts = res.communityPosts;
      state.activityLog = res.activityLog;
      render();
      const overlay = document.getElementById('modalOverlay');
      if (overlay && !overlay.classList.contains('hidden')) {
        if (state.communityPosts.some((p) => p.id === postId)) {
          openCommCommentsModal(postId);
        } else {
          closeModal();
        }
      }
      showToast(t('commentDeletedToast'), 'info');
    } catch (err) {
      showToast(err.message, 'error');
    }
  });
}

/* =========================================================================
   11. LEVELS TAB, INTERACTIVE FOCUS, SLIDER-ONLY CHECK-IN & PNG REPORT
   ========================================================================= */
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
      <div id="metric_row_${item.key}" role="button" tabindex="0" data-action="focus-metric" data-key="${item.key}" aria-pressed="${isFocused ? 'true' : 'false'}"
           class="px-2 py-1 rounded-xl transition-all duration-200 cursor-pointer flex items-center gap-2.5 ${rowCls}">
        <div class="w-28 shrink-0 flex items-center gap-1.5">
          <span class="w-2 h-2 rounded-full shrink-0" style="background:${item.barHex};"></span>
          <span class="text-[11px] font-bold text-slate-700 dark:text-slate-200 truncate">${escapeHTML(tPillarLabel(item.key))}</span>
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
        period === per
          ? 'bg-white dark:bg-slate-600 text-emerald-700 dark:text-emerald-300 shadow-sm'
          : 'text-slate-600 dark:text-slate-300';
      return `
      <button type="button" data-action="change-chart-period" data-period="${per}" aria-pressed="${period === per ? 'true' : 'false'}" class="px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${btnCls}">
        ${escapeHTML(t(`period${per}`))}
      </button>
    `;
    })
    .join('');

  const chartBarsHtml = chartData
    .map((d) => {
      const clampedVal = Math.max(0, Math.min(100, Number(d.val || 0)));
      return `
    <div class="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
      <span class="text-[10px] font-bold text-slate-600 dark:text-slate-300">${clampedVal}</span>
      <div class="flex-1 w-full flex items-end justify-center">
        <div class="w-full max-w-[28px] rounded-t-xl bg-gradient-to-t from-emerald-700 to-teal-500 transition-all duration-500" style="height:${clampedVal}%"></div>
      </div>
      <span class="text-[10px] font-semibold text-slate-600 dark:text-slate-300">${escapeHTML(d.label)}</span>
    </div>
  `;
    })
    .join('');

  const scoreSubtitleHtml =
    score === 0
      ? `<p class="text-[11px] font-semibold text-slate-600 dark:text-slate-300">${escapeHTML(t('checkInToBegin'))}</p>`
      : `<p class="text-[11px] font-semibold text-slate-600 dark:text-slate-300">${escapeHTML(t('overallBalance'))}: <span class="text-emerald-700 dark:text-emerald-400 font-extrabold">${score}%</span></p>`;

  const chartSectionHtml =
    chartData.length === 0
      ? `
        <div class="rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-700 p-5 text-center space-y-1.5">
          <div class="text-2xl">📊</div>
          <p class="text-xs font-extrabold text-slate-700 dark:text-slate-200">${escapeHTML(t('noCheckinsYet'))}</p>
          <p class="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">${escapeHTML(t('noCheckinsHint'))}</p>
        </div>
      `
      : `
        <div class="h-36 flex items-end justify-around gap-2 pt-2 px-1">
          ${chartBarsHtml}
        </div>
      `;

  container.innerHTML = `
    <div class="p-4 space-y-4 animate-fade-in">
      <div class="bg-white dark:bg-slate-800 rounded-3xl p-4 shadow-sm border border-slate-100 dark:border-slate-700">
        <div class="flex items-center justify-between mb-2">
          <div>
            <h2 class="text-sm font-extrabold tracking-wide text-slate-900 dark:text-white">${escapeHTML(t('healthLevels'))}</h2>
            ${scoreSubtitleHtml}
          </div>
          <button type="button" data-action="open-checkin-modal" class="px-3.5 py-2 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-sm active:scale-95 transition">
            ✨ ${escapeHTML(t('dailyCheckIn'))}
          </button>
        </div>

        ${getWellnessSilhouetteSVG(p, true, activeWellnessMetricKey)}

        <div class="mt-2 bg-white/95 dark:bg-slate-800/95 backdrop-blur rounded-2xl p-3 shadow-sm border border-slate-200/80 dark:border-slate-700 space-y-2">
          <div class="flex items-center justify-between pb-1 border-b border-slate-100 dark:border-slate-700/80">
            <div class="flex items-center gap-1.5 text-[11px] font-extrabold tracking-wider text-slate-800 dark:text-slate-100 uppercase">
              <svg class="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" d="M4 20h16M7 16v-5m5 5V7m5 9v-8"/></svg>
              <span>${escapeHTML(t('dataMetrics'))}</span>
            </div>
            <button type="button" data-action="open-checkin-modal" class="text-[10px] font-extrabold text-emerald-700 dark:text-emerald-400 hover:underline">
              ${escapeHTML(t('syncedViaCheckin'))}
            </button>
          </div>

          <div class="space-y-1.5">
            ${metricRowsHtml}
          </div>
        </div>
      </div>

      <div class="bg-white dark:bg-slate-800 rounded-3xl p-4 shadow-sm border border-slate-100 dark:border-slate-700 space-y-4">
        <div class="flex items-center justify-between">
          <span class="text-xs font-extrabold uppercase text-slate-600 dark:text-slate-300">${escapeHTML(t('scoreLevelTrends'))}</span>
          <div class="flex bg-slate-100 dark:bg-slate-700 p-1 rounded-xl gap-1">
            ${periodButtonsHtml}
          </div>
        </div>

        ${chartSectionHtml}
      </div>

      <button type="button" data-action="download-health-report" class="w-full py-3.5 rounded-2xl bg-slate-900 dark:bg-emerald-700 hover:opacity-95 text-white text-sm font-extrabold tracking-wide shadow-lg flex items-center justify-center gap-2 active:scale-[0.98] transition">
        <span>⬇️</span><span>${escapeHTML(t('downloadHealthReport'))}</span>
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
          <h3 class="text-base font-extrabold text-slate-900 dark:text-white">✨ ${escapeHTML(t('dailyCheckInTitle'))}</h3>
          <p class="text-[11px] text-slate-600 dark:text-slate-300 font-semibold">${escapeHTML(t('dailyCheckInSub'))}</p>
        </div>
        <button type="button" data-action="close-modal" aria-label="Close" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-slate-700 dark:text-slate-200">✕</button>
      </div>

      <div class="space-y-3">
        ${WELLNESS_PILLARS.map((item) => {
          const val = Number(checkInDraftPillars[item.key] || 0);
          return `
            <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/70 dark:border-slate-700 space-y-1.5">
              <div class="flex items-center justify-between text-xs font-extrabold">
                <label for="checkin_slider_${item.key}" class="flex items-center gap-1.5">
                  <span class="w-2.5 h-2.5 rounded-full" style="background:${item.barHex};"></span>
                  <span>${escapeHTML(tPillarLabel(item.key))}</span>
                </label>
                <span id="checkin_val_${item.key}" class="${item.textClass}">${val}%</span>
              </div>
              <input id="checkin_slider_${item.key}" type="range" min="0" max="100" value="${val}" style="accent-color:${item.barHex};"
                     data-input-action="checkin-slider" data-key="${item.key}"
                     class="w-full h-2 rounded-lg cursor-pointer" />
            </div>
          `;
        }).join('')}
      </div>

      <button id="saveCheckInBtn" type="button" data-action="save-checkin" class="w-full py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold tracking-wide shadow-lg">
        ${escapeHTML(t('saveSyncMetrics'))}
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

    ctx.fillStyle = '#475569';
    ctx.font = '600 16px Inter, sans-serif';
    ctx.fillText(`${state.profile.name} • ${t('overallBalance')}: ${score}% • ${new Date().toLocaleDateString()}`, 48, 94);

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
    ctx.fillText(t('dataMetrics'), 80, 608);

    WELLNESS_PILLARS.forEach((item, idx) => {
      const y = 655 + idx * 48;
      const val = Number(p[item.key] || 0);
      ctx.fillStyle = '#334155';
      ctx.font = 'bold 16px Inter, sans-serif';
      ctx.fillText(tPillarLabel(item.key), 80, y);

      ctx.fillStyle = '#E2E8F0';
      ctx.beginPath();
      ctx.roundRect(250, y - 13, 390, 14, 7);
      ctx.fill();

      ctx.fillStyle = item.barHex;
      ctx.beginPath();
      ctx.roundRect(250, y - 13, (390 * val) / 100, 14, 7);
      ctx.fill();

      ctx.fillStyle = '#0F172A';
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
   12. SLIDE-OUT MENU DRAWER & PROFILE / PRIVACY / ACCOUNT ACTIONS
   ========================================================================= */
let drawerCloseTimer = null;
let drawerOpenRaf = null;

function openDrawer() {
  const overlay = document.getElementById('drawerOverlay');
  const drawer = document.getElementById('menuDrawer');
  if (!overlay || !drawer) return;
  clearTimeout(drawerCloseTimer);
  drawerCloseTimer = null;
  cancelAnimationFrame(drawerOpenRaf);
  drawerOpenRaf = null;

  const isGhostOn = state.locationPrivacy === false;

  drawer.innerHTML = `
    <div class="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
      <div class="flex items-center gap-2.5 min-w-0">
        ${getSahwellLogoSVG(34)}
        <div class="min-w-0">
          <div class="text-sm font-extrabold text-slate-900 dark:text-white truncate">${escapeHTML(state.profile.name)}</div>
          <div class="text-[11px] font-semibold text-slate-600 dark:text-slate-300 truncate max-w-[165px]">${escapeHTML(state.profile.email)}</div>
        </div>
      </div>
      <button type="button" data-action="close-drawer" aria-label="Close Menu" class="w-8 h-8 rounded-full bg-slate-200/70 dark:bg-slate-800 text-xs font-extrabold text-slate-700 dark:text-slate-200">✕</button>
    </div>

    <div class="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
      <div class="p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between">
        <span class="text-xs font-extrabold">🌓 ${escapeHTML(t('darkMode'))}</span>
        <button type="button" data-action="toggle-drawer-theme" aria-pressed="${state.theme === 'dark' ? 'true' : 'false'}" class="px-3 py-1 rounded-full text-[11px] font-extrabold ${state.theme === 'dark' ? 'bg-emerald-700 text-white' : 'bg-slate-200 text-slate-700'}">
          ${state.theme === 'dark' ? escapeHTML(t('onLabel')) : escapeHTML(t('offLabel'))}
        </button>
      </div>

      <div class="p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-2">
        <div class="text-xs font-extrabold">🌐 ${escapeHTML(t('language'))}</div>
        <div class="grid grid-cols-3 gap-1.5">
          ${[
            { code: 'en', label: 'English' },
            { code: 'hi', label: 'हिन्दी' },
            { code: 'pa', label: 'ਪੰਜਾਬੀ' }
          ]
            .map(
              (l) => `
            <button type="button" data-action="set-language" data-lang="${l.code}" aria-pressed="${state.language === l.code ? 'true' : 'false'}" class="py-1.5 rounded-xl text-[11px] font-extrabold ${state.language === l.code ? 'bg-emerald-700 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200'}">
              ${l.label}
            </button>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 space-y-1.5">
        <div class="flex justify-between text-xs font-extrabold">
          <label for="drawerRadiusSlider">📍 ${escapeHTML(t('discoveryRadius'))}</label>
          <span id="drawerRadiusLbl" class="text-emerald-700 dark:text-emerald-400">${state.radiusKm} ${escapeHTML(t('km'))}</span>
        </div>
        <input id="drawerRadiusSlider" type="range" min="1" max="10" value="${state.radiusKm}"
               data-input-action="radius-input" data-change-action="radius-change"
               class="w-full accent-emerald-700" />
      </div>

      <div class="p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between gap-2">
        <div class="min-w-0">
          <div class="text-xs font-extrabold">👻 ${escapeHTML(t('ghostMode'))}</div>
          <div class="text-[10px] font-semibold text-slate-600 dark:text-slate-300 leading-tight mt-0.5">${escapeHTML(t('ghostModeDesc'))}</div>
        </div>
        <button id="drawerGhostToggleBtn" type="button" data-action="toggle-ghost-mode" aria-pressed="${isGhostOn ? 'true' : 'false'}" class="shrink-0 px-3 py-1 rounded-full text-[11px] font-extrabold ${isGhostOn ? 'bg-emerald-700 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'}">
          ${isGhostOn ? escapeHTML(t('onLabel')) : escapeHTML(t('offLabel'))}
        </button>
      </div>

      <div class="p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between gap-2">
        <span class="text-xs font-extrabold">🔔 ${escapeHTML(t('notifications'))}</span>
        <button id="drawerNotifToggleBtn" type="button" data-action="toggle-notifications" aria-pressed="${state.notificationsEnabled ? 'true' : 'false'}" class="px-3 py-1 rounded-full text-[11px] font-extrabold ${state.notificationsEnabled ? 'bg-emerald-700 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'}">
          ${state.notificationsEnabled ? escapeHTML(t('onLabel')) : escapeHTML(t('offLabel'))}
        </button>
      </div>

      <button type="button" data-action="drawer-open-profile" class="w-full p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between text-xs font-extrabold">
        <span>👤 ${escapeHTML(t('profileData'))}</span><span class="text-slate-600 dark:text-slate-300">›</span>
      </button>

      <button type="button" data-action="drawer-open-activity" class="w-full p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between text-xs font-extrabold">
        <span>📜 ${escapeHTML(t('activityLog'))}</span><span class="text-slate-600 dark:text-slate-300">›</span>
      </button>

      <button type="button" data-action="drawer-open-blocked" class="w-full p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between text-xs font-extrabold">
        <span>🚫 ${escapeHTML(t('reportBlock'))} (${state.blockedUsers.length})</span><span class="text-slate-600 dark:text-slate-300">›</span>
      </button>

      <button type="button" data-action="open-food-safety" class="w-full p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between text-xs font-extrabold">
        <span>🍽️ ${escapeHTML(t('foodSafetyMenuBtn'))}</span><span class="text-slate-600 dark:text-slate-300">›</span>
      </button>

      <a href="/privacy" class="w-full p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between text-xs font-extrabold text-slate-800 dark:text-slate-100">
        <span>🔒 ${escapeHTML(t('privacyPolicy'))}</span><span class="text-slate-600 dark:text-slate-300">›</span>
      </a>
      <a href="/terms" class="w-full p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between text-xs font-extrabold text-slate-800 dark:text-slate-100">
        <span>📜 ${escapeHTML(t('termsOfService'))}</span><span class="text-slate-600 dark:text-slate-300">›</span>
      </a>
      <a href="/child-safety" class="w-full p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between text-xs font-extrabold text-slate-800 dark:text-slate-100">
        <span>🛡️ ${escapeHTML(t('childSafety'))}</span><span class="text-slate-600 dark:text-slate-300">›</span>
      </a>

      ${
        !isRunningStandalonePWA()
          ? `<button type="button" data-action="trigger-pwa-install" class="w-full p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 flex items-center justify-between text-xs font-extrabold">
               <span>📲 ${escapeHTML(deferredInstallPrompt ? t('installAppBtn') : t('installMobileBtn'))}</span><span>›</span>
             </button>`
          : ''
      }
    </div>

    <div class="p-4 border-t border-slate-200 dark:border-slate-800">
      <button type="button" data-action="logout-user" class="w-full py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shadow-sm">
        ${escapeHTML(t('logOut'))}
      </button>
    </div>
  `;

  drawer.inert = false;
  drawer.setAttribute('aria-hidden', 'false');
  overlay.classList.remove('hidden');
  drawerOpenRaf = requestAnimationFrame(() => {
    drawerOpenRaf = null;
    if (drawer.getAttribute('aria-hidden') === 'false') {
      drawer.classList.remove('-translate-x-full');
    }
  });
}

async function setAppLanguage(code) {
  if (!['en', 'hi', 'pa'].includes(code)) return;
  const wasLoggedIn = state.isLoggedIn;
  state.language = code;
  writeStorage(LANG_PREF_KEY, code);
  if (wasLoggedIn) {
    closeDrawer();
  }
  render();
  if (wasLoggedIn) {
    await syncServerPreferences({ language: code });
    if (!state.isLoggedIn) return;
  }
  showToast(t('languageUpdated'));
}

async function updateRadiusKm(val) {
  state.radiusKm = Number(val);
  await syncServerPreferences({ radiusKm: state.radiusKm });
  if (!state.isLoggedIn) return;
  render();
}

async function toggleGhostMode() {
  const nextLocationPrivacy = state.locationPrivacy === false;
  state.locationPrivacy = nextLocationPrivacy;
  if (!nextLocationPrivacy) {
    state.userCoords = { lat: null, lng: null };
    geoRequested = false;
  }
  const ok = await syncServerPreferences({ locationPrivacy: nextLocationPrivacy });
  if (!state.isLoggedIn) return;
  if (ok && nextLocationPrivacy) {
    requestBrowserLocation(syncResolvedCoords);
  }
  const drawerOverlay = document.getElementById('drawerOverlay');
  if (drawerOverlay && !drawerOverlay.classList.contains('hidden')) {
    openDrawer();
  }
  const profileGhostBtn = document.getElementById('profileGhostToggleBtn');
  if (profileGhostBtn) {
    const isGhostOn = state.locationPrivacy === false;
    profileGhostBtn.setAttribute('aria-pressed', isGhostOn ? 'true' : 'false');
    profileGhostBtn.textContent = isGhostOn ? t('onLabel') : t('offLabel');
    profileGhostBtn.className = `shrink-0 px-3 py-1 rounded-full text-[11px] font-extrabold ${isGhostOn ? 'bg-emerald-700 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'}`;
  }
  render();
}

async function toggleNotifications() {
  state.notificationsEnabled = !state.notificationsEnabled;
  await syncServerPreferences({ notificationsEnabled: state.notificationsEnabled });
  if (!state.isLoggedIn) return;
  const drawerOverlay = document.getElementById('drawerOverlay');
  if (drawerOverlay && !drawerOverlay.classList.contains('hidden')) {
    openDrawer();
  }
}

function closeDrawer() {
  cancelAnimationFrame(drawerOpenRaf);
  drawerOpenRaf = null;
  clearTimeout(drawerCloseTimer);
  drawerCloseTimer = null;
  const overlay = document.getElementById('drawerOverlay');
  const drawer = document.getElementById('menuDrawer');
  if (drawer) {
    if (drawer.contains(document.activeElement) && typeof document.activeElement.blur === 'function') {
      document.activeElement.blur();
    }
    drawer.inert = true;
    drawer.classList.add('-translate-x-full');
    drawer.setAttribute('aria-hidden', 'true');
    const modalEl = document.getElementById('modalOverlay');
    const modalOpen = modalEl && !modalEl.classList.contains('hidden');
    const triggerBtn = !modalOpen && state.isLoggedIn ? document.querySelector('[data-action="open-drawer"]') : null;
    if (triggerBtn && typeof triggerBtn.focus === 'function') {
      triggerBtn.focus();
    }
  }
  drawerCloseTimer = setTimeout(() => {
    drawerCloseTimer = null;
    if (overlay && (!drawer || drawer.getAttribute('aria-hidden') === 'true')) {
      overlay.classList.add('hidden');
    }
  }, 260);
}

function openProfileModal() {
  const isGhostOn = state.locationPrivacy === false;
  openModal(`
    <div class="p-5 space-y-3 overflow-y-auto">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-extrabold text-slate-900 dark:text-white">👤 ${escapeHTML(t('profileData'))}</h3>
        <button type="button" data-action="close-modal" aria-label="Close" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-slate-700 dark:text-slate-200">✕</button>
      </div>
      <input id="profNameInp" type="text" value="${escapeHTML(state.profile.name)}" placeholder="${escapeHTML(t('fullNamePh'))}" class="w-full px-3.5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-bold border border-slate-200 dark:border-slate-700" />
      <input type="text" value="${escapeHTML(state.profile.email)}" readonly class="w-full px-3.5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold opacity-75 border border-slate-200 dark:border-slate-700" />
      <input id="profLocInp" type="text" value="${escapeHTML(state.profile.location)}" placeholder="${escapeHTML(t('cityLocationPh'))}" class="w-full px-3.5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-bold border border-slate-200 dark:border-slate-700" />
      <div>
        <label for="profBioInp" class="text-[11px] font-extrabold text-slate-600 dark:text-slate-300 block mb-1">${escapeHTML(t('bioLabel'))}</label>
        <textarea id="profBioInp" rows="2" maxlength="200" placeholder="${escapeHTML(t('bioPlaceholder'))}" class="w-full px-3.5 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold border border-slate-200 dark:border-slate-700">${escapeHTML(state.profile.bio || '')}</textarea>
      </div>
      <div class="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 flex items-center justify-between gap-2">
        <div class="min-w-0">
          <div class="text-xs font-extrabold text-slate-900 dark:text-white">👻 ${escapeHTML(t('ghostMode'))}</div>
          <div class="text-[10px] font-semibold text-slate-600 dark:text-slate-300 leading-tight mt-0.5">${escapeHTML(t('ghostModeDesc'))}</div>
        </div>
        <button id="profileGhostToggleBtn" type="button" data-action="toggle-ghost-mode" aria-pressed="${isGhostOn ? 'true' : 'false'}" class="shrink-0 px-3 py-1 rounded-full text-[11px] font-extrabold ${isGhostOn ? 'bg-emerald-700 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'}">
          ${isGhostOn ? escapeHTML(t('onLabel')) : escapeHTML(t('offLabel'))}
        </button>
      </div>
      <button id="saveProfileBtn" type="button" data-action="save-profile" class="w-full py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold">${escapeHTML(t('saveProfile'))}</button>
      <button type="button" data-action="logout-all" class="w-full py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-extrabold border border-slate-200 dark:border-slate-700">${escapeHTML(t('signOutAllDevices'))}</button>
      <button type="button" data-action="logout-user" class="w-full py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold">${escapeHTML(t('logOutProfile'))}</button>
      <button type="button" data-action="open-delete-account-confirm" class="w-full py-2.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-950/70 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800 text-xs font-extrabold">${escapeHTML(t('deleteAccount'))}</button>
    </div>
  `);
}

async function saveProfileEdit() {
  const name = (document.getElementById('profNameInp')?.value || '').trim();
  const location = (document.getElementById('profLocInp')?.value || '').trim();
  const bio = (document.getElementById('profBioInp')?.value || '').trim().slice(0, 200);
  if (!name) {
    showToast('Name cannot be empty', 'error');
    return;
  }
  const btn = document.getElementById('saveProfileBtn');
  if (btn) btn.disabled = true;
  try {
    const ok = await syncServerPreferences({ name, location, bio });
    if (ok) {
      closeModal();
      render();
      showToast('Profile updated!');
    }
  } finally {
    if (btn) btn.disabled = false;
  }
}

function openDeleteAccountConfirmModal() {
  openModal(`
    <div class="p-5 space-y-4">
      <div class="flex items-center justify-between">
        <h3 class="text-base font-extrabold text-rose-700 dark:text-rose-300">⚠️ ${escapeHTML(t('deleteAccountConfirmTitle'))}</h3>
        <button type="button" data-action="close-modal" aria-label="Close" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-slate-700 dark:text-slate-200">✕</button>
      </div>
      <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
        ${escapeHTML(t('deleteAccountConfirmDesc'))}
      </p>
      <div class="flex gap-2">
        <button type="button" data-action="close-modal" class="flex-1 py-3 rounded-2xl bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-slate-700 dark:text-slate-200">${escapeHTML(t('cancel'))}</button>
        <button id="confirmDeleteAccountBtn" type="button" data-action="confirm-delete-account" class="flex-1 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold">${escapeHTML(t('deleteAccountConfirmBtn'))}</button>
      </div>
    </div>
  `);
}

async function deleteUserAccount() {
  const btn = document.getElementById('confirmDeleteAccountBtn');
  if (btn) btn.disabled = true;
  try {
    await apiRequest('/api/profile', { method: 'DELETE' });
    try {
      window.google?.accounts?.id?.disableAutoSelect?.();
    } catch {}
    resetSessionState();
    render();
    showToast(t('accountDeletedToast'), 'info');
  } catch (err) {
    if (btn) btn.disabled = false;
    showToast(err.message, 'error');
  }
}

function openActivityModal() {
  openModal(`
    <div class="flex flex-col max-h-full overflow-hidden">
      <div class="px-5 pt-5 pb-3 flex items-center justify-between shrink-0 border-b border-slate-100 dark:border-slate-800">
        <h3 class="text-base font-extrabold text-slate-900 dark:text-white">📜 ${escapeHTML(t('recentActivity'))}</h3>
        <button type="button" data-action="close-modal" aria-label="Close" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-slate-700 dark:text-slate-200">✕</button>
      </div>
      <div class="p-5 space-y-2 overflow-y-auto flex-1">
        ${
          state.activityLog.length === 0
            ? `<p class="text-xs text-slate-600 dark:text-slate-300 text-center py-3">${escapeHTML(t('emptyActivity'))}</p>`
            : state.activityLog
                .slice(0, 15)
                .map(
                  (a) => `
          <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 flex justify-between gap-2 text-xs">
            <span class="font-semibold">${escapeHTML(a.text)}</span>
            <span class="text-slate-600 dark:text-slate-300 text-[10px] shrink-0">${escapeHTML(a.time)}</span>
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
    <div class="flex flex-col max-h-full overflow-hidden">
      <div class="px-5 pt-5 pb-3 flex items-center justify-between shrink-0 border-b border-slate-100 dark:border-slate-800">
        <h3 class="text-base font-extrabold text-slate-900 dark:text-white">🚫 ${escapeHTML(t('blockedUsers'))}</h3>
        <button type="button" data-action="close-modal" aria-label="Close" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-slate-700 dark:text-slate-200">✕</button>
      </div>
      <div class="p-5 space-y-2 overflow-y-auto flex-1">
        ${
          state.blockedUsers.length === 0
            ? `<p class="text-xs text-slate-600 dark:text-slate-300 text-center py-3">${escapeHTML(t('emptyBlocked'))}</p>`
            : state.blockedUsers
                .map(
                  (u, idx) => `
          <div class="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-between gap-2 text-xs font-bold">
            <span class="min-w-0 truncate">${escapeHTML(u)}</span>
            <button type="button" data-action="unblock-user" data-index="${idx}" class="shrink-0 text-emerald-700 dark:text-emerald-400 font-extrabold">${escapeHTML(t('unblockBtn'))}</button>
          </div>
        `
                )
                .join('')
        }
      </div>
    </div>
  `);
}

async function unblockUserByIndex(idx, btnEl) {
  const name = state.blockedUsers[idx];
  if (!name) return;
  await runWithActionLock(`unblock:${name}`, btnEl, async () => {
    try {
      const res = await apiRequest(appendCoordsQuery(`/api/blocks/${encodeURIComponent(name)}`), { method: 'DELETE' });
      state.blockedUsers = res.blockedUsers;
      state.feedPosts = res.feedPosts;
      state.communityPosts = res.communityPosts;
      openBlockedModal();
      render();
      showToast(`Unblocked ${name}`);
    } catch (err) {
      showToast(err.message, 'error');
    }
  });
}

async function logoutUser() {
  try {
    await apiRequest('/api/auth/logout', { method: 'POST' });
  } catch {}
  try {
    window.google?.accounts?.id?.disableAutoSelect?.();
  } catch {}
  resetSessionState();
  render();
  showToast(t('loggedOutToast'), 'info');
}

async function logoutAllDevices() {
  try {
    await apiRequest('/api/auth/logout-all', { method: 'POST' });
  } catch (err) {
    showToast(err.message, 'error');
    return;
  }
  try {
    window.google?.accounts?.id?.disableAutoSelect?.();
  } catch {}
  resetSessionState();
  render();
  showToast(t('loggedOutAllToast'), 'info');
}

/* =========================================================================
   13. PWA SERVICE WORKER, INSTALL PROMPT, DELEGATED EVENTS & BOOT APPLICATION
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
        <h3 class="text-base font-extrabold text-slate-900 dark:text-white">📲 ${escapeHTML(t('installAppBtn'))}</h3>
        <button type="button" data-action="close-modal" aria-label="Close" class="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-slate-700 dark:text-slate-200">✕</button>
      </div>
      <p class="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
        <strong>Android / Chrome / Edge:</strong> Open browser menu (⋮) → tap <em>Install app</em> or <em>Add to Home screen</em>.<br/><br/>
        <strong>iPhone / Safari:</strong> Tap the Share button → select <em>Add to Home Screen</em>.
      </p>
      <button type="button" data-action="close-modal" class="w-full py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold">${escapeHTML(t('gotIt'))}</button>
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

function dispatchActionElement(el) {
  const action = el.dataset.action;
  if (!action) return;

  switch (action) {
    case 'toggle-frame':
      toggleFrameMode();
      break;
    case 'close-drawer':
      closeDrawer();
      break;
    case 'close-modal':
      closeModal();
      break;
    case 'finish-splash':
      finishSplash();
      break;
    case 'set-language':
      setAppLanguage(el.dataset.lang);
      break;
    case 'toggle-theme':
      toggleTheme();
      break;
    case 'toggle-drawer-theme':
      toggleTheme().then(() => {
        if (!state.isLoggedIn) return;
        const overlay = document.getElementById('drawerOverlay');
        if (overlay && !overlay.classList.contains('hidden')) {
          openDrawer();
        }
      });
      break;
    case 'skip-onboarding':
      skipOnboarding();
      break;
    case 'set-onboarding-step':
      state.onboardingStep = Number(el.dataset.step || 0);
      render();
      break;
    case 'onboarding-prev':
      state.onboardingStep = Math.max(0, state.onboardingStep - 1);
      render();
      break;
    case 'onboarding-next':
      state.onboardingStep = Math.min(2, state.onboardingStep + 1);
      render();
      break;
    case 'open-tour':
      openOnboardingTour();
      break;
    case 'dismiss-login-error':
      state.loginError = '';
      render();
      break;
    case 'retry-auth-config':
      retryAuthConfigLoad();
      break;
    case 'retry-gsi':
      retryGoogleScriptLoad();
      break;
    case 'open-drawer':
      openDrawer();
      break;
    case 'go-home-feed':
      state.activeTab = 'home';
      state.homeSubTab = 'feed';
      render();
      break;
    case 'go-home-map':
      state.activeTab = 'home';
      state.homeSubTab = 'map';
      render();
      break;
    case 'sync-now':
      refreshDataFromServer(false);
      break;
    case 'set-tab':
      state.activeTab = el.dataset.tab || 'home';
      render();
      break;
    case 'set-subtab':
      state.homeSubTab = el.dataset.subtab || 'feed';
      render();
      break;
    case 'open-create-post':
      openCreatePostModal();
      break;
    case 'set-feed-filter':
      state.feedFilter = el.dataset.filter || 'All';
      render();
      break;
    case 'set-map-filter':
      state.mapFilter = el.dataset.filter || 'All';
      render();
      break;
    case 'set-comm-filter':
      state.communityFilter = el.dataset.filter || 'All';
      render();
      break;
    case 'select-map-pin':
      state.selectedMapPinId = el.dataset.id || null;
      render();
      break;
    case 'delete-feed-post':
      deleteFeedPost(el.dataset.id, el);
      break;
    case 'open-report-feed':
      openReportConfirmModal(el.dataset.id, 'feed');
      break;
    case 'open-report-comm':
      openReportConfirmModal(el.dataset.id, 'community');
      break;
    case 'confirm-report-post':
      reportPostByKind(el.dataset.id, el.dataset.kind || 'community', el);
      break;
    case 'open-help-modal':
      openHelpModal(el.dataset.id);
      break;
    case 'delete-feed-reply':
      deleteFeedReply(el.dataset.postId, el.dataset.replyId, el);
      break;
    case 'toggle-voice-note':
      toggleVoiceNote(el.dataset.id);
      break;
    case 'submit-help-reply':
      submitHelpReply(el.dataset.id, el);
      break;
    case 'set-draft-type':
      syncDraftFormValuesFromDom('feed');
      draftPost.type = el.dataset.type || 'NEED';
      openCreatePostModal();
      break;
    case 'set-draft-category':
      syncDraftFormValuesFromDom('feed');
      draftPost.category = el.dataset.category || 'Food';
      openCreatePostModal();
      break;
    case 'set-pickup-preset':
      syncDraftFormValuesFromDom('feed');
      draftPost.pickupFrom = el.dataset.from || '';
      draftPost.pickupTo = el.dataset.to || '';
      openCreatePostModal();
      break;
    case 'clear-draft-photo':
      syncDraftFormValuesFromDom('feed');
      draftPost.image = '';
      openCreatePostModal();
      break;
    case 'open-food-safety':
      openFoodSafetyModal(el.dataset.returnDraft === '1');
      break;
    case 'food-safety-back':
      openCreatePostModal();
      break;
    case 'agree-food-safety':
      draftPost.foodSafetyAccepted = true;
      openCreatePostModal();
      break;
    case 'open-camera-capture':
      openCameraCaptureModal(el.dataset.target || 'feed');
      break;
    case 'close-camera-capture':
      closeCameraCaptureModal();
      break;
    case 'switch-camera-facing':
      switchCameraFacingMode();
      break;
    case 'capture-camera-photo':
      captureCameraPhoto();
      break;
    case 'trigger-camera-fallback': {
      const fallbackInput = document.getElementById('cameraFallbackInput');
      if (fallbackInput) fallbackInput.click();
      break;
    }
    case 'submit-feed-post':
      submitNewFeedPost();
      break;
    case 'clear-comm-photo':
      draftCommunity.image = '';
      render();
      break;
    case 'publish-comm-tip':
      publishCommunityTip(el);
      break;
    case 'delete-comm-post':
      deleteCommunityPost(el.dataset.id, el);
      break;
    case 'toggle-comm-thanks':
      toggleCommThanks(el.dataset.id, el);
      break;
    case 'toggle-comm-repost':
      toggleCommRepost(el.dataset.id, el);
      break;
    case 'open-comm-comments':
      openCommCommentsModal(el.dataset.id);
      break;
    case 'add-comm-comment':
      addCommComment(el.dataset.id, el);
      break;
    case 'delete-comm-comment':
      deleteCommComment(el.dataset.postId, el.dataset.commentId, el);
      break;
    case 'focus-metric':
      focusWellnessMetric(el.dataset.key);
      break;
    case 'change-chart-period':
      changeChartPeriod(el.dataset.period);
      break;
    case 'open-checkin-modal':
      openCheckInModal();
      break;
    case 'save-checkin':
      saveCheckIn();
      break;
    case 'download-health-report':
      downloadHealthReport();
      break;
    case 'toggle-ghost-mode':
      toggleGhostMode();
      break;
    case 'toggle-notifications':
      toggleNotifications();
      break;
    case 'drawer-open-profile':
      closeDrawer();
      openProfileModal();
      break;
    case 'drawer-open-activity':
      closeDrawer();
      openActivityModal();
      break;
    case 'drawer-open-blocked':
      closeDrawer();
      openBlockedModal();
      break;
    case 'trigger-pwa-install':
      triggerPWAInstall();
      break;
    case 'save-profile':
      saveProfileEdit();
      break;
    case 'logout-user':
      logoutUser();
      break;
    case 'logout-all':
      logoutAllDevices();
      break;
    case 'open-delete-account-confirm':
      openDeleteAccountConfirmModal();
      break;
    case 'confirm-delete-account':
      deleteUserAccount();
      break;
    case 'unblock-user':
      unblockUserByIndex(Number(el.dataset.index), el);
      break;
    default:
      break;
  }
}

let delegatedListenersBound = false;

function setupDelegatedEventListeners() {
  if (delegatedListenersBound) return;
  delegatedListenersBound = true;

  document.addEventListener('click', (ev) => {
    const target = ev.target;
    if (!target) return;
    if (target.id === 'modalOverlay') {
      closeModal();
      return;
    }
    const actionEl = target.closest('[data-action]');
    if (actionEl) {
      dispatchActionElement(actionEl);
    }
  });

  document.addEventListener('change', (ev) => {
    const target = ev.target;
    if (!target || !target.dataset) return;
    const action = target.dataset.changeAction;
    if (!action) return;

    if (action === 'draft-photo') {
      handleDraftPhotoUpload(ev);
    } else if (action === 'draft-food-safety') {
      draftPost.foodSafetyAccepted = Boolean(target.checked);
    } else if (action === 'draft-pickup-from') {
      draftPost.pickupFrom = target.value;
      updatePickupPreviewDom();
    } else if (action === 'draft-pickup-to') {
      draftPost.pickupTo = target.value;
      updatePickupPreviewDom();
    } else if (action === 'comm-photo') {
      handleCommPhotoUpload(ev);
    } else if (action === 'camera-fallback-photo') {
      handleCameraFallbackUpload(ev);
    } else if (action === 'comm-category') {
      draftCommunity.category = target.value;
    } else if (action === 'radius-change') {
      updateRadiusKm(target.value);
    }
  });

  document.addEventListener('input', (ev) => {
    const target = ev.target;
    if (!target || !target.dataset) return;
    const action = target.dataset.inputAction;
    if (!action) return;

    if (action === 'draft-title') {
      draftPost.title = target.value;
    } else if (action === 'draft-reason') {
      handleDraftReason(target);
    } else if (action === 'draft-pickup-from') {
      draftPost.pickupFrom = target.value;
      updatePickupPreviewDom();
    } else if (action === 'draft-pickup-to') {
      draftPost.pickupTo = target.value;
      updatePickupPreviewDom();
    } else if (action === 'comm-title') {
      draftCommunity.title = target.value;
    } else if (action === 'comm-text') {
      draftCommunity.text = target.value;
    } else if (action === 'checkin-slider') {
      updateCheckInSlider(target.dataset.key, target.value);
    } else if (action === 'radius-input') {
      state.radiusKm = Number(target.value);
      const lbl = document.getElementById('drawerRadiusLbl');
      if (lbl) lbl.textContent = `${target.value} ${t('km')}`;
    }
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
      const modalOverlay = document.getElementById('modalOverlay');
      if (modalOverlay && !modalOverlay.classList.contains('hidden')) {
        closeModal();
        return;
      }
      const drawerOverlay = document.getElementById('drawerOverlay');
      if (drawerOverlay && !drawerOverlay.classList.contains('hidden')) {
        closeDrawer();
      }
      return;
    }

    const target = ev.target;
    if (!target) return;

    if (ev.key === 'Enter' && target.dataset && target.dataset.enterAction) {
      ev.preventDefault();
      const enterAction = target.dataset.enterAction;
      if (enterAction === 'submit-help-reply') {
        submitHelpReply(target.dataset.id);
      } else if (enterAction === 'add-comm-comment') {
        addCommComment(target.dataset.id);
      }
      return;
    }

    if (ev.key === 'Enter' || ev.key === ' ') {
      const roleBtn = target.closest('[role="button"][data-action]');
      if (roleBtn && roleBtn.tagName !== 'BUTTON' && roleBtn.tagName !== 'A') {
        ev.preventDefault();
        dispatchActionElement(roleBtn);
      }
    }
  });
}

async function bootSahwellApp() {
  setupDelegatedEventListeners();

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
  applyFrameModeFromState();
  render();

  const [, sessionResult] = await Promise.all([
    loadAuthConfig(),
    apiRequest('/api/auth/session').catch(() => null)
  ]);

  if (state.authConfig.googleClientId) {
    preloadGoogleIdentityScript();
  }

  if (sessionResult && sessionResult.authenticated) {
    hydrateFromServer(sessionResult);
    const launchParams = new URLSearchParams(window.location.search);
    const launchTab = launchParams.get('tab');
    const launchSubtab = launchParams.get('subtab');
    if (launchTab === 'home' || launchTab === 'community' || launchTab === 'levels') {
      state.activeTab = launchTab;
      if (launchTab === 'home' && (launchSubtab === 'feed' || launchSubtab === 'map')) {
        state.homeSubTab = launchSubtab;
      }
    }
    state.isLoggedIn = true;
    state.isBooting = false;
    state.screen = 'main';
    startLiveSync();
    if (state.locationPrivacy !== false) {
      requestBrowserLocation(syncResolvedCoords);
    }
  } else {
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
