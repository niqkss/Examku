import type { LocalizedText } from "./i18n";
import type { SpmOption } from "./spm-data";

export type YearlyPatternTopic = {
  topicId: string;
  form: 4 | 5;
  topicName: LocalizedText;
  yearsAppeared: number[]; // e.g. [2019, 2020, 2021, 2022, 2023, 2024, 2025]
  paperSection: LocalizedText;
  repeatedPatternNote: LocalizedText;
};

export type SpmPredictionQuestion = {
  id: string;
  subjectId: string;
  form: 4 | 5;
  probabilityPct: number;
  patternBasis: LocalizedText;
  paperType: string; // e.g. "Kertas 1 / Paper 1" or "Kertas 2 (KBAT)"
  question: LocalizedText;
  options: SpmOption[];
  markingScheme: LocalizedText;
};

export const SPM_YEARS = [2019, 2020, 2021, 2022, 2023, 2024, 2025] as const;

export const SPM_PATTERNS_BY_SUBJECT: Record<string, YearlyPatternTopic[]> = {
  sejarah: [
    {
      topicId: "sej-pat-1",
      form: 4,
      topicName: {
        en: "Melaka Laws & Malay Sultanate Administration",
        ms: "Hukum Kanun Melaka & Pentadbiran Kesultanan Melaka",
      },
      yearsAppeared: [2019, 2020, 2021, 2022, 2023, 2024, 2025],
      paperSection: { en: "Paper 1 & Paper 2 (Part A)", ms: "Kertas 1 & Kertas 2 (Bahagian A)" },
      repeatedPatternNote: {
        en: "Appears every single year (100%): usually compares Hukum Kanun Melaka vs Undang-Undang Laut Melaka.",
        ms: "Keluar setiap tahun (100%): kerap membandingkan Hukum Kanun Melaka dengan Undang-Undang Laut Melaka.",
      },
    },
    {
      topicId: "sej-pat-2",
      form: 4,
      topicName: {
        en: "Malayan Union 1946 vs Federation of Malaya 1948",
        ms: "Malayan Union 1946 & Persekutuan Tanah Melayu 1948",
      },
      yearsAppeared: [2019, 2021, 2022, 2023, 2024, 2025],
      paperSection: { en: "Paper 2 (Structure & Essay)", ms: "Kertas 2 (Struktur & Esei)" },
      repeatedPatternNote: {
        en: "6/7 years pattern: asks reasons Malays opposed Malayan Union and benefits of PTM 1948.",
        ms: "Corak 6/7 tahun: menyoal sebab penentangan Malayan Union dan kepentingan PTM 1948.",
      },
    },
    {
      topicId: "sej-pat-3",
      form: 5,
      topicName: {
        en: "Federal Constitution & Constitutional Monarchy",
        ms: "Perlembagaan Persekutuan & Raja Berperlembagaan",
      },
      yearsAppeared: [2020, 2021, 2022, 2023, 2024, 2025],
      paperSection: { en: "Paper 2 (KBAT Essay)", ms: "Kertas 2 (Esei KBAT)" },
      repeatedPatternNote: {
        en: "Consistent KSSM essay focus: discretionary powers of YDPA & 3 branches of government.",
        ms: "Fokus esei KSSM tetap: kuasa budi bicara YDPA & pengasingan tiga badan kerajaan.",
      },
    },
  ],
  sains: [
    {
      topicId: "sci-pat-1",
      form: 4,
      topicName: {
        en: "Genetics: Mitosis, Meiosis & Inheritance",
        ms: "Genetik: Mitosis, Meiosis & Pewarisan",
      },
      yearsAppeared: [2019, 2020, 2021, 2022, 2023, 2024, 2025],
      paperSection: { en: "Paper 2 Section B", ms: "Kertas 2 Bahagian B" },
      repeatedPatternNote: {
        en: "100% recurring diagram question comparing Mitosis/Meiosis or predicting offspring ratio.",
        ms: "Soalan rajah berulang 100%: membandingkan Mitosis/Meiosis atau meramal nisbah anak.",
      },
    },
    {
      topicId: "sci-pat-2",
      form: 5,
      topicName: {
        en: "Rate of Reaction Experiments",
        ms: "Eksperimen Kadar Tindak Balas",
      },
      yearsAppeared: [2019, 2021, 2022, 2023, 2024, 2025],
      paperSection: { en: "Paper 2 Section A (Experiment)", ms: "Kertas 2 Bahagian A (Eksperimen)" },
      repeatedPatternNote: {
        en: "6/7 years Section A hypothesis/variables question on size of reactant, temperature, or concentration.",
        ms: "Corak 6/7 tahun Bahagian A (hipotesis & pemboleh ubah) melibatkan saiz bahan, suhu atau kepekatan.",
      },
    },
  ],
  matematik: [
    {
      topicId: "math-pat-1",
      form: 4,
      topicName: {
        en: "Number Bases (Asas 2, 5, 8, 10)",
        ms: "Asas Nombor (Asas 2, 5, 8, 10)",
      },
      yearsAppeared: [2019, 2020, 2021, 2022, 2023, 2024, 2025],
      paperSection: { en: "Paper 1 (3-4 Questions)", ms: "Kertas 1 (3-4 Soalan)" },
      repeatedPatternNote: {
        en: "Guaranteed 3+ objective questions every year: addition/subtraction in base 2/5/8 & digit value.",
        ms: "Wajib keluar setiap tahun (3+ soalan objektif): tambah/tolak asas 2/5/8 dan nilai digit.",
      },
    },
    {
      topicId: "math-pat-2",
      form: 5,
      topicName: {
        en: "Matrices & Simultaneous Linear Equations",
        ms: "Matriks & Persamaan Linear Serentak",
      },
      yearsAppeared: [2019, 2020, 2021, 2022, 2023, 2024, 2025],
      paperSection: { en: "Paper 2 Section A/B", ms: "Kertas 2 Bahagian A/B" },
      repeatedPatternNote: {
        en: "100% yearly pattern: 2 marks for finding k (no inverse) + 4 marks solving simultaneous equations via inverse matrix.",
        ms: "Corak tetap setiap tahun: cari nilai k (tiada songsang) + selesai persamaan linear serentak.",
      },
    },
  ],
  "pendidikan-islam": [
    {
      topicId: "pi-pat-1",
      form: 4,
      topicName: {
        en: "Fekah: Hajj, Umrah & Types of Dam",
        ms: "Fekah: Ibadat Haji, Umrah & Jenis Dam",
      },
      yearsAppeared: [2019, 2020, 2021, 2022, 2023, 2024, 2025],
      paperSection: { en: "Paper 1 (Fekah)", ms: "Kertas 1 (Fekah)" },
      repeatedPatternNote: {
        en: "Appears every year: differentiating Rukun vs Wajib Haji and situational KBAT on Dam.",
        ms: "Keluar setiap tahun: perbezaan Rukun dan Wajib Haji serta situasi KBAT mengenai Dam.",
      },
    },
    {
      topicId: "pi-pat-2",
      form: 5,
      topicName: {
        en: "Sirah: Abbasid & Uthmaniyah Golden Era",
        ms: "Sirah: Kegemilangan Kerajaan Abbasiyah & Uthmaniyah",
      },
      yearsAppeared: [2020, 2021, 2022, 2023, 2024, 2025],
      paperSection: { en: "Paper 1 (Sirah & Tamadun)", ms: "Kertas 1 (Sirah & Tamadun)" },
      repeatedPatternNote: {
        en: "6/7 years pattern: lessons (iktibar) from leadership & contributions to science/knowledge.",
        ms: "Corak 6/7 tahun: iktibar kepimpinan dan sumbangan dalam bidang keilmuan.",
      },
    },
  ],
  physics: [
    {
      topicId: "phy-pat-1",
      form: 4,
      topicName: {
        en: "Force & Motion I: Momentum, Impulse & Safety",
        ms: "Daya & Gerakan I: Momentum, Impuls & Keselamatan",
      },
      yearsAppeared: [2019, 2020, 2021, 2022, 2023, 2024, 2025],
      paperSection: { en: "Paper 1 & Paper 2 Section B/C", ms: "Kertas 1 & Kertas 2 Bahagian B/C" },
      repeatedPatternNote: {
        en: "100% recurring modification essay (10 marks): design safer vehicle / rocket / sports gear using F = mv-mu / t.",
        ms: "Esei modifikasi wajib (10 markah): rekabentuk ciri keselamatan menggunakan konsep daya impuls.",
      },
    },
    {
      topicId: "phy-pat-2",
      form: 5,
      topicName: {
        en: "Electricity: EMF, Internal Resistance & Power",
        ms: "Elektrik: D.G.E, Rintangan Dalam & Kuasa",
      },
      yearsAppeared: [2019, 2021, 2022, 2023, 2024, 2025],
      paperSection: { en: "Paper 2 & Paper 3", ms: "Kertas 2 & Kertas 3" },
      repeatedPatternNote: {
        en: "6/7 years graph & calculation pattern: E = V + Ir gradient interpretation.",
        ms: "Corak graf & pengiraan 6/7 tahun: tafsiran kecerunan graf V melawan I.",
      },
    },
  ],
  chemistry: [
    {
      topicId: "chem-pat-1",
      form: 4,
      topicName: {
        en: "Salts & Qualitative Analysis (QA)",
        ms: "Garam & Analisis Kualitatif",
      },
      yearsAppeared: [2019, 2020, 2021, 2022, 2023, 2024, 2025],
      paperSection: { en: "Paper 2 Section B/C", ms: "Kertas 2 Bahagian B/C" },
      repeatedPatternNote: {
        en: "100% yearly pattern: identifying cations/anions via NaOH/NH₃ tests + precipitation reaction steps.",
        ms: "Corak tetap setiap tahun: ujian kation/anion dengan NaOH/NH₃ serta langkah penyediaan garam.",
      },
    },
    {
      topicId: "chem-pat-2",
      form: 5,
      topicName: {
        en: "Redox Equilibrium & Voltaic/Electrolytic Cells",
        ms: "Keseimbangan Redoks & Sel Kimia/Elektrolisis",
      },
      yearsAppeared: [2020, 2021, 2022, 2023, 2024, 2025],
      paperSection: { en: "Paper 2 Section A/C", ms: "Kertas 2 Bahagian A/C" },
      repeatedPatternNote: {
        en: "6/7 years pattern: comparing E° values, half-equations at anode/cathode & observation changes.",
        ms: "Corak 6/7 tahun: membandingkan nilai E°, setengah persamaan anod/katod & pemerhatian.",
      },
    },
  ],
  biology: [
    {
      topicId: "bio-pat-1",
      form: 4,
      topicName: {
        en: "Movement Across Plasma Membrane (Osmosis)",
        ms: "Pergerakan Bahan Merentasi Membran Plasma",
      },
      yearsAppeared: [2019, 2020, 2021, 2022, 2023, 2024, 2025],
      paperSection: { en: "Paper 2 & Paper 3", ms: "Kertas 2 & Kertas 3" },
      repeatedPatternNote: {
        en: "100% yearly pattern: potato strip / plant cell in sucrose concentration (plasmolysis & deplasmolysis).",
        ms: "Corak tetap setiap tahun: jalur ubi kentang dalam larutan sukrosa (plasmolisis & deplasmolisis).",
      },
    },
    {
      topicId: "bio-pat-2",
      form: 5,
      topicName: {
        en: "Inheritance & Genetic Diagrams",
        ms: "Pewarisan & Rajah Skema Genetik",
      },
      yearsAppeared: [2019, 2021, 2022, 2023, 2024, 2025],
      paperSection: { en: "Paper 2 Section A/B", ms: "Kertas 2 Bahagian A/B" },
      repeatedPatternNote: {
        en: "6/7 years pattern: drawing monohybrid/sex-linked inheritance schematic diagrams.",
        ms: "Corak 6/7 tahun: melukis rajah skema kacukan monohibrid atau terangkai seks.",
      },
    },
  ],
  addmaths: [
    {
      topicId: "add-pat-1",
      form: 4,
      topicName: {
        en: "Quadratic Functions & Discriminant",
        ms: "Fungsi Kuadratik & Pembezalayan",
      },
      yearsAppeared: [2019, 2020, 2021, 2022, 2023, 2024, 2025],
      paperSection: { en: "Paper 1 (2-3 Questions)", ms: "Kertas 1 (2-3 Soalan)" },
      repeatedPatternNote: {
        en: "100% yearly pattern: finding range of p/k using b² - 4ac > 0, = 0, or < 0, plus completing the square.",
        ms: "Corak setiap tahun: mencari julat nilai menggunakan pembezalayan & penyempurnaan kuasa dua.",
      },
    },
    {
      topicId: "add-pat-2",
      form: 5,
      topicName: {
        en: "Differentiation & Integration (Area / Volume)",
        ms: "Pembezaan & Pengamiran (Luas / Isi Padu)",
      },
      yearsAppeared: [2019, 2020, 2021, 2022, 2023, 2024, 2025],
      paperSection: { en: "Paper 2 Section B", ms: "Kertas 2 Bahagian B" },
      repeatedPatternNote: {
        en: "100% yearly pattern: tangent/normal equation + maximum/minimum problems + shaded region area.",
        ms: "Corak setiap tahun: persamaan tangen/normal + masalah maksimum/minimum + luas rantau berlorek.",
      },
    },
  ],
};

