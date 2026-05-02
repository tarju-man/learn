const appNode = document.querySelector("#app");

const firebaseConfig = {
  apiKey: "AIzaSyA1Gqadyj76l4N-_11rnQpnh0F07zPgXN0",
  authDomain: "tarju-man.firebaseapp.com",
  databaseURL: "https://tarju-man-default-rtdb.firebaseio.com",
  projectId: "tarju-man",
  storageBucket: "tarju-man.firebasestorage.app",
  messagingSenderId: "424320771908",
  appId: "1:424320771908:web:43e427f06066a675e3d911",
  measurementId: "G-E8LN6E5F81",
};

const LANGUAGE_META = {
  en: {
    label: "الإنجليزية",
    native: "English",
    speech: "en-US",
    api: "en",
    accent: "#295c8a",
  },
  tr: {
    label: "التركية",
    native: "Türkçe",
    speech: "tr-TR",
    api: "tr",
    accent: "#0f6b63",
  },
};

const CURRICULUM = {
  en: {
    levels: [
      {
        id: "en-l1",
        title: "المستوى الأول",
        subtitle: "أساسيات التواصل اليومي",
        stages: [
          {
            id: "en-l1-s1",
            title: "المرحلة الأولى",
            focus: "التحيات واللطف",
            items: [
              item("en-hello", "hello", "مرحبًا", "interjection", "Hello, I am happy to meet you.", "مرحبًا، أنا سعيد بلقائك.", "تستخدم عند بداية الحديث."),
              item("en-thanks", "thanks", "شكرًا", "interjection", "Thanks for your help today.", "شكرًا لمساعدتك اليوم.", "صيغة قصيرة وشائعة للشكر."),
              item("en-please", "please", "من فضلك", "adverb", "Please open the door.", "من فضلك افتح الباب.", "تجعل الطلب أكثر تهذيبًا."),
              item("en-sorry", "sorry", "آسف", "adjective", "I am sorry for the delay.", "أنا آسف على التأخير.", "تستخدم للاعتذار أو التعاطف."),
              item("en-goodbye", "goodbye", "وداعًا", "interjection", "Goodbye, see you tomorrow.", "وداعًا، أراك غدًا.", "تقال عند نهاية اللقاء."),
            ],
          },
          {
            id: "en-l1-s2",
            title: "المرحلة الثانية",
            focus: "الأشخاص والأماكن",
            items: [
              item("en-name", "name", "اسم", "noun", "My name is Omar.", "اسمي عمر.", "كلمة مهمة للتعارف."),
              item("en-family", "family", "عائلة", "noun", "My family lives near the city.", "تعيش عائلتي قرب المدينة.", "تصف الأقارب والأهل."),
              item("en-friend", "friend", "صديق", "noun", "My friend studies English with me.", "يدرس صديقي الإنجليزية معي.", "تستخدم لشخص قريب منك."),
              item("en-home", "home", "منزل", "noun", "I go home after school.", "أذهب إلى المنزل بعد المدرسة.", "مكان السكن أو الشعور بالأمان."),
              item("en-school", "school", "مدرسة", "noun", "The school is open today.", "المدرسة مفتوحة اليوم.", "مكان التعلم."),
            ],
          },
          {
            id: "en-l1-s3",
            title: "المرحلة الثالثة",
            focus: "أشياء أساسية",
            items: [
              item("en-water", "water", "ماء", "noun", "I drink water every morning.", "أشرب الماء كل صباح.", "من أكثر الكلمات اليومية استخدامًا."),
              item("en-food", "food", "طعام", "noun", "The food is ready now.", "الطعام جاهز الآن.", "أي شيء يؤكل."),
              item("en-book", "book", "كتاب", "noun", "This book is easy to read.", "هذا الكتاب سهل القراءة.", "مصدر للقراءة والتعلم."),
              item("en-pen", "pen", "قلم", "noun", "I write with a blue pen.", "أكتب بقلم أزرق.", "أداة للكتابة."),
              item("en-phone", "phone", "هاتف", "noun", "My phone is on the table.", "هاتفي على الطاولة.", "جهاز للتواصل."),
            ],
          },
        ],
      },
      {
        id: "en-l2",
        title: "المستوى الثاني",
        subtitle: "الأفعال والوقت والمشاعر",
        stages: [
          {
            id: "en-l2-s1",
            title: "المرحلة الأولى",
            focus: "أفعال يومية",
            items: [
              item("en-go", "go", "يذهب", "verb", "We go to work early.", "نذهب إلى العمل مبكرًا.", "فعل حركة من مكان لآخر."),
              item("en-come", "come", "يأتي", "verb", "Please come here.", "من فضلك تعال إلى هنا.", "حركة باتجاه المتحدث."),
              item("en-read", "read", "يقرأ", "verb", "I read one page every night.", "أقرأ صفحة واحدة كل ليلة.", "فعل استخدام العين لفهم النص."),
              item("en-write", "write", "يكتب", "verb", "She writes a short message.", "هي تكتب رسالة قصيرة.", "فعل تكوين الكلمات."),
              item("en-listen", "listen", "يستمع", "verb", "Listen to the sentence again.", "استمع إلى الجملة مرة أخرى.", "تركيز السمع على شيء."),
            ],
          },
          {
            id: "en-l2-s2",
            title: "المرحلة الثانية",
            focus: "الوقت والروتين",
            items: [
              item("en-today", "today", "اليوم", "adverb", "Today is a good day to learn.", "اليوم يوم جيد للتعلم.", "يشير إلى اليوم الحالي."),
              item("en-tomorrow", "tomorrow", "غدًا", "adverb", "Tomorrow we will review the lesson.", "غدًا سنراجع الدرس.", "يشير إلى اليوم التالي."),
              item("en-morning", "morning", "صباح", "noun", "I study in the morning.", "أدرس في الصباح.", "الفترة الأولى من اليوم."),
              item("en-evening", "evening", "مساء", "noun", "We meet in the evening.", "نلتقي في المساء.", "الفترة الأخيرة من اليوم."),
              item("en-always", "always", "دائمًا", "adverb", "She always speaks clearly.", "هي تتحدث دائمًا بوضوح.", "يدل على تكرار مستمر."),
            ],
          },
          {
            id: "en-l2-s3",
            title: "المرحلة الثالثة",
            focus: "الحالة والمشاعر",
            items: [
              item("en-happy", "happy", "سعيد", "adjective", "He is happy with his progress.", "هو سعيد بتقدمه.", "شعور إيجابي."),
              item("en-tired", "tired", "متعب", "adjective", "I am tired after work.", "أنا متعب بعد العمل.", "حالة إرهاق."),
              item("en-hungry", "hungry", "جائع", "adjective", "The children are hungry.", "الأطفال جائعون.", "الحاجة إلى الطعام."),
              item("en-busy", "busy", "مشغول", "adjective", "The manager is busy now.", "المدير مشغول الآن.", "عدم التفرغ."),
              item("en-ready", "ready", "جاهز", "adjective", "The team is ready for the test.", "الفريق جاهز للاختبار.", "حالة الاستعداد."),
            ],
          },
        ],
      },
      {
        id: "en-l3",
        title: "المستوى الثالث",
        subtitle: "السفر والعمل والأسئلة",
        stages: [
          {
            id: "en-l3-s1",
            title: "المرحلة الأولى",
            focus: "السفر",
            items: [
              item("en-ticket", "ticket", "تذكرة", "noun", "I bought a ticket online.", "اشتريت تذكرة عبر الإنترنت.", "وثيقة للدخول أو السفر."),
              item("en-station", "station", "محطة", "noun", "The bus station is nearby.", "محطة الحافلات قريبة.", "مكان انطلاق المواصلات."),
              item("en-hotel", "hotel", "فندق", "noun", "The hotel room is clean.", "غرفة الفندق نظيفة.", "مكان إقامة للمسافرين."),
              item("en-airport", "airport", "مطار", "noun", "We arrived at the airport early.", "وصلنا إلى المطار مبكرًا.", "مكان سفر الطائرات."),
              item("en-passport", "passport", "جواز سفر", "noun", "Keep your passport with you.", "احتفظ بجواز سفرك معك.", "وثيقة السفر الرسمية."),
            ],
          },
          {
            id: "en-l3-s2",
            title: "المرحلة الثانية",
            focus: "العمل والإدارة",
            items: [
              item("en-meeting", "meeting", "اجتماع", "noun", "The meeting starts at nine.", "يبدأ الاجتماع في التاسعة.", "لقاء لمناقشة عمل."),
              item("en-customer", "customer", "عميل", "noun", "The customer needs a receipt.", "العميل يحتاج إلى إيصال.", "شخص يشتري خدمة أو منتجًا."),
              item("en-price", "price", "سعر", "noun", "The price is clear on the screen.", "السعر واضح على الشاشة.", "قيمة الشيء المالية."),
              item("en-receipt", "receipt", "إيصال", "noun", "Please print the receipt.", "من فضلك اطبع الإيصال.", "ورقة تثبت عملية الدفع."),
              item("en-report", "report", "تقرير", "noun", "Send the report before noon.", "أرسل التقرير قبل الظهر.", "مستند يلخص معلومات."),
            ],
          },
          {
            id: "en-l3-s3",
            title: "المرحلة الثالثة",
            focus: "أدوات السؤال",
            items: [
              item("en-where", "where", "أين", "adverb", "Where is the nearest bank?", "أين أقرب بنك؟", "للسؤال عن المكان."),
              item("en-when", "when", "متى", "adverb", "When does the lesson begin?", "متى يبدأ الدرس؟", "للسؤال عن الوقت."),
              item("en-why", "why", "لماذا", "adverb", "Why are you learning English?", "لماذا تتعلم الإنجليزية؟", "للسؤال عن السبب."),
              item("en-how", "how", "كيف", "adverb", "How do I use this word?", "كيف أستخدم هذه الكلمة؟", "للسؤال عن الطريقة."),
              item("en-which", "which", "أي", "determiner", "Which language do you prefer?", "أي لغة تفضل؟", "للاختيار بين أشياء."),
            ],
          },
        ],
      },
    ],
  },
  tr: {
    levels: [
      {
        id: "tr-l1",
        title: "المستوى الأول",
        subtitle: "أساسيات التواصل اليومي",
        stages: [
          {
            id: "tr-l1-s1",
            title: "المرحلة الأولى",
            focus: "التحيات واللطف",
            items: [
              item("tr-merhaba", "merhaba", "مرحبًا", "ünlem", "Merhaba, sizi tanıdığıma memnun oldum.", "مرحبًا، سعدت بمعرفتك.", "تحية عامة ومناسبة لمعظم المواقف."),
              item("tr-tesekkurler", "teşekkürler", "شكرًا", "ünlem", "Yardımınız için teşekkürler.", "شكرًا لمساعدتكم.", "صيغة شكر يومية."),
              item("tr-lutfen", "lütfen", "من فضلك", "zarf", "Lütfen kapıyı açın.", "من فضلك افتح الباب.", "تستخدم لجعل الطلب مهذبًا."),
              item("tr-pardon", "pardon", "عفوًا / آسف", "ünlem", "Pardon, burada oturabilir miyim?", "عفوًا، هل يمكنني الجلوس هنا؟", "للاعتذار الخفيف أو لبدء سؤال."),
              item("tr-hoscakal", "hoşça kal", "وداعًا", "ifade", "Hoşça kal, yarın görüşürüz.", "وداعًا، نراك غدًا.", "تقال لمن يبقى عند المغادرة."),
            ],
          },
          {
            id: "tr-l1-s2",
            title: "المرحلة الثانية",
            focus: "الأشخاص والأماكن",
            items: [
              item("tr-ad", "ad", "اسم", "isim", "Benim adım Omar.", "اسمي عمر.", "كلمة أساسية للتعارف."),
              item("tr-aile", "aile", "عائلة", "isim", "Ailem şehirde yaşıyor.", "تعيش عائلتي في المدينة.", "تصف الأسرة والأقارب."),
              item("tr-arkadas", "arkadaş", "صديق", "isim", "Arkadaşım Türkçe öğreniyor.", "صديقي يتعلم التركية.", "تستخدم للصديق أو الزميل."),
              item("tr-ev", "ev", "منزل", "isim", "Okuldan sonra eve gidiyorum.", "أذهب إلى المنزل بعد المدرسة.", "مكان السكن."),
              item("tr-okul", "okul", "مدرسة", "isim", "Okul bugün açık.", "المدرسة مفتوحة اليوم.", "مكان التعلم."),
            ],
          },
          {
            id: "tr-l1-s3",
            title: "المرحلة الثالثة",
            focus: "أشياء أساسية",
            items: [
              item("tr-su", "su", "ماء", "isim", "Her sabah su içiyorum.", "أشرب الماء كل صباح.", "كلمة مهمة جدًا في الحياة اليومية."),
              item("tr-yemek", "yemek", "طعام / وجبة", "isim", "Yemek şimdi hazır.", "الطعام جاهز الآن.", "تعني الطعام وقد تعني فعل الأكل حسب السياق."),
              item("tr-kitap", "kitap", "كتاب", "isim", "Bu kitabı okumak kolay.", "قراءة هذا الكتاب سهلة.", "مصدر للقراءة والتعلم."),
              item("tr-kalem", "kalem", "قلم", "isim", "Mavi kalemle yazıyorum.", "أكتب بقلم أزرق.", "أداة للكتابة."),
              item("tr-telefon", "telefon", "هاتف", "isim", "Telefonum masanın üstünde.", "هاتفي على الطاولة.", "جهاز للتواصل."),
            ],
          },
        ],
      },
      {
        id: "tr-l2",
        title: "المستوى الثاني",
        subtitle: "الأفعال والوقت والمشاعر",
        stages: [
          {
            id: "tr-l2-s1",
            title: "المرحلة الأولى",
            focus: "أفعال يومية",
            items: [
              item("tr-gitmek", "gitmek", "يذهب", "fiil", "İşe erken gidiyoruz.", "نذهب إلى العمل مبكرًا.", "فعل الحركة بعيدًا أو إلى مكان."),
              item("tr-gelmek", "gelmek", "يأتي", "fiil", "Lütfen buraya gelin.", "من فضلك تعال إلى هنا.", "فعل الحركة باتجاه المتحدث."),
              item("tr-okumak", "okumak", "يقرأ", "fiil", "Her gece bir sayfa okuyorum.", "أقرأ صفحة كل ليلة.", "فعل قراءة النص."),
              item("tr-yazmak", "yazmak", "يكتب", "fiil", "Kısa bir mesaj yazıyor.", "هو يكتب رسالة قصيرة.", "فعل تكوين الكلمات."),
              item("tr-dinlemek", "dinlemek", "يستمع", "fiil", "Cümleyi tekrar dinleyin.", "استمع إلى الجملة مرة أخرى.", "تركيز السمع على شيء."),
            ],
          },
          {
            id: "tr-l2-s2",
            title: "المرحلة الثانية",
            focus: "الوقت والروتين",
            items: [
              item("tr-bugun", "bugün", "اليوم", "zarf", "Bugün öğrenmek için iyi bir gün.", "اليوم يوم جيد للتعلم.", "يشير إلى اليوم الحالي."),
              item("tr-yarin", "yarın", "غدًا", "zarf", "Yarın dersi tekrar edeceğiz.", "غدًا سنراجع الدرس.", "يشير إلى اليوم التالي."),
              item("tr-sabah", "sabah", "صباح", "isim", "Sabah ders çalışıyorum.", "أدرس في الصباح.", "الفترة الأولى من اليوم."),
              item("tr-aksam", "akşam", "مساء", "isim", "Akşam buluşuyoruz.", "نلتقي في المساء.", "الفترة الأخيرة من اليوم."),
              item("tr-her-zaman", "her zaman", "دائمًا", "ifade", "O her zaman açık konuşur.", "هو يتحدث دائمًا بوضوح.", "تعني التكرار المستمر."),
            ],
          },
          {
            id: "tr-l2-s3",
            title: "المرحلة الثالثة",
            focus: "الحالة والمشاعر",
            items: [
              item("tr-mutlu", "mutlu", "سعيد", "sıfat", "Gelişiminden mutlu.", "هو سعيد بتقدمه.", "شعور إيجابي."),
              item("tr-yorgun", "yorgun", "متعب", "sıfat", "İşten sonra yorgunum.", "أنا متعب بعد العمل.", "حالة إرهاق."),
              item("tr-ac", "aç", "جائع", "sıfat", "Çocuklar aç.", "الأطفال جائعون.", "الحاجة إلى الطعام."),
              item("tr-mesgul", "meşgul", "مشغول", "sıfat", "Müdür şimdi meşgul.", "المدير مشغول الآن.", "عدم التفرغ."),
              item("tr-hazir", "hazır", "جاهز", "sıfat", "Takım sınav için hazır.", "الفريق جاهز للاختبار.", "حالة الاستعداد."),
            ],
          },
        ],
      },
      {
        id: "tr-l3",
        title: "المستوى الثالث",
        subtitle: "السفر والعمل والأسئلة",
        stages: [
          {
            id: "tr-l3-s1",
            title: "المرحلة الأولى",
            focus: "السفر",
            items: [
              item("tr-bilet", "bilet", "تذكرة", "isim", "İnternetten bilet aldım.", "اشتريت تذكرة من الإنترنت.", "وثيقة للدخول أو السفر."),
              item("tr-istasyon", "istasyon", "محطة", "isim", "Otobüs istasyonu yakında.", "محطة الحافلات قريبة.", "مكان انطلاق المواصلات."),
              item("tr-otel", "otel", "فندق", "isim", "Otel odası temiz.", "غرفة الفندق نظيفة.", "مكان إقامة للمسافرين."),
              item("tr-havaalani", "havaalanı", "مطار", "isim", "Havaalanına erken geldik.", "وصلنا إلى المطار مبكرًا.", "مكان سفر الطائرات."),
              item("tr-pasaport", "pasaport", "جواز سفر", "isim", "Pasaportunuzu yanınızda tutun.", "احتفظ بجواز سفرك معك.", "وثيقة السفر الرسمية."),
            ],
          },
          {
            id: "tr-l3-s2",
            title: "المرحلة الثانية",
            focus: "العمل والإدارة",
            items: [
              item("tr-toplanti", "toplantı", "اجتماع", "isim", "Toplantı saat dokuzda başlıyor.", "يبدأ الاجتماع في التاسعة.", "لقاء لمناقشة عمل."),
              item("tr-musteri", "müşteri", "عميل", "isim", "Müşteri fiş istiyor.", "العميل يريد إيصالًا.", "شخص يشتري خدمة أو منتجًا."),
              item("tr-fiyat", "fiyat", "سعر", "isim", "Fiyat ekranda açık görünüyor.", "السعر ظاهر بوضوح على الشاشة.", "قيمة الشيء المالية."),
              item("tr-fis", "fiş", "إيصال", "isim", "Lütfen fişi yazdırın.", "من فضلك اطبع الإيصال.", "ورقة تثبت عملية الدفع."),
              item("tr-rapor", "rapor", "تقرير", "isim", "Raporu öğleden önce gönderin.", "أرسل التقرير قبل الظهر.", "مستند يلخص معلومات."),
            ],
          },
          {
            id: "tr-l3-s3",
            title: "المرحلة الثالثة",
            focus: "أدوات السؤال",
            items: [
              item("tr-nerede", "nerede", "أين", "zarf", "En yakın banka nerede?", "أين أقرب بنك؟", "للسؤال عن المكان."),
              item("tr-ne-zaman", "ne zaman", "متى", "ifade", "Ders ne zaman başlıyor?", "متى يبدأ الدرس؟", "للسؤال عن الوقت."),
              item("tr-neden", "neden", "لماذا", "zarf", "Neden Türkçe öğreniyorsunuz?", "لماذا تتعلم التركية؟", "للسؤال عن السبب."),
              item("tr-nasil", "nasıl", "كيف", "zarf", "Bu kelimeyi nasıl kullanırım?", "كيف أستخدم هذه الكلمة؟", "للسؤال عن الطريقة."),
              item("tr-hangi", "hangi", "أي", "soru sıfatı", "Hangi dili tercih ediyorsunuz?", "أي لغة تفضل؟", "للاختيار بين أشياء."),
            ],
          },
        ],
      },
    ],
  },
};

