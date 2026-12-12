export type Language = 'en' | 'ta';

export type PageId = 'home' | 'programs' | 'history' | 'budget' | 'contact' | 'receiver';

export interface SiteCopy {
  siteShort: string;
  siteFull: string;
  locationRibbon: string;
  navHome: string;
  navPrograms: string;
  navHistory: string;
  navBudget: string;
  navContact: string;
  navReceiverShort: string;
  langToggleLabel: string;

  heroTitle: string;
  heroSubtitle: string;
  exploreBtn: string;
  heroSecondaryBtn: string;
  photoCaption: string;

  programsTitle: string;
  programsSummary: string;
  updatesHeading: string;
  viewProgramsBtn: string;
  progCard1Kicker: string;
  progCard1Title: string;
  progCard1Text: string;
  progCard2Kicker: string;
  progCard2Title: string;
  progCard2Text: string;
  progFullUpdate1: string;
  progCard3Kicker: string;
  progCard3Title: string;
  progCard3Text: string;

  historyTitle: string;
  historySummary: string;
  historyPageSubtitle: string;
  readHistoryBtn: string;
  historySub1: string;
  historyText1: string;
  historyText1Extra: string;
  pillarsHeading: string;
  pillar1Title: string;
  pillar1Text: string;
  pillar2Title: string;
  pillar2Text: string;
  pillar3Title: string;
  pillar3Text: string;
  timelineHeading: string;
  mile1Index: string;
  mile1Title: string;
  mile1Text: string;
  mile2Index: string;
  mile2Title: string;
  mile2Text: string;
  mile3Index: string;
  mile3Title: string;
  mile3Text: string;
  historySub2: string;
  historyText2: string;
  heritageNote: string;

  budgetTitle: string;
  budgetSummary: string;
  budgetPageDesc: string;
  viewBudgetBtn: string;
  budCard1Title: string;
  budCard1Text: string;
  budCard2Title: string;
  budCard2Text: string;
  thCategory: string;
  thDesc: string;
  thAmount: string;
  budRow1Cat: string;
  budRow1Desc: string;
  budRow1Amount: string;
  budRow2Cat: string;
  budRow2Desc: string;
  budRow2Amount: string;
  budRow3Cat: string;
  budRow3Desc: string;
  budRow3Amount: string;
  budTotal: string;
  budTotalAmount: string;

  contactTitle: string;
  contactSummary: string;
  contactPageSubtitle: string;
  contactDetailsHeading: string;
  addressLabel: string;
  shortAddress: string;
  fullAddressLines: string[];
  phoneLabel: string;
  secretaryRole: string;
  emailLabel: string;
  youtubeLabel: string;
  youtubeLinkText: string;
  goContactBtn: string;
  receiverShortcutBtn: string;

  sendMessageHeading: string;
  placeholderName: string;
  placeholderEmail: string;
  placeholderMessage: string;
  sendBtn: string;
  sendingBtn: string;
  sendSuccess: string;
  sendErrorFallback: string;

  receiverTitle: string;
  receiverSubtitle: string;
  adminAccessTitle: string;
  adminClaimTitle: string;
  adminLoginDesc: string;
  adminClaimDesc: string;
  adminPasswordPlaceholder: string;
  adminNewPasswordPlaceholder: string;
  unlockBtn: string;
  claimBtn: string;
  refreshBtn: string;
  logoutBtn: string;
  loadingMessages: string;
  noMessages: string;
  messageCountLabel: string;
  deleteBtn: string;
  confirmDeleteText: string;
  cancelBtn: string;
  receivedAtLabel: string;

  footerText: string;
  builtWithText: string;
}