export const SPM_PREDICTIONS: SpmPredictionQuestion[] = [
  {
    id: "pred-sej-1",
    subjectId: "sejarah",
    form: 5,
    probabilityPct: 94,
    patternBasis: {
      en: "Appeared in SPM 2021, 2023, 2024 & SBP/MRSM Trial 2025",
      ms: "Keluar dalam SPM 2021, 2023, 2024 & Percubaan SBP/MRSM 2025",
    },
    paperType: "Kertas 1 / Paper 1 (KBAT)",
    question: {
      en: "Which factor most strongly guarantees the continuous sovereignty of Malaysia in facing modern cyber threats?",
      ms: "Apakah langkah paling berkesan untuk mengekalkan kedaulatan Malaysia dalam menghadapi ancaman siber masa kini?",
    },
    options: [
      {
        id: "a",
        text: {
          en: "Strengthening cybersecurity defense, national unity, and rule of law",
          ms: "Memperkukuh pertahanan keselamatan siber, perpaduan rakyat dan kedaulatan undang-undang",
        },
        correct: true,
      },
      {
        id: "b",
        text: { en: "Closing all international diplomatic missions", ms: "Menutup semua pejabat kedutaan luar negara" },
        correct: false,
      },
      {
        id: "c",
        text: { en: "Abolishing parliamentary elections", ms: "Memansuhkan pilihan raya parlimen" },
        correct: false,
      },
      {
        id: "d",
        text: { en: "Banning all digital commerce", ms: "Mengharamkan semua perdagangan digital" },
        correct: false,
      },
    ],
    markingScheme: {
      en: "F1: Mempertahankan keselamatan siber & sempadan negara; H1: Kerjasama rakyat & kerajaan; C1: Akta Keselamatan Siber.",
      ms: "F1: Mempertahankan keselamatan siber negara; H1: Kerjasama erat rakyat dan kerajaan; C1: Penguatkuasaan undang-undang siber.",
    },
  },
  {
    id: "pred-sci-1",
    subjectId: "sains",
    form: 5,
    probabilityPct: 91,
    patternBasis: {
      en: "Appeared in SPM 2020, 2022, 2024 & MRSM Trial 2025",
      ms: "Keluar dalam SPM 2020, 2022, 2024 & Percubaan MRSM 2025",
    },
    paperType: "Kertas 2 Bahagian A",
    question: {
      en: "When temperature of sodium thiosulphate solution increases from 30°C to 50°C, what happens to the time taken for the 'X' mark to disappear?",
      ms: "Apabila suhu larutan natrium tiosulfat meningkat dari 30°C ke 50°C, apakah yang berlaku kepada masa untuk tanda 'X' hilang?",
    },
    options: [
      {
        id: "a",
        text: { en: "Time decreases because rate of reaction increases", ms: "Masa berkurang kerana kadar tindak balas meningkat" },
        correct: true,
      },
      {
        id: "b",
        text: { en: "Time increases because particles move slower", ms: "Masa bertambah kerana zarah bergerak perlahan" },
        correct: false,
      },
      {
        id: "c",
        text: { en: "Time remains constant", ms: "Masa tidak berubah" },
        correct: false,
      },
      {
        id: "d",
        text: { en: "No sulfur precipitate forms", ms: "Tiada mendakan sulfur terbentuk" },
        correct: false,
      },
    ],
    markingScheme: {
      en: "Higher temperature → higher kinetic energy → faster particle movement → higher frequency of effective collisions → shorter time.",
      ms: "Suhu tinggi → tenaga kinetik zarah meningkat → frekuensi perlanggaran berkesan bertambah → masa diambil lebih singkat.",
    },
  },
  {
    id: "pred-math-1",
    subjectId: "matematik",
    form: 4,
    probabilityPct: 96,
    patternBasis: {
      en: "100% yearly pattern (2019–2025) + SBP Trial 2025",
      ms: "Corak 100% setiap tahun (2019–2025) + Percubaan SBP 2025",
    },
    paperType: "Kertas 1",
    question: {
      en: "Calculate 1101₂ + 111₂ and express the answer in base 2.",
      ms: "Hitung 1101₂ + 111₂ dan nyatakan jawapan dalam asas 2.",
    },
    options: [
      { id: "a", text: { en: "10100₂", ms: "10100₂" }, correct: true },
      { id: "b", text: { en: "10010₂", ms: "10010₂" }, correct: false },
      { id: "c", text: { en: "11000₂", ms: "11000₂" }, correct: false },
      { id: "d", text: { en: "10110₂", ms: "10110₂" }, correct: false },
    ],
    markingScheme: {
      en: "1101₂ = 13₁₀ and 111₂ = 7₁₀. Sum = 20₁₀ = 16 + 4 = 10100₂.",
      ms: "1101₂ = 13₁₀ dan 111₂ = 7₁₀. Jumlah = 20₁₀ = 10100₂.",
    },
  },
  {
    id: "pred-pi-1",
    subjectId: "pendidikan-islam",
    form: 4,
    probabilityPct: 89,
    patternBasis: {
      en: "Repeated in SPM 2021, 2023 & MRSM Trial 2024/2025",
      ms: "Berulang dalam SPM 2021, 2023 & Percubaan MRSM 2024/2025",
    },
    paperType: "Kertas 1 (Fekah)",
    question: {
      en: "Ahmad enters Ihram at Miqat without throwing Jamrah Aqabah. Is his Hajj valid?",
      ms: "Ahmad berniat Ihram di Miqat tetapi tidak melontar Jamrah Aqabah. Adakah hajinya sah?",
    },
    options: [
      {
        id: "a",
        text: { en: "Valid, provided he pays Dam", ms: "Sah, tetapi wajib membayar Dam kerana melanggar Wajib Haji" },
        correct: true,
      },
      {
        id: "b",
        text: { en: "Invalid and must repeat next year", ms: "Tidak sah dan wajib diulang tahun hadapan" },
        correct: false,
      },
      {
        id: "c",
        text: { en: "Valid with no Dam required", ms: "Sah tanpa dikenakan Dam" },
        correct: false,
      },
      {
        id: "d",
        text: { en: "Automatically becomes Umrah", ms: "Bertukar menjadi Umrah secara automatik" },
        correct: false,
      },
    ],
    markingScheme: {
      en: "Melontar Jamrah is Wajib Haji (not Rukun). Leaving Wajib Haji does not invalidate Hajj, but requires Dam.",
      ms: "Melontar Jamrah ialah Wajib Haji. Haji tetap sah tetapi berdosa jika sengaja dan wajib membayar Dam.",
    },
  },
  {
    id: "pred-phy-1",
    subjectId: "physics",
    form: 4,
    probabilityPct: 93,
    patternBasis: {
      en: "Appeared in SPM 2019, 2021, 2023, 2024 & SBP 2025",
      ms: "Keluar dalam SPM 2019, 2021, 2023, 2024 & SBP 2025",
    },
    paperType: "Kertas 2 Bahagian B (KBAT)",
    question: {
      en: "Why does a high jumper land on a thick soft mattress instead of hard ground?",
      ms: "Mengapakah atlet lompat tinggi mendarat di atas tilam tebal yang lembut dan bukan tanah keras?",
    },
    options: [
      {
        id: "a",
        text: {
          en: "Thick soft mattress lengthens stopping time and decreases impulsive force",
          ms: "Tilam tebal memanjangkan masa hentaman lalu mengurangkan daya impuls",
        },
        correct: true,
      },
      {
        id: "b",
        text: { en: "Increases change of momentum", ms: "Menambahkan perubahan momentum atlet" },
        correct: false,
      },
      {
        id: "c",
        text: { en: "Reduces gravitational acceleration g", ms: "Mengurangkan pecutan graviti g" },
        correct: false,
      },
      {
        id: "d",
        text: { en: "Increases impulsive force", ms: "Menambahkan daya impuls" },
        correct: false,
      },
    ],
    markingScheme: {
      en: "1. Soft mattress compresses to increase time of impact (t). 2. F = (mv - mu)/t, thus impulsive force F decreases and prevents injury.",
      ms: "1. Permukaan lembut memanjangkan masa hentaman (t). 2. Daya impuls berkadar songsang dengan masa, mengelakkan kecederaan.",
    },
  },
  {
    id: "pred-chem-1",
    subjectId: "chemistry",
    form: 5,
    probabilityPct: 92,
    patternBasis: {
      en: "Appeared in SPM 2021, 2022, 2024 & MRSM 2025",
      ms: "Keluar dalam SPM 2021, 2022, 2024 & MRSM 2025",
    },
    paperType: "Kertas 2 (Redoks)",
    question: {
      en: "Given E°(Zn²⁺/Zn) = -0.76 V and E°(Cu²⁺/Cu) = +0.34 V. What is the voltage E°cell of the Daniel cell?",
      ms: "Diberi E°(Zn²⁺/Zn) = -0.76 V dan E°(Cu²⁺/Cu) = +0.34 V. Hitung voltan sel E°sel bagi sel Daniel.",
    },
    options: [
      { id: "a", text: { en: "+1.10 V", ms: "+1.10 V" }, correct: true },
      { id: "b", text: { en: "+0.42 V", ms: "+0.42 V" }, correct: false },
      { id: "c", text: { en: "-1.10 V", ms: "-1.10 V" }, correct: false },
      { id: "d", text: { en: "-0.42 V", ms: "-0.42 V" }, correct: false },
    ],
    markingScheme: {
      en: "E°cell = E°(cathode) - E°(anode) = +0.34 - (-0.76) = +1.10 V.",
      ms: "E°sel = E°(katod) - E°(anod) = +0.34 - (-0.76) = +1.10 V.",
    },
  },
  {
    id: "pred-bio-1",
    subjectId: "biology",
    form: 4,
    probabilityPct: 90,
    patternBasis: {
      en: "Appeared in SPM 2020, 2022, 2023, 2024 & SBP 2025",
      ms: "Keluar dalam SPM 2020, 2022, 2023, 2024 & SBP 2025",
    },
    paperType: "Kertas 2 Bahagian A",
    question: {
      en: "Why does a mustard green stem curve outwards when immersed in distilled water?",
      ms: "Mengapakah jalur batang sawi melengkung ke luar apabila direndam di dalam air suling?",
    },
    options: [
      {
        id: "a",
        text: {
          en: "Epidermal cuticle blocks water while inner parenchyma cells absorb water, expand, and push outward",
          ms: "Sel parenkima dalaman menyerap air secara osmosis dan mengembang lebih banyak berbanding epidermis berkutikel",
        },
        correct: true,
      },
      {
        id: "b",
        text: { en: "Inner cells undergo plasmolysis", ms: "Sel bahagian dalam mengalami plasmolisis" },
        correct: false,
      },
      {
        id: "c",
        text: { en: "Cuticle absorbs water faster", ms: "Kutikel menyerap air lebih pantas" },
        correct: false,
      },
      {
        id: "d",
        text: { en: "Water moves out of the stem", ms: "Air keluar daripada batang sawi" },
        correct: false,
      },
    ],
    markingScheme: {
      en: "Distilled water is hypotonic; inner parenchyma swells more than waxy outer epidermis, causing outward curvature.",
      ms: "Air suling bersifat hipotonik; sel parenkima menjadi segah dan memanjang melebihi epidermis luar yang kalis air.",
    },
  },
  {
    id: "pred-add-1",
    subjectId: "addmaths",
    form: 5,
    probabilityPct: 95,
    patternBasis: {
      en: "100% yearly SPM Paper 1/2 pattern + MRSM & SBP 2025",
      ms: "Corak 100% SPM setiap tahun + Percubaan MRSM & SBP 2025",
    },
    paperType: "Kertas 2 Bahagian A",
    question: {
      en: "Find the x-coordinate of the turning point on the curve y = x² - 8x + 5.",
      ms: "Cari koordinat-x bagi titik pusingan pada lengkung y = x² - 8x + 5.",
    },
    options: [
      { id: "a", text: { en: "x = 4", ms: "x = 4" }, correct: true },
      { id: "b", text: { en: "x = -4", ms: "x = -4" }, correct: false },
      { id: "c", text: { en: "x = 8", ms: "x = 8" }, correct: false },
      { id: "d", text: { en: "x = 2", ms: "x = 2" }, correct: false },
    ],
    markingScheme: {
      en: "At turning point, dy/dx = 0 → 2x - 8 = 0 → x = 4.",
      ms: "Pada titik pusingan, dy/dx = 0 → 2x - 8 = 0 → x = 4.",
    },
  },
];