const state = {
  firebase: {
    ready: false,
    mode: "local",
    database: null,
    api: null,
  },
  screen: "login",
  signupLang: "en",
  currentUser: null,
  view: "learn",
  selectedLevel: 0,
  selectedStage: 0,
  selectedSentence: 0,
  quiz: null,
  review: null,
  dictionary: {
    query: "",
    lang: "en",
    loading: false,
    error: "",
    results: [],
  },
};

const SESSION_KEY = "tarjuman_session";
const USERS_KEY = "tarjuman_users";
const TRANSLATION_CACHE_KEY = "tarjuman_translation_cache";
const translationCache = readJson(TRANSLATION_CACHE_KEY, {});

const COURSE_TOPICS = [
  "الحياة اليومية",
  "العمل والإدارة",
  "السفر والتنقل",
  "الدراسة والمعرفة",
  "التسوق والخدمات",
  "الصحة والعادات",
  "العلاقات والتواصل",
  "التقنية والإنترنت",
  "المال والأرقام",
  "الطعام والضيافة",
];

const COURSE_BANDS = [
  "مبتدئ",
  "أساسي",
  "ما قبل المتوسط",
  "متوسط",
  "متوسط أعلى",
  "متقدم",
  "متقدم عملي",
  "احترافي",
  "احترافي عال",
  "خبير",
];