export const TRANSLATIONS: Record<Language, SiteCopy> = {
  en: {
    siteShort: 'PPAWT',
    siteFull: 'Puliyampokkar Appa Waliullah Tharha',
    locationRibbon: 'Nochchimunai, Kalladi Uppodai · Batticaloa, Sri Lanka',
    navHome: 'Home',
    navPrograms: 'Programs',
    navHistory: 'History',
    navBudget: 'Budget',
    navContact: 'Contact',
    navReceiverShort: 'Message Receiver',
    langToggleLabel: 'தமிழ்',

    heroTitle: 'Welcome to Puliyampokkar Appa Waliullah Tharha',
    heroSubtitle:
      'A center for spiritual heritage, prayer, community service, and transparency.',
    exploreBtn: 'Explore History',
    heroSecondaryBtn: 'View Programs',
    photoCaption:
      'Fig. 1 — Puliyampokkar Appa Waliullah Tharha during community gathering, Nochchimunai, Batticaloa.',

    programsTitle: 'Programs & Updates',
    programsSummary:
      'Stay informed about upcoming Kandoori festivals, weekly Zikr majlis, special announcements, and community notices.',
    updatesHeading: 'Latest Updates',
    viewProgramsBtn: 'View All Programs & Updates',
    progCard1Kicker: 'Weekly · Every Thursday',
    progCard1Title: 'Weekly Zikr & Dua',
    progCard1Text: 'Every Thursday night after Isha prayers at the main hall.',
    progCard2Kicker: 'New Notice · Upcoming',
    progCard2Title: 'Annual Kandoori Preparation',
    progCard2Text:
      'Preparations for the upcoming annual Kandoori & Maulid majlis are underway.',
    progFullUpdate1:
      'Committee meetings and volunteer registration for the upcoming annual Kandoori are now open.',
    progCard3Kicker: 'Monthly · 11th Islamic Night',
    progCard3Title: 'Monthly Maulid Majlis',
    progCard3Text:
      'Held on the 11th night of every Islamic month with special prayers and food distribution.',

    historyTitle: 'History & Heritage',
    historySummary:
      'Puliyampokkar Appa Waliullah Tharha holds a rich spiritual legacy preserved across generations, welcoming devotees and visitors in peace.',
    historyPageSubtitle:
      'Tracing the spiritual legacy, community roots, and enduring traditions of Puliyampokkar Appa Waliullah Tharha.',
    readHistoryBtn: 'Read Full History',
    historySub1: 'Origins & Spiritual Legacy',
    historyText1:
      'Puliyampokkar Appa Waliullah Tharha stands as a deeply respected spiritual landmark rooted in devotion, humility, and remembrance of the Almighty. Over generations, the Tharha has served as a tranquil gathering place where people seek inner peace, offer prayers, and reflect on spiritual teachings.',
    historyText1Extra:
      'The name and memory of Puliyampokkar Appa Waliullah carry a lasting imprint on the local community—inspiring values of generosity, harmony, and service to others regardless of background.',
    pillarsHeading: 'Core Pillars of Our Heritage',
    pillar1Title: 'Spiritual Remembrance',
    pillar1Text:
      'Preserving gatherings of Zikr, Maulid, and supplication that nurture faith, gratitude, and spiritual discipline.',
    pillar2Title: 'Hospitality & Unity',
    pillar2Text:
      'Welcoming local residents and visiting guests with warmth, mutual respect, and strong neighborhood ties.',
    pillar3Title: 'Service & Charity',
    pillar3Text:
      'Continuing the tradition of helping families in need, sharing meals, and supporting community welfare.',
    timelineHeading: 'Journey Through Time',
    mile1Index: '01 · Foundation',
    mile1Title: 'Early Roots & Spiritual Foundation',
    mile1Text:
      'Established as a place of devotion and guidance associated with Puliyampokkar Appa Waliullah, laying the foundation for local spiritual life.',
    mile2Index: '02 · Traditions',
    mile2Title: 'Growth of Community Traditions',
    mile2Text:
      'Regular majlis gatherings, annual Kandoori observances, and collective community participation became central to the calendar.',
    mile3Index: '03 · Stewardship',
    mile3Title: 'Preservation for Future Generations',
    mile3Text:
      'Ongoing care, maintenance, and transparent administration ensure the heritage remains vibrant and accessible for youth and elders alike.',
    historySub2: 'Cultural & Community Traditions',
    historyText2:
      'Annual Kandoori commemorations, Maulid recitations, and shared community meals bring families together while reinforcing humility and solidarity. Elders and community members pass down oral histories and customs so younger generations remain connected to their roots.',
    heritageNote:
      'Archival Note: Specific dates, oral histories, or local family accounts can be added directly into these sections as documented by the Tharha committee.',

    budgetTitle: 'Budget & Financial Overview',
    budgetSummary:
      'We maintain complete financial transparency for all community donations, development projects, and annual event expenses.',
    budgetPageDesc: 'Annual financial allocation and expense breakdown for 2026.',
    viewBudgetBtn: 'View Detailed Budget',
    budCard1Title: 'Annual Maintenance & Welfare',
    budCard1Text: 'Allocated for premise upkeep, utilities, and charity support.',
    budCard2Title: 'Kandoori & Event Fund',
    budCard2Text:
      'Dedicated to annual gatherings, food distribution, and visitor hospitality.',
    thCategory: 'Category',
    thDesc: 'Description',
    thAmount: 'Estimated Budget (LKR)',
    budRow1Cat: 'Annual Kandoori',
    budRow1Desc: 'Food, tenting, lighting, and guest arrangements',
    budRow1Amount: '500,000',
    budRow2Cat: 'Building & Maintenance',
    budRow2Desc: 'Repairs, painting, cleaning, and utility bills',
    budRow2Amount: '250,000',
    budRow3Cat: 'Community Charity',
    budRow3Desc: 'Assistance for needy families and educational support',
    budRow3Amount: '150,000',
    budTotal: 'Total Annual Budget',
    budTotalAmount: '900,000 LKR',

    contactTitle: 'Contact Us',
    contactSummary:
      'Reach out to the Tharha administration for inquiries, contributions, or visiting details.',
    contactPageSubtitle:
      'Get in touch with the Tharha administration for inquiries, visits, and community support.',
    contactDetailsHeading: 'Contact Details',
    addressLabel: 'Address',
    shortAddress: 'Nochchimunai, Kalladi Uppodai, Batticaloa, Sri Lanka.',
    fullAddressLines: [
      'PULIYAM POKKAR APPA VALIYULLAH THARHA,',
      'Nochchimunai,',
      'Kalladi Uppodai,',
      'Batticaloa,',
      'Sri Lanka.',
    ],
    phoneLabel: 'Telephone',
    secretaryRole: '(Secretary)',
    emailLabel: 'E-Mail',
    youtubeLabel: 'YouTube Channel',
    youtubeLinkText: 'Visit Our YouTube Channel',
    goContactBtn: 'Contact Administration',
    receiverShortcutBtn: 'Admin Message Receiver',

    sendMessageHeading: 'Send a Message',
    placeholderName: 'Your Name',
    placeholderEmail: 'Your Email',
    placeholderMessage: 'Your Message',
    sendBtn: 'Send Message',
    sendingBtn: 'Sending...',
    sendSuccess: 'Thank you. Your message has been received by the Tharha administration.',
    sendErrorFallback: 'Unable to send your message right now. Please try again.',

    receiverTitle: 'Message Receiver',
    receiverSubtitle: 'Protected access for Tharha administration to view saved messages.',
    adminAccessTitle: 'Admin Access',
    adminClaimTitle: 'First-Run Admin Setup',
    adminLoginDesc: 'Enter the administration password to view received messages.',
    adminClaimDesc:
      'Create an administration password (minimum 6 characters) to protect the Message Receiver.',
    adminPasswordPlaceholder: 'Enter Password',
    adminNewPasswordPlaceholder: 'Create Admin Password (min 6 chars)',
    unlockBtn: 'Unlock Messages',
    claimBtn: 'Save Password & Open Inbox',
    refreshBtn: 'Refresh Messages',
    logoutBtn: 'Lock / Logout',
    loadingMessages: 'Loading messages...',
    noMessages: 'No messages received yet.',
    messageCountLabel: 'Received Messages',
    deleteBtn: 'Delete',
    confirmDeleteText: 'Confirm Delete',
    cancelBtn: 'Cancel',
    receivedAtLabel: 'Received',

    footerText: '© 2026 Puliyampokkar Appa Waliullah Tharha. All rights reserved.',
    builtWithText: 'Built with',
  },
  ta: {
    siteShort: 'PPAWT',
    siteFull: 'புளியம்பொக்கர் அப்பா வலியுல்லாஹ் தர்ஹா',
    locationRibbon: 'நொச்சிமுனை, கல்லடி உப்போடை · மட்டக்களப்பு, இலங்கை',
    navHome: 'முகப்பு',
    navPrograms: 'நிகழ்வுகள்',
    navHistory: 'வரலாறு',
    navBudget: 'வரவு செலவு',
    navContact: 'தொடர்பு',
    navReceiverShort: 'செய்திப் பெட்டி',
    langToggleLabel: 'English',

    heroTitle: 'புளியம்பொக்கர் அப்பா வலியுல்லாஹ் தர்ஹாவிற்கு அன்புடன் வரவேற்கிறோம்',
    heroSubtitle:
      'ஆன்மீக பாரம்பரியம், பிரார்த்தனை, சமூக சேவை மற்றும் வெளிப்படைத்தன்மைக்கான புனித மையம்.',
    exploreBtn: 'வரலாற்றை அறிய',
    heroSecondaryBtn: 'நிகழ்வுகளைப் பார்க்க',
    photoCaption:
      'படம் 1 — மட்டக்களப்பு நொச்சிமுனை புளியம்பொக்கர் அப்பா வலியுல்லாஹ் தர்ஹா வளாகம்.',

    programsTitle: 'நிகழ்வுகள் & அறிவிப்புகள்',
    programsSummary:
      'வருடாந்த கந்தூரி விழாக்கள், வாராந்த திக்ர் மஜ்லிஸ், விசேட அறிவிப்புகள் மற்றும் சமூகத் தகவல்களை உடனுக்குடன் அறிந்துகொள்ளுங்கள்.',
    updatesHeading: 'சமீபத்திய அறிவிப்புகள்',
    viewProgramsBtn: 'அனைத்து நிகழ்வுகளையும் பார்க்க',
    progCard1Kicker: 'வாராந்தம் · ஒவ்வொரு வியாழனும்',
    progCard1Title: 'வாராந்த திக்ர் & துஆ மஜ்லிஸ்',
    progCard1Text: 'ஒவ்வொரு வியாழக்கிழமை இரவும் இஷா தொழுகையின் பின்னர் பிரதான மண்டபத்தில் நடைபெறும்.',
    progCard2Kicker: 'புதிய அறிவிப்பு · விரைவில்',
    progCard2Title: 'வருடாந்த கந்தூரி முன்னேற்பாடுகள்',
    progCard2Text:
      'எதிர்வரும் வருடாந்த கந்தூரி மற்றும் மௌலித் மஜ்லிஸுக்கான ஏற்பாடுகள் நடைபெற்று வருகின்றன.',
    progFullUpdate1:
      'எதிர்வரும் வருடாந்த கந்தூரி நிகழ்விற்கான நிர்வாகக் குழுக் கூட்டங்கள் மற்றும் தொண்டர் பதிவுகள் தற்போது ஆரம்பிக்கப்பட்டுள்ளன.',
    progCard3Kicker: 'மாதாந்தம் · பிறை 11 இரவு',
    progCard3Title: 'மாதாந்த மௌலித் மஜ்லிஸ்',
    progCard3Text:
      'ஒவ்வொரு இஸ்லாமிய மாதமும் பிறை 11ஆம் இரவு விசேட பிரார்த்தனை மற்றும் அன்னதானத்துடன் நடைபெறும்.',

    historyTitle: 'வரலாறு & பாரம்பரியம்',
    historySummary:
      'புளியம்பொக்கர் அப்பா வலியுல்லாஹ் தர்ஹா பல தலைமுறைகளாகப் பாதுகாக்கப்பட்டு வரும் ஆழமான ஆன்மீகப் பாரம்பரியத்தைக் கொண்டுள்ளது.',
    historyPageSubtitle:
      'புளியம்பொக்கர் அப்பா வலியுல்லாஹ் தர்ஹாவின் ஆன்மீகப் பாரம்பரியம், சமூக வேர்கள் மற்றும் நீடித்த மரபுகளைப் பற்றிய பார்வை.',
    readHistoryBtn: 'முழு வரலாற்றை வாசிக்க',
    historySub1: 'தோற்றம் & ஆன்மீகப் பாரம்பரியம்',
    historyText1:
      'புளியம்பொக்கர் அப்பா வலியுல்லாஹ் தர்ஹா பக்தி, பணிவு மற்றும் இறைநினைவு ஆகியவற்றில் வேரூன்றிய மிக மரியாதைக்குரிய ஆன்மீகத் தலமாகத் திகழ்கிறது. பல தலைமுறைகளாக மக்கள் மன அமைதி பெறவும், பிரார்த்தனை செய்யவும், ஆன்மீக போதனைகளைச் சிந்திக்கவும் கூடும் அமைதியான இடமாக இது விளங்குகிறது.',
    historyText1Extra:
      'புளியம்பொக்கர் அப்பா வலியுல்லாஹ் அவர்களின் திருநாமமும் நினைவும் உள்ளூர் சமூகத்தில் அழியாத தாக்கத்தை ஏற்படுத்தி, ஈகை, நல்லிணக்கம் மற்றும் பிறருக்கு உதவும் பண்புகளை வளர்த்து வருகின்றன.',
    pillarsHeading: 'எமது பாரம்பரியத்தின் அடிப்படைத் தூண்கள்',
    pillar1Title: 'ஆன்மீக நினைவுகூரல்',
    pillar1Text:
      'ஈமான், நன்றியுணர்வு மற்றும் ஆன்மீக ஒழுக்கத்தை வளர்க்கும் திக்ர், மௌலித் மற்றும் துஆ சபைகளைப் பேணிப் பாதுகாத்தல்.',
    pillar2Title: 'விருந்தோம்பல் & ஒற்றுமை',
    pillar2Text:
      'உள்ளூர் மக்களையும் வருகை தரும் விருந்தினர்களையும் அன்புடனும் பரஸ்பர மரியாதையுடனும் வரவேற்று சமூக உறவுகளை வலுப்படுத்தல்.',
    pillar3Title: 'சேவை & தர்மம்',
    pillar3Text:
      'தேவையுடைய குடும்பங்களுக்கு உதவுதல், உணவுப் பகிர்வு மற்றும் சமூக நலத் திட்டங்களைத் தொடர்ந்து முன்னெடுத்தல்.',
    timelineHeading: 'காலப்பயணம்',
    mile1Index: '01 · அடித்தளம்',
    mile1Title: 'ஆரம்ப வேர்கள் & ஆன்மீக அடித்தளம்',
    mile1Text:
      'புளியம்பொக்கர் அப்பா வலியுல்லாஹ் அவர்களுடன் தொடர்புடைய பக்தி மற்றும் வழிகாட்டல் தலமாக நிறுவப்பட்டு, உள்ளூர் ஆன்மீக வாழ்விற்கு அடித்தளமிட்டது.',
    mile2Index: '02 · மரபுகள்',
    mile2Title: 'சமூக மரபுகளின் வளர்ச்சி',
    mile2Text:
      'வழக்கமான மஜ்லிஸ் நிகழ்வுகள், வருடாந்த கந்தூரி அனுஷ்டானங்கள் மற்றும் சமூகப் பங்கேற்பு என்பன முக்கிய அம்சங்களாக மாறின.',
    mile3Index: '03 · பாதுகாப்பு',
    mile3Title: 'எதிர்கால தலைமுறைக்காகப் பாதுகாத்தல்',
    mile3Text:
      'தொடர்ச்சியான பராமரிப்பு மற்றும் வெளிப்படையான நிர்வாகம் இளையோருக்கும் பெரியோருக்கும் இப் பாரம்பரியம் உயிர்ப்புடன் இருக்க வழிசெய்கிறது.',
    historySub2: 'கலாச்சார & சமூக மரபுகள்',
    historyText2:
      'வருடாந்த கந்தூரி நினைவுகூரல்கள், மௌலித் ஓதுதல்கள் மற்றும் சமூக விருந்துகள் குடும்பங்களை ஒன்றிணைத்து பணிவையும் ஒற்றுமையையும் வலுப்படுத்துகின்றன. பெரியோர்கள் வாய்மொழி வரலாறுகளையும் மரபுகளையும் இளைய தலைமுறையினருக்குக் கடத்துகின்றனர்.',
    heritageNote:
      'ஆவணக் குறிப்பு: தர்ஹா நிர்வாகக் குழுவினால் ஆவணப்படுத்தப்பட்ட குறிப்பிட்ட திகதிகள், வாய்மொழி வரலாறுகள் அல்லது குடும்பத் தகவல்கள் இப்பகுதியில் இணைக்கப்படலாம்.',

    budgetTitle: 'வரவு செலவு & நிதி விபரம்',
    budgetSummary:
      'சமூக நன்கொடைகள், அபிவிருத்தித் திட்டங்கள் மற்றும் வருடாந்த நிகழ்வுச் செலவுகள் அனைத்திலும் முழுமையான நிதி வெளிப்படைத்தன்மையைப் பேணுகிறோம்.',
    budgetPageDesc: '2026 ஆம் ஆண்டிற்கான வருடாந்த நிதி ஒதுக்கீடு மற்றும் செலவு விபரம்.',
    viewBudgetBtn: 'விரிவான வரவு செலவைப் பார்க்க',
    budCard1Title: 'வருடாந்த பராமரிப்பு & நலன்புரி',
    budCard1Text: 'வளாகப் பராமரிப்பு, மின்சாரம்/நீர் கட்டணங்கள் மற்றும் தர்ம உதவிகளுக்கான ஒதுக்கீடு.',
    budCard2Title: 'கந்தூரி & நிகழ்வு நிதி',
    budCard2Text:
      'வருடாந்த ஒன்றுகூடல்கள், உணவு விநியோகம் மற்றும் விருந்தினர் உபசரிப்பிற்காக ஒதுக்கப்பட்டது.',
    thCategory: 'பிரிவு',
    thDesc: 'விளக்கம்',
    thAmount: 'மதிப்பீட்டுத் தொகை (LKR)',
    budRow1Cat: 'வருடாந்த கந்தூரி',
    budRow1Desc: 'உணவு, பந்தல், மின் விளக்கு மற்றும் விருந்தினர் ஏற்பாடுகள்',
    budRow1Amount: '500,000',
    budRow2Cat: 'கட்டிடம் & பராமரிப்பு',
    budRow2Desc: 'பழுதுபார்ப்பு, வர்ணம் பூசுதல், சுத்திகரிப்பு மற்றும் பயன்பாட்டுக் கட்டணங்கள்',
    budRow2Amount: '250,000',
    budRow3Cat: 'சமூக தர்மம்',
    budRow3Desc: 'தேவையுடைய குடும்பங்களுக்கான உதவி மற்றும் கல்வி ஆதரவு',
    budRow3Amount: '150,000',
    budTotal: 'மொத்த வருடாந்த வரவு செலவு',
    budTotalAmount: '900,000 LKR',

    contactTitle: 'தொடர்பு கொள்ள',
    contactSummary:
      'விசாரணைகள், நன்கொடைகள் அல்லது வருகை விபரங்களுக்கு தர்ஹா நிர்வாகத்தைத் தொடர்பு கொள்ளவும்.',
    contactPageSubtitle:
      'விசாரணைகள், வருகைகள் மற்றும் சமூக ஆதரவிற்கு தர்ஹா நிர்வாகத்துடன் தொடர்பு கொள்ளுங்கள்.',
    contactDetailsHeading: 'தொடர்பு விபரங்கள்',
    addressLabel: 'முகவரி',
    shortAddress: 'நொச்சிமுனை, கல்லடி உப்போடை, மட்டக்களப்பு, இலங்கை.',
    fullAddressLines: [
      'புளியம்பொக்கர் அப்பா வலியுல்லாஹ் தர்ஹா,',
      'நொச்சிமுனை,',
      'கல்லடி உப்போடை,',
      'மட்டக்களப்பு,',
      'இலங்கை.',
    ],
    phoneLabel: 'தொலைபேசி',
    secretaryRole: '(செயலாளர்)',
    emailLabel: 'மின்னஞ்சல்',
    youtubeLabel: 'யூடியூப் அலைவரிசை',
    youtubeLinkText: 'எமது யூடியூப் அலைவரிசையைப் பார்வையிட',
    goContactBtn: 'நிர்வாகத்தைத் தொடர்பு கொள்ள',
    receiverShortcutBtn: 'நிர்வாக செய்திப் பெட்டி',

    sendMessageHeading: 'செய்தி அனுப்புக',
    placeholderName: 'உங்கள் பெயர்',
    placeholderEmail: 'உங்கள் மின்னஞ்சல்',
    placeholderMessage: 'உங்கள் செய்தி',
    sendBtn: 'செய்தி அனுப்பு',
    sendingBtn: 'அனுப்பப்படுகிறது...',
    sendSuccess: 'நன்றி. உங்கள் செய்தி தர்ஹா நிர்வாகத்திடம் பாதுகாப்பாகப் பதிவு செய்யப்பட்டது.',
    sendErrorFallback: 'தற்போது செய்தியை அனுப்ப முடியவில்லை. மீண்டும் முயற்சிக்கவும்.',

    receiverTitle: 'செய்திப் பெட்டி',
    receiverSubtitle: 'சேமிக்கப்பட்ட செய்திகளைப் பார்வையிட தர்ஹா நிர்வாகத்திற்கான பாதுகாக்கப்பட்ட அணுகல்.',
    adminAccessTitle: 'நிர்வாக அணுகல்',
    adminClaimTitle: 'முதல்முறை நிர்வாகக் கடவுச்சொல் அமைப்பு',
    adminLoginDesc: 'பெறப்பட்ட செய்திகளைப் பார்க்க நிர்வாகக் கடவுச்சொல்லை உள்ளிடவும்.',
    adminClaimDesc:
      'செய்திப் பெட்டியைப் பாதுகாக்க குறைந்தது 6 எழுத்துகள் கொண்ட நிர்வாகக் கடவுச்சொல்லை உருவாக்கவும்.',
    adminPasswordPlaceholder: 'கடவுச்சொல்லை உள்ளிடவும்',
    adminNewPasswordPlaceholder: 'புதிய கடவுச்சொல் (குறைந்தது 6 எழுத்துகள்)',
    unlockBtn: 'செய்திகளைத் திறக்க',
    claimBtn: 'கடவுச்சொல்லைச் சேமித்துத் திறக்க',
    refreshBtn: 'புதுப்பிக்க',
    logoutBtn: 'பூட்டு / வெளியேறு',
    loadingMessages: 'செய்திகள் ஏற்றப்படுகின்றன...',
    noMessages: 'இதுவரை செய்திகள் எதுவும் வரவில்லை.',
    messageCountLabel: 'பெறப்பட்ட செய்திகள்',
    deleteBtn: 'நீக்கு',
    confirmDeleteText: 'நீக்குவதை உறுதிசெய்',
    cancelBtn: 'ரத்து செய்',
    receivedAtLabel: 'பெறப்பட்ட நேரம்',

    footerText: '© 2026 புளியம்பொக்கர் அப்பா வலியுல்லாஹ் தர்ஹா. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
    builtWithText: 'உருவாக்கம்:',
  },
};
