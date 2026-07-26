export type Language = "ar" | "fr" | "en";

export interface Dictionary {
  appName: string;
  appTagline: string;
  navGuide: string;
  navNewDoc: string;

  heroTitle: string;
  heroSubtitle: string;
  heroBullet1: string;
  heroBullet2: string;
  heroBullet3: string;

  uploadTitle: string;
  uploadDrag: string;
  uploadOr: string;
  uploadBrowse: string;
  uploadFormats: string;
  uploadExtracting: string;
  uploadError: string;
  uploadEmpty: string;

  fileLabel: string;
  changeFile: string;

  levelTitle: string;
  levelDesc: string;
  wordsHidden: string;
  wordsTotal: string;
  resetReveal: string;

  readAloud: string;
  stopReading: string;
  downloadPdf: string;
  downloadTxt: string;
  printSheet: string;
  preparingPdf: string;

  clickHint: string;

  guideTitle: string;
  guideWhatTitle: string;
  guideWhatText: string;
  guideStepsTitle: string;
  guideStep1: string;
  guideStep2: string;
  guideStep3: string;
  guideStep4: string;
  guideStep5: string;
  guideTipsTitle: string;
  guideTip1: string;
  guideTip2: string;
  guideTip3: string;
  guideTip4: string;
  guideClose: string;

  footerText: string;

  langAr: string;
  langFr: string;
  langEn: string;
}

