export type Language = "en" | "ms";

export type LocalizedText = {
  en: string;
  ms: string;
};

export const t = (text: LocalizedText | string, lang: Language): string => {
  if (typeof text === "string") return text;
  return text[lang] ?? text.en;
};

export const UI_TEXT = {
  brandName: "Examku",
  tagline: {
    en: "Master SPM Form 4 & Form 5 the fun, Duolingo-style way — chapter by chapter.",
    ms: "Kuasai SPM Tingkatan 4 & Tingkatan 5 gaya Duolingo — bab demi bab dengan menyeronokkan.",
  },
  auth: {
    getStarted: { en: "Get Started (Sign Up)", ms: "Mula Sekarang (Daftar)" },
    haveAccount: { en: "I already have an account", ms: "Saya sudah ada akaun" },
    login: { en: "Login", ms: "Log Masuk" },
    continueLearning: { en: "Continue Learning", ms: "Teruskan Belajar" },
    guestMode: { en: "Enter Guest Mode", ms: "Masuk Mod Tetamu" },
    guestModeDesc: {
      en: "Try all Form 4 & 5 subjects instantly without signing up",
      ms: "Cuba semua subjek Tingkatan 4 & 5 terus tanpa daftar",
    },
    guestBadge: { en: "Guest Mode", ms: "Mod Tetamu" },
    guestPrompt: {
      en: "You are learning in Guest Mode. Sign in anytime to sync across devices.",
      ms: "Anda sedang belajar dalam Mod Tetamu. Log masuk bila-bila masa untuk simpan di awan.",
    },
    signInNow: { en: "Sign In", ms: "Log Masuk" },
  },
  nav: {
    learn: { en: "Learn", ms: "Belajar" },
    subjects: { en: "Subjects", ms: "Subjek SPM" },
    analysis: { en: "Analysis", ms: "Analisis" },
    patterns: { en: "SPM Patterns", ms: "Corak SPM" },
    predictions: { en: "Predictions", ms: "Ramalan SPM" },
    papers: { en: "MRSM & SBP", ms: "Kertas MRSM & SBP" },
    upload: { en: "School Paper", ms: "Kertas Sekolah" },
    leaderboard: { en: "Leaderboard", ms: "Papan Pendahulu" },
    settings: { en: "Settings", ms: "Tetapan" },
    security: { en: "Security Audit", ms: "Audit Keselamatan" },
    declaration: { en: "Declaration", ms: "Deklarasi" },
  },
  subjectsPage: {
    title: {
      en: "SPM Subjects (Form 4 & Form 5)",
      ms: "Subjek SPM (Tingkatan 4 & Tingkatan 5)",
    },
    subtitle: {
      en: "Select a subject to start learning chapter by chapter.",
      ms: "Pilih subjek untuk mula belajar bab demi bab.",
    },
    all: { en: "All Subjects", ms: "Semua Subjek" },
    mainSubjects: { en: "Main Subjects (Teras)", ms: "Subjek Teras" },
    electiveSubjects: { en: "STEM Electives", ms: "Subjek Elektif STEM" },
    formAll: { en: "Form 4 & 5", ms: "Tingkatan 4 & 5" },
    form4: { en: "Form 4", ms: "Tingkatan 4" },
    form5: { en: "Form 5", ms: "Tingkatan 5" },
    chaptersCount: { en: "chapters", ms: "bab" },
    active: { en: "Active", ms: "Aktif" },
    startSubject: { en: "Study Subject", ms: "Mula Belajar" },
  },
  learnPage: {
    changeSubject: { en: "Change Subject", ms: "Tukar Subjek" },
    continueBtn: { en: "Practice", ms: "Latih Tubi" },
    startBubble: { en: "Start", ms: "Mula" },
    completed: { en: "Completed", ms: "Selesai" },
    form4Section: { en: "Form 4 Chapters", ms: "Bab Tingkatan 4" },
    form5Section: { en: "Form 5 Chapters", ms: "Bab Tingkatan 5" },
    masteryPct: { en: "Chapter Mastery", ms: "Penguasaan Bab" },
  },
  quiz: {
    check: { en: "Check", ms: "Semak" },
    next: { en: "Next", ms: "Seterusnya" },
    retry: { en: "Retry", ms: "Cuba Lagi" },
    continueBtn: { en: "Continue", ms: "Teruskan" },
    correctMsg: { en: "Spot on! Great SPM answer!", ms: "Tepat sekali! Jawapan SPM mantap!" },
    wrongMsg: {
      en: "Not quite — check the SPM explanation below.",
      ms: "Kurang tepat — semak penerangan SPM di bawah.",
    },
    explanation: { en: "SPM Concept & Tip:", ms: "Konsep & Tip SPM:" },
    completedTitle: {
      en: "Awesome! You completed this chapter drill!",
      ms: "Tahniah! Anda berjaya tamatkan latihan bab ini!",
    },
    totalXp: { en: "Total XP Earned", ms: "Jumlah XP Diperoleh" },
    accuracyScore: { en: "Session Accuracy", ms: "Ketepatan Sesi" },
    heartsLeft: { en: "Hearts Remaining", ms: "Nyawa Tinggal" },
    practiceAgain: { en: "Practice Again", ms: "Latih Semula" },
    backToPath: { en: "Back to Chapters", ms: "Kembali ke Bab" },
    viewAnalysis: { en: "View Exam Analysis", ms: "Lihat Analisis Peperiksaan" },
    translateQuick: { en: "Switch BM/EN", ms: "Tukar BM/EN" },
  },
  settings: {
    title: { en: "Settings", ms: "Tetapan" },
    subtitle: {
      en: "Customize your language, learning mode, and account preferences.",
      ms: "Sesuaikan bahasa, mod pembelajaran, dan tetapan akaun anda.",
    },
    languageTitle: { en: "App & Question Language", ms: "Bahasa Aplikasi & Soalan" },
    languageDesc: {
      en: "Translate interface, chapters, and SPM questions between English and Bahasa Melayu.",
      ms: "Terjemah antaramuka, bab, dan soalan SPM antara Bahasa Melayu dan Bahasa Inggeris.",
    },
    englishLabel: { en: "English (EN)", ms: "Bahasa Inggeris (EN)" },
    malayLabel: { en: "Bahasa Melayu (BM)", ms: "Bahasa Melayu (BM)" },
    accountTitle: { en: "Account & Access Mode", ms: "Akaun & Mod Akses" },
    resetProgress: { en: "Reset Local Practice Data", ms: "Set Semula Data Latihan Tempatan" },
    resetConfirm: {
      en: "Local guest progress has been reset.",
      ms: "Data latihan tempatan telah diset semula.",
    },
  },
  analysis: {
    title: {
      en: "Student SPM Readiness & Analysis",
      ms: "Analisis & Tahap Kesediaan SPM Pelajar",
    },
    subtitle: {
      en: "Live calculation of how ready you are for SPM based on accuracy, chapter coverage, and trial drills.",
      ms: "Pengiraan langsung tahap kesediaan anda untuk SPM berdasarkan ketepatan, liputan bab, dan latihan percubaan.",
    },
    overallReadiness: { en: "Overall Exam Readiness", ms: "Kesediaan Peperiksaan Keseluruhan" },
    projectedGrade: { en: "Projected SPM Grade", ms: "Unjuran Gred SPM" },
    accuracyRate: { en: "Question Accuracy", ms: "Ketepatan Soalan" },
    chapterCoverage: { en: "Chapter Coverage", ms: "Liputan Bab" },
    formulaTitle: { en: "How Your % Is Calculated", ms: "Bagaimana % Anda Dikira" },
    formulaDesc: {
      en: "Readiness % = (Accuracy × 50%) + (Chapter Coverage × 30%) + (Mock & Prediction Drills × 20%).",
      ms: "% Kesediaan = (Ketepatan × 50%) + (Liputan Bab × 30%) + (Latihan Ramalan & Percubaan × 20%).",
    },
    subjectBreakdown: { en: "Subject Mastery Breakdown", ms: "Pecahan Penguasaan Mengikut Subjek" },
    weakTopics: { en: "Focus Areas (Weak Chapters < 60%)", ms: "Topik Perlu Fokus (Bab Lemah < 60%)" },
    strongTopics: { en: "Strong Areas (>= 80%)", ms: "Topik Kukuh (>= 80%)" },
    noAttemptsYet: {
      en: "Answer questions in Learn, Predictions, or MRSM/SBP Papers to generate your personal score. Below is your live tracker:",
      ms: "Jawab soalan di Belajar, Ramalan, atau Kertas MRSM/SBP untuk jana skor peribadi anda:",
    },
  },
  declaration: {
    title: {
      en: "Ownership & Anti-Plagiarism Declaration",
      ms: "Deklarasi Hak Milik & Anti-Plagiarisme",
    },
    subtitle: {
      en: "Official intellectual property notice and academic integrity declaration for Examku.",
      ms: "Notis harta intelek rasmi dan deklarasi integriti akademik untuk Examku.",
    },
    statementHeading: {
      en: "This Application Is Original Property of the Creator — No Plagiarism Allowed",
      ms: "Aplikasi Ini Adalah Hak Milik Asli Pencipta — Plagiarisme Dilarang Sama Sekali",
    },
  },
} as const;
