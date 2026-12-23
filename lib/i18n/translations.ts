// Translation dictionaries for Haz-Track.
//
// Scope decision (see README "What this is / isn't"): two languages are
// implemented and fully tested — English and Hindi. Adding a third
// (Kannada is the obvious next one, given the fixture data is modeled on
// Bengaluru agencies) is a translation-only change: add a key block below
// and a <option> in LanguageSwitcher, no logic changes required. Not done
// here because an untested, half-translated third language is worse than
// an honest two, per this project's stated priorities.
//
// Every key below MUST exist, non-empty, in every language. This is
// enforced by lib/i18n/translations.test.ts, not just by convention —
// a missing key is exactly the kind of bug that's invisible until a real
// user hits it, so it's covered by a real test rather than left to
// manual review.

export type Language = "en" | "hi";

export const LANGUAGES: { code: Language; label: string; nativeLabel: string }[] = [
  { code: "en", label: "English", nativeLabel: "English" },
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी" },
];

export const DEFAULT_LANGUAGE: Language = "en";

export type TranslationKey = keyof typeof translations.en;

export const translations = {
  en: {
    appName: "Haz-Track",
    appTagline:
      'Report a road hazard before it causes a crash. Every "closed" status can be disputed by anyone — and every dispute stays permanently, publicly attached to the responsible agency, instead of disappearing when a ticket is reopened quietly.',
    navDashboard: "Dashboard",
    navReportHazard: "Report a hazard",
    navReportNearMiss: "Report a near-miss",
    navLeaderboard: "Agency leaderboard",
    navMap: "Map view",
    navMyReports: "My reports",
    navSettings: "Settings",

    dashboardAccountabilityHeading: "Agency accountability — the core mechanism",
    dashboardNoDisputes: "No agency currently has a disputed closure.",
    dashboardReportsCountSuffix: "reports",
    dashboardReportCountSuffixSingular: "report",
    dashboardReopenedTwicePlus: "reopened 2+ times",
    dashboardTotalDisputed: "total disputed closures",
    dashboardAllReports: "All reports",

    statusAll: "All",
    statusReported: "Reported",
    statusAssigned: "Assigned",
    statusFixSubmitted: "Fix submitted",
    statusClosed: "Closed",
    statusReopened: "Reopened",

    categoryMissingFootpath: "Missing footpath",
    categoryBlockedCrossing: "Blocked crossing",
    categoryNoStreetlight: "No streetlight",
    categoryDamagedRoad: "Damaged road",
    categoryMissingSignage: "Missing signage",

    formCategory: "Category",
    formDescription: "Description",
    formLocationLabel: "Location",
    formUseMyGps: "Use my GPS location",
    formPhoto: "Photo",
    formSubmit: "Submit report",
    formSubmitting: "Submitting…",
    formRequired: "required",

    reportDetailHistory: "History",
    reportDetailAssign: "Assign",
    reportDetailSubmitFix: "Submit fix",
    reportDetailVerifyClose: "Verify & close",
    reportDetailDispute: "Dispute this closure",
    reportDetailDisputeReason: "Why are you reopening this?",
    reportDetailReopenWarning:
      "This report has been reopened before. That count is permanent and public — it never resets, even after this closure.",
    reportDetailCorroborated: "Verified — multiple reports",
    reportDetailUnconfirmed: "Reported — unconfirmed",
    reportDetailCorroborationNote:
      "Reported independently by more than one person. This is a soft signal, not proof — see README for its limits.",

    nearMissHeading: "Report a near-miss",
    nearMissIntro:
      "Nothing hit you, but something almost did. There's no photo to prove this and no fix to track — the value is in the pattern across many reports, not any single one.",
    nearMissManeuverType: "What happened",
    nearMissOtherVehicleType: "Other vehicle type (if known)",
    nearMissManeuverCloseOvertake: "Unsafe overtake / too close",
    nearMissManeuverNoSpace: "No space given at a junction",
    nearMissManeuverRanCrossing: "Ran a crossing while I was in it",
    nearMissManeuverOther: "Other",
    nearMissOtherDescription: "What happened?",
    nearMissVehicleTwoWheeler: "Two-wheeler",
    nearMissVehicleCar: "Car",
    nearMissVehicleBus: "Bus",
    nearMissVehicleTruck: "Truck",
    nearMissVehicleAuto: "Auto-rickshaw",
    nearMissVehicleUnknown: "Unknown",
    nearMissSubmit: "Submit",
    nearMissSubmitting: "Submitting…",
    nearMissRecentHeading: "Recently logged near-misses",

    leaderboardHeading: "Agency accountability leaderboard",
    leaderboardIntro:
      "Sorted by total disputed closures — agencies whose fixes keep getting reopened appear first, not agencies with the most reports overall.",
    leaderboardColTotalReports: "Total reports",
    leaderboardColReopenedTwicePlus: "Reopened 2+ times",
    leaderboardColTotalDisputed: "Total disputed closures",

    mapHeading: "Hazard map",
    mapIntro: "Unresolved and repeatedly-reopened reports, clustered by location.",
    mapLegendReopened: "Reopened / disputed",
    mapLegendInProgress: "In progress",
    mapLegendResolved: "Resolved",
    mapLegendUnconfirmed: "Reported, unconfirmed",
    mapLegendNearMiss: "Near-miss",
    mapViewReportsOnList: "reports in view",
    mapViewReport: "View report →",

    myReportsHeading: "My reports",
    myReportsEmpty: "You haven't submitted any reports yet.",
    myReportsEmptyCta: "Report a hazard",
    myReportsIdentityNote:
      "This is everything reported from this browser — there are no real accounts in this prototype (see README), so it's tracked by an anonymous id stored only on this device, not by who you are.",
    myReportsHazardsHeading: "Hazard reports",
    myReportsNearMissesHeading: "Near-misses",

    settingsHeading: "Settings",
    settingsLanguage: "Language",
    settingsLanguageNote:
      "This prototype only persists your language choice in this browser — it isn't tied to an account, because this prototype has no accounts (see README).",
    settingsDataHeading: "Demo data",
    settingsResetData: "Reset demo data",
    settingsResetDataNote:
      "Wipes anything you've submitted and restores the original seed reports and near-misses — useful for a clean re-run, not a real admin tool (there's no auth gate on this at all; see README).",
    settingsResetDataConfirm: "Reset everything back to the seed data? This can't be undone.",
    settingsResetDataDone: "Done — demo data reset.",
    settingsAboutHeading: "About",
    settingsAboutVersion: "Prototype build — Online Road Safety Hackathon 2027",
    settingsViewOnGithub: "View on GitHub",

    languageSwitcherLabel: "Language",

    navBackToDashboard: "← Back to dashboard",
  },
  hi: {
    appName: "हैज़-ट्रैक",
    appTagline:
      "सड़क के किसी खतरे की सूचना दुर्घटना होने से पहले दें। किसी भी \"बंद\" स्थिति को कोई भी चुनौती दे सकता है — और हर विवाद स्थायी रूप से, सार्वजनिक रूप से संबंधित एजेंसी से जुड़ा रहता है, न कि टिकट के चुपचाप दोबारा खुलने पर गायब हो जाता है।",
    navDashboard: "डैशबोर्ड",
    navReportHazard: "खतरे की सूचना दें",
    navReportNearMiss: "नज़दीकी दुर्घटना की सूचना दें",
    navLeaderboard: "एजेंसी लीडरबोर्ड",
    navMap: "मानचित्र दृश्य",
    navMyReports: "मेरी रिपोर्टें",
    navSettings: "सेटिंग्स",

    dashboardAccountabilityHeading: "एजेंसी जवाबदेही — मुख्य तंत्र",
    dashboardNoDisputes: "फ़िलहाल किसी भी एजेंसी पर कोई विवादित समाधान नहीं है।",
    dashboardReportsCountSuffix: "रिपोर्टें",
    dashboardReportCountSuffixSingular: "रिपोर्ट",
    dashboardReopenedTwicePlus: "2 या अधिक बार दोबारा खोली गईं",
    dashboardTotalDisputed: "कुल विवादित समाधान",
    dashboardAllReports: "सभी रिपोर्टें",

    statusAll: "सभी",
    statusReported: "रिपोर्ट की गई",
    statusAssigned: "सौंपी गई",
    statusFixSubmitted: "समाधान प्रस्तुत",
    statusClosed: "बंद",
    statusReopened: "दोबारा खोली गई",

    categoryMissingFootpath: "फुटपाथ गायब",
    categoryBlockedCrossing: "अवरुद्ध क्रॉसिंग",
    categoryNoStreetlight: "स्ट्रीटलाइट नहीं",
    categoryDamagedRoad: "क्षतिग्रस्त सड़क",
    categoryMissingSignage: "संकेत चिन्ह गायब",

    formCategory: "श्रेणी",
    formDescription: "विवरण",
    formLocationLabel: "स्थान",
    formUseMyGps: "मेरी जीपीएस लोकेशन का उपयोग करें",
    formPhoto: "फ़ोटो",
    formSubmit: "रिपोर्ट सबमिट करें",
    formSubmitting: "सबमिट हो रहा है…",
    formRequired: "आवश्यक",

    reportDetailHistory: "इतिहास",
    reportDetailAssign: "सौंपें",
    reportDetailSubmitFix: "समाधान सबमिट करें",
    reportDetailVerifyClose: "सत्यापित करें और बंद करें",
    reportDetailDispute: "इस समाधान को चुनौती दें",
    reportDetailDisputeReason: "आप इसे दोबारा क्यों खोल रहे हैं?",
    reportDetailReopenWarning:
      "यह रिपोर्ट पहले भी दोबारा खोली जा चुकी है। यह संख्या स्थायी और सार्वजनिक है — इस बंद होने के बाद भी यह कभी शून्य नहीं होती।",
    reportDetailCorroborated: "सत्यापित — कई रिपोर्टें",
    reportDetailUnconfirmed: "रिपोर्ट की गई — अपुष्ट",
    reportDetailCorroborationNote:
      "एक से अधिक व्यक्तियों द्वारा स्वतंत्र रूप से रिपोर्ट की गई। यह एक सांकेतिक संकेत है, प्रमाण नहीं — इसकी सीमाओं के लिए README देखें।",

    nearMissHeading: "नज़दीकी दुर्घटना की सूचना दें",
    nearMissIntro:
      "आपको कुछ लगा नहीं, लेकिन लगभग लग सकता था। इसका कोई फ़ोटो प्रमाण नहीं है और कोई समाधान ट्रैक नहीं होता — इसका मूल्य किसी एक रिपोर्ट में नहीं, बल्कि कई रिपोर्टों के पैटर्न में है।",
    nearMissManeuverType: "क्या हुआ",
    nearMissOtherVehicleType: "दूसरा वाहन प्रकार (यदि ज्ञात हो)",
    nearMissManeuverCloseOvertake: "असुरक्षित ओवरटेक / बहुत पास से",
    nearMissManeuverNoSpace: "चौराहे पर जगह नहीं दी गई",
    nearMissManeuverRanCrossing: "मेरे क्रॉसिंग में होते हुए भी निकल गया",
    nearMissManeuverOther: "अन्य",
    nearMissOtherDescription: "क्या हुआ?",
    nearMissVehicleTwoWheeler: "दोपहिया",
    nearMissVehicleCar: "कार",
    nearMissVehicleBus: "बस",
    nearMissVehicleTruck: "ट्रक",
    nearMissVehicleAuto: "ऑटो-रिक्शा",
    nearMissVehicleUnknown: "अज्ञात",
    nearMissSubmit: "सबमिट करें",
    nearMissSubmitting: "सबमिट हो रहा है…",
    nearMissRecentHeading: "हाल ही में दर्ज नज़दीकी दुर्घटनाएँ",

    leaderboardHeading: "एजेंसी जवाबदेही लीडरबोर्ड",
    leaderboardIntro:
      "कुल विवादित समाधानों के अनुसार क्रमबद्ध — जिन एजेंसियों के समाधान बार-बार दोबारा खोले जाते हैं वे सबसे ऊपर दिखाई देती हैं, न कि सबसे अधिक रिपोर्ट वाली एजेंसियां।",
    leaderboardColTotalReports: "कुल रिपोर्टें",
    leaderboardColReopenedTwicePlus: "2 या अधिक बार दोबारा खोली गईं",
    leaderboardColTotalDisputed: "कुल विवादित समाधान",

    mapHeading: "खतरा मानचित्र",
    mapIntro: "अनसुलझी और बार-बार दोबारा खोली गई रिपोर्टें, स्थान के अनुसार समूहित।",
    mapLegendReopened: "दोबारा खोली गई / विवादित",
    mapLegendInProgress: "प्रगति में",
    mapLegendResolved: "समाधान हो गया",
    mapLegendUnconfirmed: "रिपोर्ट की गई, अपुष्ट",
    mapLegendNearMiss: "नज़दीकी दुर्घटना",
    mapViewReportsOnList: "रिपोर्टें दृश्य में",
    mapViewReport: "रिपोर्ट देखें →",

    myReportsHeading: "मेरी रिपोर्टें",
    myReportsEmpty: "आपने अभी तक कोई रिपोर्ट सबमिट नहीं की है।",
    myReportsEmptyCta: "खतरे की सूचना दें",
    myReportsIdentityNote:
      "यह इस ब्राउज़र से भेजी गई हर रिपोर्ट है — इस प्रोटोटाइप में कोई असली खाता नहीं है (README देखें), इसलिए इसे इस डिवाइस पर सहेजी गई एक अनाम आईडी से ट्रैक किया जाता है, न कि आपकी पहचान से।",
    myReportsHazardsHeading: "खतरे की रिपोर्टें",
    myReportsNearMissesHeading: "नज़दीकी दुर्घटनाएँ",

    settingsHeading: "सेटिंग्स",
    settingsLanguage: "भाषा",
    settingsLanguageNote:
      "यह प्रोटोटाइप आपकी भाषा की पसंद केवल इसी ब्राउज़र में सहेजता है — यह किसी खाते से जुड़ा नहीं है, क्योंकि इस प्रोटोटाइप में कोई खाता नहीं है (README देखें)।",
    settingsDataHeading: "डेमो डेटा",
    settingsResetData: "डेमो डेटा रीसेट करें",
    settingsResetDataNote:
      "आपके द्वारा सबमिट किया गया सब कुछ मिटा देता है और मूल सीड रिपोर्टें व नज़दीकी दुर्घटनाएँ वापस ला देता है — एक साफ़ पुनः-प्रयास के लिए उपयोगी, कोई असली एडमिन टूल नहीं (इस पर कोई सुरक्षा जाँच नहीं है; README देखें)।",
    settingsResetDataConfirm: "सब कुछ वापस सीड डेटा पर रीसेट करें? इसे पूर्ववत नहीं किया जा सकता।",
    settingsResetDataDone: "पूर्ण — डेमो डेटा रीसेट हो गया।",
    settingsAboutHeading: "परिचय",
    settingsAboutVersion: "प्रोटोटाइप बिल्ड — ऑनलाइन रोड सेफ्टी हैकथॉन 2027",
    settingsViewOnGithub: "GitHub पर देखें",

    languageSwitcherLabel: "भाषा",

    navBackToDashboard: "← डैशबोर्ड पर वापस जाएँ",
  },
} as const satisfies Record<Language, Record<string, string>>;
