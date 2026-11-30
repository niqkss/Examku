import type { LocalizedText } from "./i18n";
import type { SpmQuestion } from "./spm-data";

export type ExtraTrialPaper = {
  id: string;
  source: "MRSM" | "SBP";
  year: number;
  form: 4 | 5;
  subjectId: string;
  title: LocalizedText;
  durationMinutes: number;
  difficulty: LocalizedText;
  questions: SpmQuestion[];
};

export const EXTRA_TRIAL_PAPERS: ExtraTrialPaper[] = [
  {
    id: "mrsm-sej-2025",
    source: "MRSM",
    year: 2025,
    form: 5,
    subjectId: "sejarah",
    title: {
      en: "MRSM Trial SPM 2025 — Sejarah (Set 1)",
      ms: "Percubaan SPM MRSM 2025 — Sejarah (Set 1)",
    },
    durationMinutes: 20,
    difficulty: { en: "KBAT / High", ms: "KBAT / Tinggi" },
    questions: [
      {
        id: "mrsm-sej-q1",
        type: "SELECT",
        yearTag: "MRSM 2025",
        question: {
          en: "Which commission was tasked with drafting the 1957 Federal Constitution of Malaya?",
          ms: "Suruhanjaya manakah yang dipertanggungjawabkan untuk merangka Perlembagaan Persekutuan Tanah Melayu 1957?",
        },
        options: [
          { id: "a", text: { en: "Reid Commission", ms: "Suruhanjaya Reid" }, correct: true },
          { id: "b", text: { en: "Cobbold Commission", ms: "Suruhanjaya Cobbold" }, correct: false },
          { id: "c", text: { en: "Barnes Committee", ms: "Jawatankuasa Barnes" }, correct: false },
          { id: "d", text: { en: "Briggs Plan", ms: "Rancangan Briggs" }, correct: false },
        ],
        explanation: {
          en: "The Reid Commission (1956), chaired by Lord William Reid, drafted the independent 1957 Constitution; Cobbold Commission surveyed Sabah & Sarawak in 1962.",
          ms: "Suruhanjaya Reid (1956) merangka Perlembagaan 1957, manakala Suruhanjaya Cobbold meninjau pandangan rakyat Sabah dan Sarawak.",
        },
      },
      {
        id: "mrsm-sej-q2",
        type: "KBAT",
        yearTag: "MRSM 2025",
        question: {
          en: "How did the 'Sistem Ahli' (1951) prepare local leaders for self-governance?",
          ms: "Bagaimanakah Sistem Ahli (1951) melatih pemimpin tempatan ke arah berkerajaan sendiri?",
        },
        options: [
          {
            id: "a",
            text: {
              en: "Local leaders were appointed to helm key portfolios like Home Affairs & Education",
              ms: "Pemimpin tempatan dilantik menerajui portfolio penting seperti Hal Ehwal Dalam Negeri & Pelajaran",
            },
            correct: true,
          },
          {
            id: "b",
            text: { en: "All British officers left Malaya immediately", ms: "Semua pegawai British berundur serta-merta" },
            correct: false,
          },
          {
            id: "c",
            text: { en: "Only the Sultan could pass municipal taxes", ms: "Hanya Sultan berkuasa meluluskan cukai bandaran" },
            correct: false,
          },
          {
            id: "d",
            text: { en: "Created a single-party parliament", ms: "Mewujudkan parlimen satu parti" },
            correct: false,
          },
        ],
        explanation: {
          en: "Sistem Ahli served as a cabinet-style training ground (1951–1955) for Dato' Onn Jaafar, E.E.C. Thuraisingham, Tunku Yaacob, and others.",
          ms: "Sistem Ahli melatih tokoh tempatan mentadbir jabatan kerajaan seperti sistem kabinet sebelum pilihan raya 1955.",
        },
      },
    ],
  },
  {
    id: "sbp-phy-2025",
    source: "SBP",
    year: 2025,
    form: 5,
    subjectId: "physics",
    title: {
      en: "SBP Trial SPM 2025 — Physics (Optics & Electromagnetism)",
      ms: "Percubaan SPM SBP 2025 — Fizik (Optik & Keelektromagnetan)",
    },
    durationMinutes: 25,
    difficulty: { en: "HOTS / Intensive", ms: "KBAT / Intensif" },
    questions: [
      {
        id: "sbp-phy-q1",
        type: "SELECT",
        yearTag: "SBP 2025",
        question: {
          en: "Which condition is mandatory for Total Internal Reflection (Pantulan Dalam Penuh) to occur?",
          ms: "Apakah syarat wajib untuk berlakunya Pantulan Dalam Penuh?",
        },
        options: [
          {
            id: "a",
            text: {
              en: "Light travels from denser to less dense medium and angle of incidence > critical angle (i > c)",
              ms: "Cahaya bergerak dari medium lebih tumpat ke kurang tumpat dan sudut tuju melebihi sudut genting (i > c)",
            },
            correct: true,
          },
          {
            id: "b",
            text: { en: "Light travels from air to glass with i < c", ms: "Cahaya bergerak dari udara ke kaca dengan i < c" },
            correct: false,
          },
          {
            id: "c",
            text: { en: "Angle of incidence equals 0°", ms: "Sudut tuju bersamaan 0°" },
            correct: false,
          },
          {
            id: "d",
            text: { en: "Wavelength must increase in glass", ms: "Panjang gelombang mesti bertambah di dalam kaca" },
            correct: false,
          },
        ],
        explanation: {
          en: "Total internal reflection occurs in optical fibres and diamonds when light moves from high n to low n with i > c.",
          ms: "Pantulan dalam penuh berlaku apabila cahaya dari medium berketumpatan optik tinggi ke rendah mempunyai sudut tuju i > c.",
        },
      },
      {
        id: "sbp-phy-q2",
        type: "KBAT",
        yearTag: "SBP 2025",
        question: {
          en: "Why is a laminated soft iron core used in a transformer?",
          ms: "Mengapakah teras besi lembut berlamina digunakan di dalam transformer?",
        },
        options: [
          {
            id: "a",
            text: {
              en: "Easily magnetised/demagnetised and reduces eddy current energy loss",
              ms: "Mudah dimagnet/dinyahmagnet dan mengurangkan kehilangan tenaga akibat arus pusar",
            },
            correct: true,
          },
          {
            id: "b",
            text: { en: "Increases coil electrical resistance", ms: "Meningkatkan rintangan dawai gegelung" },
            correct: false,
          },
          {
            id: "c",
            text: { en: "Prevents DC from becoming AC", ms: "Menghalang arus terus daripada berubah" },
            correct: false,
          },
          {
            id: "d",
            text: { en: "Stores static charge permanently", ms: "Menyimpan cas statik secara kekal" },
            correct: false,
          },
        ],
        explanation: {
          en: "Soft iron magnetizes/demagnetizes easily (low hysteresis loss), and lamination increases resistance against eddy currents.",
          ms: "Besi lembut mengurangkan kehilangan histerisis manakala struktur berlamina mengurangkan arus pusar yang memanaskan teras.",
        },
      },
    ],
  },
  {
    id: "mrsm-add-2025",
    source: "MRSM",
    year: 2025,
    form: 4,
    subjectId: "addmaths",
    title: {
      en: "MRSM Trial SPM 2025 — Addmaths (Logarithms & Progressions)",
      ms: "Percubaan SPM MRSM 2025 — Addmaths (Logaritma & Janjang)",
    },
    durationMinutes: 25,
    difficulty: { en: "High", ms: "Tinggi" },
    questions: [
      {
        id: "mrsm-add-q1",
        type: "SELECT",
        yearTag: "MRSM 2025",
        question: {
          en: "Solve log₂(x - 1) = 3.",
          ms: "Selesaikan log₂(x - 1) = 3.",
        },
        options: [
          { id: "a", text: { en: "x = 7", ms: "x = 7" }, correct: false },
          { id: "b", text: { en: "x = 9", ms: "x = 9" }, correct: true },
          { id: "c", text: { en: "x = 10", ms: "x = 10" }, correct: false },
          { id: "d", text: { en: "x = 6", ms: "x = 6" }, correct: false },
        ],
        explanation: {
          en: "Convert to index form: x - 1 = 2³ = 8 → x = 9.",
          ms: "Tukarkan kepada bentuk indeks: x - 1 = 2³ = 8 → x = 9.",
        },
      },
      {
        id: "mrsm-add-q2",
        type: "KBAT",
        yearTag: "MRSM 2025",
        question: {
          en: "An arithmetic progression has first term a = 5 and common difference d = 3. Find the 10th term T₁₀.",
          ms: "Satu janjang aritmetik mempunyai sebutan pertama a = 5 dan beza sepunya d = 3. Cari sebutan ke-10, T₁₀.",
        },
        options: [
          { id: "a", text: { en: "32", ms: "32" }, correct: true },
          { id: "b", text: { en: "35", ms: "35" }, correct: false },
          { id: "c", text: { en: "29", ms: "29" }, correct: false },
          { id: "d", text: { en: "30", ms: "30" }, correct: false },
        ],
        explanation: {
          en: "Tₙ = a + (n - 1)d → T₁₀ = 5 + 9(3) = 5 + 27 = 32.",
          ms: "Tₙ = a + (n - 1)d → T₁₀ = 5 + (10 - 1)(3) = 32.",
        },
      },
    ],
  },
  {
    id: "sbp-chem-2024",
    source: "SBP",
    year: 2024,
    form: 5,
    subjectId: "chemistry",
    title: {
      en: "SBP Trial SPM 2024 — Chemistry (Carbon Compounds & Thermochemistry)",
      ms: "Percubaan SPM SBP 2024 — Kimia (Sebatian Karbon & Termokimia)",
    },
    durationMinutes: 20,
    difficulty: { en: "High", ms: "Tinggi" },
    questions: [
      {
        id: "sbp-chem-q1",
        type: "SELECT",
        yearTag: "SBP 2024",
        question: {
          en: "Which reagent distinguishes propene (alkene) from propane (alkane)?",
          ms: "Reagen manakah membezakan propena (alkena) daripada propana (alkana)?",
        },
        options: [
          { id: "a", text: { en: "Bromine water (brown turns colourless)", ms: "Air bromin (perang menjadi tidak berwarna)" }, correct: true },
          { id: "b", text: { en: "Limewater", ms: "Air kapur" }, correct: false },
          { id: "c", text: { en: "Distilled water", ms: "Air suling" }, correct: false },
          { id: "d", text: { en: "Sodium hydroxide", ms: "Natrium hidroksida" }, correct: false },
        ],
        explanation: {
          en: "Alkenes have a C=C double bond that undergoes addition reaction with bromine water, decolourising reddish-brown bromine water immediately.",
          ms: "Alkena mempunyai ikatan ganda dua C=C yang menyahwarnakan air bromin perang kemerahan.",
        },
      },
    ],
  },
  {
    id: "sbp-bio-2025",
    source: "SBP",
    year: 2025,
    form: 5,
    subjectId: "biology",
    title: {
      en: "SBP Trial SPM 2025 — Biology (Ecosystem & Immunity)",
      ms: "Percubaan SPM SBP 2025 — Biologi (Ekosistem & Keimunan)",
    },
    durationMinutes: 20,
    difficulty: { en: "High", ms: "Tinggi" },
    questions: [
      {
        id: "sbp-bio-q1",
        type: "SELECT",
        yearTag: "SBP 2025",
        question: {
          en: "Which type of immunity is acquired when a baby receives antibodies from mother's breast milk?",
          ms: "Apakah jenis keimunan diperoleh apabila bayi menerima antibodi daripada susu ibu?",
        },
        options: [
          { id: "a", text: { en: "Natural passive immunity", ms: "Keimunan pasif semula jadi" }, correct: true },
          { id: "b", text: { en: "Artificial active immunity", ms: "Keimunan aktif buatan" }, correct: false },
          { id: "c", text: { en: "Natural active immunity", ms: "Keimunan aktif semula jadi" }, correct: false },
          { id: "d", text: { en: "Artificial passive immunity", ms: "Keimunan pasif buatan" }, correct: false },
        ],
        explanation: {
          en: "Natural passive immunity transfers ready-made antibodies from mother to foetus/baby via placenta or colostrum/breast milk.",
          ms: "Keimunan pasif semula jadi membekalkan antibodi sedia ada melalui plasenta atau susu ibu.",
        },
      },
    ],
  },
  {
    id: "mrsm-math-2025",
    source: "MRSM",
    year: 2025,
    form: 5,
    subjectId: "matematik",
    title: {
      en: "MRSM Trial SPM 2025 — Matematik (Taxation & Insurance)",
      ms: "Percubaan SPM MRSM 2025 — Matematik (Percukaian & Insurans)",
    },
    durationMinutes: 20,
    difficulty: { en: "KBAT", ms: "KBAT" },
    questions: [
      {
        id: "mrsm-math-q1",
        type: "KBAT",
        yearTag: "MRSM 2025",
        question: {
          en: "A car valued at RM80,000 is insured with 80% co-insurance and RM500 deductible. If insured for RM64,000 and loss is RM10,000, how much compensation is paid?",
          ms: "Sebuah rumah bernilai RM80,000 diinsuranskan dengan ko-insurans 80% dan deduktibel RM500. Jika diinsuranskan RM64,000 dan kerugian ialah RM10,000, berapakah bayaran pampasan?",
        },
        options: [
          { id: "a", text: { en: "RM9,500", ms: "RM9,500" }, correct: true },
          { id: "b", text: { en: "RM10,000", ms: "RM10,000" }, correct: false },
          { id: "c", text: { en: "RM8,000", ms: "RM8,000" }, correct: false },
          { id: "d", text: { en: "RM7,500", ms: "RM7,500" }, correct: false },
        ],
        explanation: {
          en: "Required = 80% × RM80,000 = RM64,000. Insured amount meets required amount, so compensation = Loss - Deductible = RM10,000 - RM500 = RM9,500.",
          ms: "Jumlah insurans harus dibeli = 80% × RM80,000 = RM64,000. Kerana mencukupi, pampasan = RM10,000 - RM500 = RM9,500.",
        },
      },
    ],
  },
];
