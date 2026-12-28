 (() => {
  'use strict';

  const I18N = {
    en: {
      brandSubtitle: 'Smart Harvest & Mandi Slot Router',
      demoBtn: 'What is KisanMandi AI',
      demoModalTitle: 'What is KisanMandi AI?',
      assistantBtn: 'MandiMitra AI',
      assistantSubtitle: 'Voice & Text Agri Assistant',
      aiInputPlaceholder: 'Ask about crop rates, farming, or book a slot...',
      railProfileTooltip: 'Profile / Sign In',
      railPassesTooltip: 'Gate Passes',
      passesDrawerSubtitle: 'Active QR passes linked to your mandi visits',
      bookNewSlotBtn: '+ Book New Mandi Slot',
      clerkLoadingToast: 'Auth is still loading. Please wait a second and try again.',
      clerkUnavailableToast: 'Unable to load Clerk sign-in. Check your internet or ad-blocker.',
      eyebrow: 'GUIDED HARVEST-TO-MANDI WORKFLOW',
      heroTitle: 'Choose what you need right now',
      heroSubtitle:
        'Avoid mandi gate queues, compare true take-home cash after transport & fees, and decide whether to sell today or hold in cold storage.',
      tagSlot: 'Gate Pass',
      tagCompare: 'Net Cash ₹',
      tagStorage: 'Sell vs. Hold',
      card1Title: 'Book Mandi Arrival Slot',
      card1Desc: 'Pick a low-crowd arrival window and get an instant QR gate pass to skip long queues.',
      card2Title: 'Compare True Net Take-Home\u00A0₹',
      card2Desc: 'See which nearby mandi pays the most after subtracting transport, commission, and unloading fees.',
      card3Title: 'Sell Today vs. Hold in Storage',
      card3Desc: 'Check if waiting in cold storage actually beats today’s cash price after rent and shrinkage.',
      openBtn: 'Open',
      backAllTools: '← All Tools',
      tool1Kicker: 'TOOL 01 • GATE PASS ROUTER',
      tool1Title: 'Book Mandi Arrival Slot',
      tool2Kicker: 'TOOL 02 • NET PAYOUT CALCULATOR',
      tool2Title: 'Compare True Net Take-Home\u00A0₹',
      tool3Kicker: 'TOOL 03 • STORAGE DECISION ENGINE',
      tool3Title: 'Sell Today vs. Hold in Storage',
      stepATitle: 'Pick Mandi, Crop & Arrival Date',
      stepBTitle: 'Pick an Arrival Time Window',
      labelMandi: 'Mandi',
      labelCrop: 'Crop',
      labelQty: 'Quantity (Qtl)',
      labelDate: 'Arrival Date',
      labelTransport: 'Transport',
      labelFarmerName: 'Farmer Name',
      labelPhone: '10-Digit Mobile',
      labelVehicle: 'Vehicle No. (Optional)',
      phFarmerName: 'e.g. Ramesh Kumar',
      phPhone: 'e.g. 9876543210',
      phVehicle: 'e.g. BR-01-AB-1234',
      confirmPassBtn: 'Confirm Gate Pass',
      glutBannerTitle: 'High Crowd Alert (Glut Risk)',
      switchQuieterBtn: 'Switch to Quieter Slot',
      myPassesTitle: 'Issued Gate Passes',
      closeBtn: 'Close',
      bestChoiceEyebrow: 'BEST MANDI FOR YOUR HARVEST',
      bookSlotHereBtn: 'Book Slot Here →',
      seeCompareBreakdown: 'Compare Cost Breakdown',
      hideCompareBreakdown: 'Hide Cost Breakdown',
      labelHoldDays: 'Holding Days',
      labelPriceChange: 'Expected Price Change',
      sellTodayTitle: 'Sell Today (Instant Cash)',
      adjustStorageDetails: 'Adjust Storage Details',
      hideStorageDetails: 'Hide Storage Details',
      labelColdStorage: 'Nearby Cold Storage / Godown',
      labelRentOverride: 'Storage Rent (₹ / Qtl / Month)',
      bookTodaysSlotBtn: "Book Today's Mandi Slot →",
      passConfirmedPill: 'CONFIRMED GATE PASS',
      copyPassBtn: 'Copy Pass Details',
      doneBtn: 'Done',
      qtlUnit: 'Qtl',
      kmUnit: 'km',
      daysUnit: 'days',
      statusLow: 'Low Crowd',
      statusModerate: 'Moderate',
      statusGlut: 'Glut Risk',
      estWait: 'Est. Wait',
      minUnit: 'min',
      slotsLeft: 'slots left',
      glutDesc: (slotLabel, quietLabel) =>
        `${slotLabel} is heavily crowded (75%+ full). Switch to ${quietLabel} for faster gate entry.`,
      myPassesBtn: (count) => `My Passes (${count})`,
      noPassesYet: 'No active gate passes yet. Book a slot to generate your QR gate pass.',
      viewPassBtn: 'View QR Pass',
      cancelBtn: 'Cancel',
      bestMandiHeadline: (name, net) => `Best Choice: ${name} — You keep ${net}`,
      bestMandiSub: (diff, nearestName) =>
        diff > 0
          ? `+${diff} more than nearest mandi (${nearestName})`
          : `Highest net payout among nearby mandis`,
      sameAsNearestSub: 'Nearest mandi is also your highest net payout today',
      bookShortBtn: 'Book →',
      grossLabel: 'Gross Sale',
      freightLabel: 'Transport',
      feesLabel: 'Mandi Fees',
      netLabel: 'Net Take-Home',
      storeAndWait: (days) => `Store & Wait (${days} Days)`,
      rateLabel: 'Rate',
      storageCostLabel: 'Storage Cost',
      verdictHoldBadge: 'RECOMMENDATION: HOLD',
      verdictSellBadge: 'RECOMMENDATION: SELL TODAY',
      verdictHoldTitle: (days) => `HOLD FOR ${days} DAYS`,
      verdictHoldDesc: (extra) => `Estimated extra +${extra} after storage rent & shrinkage.`,
      verdictSellTitle: 'SELL TODAY',
      verdictSellLossDesc: (loss) => `Storing leaves you ${loss} worse off after rent & shrinkage.`,
      verdictPerishableDesc: (days, maxDays) =>
        `High Spoilage Risk: Perishable crop should not be held beyond ${maxDays} days (selected ${days} days).`,
      breakEvenInfo: (price, jump) =>
        `Break-even price needed: ₹${price}/q (${jump >= 0 ? '+' : ''}${jump}% vs today)`,
      shrinkageInfo: (pct, effQty) =>
        `Expected weight shrinkage: ${pct}% (${effQty} Qtl sellable weight)`,
      enwrYes: 'WDRA-registered: Eligible for low-interest e-NWR pledge loan while stored.',
      enwrNo: 'Non-WDRA facility: e-NWR pledge loan not available here.',
      errName: 'Please enter farmer name (at least 2 characters).',
      errPhone: 'Please enter a valid 10-digit mobile number.',
      errSlotSelect: 'Please select an arrival time slot.',
      errQty: 'Please enter a valid quantity between 1 and 2000 quintals.',
      toastPassCopied: 'Gate pass details copied!',
      toastCopyFailed: 'Could not copy automatically. Please note your Pass ID.',
      toastPassCancelled: 'Gate pass cancelled and slot capacity restored.',
      toastBookingConfirmed: 'Gate pass confirmed!',
      modalMandi: 'Mandi',
      modalCrop: 'Crop',
      modalDate: 'Date',
      modalSlot: 'Time Window',
      modalGate: 'Assigned Lane',
      modalWait: 'Est. Wait',
      modalFarmer: 'Farmer',
      modalVehicle: 'Vehicle',
      chartGross: 'Gross Revenue ₹',
      chartNet: 'Net Take-Home ₹',
      aiWelcome:
        'Namaste! I am MandiMitra AI. Ask me by voice or text in English, Hindi, or Hinglish about live crop rates, mandi comparisons, storage advice, soil/fertilizer/pest tips, or say "Book my slot for wheat" and I will book it for you.',
      aiListenBtn: 'Listen',
      aiMicUnsupported: 'Voice input is not supported in this browser. Please use Chrome or Edge, or type your message.',
      aiMicError: 'Could not capture voice. Please check microphone permission and try again.',
      aiVoiceOn: 'Voice replies turned on.',
      aiVoiceOff: 'Voice replies muted.',
      aiListeningPlaceholder: 'Listening... speak now',
      aiViewPassBtn: 'View Gate Pass',
      aiOpenCompareBtn: 'Open Rate Comparison',
      aiOpenStorageBtn: 'Open Storage Calculator',
      aiBookThisBtn: 'Book This Mandi Slot',
      aiConfirmBookingBtn: 'Confirm & Generate QR Pass',
      aiSuggestions: [
        'Wheat rate today?',
        'Best mandi for onion?',
        'Book my wheat slot',
        'Sell or store potato?',
        'Fertilizer & irrigation tips',
      ],
    },
    hi: {
      brandSubtitle: 'स्मार्ट फसल और मंडी स्लॉट राउटर',
      demoBtn: 'किसानमंडी AI क्या है',
      demoModalTitle: 'किसानमंडी AI क्या है?',
      assistantBtn: 'मंडीमित्र AI',
      assistantSubtitle: 'आवाज़ और टेक्स्ट कृषि सहायक',
      aiInputPlaceholder: 'फसल का भाव, खेती के उपाय पूछें या स्लॉट बुक करें...',
      railProfileTooltip: 'प्रोफ़ाइल / लॉग इन',
      railPassesTooltip: 'जारी गेट पास',
      passesDrawerSubtitle: 'आपकी मंडी यात्रा से जुड़े सक्रिय QR पास',
      bookNewSlotBtn: '+ नया मंडी स्लॉट बुक करें',
      clerkLoadingToast: 'लॉग इन सिस्टम लोड हो रहा है। कृपया 1 सेकंड रुककर फिर प्रयास करें।',
      clerkUnavailableToast: 'Clerk लॉग इन लोड नहीं हो सका। इंटरनेट या ऐड-ब्लॉकर जांचें।',
      eyebrow: 'आसान फसल-से-मंडी मार्गदर्शन',
      heroTitle: 'अभी आपको क्या चाहिए, चुनें',
      heroSubtitle:
        'मंडी गेट की लंबी कतार से बचें, किराया व शुल्क घटाकर असली शुद्ध कमाई जानें, और तय करें कि आज बेचें या कोल्ड स्टोरेज में रखें।',
      tagSlot: 'गेट पास',
      tagCompare: 'शुद्ध कमाई ₹',
      tagStorage: 'बेचें या रोकें',
      card1Title: 'मंडी आगमन स्लॉट बुक करें',
      card1Desc: 'कम भीड़ वाला समय चुनें और लंबी कतार से बचने के लिए तुरंत QR गेट पास पाएं।',
      card2Title: 'असली शुद्ध कमाई\u00A0₹ की तुलना करें',
      card2Desc: 'किराया, कमीशन और तुलाई शुल्क घटाकर देखें कि किस मंडी में सबसे ज्यादा नकद बचता है।',
      card3Title: 'आज बेचें या स्टोरेज में रोकें',
      card3Desc: 'जानें कि स्टोरेज किराया और वजन घटने के बाद फसल रोकना फायदेमंद है या आज बेचना।',
      openBtn: 'खोलें',
      backAllTools: '← सभी टूल्स',
      tool1Kicker: 'टूल 01 • गेट पास राउटर',
      tool1Title: 'मंडी आगमन स्लॉट बुक करें',
      tool2Kicker: 'टूल 02 • शुद्ध कमाई कैलकुलेटर',
      tool2Title: 'असली शुद्ध कमाई\u00A0₹ की तुलना करें',
      tool3Kicker: 'टूल 03 • स्टोरेज निर्णय इंजन',
      tool3Title: 'आज बेचें या स्टोरेज में रोकें',
      stepATitle: 'मंडी, फसल और तारीख चुनें',
      stepBTitle: 'आगमन का समय स्लॉट चुनें',
      labelMandi: 'मंडी',
      labelCrop: 'फसल',
      labelQty: 'मात्रा (क्विंटल)',
      labelDate: 'आगमन तारीख',
      labelTransport: 'परिवहन साधन',
      labelFarmerName: 'किसान का नाम',
      labelPhone: '10-अंकों का मोबाइल नंबर',
      labelVehicle: 'गाड़ी नंबर (वैकल्पिक)',
      phFarmerName: 'जैसे: रमेश कुमार',
      phPhone: 'जैसे: 9876543210',
      phVehicle: 'जैसे: BR-01-AB-1234',
      confirmPassBtn: 'गेट पास पक्का करें',
      glutBannerTitle: 'ज्यादा भीड़ की चेतावनी (Glut Risk)',
      switchQuieterBtn: 'कम भीड़ वाले स्लॉट पर जाएं',
      myPassesTitle: 'जारी किए गए गेट पास',
      closeBtn: 'बंद करें',
      bestChoiceEyebrow: 'आपकी फसल के लिए सबसे अच्छी मंडी',
      bookSlotHereBtn: 'यहाँ स्लॉट बुक करें →',
      seeCompareBreakdown: 'पूरा खर्च और हिसाब देखें',
      hideCompareBreakdown: 'हिसाब छुपाएं',
      labelHoldDays: 'रोकने के दिन',
      labelPriceChange: 'अनुमानित भाव बदलाव',
      sellTodayTitle: 'आज बेचें (तुरंत नकद)',
      adjustStorageDetails: 'स्टोरेज विवरण बदलें',
      hideStorageDetails: 'स्टोरेज विवरण छुपाएं',
      labelColdStorage: 'नज़दीकी कोल्ड स्टोरेज / गोदाम',
      labelRentOverride: 'स्टोरेज किराया (₹ / क्विंटल / माह)',
      bookTodaysSlotBtn: 'आज का मंडी स्लॉट बुक करें →',
      passConfirmedPill: 'पक्का गेट पास',
      copyPassBtn: 'पास विवरण कॉपी करें',
      doneBtn: 'हो गया',
      qtlUnit: 'क्विंटल',
      kmUnit: 'किमी',
      daysUnit: 'दिन',
      statusLow: 'कम भीड़',
      statusModerate: 'मध्यम भीड़',
      statusGlut: 'भीड़ का खतरा',
      estWait: 'अनुमानित प्रतीक्षा',
      minUnit: 'मिनट',
      slotsLeft: 'स्लॉट खाली',
      glutDesc: (slotLabel, quietLabel) =>
        `${slotLabel} में भारी भीड़ (75%+) है। जल्दी प्रवेश के लिए ${quietLabel} चुनें।`,
      myPassesBtn: (count) => `मेरे पास (${count})`,
      noPassesYet: 'अभी कोई गेट पास नहीं है। QR पास पाने के लिए स्लॉट बुक करें।',
      viewPassBtn: 'QR पास देखें',
      cancelBtn: 'रद्द करें',
      bestMandiHeadline: (name, net) => `सबसे अच्छा विकल्प: ${name} — आपको मिलेंगे ${net}`,
      bestMandiSub: (diff, nearestName) =>
        diff > 0
          ? `नज़दीकी मंडी (${nearestName}) से +${diff} ज्यादा`
          : `नज़दीकी मंडियों में सबसे अधिक शुद्ध कमाई`,
      sameAsNearestSub: 'नज़दीकी मंडी ही आज सबसे ज्यादा शुद्ध कमाई दे रही है',
      bookShortBtn: 'बुक करें →',
      grossLabel: 'कुल बिक्री',
      freightLabel: 'किराया',
      feesLabel: 'मंडी शुल्क',
      netLabel: 'शुद्ध कमाई',
      storeAndWait: (days) => `रोकें और प्रतीक्षा करें (${days} दिन)`,
      rateLabel: 'भाव',
      storageCostLabel: 'स्टोरेज खर्च',
      verdictHoldBadge: 'सलाह: फसल रोकें',
      verdictSellBadge: 'सलाह: आज ही बेचें',
      verdictHoldTitle: (days) => `${days} दिन के लिए रोकें`,
      verdictHoldDesc: (extra) => `किराया और घटत के बाद लगभग +${extra} अतिरिक्त लाभ।`,
      verdictSellTitle: 'आज ही बेचें',
      verdictSellLossDesc: (loss) => `किराया और घटत के बाद रोकने पर ${loss} का नुकसान होगा।`,
      verdictPerishableDesc: (days, maxDays) =>
        `खराब होने का खतरा: जल्दी खराब होने वाली फसल को ${maxDays} दिन से ज्यादा न रोकें (चुने गए ${days} दिन)।`,
      breakEvenInfo: (price, jump) =>
        `ब्रेक-ईवन भाव: ₹${price}/क्विंटल (आज से ${jump >= 0 ? '+' : ''}${jump}%)`,
      shrinkageInfo: (pct, effQty) =>
        `अनुमानित वजन घटत: ${pct}% (बिक्री योग्य वजन: ${effQty} क्विंटल)`,
      enwrYes: 'WDRA पंजीकृत: स्टोरेज के दौरान कम ब्याज वाला e-NWR ऋण उपलब्ध है।',
      enwrNo: 'गैर-WDRA गोदाम: यहाँ e-NWR ऋण सुविधा उपलब्ध नहीं है।',
      errName: 'कृपया किसान का नाम दर्ज करें (कम से कम 2 अक्षर)।',
      errPhone: 'कृपया सही 10-अंकों का मोबाइल नंबर दर्ज करें।',
      errSlotSelect: 'कृपया आगमन का समय स्लॉट चुनें।',
      errQty: 'कृपया 1 से 2000 क्विंटल के बीच सही मात्रा दर्ज करें।',
      toastPassCopied: 'गेट पास विवरण कॉपी हो गया!',
      toastCopyFailed: 'ऑटो-कॉपी नहीं हो सका। कृपया पास ID नोट करें।',
      toastPassCancelled: 'गेट पास रद्द हो गया और स्लॉट खाली हो गया।',
      toastBookingConfirmed: 'गेट पास पक्का हो गया!',
      modalMandi: 'मंडी',
      modalCrop: 'फसल',
      modalDate: 'तारीख',
      modalSlot: 'समय स्लॉट',
      modalGate: 'गेट लेन',
      modalWait: 'अनुमानित प्रतीक्षा',
      modalFarmer: 'किसान',
      modalVehicle: 'गाड़ी नंबर',
      chartGross: 'कुल बिक्री ₹',
      chartNet: 'शुद्ध कमाई ₹',
      aiWelcome:
        'नमस्ते! मैं मंडीमित्र AI हूँ। आप मुझसे हिंदी या अंग्रेजी में आवाज़ या मैसेज से फसल का भाव, मंडी तुलना, स्टोरेज सलाह, खाद/सिंचाई/रोग बचाव पूछ सकते हैं — या बस बोलें "मेरा गेहूं का स्लॉट बुक करो", मैं तुरंत स्लॉट बुक कर दूंगा।',
      aiListenBtn: 'सुनें',
      aiMicUnsupported: 'इस ब्राउज़र में वॉइस इनपुट सपोर्ट नहीं है। कृपया Chrome या Edge उपयोग करें या टाइप करें।',
      aiMicError: 'आवाज़ रिकॉर्ड नहीं हो सकी। कृपया माइक अनुमति जांचकर फिर प्रयास करें।',
      aiVoiceOn: 'आवाज़ में जवाब चालू है।',
      aiVoiceOff: 'आवाज़ में जवाब बंद है।',
      aiListeningPlaceholder: 'सुन रहा हूँ... बोलें',
      aiViewPassBtn: 'गेट पास देखें',
      aiOpenCompareBtn: 'भाव तुलना खोलें',
      aiOpenStorageBtn: 'स्टोरेज कैलकुलेटर खोलें',
      aiBookThisBtn: 'इस मंडी में स्लॉट बुक करें',
      aiConfirmBookingBtn: 'पक्का करें और QR पास पाएं',
      aiSuggestions: [
        'आज गेहूं का भाव?',
        'प्याज के लिए सबसे अच्छी मंडी?',
        'मेरा गेहूं स्लॉट बुक करें',
        'आलू बेचें या स्टोर करें?',
        'खाद और सिंचाई के उपाय',
      ],
    },
  };

  const DEMO_SCENES = {
    en: [
      {
        icon: '🌾',
        title: 'Why KisanMandi AI?',
        desc: 'Most farmers lose money after harvest due to long mandi queues, hidden transport costs, and distress selling. KisanMandi AI puts three smart tools in one simple screen.',
        points: ['Zero Queues', 'True Net Cash', 'Sell vs. Store'],
        target: 'home',
        cta: 'Go to Home',
      },
      {
        icon: '🎟️',
        title: 'Step 1 — Book Mandi Arrival Slot',
        desc: 'Choose your mandi, crop, quantity, and date. KisanMandi AI flags crowded glut-risk windows, recommends quieter times, and issues an instant QR gate pass.',
        points: ['Glut Risk Alerts', 'Instant QR Pass', 'Manage Passes'],
        target: 'slot',
        cta: 'Open Slot Booking →',
      },
      {
        icon: '₹',
        title: 'Step 2 — Compare True Net Take-Home',
        desc: 'A higher mandi rate can still pay less after fuel and fees. Select your crop and transport mode to rank nearby mandis by exact cash left in your pocket.',
        points: ['Transport Deducted', 'Fees Deducted', 'Visual Bar Chart'],
        target: 'compare',
        cta: 'Open Rate Comparison →',
      },
      {
        icon: '❄️',
        title: 'Step 3 — Sell Today vs. Hold in Storage',
        desc: 'Slide holding days and expected price change to check if cold storage beats today’s price after rent, weight shrinkage, and spoilage risk.',
        points: ['Break-Even Rate', 'Spoilage Check', 'e-NWR Info'],
        target: 'storage',
        cta: 'Open Storage Calculator →',
      },
      {
        icon: '✨',
        title: 'Step 4 — Ask MandiMitra AI by Voice or Text',
        desc: 'Tap MandiMitra AI anytime in English, Hindi, or Hinglish to hear live crop rates, get farming tips, or say "Book my slot for wheat" to reserve instantly.',
        points: ['Voice Input & Replies', 'English & Hindi', 'Direct Slot Booking'],
        target: 'assistant',
        cta: 'Open MandiMitra AI →',
      },
    ],
    hi: [
      {
        icon: '🌾',
        title: 'किसानमंडी AI क्यों?',
        desc: 'कटाई के बाद लंबी मंडी कतार, ज्यादा किराया और सस्ते में बेचने से किसानों का नुकसान होता है। किसानमंडी AI एक ही आसान स्क्रीन पर तीन स्मार्ट समाधान देता है।',
        points: ['कतार से छुटकारा', 'असली शुद्ध कमाई', 'बेचें या रोकें'],
        target: 'home',
        cta: 'होम पर जाएं',
      },
      {
        icon: '🎟️',
        title: 'चरण 1 — मंडी आगमन स्लॉट बुक करें',
        desc: 'अपनी मंडी, फसल, मात्रा और तारीख चुनें। ऐप ज्यादा भीड़ वाले समय की चेतावनी देता है, कम भीड़ वाला स्लॉट सुझाता है और तुरंत QR गेट पास बनाता है।',
        points: ['भीड़ अलर्ट', 'तुरंत QR पास', 'पास मैनेज करें'],
        target: 'slot',
        cta: 'स्लॉट बुकिंग खोलें →',
      },
      {
        icon: '₹',
        title: 'चरण 2 — असली शुद्ध कमाई की तुलना करें',
        desc: 'ज्यादा मंडी भाव होने पर भी किराया व शुल्क काटने के बाद कमाई कम हो सकती है। यह टूल बताता है कि असल में किस मंडी में सबसे ज्यादा नकद बचेगा।',
        points: ['किराया घटाकर हिसाब', 'मंडी शुल्क शामिल', 'आसान तुलना चार्ट'],
        target: 'compare',
        cta: 'भाव तुलना खोलें →',
      },
      {
        icon: '❄️',
        title: 'चरण 3 — आज बेचें या स्टोरेज में रोकें',
        desc: 'दिन और संभावित भाव बदलाव चुनकर जानें कि किराया, वजन घटत और खराब होने के खतरे के बाद फसल रोकना फायदेमंद है या आज बेचना।',
        points: ['ब्रेक-ईवन भाव', 'खराब होने का अलर्ट', 'e-NWR जानकारी'],
        target: 'storage',
        cta: 'स्टोरेज कैलकुलेटर खोलें →',
      },
      {
        icon: '✨',
        title: 'चरण 4 — मंडीमित्र AI से बोलकर या लिखकर पूछें',
        desc: 'कभी भी हिंदी या अंग्रेजी में मंडीमित्र AI से फसल का भाव, खेती के उपाय पूछें, या बस बोलें "मेरा गेहूं का स्लॉट बुक करो" — तुरंत पास बन जाएगा।',
        points: ['आवाज़ में जवाब', 'हिंदी और अंग्रेजी', 'सीधी स्लॉट बुकिंग'],
        target: 'assistant',
        cta: 'मंडीमित्र AI खोलें →',
      },
    ],
  };

  const state = {
    lang: 'en',
    view: 'home',
    config: null,
    selectedCropId: 'wheat',
    selectedMandiId: 'mushallahpur',
    selectedQty: 25,
    selectedTransport: 'own_tractor',
    selectedDate: '',
    selectedSlotId: 'slot_08_11',
    slotsData: null,
    bookings: [],
    compareData: null,
    storageData: null,
    selectedStorageId: 'shalimar',
    holdingDays: 15,
    expectedPriceChange: 12,
    rentOverride: null,
    compareChart: null,
    activeModalBooking: null,
    typingTimers: [],
    typingRunId: 0,
    aiOpen: false,
    aiVoiceEnabled: true,
    aiListening: false,
    aiRecognition: null,
    aiInitialized: false,
    aiHasUserMessage: false,
    speechVoices: [],
    demoOpen: false,
    demoLang: 'en',
    demoStep: 0,
    demoPlaying: false,
    demoNarrate: true,
    demoTimer: null,
    passesDrawerOpen: false,
    clerkReady: false,
    clerkUser: null,
  };

  const $ = (id) => document.getElementById(id);

  function t(key, ...args) {
    const dict = I18N[state.lang] || I18N.en;
    const val = dict[key];
    if (typeof val === 'function') return val(...args);
    return val !== undefined ? val : key;
  }

  function formatINR(num) {
    const rounded = Math.round(Number(num) || 0);
    return '₹' + rounded.toLocaleString('en-IN');
  }

  function getCrop(cropId) {
    return (state.config?.crops || []).find((c) => c.id === cropId) || null;
  }

  function showToast(message, isError = false) {
    const container = $('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = `toast${isError ? ' toast-error' : ''}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3400);
  }

  async function apiFetch(url, options = {}) {
    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      ...options,
    });

    let data = null;
    const text = await res.text();
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        data = { detail: text };
      }
    }

    if (!res.ok) {
      const msg =
        (data && (data.detail?.[0]?.msg || data.detail)) ||
        `Request failed (${res.status})`;
      throw new Error(typeof msg === 'string' ? msg : JSON.stringify(msg));
    }
    return data;
  }

  function syncBookingsUI() {
    if ($('my-passes-btn-label')) {
      $('my-passes-btn-label').textContent = t('myPassesBtn', state.bookings.length);
    }
    if ($('rail-passes-count')) {
      $('rail-passes-count').textContent = String(state.bookings.length);
    }
    renderBookingsList();
    renderGlobalPassesDrawer();
  }

  /* ==================== CLERK CORE 3 AUTHENTICATION ==================== */
  function syncClerkUI() {
    const authBtn = $('profile-auth-btn');
    const mount = $('clerk-user-button');
    if (!authBtn || !mount) return;

    const clerk = window.Clerk;
    if (clerk && clerk.user) {
      state.clerkUser = clerk.user;
      authBtn.classList.add('hidden');
      mount.classList.remove('hidden');

      if (!mount.dataset.mounted) {
        clerk.mountUserButton(mount, {
          appearance: {
            variables: {
              colorPrimary: '#0e331f',
            },
          },
        });
        mount.dataset.mounted = 'true';
      }

      const nameInput = $('farmer-name-input');
      if (nameInput && !nameInput.value.trim()) {
        const fullName = clerk.user.fullName || clerk.user.firstName || '';
        if (fullName) nameInput.value = fullName;
      }
    } else {
      state.clerkUser = null;
      if (mount.dataset.mounted && clerk?.unmountUserButton) {
        try {
          clerk.unmountUserButton(mount);
        } catch {
          // ignore unmount issues
        }
        delete mount.dataset.mounted;
      }
      mount.classList.add('hidden');
      authBtn.classList.remove('hidden');
    }
  }

  async function initClerk() {
    let attempts = 0;
    while ((!window.Clerk || !window.__internal_ClerkUICtor) && attempts < 60) {
      await new Promise((r) => setTimeout(r, 150));
      attempts += 1;
    }
    if (!window.Clerk || !window.__internal_ClerkUICtor) return;

    try {
      await window.Clerk.load({
        ui: {
          ClerkUI: window.__internal_ClerkUICtor,
        },
        appearance: {
          variables: {
            colorPrimary: '#0e331f',
            colorText: '#0d2618',
            borderRadius: '14px',
          },
        },
      });
      state.clerkReady = true;
      syncClerkUI();
      window.Clerk.addListener(() => {
        syncClerkUI();
      });
    } catch {
      state.clerkReady = false;
    }
  }

  function openClerkAuth() {
    if (!window.Clerk) {
      showToast(t('clerkUnavailableToast'), true);
      return;
    }
    if (!state.clerkReady) {
      showToast(t('clerkLoadingToast'));
      return;
    }
    window.Clerk.openSignIn({
      appearance: {
        variables: {
          colorPrimary: '#0e331f',
          colorText: '#0d2618',
          borderRadius: '14px',
        },
      },
    });
  }

  /* ==================== GLOBAL LEFT GATE PASSES DRAWER ==================== */
  function openPassesDrawer() {
    state.passesDrawerOpen = true;
    $('passes-drawer-backdrop').classList.add('is-open');
    $('passes-drawer-global').classList.add('is-open');
    $('passes-drawer-backdrop').setAttribute('aria-hidden', 'false');
    $('passes-drawer-global').setAttribute('aria-hidden', 'false');
    syncBookingsUI();
  }

  function closePassesDrawer() {
    state.passesDrawerOpen = false;
    $('passes-drawer-backdrop').classList.remove('is-open');
    $('passes-drawer-global').classList.remove('is-open');
    $('passes-drawer-backdrop').setAttribute('aria-hidden', 'true');
    $('passes-drawer-global').setAttribute('aria-hidden', 'true');
  }

  function renderGlobalPassesDrawer() {
    const body = $('passes-drawer-body');
    const sub = $('passes-drawer-subtitle');
    if (!body) return;
    if (sub) sub.textContent = t('passesDrawerSubtitle');

    if (state.bookings.length === 0) {
      body.innerHTML = `
        <div class="passes-drawer-empty">
          <div style="font-size:2.4rem;" aria-hidden="true">🎟️</div>
          <p style="margin:0;">${t('noPassesYet')}</p>
        </div>
      `;
      return;
    }

    body.innerHTML = state.bookings
      .map((b) => {
        const mandiName = state.lang === 'hi' ? b.mandi_name_hi : b.mandi_name_en;
        const cropName = state.lang === 'hi' ? b.crop_name_hi : b.crop_name_en;
        const slotLabel = state.lang === 'hi' ? b.slot_label_hi : b.slot_label_en;
        return `
          <div class="passes-drawer-card">
            <div class="passes-drawer-card-top">
              <span class="passes-drawer-id">${b.booking_id}</span>
              <span class="status-pill status-low">${b.crop_emoji} ${cropName} • ${b.qty_qtl} ${t('qtlUnit')}</span>
            </div>
            <div class="passes-drawer-meta">
              <strong>${mandiName}</strong><br />
              ${b.arrival_date} • ${slotLabel} • ${b.gate_lane}
            </div>
            <div class="pass-row-actions">
              <button type="button" class="btn-outline-sm" data-drawer-view-pass="${b.booking_id}">${t('viewPassBtn')}</button>
              <button type="button" class="btn-danger-sm" data-drawer-cancel-pass="${b.booking_id}">${t('cancelBtn')}</button>
            </div>
          </div>
        `;
      })
      .join('');

    body.querySelectorAll('[data-drawer-view-pass]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-drawer-view-pass');
        const found = state.bookings.find((x) => x.booking_id === id);
        if (found) {
          closePassesDrawer();
          openGatePassModal(found);
        }
      });
    });

    body.querySelectorAll('[data-drawer-cancel-pass]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-drawer-cancel-pass');
        btn.disabled = true;
        try {
          await apiFetch(`/api/bookings/${encodeURIComponent(id)}`, { method: 'DELETE' });
          state.bookings = state.bookings.filter((b) => b.booking_id !== id);
          syncBookingsUI();
          showToast(t('toastPassCancelled'));
          if (state.view === 'slot') await loadSlots();
        } catch (err) {
          showToast(err.message, true);
          btn.disabled = false;
        }
      });
    });
  }

  function updateContextDisplays() {
    const crop = getCrop(state.selectedCropId);
    const cropName = crop ? (state.lang === 'hi' ? crop.name_hi : crop.name_en) : state.selectedCropId;
    const qtyLabel = `${state.selectedQty} ${t('qtlUnit')}`;

    ['home-meta-1', 'home-meta-2', 'home-meta-3'].forEach((id) => {
      const el = $(id);
      if (el) el.textContent = `${cropName} • ${qtyLabel}`;
    });
  }

  function clearTypingTimers() {
    state.typingTimers.forEach((id) => clearTimeout(id));
    state.typingTimers = [];
  }

  function typeLineInParallel(el, text, runId) {
    el.textContent = '';
    const textSpan = document.createElement('span');
    const cursor = document.createElement('span');
    cursor.className = 'typing-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    el.appendChild(textSpan);
    el.appendChild(cursor);

    const charDelay = Math.max(10, Math.floor(1400 / Math.max(1, text.length)));
    let idx = 0;

    function step() {
      if (runId !== state.typingRunId) return;
      if (idx < text.length) {
        idx += 1;
        textSpan.textContent = text.slice(0, idx);
        const timerId = setTimeout(step, charDelay);
        state.typingTimers.push(timerId);
      } else {
        const fadeTimer = setTimeout(() => {
          if (runId !== state.typingRunId) return;
          cursor.classList.add('fade-out');
          const removeTimer = setTimeout(() => {
            if (runId !== state.typingRunId) return;
            cursor.remove();
          }, 450);
          state.typingTimers.push(removeTimer);
        }, 1000);
        state.typingTimers.push(fadeTimer);
      }
    }

    step();
  }

  function startHeroTypewriter() {
    const titleEl = $('hero-heading');
    const subEl = document.querySelector('.hero-subtitle');
    if (!titleEl || !subEl) return;

    clearTypingTimers();
    state.typingRunId += 1;
    const runId = state.typingRunId;

    const titleText = t('heroTitle');
    const subText = t('heroSubtitle');

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      titleEl.textContent = titleText;
      subEl.textContent = subText;
      return;
    }

    typeLineInParallel(titleEl, titleText, runId);
    typeLineInParallel(subEl, subText, runId);
  }

  function applyTranslations() {
    document.documentElement.lang = state.lang;
    const nextLabel = state.lang === 'en' ? 'हिंदी' : 'EN';
    $('lang-toggle-label').textContent = nextLabel;
    if ($('ai-lang-label')) $('ai-lang-label').textContent = nextLabel;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!key) return;
      if (state.view === 'home' && (key === 'heroTitle' || key === 'heroSubtitle')) {
        return;
      }
      el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });

    populateConfigDropdowns();
    updateContextDisplays();
    renderAiSuggestions();
    syncBookingsUI();

    if (state.aiInitialized && !state.aiHasUserMessage) {
      $('ai-messages').innerHTML = '';
      appendAiMessage('bot', t('aiWelcome'), { lang: state.lang, stream: false });
    }

    if (state.view === 'home') {
      startHeroTypewriter();
    } else if (state.view === 'slot') {
      renderSlots();
    } else if (state.view === 'compare') {
      renderCompareChipsAndTransport();
      renderCompareResult();
    } else if (state.view === 'storage') {
      renderStorageResult();
    }
  }

  function switchView(viewName) {
    state.view = viewName;
    document.body.classList.toggle('is-home-view', viewName === 'home');
    document.body.style.overflow = '';
    document.documentElement.style.overflow = '';
    clearTypingTimers();
    document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
    const target = $(`view-${viewName}`);
    if (target) target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (viewName === 'home') {
      startHeroTypewriter();
    } else if (viewName === 'slot') {
      loadSlots();
      syncBookingsUI();
    } else if (viewName === 'compare') {
      renderCompareChipsAndTransport();
      loadCompare();
    } else if (viewName === 'storage') {
      loadStorageEval();
    }
  }

  function populateConfigDropdowns() {
    if (!state.config) return;

    const mandis = state.config.mandis;
    const crops = state.config.crops;
    const dates = state.config.dates;
    const storages = state.config.storages;

    const slotMandiSel = $('slot-mandi-select');
    if (slotMandiSel) {
      slotMandiSel.innerHTML = mandis
        .map(
          (m) =>
            `<option value="${m.id}">${state.lang === 'hi' ? m.name_hi : m.name_en} (${m.distance_km} ${t('kmUnit')})</option>`
        )
        .join('');
      slotMandiSel.value = state.selectedMandiId;
    }

    const slotCropSel = $('slot-crop-select');
    if (slotCropSel) {
      slotCropSel.innerHTML = crops
        .map(
          (c) =>
            `<option value="${c.id}">${c.emoji} ${state.lang === 'hi' ? c.name_hi : c.name_en}</option>`
        )
        .join('');
      slotCropSel.value = state.selectedCropId;
    }

    const slotDateSel = $('slot-date-select');
    if (slotDateSel) {
      slotDateSel.innerHTML = dates
        .map(
          (d) =>
            `<option value="${d.date}">${state.lang === 'hi' ? d.label_hi : d.label_en}</option>`
        )
        .join('');
      if (!state.selectedDate && dates.length > 0) state.selectedDate = dates[0].date;
      slotDateSel.value = state.selectedDate;
    }

    const storageCropSel = $('storage-crop-select');
    if (storageCropSel) {
      storageCropSel.innerHTML = crops
        .map(
          (c) =>
            `<option value="${c.id}">${c.emoji} ${state.lang === 'hi' ? c.name_hi : c.name_en}</option>`
        )
        .join('');
      storageCropSel.value = state.selectedCropId;
    }

    const storageFacSel = $('storage-facility-select');
    if (storageFacSel) {
      storageFacSel.innerHTML = storages
        .map(
          (s) =>
            `<option value="${s.id}">${state.lang === 'hi' ? s.name_hi : s.name_en} (${s.distance_km} ${t('kmUnit')} · ₹${s.rent_per_qtl_month}/q)</option>`
        )
        .join('');
      storageFacSel.value = state.selectedStorageId;
    }

    $('slot-qty-input').value = state.selectedQty;
    $('compare-qty-input').value = state.selectedQty;
    $('storage-qty-input').value = state.selectedQty;
  }

  /* ==================== WHAT IS KISANMANDI AI DEMO MODAL ==================== */
  function stopDemoTimer() {
    if (state.demoTimer) {
      clearInterval(state.demoTimer);
      state.demoTimer = null;
    }
    state.demoPlaying = false;
    const playBtn = $('demo-play-btn');
    if (playBtn) {
      playBtn.textContent = state.demoLang === 'hi' ? '▶ टूर चलाएं' : '▶ Play Tour';
    }
  }

  function renderDemoScene(speakNow = false) {
    const scenes = DEMO_SCENES[state.demoLang] || DEMO_SCENES.en;
    const scene = scenes[state.demoStep] || scenes[0];
    const isHi = state.demoLang === 'hi';

    $('demo-kicker').textContent = isHi ? 'आसान वीडियो और गाइडेड टूर' : 'GUIDED VIDEO & WALKTHROUGH';
    $('demo-step-pill').textContent = isHi
      ? `चरण ${state.demoStep + 1} / ${scenes.length}`
      : `STEP ${state.demoStep + 1} OF ${scenes.length}`;
    $('demo-step-icon').textContent = scene.icon;
    $('demo-step-title').textContent = scene.title;
    $('demo-step-desc').textContent = scene.desc;
    $('demo-step-points').innerHTML = scene.points
      .map((p) => `<span class="demo-point-chip">${p}</span>`)
      .join('');
    $('demo-progress-fill').style.width = `${((state.demoStep + 1) / scenes.length) * 100}%`;
    $('demo-try-btn').textContent = scene.cta;
    $('demo-narrate-btn').classList.toggle('muted', !state.demoNarrate);

    document.querySelectorAll('[data-demo-lang]').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-demo-lang') === state.demoLang);
    });

    if (speakNow && state.demoNarrate) {
      speakText(`${scene.title}. ${scene.desc}`, true, state.demoLang);
    }
  }

  function tryLoadDemoVideo() {
    const video = $('demo-video-player');
    const walkthrough = $('demo-walkthrough');
    const src = state.demoLang === 'hi' ? '/assets/demo-hi.mp4' : '/assets/demo-en.mp4';

    video.pause();
    video.onerror = () => {
      video.classList.add('hidden');
      walkthrough.classList.remove('hidden');
      renderDemoScene(false);
    };
    video.onloadedmetadata = () => {
      stopDemoTimer();
      walkthrough.classList.add('hidden');
      video.classList.remove('hidden');
    };
    video.src = src;
    video.load();
  }

  function openDemoModal() {
    state.demoOpen = true;
    state.demoLang = state.lang;
    state.demoStep = 0;
    $('demo-backdrop').classList.add('is-open');
    $('demo-modal').classList.add('is-open');
    $('demo-backdrop').setAttribute('aria-hidden', 'false');
    $('demo-modal').setAttribute('aria-hidden', 'false');
    renderDemoScene(false);
    tryLoadDemoVideo();
  }

  function closeDemoModal() {
    state.demoOpen = false;
    stopDemoTimer();
    const video = $('demo-video-player');
    if (video) video.pause();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    $('demo-backdrop').classList.remove('is-open');
    $('demo-modal').classList.remove('is-open');
    $('demo-backdrop').setAttribute('aria-hidden', 'true');
    $('demo-modal').setAttribute('aria-hidden', 'true');
  }

  function toggleDemoPlay() {
    const playBtn = $('demo-play-btn');
    if (state.demoPlaying) {
      stopDemoTimer();
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      return;
    }

    state.demoPlaying = true;
    playBtn.textContent = state.demoLang === 'hi' ? '❚❚ रोकें' : '❚❚ Pause';
    renderDemoScene(true);

    const scenes = DEMO_SCENES[state.demoLang] || DEMO_SCENES.en;
    state.demoTimer = setInterval(() => {
      if (state.demoStep < scenes.length - 1) {
        state.demoStep += 1;
        renderDemoScene(true);
      } else {
        stopDemoTimer();
      }
    }, 6500);
  }

  /* ==================== TOOL 01: SLOTS & BOOKINGS ==================== */
  async function loadSlots() {
    if (!state.selectedMandiId || !state.selectedDate) return;
    const grid = $('slot-cards-grid');
    if (grid) {
      grid.innerHTML = `<p style="margin:0;padding:14px;color:var(--text-muted);font-weight:700;">${state.lang === 'hi' ? 'समय स्लॉट लोड हो रहे हैं…' : 'Loading time slots…'}</p>`;
    }
    try {
      const data = await apiFetch(
        `/api/slots?mandi_id=${encodeURIComponent(state.selectedMandiId)}&date=${encodeURIComponent(state.selectedDate)}`
      );
      state.slotsData = data;
      renderSlots();
    } catch (err) {
      showToast(err.message, true);
    }
  }

  function statusLabel(status) {
    if (status === 'low') return t('statusLow');
    if (status === 'moderate') return t('statusModerate');
    return t('statusGlut');
  }

  function renderSlots() {
    const grid = $('slot-cards-grid');
    const banner = $('glut-warning-banner');
    if (!grid || !state.slotsData) return;

    const slots = state.slotsData.slots;
    if (!slots.some((s) => s.slot_id === state.selectedSlotId) && slots.length > 0) {
      state.selectedSlotId = slots[0].slot_id;
    }

    grid.innerHTML = slots
      .map((s) => {
        const label = state.lang === 'hi' ? s.label_hi : s.label_en;
        const selectedClass = s.slot_id === state.selectedSlotId ? 'selected' : '';
        return `
          <button type="button" class="slot-card ${selectedClass}" data-slot-id="${s.slot_id}">
            <div class="slot-card-top">
              <span class="slot-time">${label}</span>
              <span class="status-pill status-${s.status}">${statusLabel(s.status)}</span>
            </div>
            <div class="slot-progress-wrap">
              <div class="progress-track">
                <div class="progress-fill fill-${s.status}" style="width: ${s.occupancy_pct}%"></div>
              </div>
              <div class="slot-wait-text">${t('estWait')}: ~${s.est_wait_min} ${t('minUnit')} • ${s.remaining} ${t('slotsLeft')}</div>
            </div>
          </button>
        `;
      })
      .join('');

    grid.querySelectorAll('.slot-card').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedSlotId = btn.getAttribute('data-slot-id');
        renderSlots();
      });
    });

    const selectedSlot = slots.find((s) => s.slot_id === state.selectedSlotId);
    if (selectedSlot && selectedSlot.occupancy_pct >= 75 && state.slotsData.recommended_slot_id !== selectedSlot.slot_id) {
      const selLabel = state.lang === 'hi' ? selectedSlot.label_hi : selectedSlot.label_en;
      const recLabel =
        state.lang === 'hi'
          ? state.slotsData.recommended_slot_label_hi
          : state.slotsData.recommended_slot_label_en;
      $('glut-banner-desc').textContent = t('glutDesc', selLabel, recLabel);
      banner.classList.remove('hidden');
    } else {
      banner.classList.add('hidden');
    }
  }

  function renderBookingsList() {
    const container = $('my-passes-list');
    if (!container) return;
    if (state.bookings.length === 0) {
      container.innerHTML = `<p style="margin:0;color:var(--text-muted);font-weight:600;">${t('noPassesYet')}</p>`;
      return;
    }

    container.innerHTML = state.bookings
      .map((b) => {
        const mandiName = state.lang === 'hi' ? b.mandi_name_hi : b.mandi_name_en;
        const cropName = state.lang === 'hi' ? b.crop_name_hi : b.crop_name_en;
        const slotLabel = state.lang === 'hi' ? b.slot_label_hi : b.slot_label_en;
        return `
          <div class="pass-row">
            <div>
              <strong>${b.booking_id}</strong> • ${b.crop_emoji} ${cropName} (${b.qty_qtl} ${t('qtlUnit')})
              <div style="font-size:0.88rem;color:var(--text-secondary);">
                ${mandiName} • ${b.arrival_date} • ${slotLabel} • ${b.gate_lane}
              </div>
            </div>
            <div class="pass-row-actions">
              <button type="button" class="btn-outline-sm" data-view-pass="${b.booking_id}">${t('viewPassBtn')}</button>
              <button type="button" class="btn-danger-sm" data-cancel-pass="${b.booking_id}">${t('cancelBtn')}</button>
            </div>
          </div>
        `;
      })
      .join('');

    container.querySelectorAll('[data-view-pass]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-view-pass');
        const found = state.bookings.find((x) => x.booking_id === id);
        if (found) openGatePassModal(found);
      });
    });

    container.querySelectorAll('[data-cancel-pass]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.getAttribute('data-cancel-pass');
        btn.disabled = true;
        try {
          await apiFetch(`/api/bookings/${encodeURIComponent(id)}`, { method: 'DELETE' });
          state.bookings = state.bookings.filter((b) => b.booking_id !== id);
          syncBookingsUI();
          showToast(t('toastPassCancelled'));
          await loadSlots();
        } catch (err) {
          showToast(err.message, true);
          btn.disabled = false;
        }
      });
    });
  }

  function generateQrSvg(seedText) {
    const size = 9;
    let hash = 2166136261;
    for (let i = 0; i < seedText.length; i += 1) {
      hash ^= seedText.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    let cells = '';
    for (let r = 0; r < size; r += 1) {
      for (let c = 0; c < size; c += 1) {
        const isFinder =
          (r < 3 && c < 3) ||
          (r < 3 && c >= size - 3) ||
          (r >= size - 3 && c < 3);
        const bit = ((hash >> ((r * size + c) % 24)) & 1) === 1;
        if (isFinder || bit) {
          cells += `<rect x="${c * 10 + 5}" y="${r * 10 + 5}" width="8" height="8" rx="1.5" fill="#0E331F"/>`;
        }
      }
    }
    return `<svg viewBox="0 0 100 100" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">${cells}</svg>`;
  }

  function openGatePassModal(booking) {
    state.activeModalBooking = booking;
    $('modal-pass-title').textContent = booking.booking_id;

    // Render a real scannable ISO QR code (falls back to SVG only if offline)
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&ecc=M&data=${encodeURIComponent(booking.booking_id)}`;
    const qrBox = $('modal-qr-svg');
    const img = document.createElement('img');
    img.src = qrUrl;
    img.alt = `QR Code for ${booking.booking_id}`;
    img.width = 116;
    img.height = 116;
    img.style.width = '100%';
    img.style.height = '100%';
    img.style.display = 'block';
    img.style.borderRadius = '6px';
    img.style.imageRendering = 'pixelated';
    img.onerror = () => {
      qrBox.innerHTML = generateQrSvg(booking.booking_id);
    };
    qrBox.innerHTML = '';
    qrBox.appendChild(img);

    const mandiName = state.lang === 'hi' ? booking.mandi_name_hi : booking.mandi_name_en;
    const cropName = state.lang === 'hi' ? booking.crop_name_hi : booking.crop_name_en;
    const slotLabel = state.lang === 'hi' ? booking.slot_label_hi : booking.slot_label_en;

    $('modal-pass-details').innerHTML = `
      <div><strong>${t('modalMandi')}:</strong> ${mandiName}</div>
      <div><strong>${t('modalCrop')}:</strong> ${booking.crop_emoji} ${cropName} (${booking.qty_qtl} ${t('qtlUnit')})</div>
      <div><strong>${t('modalDate')}:</strong> ${booking.arrival_date}</div>
      <div><strong>${t('modalSlot')}:</strong> ${slotLabel}</div>
      <div><strong>${t('modalGate')}:</strong> ${booking.gate_lane}</div>
      <div><strong>${t('modalWait')}:</strong> ~${booking.est_wait_min} ${t('minUnit')}</div>
      <div><strong>${t('modalFarmer')}:</strong> ${booking.farmer_name} (${booking.phone})</div>
      ${booking.vehicle_no ? `<div><strong>${t('modalVehicle')}:</strong> ${booking.vehicle_no}</div>` : ''}
    `;

    $('gate-pass-modal').classList.remove('hidden');
  }

  function closeGatePassModal() {
    $('gate-pass-modal').classList.add('hidden');
  }

  /* ==================== TOOL 02: COMPARE NET TAKE-HOME ==================== */
  function renderCompareChipsAndTransport() {
    if (!state.config) return;

    const chipsWrap = $('compare-crop-chips');
    chipsWrap.innerHTML = state.config.crops
      .map((c) => {
        const active = c.id === state.selectedCropId ? 'active' : '';
        const name = state.lang === 'hi' ? c.name_hi : c.name_en;
        return `<button type="button" class="crop-chip ${active}" data-crop-chip="${c.id}">${c.emoji} ${name}</button>`;
      })
      .join('');

    chipsWrap.querySelectorAll('[data-crop-chip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedCropId = btn.getAttribute('data-crop-chip');
        populateConfigDropdowns();
        updateContextDisplays();
        renderCompareChipsAndTransport();
        loadCompare();
      });
    });

    const transportWrap = $('compare-transport-btns');
    transportWrap.innerHTML = state.config.transport_modes
      .map((tm) => {
        const active = tm.id === state.selectedTransport ? 'active' : '';
        const name = state.lang === 'hi' ? tm.name_hi : tm.name_en;
        return `<button type="button" class="transport-btn ${active}" data-transport-id="${tm.id}">${name}</button>`;
      })
      .join('');

    transportWrap.querySelectorAll('[data-transport-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedTransport = btn.getAttribute('data-transport-id');
        renderCompareChipsAndTransport();
        loadCompare();
      });
    });
  }

  async function loadCompare() {
    const qty = Number(state.selectedQty);
    if (!Number.isFinite(qty) || qty <= 0) return;

    try {
      const data = await apiFetch(
        `/api/compare?crop_id=${encodeURIComponent(state.selectedCropId)}&qty=${encodeURIComponent(qty)}&transport=${encodeURIComponent(state.selectedTransport)}`
      );
      state.compareData = data;
      renderCompareResult();
    } catch (err) {
      showToast(err.message, true);
    }
  }

  function renderCompareResult() {
    const data = state.compareData;
    if (!data) return;

    const best = data.best_mandi;
    const nearest = data.nearest_mandi;
    const bestName = state.lang === 'hi' ? best.name_hi : best.name_en;
    const nearestName = state.lang === 'hi' ? nearest.name_hi : nearest.name_en;

    $('compare-hero-headline').textContent = t('bestMandiHeadline', bestName, formatINR(best.net_take_home));
    $('compare-hero-sub').textContent =
      best.mandi_id === nearest.mandi_id
        ? t('sameAsNearestSub')
        : t('bestMandiSub', formatINR(data.savings_vs_nearest), nearestName);

    const listWrap = $('compare-mandi-list');
    listWrap.innerHTML = data.mandis
      .map((m, idx) => {
        const name = state.lang === 'hi' ? m.name_hi : m.name_en;
        const isBest = idx === 0 ? 'is-best' : '';
        return `
          <div class="mandi-rank-row ${isBest}">
            <div class="mandi-row-left">
              <span class="mandi-row-name">${name}</span>
              <span class="mandi-row-dist">${m.distance_km} ${t('kmUnit')} • ₹${Math.round(m.modal_price_qtl)}/q</span>
            </div>
            <div class="mandi-row-right">
              <span class="status-pill status-${m.crowd_status}">${statusLabel(m.crowd_status)}</span>
              <span class="mandi-net-payout">${formatINR(m.net_take_home)}</span>
              <button type="button" class="btn-outline-sm" data-book-mandi="${m.mandi_id}">${t('bookShortBtn')}</button>
            </div>
          </div>
        `;
      })
      .join('');

    listWrap.querySelectorAll('[data-book-mandi]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedMandiId = btn.getAttribute('data-book-mandi');
        populateConfigDropdowns();
        updateContextDisplays();
        switchView('slot');
      });
    });

    $('compare-math-list').innerHTML = data.mandis
      .map((m) => {
        const name = state.lang === 'hi' ? m.name_hi : m.name_en;
        return `
          <div class="math-item">
            <strong>${name}</strong>
            <div>${t('grossLabel')}: ${formatINR(m.gross_revenue)}</div>
            <div>${t('freightLabel')}: −${formatINR(m.freight_cost)}</div>
            <div>${t('feesLabel')}: −${formatINR(m.mandi_fees)}</div>
            <div><strong>${t('netLabel')}: ${formatINR(m.net_take_home)}</strong></div>
          </div>
        `;
      })
      .join('');

    renderCompareChart(data.mandis);
  }

  function renderCompareChart(mandis) {
    const canvas = $('compare-chart');
    if (!canvas || typeof window.Chart === 'undefined') return;

    const labels = mandis.map((m) => (state.lang === 'hi' ? m.name_hi : m.name_en).split(' ')[0]);
    const grossValues = mandis.map((m) => Math.round(m.gross_revenue));
    const netValues = mandis.map((m) => Math.round(m.net_take_home));

    if (state.compareChart) {
      state.compareChart.destroy();
    }

    state.compareChart = new window.Chart(canvas.getContext('2d'), {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: t('chartGross'),
            data: grossValues,
            backgroundColor: 'rgba(217, 119, 6, 0.38)',
            borderColor: '#d97706',
            borderWidth: 1.5,
            borderRadius: 8,
          },
          {
            label: t('chartNet'),
            data: netValues,
            backgroundColor: 'rgba(14, 51, 31, 0.85)',
            borderColor: '#0e331f',
            borderWidth: 1.5,
            borderRadius: 8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top' },
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: (v) => `₹${Number(v).toLocaleString('en-IN')}`,
            },
          },
        },
      },
    });
  }

  /* ==================== TOOL 03: SELL VS HOLD ==================== */
  async function loadStorageEval() {
    const qty = Number(state.selectedQty);
    if (!Number.isFinite(qty) || qty <= 0) return;

    const payload = {
      crop_id: state.selectedCropId,
      qty_qtl: qty,
      holding_days: state.holdingDays,
      expected_price_change_pct: state.expectedPriceChange,
      storage_id: state.selectedStorageId,
      rent_override_per_qtl_month: state.rentOverride,
    };

    try {
      const data = await apiFetch('/api/storage-eval', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      state.storageData = data;
      renderStorageResult();
    } catch (err) {
      showToast(err.message, true);
    }
  }

  function renderStorageResult() {
    const data = state.storageData;
    if (!data) return;

    $('storage-days-val').textContent = `${state.holdingDays} ${t('daysUnit')}`;
    $('storage-price-val').textContent = `${state.expectedPriceChange >= 0 ? '+' : ''}${state.expectedPriceChange}%`;

    const verdictCard = $('storage-verdict-card');
    if (data.verdict === 'hold') {
      verdictCard.className = 'verdict-card verdict-hold';
      $('storage-verdict-badge').textContent = t('verdictHoldBadge');
      $('storage-verdict-title').textContent = t('verdictHoldTitle', data.holding_days);
      $('storage-verdict-desc').textContent = t('verdictHoldDesc', formatINR(data.net_difference));
    } else {
      verdictCard.className = 'verdict-card verdict-sell';
      $('storage-verdict-badge').textContent = t('verdictSellBadge');
      $('storage-verdict-title').textContent = t('verdictSellTitle');
      if (data.verdict_reason === 'perishable_risk') {
        $('storage-verdict-desc').textContent = t(
          'verdictPerishableDesc',
          data.holding_days,
          data.crop.max_safe_days
        );
      } else {
        $('storage-verdict-desc').textContent = t(
          'verdictSellLossDesc',
          formatINR(Math.abs(data.net_difference))
        );
      }
    }

    $('storage-sell-net').textContent = formatINR(data.sell_today_net);
    $('storage-sell-meta').textContent = `${t('rateLabel')}: ₹${Math.round(data.sell_today_price_qtl)}/q • ${t('storageCostLabel')}: ₹0`;

    $('storage-hold-card-title').textContent = t('storeAndWait', data.holding_days);
    $('storage-hold-net').textContent = formatINR(data.hold_net);
    $('storage-hold-meta').textContent = `${t('rateLabel')}: ₹${Math.round(data.future_price_qtl)}/q • ${t('storageCostLabel')}: ${formatINR(data.storage_rent_total)}`;

    $('storage-rent-input').value = Math.round(data.rent_per_qtl_month);
    $('storage-extra-info').innerHTML = `
      <div>${t('breakEvenInfo', Math.round(data.break_even_price_qtl), data.break_even_jump_pct)}</div>
      <div>${t('shrinkageInfo', data.shrinkage_pct, data.effective_qty_qtl)}</div>
      <div><strong>${data.enwr_eligible ? t('enwrYes') : t('enwrNo')}</strong></div>
    `;
  }

  /* ==================== MANDIMITRA AI ASSISTANT ==================== */
  function loadVoices() {
    if (!('speechSynthesis' in window)) return;
    state.speechVoices = window.speechSynthesis.getVoices() || [];
  }

  function detectMessageLang(raw) {
    if (/[\u0900-\u097F]/.test(raw)) return 'hi';
    const q = raw.toLowerCase();
    const hinglishRe =
      /\b(kya|hai|hain|batao|bataye|bhav|bhao|daam|gehu|gehun|dhan|chawal|aalu|aloo|pyaj|pyaaj|pyaz|tamatar|makka|sarson|mera|meri|mere|karo|karen|karein|bech|bechu|bechna|rok|roko|ruku|kheti|khad|sinchai|barish|mausam|keeda|rog|jhulsa|yojana|bima|kitna|kitne|sabse|acchi|accha|nahi|haan|chahiye|kab|kaise|kahan|parso|kal|aaj)\b/;
    if (hinglishRe.test(q)) return 'hi';
    return state.lang;
  }

  function speakText(text, force = false, langOverride = null) {
    if (!force && !state.aiVoiceEnabled) return;
    if (!('speechSynthesis' in window)) return;

    const lang = langOverride || (/[\u0900-\u097F]/.test(text) ? 'hi' : state.lang);
    const clean = String(text)
      .replace(/[₹]/g, lang === 'hi' ? ' रुपये ' : ' rupees ')
      .replace(/[•→]/g, ', ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!clean) return;

    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(clean);
    const targetLang = lang === 'hi' ? 'hi-IN' : 'en-IN';
    utter.lang = targetLang;
    utter.rate = lang === 'hi' ? 0.94 : 1.0;

    const voices = state.speechVoices.length ? state.speechVoices : window.speechSynthesis.getVoices();
    const matched =
      voices.find((v) => v.lang && v.lang.toLowerCase() === targetLang.toLowerCase()) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(lang)) ||
      (lang === 'hi' ? voices.find((v) => /hindi|हिन्दी|hemant|kalpana/i.test(v.name || '')) : null);
    if (matched) utter.voice = matched;

    window.speechSynthesis.speak(utter);
  }

  function openAssistant() {
    state.aiOpen = true;
    const backdrop = $('ai-drawer-backdrop');
    const drawer = $('ai-drawer');
    backdrop.classList.add('is-open');
    drawer.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    drawer.setAttribute('aria-hidden', 'false');
    if (!state.aiInitialized) {
      state.aiInitialized = true;
      appendAiMessage('bot', t('aiWelcome'), { lang: state.lang, stream: false });
    }
    renderAiSuggestions();
    setTimeout(() => $('ai-input')?.focus(), 220);
  }

  function closeAssistant() {
    state.aiOpen = false;
    stopListening();
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    const backdrop = $('ai-drawer-backdrop');
    const drawer = $('ai-drawer');
    backdrop.classList.remove('is-open');
    drawer.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('aria-hidden', 'true');
  }

  function toggleVoiceOutput() {
    state.aiVoiceEnabled = !state.aiVoiceEnabled;
    const btn = $('ai-voice-toggle-btn');
    btn.classList.toggle('active', state.aiVoiceEnabled);
    btn.title = state.aiVoiceEnabled ? 'Auto-voice replies ON' : 'Auto-voice replies muted';
    $('ai-voice-on-icon').classList.toggle('hidden', !state.aiVoiceEnabled);
    $('ai-voice-off-icon').classList.toggle('hidden', state.aiVoiceEnabled);
    if (!state.aiVoiceEnabled && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    showToast(state.aiVoiceEnabled ? t('aiVoiceOn') : t('aiVoiceOff'));
  }

  function renderAiSuggestions() {
    const wrap = $('ai-suggestions');
    if (!wrap) return;
    const items = t('aiSuggestions');
    wrap.innerHTML = items
      .map((s) => `<button type="button" class="ai-suggestion-pill">${s}</button>`)
      .join('');
    wrap.querySelectorAll('.ai-suggestion-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        handleAiUserMessage(btn.textContent);
      });
    });
  }

  function scrollAiToBottom() {
    const box = $('ai-messages');
    if (box) box.scrollTop = box.scrollHeight;
  }

  function appendAiTyping() {
    const box = $('ai-messages');
    const row = document.createElement('div');
    row.className = 'ai-msg ai-msg-bot';
    row.id = 'ai-typing-indicator';
    row.innerHTML = `<div class="ai-bubble"><div class="ai-typing-dots"><span></span><span></span><span></span></div></div>`;
    box.appendChild(row);
    scrollAiToBottom();
  }

  function removeAiTyping() {
    const el = $('ai-typing-indicator');
    if (el) el.remove();
  }

  function streamBubbleText(bubbleEl, text) {
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || text.length > 420) {
      bubbleEl.textContent = text;
      return;
    }

    let i = 0;
    const stepSize = text.length > 180 ? 4 : 2;
    bubbleEl.textContent = '';

    function tick() {
      i = Math.min(text.length, i + stepSize);
      bubbleEl.textContent = text.slice(0, i);
      scrollAiToBottom();
      if (i < text.length) {
        setTimeout(tick, 14);
      }
    }
    tick();
  }

  function appendAiMessage(sender, text, options = {}) {
    const box = $('ai-messages');
    const msgLang = options.lang || state.lang;
    const row = document.createElement('div');
    row.className = `ai-msg ${sender === 'user' ? 'ai-msg-user' : 'ai-msg-bot'}`;

    const bubble = document.createElement('div');
    bubble.className = 'ai-bubble';
    row.appendChild(bubble);

    if (sender === 'bot' && options.stream !== false) {
      streamBubbleText(bubble, text);
    } else {
      bubble.textContent = text;
    }

    if (options.inlineBooking) {
      row.appendChild(buildInlineBookingCard(options.inlineBooking, msgLang));
    }

    if (sender === 'bot') {
      const meta = document.createElement('div');
      meta.className = 'ai-msg-meta';

      const speakBtn = document.createElement('button');
      speakBtn.type = 'button';
      speakBtn.className = 'ai-speak-btn';
      speakBtn.textContent = `🔊 ${msgLang === 'hi' ? 'सुनें' : 'Listen'}`;
      speakBtn.addEventListener('click', () => speakText(text, true, msgLang));
      meta.appendChild(speakBtn);

      (options.actions || []).forEach((act) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = `ai-action-chip${act.primary ? ' primary' : ''}`;
        chip.textContent = act.label;
        chip.addEventListener('click', act.onClick);
        meta.appendChild(chip);
      });

      row.appendChild(meta);
    }

    box.appendChild(row);
    scrollAiToBottom();

    if (sender === 'bot' && options.speak) {
      speakText(text, false, msgLang);
    }
  }

  function buildInlineBookingCard(ctx, lang) {
    const isHi = lang === 'hi';
    const card = document.createElement('div');
    card.className = 'ai-inline-booking';

    const mandiName = isHi ? ctx.mandi.name_hi : ctx.mandi.name_en;
    const cropName = isHi ? ctx.crop.name_hi : ctx.crop.name_en;
    const slotLabel = isHi ? ctx.slot.label_hi : ctx.slot.label_en;
    const qtlLabel = isHi ? 'क्विंटल' : 'Qtl';

    const summary = document.createElement('div');
    summary.className = 'ai-inline-summary';
    summary.textContent = `${ctx.crop.emoji} ${cropName} • ${ctx.qty} ${qtlLabel} • ${mandiName} • ${ctx.date} • ${slotLabel}`;
    card.appendChild(summary);

    const nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.className = 'ai-inline-input';
    nameInput.placeholder = isHi ? 'जैसे: रमेश कुमार' : 'e.g. Ramesh Kumar';
    nameInput.value =
      $('farmer-name-input')?.value?.trim() ||
      state.clerkUser?.fullName ||
      state.clerkUser?.firstName ||
      '';
    card.appendChild(nameInput);

    const phoneInput = document.createElement('input');
    phoneInput.type = 'tel';
    phoneInput.inputMode = 'numeric';
    phoneInput.maxLength = 10;
    phoneInput.className = 'ai-inline-input';
    phoneInput.placeholder = isHi ? '10-अंकों का मोबाइल नंबर' : '10-digit mobile number';
    phoneInput.value = $('farmer-phone-input')?.value?.replace(/\D/g, '') || '';
    card.appendChild(phoneInput);

    const errEl = document.createElement('div');
    errEl.className = 'ai-inline-error hidden';
    card.appendChild(errEl);

    const confirmBtn = document.createElement('button');
    confirmBtn.type = 'button';
    confirmBtn.className = 'ai-inline-confirm-btn';
    confirmBtn.textContent = isHi ? 'पक्का करें और QR पास पाएं' : 'Confirm & Generate QR Pass';
    confirmBtn.addEventListener('click', async () => {
      errEl.classList.add('hidden');
      const farmerName = nameInput.value.trim();
      const phone = phoneInput.value.replace(/\D/g, '');
      if (farmerName.length < 2) {
        errEl.textContent = isHi ? I18N.hi.errName : I18N.en.errName;
        errEl.classList.remove('hidden');
        return;
      }
      if (phone.length !== 10) {
        errEl.textContent = isHi ? I18N.hi.errPhone : I18N.en.errPhone;
        errEl.classList.remove('hidden');
        return;
      }

      confirmBtn.disabled = true;
      if ($('farmer-name-input')) $('farmer-name-input').value = farmerName;
      if ($('farmer-phone-input')) $('farmer-phone-input').value = phone;

      try {
        const created = await executeBooking(
          ctx.mandi.id,
          ctx.crop.id,
          ctx.qty,
          ctx.date,
          ctx.slot.slot_id,
          farmerName,
          phone
        );
        card.remove();
        const msg = isHi
          ? `आपका गेट पास पक्का हो गया! पास नंबर ${created.booking_id}। मंडी: ${created.mandi_name_hi}, समय: ${created.slot_label_hi}, लेन: ${created.gate_lane}।`
          : `Your gate pass is confirmed! Pass ID ${created.booking_id}. Mandi: ${created.mandi_name_en}, Window: ${created.slot_label_en}, Lane: ${created.gate_lane}.`;
        appendAiMessage('bot', msg, {
          lang,
          speak: true,
          actions: [
            {
              label: isHi ? 'गेट पास देखें' : 'View Gate Pass',
              primary: true,
              onClick: () => openGatePassModal(created),
            },
          ],
        });
      } catch (err) {
        errEl.textContent = err.message;
        errEl.classList.remove('hidden');
        confirmBtn.disabled = false;
      }
    });
    card.appendChild(confirmBtn);
    return card;
  }

  async function executeBooking(mandiId, cropId, qty, date, slotId, farmerName, phone) {
    const vehicleNo = $('vehicle-no-input')?.value?.trim() || '';
    const created = await apiFetch('/api/bookings', {
      method: 'POST',
      body: JSON.stringify({
        mandi_id: mandiId,
        crop_id: cropId,
        qty_qtl: qty,
        arrival_date: date,
        slot_id: slotId,
        farmer_name: farmerName,
        phone,
        vehicle_no: vehicleNo,
      }),
    });
    state.selectedMandiId = mandiId;
    state.selectedCropId = cropId;
    state.selectedQty = qty;
    state.selectedDate = date;
    state.selectedSlotId = slotId;

    state.bookings = [created, ...state.bookings.filter((b) => b.booking_id !== created.booking_id)];
    syncBookingsUI();

    populateConfigDropdowns();
    updateContextDisplays();
    showToast(t('toastBookingConfirmed'));
    openGatePassModal(created);
    if (state.view === 'slot') loadSlots();
    return created;
  }

  function detectCropInText(raw) {
    const q = raw.toLowerCase();
    const aliases = {
      wheat: ['wheat', 'gehu', 'gehun', 'गेहूं', 'गेहूँ', 'गेंहू'],
      rice: ['rice', 'paddy', 'dhan', 'chawal', 'धान', 'चावल'],
      potato: ['potato', 'aloo', 'aalu', 'alu', 'आलू'],
      onion: ['onion', 'pyaj', 'pyaaj', 'pyaz', 'प्याज'],
      tomato: ['tomato', 'tamatar', 'टमाटर'],
      maize: ['maize', 'corn', 'makka', 'makai', 'मक्का', 'मकई'],
      mustard: ['mustard', 'sarson', 'सरसों'],
    };

    const crops = state.config?.crops || [];
    for (const c of crops) {
      const id = c.id.toLowerCase();
      if (q.includes(id) || q.includes((c.name_en || '').toLowerCase()) || raw.includes(c.name_hi || '___')) {
        return c;
      }
      const list = aliases[id] || [];
      if (list.some((word) => q.includes(word) || raw.includes(word))) {
        return c;
      }
    }
    return getCrop(state.selectedCropId) || crops[0] || null;
  }

  function detectMandiInText(raw) {
    const q = raw.toLowerCase();
    const mandis = state.config?.mandis || [];
    for (const m of mandis) {
      const firstWord = (m.name_en || '').toLowerCase().split(' ')[0];
      if (q.includes(m.id.toLowerCase()) || (firstWord && q.includes(firstWord)) || raw.includes(m.name_hi || '___')) {
        return m;
      }
    }
    return mandis.find((m) => m.id === state.selectedMandiId) || mandis[0] || null;
  }

  function detectQtyInText(raw) {
    const match = raw.match(/(\d+(?:\.\d+)?)\s*(?:qtl|quintal|quintals|q|क्विंटल|कविंटल)?/i);
    if (match) {
      const n = Math.round(Number(match[1]));
      if (n >= 1 && n <= 2000 && (/(qtl|quintal|क्विंटल|कविंटल|book|बुक|kg|बोरा)/i.test(raw) || raw.includes(match[1] + ' '))) {
        return n;
      }
    }
    return state.selectedQty || 25;
  }

  function detectDateInText(raw) {
    const q = raw.toLowerCase();
    const dates = state.config?.dates || [];
    if (dates.length === 0) return state.selectedDate;
    if ((q.includes('tomorrow') || q.includes('kal') || raw.includes('कल')) && dates.length > 1) {
      return dates[1].date;
    }
    if ((q.includes('day after') || q.includes('parso') || raw.includes('परसों')) && dates.length > 2) {
      return dates[2].date;
    }
    return dates[0].date;
  }

  function getAgriKnowledgeReply(raw, lang) {
    const q = raw.toLowerCase();
    const isHi = lang === 'hi';

    if (/soil|mitti|ph\b|fertiliz|urea|dap|npk|khad/.test(q) || /मिट्टी|खाद|यूरिया|उर्वरक/.test(raw)) {
      return isHi
        ? 'मिट्टी और खाद सलाह: बुवाई से पहले मिट्टी जांच (Soil Health Card) जरूर कराएं। संतुलित NPK का उपयोग करें और यूरिया एक साथ नहीं बल्कि 2–3 बार (बुवाई, कल्ले निकलते समय और फूल आने से पहले) हल्की नमी में दें। जैविक खाद या वर्मीकम्पोस्ट मिट्टी की नमी और उपज दोनों बढ़ाते हैं।'
        : 'Soil & Fertilizer Tip: Get a Soil Health Card test before sowing to avoid over-using urea. Split nitrogen (urea) into 2–3 doses (basal, tillering, and pre-flowering) on moist soil, and combine with FYM/vermicompost for better root health and lower input cost.';
    }

    if (/irrigat|water|drip|rain|weather|barish|sinchai|mausam|pani/.test(q) || /सिंचाई|बारिश|मौसम|पानी/.test(raw)) {
      return isHi
        ? 'सिंचाई और मौसम सलाह: गेहूं में ताज मूल (CRI — 21 दिन), कल्ले और दाना भरते समय सिंचाई सबसे जरूरी है। सब्जियों में ड्रिप सिंचाई से 35–45% पानी बचता है और रोग कम होते हैं। बारिश की संभावना हो तो कटाई और खाद छिड़काव 2–3 दिन टालें।'
        : 'Irrigation & Weather Tip: For wheat, prioritize crown root initiation (~21 days), tillering, and grain filling. Drip irrigation in vegetables saves 35–45% water and reduces leaf fungus. Avoid spraying fertilizers or harvesting right before expected rain.';
    }

    if (/pest|disease|insect|fungus|blight|aphid|keeda|rog|jhulsa|dawa/.test(q) || /कीट|रोग|झुलसा|फफूंद|दवा/.test(raw)) {
      return isHi
        ? 'कीट और रोग बचाव: शुरुआती बचाव के लिए नीम तेल (5 ml/लीटर पानी) का छिड़काव करें। आलू व टमाटर में झुलसा (Blight) के लिए नमी बढ़ने पर कॉपर ऑक्सीक्लोराइड या अनुशंसित फफूंदनाशक प्रयोग करें। सही दवा व मात्रा के लिए नजदीकी KVK (कृषि विज्ञान केंद्र) से जांच कराना सबसे सुरक्षित है।'
        : 'Pest & Disease Tip: For early prevention, spray neem oil (5 ml/L water) in the evening. For potato/tomato blight during humid weather, improve spacing/airflow and consult your nearest KVK before applying copper oxychloride or targeted fungicides.';
    }

    if (/msp|loan|e-?nwr|wdra|scheme|yojana|subsidy|kcc|pm-?kisan|bima/.test(q) || /सरकारी|योजना|ऋण|लोन|बीमा|सब्सिडी/.test(raw)) {
      return isHi
        ? 'सरकारी योजना व लोन: WDRA पंजीकृत गोदाम में फसल रखने पर e-NWR रसीद से कम ब्याज पर प्लेज लोन मिल सकता है, ताकि आपको सस्ते में फसल न बेचनी पड़े। साथ ही KCC, PM-KISAN और फसल बीमा योजना (PMFBY) के लिए नजदीकी CSC या कृषि पोर्टल देखें।'
        : 'Schemes & Credit: Storing crops in a WDRA-registered warehouse makes you eligible for a low-interest e-NWR pledge loan—so you can cover cash needs without distress selling. You can also check KCC, PM-KISAN, and PMFBY crop insurance through your local CSC or state portal.';
    }

    if (/dry|moisture|grade|grading|pack|weight|kanta|parchi|nami/.test(q) || /तौल|सुखा|ग्रेडिंग|नमी|पर्ची/.test(raw)) {
      return isHi
        ? 'फसल बिक्री से पहले तैयारी: अनाज की नमी 12–14% से कम रखें ताकि कटौती न हो। आकार व गुणवत्ता के अनुसार ग्रेडिंग करने से मंडी में 5–12% बेहतर भाव मिलता है। कांटा पर्ची पर वजन, दर, कमीशन और तुलाई शुल्क जरूर जांचें।'
        : 'Post-Harvest Prep: Dry grain below 12–14% moisture to avoid quality deductions at the gate. Basic sorting/grading often fetches 5–12% better bids. Always verify gross weight, rate, commission, and unloading charges on your kanta parchi.';
    }

    if (/seed|sow|variety|rotation|crop|beej|bua/.test(q) || /बीज|बुवाई|फसल चक्र|किस्म/.test(raw)) {
      return isHi
        ? 'बीज और फसल चक्र: हमेशा प्रमाणित व रोग-रोधी बीज चुनें। लगातार एक ही फसल बोने से मिट्टी की ताकत घटती है—अनाज के बाद दलहन (चना, मसूर, मूंग) लगाने से मिट्टी में प्राकृतिक नाइट्रोजन बढ़ती है और अगली फसल की उपज अच्छी होती है।'
        : 'Seeds & Rotation: Use certified, disease-resistant seeds suited to your region. Avoid monocropping—rotating cereals like wheat/rice with pulses (lentil, gram, moong) restores soil nitrogen naturally and cuts pest buildup.';
    }

    if (/hello|hi\b|hey|namaste|pranam|help|madad/.test(q) || /नमस्ते|प्रणाम|मदद|हैलो/.test(raw)) {
      return isHi
        ? 'नमस्ते! मैं मंडीमित्र AI हूँ। आप मुझसे आज के फसल भाव, मंडी तुलना, कोल्ड स्टोरेज सलाह, खाद/सिंचाई/कीट बचाव पूछ सकते हैं — या बोलें "मेरा गेहूं का स्लॉट बुक करो"।'
        : 'Namaste! I am MandiMitra AI. Ask me about live crop rates, best mandi net payout, sell-vs-store math, soil/fertilizer/irrigation/pest tips — or say "Book my slot for wheat"!';
    }

    return null;
  }

  async function handleAiUserMessage(rawText) {
    const text = String(rawText || '').trim();
    if (!text) return;

    state.aiHasUserMessage = true;
    const replyLang = detectMessageLang(text);
    const isHi = replyLang === 'hi';

    $('ai-input').value = '';
    appendAiMessage('user', text, { lang: replyLang });
    appendAiTyping();

    const q = text.toLowerCase();
    const isBookingIntent =
      /(book|reserve|schedule|slot|gate pass|pass)/.test(q) ||
      /(बुक|स्लॉट|गेट पास|पास)/.test(text);
    const isStorageIntent =
      /(store|storage|cold storage|hold|wait|sell today|sell now|bech|rok)/.test(q) ||
      /(स्टोर|स्टोरेज|रोक|रखू|रखें|आज बेच)/.test(text);
    const isRateIntent =
      /(rate|price|bhav|bhao|daam|mandi|compare|payout|net|worth|cost|kitna)/.test(q) ||
      /(भाव|दर|रेट|मंडी|तुलना|कमाई|कितना)/.test(text);

    try {
      if (isBookingIntent && state.config) {
        const crop = detectCropInText(text);
        const mandi = detectMandiInText(text);
        const qty = detectQtyInText(text);
        const date = detectDateInText(text);
        const slotsRes = await apiFetch(
          `/api/slots?mandi_id=${encodeURIComponent(mandi.id)}&date=${encodeURIComponent(date)}`
        );
        const recSlot =
          slotsRes.slots.find((s) => s.slot_id === slotsRes.recommended_slot_id) ||
          slotsRes.slots[0];

        const existingName = $('farmer-name-input')?.value?.trim() || '';
        const existingPhone = $('farmer-phone-input')?.value?.replace(/\D/g, '') || '';

        removeAiTyping();

        if (existingName.length >= 2 && existingPhone.length === 10 && recSlot) {
          const created = await executeBooking(
            mandi.id,
            crop.id,
            qty,
            date,
            recSlot.slot_id,
            existingName,
            existingPhone
          );
          const msg = isHi
            ? `तुरंत बुक हो गया! पास ID: ${created.booking_id}। मंडी: ${created.mandi_name_hi}, समय: ${created.slot_label_hi}, लेन: ${created.gate_lane}।`
            : `Booked straight away! Pass ID: ${created.booking_id}. Mandi: ${created.mandi_name_en}, Window: ${created.slot_label_en}, Lane: ${created.gate_lane}.`;
          appendAiMessage('bot', msg, {
            lang: replyLang,
            speak: true,
            actions: [
              {
                label: isHi ? 'गेट पास देखें' : 'View Gate Pass',
                primary: true,
                onClick: () => openGatePassModal(created),
              },
            ],
          });
        } else if (recSlot) {
          const mandiName = isHi ? mandi.name_hi : mandi.name_en;
          const cropName = isHi ? crop.name_hi : crop.name_en;
          const slotLabel = isHi ? recSlot.label_hi : recSlot.label_en;
          const msg = isHi
            ? `मैंने ${mandiName} में सबसे कम भीड़ वाला स्लॉट (${slotLabel}) चुना है। बस अपना नाम और 10-अंकों का मोबाइल नंबर डालकर तुरंत QR गेट पास पाएं:`
            : `I picked the lowest-crowd window (${slotLabel}) at ${mandiName} for ${qty} Qtl ${cropName}. Enter your name and 10-digit mobile below to confirm your QR gate pass straight away:`;
          appendAiMessage('bot', msg, {
            lang: replyLang,
            speak: true,
            inlineBooking: { crop, mandi, qty, date, slot: recSlot },
          });
        }
        return;
      }

      if (isStorageIntent && state.config) {
        const crop = detectCropInText(text);
        const qty = detectQtyInText(text);
        const data = await apiFetch('/api/storage-eval', {
          method: 'POST',
          body: JSON.stringify({
            crop_id: crop.id,
            qty_qtl: qty,
            holding_days: state.holdingDays,
            expected_price_change_pct: state.expectedPriceChange,
            storage_id: state.selectedStorageId,
            rent_override_per_qtl_month: state.rentOverride,
          }),
        });
        removeAiTyping();

        const cropName = isHi ? crop.name_hi : crop.name_en;
        let msg = '';
        if (data.verdict === 'hold') {
          msg = isHi
            ? `${cropName} (${qty} क्विंटल) के लिए सलाह: ${data.holding_days} दिन स्टोर में रोकें। आज बेचने पर ${formatINR(data.sell_today_net)} मिलेंगे, जबकि रोककर बेचने पर लगभग ${formatINR(data.hold_net)} (+${formatINR(data.net_difference)} अधिक) मिल सकते हैं।`
            : `Advice for ${qty} Qtl ${cropName}: Hold for ${data.holding_days} days. Selling today nets ${formatINR(data.sell_today_net)}, while holding nets about ${formatINR(data.hold_net)} (+${formatINR(data.net_difference)} extra after rent & shrinkage).`;
        } else {
          msg = isHi
            ? `${cropName} (${qty} क्विंटल) के लिए सलाह: आज ही बेचें। आज शुद्ध कमाई ${formatINR(data.sell_today_net)} है (${data.verdict_reason === 'perishable_risk' ? 'जल्दी खराब होने का खतरा है' : 'किराया और घटत के बाद रोकना घाटे का सौदा है'})।`
            : `Advice for ${qty} Qtl ${cropName}: Sell today for ${formatINR(data.sell_today_net)} (${data.verdict_reason === 'perishable_risk' ? 'high spoilage risk if held' : 'holding loses money after rent & shrinkage'}).`;
        }
        state.selectedCropId = crop.id;
        state.selectedQty = qty;
        populateConfigDropdowns();
        updateContextDisplays();

        appendAiMessage('bot', msg, {
          lang: replyLang,
          speak: true,
          actions: [
            {
              label: isHi ? 'स्टोरेज कैलकुलेटर खोलें' : 'Open Storage Calculator',
              primary: true,
              onClick: () => {
                closeAssistant();
                switchView('storage');
              },
            },
          ],
        });
        return;
      }

      if (isRateIntent && state.config) {
        const crop = detectCropInText(text);
        const qty = detectQtyInText(text);
        const data = await apiFetch(
          `/api/compare?crop_id=${encodeURIComponent(crop.id)}&qty=${encodeURIComponent(qty)}&transport=${encodeURIComponent(state.selectedTransport)}`
        );
        removeAiTyping();

        const best = data.best_mandi;
        const cropName = isHi ? crop.name_hi : crop.name_en;
        const bestName = isHi ? best.name_hi : best.name_en;
        const msg = isHi
          ? `आज ${cropName} का सबसे अच्छा भाव ${bestName} में ₹${Math.round(best.modal_price_qtl)} प्रति क्विंटल है। ${qty} क्विंटल पर किराया व शुल्क घटाकर आपकी शुद्ध कमाई ${formatINR(best.net_take_home)} होगी।`
          : `Today's best rate for ${cropName} is ₹${Math.round(best.modal_price_qtl)} per quintal at ${bestName}. For ${qty} Qtl, your true net take-home after transport and mandi fees is ${formatINR(best.net_take_home)}.`;

        state.selectedCropId = crop.id;
        state.selectedMandiId = best.mandi_id;
        state.selectedQty = qty;
        populateConfigDropdowns();
        updateContextDisplays();

        appendAiMessage('bot', msg, {
          lang: replyLang,
          speak: true,
          actions: [
            {
              label: isHi ? 'भाव तुलना खोलें' : 'Open Rate Comparison',
              onClick: () => {
                closeAssistant();
                switchView('compare');
              },
            },
            {
              label: isHi ? 'इस मंडी में स्लॉट बुक करें' : 'Book This Mandi Slot',
              primary: true,
              onClick: () =>
                handleAiUserMessage(
                  isHi
                    ? `मेरा ${cropName} ${qty} क्विंटल का स्लॉट ${bestName} में बुक करो`
                    : `Book my ${qty} Qtl ${crop.name_en} slot at ${best.name_en}`
                ),
            },
          ],
        });
        return;
      }

      removeAiTyping();
      const kbReply = getAgriKnowledgeReply(text, replyLang);
      if (kbReply) {
        appendAiMessage('bot', kbReply, { lang: replyLang, speak: true });
        return;
      }

      const fallback = isHi
        ? 'मैं कृषि, मिट्टी, खाद, सिंचाई, रोग बचाव, मंडी भाव, स्टोरेज और स्लॉट बुकिंग में मदद कर सकता हूँ। उदाहरण के लिए पूछें: "आज गेहूं का भाव क्या है?" या "मेरा टमाटर का स्लॉट बुक करो"।'
        : 'I can help with crop rates, mandi comparisons, sell-vs-store advice, direct slot booking, and farming topics like soil, fertilizer, irrigation, pests, and government schemes. Try asking "What is the wheat rate today?" or "Book my slot for tomato".';
      appendAiMessage('bot', fallback, { lang: replyLang, speak: true });
    } catch (err) {
      removeAiTyping();
      appendAiMessage(
        'bot',
        isHi
          ? `माफ करें, जानकारी लाने में समस्या आई: ${err.message}`
          : `Sorry, I ran into an error: ${err.message}`,
        { lang: replyLang, speak: false }
      );
    }
  }

  function stopListening() {
    if (state.aiRecognition && state.aiListening) {
      try {
        state.aiRecognition.stop();
      } catch {
        // ignore stop errors
      }
    }
    state.aiListening = false;
    $('ai-mic-btn')?.classList.remove('listening');
    if ($('ai-input')) $('ai-input').placeholder = t('aiInputPlaceholder');
  }

  function toggleListening() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      showToast(t('aiMicUnsupported'), true);
      return;
    }

    if (state.aiListening) {
      stopListening();
      return;
    }

    if ('speechSynthesis' in window) window.speechSynthesis.cancel();

    const recognition = new SpeechRec();
    recognition.lang = state.lang === 'hi' ? 'hi-IN' : 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    state.aiRecognition = recognition;
    state.aiListening = true;
    $('ai-mic-btn').classList.add('listening');
    $('ai-input').placeholder = t('aiListeningPlaceholder');

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      stopListening();
      if (transcript.trim()) {
        handleAiUserMessage(transcript);
      }
    };

    recognition.onerror = () => {
      stopListening();
      showToast(t('aiMicError'), true);
    };

    recognition.onend = () => {
      stopListening();
    };

    try {
      recognition.start();
    } catch {
      stopListening();
      showToast(t('aiMicError'), true);
    }
  }

  /* ==================== EVENT BINDING & INIT ==================== */
  function bindEvents() {
    $('brand-home-btn').addEventListener('click', () => switchView('home'));

    $('profile-auth-btn').addEventListener('click', openClerkAuth);
    $('rail-passes-btn').addEventListener('click', openPassesDrawer);
    $('passes-drawer-close-btn').addEventListener('click', closePassesDrawer);
    $('passes-drawer-backdrop').addEventListener('click', closePassesDrawer);
    $('passes-drawer-book-btn').addEventListener('click', () => {
      closePassesDrawer();
      switchView('slot');
    });

    $('open-demo-btn').addEventListener('click', openDemoModal);
    $('demo-close-btn').addEventListener('click', closeDemoModal);
    $('demo-backdrop').addEventListener('click', closeDemoModal);
    $('demo-play-btn').addEventListener('click', toggleDemoPlay);
    $('demo-prev-btn').addEventListener('click', () => {
      const scenes = DEMO_SCENES[state.demoLang] || DEMO_SCENES.en;
      state.demoStep = (state.demoStep - 1 + scenes.length) % scenes.length;
      renderDemoScene(true);
    });
    $('demo-next-btn').addEventListener('click', () => {
      const scenes = DEMO_SCENES[state.demoLang] || DEMO_SCENES.en;
      state.demoStep = (state.demoStep + 1) % scenes.length;
      renderDemoScene(true);
    });
    $('demo-narrate-btn').addEventListener('click', () => {
      state.demoNarrate = !state.demoNarrate;
      if (!state.demoNarrate && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      renderDemoScene(false);
    });
    $('demo-try-btn').addEventListener('click', () => {
      const scenes = DEMO_SCENES[state.demoLang] || DEMO_SCENES.en;
      const target = scenes[state.demoStep]?.target || 'home';
      closeDemoModal();
      if (target === 'assistant') {
        openAssistant();
      } else {
        switchView(target);
      }
    });
    document.querySelectorAll('[data-demo-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopDemoTimer();
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        state.demoLang = btn.getAttribute('data-demo-lang');
        state.demoStep = 0;
        renderDemoScene(false);
        tryLoadDemoVideo();
      });
    });

    $('open-assistant-btn').addEventListener('click', openAssistant);
    $('ai-close-btn').addEventListener('click', closeAssistant);
    $('ai-drawer-backdrop').addEventListener('click', closeAssistant);
    $('ai-voice-toggle-btn').addEventListener('click', toggleVoiceOutput);
    $('ai-mic-btn').addEventListener('click', toggleListening);
    $('ai-lang-btn').addEventListener('click', () => {
      state.lang = state.lang === 'en' ? 'hi' : 'en';
      applyTranslations();
    });
    $('ai-clear-btn').addEventListener('click', () => {
      state.aiHasUserMessage = false;
      $('ai-messages').innerHTML = '';
      appendAiMessage('bot', t('aiWelcome'), { lang: state.lang, stream: false });
    });
    $('ai-composer').addEventListener('submit', (e) => {
      e.preventDefault();
      handleAiUserMessage($('ai-input').value);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (state.demoOpen) closeDemoModal();
        else if (state.aiOpen) closeAssistant();
        else if (state.passesDrawerOpen) closePassesDrawer();
      }
    });

    document.querySelectorAll('[data-back-home]').forEach((btn) => {
      btn.addEventListener('click', () => switchView('home'));
    });

    document.querySelectorAll('.tool-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        const nav = card.getAttribute('data-nav');
        if (nav && e.target.tagName !== 'BUTTON') switchView(nav);
      });
    });

    document.querySelectorAll('[data-open-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        switchView(btn.getAttribute('data-open-view'));
      });
    });

    $('lang-toggle-btn').addEventListener('click', () => {
      state.lang = state.lang === 'en' ? 'hi' : 'en';
      applyTranslations();
    });

    $('slot-mandi-select').addEventListener('change', (e) => {
      state.selectedMandiId = e.target.value;
      updateContextDisplays();
      loadSlots();
    });

    $('slot-crop-select').addEventListener('change', (e) => {
      state.selectedCropId = e.target.value;
      populateConfigDropdowns();
      updateContextDisplays();
    });

    $('slot-qty-input').addEventListener('input', (e) => {
      const val = Number(e.target.value);
      if (Number.isFinite(val) && val > 0 && val <= 2000) {
        state.selectedQty = val;
        updateContextDisplays();
      }
    });

    $('slot-date-select').addEventListener('change', (e) => {
      state.selectedDate = e.target.value;
      loadSlots();
    });

    $('switch-quieter-slot-btn').addEventListener('click', () => {
      if (state.slotsData?.recommended_slot_id) {
        state.selectedSlotId = state.slotsData.recommended_slot_id;
        renderSlots();
      }
    });

    $('toggle-my-passes-btn').addEventListener('click', () => {
      $('my-passes-panel').classList.toggle('hidden');
      syncBookingsUI();
    });

    $('close-passes-btn').addEventListener('click', () => {
      $('my-passes-panel').classList.add('hidden');
    });

    $('booking-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const errBox = $('booking-form-error');
      errBox.classList.add('hidden');

      const farmerName = $('farmer-name-input').value.trim();
      const phoneDigits = $('farmer-phone-input').value.replace(/\D/g, '');
      const qty = Number($('slot-qty-input').value);

      if (!Number.isFinite(qty) || qty <= 0 || qty > 2000) {
        errBox.textContent = t('errQty');
        errBox.classList.remove('hidden');
        return;
      }
      if (farmerName.length < 2) {
        errBox.textContent = t('errName');
        errBox.classList.remove('hidden');
        return;
      }
      if (phoneDigits.length !== 10) {
        errBox.textContent = t('errPhone');
        errBox.classList.remove('hidden');
        return;
      }
      if (!state.selectedSlotId) {
        errBox.textContent = t('errSlotSelect');
        errBox.classList.remove('hidden');
        return;
      }

      const submitBtn = $('confirm-booking-btn');
      submitBtn.disabled = true;
      try {
        await executeBooking(
          state.selectedMandiId,
          state.selectedCropId,
          qty,
          state.selectedDate,
          state.selectedSlotId,
          farmerName,
          phoneDigits
        );
      } catch (err) {
        errBox.textContent = err.message;
        errBox.classList.remove('hidden');
      } finally {
        submitBtn.disabled = false;
      }
    });

    $('close-modal-btn').addEventListener('click', closeGatePassModal);
    $('done-modal-btn').addEventListener('click', closeGatePassModal);
    $('gate-pass-modal').addEventListener('click', (e) => {
      if (e.target === $('gate-pass-modal')) closeGatePassModal();
    });

    $('copy-pass-btn').addEventListener('click', async () => {
      const b = state.activeModalBooking;
      if (!b) return;
      const summary = `KisanMandi Gate Pass ${b.booking_id} | ${b.mandi_name_en} | ${b.crop_name_en} ${b.qty_qtl} Qtl | ${b.arrival_date} ${b.slot_label_en} | ${b.gate_lane}`;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(summary);
          showToast(t('toastPassCopied'));
          return;
        }
        const ta = document.createElement('textarea');
        ta.value = summary;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        showToast(t('toastPassCopied'));
      } catch {
        showToast(t('toastCopyFailed'), true);
      }
    });

    $('compare-qty-input').addEventListener('input', (e) => {
      const val = Number(e.target.value);
      if (Number.isFinite(val) && val > 0 && val <= 2000) {
        state.selectedQty = val;
        updateContextDisplays();
        loadCompare();
      }
    });

    $('compare-book-best-btn').addEventListener('click', () => {
      if (state.compareData?.best_mandi) {
        state.selectedMandiId = state.compareData.best_mandi.mandi_id;
        populateConfigDropdowns();
        updateContextDisplays();
      }
      switchView('slot');
    });

    $('toggle-compare-breakdown').addEventListener('click', () => {
      const panel = $('compare-breakdown-panel');
      const isHidden = panel.classList.toggle('hidden');
      $('toggle-compare-breakdown').setAttribute('aria-expanded', String(!isHidden));
      $('toggle-compare-breakdown').querySelector('span').textContent = isHidden
        ? t('seeCompareBreakdown')
        : t('hideCompareBreakdown');
      if (!isHidden && state.compareData) {
        renderCompareChart(state.compareData.mandis);
      }
    });

    $('storage-crop-select').addEventListener('change', (e) => {
      state.selectedCropId = e.target.value;
      populateConfigDropdowns();
      updateContextDisplays();
      loadStorageEval();
    });

    $('storage-qty-input').addEventListener('input', (e) => {
      const val = Number(e.target.value);
      if (Number.isFinite(val) && val > 0 && val <= 2000) {
        state.selectedQty = val;
        updateContextDisplays();
        loadStorageEval();
      }
    });

    $('storage-days-slider').addEventListener('input', (e) => {
      state.holdingDays = Number(e.target.value);
      $('storage-days-val').textContent = `${state.holdingDays} ${t('daysUnit')}`;
      loadStorageEval();
    });

    $('storage-price-slider').addEventListener('input', (e) => {
      state.expectedPriceChange = Number(e.target.value);
      $('storage-price-val').textContent = `${state.expectedPriceChange >= 0 ? '+' : ''}${state.expectedPriceChange}%`;
      loadStorageEval();
    });

    $('toggle-storage-details').addEventListener('click', () => {
      const panel = $('storage-details-panel');
      const isHidden = panel.classList.toggle('hidden');
      $('toggle-storage-details').setAttribute('aria-expanded', String(!isHidden));
      $('toggle-storage-details').querySelector('span').textContent = isHidden
        ? t('adjustStorageDetails')
        : t('hideStorageDetails');
    });

    $('storage-facility-select').addEventListener('change', (e) => {
      state.selectedStorageId = e.target.value;
      state.rentOverride = null;
      loadStorageEval();
    });

    $('storage-rent-input').addEventListener('input', (e) => {
      const val = Number(e.target.value);
      if (Number.isFinite(val) && val >= 0 && val <= 500) {
        state.rentOverride = val;
        loadStorageEval();
      }
    });

    $('storage-book-today-btn').addEventListener('click', () => {
      if (state.config?.dates?.length > 0) {
        state.selectedDate = state.config.dates[0].date;
      }
      populateConfigDropdowns();
      switchView('slot');
    });
  }

  async function init() {
    document.body.classList.add('is-home-view');
    state.bookings = [];
    loadVoices();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    bindEvents();
    syncBookingsUI();
    // Start hero typewriter immediately instead of waiting on /api/config
    startHeroTypewriter();
    initClerk();
    try {
      const cfg = await apiFetch('/api/config');
      state.config = cfg;
      if (cfg.dates.length > 0) state.selectedDate = cfg.dates[0].date;
      if (cfg.mandis.length > 0) state.selectedMandiId = cfg.mandis[0].id;
      if (cfg.crops.length > 0) state.selectedCropId = cfg.crops[0].id;
      if (cfg.storages.length > 0) state.selectedStorageId = cfg.storages[0].id;

      populateConfigDropdowns();
      updateContextDisplays();
    } catch (err) {
      showToast(err.message || 'Unable to connect to backend.', true);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();