const SENTENCE_POOLS = {
  en: {
    subjects: [
      ["I", "أنا", "pronoun"],
      ["You", "أنت", "pronoun"],
      ["We", "نحن", "pronoun"],
      ["They", "هم", "pronoun"],
      ["The student", "الطالب", "noun"],
      ["The teacher", "المعلم", "noun"],
      ["The manager", "المدير", "noun"],
      ["The customer", "العميل", "noun"],
      ["The team", "الفريق", "noun"],
      ["The family", "العائلة", "noun"],
      ["My friend", "صديقي", "noun"],
      ["The company", "الشركة", "noun"],
    ],
    verbs: [
      ["learn", "يتعلم", "verb"],
      ["read", "يقرأ", "verb"],
      ["write", "يكتب", "verb"],
      ["prepare", "يجهز", "verb"],
      ["visit", "يزور", "verb"],
      ["explain", "يشرح", "verb"],
      ["organize", "ينظم", "verb"],
      ["discuss", "يناقش", "verb"],
      ["compare", "يقارن", "verb"],
      ["improve", "يحسن", "verb"],
      ["design", "يصمم", "verb"],
      ["analyze", "يحلل", "verb"],
      ["recommend", "يوصي", "verb"],
      ["evaluate", "يقيم", "verb"],
      ["negotiate", "يفاوض", "verb"],
      ["summarize", "يلخص", "verb"],
      ["develop", "يطور", "verb"],
      ["achieve", "يحقق", "verb"],
    ],
    objects: [
      ["English", "الإنجليزية", "noun"],
      ["Turkish", "التركية", "noun"],
      ["a lesson", "درسًا", "noun"],
      ["the report", "التقرير", "noun"],
      ["the plan", "الخطة", "noun"],
      ["a message", "رسالة", "noun"],
      ["the schedule", "الجدول", "noun"],
      ["a solution", "حلًا", "noun"],
      ["a question", "سؤالًا", "noun"],
      ["the project", "المشروع", "noun"],
      ["the result", "النتيجة", "noun"],
      ["the system", "النظام", "noun"],
      ["a new idea", "فكرة جديدة", "noun"],
      ["the details", "التفاصيل", "noun"],
    ],
    places: [
      ["at home", "في المنزل", "place"],
      ["at school", "في المدرسة", "place"],
      ["in the office", "في المكتب", "place"],
      ["online", "عبر الإنترنت", "place"],
      ["in the meeting", "في الاجتماع", "place"],
      ["at the station", "في المحطة", "place"],
      ["at the airport", "في المطار", "place"],
      ["in the market", "في السوق", "place"],
      ["in class", "في الصف", "place"],
      ["in the city", "في المدينة", "place"],
    ],
    times: [
      ["today", "اليوم", "time"],
      ["every morning", "كل صباح", "time"],
      ["before work", "قبل العمل", "time"],
      ["after lunch", "بعد الغداء", "time"],
      ["this evening", "هذا المساء", "time"],
      ["tomorrow", "غدًا", "time"],
      ["during the week", "خلال الأسبوع", "time"],
      ["soon", "قريبًا", "time"],
      ["carefully", "بعناية", "adverb"],
      ["with confidence", "بثقة", "phrase"],
    ],
  },
  tr: {
    subjects: [
      ["Ben", "أنا", "zamir"],
      ["Sen", "أنت", "zamir"],
      ["Biz", "نحن", "zamir"],
      ["Onlar", "هم", "zamir"],
      ["Öğrenci", "الطالب", "isim"],
      ["Öğretmen", "المعلم", "isim"],
      ["Müdür", "المدير", "isim"],
      ["Müşteri", "العميل", "isim"],
      ["Takım", "الفريق", "isim"],
      ["Aile", "العائلة", "isim"],
      ["Arkadaşım", "صديقي", "isim"],
      ["Şirket", "الشركة", "isim"],
    ],
    verbs: [
      ["öğrenir", "يتعلم", "fiil"],
      ["okur", "يقرأ", "fiil"],
      ["yazar", "يكتب", "fiil"],
      ["hazırlar", "يجهز", "fiil"],
      ["ziyaret eder", "يزور", "fiil"],
      ["açıklar", "يشرح", "fiil"],
      ["düzenler", "ينظم", "fiil"],
      ["tartışır", "يناقش", "fiil"],
      ["karşılaştırır", "يقارن", "fiil"],
      ["geliştirir", "يحسن", "fiil"],
      ["tasarlar", "يصمم", "fiil"],
      ["analiz eder", "يحلل", "fiil"],
      ["önerir", "يوصي", "fiil"],
      ["değerlendirir", "يقيم", "fiil"],
      ["müzakere eder", "يفاوض", "fiil"],
      ["özetler", "يلخص", "fiil"],
      ["geliştirir", "يطور", "fiil"],
      ["başarır", "يحقق", "fiil"],
    ],
    objects: [
      ["İngilizceyi", "الإنجليزية", "isim"],
      ["Türkçeyi", "التركية", "isim"],
      ["bir dersi", "درسًا", "isim"],
      ["raporu", "التقرير", "isim"],
      ["planı", "الخطة", "isim"],
      ["bir mesajı", "رسالة", "isim"],
      ["programı", "الجدول", "isim"],
      ["bir çözümü", "حلًا", "isim"],
      ["bir soruyu", "سؤالًا", "isim"],
      ["projeyi", "المشروع", "isim"],
      ["sonucu", "النتيجة", "isim"],
      ["sistemi", "النظام", "isim"],
      ["yeni bir fikri", "فكرة جديدة", "isim"],
      ["detayları", "التفاصيل", "isim"],
    ],
    places: [
      ["evde", "في المنزل", "yer"],
      ["okulda", "في المدرسة", "yer"],
      ["ofiste", "في المكتب", "yer"],
      ["çevrim içi", "عبر الإنترنت", "yer"],
      ["toplantıda", "في الاجتماع", "yer"],
      ["istasyonda", "في المحطة", "yer"],
      ["havaalanında", "في المطار", "yer"],
      ["pazarda", "في السوق", "yer"],
      ["sınıfta", "في الصف", "yer"],
      ["şehirde", "في المدينة", "yer"],
    ],
    times: [
      ["bugün", "اليوم", "zaman"],
      ["her sabah", "كل صباح", "zaman"],
      ["işten önce", "قبل العمل", "zaman"],
      ["öğle yemeğinden sonra", "بعد الغداء", "zaman"],
      ["bu akşam", "هذا المساء", "zaman"],
      ["yarın", "غدًا", "zaman"],
      ["hafta içinde", "خلال الأسبوع", "zaman"],
      ["yakında", "قريبًا", "zaman"],
      ["dikkatle", "بعناية", "zarf"],
      ["güvenle", "بثقة", "zarf"],
    ],
  },
};

const ARABIC_VERB_FORMS = {
  "يتعلم": ["أتعلم", "تتعلم", "نتعلم", "يتعلم"],
  "يقرأ": ["أقرأ", "تقرأ", "نقرأ", "يقرأ"],
  "يكتب": ["أكتب", "تكتب", "نكتب", "يكتب"],
  "يجهز": ["أجهز", "تجهز", "نجهز", "يجهز"],
  "يزور": ["أزور", "تزور", "نزور", "يزور"],
  "يشرح": ["أشرح", "تشرح", "نشرح", "يشرح"],
  "ينظم": ["أنظم", "تنظم", "ننظم", "ينظم"],
  "يناقش": ["أناقش", "تناقش", "نناقش", "يناقش"],
  "يقارن": ["أقارن", "تقارن", "نقارن", "يقارن"],
  "يحسن": ["أحسن", "تحسن", "نحسن", "يحسن"],
  "يصمم": ["أصمم", "تصمم", "نصمم", "يصمم"],
  "يحلل": ["أحلل", "تحلل", "نحلل", "يحلل"],
  "يوصي": ["أوصي", "توصي", "نوصي", "يوصي"],
  "يقيم": ["أقيم", "تقيم", "نقيم", "يقيم"],
  "يفاوض": ["أفاوض", "تفاوض", "نفاوض", "يفاوض"],
  "يلخص": ["ألخص", "تلخص", "نلخص", "يلخص"],
  "يطور": ["أطور", "تطور", "نطور", "يطور"],
  "يحقق": ["أحقق", "تحقق", "نحقق", "يحقق"],
};

Object.assign(CURRICULUM, buildGeneratedCurriculum());

document.addEventListener("submit", handleSubmit);
document.addEventListener("click", handleClick);

init();

async function init() {
  renderBoot();
  await initFirebase();
  await restoreSession();
  render();
}

function item(id, word, ar, pos, sentence, sentenceAr, note) {
  return { id, word, ar, pos, sentence, sentenceAr, note };
}

function buildGeneratedCurriculum() {
  return {
    en: buildLanguageCourse("en"),
    tr: buildLanguageCourse("tr"),
  };
}

function buildLanguageCourse(lang) {
  const levels = Array.from({ length: 50 }, (_, levelIndex) => {
    const band = COURSE_BANDS[Math.min(COURSE_BANDS.length - 1, Math.floor(levelIndex / 5))];
    return {
      id: `${lang}-l${levelIndex + 1}`,
      title: `المستوى ${levelIndex + 1}`,
      subtitle: `${band} · من الجمل اليومية إلى التعبير الاحترافي`,
      stages: Array.from({ length: 10 }, (_, stageIndex) => {
        const topic = COURSE_TOPICS[(levelIndex + stageIndex) % COURSE_TOPICS.length];
        return {
          id: `${lang}-l${levelIndex + 1}-s${stageIndex + 1}`,
          title: `المرحلة ${stageIndex + 1}`,
          focus: topic,
          items: Array.from({ length: 10 }, (_, sentenceIndex) => {
            return buildCourseSentence(lang, levelIndex, stageIndex, sentenceIndex, topic, band);
          }),
        };
      }),
    };
  });
  return { levels };
}

function buildCourseSentence(lang, levelIndex, stageIndex, sentenceIndex, topic, band) {
  const pool = SENTENCE_POOLS[lang];
  const seed = levelIndex * 100 + stageIndex * 10 + sentenceIndex;
  const subject = cyclePick(pool.subjects, seed);
  const verb = cyclePick(pool.verbs, seed + levelIndex + 1);
  const object = cyclePick(pool.objects, seed + stageIndex + 2);
  const place = cyclePick(pool.places, seed + sentenceIndex + 3);
  const time = cyclePick(pool.times, seed + levelIndex + stageIndex + 4);
  const connectors = lang === "en"
    ? ["because practice builds confidence", "to make steady progress", "while learning new words", "so the meaning becomes clear", "before moving to the next task"]
    : ["çünkü pratik güven kazandırır", "düzenli ilerlemek için", "yeni kelimeler öğrenirken", "anlam daha net olsun diye", "sonraki göreve geçmeden önce"];
  const connectorsAr = [
    "لأن التدريب يبني الثقة",
    "لتحقيق تقدم ثابت",
    "أثناء تعلم كلمات جديدة",
    "لكي يصبح المعنى واضحًا",
    "قبل الانتقال إلى المهمة التالية",
  ];
  const connector = cyclePick(connectors, seed + 5);
  const connectorAr = cyclePick(connectorsAr, seed + 5);
  const isAdvanced = levelIndex >= 20;

  const text = lang === "en"
    ? `${subject[0]} ${verb[0]} ${object[0]} ${place[0]} ${time[0]}${isAdvanced ? ` ${connector}` : ""}.`
    : `${subject[0]} ${place[0]} ${time[0]} ${object[0]} ${verb[0]}${isAdvanced ? ` ${connector}` : ""}.`;
  const arVerb = inflectArabicVerb(subject[0], verb[1]);
  const ar = `${subject[1]} ${arVerb} ${object[1]} ${place[1]} ${time[1]}${isAdvanced ? ` ${connectorAr}` : ""}.`;
  const words = uniqueWords([subject, verb, object, place, time].map(([word, arWord, pos]) => ({ word, ar: arWord, pos })));
  const first = words[0];

  return {
    id: `${lang}-l${levelIndex + 1}-s${stageIndex + 1}-q${sentenceIndex + 1}`,
    number: sentenceIndex + 1,
    topic,
    band,
    sentence: text,
    sentenceAr: ar,
    words,
    word: first.word,
    ar: first.ar,
    pos: first.pos,
    note: `${topic} · ${band}`,
  };
}

function cyclePick(values, index) {
  return values[index % values.length];
}

