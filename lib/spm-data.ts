import type { LocalizedText } from "./i18n";
import { getAllAddedChapters } from "./spm-all-chapters";
import { EXTRA_CHAPTERS_BY_SUBJECT } from "./spm-extra-chapters";

export type SubjectCategory = "main" | "elective";
export type FormLevel = 4 | 5;

export type SpmOption = {
  id: string;
  text: LocalizedText;
  correct: boolean;
};

export type SpmQuestion = {
  id: string;
  type: "SELECT" | "KBAT";
  question: LocalizedText;
  options: SpmOption[];
  explanation: LocalizedText;
  yearTag?: string;
};

export type SpmLesson = {
  id: string;
  title: LocalizedText;
  questions: SpmQuestion[];
};

export type SpmChapter = {
  id: string;
  form: FormLevel;
  chapterNumber: number;
  title: LocalizedText;
  description: LocalizedText;
  spmFrequency: "Very High" | "High" | "Medium";
  lessons: SpmLesson[];
};

export type SpmSubject = {
  id: string;
  code: string;
  category: SubjectCategory;
  title: LocalizedText;
  shortTitle: LocalizedText;
  description: LocalizedText;
  accentColor: string;
  badgeBg: string;
  emoji: string;
  chapters: SpmChapter[];
};

const BASE_SPM_SUBJECTS: SpmSubject[] = [
  {
    id: "sejarah",
    code: "1249",
    category: "main",
    shortTitle: { en: "History", ms: "Sejarah" },
    title: { en: "History", ms: "Sejarah" },
    description: {
      en: "Compulsory pass subject covering Malaysian heritage, independence & constitutional monarchy.",
      ms: "Subjek wajib lulus merangkumi warisan negara bangsa, kemerdekaan & raja berperlembagaan.",
    },
    accentColor: "bg-amber-600",
    badgeBg: "bg-amber-100 text-amber-800 border-amber-300",
    emoji: "🏛️",
    chapters: [
      {
        id: "sej-f4-1",
        form: 4,
        chapterNumber: 1,
        title: {
          en: "Heritage of the Nation-State",
          ms: "Bab 1: Warisan Negara Bangsa",
        },
        description: {
          en: "Funan, Champa, Srivijaya, and the Melaka Sultanate administrative laws.",
          ms: "Kerajaan Alam Melayu serta keunggulan sistem pentadbiran dan undang-undang Kesultanan Melayu Melaka.",
        },
        spmFrequency: "Very High",
        lessons: [
          {
            id: "sej-f4-1-l1",
            title: {
              en: "Melaka Laws & Sovereignty",
              ms: "Undang-undang & Kedaulatan Melaka",
            },
            questions: [
              {
                id: "sej-q1",
                type: "SELECT",
                yearTag: "SPM 2022",
                question: {
                  en: "Which law code in the Melaka Sultanate contained 44 chapters covering administration and criminal penalties on land?",
                  ms: "Apakah undang-undang Kesultanan Melayu Melaka yang mengandungi 44 fasal berkaitan pentadbiran dan jenayah di darat?",
                },
                options: [
                  {
                    id: "a",
                    text: { en: "Hukum Kanun Melaka", ms: "Hukum Kanun Melaka" },
                    correct: true,
                  },
                  {
                    id: "b",
                    text: { en: "Undang-Undang Laut Melaka", ms: "Undang-Undang Laut Melaka" },
                    correct: false,
                  },
                  {
                    id: "c",
                    text: { en: "Undang-Undang 99 Perak", ms: "Undang-Undang 99 Perak" },
                    correct: false,
                  },
                  {
                    id: "d",
                    text: { en: "Batu Bersurat Terengganu", ms: "Batu Bersurat Terengganu" },
                    correct: false,
                  },
                ],
                explanation: {
                  en: "Hukum Kanun Melaka has 44 clauses governing royal duties, family law, and crimes on land, whereas Undang-Undang Laut Melaka governs maritime trade.",
                  ms: "Hukum Kanun Melaka mengandungi 44 fasal berkaitan tugas sultan, kekeluargaan, dan jenayah di darat, manakala Undang-Undang Laut Melaka berkaitan pelayaran.",
                },
              },
              {
                id: "sej-q2",
                type: "SELECT",
                yearTag: "SPM 2023",
                question: {
                  en: "In the Srivijaya Empire, what was the purpose of the Telaga Batu inscription ceremony?",
                  ms: "Dalam Kerajaan Srivijaya, apakah tujuan upacara persetiaan di Batu Bersurat Telaga Batu?",
                },
                options: [
                  {
                    id: "a",
                    text: { en: "To collect maritime port taxes", ms: "Untuk mengutip cukai pelabuhan" },
                    correct: false,
                  },
                  {
                    id: "b",
                    text: {
                      en: "To pledge loyalty to the ruler and prevent treason",
                      ms: "Untuk mengikat taat setia rakyat kepada raja dan mengelak derhaka",
                    },
                    correct: true,
                  },
                  {
                    id: "c",
                    text: { en: "To record Buddhist scripture translations", ms: "Untuk merekod terjemahan kitab Buddha" },
                    correct: false,
                  },
                  {
                    id: "d",
                    text: { en: "To appoint naval commanders", ms: "Untuk melantik Laksamana laut" },
                    correct: false,
                  },
                ],
                explanation: {
                  en: "Water was poured over the Telaga Batu stone and drunk by officials/subjects as a sacred oath of loyalty to the king of Srivijaya.",
                  ms: "Air dituangkan ke atas Batu Bersurat Telaga Batu dan diminum sebagai tanda taat setia agar tidak menderhaka kepada raja Srivijaya.",
                },
              },
              {
                id: "sej-q3",
                type: "KBAT",
                yearTag: "KBAT",
                question: {
                  en: "Which official in Melaka's Pembesar Empat Lipatan was responsible for managing foreign traders and port safety?",
                  ms: "Pembesar manakah dalam sistem Pembesar Empat Lipatan Melaka yang bertanggungjawab mengurus pedagang asing dan keselamatan pelabuhan?",
                },
                options: [
                  { id: "a", text: { en: "Bendahara", ms: "Bendahara" }, correct: false },
                  { id: "b", text: { en: "Temenggung", ms: "Temenggung" }, correct: false },
                  { id: "c", text: { en: "Syahbandar & Laksamana", ms: "Syahbandar & Laksamana" }, correct: true },
                  { id: "d", text: { en: "Penghulu Bendahari", ms: "Penghulu Bendahari" }, correct: false },
                ],
                explanation: {
                  en: "Syahbandar managed port affairs and traders, while Laksamana guarded maritime security. Penghulu Bendahari managed treasury.",
                  ms: "Syahbandar mengurus hal ehwal pelabuhan dan pedagang, manakala Laksamana menjaga keselamatan laut.",
                },
              },
            ],
          },
        ],
      },
      {
        id: "sej-f4-2",
        form: 4,
        chapterNumber: 5,
        title: {
          en: "Federation of Malaya 1948",
          ms: "Bab 5: Persekutuan Tanah Melayu 1948",
        },
        description: {
          en: "Factors leading to the 1948 Federation replacing Malayan Union.",
          ms: "Faktor penubuhan Persekutuan Tanah Melayu 1948 menggantikan Malayan Union.",
        },
        spmFrequency: "Very High",
        lessons: [
          {
            id: "sej-f4-5-l1",
            title: {
              en: "Malayan Union to PTM 1948",
              ms: "Dari Malayan Union ke PTM 1948",
            },
            questions: [
              {
                id: "sej-q4",
                type: "SELECT",
                yearTag: "SPM 2024",
                question: {
                  en: "Why did Malays strongly oppose the Malayan Union in 1946?",
                  ms: "Mengapakah orang Melayu menentang hebat Malayan Union pada tahun 1946?",
                },
                options: [
                  {
                    id: "a",
                    text: {
                      en: "Erosion of Malay Rulers' sovereignty and loose jus soli citizenship",
                      ms: "Penghakisan kuasa Raja-raja Melayu dan syarat kewarganegaraan jus soli yang longgar",
                    },
                    correct: true,
                  },
                  {
                    id: "b",
                    text: { en: "Immediate British military withdrawal", ms: "Pengunduran tentera British serta-merta" },
                    correct: false,
                  },
                  {
                    id: "c",
                    text: { en: "Increase in rubber export tariffs", ms: "Kenaikan cukai eksport getah" },
                    correct: false,
                  },
                  {
                    id: "d",
                    text: { en: "Merger of Sabah and Sarawak", ms: "Penggabungan Sabah dan Sarawak" },
                    correct: false,
                  },
                ],
                explanation: {
                  en: "Harold MacMichael obtained signatures through coercion, reducing Sultans to religious heads only and granting automatic jus soli citizenship.",
                  ms: "Sultan kehilangan kuasa pentadbiran dan kewarganegaraan jus soli yang terlalu longgar mengancam kedudukan penduduk asal.",
                },
              },
              {
                id: "sej-q5",
                type: "SELECT",
                yearTag: "SPM 2021",
                question: {
                  en: "Who chaired the Working Committee (Jawatankuasa Kerja) formed in July 1946 to draft the Federation of Malaya 1948?",
                  ms: "Siapakah yang mengetuai Jawatankuasa Kerja yang ditubuhkan pada Julai 1946 untuk merangka Persekutuan Tanah Melayu 1948?",
                },
                options: [
                  { id: "a", text: { en: "Dato' Onn Jaafar", ms: "Dato' Onn Jaafar" }, correct: false },
                  { id: "b", text: { en: "A.T. Newboult", ms: "A.T. Newboult" }, correct: true },
                  { id: "c", text: { en: "Sir Edward Gent", ms: "Sir Edward Gent" }, correct: false },
                  { id: "d", text: { en: "Tunku Abdul Rahman", ms: "Tunku Abdul Rahman" }, correct: false },
                ],
                explanation: {
                  en: "A.T. Newboult (Chief Secretary) chaired the 12-member Working Committee comprising British officials, UMNO leaders, and Sultan representatives.",
                  ms: "A.T. Newboult (Ketua Setiausaha) mempengerusikan Jawatankuasa Kerja yang merangkumi wakil British, UMNO, dan Raja-raja Melayu.",
                },
              },
            ],
          },
        ],
      },
      {
        id: "sej-f5-1",
        form: 5,
        chapterNumber: 1,
        title: {
          en: "National Sovereignty",
          ms: "Bab 1: Kedaulatan Negara",
        },
        description: {
          en: "Types of sovereignty, characteristics of a sovereign nation, and steps to protect it.",
          ms: "Jenis kedaulatan, ciri negara berdaulat, dan langkah mempertahankan kedaulatan negara.",
        },
        spmFrequency: "Very High",
        lessons: [
          {
            id: "sej-f5-1-l1",
            title: {
              en: "Concept & Pillars of Sovereignty",
              ms: "Konsep & Ciri Kedaulatan",
            },
            questions: [
              {
                id: "sej-q6",
                type: "SELECT",
                yearTag: "SPM 2023",
                question: {
                  en: "What does 'Kedaulatan Undang-undang' (Legal Sovereignty) mean in Malaysia?",
                  ms: "Apakah maksud Kedaulatan Undang-undang di Malaysia?",
                },
                options: [
                  {
                    id: "a",
                    text: {
                      en: "The government and citizens are bound by the supremacy of the Federal Constitution",
                      ms: "Kerajaan dan rakyat terikat kepada keluhuran Perlembagaan Persekutuan dan undang-undang",
                    },
                    correct: true,
                  },
                  {
                    id: "b",
                    text: { en: "Only Parliament members must obey statutes", ms: "Hanya ahli Parlimen wajib mematuhi akta" },
                    correct: false,
                  },
                  {
                    id: "c",
                    text: { en: "International courts replace local courts", ms: "Mahkamah antarabangsa menggantikan mahkamah tempatan" },
                    correct: false,
                  },
                  {
                    id: "d",
                    text: { en: "Laws change daily by decree", ms: "Undang-undang diubah setiap hari melalui titah" },
                    correct: false,
                  },
                ],
                explanation: {
                  en: "Legal sovereignty ensures fairness, stability, and equality before the law under the Federal Constitution.",
                  ms: "Kedaulatan undang-undang menjamin keadilan, keamanan serta mengekalkan kestabilan negara berteraskan Perlembagaan.",
                },
              },
            ],
          },
        ],
      },
      {
        id: "sej-f5-2",
        form: 5,
        chapterNumber: 3,
        title: {
          en: "Constitutional Monarchy & Parliamentary Democracy",
          ms: "Bab 3: Raja Berperlembagaan dan Demokrasi Berparlimen",
        },
        description: {
          en: "Role of Yang di-Pertuan Agong, Executive, Legislative, and Judiciary.",
          ms: "Peranan Yang di-Pertuan Agong serta badan Eksekutif, Perundangan, dan Kehakiman.",
        },
        spmFrequency: "Very High",
        lessons: [
          {
            id: "sej-f5-3-l1",
            title: {
              en: "Separation of Powers",
              ms: "Pengasingan Kuasa & YDPA",
            },
            questions: [
              {
                id: "sej-q7",
                type: "KBAT",
                yearTag: "SPM 2024",
                question: {
                  en: "Which discretionary power belongs to the Yang di-Pertuan Agong under the Federal Constitution?",
                  ms: "Apakah kuasa budi bicara Yang di-Pertuan Agong mengikut Perlembagaan Persekutuan?",
                },
                options: [
                  {
                    id: "a",
                    text: {
                      en: "Appointing the Prime Minister and consenting/refusing dissolution of Parliament",
                      ms: "Melantik Perdana Menteri dan memperkenan atau menolak permintaan pembubaran Parlimen",
                    },
                    correct: true,
                  },
                  {
                    id: "b",
                    text: { en: "Setting annual income tax rates", ms: "Menetapkan kadar cukai pendapatan tahunan" },
                    correct: false,
                  },
                  {
                    id: "c",
                    text: { en: "Passing state municipal by-laws", ms: "Meluluskan undang-undang kecil majlis daerah" },
                    correct: false,
                  },
                  {
                    id: "d",
                    text: { en: "Auditing private company accounts", ms: "Mengaudit akaun syarikat swasta" },
                    correct: false,
                  },
                ],
                explanation: {
                  en: "Article 40(2) grants the YDPA discretionary powers in appointing the PM, dissolving Parliament, and requesting Conference of Rulers meetings.",
                  ms: "Perkara 40(2) memberi kuasa budi bicara kepada YDPA dalam melantik PM, membubar Parlimen, dan memanggil mesyuarat Majlis Raja-Raja.",
                },
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "sains",
    code: "1511",
    category: "main",
    shortTitle: { en: "Science", ms: "Sains" },
    title: { en: "Science", ms: "Sains" },
    description: {
      en: "Core SPM Science covering health, green technology, genetics, rates of reaction & carbon compounds.",
      ms: "Sains Teras SPM merangkumi kesihatan, teknologi hijau, genetik, kadar tindak balas & sebatian karbon.",
    },
    accentColor: "bg-emerald-600",
    badgeBg: "bg-emerald-100 text-emerald-800 border-emerald-300",
    emoji: "🔬",
    chapters: [
      {
        id: "sci-f4-5",
        form: 4,
        chapterNumber: 5,
        title: { en: "Genetics", ms: "Bab 5: Genetik" },
        description: {
          en: "Mitosis, meiosis, dominant vs recessive inheritance, and mutations.",
          ms: "Mitosis, meiosis, pewarisan dominan/resesif, dan mutasi genetik.",
        },
        spmFrequency: "Very High",
        lessons: [
          {
            id: "sci-f4-5-l1",
            title: { en: "Cell Division & Inheritance", ms: "Pembahagian Sel & Pewarisan" },
            questions: [
              {
                id: "sci-q1",
                type: "SELECT",
                yearTag: "SPM 2023",
                question: {
                  en: "Where does crossing over occur during Meiosis to create genetic variation?",
                  ms: "Di fasa manakah proses pindah silang berlaku semasa Meiosis untuk menghasilkan variasi genetik?",
                },
                options: [
                  { id: "a", text: { en: "Prophase I", ms: "Profasa I" }, correct: true },
                  { id: "b", text: { en: "Metaphase II", ms: "Metafasa II" }, correct: false },
                  { id: "c", text: { en: "Anaphase I", ms: "Anafasa I" }, correct: false },
                  { id: "d", text: { en: "Telophase II", ms: "Telofasa II" }, correct: false },
                ],
                explanation: {
                  en: "Crossing over between homologous chromosomes takes place in Prophase I, exchanging genetic segments.",
                  ms: "Pindah silang antara kromosom homolog berlaku pada Profasa I untuk menukar segmen DNA.",
                },
              },
              {
                id: "sci-q2",
                type: "KBAT",
                yearTag: "SPM 2024",
                question: {
                  en: "Which chromosomal mutation results in an extra chromosome at pair 21?",
                  ms: "Mutasi kromosom manakah yang menyebabkan terdapat satu kromosom tambahan pada pasangan ke-21?",
                },
                options: [
                  { id: "a", text: { en: "Turner syndrome", ms: "Sindrom Turner" }, correct: false },
                  { id: "b", text: { en: "Down syndrome", ms: "Sindrom Down" }, correct: true },
                  { id: "c", text: { en: "Klinefelter syndrome", ms: "Sindrom Klinefelter" }, correct: false },
                  { id: "d", text: { en: "Colour blindness", ms: "Buta warna" }, correct: false },
                ],
                explanation: {
                  en: "Down syndrome (Trisomy 21) occurs when a person has 47 chromosomes with an extra copy of chromosome 21.",
                  ms: "Sindrom Down berlaku apabila individu mempunyai 47 kromosom (lebih satu kromosom pada pasangan ke-21).",
                },
              },
            ],
          },
        ],
      },
      {
        id: "sci-f5-4",
        form: 5,
        chapterNumber: 4,
        title: { en: "Rate of Reaction", ms: "Bab 4: Kadar Tindak Balas" },
        description: {
          en: "Factors affecting reaction rate: temperature, concentration, surface area & catalyst.",
          ms: "Faktor yang mempengaruhi kadar tindak balas: suhu, kepekatan, saiz bahan & mangkin.",
        },
        spmFrequency: "Very High",
        lessons: [
          {
            id: "sci-f5-4-l1",
            title: { en: "Factors & Collision Theory", ms: "Faktor Kadar Tindak Balas" },
            questions: [
              {
                id: "sci-q3",
                type: "SELECT",
                yearTag: "SPM 2022",
                question: {
                  en: "Why do smaller zinc granules react faster with hydrochloric acid than a large zinc lump?",
                  ms: "Mengapakah ketulan zink kecil bertindak balas lebih cepat dengan asid hidroklorik berbanding ketulan besar?",
                },
                options: [
                  {
                    id: "a",
                    text: { en: "Larger total surface area exposed for collisions", ms: "Jumlah luas permukaan yang terdedah untuk perlanggaran lebih besar" },
                    correct: true,
                  },
                  {
                    id: "b",
                    text: { en: "Higher activation energy", ms: "Tenaga pengaktifan menjadi lebih tinggi" },
                    correct: false,
                  },
                  {
                    id: "c",
                    text: { en: "Acid concentration decreases", ms: "Kepekatan asid berkurang" },
                    correct: false,
                  },
                  {
                    id: "d",
                    text: { en: "Catalyst is produced", ms: "Mangkin terhasil secara semula jadi" },
                    correct: false,
                  },
                ],
                explanation: {
                  en: "Breaking solids into smaller pieces increases total exposed surface area, raising the frequency of effective collisions.",
                  ms: "Saiz lebih kecil meningkatkan jumlah luas permukaan terdedah, lalu meningkatkan frekuensi perlanggaran berkesan.",
                },
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "matematik",
    code: "1449",
    category: "main",
    shortTitle: { en: "Mathematics", ms: "Matematik" },
    title: { en: "Mathematics", ms: "Matematik" },
    description: {
      en: "Quadratic equations, number bases, graphs of motion, matrices, taxes & probability.",
      ms: "Persamaan kuadratik, asas nombor, graf gerakan, matriks, percukaian & kebarangkalian.",
    },
    accentColor: "bg-blue-600",
    badgeBg: "bg-blue-100 text-blue-800 border-blue-300",
    emoji: "📐",
    chapters: [
      {
        id: "math-f4-2",
        form: 4,
        chapterNumber: 2,
        title: { en: "Number Bases", ms: "Bab 2: Asas Nombor" },
        description: {
          en: "Converting numbers between base 2, base 5, base 8, and base 10.",
          ms: "Penukaran nombor antara asas 2, asas 5, asas 8, dan asas 10.",
        },
        spmFrequency: "Very High",
        lessons: [
          {
            id: "math-f4-2-l1",
            title: { en: "Base Conversions & Addition", ms: "Penukaran & Penambahan Asas" },
            questions: [
              {
                id: "math-q1",
                type: "SELECT",
                yearTag: "SPM 2023",
                question: {
                  en: "Convert 10110₂ into base 10.",
                  ms: "Tukarkan 10110₂ kepada nombor dalam asas 10.",
                },
                options: [
                  { id: "a", text: { en: "20", ms: "20" }, correct: false },
                  { id: "b", text: { en: "22", ms: "22" }, correct: true },
                  { id: "c", text: { en: "24", ms: "24" }, correct: false },
                  { id: "d", text: { en: "18", ms: "18" }, correct: false },
                ],
                explanation: {
                  en: "(1 × 2⁴) + (0 × 2³) + (1 × 2²) + (1 × 2¹) + (0 × 2⁰) = 16 + 0 + 4 + 2 + 0 = 22.",
                  ms: "(1 × 2⁴) + (0 × 2³) + (1 × 2²) + (1 × 2¹) + (0 × 2⁰) = 16 + 4 + 2 = 22.",
                },
              },
              {
                id: "math-q2",
                type: "SELECT",
                yearTag: "SPM 2024",
                question: {
                  en: "Find the value of digit 4 in the number 342₅ in base 10.",
                  ms: "Cari nilai digit 4 bagi nombor 342₅ dalam asas 10.",
                },
                options: [
                  { id: "a", text: { en: "20", ms: "20" }, correct: true },
                  { id: "b", text: { en: "40", ms: "40" }, correct: false },
                  { id: "c", text: { en: "100", ms: "100" }, correct: false },
                  { id: "d", text: { en: "4", ms: "4" }, correct: false },
                ],
                explanation: {
                  en: "The digit 4 is in the 5¹ place value, so 4 × 5¹ = 20.",
                  ms: "Digit 4 berada pada nilai tempat 5¹, maka nilainya ialah 4 × 5¹ = 20.",
                },
              },
            ],
          },
        ],
      },
      {
        id: "math-f5-2",
        form: 5,
        chapterNumber: 2,
        title: { en: "Matrices", ms: "Bab 2: Matriks" },
        description: {
          en: "Matrix operations, inverse matrices, and solving simultaneous linear equations.",
          ms: "Operasi matriks, matriks songsang, dan penyelesaian persamaan linear serentak.",
        },
        spmFrequency: "Very High",
        lessons: [
          {
            id: "math-f5-2-l1",
            title: { en: "Determinant & Inverse Matrix", ms: "Penentu & Matriks Songsang" },
            questions: [
              {
                id: "math-q3",
                type: "KBAT",
                yearTag: "SPM 2022",
                question: {
                  en: "Matrix [[4, 2], [k, 3]] has no inverse. Find the value of k.",
                  ms: "Matriks [[4, 2], [k, 3]] tidak mempunyai matriks songsang. Cari nilai k.",
                },
                options: [
                  { id: "a", text: { en: "4", ms: "4" }, correct: false },
                  { id: "b", text: { en: "6", ms: "6" }, correct: true },
                  { id: "c", text: { en: "8", ms: "8" }, correct: false },
                  { id: "d", text: { en: "12", ms: "12" }, correct: false },
                ],
                explanation: {
                  en: "A matrix has no inverse when ad - bc = 0. Here (4)(3) - (2)(k) = 0 → 12 - 2k = 0 → k = 6.",
                  ms: "Tiada songsang apabila penentu ad - bc = 0. Jadi 4(3) - 2k = 0 → 2k = 12 → k = 6.",
                },
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pendidikan-islam",
    code: "1223",
    category: "main",
    shortTitle: { en: "Islamic Ed.", ms: "Pend. Islam" },
    title: { en: "Islamic Education", ms: "Pendidikan Islam" },
    description: {
      en: "Al-Quran, Hadith, Akidah, Fekah (Haji, Muamalat, Perkahwinan), Sirah & Akhlak.",
      ms: "Al-Quran, Hadis, Akidah, Fekah (Haji, Muamalat, Perkahwinan), Sirah & Akhlak Islamiah.",
    },
    accentColor: "bg-teal-600",
    badgeBg: "bg-teal-100 text-teal-800 border-teal-300",
    emoji: "🕌",
    chapters: [
      {
        id: "pi-f4-3",
        form: 4,
        chapterNumber: 3,
        title: { en: "Fekah: Hajj and Umrah", ms: "Fekah: Haji dan Umrah" },
        description: {
          en: "Pillars (Rukun) and obligatory acts (Wajib) of Hajj & types of Dam.",
          ms: "Rukun dan wajib Haji serta jenis-jenis Dam dalam ibadat Haji.",
        },
        spmFrequency: "Very High",
        lessons: [
          {
            id: "pi-f4-3-l1",
            title: { en: "Rukun vs Wajib Haji", ms: "Rukun dan Wajib Haji" },
            questions: [
              {
                id: "pi-q1",
                type: "SELECT",
                yearTag: "SPM 2023",
                question: {
                  en: "What happens if a pilgrim intentionally omits 'Wuquf di Arafah'?",
                  ms: "Apakah kesan jika jemaah haji meninggalkan Wuquf di Padang Arafah?",
                },
                options: [
                  {
                    id: "a",
                    text: { en: "Hajj is invalid because Wuquf is a Rukun Haji", ms: "Haji tidak sah kerana Wuquf adalah Rukun Haji" },
                    correct: true,
                  },
                  {
                    id: "b",
                    text: { en: "Valid by paying Dam Tertib", ms: "Sah dengan membayar Dam Tertib" },
                    correct: false,
                  },
                  {
                    id: "c",
                    text: { en: "Valid if replaced with Umrah", ms: "Sah jika diganti dengan Umrah" },
                    correct: false,
                  },
                  {
                    id: "d",
                    text: { en: "Only Makruh", ms: "Hanya Makruh sahaja" },
                    correct: false,
                  },
                ],
                explanation: {
                  en: "Wuquf at Arafah is one of the 6 Rukun Haji; leaving out a Rukun invalidates the Hajj and cannot be replaced by Dam.",
                  ms: "Wuquf ialah Rukun Haji. Meninggalkan Rukun menyebabkan haji tidak sah dan tidak boleh diganti dengan bayaran Dam.",
                },
              },
              {
                id: "pi-q2",
                type: "SELECT",
                yearTag: "SPM 2024",
                question: {
                  en: "Which Hajj method means performing Umrah first during Hajj months, then Hajj in the same year?",
                  ms: "Cara menunaikan haji manakah yang bermaksud mengerjakan Umrah dahulu pada bulan haji diikuti Haji pada tahun yang sama?",
                },
                options: [
                  { id: "a", text: { en: "Haji Ifrad", ms: "Haji Ifrad" }, correct: false },
                  { id: "b", text: { en: "Haji Tamattu'", ms: "Haji Tamattu'" }, correct: true },
                  { id: "c", text: { en: "Haji Qiran", ms: "Haji Qiran" }, correct: false },
                  { id: "d", text: { en: "Haji Badal", ms: "Haji Badal" }, correct: false },
                ],
                explanation: {
                  en: "Haji Tamattu' performs Umrah first then Hajj (subject to Dam); Ifrad is Hajj first; Qiran combines both in one ihram.",
                  ms: "Haji Tamattu' ialah Umrah dahulu kemudian Haji (dikenakan Dam); Ifrad ialah Haji dahulu; Qiran ialah serentak.",
                },
              },
            ],
          },
        ],
      },
      {
        id: "pi-f5-2",
        form: 5,
        chapterNumber: 4,
        title: { en: "Sirah: Abbasid & Uthmaniyah Empires", ms: "Sirah: Kerajaan Abbasiyah & Uthmaniyah" },
        description: {
          en: "Golden age of Islamic scholarship, Baitul Hikmah & administrative excellence.",
          ms: "Zaman kegemilangan keilmuan Islam, Baitul Hikmah & keunggulan pentadbiran.",
        },
        spmFrequency: "High",
        lessons: [
          {
            id: "pi-f5-2-l1",
            title: { en: "Abbasid Knowledge & Legacy", ms: "Kegemilangan Ilmu Abbasiyah" },
            questions: [
              {
                id: "pi-q3",
                type: "KBAT",
                yearTag: "SPM 2022",
                question: {
                  en: "Which famous translation and research center was established in Baghdad during the Abbasid Caliphate?",
                  ms: "Apakah pusat penterjemahan dan penyelidikan terkenal di Baghdad pada zaman Kerajaan Abbasiyah?",
                },
                options: [
                  { id: "a", text: { en: "Baitul Hikmah", ms: "Baitul Hikmah" }, correct: true },
                  { id: "b", text: { en: "Darul Arqam", ms: "Darul Arqam" }, correct: false },
                  { id: "c", text: { en: "Masjid Quba", ms: "Masjid Quba" }, correct: false },
                  { id: "d", text: { en: "Baitul Mal", ms: "Baitul Mal" }, correct: false },
                ],
                explanation: {
                  en: "Baitul Hikmah (House of Wisdom) became the global hub for translating Greek, Persian, and Indian sciences into Arabic.",
                  ms: "Baitul Hikmah menjadi pusat penterjemahan karya ilmiah Yunani, Parsi dan India serta pusat kajian sains utama.",
                },
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "physics",
    code: "4531",
    category: "elective",
    shortTitle: { en: "Physics", ms: "Fizik" },
    title: { en: "Physics", ms: "Fizik" },
    description: {
      en: "Kinematics, gravitation, heat, waves, electricity, electromagnetism & nuclear physics.",
      ms: "Daya & gerakan, kegravitian, haba, gelombang, elektrik, keelektromagnetan & fizik nuklear.",
    },
    accentColor: "bg-indigo-600",
    badgeBg: "bg-indigo-100 text-indigo-800 border-indigo-300",
    emoji: "⚡",
    chapters: [
      {
        id: "phy-f4-2",
        form: 4,
        chapterNumber: 2,
        title: { en: "Force and Motion I", ms: "Bab 2: Daya dan Gerakan I" },
        description: {
          en: "Linear motion equations, ticker tape, inertia, momentum & impulse.",
          ms: "Persamaan gerakan linear, pita detik, inersia, momentum & impuls.",
        },
        spmFrequency: "Very High",
        lessons: [
          {
            id: "phy-f4-2-l1",
            title: { en: "Momentum & Impulsive Force", ms: "Momentum & Daya Impuls" },
            questions: [
              {
                id: "phy-q1",
                type: "SELECT",
                yearTag: "SPM 2023",
                question: {
                  en: "Why are cars designed with front and rear crumple zones?",
                  ms: "Mengapakah kereta direka dengan zon mudah remuk di bahagian hadapan dan belakang?",
                },
                options: [
                  {
                    id: "a",
                    text: {
                      en: "To increase collision time and reduce impulsive force",
                      ms: "Untuk memanjangkan masa perlanggaran bagi mengurangkan daya impuls",
                    },
                    correct: true,
                  },
                  {
                    id: "b",
                    text: { en: "To increase momentum before impact", ms: "Untuk menambah momentum sebelum hentaman" },
                    correct: false,
                  },
                  {
                    id: "c",
                    text: { en: "To reduce car mass during braking", ms: "Untuk mengurangkan jisim kereta semasa membrek" },
                    correct: false,
                  },
                  {
                    id: "d",
                    text: { en: "To shorten stopping time", ms: "Untuk memendekkan masa berhenti" },
                    correct: false,
                  },
                ],
                explanation: {
                  en: "From F = (mv - mu)/t, increasing the impact duration (t) decreases the impulsive force (F) acting on passengers.",
                  ms: "Berdasarkan rumus F = (mv - mu)/t, pertambahan masa hentaman (t) mengurangkan daya impuls (F) ke atas penumpang.",
                },
              },
              {
                id: "phy-q2",
                type: "KBAT",
                yearTag: "SPM 2024",
                question: {
                  en: "A 2 kg trolley moving at 4 m/s collides and sticks to a stationary 2 kg trolley. What is their common velocity?",
                  ms: "Sebuah troli 2 kg bergerak pada 4 m/s berlanggar dan melekat dengan troli pegun 2 kg. Berapakah halaju sepunya?",
                },
                options: [
                  { id: "a", text: { en: "1 m/s", ms: "1 m/s" }, correct: false },
                  { id: "b", text: { en: "2 m/s", ms: "2 m/s" }, correct: true },
                  { id: "c", text: { en: "4 m/s", ms: "4 m/s" }, correct: false },
                  { id: "d", text: { en: "8 m/s", ms: "8 m/s" }, correct: false },
                ],
                explanation: {
                  en: "Conservation of momentum: m₁u₁ + m₂u₂ = (m₁ + m₂)v → (2)(4) + 0 = (4)v → v = 2 m/s.",
                  ms: "Prinsip keabadian momentum: (2)(4) + 0 = (2 + 2)v → 8 = 4v → v = 2 m/s.",
                },
              },
            ],
          },
        ],
      },
      {
        id: "phy-f5-3",
        form: 5,
        chapterNumber: 3,
        title: { en: "Electricity", ms: "Bab 3: Elektrik" },
        description: {
          en: "Ohm's Law, EMF & internal resistance, series/parallel circuits & electrical power.",
          ms: "Hukum Ohm, D.G.E & rintangan dalam, litar siri/selari & kuasa elektrik.",
        },
        spmFrequency: "Very High",
        lessons: [
          {
            id: "phy-f5-3-l1",
            title: { en: "EMF, Resistance & Power", ms: "D.G.E, Rintangan & Kuasa" },
            questions: [
              {
                id: "phy-q3",
                type: "SELECT",
                yearTag: "SPM 2022",
                question: {
                  en: "What happens to the effective resistance when more identical resistors are connected in parallel?",
                  ms: "Apakah yang berlaku kepada rintangan berkesan apabila lebih banyak perintang serupa disambung secara selari?",
                },
                options: [
                  { id: "a", text: { en: "Increases", ms: "Bertambah" }, correct: false },
                  { id: "b", text: { en: "Decreases", ms: "Berkurang" }, correct: true },
                  { id: "c", text: { en: "Remains unchanged", ms: "Tidak berubah" }, correct: false },
                  { id: "d", text: { en: "Becomes zero", ms: "Menjadi sifar" }, correct: false },
                ],
                explanation: {
                  en: "In parallel, 1/R_total = 1/R₁ + 1/R₂ + ..., providing more current pathways and lowering total effective resistance.",
                  ms: "Dalam litar selari, lebih banyak laluan arus disediakan menyebabkan rintangan berkesan berkurang.",
                },
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "chemistry",
    code: "4541",
    category: "elective",
    shortTitle: { en: "Chemistry", ms: "Kimia" },
    title: { en: "Chemistry", ms: "Kimia" },
    description: {
      en: "Mole concept, Periodic Table, chemical bonds, acids/bases/salts, redox & thermochemistry.",
      ms: "Konsep mol, Jadual Berkala, ikatan kimia, asid bes & garam, redoks & termokimia.",
    },
    accentColor: "bg-purple-600",
    badgeBg: "bg-purple-100 text-purple-800 border-purple-300",
    emoji: "🧪",
    chapters: [
      {
        id: "chem-f4-6",
        form: 4,
        chapterNumber: 6,
        title: { en: "Acid, Base and Salt", ms: "Bab 6: Asid, Bes dan Garam" },
        description: {
          en: "pH scale, molarity, neutralization titration & soluble/insoluble salt preparation.",
          ms: "Skala pH, kemolaran, pentitratan peneutralan & penyediaan garam terlarut/tak terlarut.",
        },
        spmFrequency: "Very High",
        lessons: [
          {
            id: "chem-f4-6-l1",
            title: { en: "Salts & Qualitative Analysis", ms: "Garam & Analisis Kualitatif" },
            questions: [
              {
                id: "chem-q1",
                type: "SELECT",
                yearTag: "SPM 2023",
                question: {
                  en: "Which reaction method prepares the insoluble salt Lead(II) iodide, PbI₂?",
                  ms: "Kaedah manakah digunakan untuk menyediakan garam tak terlarut Plumbum(II) iodida, PbI₂?",
                },
                options: [
                  {
                    id: "a",
                    text: { en: "Double decomposition (precipitation)", ms: "Penguraian ganda dua (pemendakan)" },
                    correct: true,
                  },
                  {
                    id: "b",
                    text: { en: "Titration of acid with alkali", ms: "Pentitratan asid dengan alkali" },
                    correct: false,
                  },
                  {
                    id: "c",
                    text: { en: "Reaction of metal with excess acid", ms: "Tindak balas logam dengan asid berlebihan" },
                    correct: false,
                  },
                  {
                    id: "d",
                    text: { en: "Fractional distillation", ms: "Penyulingan berperingkat" },
                    correct: false,
                  },
                ],
                explanation: {
                  en: "Insoluble salts like PbI₂, BaSO₄, and AgCl are prepared by mixing two aqueous salt solutions via double decomposition (precipitation).",
                  ms: "Garam tak terlarut disediakan melalui tindak balas penguraian ganda dua (pemendakan) antara dua larutan akueus.",
                },
              },
              {
                id: "chem-q2",
                type: "KBAT",
                yearTag: "SPM 2024",
                question: {
                  en: "What colour precipitate forms when excess ammonia solution (NH₃) is added to Copper(II) sulfate, CuSO₄?",
                  ms: "Apakah warna mendakan atau larutan terbentuk apabila larutan ammonia (NH₃) berlebihan ditambah kepada Kuprum(II) sulfat?",
                },
                options: [
                  {
                    id: "a",
                    text: { en: "Dissolves to form a dark blue solution", ms: "Larut membentuk larutan biru tua" },
                    correct: true,
                  },
                  {
                    id: "b",
                    text: { en: "White precipitate insoluble in excess", ms: "Mendakan putih tak larut dalam berlebihan" },
                    correct: false,
                  },
                  {
                    id: "c",
                    text: { en: "Brown precipitate", ms: "Mendakan perang" },
                    correct: false,
                  },
                  {
                    id: "d",
                    text: { en: "Green precipitate", ms: "Mendakan hijau" },
                    correct: false,
                  },
                ],
                explanation: {
                  en: "Cu²⁺ forms a blue precipitate with little NH₃, which dissolves in excess NH₃ to form a deep/dark blue complex solution.",
                  ms: "Ion Cu²⁺ membentuk mendakan biru yang larut dalam ammonia berlebihan menghasilkan larutan biru tua.",
                },
              },
            ],
          },
        ],
      },
      {
        id: "chem-f5-1",
        form: 5,
        chapterNumber: 1,
        title: { en: "Redox Equilibrium", ms: "Bab 1: Keseimbangan Redoks" },
        description: {
          en: "Oxidation numbers, oxidizing/reducing agents, voltaic & electrolytic cells.",
          ms: "Nombor pengoksidaan, agen pengoksidaan/penurunan, sel kimia & sel elektrolisis.",
        },
        spmFrequency: "Very High",
        lessons: [
          {
            id: "chem-f5-1-l1",
            title: { en: "Oxidation & Reduction Rules", ms: "Peraturan Pengoksidaan & Penurunan" },
            questions: [
              {
                id: "chem-q3",
                type: "SELECT",
                yearTag: "SPM 2022",
                question: {
                  en: "In terms of electron transfer, what occurs during oxidation?",
                  ms: "Dari segi pemindahan elektron, apakah yang berlaku semasa proses pengoksidaan?",
                },
                options: [
                  { id: "a", text: { en: "Loss of electrons (OIL)", ms: "Kehilangan elektron" }, correct: true },
                  { id: "b", text: { en: "Gain of electrons", ms: "Penerimaan elektron" }, correct: false },
                  { id: "c", text: { en: "Decrease in oxidation number", ms: "Pengurangan nombor pengoksidaan" }, correct: false },
                  { id: "d", text: { en: "Gain of hydrogen", ms: "Penambahan hidrogen" }, correct: false },
                ],
                explanation: {
                  en: "OIL RIG: Oxidation Is Loss of electrons (oxidation number increases); Reduction Is Gain of electrons.",
                  ms: "Pengoksidaan ialah proses kehilangan elektron dan peningkatan nombor pengoksidaan.",
                },
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "biology",
    code: "4551",
    category: "elective",
    shortTitle: { en: "Biology", ms: "Biologi" },
    title: { en: "Biology", ms: "Biologi" },
    description: {
      en: "Cell biology, plasma membrane, enzymes, respiration, immunity, inheritance & ecosystem.",
      ms: "Biologi sel, membran plasma, enzim, respirasi, keimunan, pewarisan & ekosistem.",
    },
    accentColor: "bg-lime-600",
    badgeBg: "bg-lime-100 text-lime-800 border-lime-300",
    emoji: "🧬",
    chapters: [
      {
        id: "bio-f4-3",
        form: 4,
        chapterNumber: 3,
        title: {
          en: "Movement Across Plasma Membrane",
          ms: "Bab 3: Pergerakan Bahan Merentasi Membran Plasma",
        },
        description: {
          en: "Osmosis, facilitated diffusion, active transport, hypotonic/hypertonic cells.",
          ms: "Osmosis, resapan berbantu, pengangkutan aktif, larutan hipotonik/hipertonik.",
        },
        spmFrequency: "Very High",
        lessons: [
          {
            id: "bio-f4-3-l1",
            title: { en: "Osmosis & Cell Conditions", ms: "Osmosis & Keadaan Sel" },
            questions: [
              {
                id: "bio-q1",
                type: "SELECT",
                yearTag: "SPM 2023",
                question: {
                  en: "What happens to a red blood cell placed in distilled water (hypotonic solution)?",
                  ms: "Apakah yang berlaku kepada sel darah merah apabila direndam dalam air suling (larutan hipotonik)?",
                },
                options: [
                  { id: "a", text: { en: "Undergoes haemolysis (swells and bursts)", ms: "Mengalami hemolisis (mengembang dan meletus)" }, correct: true },
                  { id: "b", text: { en: "Undergoes crenation", ms: "Mengalami krenasi" }, correct: false },
                  { id: "c", text: { en: "Undergoes plasmolysis", ms: "Mengalami plasmolisis" }, correct: false },
                  { id: "d", text: { en: "Remains flaccid", ms: "Menjadi flasid" }, correct: false },
                ],
                explanation: {
                  en: "Water diffuses into the red blood cell by osmosis. Without a cell wall, it swells and bursts (haemolysis).",
                  ms: "Air meresap masuk secara osmosis. Tanpa dinding sel, sel darah merah mengembang lalu pecah (hemolisis).",
                },
              },
              {
                id: "bio-q2",
                type: "KBAT",
                yearTag: "SPM 2024",
                question: {
                  en: "Which transport process moves mineral ions into root hair cells against the concentration gradient using ATP?",
                  ms: "Proses manakah mengangkut ion mineral ke dalam sel akar rambut menentang kecerunan kepekatan menggunakan ATP?",
                },
                options: [
                  { id: "a", text: { en: "Simple diffusion", ms: "Resapan ringkas" }, correct: false },
                  { id: "b", text: { en: "Osmosis", ms: "Osmosis" }, correct: false },
                  { id: "c", text: { en: "Active transport", ms: "Pengangkutan aktif" }, correct: true },
                  { id: "d", text: { en: "Facilitated diffusion", ms: "Resapan berbantu" }, correct: false },
                ],
                explanation: {
                  en: "Active transport requires carrier proteins and ATP energy to pump ions against the concentration gradient.",
                  ms: "Pengangkutan aktif memerlukan tenaga ATP dan protein pembawa untuk menggerakkan ion menentang kecerunan kepekatan.",
                },
              },
            ],
          },
        ],
      },
      {
        id: "bio-f5-11",
        form: 5,
        chapterNumber: 11,
        title: { en: "Inheritance", ms: "Bab 11: Pewarisan" },
        description: {
          en: "Monohybrid & dihybrid crosses, Mendel's laws, and sex-linked inheritance.",
          ms: "Kacukan monohibrid & dihibrid, Hukum Mendel, dan pewarisan terangkai seks.",
        },
        spmFrequency: "Very High",
        lessons: [
          {
            id: "bio-f5-11-l1",
            title: { en: "Mendelian Genetics", ms: "Genetik Mendel" },
            questions: [
              {
                id: "bio-q3",
                type: "SELECT",
                yearTag: "SPM 2022",
                question: {
                  en: "What is the expected F₂ phenotypic ratio from a monohybrid cross between two heterozygotes (Tt × Tt)?",
                  ms: "Apakah nisbah fenotip F₂ bagi kacukan monohibrid antara dua heterozigot (Tt × Tt)?",
                },
                options: [
                  { id: "a", text: { en: "1 : 1", ms: "1 : 1" }, correct: false },
                  { id: "b", text: { en: "3 : 1", ms: "3 : 1" }, correct: true },
                  { id: "c", text: { en: "9 : 3 : 3 : 1", ms: "9 : 3 : 3 : 1" }, correct: false },
                  { id: "d", text: { en: "1 : 2 : 1", ms: "1 : 2 : 1" }, correct: false },
                ],
                explanation: {
                  en: "Genotypes are 1 TT : 2 Tt : 1 tt, giving a phenotypic ratio of 3 dominant : 1 recessive.",
                  ms: "Genotip ialah 1 TT : 2 Tt : 1 tt, menghasilkan nisbah fenotip 3 dominan : 1 resesif.",
                },
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "addmaths",
    code: "3472",
    category: "elective",
    shortTitle: { en: "Addmaths", ms: "Mat. Tambahan" },
    title: {
      en: "Additional Mathematics (Addmaths)",
      ms: "Matematik Tambahan (Addmaths)",
    },
    description: {
      en: "Functions, indices & logarithms, progressions, differentiation, integration & vectors.",
      ms: "Fungsi, indeks & logaritma, janjang, pembezaan, pengamiran & vektor.",
    },
    accentColor: "bg-rose-600",
    badgeBg: "bg-rose-100 text-rose-800 border-rose-300",
    emoji: "∫dx",
    chapters: [
      {
        id: "add-f4-2",
        form: 4,
        chapterNumber: 2,
        title: { en: "Quadratic Functions", ms: "Bab 2: Fungsi Kuadratik" },
        description: {
          en: "Discriminant b² - 4ac, completing the square & types of roots.",
          ms: "Pembezalayan b² - 4ac, penyempurnaan kuasa dua & jenis punca.",
        },
        spmFrequency: "Very High",
        lessons: [
          {
            id: "add-f4-2-l1",
            title: { en: "Nature of Roots & Vertex", ms: "Jenis Punca & Titik Pusingan" },
            questions: [
              {
                id: "add-q1",
                type: "SELECT",
                yearTag: "SPM 2023",
                question: {
                  en: "If the quadratic equation x² + 6x + p = 0 has two equal real roots, find p.",
                  ms: "Jika persamaan kuadratik x² + 6x + p = 0 mempunyai dua punca nyata yang sama, cari nilai p.",
                },
                options: [
                  { id: "a", text: { en: "3", ms: "3" }, correct: false },
                  { id: "b", text: { en: "6", ms: "6" }, correct: false },
                  { id: "c", text: { en: "9", ms: "9" }, correct: true },
                  { id: "d", text: { en: "12", ms: "12" }, correct: false },
                ],
                explanation: {
                  en: "Two equal roots ⇒ b² - 4ac = 0. Thus 6² - 4(1)(p) = 0 → 36 = 4p → p = 9.",
                  ms: "Dua punca sama ⇒ b² - 4ac = 0. Maka 6² - 4(1)(p) = 0 → 4p = 36 → p = 9.",
                },
              },
              {
                id: "add-q2",
                type: "KBAT",
                yearTag: "SPM 2024",
                question: {
                  en: "Given f(x) = (x - 3)² + 5, state the minimum point of the curve.",
                  ms: "Diberi f(x) = (x - 3)² + 5, nyatakan titik minimum lengkung itu.",
                },
                options: [
                  { id: "a", text: { en: "(-3, 5)", ms: "(-3, 5)" }, correct: false },
                  { id: "b", text: { en: "(3, 5)", ms: "(3, 5)" }, correct: true },
                  { id: "c", text: { en: "(3, -5)", ms: "(3, -5)" }, correct: false },
                  { id: "d", text: { en: "(5, 3)", ms: "(5, 3)" }, correct: false },
                ],
                explanation: {
                  en: "In vertex form a(x - h)² + k with a > 0, the minimum point is (h, k) = (3, 5).",
                  ms: "Dalam bentuk penyempurnaan kuasa dua a(x - h)² + k, titik minimum ialah (h, k) = (3, 5).",
                },
              },
            ],
          },
        ],
      },
      {
        id: "add-f5-2",
        form: 5,
        chapterNumber: 2,
        title: { en: "Differentiation", ms: "Bab 2: Pembezaan" },
        description: {
          en: "First derivative dy/dx, gradient of tangent, stationary points & rates of change.",
          ms: "Terbitan pertama dy/dx, kecerunan tangen, titik pusingan & kadar perubahan.",
        },
        spmFrequency: "Very High",
        lessons: [
          {
            id: "add-f5-2-l1",
            title: { en: "Derivatives & Turning Points", ms: "Pembezaan & Titik Pegun" },
            questions: [
              {
                id: "add-q3",
                type: "SELECT",
                yearTag: "SPM 2023",
                question: {
                  en: "Given y = 3x⁴ - 2x + 7, find dy/dx.",
                  ms: "Diberi y = 3x⁴ - 2x + 7, cari dy/dx.",
                },
                options: [
                  { id: "a", text: { en: "12x³ - 2", ms: "12x³ - 2" }, correct: true },
                  { id: "b", text: { en: "12x³ - 2x", ms: "12x³ - 2x" }, correct: false },
                  { id: "c", text: { en: "3x³ - 2", ms: "3x³ - 2" }, correct: false },
                  { id: "d", text: { en: "12x⁴ - 2", ms: "12x⁴ - 2" }, correct: false },
                ],
                explanation: {
                  en: "Differentiating term by term: d/dx(3x⁴) = 12x³, d/dx(-2x) = -2, d/dx(7) = 0.",
                  ms: "Bezakan setiap sebutan: 4(3)x³ - 2 + 0 = 12x³ - 2.",
                },
              },
            ],
          },
        ],
      },
    ],
  },
];

export const SPM_SUBJECTS: SpmSubject[] = BASE_SPM_SUBJECTS.map((sub) => {
  const extras = EXTRA_CHAPTERS_BY_SUBJECT[sub.id] ?? [];
  const allAdded = getAllAddedChapters(sub.id);
  const existingKeys = new Set(
    [...sub.chapters, ...extras].map((c) => `${c.form}-${c.chapterNumber}`)
  );
  const uniqueAdded = allAdded.filter(
    (c) => !existingKeys.has(`${c.form}-${c.chapterNumber}`)
  );
  const merged = [...sub.chapters, ...extras, ...uniqueAdded].sort((a, b) =>
    a.form !== b.form ? a.form - b.form : a.chapterNumber - b.chapterNumber
  );
  return { ...sub, chapters: merged };
});

export function getSubjectById(subjectId: string): SpmSubject {
  return SPM_SUBJECTS.find((s) => s.id === subjectId) ?? SPM_SUBJECTS[0];
}

export function getLessonById(lessonId: string): {
  subject: SpmSubject;
  chapter: SpmChapter;
  lesson: SpmLesson;
} | null {
  for (const subject of SPM_SUBJECTS) {
    for (const chapter of subject.chapters) {
      for (const lesson of chapter.lessons) {
        if (lesson.id === lessonId) {
          return { subject, chapter, lesson };
        }
      }
    }
  }
  return null;
}

export function getAllLessonsForSubject(subjectId: string) {
  const subject = getSubjectById(subjectId);
  return subject.chapters.flatMap((ch) =>
    ch.lessons.map((l) => ({ chapter: ch, lesson: l }))
  );
}