export const dictionaries: Record<Language, Dictionary> = {
  fr: {
    appName: "BlackoutStudy",
    appTagline: "Révisez avec la méthode du texte occulté",
    navGuide: "Guide",
    navNewDoc: "Nouveau document",

    heroTitle: "Transformez vos cours en fiches de révision intelligentes",
    heroSubtitle:
      "Importez un PDF ou un fichier Word, laissez l'appli extraire le texte, puis occultez progressivement les mots pour tester votre mémoire.",
    heroBullet1: "Extraction automatique du texte (PDF & Word)",
    heroBullet2: "Occultation réglable de 0% à 100%",
    heroBullet3: "Écoute audio, export PDF/TXT et impression",

    uploadTitle: "Importer un document",
    uploadDrag: "Glissez-déposez votre fichier ici",
    uploadOr: "ou",
    uploadBrowse: "Parcourir vos fichiers",
    uploadFormats: "Formats acceptés : PDF, DOCX, DOC",
    uploadExtracting: "Extraction du texte en cours...",
    uploadError: "Impossible de lire ce fichier. Veuillez essayer un PDF ou un fichier Word valide.",
    uploadEmpty: "Aucun texte n'a été trouvé dans ce document.",

    fileLabel: "Document",
    changeFile: "Changer de fichier",

    levelTitle: "Niveau d'occultation",
    levelDesc: "Choisissez le pourcentage de mots à masquer",
    wordsHidden: "mots masqués",
    wordsTotal: "mots au total",
    resetReveal: "Recacher les mots révélés",

    readAloud: "Écouter le texte",
    stopReading: "Arrêter la lecture",
    downloadPdf: "Télécharger en PDF",
    downloadTxt: "Télécharger en TXT",
    printSheet: "Imprimer",
    preparingPdf: "Préparation du PDF...",

    clickHint: "Astuce : cliquez sur un mot noirci pour révéler la réponse, cliquez à nouveau pour le recacher.",

    guideTitle: "Guide d'utilisation",
    guideWhatTitle: "Qu'est-ce que la méthode Blackout ?",
    guideWhatText:
      "La méthode du texte occulté (blackout) consiste à masquer certains mots-clés d'un cours pour stimuler le rappel actif. En essayant de retrouver les mots cachés avant de les révéler, votre cerveau renforce la mémorisation bien mieux qu'une simple relecture passive.",
    guideStepsTitle: "Comment utiliser l'application",
    guideStep1: "Importez votre fichier PDF ou Word grâce à la zone de dépôt.",
    guideStep2: "L'application extrait automatiquement tout le texte du document.",
    guideStep3: "Choisissez un pourcentage d'occultation (10%, 20%... 100%) pour masquer une partie des mots.",
    guideStep4: "Cliquez sur un mot noirci pour vérifier votre réponse, puis testez-vous à nouveau.",
    guideStep5: "Écoutez le texte, exportez votre fiche en PDF/TXT ou imprimez-la pour réviser hors-ligne.",
    guideTipsTitle: "Conseils pour bien réviser",
    guideTip1: "Commencez à 10-20% pour vous familiariser avec le texte.",
    guideTip2: "Augmentez progressivement le pourcentage au fil de vos révisions.",
    guideTip3: "Essayez de dire le mot à voix haute avant de le révéler.",
    guideTip4: "Répétez l'exercice à 100% pour valider une mémorisation complète.",
    guideClose: "Fermer",

    footerText: "Créé pour transformer vos documents en outils de révision efficaces.",

    langAr: "العربية",
    langFr: "Français",
    langEn: "English",
  },
  en: {
    appName: "BlackoutStudy",
    appTagline: "Study smarter with the blackout method",
    navGuide: "Guide",
    navNewDoc: "New document",

    heroTitle: "Turn your documents into smart study sheets",
    heroSubtitle:
      "Upload a PDF or Word file, let the app extract the text, then progressively black out words to test your memory.",
    heroBullet1: "Automatic text extraction (PDF & Word)",
    heroBullet2: "Adjustable blackout level from 0% to 100%",
    heroBullet3: "Text-to-speech, PDF/TXT export and printing",

    uploadTitle: "Upload a document",
    uploadDrag: "Drag & drop your file here",
    uploadOr: "or",
    uploadBrowse: "Browse your files",
    uploadFormats: "Supported formats: PDF, DOCX, DOC",
    uploadExtracting: "Extracting text...",
    uploadError: "Could not read this file. Please try a valid PDF or Word file.",
    uploadEmpty: "No text was found in this document.",

    fileLabel: "Document",
    changeFile: "Change file",

    levelTitle: "Blackout level",
    levelDesc: "Choose the percentage of words to hide",
    wordsHidden: "words hidden",
    wordsTotal: "total words",
    resetReveal: "Re-hide revealed words",

    readAloud: "Read aloud",
    stopReading: "Stop reading",
    downloadPdf: "Download PDF",
    downloadTxt: "Download TXT",
    printSheet: "Print",
    preparingPdf: "Preparing PDF...",

    clickHint: "Tip: click on a blacked-out word to reveal the answer, click again to hide it.",

    guideTitle: "User guide",
    guideWhatTitle: "What is the Blackout method?",
    guideWhatText:
      "The blackout method hides key words from a text to trigger active recall. Trying to remember the hidden words before revealing them strengthens memorization far better than simple passive re-reading.",
    guideStepsTitle: "How to use the app",
    guideStep1: "Upload your PDF or Word file using the drop zone.",
    guideStep2: "The app automatically extracts all the text from the document.",
    guideStep3: "Pick a blackout percentage (10%, 20%... 100%) to hide part of the words.",
    guideStep4: "Click a blacked-out word to check your answer, then test yourself again.",
    guideStep5: "Listen to the text, export your sheet as PDF/TXT, or print it to study offline.",
    guideTipsTitle: "Tips for effective revision",
    guideTip1: "Start at 10-20% to get familiar with the text.",
    guideTip2: "Gradually increase the percentage as you revise.",
    guideTip3: "Try saying the word out loud before revealing it.",
    guideTip4: "Repeat the exercise at 100% to confirm full memorization.",
    guideClose: "Close",

    footerText: "Built to turn your documents into effective study tools.",

    langAr: "العربية",
    langFr: "Français",
    langEn: "English",
  },
  ar: {
    appName: "بلاك آوت ستادي",
    appTagline: "راجع بطريقة إخفاء الكلمات (Blackout)",
    navGuide: "الدليل",
    navNewDoc: "مستند جديد",

    heroTitle: "حوّل مستنداتك إلى بطاقات مراجعة ذكية",
    heroSubtitle:
      "استورد ملف PDF أو Word، ودع التطبيق يستخرج النص، ثم أخفِ الكلمات تدريجيًا لاختبار ذاكرتك.",
    heroBullet1: "استخراج تلقائي للنص من PDF و Word",
    heroBullet2: "نسبة إخفاء قابلة للتعديل من 0% إلى 100%",
    heroBullet3: "قراءة صوتية للنص، تصدير PDF/TXT وطباعة",

    uploadTitle: "استيراد مستند",
    uploadDrag: "اسحب وأفلت ملفك هنا",
    uploadOr: "أو",
    uploadBrowse: "تصفح ملفاتك",
    uploadFormats: "الصيغ المدعومة: PDF, DOCX, DOC",
    uploadExtracting: "جارٍ استخراج النص...",
    uploadError: "تعذّرت قراءة هذا الملف. حاول استخدام ملف PDF أو Word صالح.",
    uploadEmpty: "لم يتم العثور على نص في هذا المستند.",

    fileLabel: "المستند",
    changeFile: "تغيير الملف",

    levelTitle: "نسبة الإخفاء",
    levelDesc: "اختر نسبة الكلمات التي تريد إخفاءها",
    wordsHidden: "كلمة مخفية",
    wordsTotal: "إجمالي الكلمات",
    resetReveal: "إعادة إخفاء الكلمات المكشوفة",

    readAloud: "استماع للنص",
    stopReading: "إيقاف القراءة",
    downloadPdf: "تحميل PDF",
    downloadTxt: "تحميل TXT",
    printSheet: "طباعة",
    preparingPdf: "جارٍ تجهيز ملف PDF...",

    clickHint: "نصيحة: اضغط على الكلمة المخفية لكشف الإجابة، واضغط مجددًا لإخفائها.",

    guideTitle: "دليل الاستخدام",
    guideWhatTitle: "ما هي طريقة Blackout؟",
    guideWhatText:
      "تعتمد طريقة إخفاء الكلمات (Blackout) على حجب بعض الكلمات المفتاحية من النص لتحفيز الاسترجاع النشط للذاكرة. محاولة تذكر الكلمة المخفية قبل كشفها يقوّي الحفظ بشكل أفضل بكثير من القراءة السلبية العادية.",
    guideStepsTitle: "كيفية استخدام التطبيق",
    guideStep1: "استورد ملف PDF أو Word عبر منطقة الإفلات.",
    guideStep2: "يقوم التطبيق تلقائيًا باستخراج كامل نص المستند.",
    guideStep3: "اختر نسبة الإخفاء (10%، 20%... 100%) لإخفاء جزء من الكلمات.",
    guideStep4: "اضغط على كلمة مخفية للتحقق من إجابتك، ثم اختبر نفسك مجددًا.",
    guideStep5: "استمع إلى النص، وصدّر بطاقتك بصيغة PDF/TXT أو اطبعها للمراجعة دون اتصال.",
    guideTipsTitle: "نصائح لمراجعة فعّالة",
    guideTip1: "ابدأ بنسبة 10-20% للتعرف على النص.",
    guideTip2: "زد النسبة تدريجيًا كلما تقدمت في المراجعة.",
    guideTip3: "حاول نطق الكلمة بصوت عالٍ قبل كشفها.",
    guideTip4: "كرر التمرين بنسبة 100% للتأكد من الحفظ الكامل.",
    guideClose: "إغلاق",

    footerText: "صُمم لتحويل مستنداتك إلى أدوات مراجعة فعّالة.",

    langAr: "العربية",
    langFr: "Français",
    langEn: "English",
  },
};

export const speechLangMap: Record<Language, string> = {
  ar: "ar-SA",
  fr: "fr-FR",
  en: "en-US",
};