function uniqueWords(words) {
  const seen = new Set();
  return words.filter((entry) => {
    const key = normalizeWord(entry.word);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function inflectArabicVerb(subjectWord, verb) {
  const forms = ARABIC_VERB_FORMS[verb];
  if (!forms) return verb;
  const normalized = normalizeWord(subjectWord);
  if (["i", "ben"].includes(normalized)) return forms[0];
  if (["you", "sen"].includes(normalized)) return forms[1];
  if (["we", "biz"].includes(normalized)) return forms[2];
  return forms[3];
}

async function initFirebase() {
  try {
    const [appMod, dbMod] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/10.12.5/firebase-database.js"),
    ]);
    const firebaseApp = appMod.initializeApp(firebaseConfig);
    state.firebase.database = dbMod.getDatabase(firebaseApp);
    state.firebase.api = dbMod;
    state.firebase.ready = true;
    state.firebase.mode = "online";
  } catch (error) {
    state.firebase.ready = false;
    state.firebase.mode = "local";
  }
}

function renderBoot() {
  appNode.className = "app-loading";
  appNode.innerHTML = `
    <div class="boot">
      <img src="./LOGO.png" alt="شعار ترجمان">
      <p>يتم تجهيز ترجمان...</p>
    </div>
  `;
}

async function restoreSession() {
  const session = readJson(SESSION_KEY, null);
  if (!session?.key) return;
  const user = await loadUserByKey(session.key);
  if (!user) return;
  state.currentUser = ensureUserShape(user);
  state.dictionary.lang = state.currentUser.language || "en";
}

async function handleSubmit(event) {
  const form = event.target.closest("form");
  if (!form) return;
  const formName = form.dataset.form;
  if (!formName) return;
  event.preventDefault();

  if (formName === "login") {
    await loginUser(new FormData(form));
  }

  if (formName === "signup") {
    await registerUser(new FormData(form));
  }

  if (formName === "dictionary") {
    await searchDictionary(new FormData(form));
  }
}

async function handleClick(event) {
  const actionTarget = event.target.closest("[data-action]");
  if (!actionTarget) return;

  const action = actionTarget.dataset.action;

  if (action === "show-signup") {
    state.screen = "signup";
    render();
  }

  if (action === "show-login") {
    state.screen = "login";
    render();
  }

  if (action === "pick-auth-language") {
    state.signupLang = actionTarget.dataset.lang || "en";
    render();
  }

  if (action === "nav") {
    state.view = actionTarget.dataset.view || "learn";
    state.quiz = null;
    render();
  }

  if (action === "logout") {
    localStorage.removeItem(SESSION_KEY);
    state.currentUser = null;
    state.screen = "login";
    state.view = "learn";
    render();
  }

  if (action === "select-stage") {
    state.selectedLevel = Number(actionTarget.dataset.level || 0);
    state.selectedStage = Number(actionTarget.dataset.stage || 0);
    state.selectedSentence = 0;
    state.quiz = null;
    render();
  }

  if (action === "select-level") {
    state.selectedLevel = Number(actionTarget.dataset.level || 0);
    state.selectedStage = 0;
    state.selectedSentence = 0;
    state.quiz = null;
    render();
  }

  if (action === "select-sentence") {
    state.selectedSentence = Number(actionTarget.dataset.sentence || 0);
    state.quiz = null;
    render();
  }

  if (action === "switch-language") {
    await switchUserLanguage(actionTarget.dataset.lang);
  }

  if (action === "speak") {
    speak(actionTarget.dataset.text || "", actionTarget.dataset.lang || activeLang());
  }

  if (action === "save-item") {
    await markItemStudied(actionTarget.dataset.itemId || getCurrentSentence()?.id);
  }

  if (action === "save-stage") {
    await markCurrentStageStudied();
  }

  if (action === "start-stage-quiz") {
    startStageQuiz();
  }

  if (action === "start-sentence-quiz") {
    startSentenceQuiz();
  }

  if (action === "prev-sentence") {
    state.selectedSentence = Math.max(0, state.selectedSentence - 1);
    render();
  }

  if (action === "next-sentence") {
    state.selectedSentence = Math.min(getCurrentStage().items.length - 1, state.selectedSentence + 1);
    render();
  }

  if (action === "answer-quiz") {
    answerQuiz(actionTarget.dataset.answer || "");
  }

  if (action === "next-quiz") {
    nextQuiz();
  }

  if (action === "finish-quiz") {
    await finishQuiz();
  }

  if (action === "start-review") {
    startReview();
  }

  if (action === "answer-review") {
    answerReview(actionTarget.dataset.answer || "");
  }

  if (action === "next-review") {
    nextReview();
  }
}

async function loginUser(formData) {
  const username = String(formData.get("username") || "").trim();
  const password = String(formData.get("password") || "");
  setAuthStatus("");

  if (!username || !password) {
    setAuthStatus("اكتب اسم المستخدم وكلمة المرور.");
    return;
  }

  const key = safeKey(username);
  const user = await loadUserByKey(key);
  if (!user) {
    setAuthStatus("لم أجد هذا المستخدم. يمكنك إنشاء حساب جديد.");
    return;
  }

  const passwordHash = await hashPassword(password);
  if (passwordHash !== user.passwordHash) {
    setAuthStatus("كلمة المرور غير صحيحة.");
    return;
  }

  state.currentUser = ensureUserShape(user);
  state.dictionary.lang = state.currentUser.language || "en";
  localStorage.setItem(SESSION_KEY, JSON.stringify({ key }));
  render();
}

async function registerUser(formData) {
  const username = String(formData.get("username") || "").trim();
  const password = String(formData.get("password") || "");
  const language = state.signupLang || "en";
  setAuthStatus("");

  if (username.length < 3) {
    setAuthStatus("اسم المستخدم يجب أن يكون 3 أحرف على الأقل.");
    return;
  }

  if (password.length < 6) {
    setAuthStatus("كلمة المرور يجب أن تكون 6 أحرف على الأقل.");
    return;
  }

  const key = safeKey(username);
  const existing = await loadUserByKey(key);
  if (existing) {
    setAuthStatus("هذا المستخدم موجود بالفعل. جرّب تسجيل الدخول.");
    return;
  }

  const user = ensureUserShape({
    key,
    username,
    language,
    passwordHash: await hashPassword(password),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    progress: {},
    studied: {},
    reviewStats: {},
  });

  state.currentUser = user;
  state.dictionary.lang = language;
  localStorage.setItem(SESSION_KEY, JSON.stringify({ key }));
  await persistUser(user);
  render();
}

function setAuthStatus(message) {
  const node = document.querySelector("[data-auth-status]");
  if (node) node.textContent = message;
}

function render() {
  if (!state.currentUser) {
    renderAuth();
    return;
  }
  renderShell();
}

function renderAuth() {
  appNode.className = "";
  const isSignup = state.screen === "signup";
  appNode.innerHTML = `
    <main class="auth-shell">
      <section class="auth-panel" aria-label="${isSignup ? "تسجيل مستخدم جديد" : "تسجيل الدخول"}">
        <img class="auth-logo" src="./LOGO.png" alt="شعار ترجمان">
        <div class="auth-card">
          <p class="eyebrow">ترجمان</p>
          <h1>${isSignup ? "إنشاء مستخدم جديد" : "تسجيل الدخول"}</h1>
          <p class="muted">${isSignup ? "اختر اللغة التي تريد تعلمها، ويمكن إضافة لغات أخرى لاحقًا." : "ادخل إلى مسارك التعليمي، وواصل من آخر مرحلة وصلت لها."}</p>
          ${isSignup ? renderSignupForm() : renderLoginForm()}
        </div>
      </section>
    </main>
  `;
  refreshIcons();
}

function renderLoginForm() {
  return `
    <form class="form-grid" data-form="login">
      <div class="field">
        <label for="login-username">اسم المستخدم</label>
        <input id="login-username" name="username" autocomplete="username" required>
      </div>
      <div class="field">
        <label for="login-password">كلمة المرور</label>
        <input id="login-password" name="password" type="password" autocomplete="current-password" required>
      </div>
      <button class="primary-btn" type="submit">${icon("log-in")} دخول</button>
      <p class="auth-switch">مستخدم جديد؟ <button class="link-btn" type="button" data-action="show-signup">إنشاء حساب</button></p>
      <p class="status-line" data-auth-status></p>
    </form>
  `;
}

function renderSignupForm() {
  return `
    <form class="form-grid" data-form="signup">
      <div class="field">
        <label for="signup-username">اسم المستخدم</label>
        <input id="signup-username" name="username" autocomplete="username" required>
      </div>
      <div class="field">
        <label for="signup-password">أنشئ كلمة مرور</label>
        <input id="signup-password" name="password" type="password" autocomplete="new-password" required>
      </div>
      <div class="field">
        <label>اللغة التي تريد تعلمها</label>
        <div class="language-grid">
          ${authLanguageButton("en")}
          ${authLanguageButton("tr")}
          <button class="language-option disabled" type="button" disabled>
            <strong>لغة جديدة</strong>
            <span>تضاف مستقبلًا</span>
          </button>
          <button class="language-option disabled" type="button" disabled>
            <strong>لغة جديدة</strong>
            <span>تضاف مستقبلًا</span>
          </button>
        </div>
      </div>
      <button class="primary-btn" type="submit">${icon("user-plus")} إنشاء الحساب</button>
      <p class="auth-switch">لديك حساب؟ <button class="link-btn" type="button" data-action="show-login">تسجيل الدخول</button></p>
      <p class="status-line" data-auth-status></p>
    </form>
  `;
}

function authLanguageButton(lang) {
  const meta = LANGUAGE_META[lang];
  const active = state.signupLang === lang ? " active" : "";
  return `
    <button class="language-option${active}" type="button" data-action="pick-auth-language" data-lang="${lang}">
      <strong>${meta.label}</strong>
      <span>${meta.native}</span>
    </button>
  `;
}

function renderShell() {
  appNode.className = "";
  appNode.innerHTML = `
    <div class="app-shell">
      <aside class="sidebar">
        <div class="brand">
          <img src="./LOGO.png" alt="شعار ترجمان">
          <strong>ترجمان</strong>
        </div>
        ${renderNav("desktop")}
        <div class="sidebar-footer">
          <span>مصادر القاموس: Wiktionary وKaikki وTDK عند توفرها.</span>
          <button class="danger-btn" type="button" data-action="logout">${icon("log-out")} خروج</button>
        </div>
      </aside>
      <main class="workspace">
        ${renderTopbar()}
        <section class="view-root">
          ${renderView()}
        </section>
      </main>
      <nav class="mobile-nav" aria-label="تنقل الهاتف">
        ${renderNavButtons()}
      </nav>
    </div>
  `;
  refreshIcons();
}

function renderTopbar() {
  const user = state.currentUser;
  const meta = LANGUAGE_META[activeLang()];
  const studied = getStudiedItems(activeLang()).length;
  const completed = getCompletedStages(activeLang()).length;
  const syncClass = state.firebase.mode === "online" ? "online" : "offline";
  const syncText = state.firebase.mode === "online" ? "Firebase متصل" : "حفظ محلي مؤقت";
  return `
    <header class="topbar">
      <div class="topbar-user">
        <div class="avatar">${escapeHtml((user.username || "ت").slice(0, 1).toUpperCase())}</div>
        <div>
          <strong>${escapeHtml(user.username)}</strong>
          <span>${meta.label} · ${meta.native}</span>
        </div>
      </div>
      <div class="topbar-actions">
        <span class="stat-pill">${icon("book-marked")} ${studied} دروس مراجعة</span>
        <span class="stat-pill">${icon("badge-check")} ${completed} مراحل</span>
        <span class="sync-pill ${syncClass}">${icon(syncClass === "online" ? "wifi" : "wifi-off")} ${syncText}</span>
      </div>
    </header>
  `;
}

function renderNav() {
  return `<nav class="nav-list" aria-label="التنقل الرئيسي">${renderNavButtons()}</nav>`;
}

function renderNavButtons() {
  const buttons = [
    ["learn", "التعلم", "book-open"],
    ["dictionary", "القاموس", "search"],
    ["review", "المراجعة", "sparkles"],
    ["profile", "الحساب", "user-round"],
  ];
  return buttons
    .map(([view, label, iconName]) => {
      const active = state.view === view ? " active" : "";
      return `<button class="nav-btn${active}" type="button" data-action="nav" data-view="${view}">${icon(iconName)} ${label}</button>`;
    })
    .join("");
}

function renderView() {
  if (state.quiz) return renderQuizView();
  if (state.view === "dictionary") return renderDictionaryView();
  if (state.view === "review") return renderReviewView();
  if (state.view === "profile") return renderProfileView();
  return renderLearnView();
}

function renderLearnView() {
  const lang = activeLang();
  const langData = CURRICULUM[lang];
  clampSelectedStage();
  const level = langData.levels[state.selectedLevel];
  const stage = level.stages[state.selectedStage];
  const sentence = stage.items[state.selectedSentence];
  const stageKey = getStageKey(lang, state.selectedLevel, state.selectedStage);
  const savedInStage = stage.items.filter((entry) => isStudied(entry.id)).length;
  const stageScore = getStageScore(lang, stageKey);
  const percent = Math.round((getStudiedItems(lang).length / flattenItems(lang).length) * 100);
  const sentenceDone = isStudied(sentence.id);

  return `
    <div class="view-title">
      <div>
        <p class="eyebrow">${LANGUAGE_META[lang].label}</p>
        <h1>${level.title}: ${escapeHtml(stage.focus)}</h1>
        <p>${level.subtitle} · ${stage.title} · الجملة ${state.selectedSentence + 1} من 10</p>
      </div>
      <div class="stage-toolbar">
        <button class="ghost-btn" type="button" data-action="save-stage">${icon("save")} حفظ جمل المرحلة</button>
        <button class="secondary-btn" type="button" data-action="start-stage-quiz">${icon("target")} اختبار المرحلة</button>
      </div>
    </div>

    <div class="panel">
      ${renderStageSelector(lang)}
    </div>

    <div class="dashboard-grid">
      <section class="lesson-focus">
        <div class="sentence-tabs">
          ${stage.items
            .map((entry, index) => {
              const active = index === state.selectedSentence ? " active" : "";
              const complete = isStudied(entry.id) ? " complete" : "";
              return `<button class="stage-chip${active}${complete}" type="button" data-action="select-sentence" data-sentence="${index}">${index + 1}</button>`;
            })
            .join("")}
        </div>
        ${renderSentenceLesson(sentence, lang)}
        <div class="lesson-nav-row">
          <button class="ghost-btn" type="button" data-action="prev-sentence" ${state.selectedSentence === 0 ? "disabled" : ""}>${icon("arrow-right")} السابق</button>
          <button class="secondary-btn" type="button" data-action="start-sentence-quiz">${icon(sentenceDone ? "badge-check" : "brain")} ${sentenceDone ? "مراجعة اختبار الجملة" : "إنهاء الجملة واختبارها"}</button>
          <button class="ghost-btn" type="button" data-action="next-sentence" ${state.selectedSentence === stage.items.length - 1 ? "disabled" : ""}>التالي ${icon("arrow-left")}</button>
        </div>
      </section>
      <aside class="panel stage-summary">
        <div>
          <p class="eyebrow">تقدمك الآن</p>
          <h2>${savedInStage} من ${stage.items.length} دروس مكتملة</h2>
          <p class="muted">نتيجة آخر اختبار: ${stageScore === null ? "لم يجر بعد" : `${stageScore}%`}</p>
        </div>
        <div class="progress-track" aria-label="نسبة التقدم">
          <div class="progress-fill" style="width:${percent}%"></div>
        </div>
        <div class="metric-grid">
          <div class="metric"><strong>${getStudiedItems(lang).length}</strong><span>دروس في المراجعة</span></div>
          <div class="metric"><strong>${getCompletedStages(lang).length}</strong><span>مراحل مكتملة</span></div>
        </div>
        <ul class="mini-list">
          ${stage.items
            .map((entry) => `<li><span>جملة ${entry.number}</span><strong dir="ltr">${escapeHtml(entry.sentence.slice(0, 46))}</strong></li>`)
            .join("")}
        </ul>
      </aside>
    </div>
  `;
}

function renderStageSelector(lang) {
  const levels = CURRICULUM[lang].levels;
  const levelChips = levels
    .map((level, levelIndex) => {
      const active = levelIndex === state.selectedLevel ? " active" : "";
      return `<button class="stage-chip${active}" type="button" data-action="select-level" data-level="${levelIndex}">م ${levelIndex + 1}</button>`;
    })
    .join("");
  const stageChips = levels[state.selectedLevel].stages
    .map((stage, stageIndex) => {
      const selected = state.selectedStage === stageIndex ? " active" : "";
      const complete = isStageCompleted(lang, getStageKey(lang, state.selectedLevel, stageIndex)) ? " complete" : "";
      return `
        <button class="stage-chip${selected}${complete}" type="button" data-action="select-stage" data-level="${state.selectedLevel}" data-stage="${stageIndex}">
          ${stageIndex + 1} · ${escapeHtml(stage.focus)}
        </button>
      `;
    })
    .join("");

  return `
    <p class="eyebrow">٥٠ مستوى من مبتدئ إلى محترف</p>
    <div class="stage-list">${levelChips}</div>
    <p class="eyebrow">مراحل ${levels[state.selectedLevel].title}</p>
    <div class="stage-list">${stageChips}</div>
  `;
}

function renderSentenceLesson(entry, lang) {
  const saved = isStudied(entry.id);
  return `
    <article class="sentence-lesson-card">
      <div class="sentence-hero">
        <div>
          <p class="eyebrow">درس الجملة ${entry.number}</p>
          <p class="sentence" dir="ltr">${escapeHtml(entry.sentence)}</p>
          <p class="sentence-ar">${escapeHtml(entry.sentenceAr)}</p>
          <div class="word-meta">
            <span class="tag">${escapeHtml(entry.topic)}</span>
            <span class="tag">${escapeHtml(entry.band)}</span>
            <span class="tag">${entry.words.length} كلمات</span>
          </div>
        </div>
        <button class="icon-btn" type="button" data-action="speak" data-lang="${lang}" data-text="${attr(entry.sentence)}" aria-label="قراءة الجملة بصوت ذكي">${icon("audio-lines")}</button>
      </div>
      <div class="word-card-grid">
        ${entry.words.map((word) => renderWordToken(word, lang)).join("")}
      </div>
      <div class="card-actions">
        <button class="small-btn" type="button" data-action="speak" data-lang="${lang}" data-text="${attr(entry.sentence)}">${icon("sparkles")} صوت ذكي للجملة</button>
        <button class="small-btn${saved ? " saved" : ""}" type="button" data-action="save-item" data-item-id="${entry.id}">
          ${icon(saved ? "check" : "plus")} ${saved ? "تمت دراستها" : "حفظ الدرس"}
        </button>
      </div>
    </article>
  `;
}

function renderWordToken(word, lang) {
  return `
    <div class="word-token-card">
      <div>
        <strong dir="ltr">${escapeHtml(word.word)}</strong>
        <span>${escapeHtml(word.pos)}</span>
      </div>
      <p>${escapeHtml(word.ar)}</p>
      <button class="icon-btn" type="button" data-action="speak" data-lang="${lang}" data-text="${attr(word.word)}" aria-label="قراءة الكلمة">${icon("volume-2")}</button>
    </div>
  `;
}

function renderQuizView() {
  const quiz = state.quiz;
  if (!quiz) return "";

  if (quiz.done) {
    const scorePercent = Math.round((quiz.score / quiz.questions.length) * 100);
    const label = quiz.scope === "sentence" ? "نتيجة اختبار الجملة" : "نتيجة اختبار المرحلة";
    const note = quiz.scope === "sentence"
      ? "سيتم حفظ الجملة في صفحة الألعاب والمراجعة، ثم تنتقل للجملة التالية."
      : "سيتم حفظ المرحلة كاملة وإدخال جملها في صفحة الألعاب والمراجعة.";
    return `
      <section class="quiz-panel">
        <p class="eyebrow">${label}</p>
        <h2>${scorePercent}%</h2>
        <p class="muted">أجبت إجابة صحيحة على ${quiz.score} من ${quiz.questions.length}. ${note}</p>
        <div class="quiz-actions">
          <button class="secondary-btn" type="button" data-action="finish-quiz">${icon("check-circle")} حفظ ومتابعة</button>
          <button class="ghost-btn" type="button" data-action="nav" data-view="learn">${icon("book-open")} العودة للتعلم</button>
        </div>
      </section>
    `;
  }

  const question = quiz.questions[quiz.index];
  const answered = question.selected !== undefined;
  return `
    <section class="quiz-panel">
      <div class="view-title">
        <div>
          <p class="eyebrow">${quiz.scope === "sentence" ? "اختبار الجملة" : "اختبار المرحلة"}</p>
          <h1>سؤال ${quiz.index + 1} من ${quiz.questions.length}</h1>
        </div>
        <span class="stat-pill">${icon("trophy")} ${quiz.score} صحيحة</span>
      </div>
      <div class="question-card">
        <h3>${escapeHtml(question.prompt)}</h3>
        ${question.voice ? `<button class="small-btn" type="button" data-action="speak" data-lang="${activeLang()}" data-text="${attr(question.voice)}">${icon("volume-2")} اسمع</button>` : ""}
        <div class="option-grid">
          ${question.options
            .map((option) => {
              let cls = "";
              if (answered && option === question.answer) cls = " correct";
              if (answered && option === question.selected && option !== question.answer) cls = " wrong";
              return `<button class="option-btn${cls}" type="button" data-action="answer-quiz" data-answer="${attr(option)}" ${answered ? "disabled" : ""}>${escapeHtml(option)}</button>`;
            })
            .join("")}
        </div>
      </div>
      <div class="quiz-actions">
        <button class="secondary-btn" type="button" data-action="next-quiz" ${answered ? "" : "disabled"}>${icon("arrow-left")} التالي</button>
        <button class="ghost-btn" type="button" data-action="nav" data-view="learn">${icon("x")} إنهاء</button>
      </div>
    </section>
  `;
}

function renderDictionaryView() {
  const dictionary = state.dictionary;
  return `
    <div class="view-title">
      <div>
        <p class="eyebrow">القاموس</p>
        <h1>بحث سريع عن الكلمات والمعاني</h1>
        <p>يعرض المعاني، عددها، الأمثلة، والترجمة العربية عند توفرها.</p>
      </div>
      <div class="stage-toolbar">
        <button class="stage-chip ${dictionary.lang === "en" ? "active" : ""}" type="button" data-action="switch-language" data-lang="en">الإنجليزية</button>
        <button class="stage-chip ${dictionary.lang === "tr" ? "active" : ""}" type="button" data-action="switch-language" data-lang="tr">التركية</button>
      </div>
    </div>
    <section class="panel dictionary-panel">
      <form class="search-row" data-form="dictionary">
        <input class="search-input" name="query" value="${attr(dictionary.query)}" placeholder="اكتب كلمة مثل: hello أو merhaba" autocomplete="off">
        <button class="primary-btn" type="submit" ${dictionary.loading ? "disabled" : ""}>${icon("search")} بحث</button>
      </form>
      ${renderDictionaryState()}
    </section>
  `;
}

function renderDictionaryState() {
  const { loading, error, results, query } = state.dictionary;
  if (loading) {
    return `<div class="dictionary-empty"><div><h2>جاري البحث...</h2><p class="muted">نراجع المصادر المتاحة ونجهز النتائج.</p></div></div>`;
  }

  if (error) {
    return `<div class="dictionary-empty"><div><h2>لم تكتمل عملية البحث</h2><p class="muted">${escapeHtml(error)}</p></div></div>`;
  }

  if (!query) {
    return `<div class="dictionary-empty"><div><h2>ابدأ بكتابة كلمة</h2><p class="muted">ستظهر البطاقات هنا مع الأزرار الصوتية والأمثلة.</p></div></div>`;
  }

  if (!results.length) {
    return `<div class="dictionary-empty"><div><h2>لا توجد نتيجة واضحة</h2><p class="muted">جرّب كتابة الكلمة بصيغة أبسط أو بدّل اللغة.</p></div></div>`;
  }

  const totalSenses = results.reduce((sum, result) => sum + result.senses.length, 0);
  return `
    <div class="source-note">عدد المعاني والأمثلة: ${totalSenses}. القاموس يبحث في FreeDictionaryAPI/Wiktionary، WiktApi/Kaikki، TDK للتركية، وTatoeba للجمل السياقية.</div>
    <div class="dictionary-results">
      ${results.map(renderDictionaryResult).join("")}
    </div>
  `;
}

function renderDictionaryResult(result) {
  const lang = state.dictionary.lang;
  return `
    <article class="dictionary-result">
      <div class="card-head">
        <div>
          <h3 dir="ltr">${escapeHtml(result.word)}</h3>
          <div class="word-meta">
            <span class="tag">${escapeHtml(result.part || "معنى")}</span>
            <span class="tag">${result.senses.length} معنى</span>
            <span class="tag">${escapeHtml(result.source)}</span>
          </div>
        </div>
        <button class="icon-btn" type="button" data-action="speak" data-lang="${lang}" data-text="${attr(result.word)}" aria-label="تشغيل نطق الكلمة">${icon("volume-2")}</button>
      </div>
      <ul class="sense-list">
        ${result.senses
          .map((sense, index) => {
            const example = sense.example || result.word;
            return `
              <li>
                <p><strong>المعنى ${index + 1}:</strong> ${escapeHtml(sense.arDefinition || sense.definition || "غير متوفر")}</p>
                ${sense.definition && sense.arDefinition ? `<p class="source-note" dir="ltr">${escapeHtml(sense.definition)}</p>` : ""}
                ${sense.example ? `<p dir="ltr">${escapeHtml(sense.example)}</p>` : ""}
                ${sense.exampleAr ? `<p>${escapeHtml(sense.exampleAr)}</p>` : ""}
                <button class="small-btn" type="button" data-action="speak" data-lang="${lang}" data-text="${attr(example)}">${icon("audio-lines")} قراءة</button>
              </li>
            `;
          })
          .join("")}
      </ul>
      ${result.url ? `<a class="source-note" href="${attr(result.url)}" target="_blank" rel="noreferrer">رابط المصدر</a>` : ""}
    </article>
  `;
}

function renderReviewView() {
  const lang = activeLang();
  const items = getStudiedItems(lang);
  const review = state.review;
  const reviewedBefore = state.currentUser?.reviewStats?.[lang]?.reviewedLessons || 0;

  if (!items.length) {
    return `
      <section class="review-panel">
        <p class="eyebrow">الألعاب</p>
        <h1>أكمل درسًا أولًا</h1>
        <p class="muted">كل جملة تنهي اختبارها ستدخل هنا في تحديات مراجعة متتابعة.</p>
        <button class="secondary-btn" type="button" data-action="nav" data-view="learn">${icon("book-open")} الذهاب للتعلم</button>
      </section>
    `;
  }

  if (!review) {
    return `
      <section class="review-panel">
        <div class="view-title">
          <div>
            <p class="eyebrow">الألعاب</p>
            <h1>تحديات متتابعة لكل الدروس التي درستها</h1>
            <p>كل تحدي يراجع جملة وكلماتها، والعداد يحسب عدد الدروس التي تمت مراجعتها.</p>
          </div>
          <button class="secondary-btn" type="button" data-action="start-review">${icon("play")} ابدأ المراجعة</button>
        </div>
        <div class="metric-grid">
          <div class="metric"><strong>${reviewedBefore}</strong><span>عدد الدروس التي تمت مراجعتها</span></div>
          <div class="metric"><strong>${items.length}</strong><span>دروس جاهزة الآن</span></div>
          <div class="metric"><strong>${getBestReviewScore(lang)}%</strong><span>أفضل نتيجة</span></div>
        </div>
      </section>
    `;
  }

  if (review.done) {
    return `
      <section class="review-panel">
        <p class="eyebrow">الألعاب</p>
        <h1>مبروك، راجعت كل الدروس</h1>
        <p class="muted">نتيجتك ${review.score} من ${review.total}. أعلى سلسلة صحيحة وصلت لها: ${review.bestStreak}.</p>
        <div class="review-actions">
          <button class="secondary-btn" type="button" data-action="start-review">${icon("play")} جولة جديدة</button>
          <button class="ghost-btn" type="button" data-action="nav" data-view="learn">${icon("book-open")} العودة للتعلم</button>
        </div>
      </section>
    `;
  }

  const q = review.question;
  const answered = q.selected !== undefined;
  return `
    <section class="review-panel">
      <div class="view-title">
        <div>
          <p class="eyebrow">عدد الدروس التي تمت مراجعتها: ${review.reviewedCount} / ${review.total}</p>
          <h1>${escapeHtml(q.prompt)}</h1>
        </div>
        <div class="topbar-actions">
          <span class="stat-pill">${icon("flame")} سلسلة ${review.streak}</span>
          <span class="stat-pill">${icon("trophy")} ${review.score}</span>
        </div>
      </div>
      <div class="question-card">
        ${q.voice ? `<button class="small-btn" type="button" data-action="speak" data-lang="${lang}" data-text="${attr(q.voice)}">${icon("volume-2")} اسمع</button>` : ""}
        <div class="option-grid">
          ${q.options
            .map((option) => {
              let cls = "";
              if (answered && option === q.answer) cls = " correct";
              if (answered && option === q.selected && option !== q.answer) cls = " wrong";
              return `<button class="option-btn${cls}" type="button" data-action="answer-review" data-answer="${attr(option)}" ${answered ? "disabled" : ""}>${escapeHtml(option)}</button>`;
            })
            .join("")}
        </div>
      </div>
      <div class="review-actions">
        <button class="secondary-btn" type="button" data-action="next-review" ${answered ? "" : "disabled"}>${icon("arrow-left")} التالي</button>
      </div>
    </section>
  `;
}

function renderProfileView() {
  const lang = activeLang();
  return `
    <section class="profile-panel">
      <div class="view-title">
        <div>
          <p class="eyebrow">الحساب</p>
          <h1>${escapeHtml(state.currentUser.username)}</h1>
          <p>اختر اللغة النشطة وتابع تقدمك العام.</p>
        </div>
      </div>
      <div class="language-grid">
        ${profileLanguageButton("en")}
        ${profileLanguageButton("tr")}
        <button class="language-option disabled" type="button" disabled><strong>لغة جديدة</strong><span>تضاف مستقبلًا</span></button>
        <button class="language-option disabled" type="button" disabled><strong>لغة جديدة</strong><span>تضاف مستقبلًا</span></button>
      </div>
      <div class="profile-grid">
        <div class="metric"><strong>${getStudiedItems(lang).length}</strong><span>دروس محفوظة</span></div>
        <div class="metric"><strong>${getCompletedStages(lang).length}</strong><span>مراحل مكتملة</span></div>
        <div class="metric"><strong>${getBestReviewScore(lang)}%</strong><span>أفضل مراجعة</span></div>
      </div>
      <div class="profile-actions">
        <button class="danger-btn" type="button" data-action="logout">${icon("log-out")} تسجيل الخروج</button>
      </div>
    </section>
  `;
}

function profileLanguageButton(lang) {
  const meta = LANGUAGE_META[lang];
  const active = activeLang() === lang ? " active" : "";
  return `
    <button class="language-option${active}" type="button" data-action="switch-language" data-lang="${lang}">
      <strong>${meta.label}</strong>
      <span>${meta.native}</span>
    </button>
  `;
}

async function switchUserLanguage(lang) {
  if (!LANGUAGE_META[lang]) return;
  if (state.view === "dictionary") {
    state.dictionary.lang = lang;
    state.dictionary.results = [];
    state.dictionary.query = "";
    state.dictionary.error = "";
  } else {
    state.currentUser.language = lang;
    state.dictionary.lang = lang;
    state.selectedLevel = 0;
    state.selectedStage = 0;
    state.selectedSentence = 0;
    await persistUser(state.currentUser, true);
  }
  render();
}

function startStageQuiz() {
  const lang = activeLang();
  const stage = getCurrentStage();
  state.quiz = {
    scope: "stage",
    lang,
    levelIndex: state.selectedLevel,
    stageIndex: state.selectedStage,
    stageKey: getStageKey(lang, state.selectedLevel, state.selectedStage),
    index: 0,
    score: 0,
    done: false,
    questions: createStageQuestions(stage.items, lang),
  };
  state.view = "learn";
  render();
}

function startSentenceQuiz() {
  const lang = activeLang();
  const sentence = getCurrentSentence();
  state.quiz = {
    scope: "sentence",
    lang,
    levelIndex: state.selectedLevel,
    stageIndex: state.selectedStage,
    sentenceIndex: state.selectedSentence,
    sentenceId: sentence.id,
    index: 0,
    score: 0,
    done: false,
    questions: createSentenceQuestions(sentence, lang),
  };
  state.view = "learn";
  render();
}

function createStageQuestions(stageItems, lang) {
  const allWords = flattenWords(lang);
  const questions = [];
  stageItems.forEach((sentence) => {
    sentence.words.forEach((word) => {
      questions.push({
        prompt: `ما معنى "${word.word}"؟`,
        answer: word.ar,
        voice: word.word,
        options: makeOptions(word.ar, allWords.map((x) => x.ar)),
      });
      questions.push({
        prompt: `اختر الكلمة التي تعني: ${word.ar}`,
        answer: word.word,
        voice: sentence.sentence,
        options: makeOptions(word.word, allWords.map((x) => x.word)),
      });
    });
  });
  return shuffle(questions).slice(0, 14);
}

function createSentenceQuestions(sentence, lang) {
  const allWords = flattenWords(lang);
  const questions = [];
  sentence.words.forEach((word) => {
    questions.push({
      prompt: `ما معنى "${word.word}" في الجملة؟`,
      answer: word.ar,
      voice: word.word,
      options: makeOptions(word.ar, allWords.map((x) => x.ar)),
    });
    questions.push({
      prompt: `اختر الكلمة المناسبة للمعنى: ${word.ar}`,
      answer: word.word,
      voice: sentence.sentence,
      options: makeOptions(word.word, allWords.map((x) => x.word)),
    });
  });
  questions.push({
    prompt: "اختر الترجمة العربية الأقرب للجملة",
    answer: sentence.sentenceAr,
    voice: sentence.sentence,
    options: makeOptions(sentence.sentenceAr, flattenItems(lang).map((x) => x.sentenceAr)),
  });
  return shuffle(questions).slice(0, 6);
}

function answerQuiz(answer) {
  if (!state.quiz) return;
  const question = state.quiz.questions[state.quiz.index];
  if (question.selected !== undefined) return;
  question.selected = answer;
  if (answer === question.answer) state.quiz.score += 1;
  render();
}

function nextQuiz() {
  if (!state.quiz) return;
  if (state.quiz.index < state.quiz.questions.length - 1) {
    state.quiz.index += 1;
  } else {
    state.quiz.done = true;
  }
  render();
}

async function finishQuiz() {
  if (!state.quiz) return;
  const quiz = state.quiz;
  const scorePercent = Math.round((quiz.score / quiz.questions.length) * 100);
  const lang = quiz.lang;
  ensureProgress(lang);

  if (quiz.scope === "sentence") {
    state.currentUser.progress[lang].lessonScores[quiz.sentenceId] = {
      score: scorePercent,
      correct: quiz.score,
      total: quiz.questions.length,
      updatedAt: new Date().toISOString(),
    };
    await markItemStudied(quiz.sentenceId, true);
    state.quiz = null;
    if (quiz.sentenceIndex < getCurrentStage().items.length - 1) {
      state.selectedSentence = quiz.sentenceIndex + 1;
      showToast("تم حفظ الجملة. انتقلت للجملة التالية.");
    } else {
      showToast("أنهيت جمل المرحلة. يمكنك الآن دخول اختبار المرحلة.");
    }
    await persistUser(state.currentUser);
    render();
    return;
  }

  state.currentUser.progress[lang].stageScores[quiz.stageKey] = {
    score: scorePercent,
    correct: quiz.score,
    total: quiz.questions.length,
    updatedAt: new Date().toISOString(),
  };
  if (scorePercent >= 70) {
    state.currentUser.progress[lang].completedStages[quiz.stageKey] = true;
  }
  await markStageStudied(quiz.levelIndex, quiz.stageIndex, lang, true);
  state.quiz = null;
  await persistUser(state.currentUser);
  showToast("تم حفظ نتيجة الاختبار والتقدم.");
  render();
}

function startReview() {
  const lang = activeLang();
  const items = getStudiedItems(lang);
  if (!items.length) return;
  const queue = shuffle(items);
  state.review = {
    lang,
    items: queue,
    round: 1,
    total: queue.length,
    reviewedCount: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    done: false,
    question: createReviewQuestion(queue[0], lang),
  };
  render();
}

function createReviewQuestion(entry, lang) {
  const allWords = flattenWords(lang);
  const word = pick(entry.words);
  const type = Math.random() > 0.5 ? "meaning" : "sentence";

  if (type === "meaning") {
    return {
      prompt: `اختر معنى الكلمة: ${word.word}`,
      answer: word.ar,
      voice: word.word,
      lessonId: entry.id,
      options: makeOptions(word.ar, allWords.map((x) => x.ar)),
    };
  }

  return {
    prompt: "اختر الكلمة التي ظهرت في الجملة المسموعة",
    answer: word.word,
    voice: entry.sentence,
    lessonId: entry.id,
    options: makeOptions(word.word, allWords.map((x) => x.word)),
  };
}

function answerReview(answer) {
  const review = state.review;
  if (!review || review.question.selected !== undefined) return;
  review.question.selected = answer;
  if (answer === review.question.answer) {
    review.score += 1;
    review.streak += 1;
    review.bestStreak = Math.max(review.bestStreak, review.streak);
  } else {
    review.streak = 0;
  }
  render();
}

async function nextReview() {
  const review = state.review;
  if (!review) return;

  if (review.round >= review.total) {
    review.reviewedCount = review.total;
    review.done = true;
    await saveReviewStats(review);
  } else {
    review.reviewedCount += 1;
    review.round += 1;
    review.question = createReviewQuestion(review.items[review.round - 1], review.lang);
  }
  render();
}

async function saveReviewStats(review) {
  ensureProgress(review.lang);
  const scorePercent = Math.round((review.score / review.total) * 100);
  const stats = state.currentUser.reviewStats[review.lang] || { bestScore: 0, rounds: 0 };
  stats.bestScore = Math.max(stats.bestScore || 0, scorePercent);
  stats.rounds = (stats.rounds || 0) + 1;
  stats.lastScore = scorePercent;
  stats.bestStreak = Math.max(stats.bestStreak || 0, review.bestStreak);
  stats.reviewedLessons = (stats.reviewedLessons || 0) + review.total;
  stats.updatedAt = new Date().toISOString();
  state.currentUser.reviewStats[review.lang] = stats;
  await persistUser(state.currentUser, true);
}

async function searchDictionary(formData) {
  const query = String(formData.get("query") || "").trim();
  const lang = state.dictionary.lang || activeLang();
  state.dictionary.query = query;
  state.dictionary.error = "";
  state.dictionary.results = [];

  if (!query) {
    render();
    return;
  }

  state.dictionary.loading = true;
  render();

  try {
    const results = await lookupDictionary(query, lang);
    state.dictionary.results = results;
    state.dictionary.error = "";
  } catch (error) {
    state.dictionary.error = "تعذر جلب البيانات الآن. ستبقى البيانات المحلية متاحة، وتحتاج المصادر الخارجية إلى اتصال إنترنت وسماح CORS.";
  } finally {
    state.dictionary.loading = false;
    render();
  }
}

async function lookupDictionary(query, lang) {
  const local = lookupLocalDictionary(query, lang);
  const tasks = [
    lookupFreeDictionary(query, lang),
    lookupFreeDictionary(query, "all"),
    lookupWiktApi(query, lang),
    lookupTatoebaExamples(query, lang),
  ];

  if (lang === "tr") {
    tasks.push(lookupTdk(query));
  }

  const settled = await Promise.allSettled(tasks);
  const remote = settled
    .filter((result) => result.status === "fulfilled")
    .flatMap((result) => result.value);

  const combined = dedupeDictionaryResults([...local, ...remote]);
  const limited = combined.slice(0, 8);
  await addArabicTranslations(limited, lang);
  if (limited.length) return limited;
  return [await buildFallbackDictionaryResult(query, lang)];
}

function lookupLocalDictionary(query, lang) {
  const normalized = normalizeWord(query);
  const matches = flattenWords(lang).filter((entry) => {
    return normalizeWord(entry.word) === normalized || normalizeWord(entry.ar).includes(normalized);
  });

  return matches.map((entry) => ({
    word: entry.word,
    part: entry.pos,
    source: "منهج ترجمان",
    url: "",
    senses: [
      {
        definition: entry.note,
        arDefinition: entry.ar,
        example: entry.example || "",
        exampleAr: entry.exampleAr || "",
      },
    ],
  }));
}

async function lookupFreeDictionary(query, lang) {
  const code = lang === "all" ? "all" : LANGUAGE_META[lang].api;
  const url = `https://freedictionaryapi.com/api/v1/entries/${code}/${encodeURIComponent(query)}?translations=true`;
  const data = await fetchJson(url);
  if (!data?.entries?.length) return [];
  return data.entries.slice(0, 4).map((entry) => {
    const senses = collectFreeSenses(entry.senses).slice(0, 5).map((sense) => {
      const arabicTranslation = sense.translations?.find((translation) => translation.language?.code === "ar")?.word || "";
      return {
        definition: sense.definition || "",
        arDefinition: arabicTranslation,
        example: truncateText(sense.examples?.[0] || "", 220),
        exampleAr: "",
      };
    });
    return {
      word: data.word || query,
      part: entry.partOfSpeech || "",
      source: lang === "all" ? "FreeDictionaryAPI · all" : "FreeDictionaryAPI",
      url: data.source?.url || "https://freedictionaryapi.com/",
      senses,
    };
  }).filter((entry) => entry.senses.length);
}

async function lookupTatoebaExamples(query, lang) {
  const code = lang === "tr" ? "tur" : "eng";
  const url = `https://api.tatoeba.org/v1/sentences?lang=${code}&q=${encodeURIComponent(query)}&trans:lang=ara&showtrans:lang=ara&sort=relevance&limit=5&is_unapproved=no&trans:is_unapproved=no`;
  const data = await fetchJson(url);
  const sentences = data?.data || [];
  const senses = sentences
    .map((sentence) => ({
      definition: `Context example for "${query}"`,
      arDefinition: "مثال سياقي من قاعدة جمل Tatoeba",
      example: truncateText(sentence.text || "", 220),
      exampleAr: getTatoebaArabic(sentence),
    }))
    .filter((sense) => sense.example)
    .slice(0, 5);

  if (!senses.length) return [];
  return [{
    word: query,
    part: "examples",
    source: "Tatoeba",
    url: "https://tatoeba.org/",
    senses,
  }];
}

async function buildFallbackDictionaryResult(query, lang) {
  const translated = await translateToArabic(query, lang);
  return {
    word: query,
    part: "بحث موسع",
    source: "ترجمان · بحث احتياطي",
    url: "",
    senses: [{
      definition: `No direct dictionary entry was returned for "${query}", but the word was searched across the connected sources.`,
      arDefinition: translated || "لم يرجع المصدر معنى مباشرًا، لكن القاموس متصل بمصادر موسعة ويمكن تجربة صيغة أخرى للكلمة.",
      example: "",
      exampleAr: "",
    }],
  };
}

async function lookupWiktApi(query, lang) {
  const url = `https://api.wiktapi.dev/v1/en/word/${encodeURIComponent(query)}?lang=${LANGUAGE_META[lang].api}`;
  const data = await fetchJson(url);
  if (!data?.entries?.length) return [];
  return data.entries.slice(0, 4).map((entry) => {
    const senses = (entry.senses || []).slice(0, 5).map((sense) => ({
      definition: firstText(sense.glosses) || firstText(sense.raw_glosses) || "",
      arDefinition: "",
      example: getWiktExample(sense),
      exampleAr: "",
    })).filter((sense) => sense.definition || sense.example);
    return {
      word: entry.word || query,
      part: entry.pos || "",
      source: "WiktApi / Kaikki",
      url: "https://wiktapi.dev/",
      senses,
    };
  }).filter((entry) => entry.senses.length);
}

async function lookupTdk(query) {
  const url = `https://sozluk.gov.tr/gts?ara=${encodeURIComponent(query)}`;
  const data = await fetchJson(url);
  if (!Array.isArray(data) || !data.length || data[0]?.error) return [];
  return data.slice(0, 3).map((entry) => {
    const senses = (entry.anlamlarListe || []).slice(0, 5).map((sense) => ({
      definition: sense.anlam || "",
      arDefinition: "",
      example: sense.orneklerListe?.[0]?.ornek || "",
      exampleAr: "",
    })).filter((sense) => sense.definition);
    return {
      word: entry.madde || query,
      part: entry.anlamlarListe?.[0]?.ozelliklerListe?.[0]?.tam_adi || "Türkçe",
      source: "TDK",
      url: "https://sozluk.gov.tr/",
      senses,
    };
  }).filter((entry) => entry.senses.length);
}

function collectFreeSenses(senses = []) {
  return senses.flatMap((sense) => [sense, ...collectFreeSenses(sense.subsenses || [])]);
}

async function addArabicTranslations(results, lang) {
  const jobs = [];
  results.forEach((result) => {
    result.senses.slice(0, 3).forEach((sense) => {
      if (!sense.arDefinition && sense.definition) {
        jobs.push(translateToArabic(sense.definition, lang).then((translated) => {
          sense.arDefinition = translated;
        }));
      }
      if (!sense.exampleAr && sense.example) {
        jobs.push(translateToArabic(sense.example, lang).then((translated) => {
          sense.exampleAr = translated;
        }));
      }
    });
  });
  await Promise.allSettled(jobs);
}

async function translateToArabic(text, lang) {
  if (!text || /[\u0600-\u06ff]/.test(text)) return text;
  if (text.length > 220) return "";
  const key = `${lang}:${text}`;
  if (translationCache[key]) return translationCache[key];
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${LANGUAGE_META[lang].api}|ar`;
    const data = await fetchJson(url);
    const translated = data?.responseData?.translatedText || "";
    if (translated && translated.toLowerCase() !== text.toLowerCase()) {
      translationCache[key] = translated;
      localStorage.setItem(TRANSLATION_CACHE_KEY, JSON.stringify(translationCache));
      return translated;
    }
  } catch (error) {
    return "";
  }
  return "";
}

async function fetchJson(url) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 12000);
  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);
    return response.json();
  } finally {
    window.clearTimeout(timeout);
  }
}

function getWiktExample(sense) {
  const examples = sense.examples || [];
  const first = examples[0];
  if (!first) return "";
  if (typeof first === "string") return truncateText(first, 220);
  return truncateText(first.text || first.example || "", 220);
}

function getTatoebaArabic(sentence) {
  const translations = flattenDeep(sentence.translations || sentence.translation || []);
  const arabic = translations.find((entry) => {
    return entry?.lang === "ara" || entry?.language === "ara" || entry?.language?.code === "ara";
  });
  return arabic?.text || "";
}

function flattenDeep(value) {
  if (!Array.isArray(value)) return [];
  return value.flatMap((entry) => Array.isArray(entry) ? flattenDeep(entry) : [entry]);
}

async function markItemStudied(itemId, silent = false) {
  const lang = activeLang();
  ensureProgress(lang);
  const entry = flattenItems(lang).find((candidate) => candidate.id === itemId);
  if (!entry) return;
  state.currentUser.studied[lang][entry.id] = {
    itemId: entry.id,
    sentence: entry.sentence,
    sentenceAr: entry.sentenceAr,
    words: entry.words,
    studiedAt: new Date().toISOString(),
  };
  await persistUser(state.currentUser, true);
  if (!silent) showToast("تم حفظ الدرس في الألعاب والمراجعة.");
  if (!silent) render();
}

async function markCurrentStageStudied() {
  await markStageStudied(state.selectedLevel, state.selectedStage, activeLang());
  showToast("تم حفظ المرحلة في المراجعة.");
  render();
}

async function markStageStudied(levelIndex, stageIndex, lang, silent = false) {
  ensureProgress(lang);
  const stage = CURRICULUM[lang].levels[levelIndex].stages[stageIndex];
  stage.items.forEach((entry) => {
    state.currentUser.studied[lang][entry.id] = {
      itemId: entry.id,
      sentence: entry.sentence,
      sentenceAr: entry.sentenceAr,
      words: entry.words,
      studiedAt: new Date().toISOString(),
    };
  });
  await persistUser(state.currentUser, true);
  if (!silent) render();
}

async function loadUserByKey(key) {
  const localUsers = readJson(USERS_KEY, {});
  let firebaseUser = null;
  if (state.firebase.ready) {
    try {
      const { ref, get } = state.firebase.api;
      const snap = await get(ref(state.firebase.database, `users/${key}`));
      firebaseUser = snap.exists() ? snap.val() : null;
      state.firebase.mode = "online";
    } catch (error) {
      state.firebase.mode = "local";
    }
  }
  return firebaseUser || localUsers[key] || null;
}

async function persistUser(user, silent = false) {
  const clean = ensureUserShape(user);
  clean.updatedAt = new Date().toISOString();
  const localUsers = readJson(USERS_KEY, {});
  localUsers[clean.key] = clean;
  localStorage.setItem(USERS_KEY, JSON.stringify(localUsers));

  if (state.firebase.ready) {
    try {
      const { ref, set } = state.firebase.api;
      await set(ref(state.firebase.database, `users/${clean.key}`), clean);
      state.firebase.mode = "online";
    } catch (error) {
      state.firebase.mode = "local";
      if (!silent) showToast("تم الحفظ محليًا، وفشل الاتصال بقاعدة Firebase حاليًا.");
    }
  }
}

function ensureUserShape(user) {
  const shaped = {
    ...user,
    progress: user.progress || {},
    studied: user.studied || {},
    reviewStats: user.reviewStats || {},
    language: user.language && LANGUAGE_META[user.language] ? user.language : "en",
  };
  Object.keys(LANGUAGE_META).forEach((lang) => {
    shaped.progress[lang] = shaped.progress[lang] || {};
    shaped.progress[lang].completedStages = shaped.progress[lang].completedStages || {};
    shaped.progress[lang].stageScores = shaped.progress[lang].stageScores || {};
    shaped.progress[lang].lessonScores = shaped.progress[lang].lessonScores || {};
    shaped.studied[lang] = shaped.studied[lang] || {};
    shaped.reviewStats[lang] = shaped.reviewStats[lang] || { bestScore: 0, rounds: 0 };
  });
  return shaped;
}

function ensureProgress(lang) {
  state.currentUser = ensureUserShape(state.currentUser);
  return state.currentUser.progress[lang];
}

function activeLang() {
  return state.currentUser?.language || "en";
}

function getCurrentStage() {
  const lang = activeLang();
  return CURRICULUM[lang].levels[state.selectedLevel].stages[state.selectedStage];
}

function getCurrentSentence() {
  const stage = getCurrentStage();
  return stage.items[state.selectedSentence] || stage.items[0];
}

function clampSelectedStage() {
  const lang = activeLang();
  const levels = CURRICULUM[lang].levels;
  state.selectedLevel = Math.min(Math.max(state.selectedLevel, 0), levels.length - 1);
  const stages = levels[state.selectedLevel].stages;
  state.selectedStage = Math.min(Math.max(state.selectedStage, 0), stages.length - 1);
  state.selectedSentence = Math.min(Math.max(state.selectedSentence, 0), stages[state.selectedStage].items.length - 1);
}

function flattenItems(lang) {
  return CURRICULUM[lang].levels.flatMap((level) => level.stages.flatMap((stage) => stage.items));
}

function flattenWords(lang) {
  const seen = new Set();
  return flattenItems(lang).flatMap((entry) => {
    return (entry.words || []).map((word) => ({
      ...word,
      note: entry.topic,
      example: entry.sentence,
      exampleAr: entry.sentenceAr,
    }));
  }).filter((word) => {
    const key = normalizeWord(word.word);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function getStudiedItems(lang) {
  const studied = state.currentUser?.studied?.[lang] || {};
  const ids = new Set(Object.keys(studied));
  return flattenItems(lang).filter((entry) => ids.has(entry.id));
}

function isStudied(itemId) {
  return Boolean(state.currentUser?.studied?.[activeLang()]?.[itemId]);
}

function getStageKey(lang, levelIndex, stageIndex) {
  return `${lang}:${CURRICULUM[lang].levels[levelIndex].id}:${CURRICULUM[lang].levels[levelIndex].stages[stageIndex].id}`;
}

function isStageCompleted(lang, stageKey) {
  return Boolean(state.currentUser?.progress?.[lang]?.completedStages?.[stageKey]);
}

function getCompletedStages(lang) {
  return Object.keys(state.currentUser?.progress?.[lang]?.completedStages || {});
}

function getStageScore(lang, stageKey) {
  const score = state.currentUser?.progress?.[lang]?.stageScores?.[stageKey]?.score;
  return Number.isFinite(score) ? score : null;
}

function getBestReviewScore(lang) {
  return state.currentUser?.reviewStats?.[lang]?.bestScore || 0;
}

function makeOptions(answer, pool) {
  const uniquePool = [...new Set(pool.filter(Boolean).filter((entry) => entry !== answer))];
  return shuffle([answer, ...shuffle(uniquePool).slice(0, 3)]);
}

function shuffle(values) {
  const copy = [...values];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[randomIndex]] = [copy[randomIndex], copy[index]];
  }
  return copy;
}

function pick(values) {
  return values[Math.floor(Math.random() * values.length)];
}

function dedupeDictionaryResults(results) {
  const seen = new Set();
  return results
    .map((result) => ({
      ...result,
      senses: (result.senses || []).filter((sense) => sense.definition || sense.arDefinition || sense.example),
    }))
    .filter((result) => {
      const key = `${normalizeWord(result.word)}:${result.source}:${result.part}:${result.senses.map((sense) => normalizeWord(sense.definition || sense.arDefinition)).join("|")}`;
      if (!result.senses.length || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
}

function firstText(values) {
  if (!Array.isArray(values)) return "";
  return values.find((value) => typeof value === "string" && value.trim()) || "";
}

function truncateText(value, maxLength) {
  const text = String(value || "").trim();
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trim()}...`;
}

function normalizeWord(value) {
  return String(value || "")
    .trim()
    .toLocaleLowerCase("tr")
    .replace(/\s+/g, " ");
}

function safeKey(username) {
  return normalizeWord(username)
    .replace(/[.#$\/\[\]]/g, "_")
    .replace(/\s+/g, "_")
    .slice(0, 80);
}

async function hashPassword(password) {
  const data = new TextEncoder().encode(password);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(hash)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function speak(text, lang) {
  const cleanText = String(text || "").trim();
  if (!cleanText) return;

  const aiEndpoint = localStorage.getItem("tarjuman_tts_endpoint");
  if (aiEndpoint) {
    try {
      const response = await fetch(aiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: cleanText, lang: LANGUAGE_META[lang]?.speech || "en-US" }),
      });
      if (response.ok) {
        const blob = await response.blob();
        const audio = new Audio(URL.createObjectURL(blob));
        await audio.play();
        return;
      }
    } catch (error) {
      // Fall back to the best installed browser voice.
    }
  }

  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = LANGUAGE_META[lang]?.speech || "en-US";
  const voice = pickBestVoice(utterance.lang);
  if (voice) utterance.voice = voice;
  utterance.rate = 0.82;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

function pickBestVoice(langCode) {
  const voices = window.speechSynthesis.getVoices?.() || [];
  const prefix = langCode.toLowerCase().split("-")[0];
  const candidates = voices.filter((voice) => voice.lang.toLowerCase().startsWith(prefix));
  const scoreVoice = (voice) => {
    const name = voice.name.toLowerCase();
    let score = 0;
    if (name.includes("neural")) score += 8;
    if (name.includes("natural")) score += 7;
    if (name.includes("premium")) score += 6;
    if (name.includes("enhanced")) score += 5;
    if (name.includes("microsoft")) score += 4;
    if (name.includes("google")) score += 4;
    if (name.includes("online")) score += 3;
    if (voice.localService === false) score += 2;
    return score;
  };
  return candidates.sort((a, b) => scoreVoice(b) - scoreVoice(a))[0] || voices[0] || null;
}

if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

function showToast(message) {
  const oldToast = document.querySelector(".toast");
  if (oldToast) oldToast.remove();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  window.setTimeout(() => toast.remove(), 2600);
}

function icon(name) {
  return `<i data-lucide="${name}" aria-hidden="true"></i>`;
}

function refreshIcons() {
  if (window.lucide?.createIcons) {
    window.lucide.createIcons();
  }
}

function readJson(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch (error) {
    return fallback;
  }
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function attr(value) {
  return escapeHtml(value);
}
