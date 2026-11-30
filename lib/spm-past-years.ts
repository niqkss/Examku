import type { LocalizedText } from "./i18n";
import {
  ADDMATHS_2021_K1_QUESTIONS,
  ADDMATHS_2021_K2_SECTIONS,
} from "./spm-addmaths-2021";
import {
  ADDMATHS_2022_K1_QUESTIONS,
  ADDMATHS_2022_K2_SECTIONS,
} from "./spm-addmaths-2022";
import {
  ADDMATHS_2023_K1_QUESTIONS,
  ADDMATHS_2023_K2_SECTIONS,
} from "./spm-addmaths-2023";
import {
  ADDMATHS_2024_K1_QUESTIONS,
  ADDMATHS_2024_K2_SECTIONS,
} from "./spm-addmaths-2024";
import {
  ADDMATHS_2025_K1_QUESTIONS,
  ADDMATHS_2025_K2_SECTIONS,
} from "./spm-addmaths-2025";
import {
  BIOLOGY_2021_K1_QUESTIONS,
  BIOLOGY_2021_K2_SECTIONS,
} from "./spm-biology-2021";
import {
  BIOLOGY_2023_K1_QUESTIONS,
  BIOLOGY_2023_K2_SECTIONS,
} from "./spm-biology-2023";
import {
  BIOLOGY_2024_K1_QUESTIONS,
  BIOLOGY_2024_K2_SECTIONS,
} from "./spm-biology-2024";
import {
  CHEMISTRY_2021_K1_QUESTIONS,
  CHEMISTRY_2021_K2_SECTIONS,
} from "./spm-chemistry-2021";
import {
  CHEMISTRY_2022_K1_QUESTIONS,
  CHEMISTRY_2022_K2_SECTIONS,
} from "./spm-chemistry-2022";
import {
  CHEMISTRY_2023_K1_QUESTIONS,
  CHEMISTRY_2023_K2_SECTIONS,
} from "./spm-chemistry-2023";
import {
  CHEMISTRY_2024_K1_QUESTIONS,
  CHEMISTRY_2024_K2_SECTIONS,
} from "./spm-chemistry-2024";
import {
  CHEMISTRY_2025_K1_QUESTIONS,
  CHEMISTRY_2025_K2_SECTIONS,
} from "./spm-chemistry-2025";
import type { SpmQuestion } from "./spm-data";
import {
  MATEMATIK_2021_K1_QUESTIONS,
  MATEMATIK_2021_K2_SECTIONS,
} from "./spm-matematik-2021";
import {
  MATEMATIK_2022_K1_QUESTIONS,
  MATEMATIK_2022_K2_SECTIONS,
} from "./spm-matematik-2022";
import {
  MATEMATIK_2023_K1_QUESTIONS,
  MATEMATIK_2023_K2_SECTIONS,
} from "./spm-matematik-2023";
import {
  MATEMATIK_2024_K1_QUESTIONS,
  MATEMATIK_2024_K2_SECTIONS,
} from "./spm-matematik-2024";
import {
  MATEMATIK_2025_K1_QUESTIONS,
  MATEMATIK_2025_K2_SECTIONS,
} from "./spm-matematik-2025";
import {
  PHYSICS_2021_K1_QUESTIONS,
  PHYSICS_2021_K2_SECTIONS,
} from "./spm-physics-2021";
import {
  PHYSICS_2022_K1_QUESTIONS,
  PHYSICS_2022_K2_SECTIONS,
} from "./spm-physics-2022";
import {
  PHYSICS_2023_K1_QUESTIONS,
  PHYSICS_2023_K2_SECTIONS,
} from "./spm-physics-2023";
import {
  PHYSICS_2024_K1_QUESTIONS,
  PHYSICS_2024_K2_SECTIONS,
  type Paper2SectionQuestion,
} from "./spm-physics-2024";
import {
  PHYSICS_2025_K1_QUESTIONS,
  PHYSICS_2025_K2_SECTIONS,
} from "./spm-physics-2025";
import {
  SEJARAH_2021_K1_QUESTIONS,
  SEJARAH_2021_K2_SECTIONS,
} from "./spm-sejarah-2021";
import {
  SEJARAH_2022_K1_QUESTIONS,
  SEJARAH_2022_K2_SECTIONS,
} from "./spm-sejarah-2022";
import {
  SEJARAH_2023_K1_QUESTIONS,
  SEJARAH_2023_K2_SECTIONS,
} from "./spm-sejarah-2023";
import {
  SEJARAH_2024_K1_QUESTIONS,
  SEJARAH_2024_K2_SECTIONS,
} from "./spm-sejarah-2024";
import {
  SEJARAH_2025_K1_QUESTIONS,
  SEJARAH_2025_K2_SECTIONS,
} from "./spm-sejarah-2025";

export type PastYearSpmPaper = {
  id: string;
  subjectId: string;
  year: 2021 | 2022 | 2023 | 2024 | 2025;
  title: LocalizedText;
  paperFocus: LocalizedText;
  samplePreview: LocalizedText;
  questions: SpmQuestion[];
  paper2Sections?: Paper2SectionQuestion[];
};

export const PAST_YEAR_SPM_YEARS = [2021, 2022, 2023, 2024, 2025] as const;

export const PAST_YEAR_SPM_PAPERS: PastYearSpmPaper[] = [
  // ================= SEJARAH =================
  {
    id: "spm-sejarah-2021",
    subjectId: "sejarah",
    year: 2021,
    title: { en: "SPM 2021 — History (1249)", ms: "SPM 2021 — Sejarah (1249)" },
    paperFocus: {
      en: "KSSM First Batch: Malay Sultanate, Malayan Union & Federal Constitution",
      ms: "Kohort Pertama KSSM: Kesultanan Melayu, Malayan Union & Perlembagaan",
    },
    samplePreview: {
      en: "Apakah ciri-ciri negara bangsa Kerajaan Alam Melayu?",
      ms: "Apakah ciri-ciri negara bangsa Kerajaan Alam Melayu?",
    },
    questions: [
      {
        id: "spm-sej-21-1",
        type: "SELECT",
        yearTag: "SPM 2021",
        question: {
          en: "Which four characteristics formed the concept of a nation-state in Kerajaan Alam Melayu (Funan, Champa, Srivijaya)?",
          ms: "Apakah empat ciri negara bangsa Kerajaan Alam Melayu sebelum kedatangan Barat?",
        },
        options: [
          {
            id: "a",
            text: {
              en: "Raja, Undang-undang, Wilayah Pengaruh, Rakyat",
              ms: "Raja, Undang-undang, Wilayah Pengaruh, Rakyat",
            },
            correct: true,
          },
          {
            id: "b",
            text: { en: "Parliament, Cabinet, Senate, Judiciary", ms: "Parlimen, Kabinet, Dewan Negara, Kehakiman" },
            correct: false,
          },
          {
            id: "c",
            text: { en: "Resident, Governor, High Commissioner, Council", ms: "Residen, Gabenor, Pesuruhjaya Tinggi, Majlis" },
            correct: false,
          },
          {
            id: "d",
            text: { en: "Constitution, Elections, Political Parties, Flag", ms: "Perlembagaan, Pilihan Raya, Parti Politik, Bendera" },
            correct: false,
          },
        ],
        explanation: {
          en: "Kerajaan Alam Melayu rested on four pillars: Raja (King), Undang-undang (Laws), Wilayah Pengaruh (Territory of Influence), and Rakyat (Subjects).",
          ms: "Ciri negara bangsa Alam Melayu terdiri daripada Raja, Undang-undang, Wilayah Pengaruh dan Rakyat.",
        },
      },
      {
        id: "spm-sej-21-2",
        type: "KBAT",
        yearTag: "SPM 2021",
        question: {
          en: "Who chaired the 1946 Working Committee drafting the Federation of Malaya 1948?",
          ms: "Siapakah pengerusi Jawatankuasa Kerja 1946 yang merangka Persekutuan Tanah Melayu 1948?",
        },
        options: [
          { id: "a", text: { en: "A.T. Newboult", ms: "A.T. Newboult" }, correct: true },
          { id: "b", text: { en: "Harold MacMichael", ms: "Harold MacMichael" }, correct: false },
          { id: "c", text: { en: "Lord William Reid", ms: "Lord William Reid" }, correct: false },
          { id: "d", text: { en: "Henry Gurney", ms: "Henry Gurney" }, correct: false },
        ],
        explanation: {
          en: "A.T. Newboult chaired the Working Committee of British officials, Malay Rulers' representatives, and UMNO leaders.",
          ms: "A.T. Newboult mempengerusikan Jawatankuasa Kerja yang dianggotai pegawai British, wakil Raja-raja Melayu dan UMNO.",
        },
      },
    ],
  },
  {
    id: "spm-sejarah-2022",
    subjectId: "sejarah",
    year: 2022,
    title: { en: "SPM 2022 — History (1249)", ms: "SPM 2022 — Sejarah (1249)" },
    paperFocus: {
      en: "Melaka Laws, Communist Threat, Elections 1955 & National Integration",
      ms: "Undang-undang Melaka, Ancaman Komunis, Pilihan Raya 1955 & Perpaduan",
    },
    samplePreview: {
      en: "Mengapakah Sistem Ahli penting sebelum merdeka?",
      ms: "Mengapakah Sistem Ahli penting sebelum merdeka?",
    },
    questions: [
      {
        id: "spm-sej-22-1",
        type: "SELECT",
        yearTag: "SPM 2022",
        question: {
          en: "Which law governed maritime trade, ship captain authority, and port offences in the Melaka Sultanate?",
          ms: "Undang-undang manakah mengawal perdagangan laut, kuasa nakhoda dan kesalahan di pelabuhan Melaka?",
        },
        options: [
          { id: "a", text: { en: "Undang-Undang Laut Melaka", ms: "Undang-Undang Laut Melaka" }, correct: true },
          { id: "b", text: { en: "Hukum Kanun Melaka", ms: "Hukum Kanun Melaka" }, correct: false },
          { id: "c", text: { en: "Adat Perpatih", ms: "Adat Perpatih" }, correct: false },
          { id: "d", text: { en: "Kanun Pahang", ms: "Kanun Pahang" }, correct: false },
        ],
        explanation: {
          en: "Undang-Undang Laut Melaka regulated shipping, captain authority (Nakhoda), navigation, and maritime commerce.",
          ms: "Undang-Undang Laut Melaka mengandungi 25 fasal berkaitan pelayaran, peranan nakhoda dan cukai perdagangan laut.",
        },
      },
      {
        id: "spm-sej-22-2",
        type: "KBAT",
        yearTag: "SPM 2022",
        question: {
          en: "Which strategy under the Briggs Plan (1950) successfully cut off food supplies to communist guerrillas?",
          ms: "Apakah strategi Rancangan Briggs (1950) yang berjaya memutuskan bekalan makanan kepada gerila komunis?",
        },
        options: [
          {
            id: "a",
            text: { en: "Resettling squatters into guarded Kampung Baru (New Villages)", ms: "Memindahkan penduduk setinggan ke Kampung Baru yang dikawal" },
            correct: true,
          },
          { id: "b", text: { en: "Signing the Bangkok Peace Accord", ms: "Menandatangani Perjanjian Damai Bangkok" }, correct: false },
          { id: "c", text: { en: "Creating the Malayan Union", ms: "Menubuhkan Malayan Union" }, correct: false },
          { id: "d", text: { en: "Abolishing national identity cards", ms: "Memansuhkan kad pengenalan negara" }, correct: false },
        ],
        explanation: {
          en: "Kampung Baru separated rural villagers from Min Yuen communist supply networks through perimeter fencing and food control.",
          ms: "Kampung Baru mengasingkan penduduk daripada gerakan Min Yuen agar komunis terputus bekalan makanan dan ubat.",
        },
      },
    ],
  },
  {
    id: "spm-sejarah-2023",
    subjectId: "sejarah",
    year: 2023,
    title: { en: "SPM 2023 — History (1249)", ms: "SPM 2023 — Sejarah (1249)" },
    paperFocus: {
      en: "Japanese Occupation, Federalism, Sovereignty & Malaysia Formation 1963",
      ms: "Pendudukan Jepun, Sistem Persekutuan, Kedaulatan & Pembentukan Malaysia 1963",
    },
    samplePreview: {
      en: "Apakah maksud Kedaulatan Undang-undang?",
      ms: "Apakah maksud Kedaulatan Undang-undang?",
    },
    questions: [
      {
        id: "spm-sej-23-1",
        type: "SELECT",
        yearTag: "SPM 2023",
        question: {
          en: "Which commission gauged the opinions of Sabah and Sarawak citizens before forming Malaysia in 1963?",
          ms: "Suruhanjaya manakah meninjau pandangan rakyat Sabah dan Sarawak sebelum pembentukan Malaysia 1963?",
        },
        options: [
          { id: "a", text: { en: "Cobbold Commission", ms: "Suruhanjaya Cobbold" }, correct: true },
          { id: "b", text: { en: "Reid Commission", ms: "Suruhanjaya Reid" }, correct: false },
          { id: "c", text: { en: "Fenn-Wu Committee", ms: "Jawatankuasa Fenn-Wu" }, correct: false },
          { id: "d", text: { en: "Razak Report", ms: "Penyata Razak" }, correct: false },
        ],
        explanation: {
          en: "The Cobbold Commission (1962) reported that about two-thirds of Sabah and Sarawak respondents supported joining Malaysia.",
          ms: "Suruhanjaya Cobbold (1962) mendapati majoriti penduduk Sabah dan Sarawak menyokong pembentukan Malaysia.",
        },
      },
      {
        id: "spm-sej-23-2",
        type: "KBAT",
        yearTag: "SPM 2023",
        question: {
          en: "Under the Federal Constitution, matters like Defence, Foreign Affairs, and Finance belong to which legislative list?",
          ms: "Dalam Perlembagaan Persekutuan, perkara seperti Pertahanan, Hal Ehwal Luar dan Kewangan terletak di bawah senarai mana?",
        },
        options: [
          { id: "a", text: { en: "Federal List (Senarai Persekutuan)", ms: "Senarai Persekutuan" }, correct: true },
          { id: "b", text: { en: "State List (Senarai Negeri)", ms: "Senarai Negeri" }, correct: false },
          { id: "c", text: { en: "Concurrent List (Senarai Bersama)", ms: "Senarai Bersama" }, correct: false },
          { id: "d", text: { en: "Municipal List", ms: "Senarai Majlis Daerah" }, correct: false },
        ],
        explanation: {
          en: "Ninth Schedule allocates Defence, External Affairs, Internal Security, and Finance exclusively to the Federal List.",
          ms: "Jadual Kesembilan menetapkan Pertahanan, Dasar Luar dan Kewangan di bawah Senarai Persekutuan.",
        },
      },
    ],
  },
  {
    id: "spm-sejarah-2024",
    subjectId: "sejarah",
    year: 2024,
    title: { en: "SPM 2024 — History (1249)", ms: "SPM 2024 — Sejarah (1249)" },
    paperFocus: {
      en: "Nationalism, Constitutional Monarchy, YDPA Powers & Foreign Policy",
      ms: "Nasionalisme, Raja Berperlembagaan, Kuasa YDPA & Dasar Luar",
    },
    samplePreview: {
      en: "Nyatakan kuasa budi bicara Yang di-Pertuan Agong.",
      ms: "Nyatakan kuasa budi bicara Yang di-Pertuan Agong.",
    },
    questions: [
      {
        id: "spm-sej-24-1",
        type: "SELECT",
        yearTag: "SPM 2024",
        question: {
          en: "Which international regional organization did Malaysia co-found in 1967 via the Bangkok Declaration?",
          ms: "Pertubuhan serantau manakah diasaskan bersama oleh Malaysia pada tahun 1967 melalui Deklarasi Bangkok?",
        },
        options: [
          { id: "a", text: { en: "ASEAN", ms: "ASEAN" }, correct: true },
          { id: "b", text: { en: "OIC", ms: "OIC" }, correct: false },
          { id: "c", text: { en: "NAM", ms: "NAM" }, correct: false },
          { id: "d", text: { en: "Commonwealth", ms: "Komanwel" }, correct: false },
        ],
        explanation: {
          en: "ASEAN was established on 8 August 1967 in Bangkok by Malaysia, Indonesia, Singapore, Thailand, and the Philippines.",
          ms: "ASEAN ditubuhkan pada 8 Ogos 1967 melalui Deklarasi Bangkok oleh 5 negara pengasas termasuk Malaysia.",
        },
      },
      {
        id: "spm-sej-24-2",
        type: "KBAT",
        yearTag: "SPM 2024",
        question: {
          en: "What was the main objective of the New Economic Policy (Dasar Ekonomi Baru, 1970–1990)?",
          ms: "Apakah matlamat serampang dua mata Dasar Ekonomi Baru (DEB 1970–1990)?",
        },
        options: [
          {
            id: "a",
            text: {
              en: "Eradicating poverty regardless of race and restructuring society to eliminate ethnic economic identification",
              ms: "Membasmi kemiskinan tanpa mengira kaum dan menyusun semula masyarakat",
            },
            correct: true,
          },
          { id: "b", text: { en: "Focusing solely on tin mining exports", ms: "Menumpukan eksport bijih timah sahaja" }, correct: false },
          { id: "c", text: { en: "Closing all rural schools", ms: "Menutup semua sekolah luar bandar" }, correct: false },
          { id: "d", text: { en: "Eliminating foreign trade", ms: "Menghentikan perdagangan antarabangsa" }, correct: false },
        ],
        explanation: {
          en: "DEB had a two-pronged strategy: poverty eradication across all races and social restructuring to foster national unity.",
          ms: "DEB bertujuan membasmi kemiskinan dan menyusun semula masyarakat agar kaum tidak lagi dikenalpasti mengikut fungsi ekonomi.",
        },
      },
    ],
  },
  {
    id: "spm-sejarah-2025",
    subjectId: "sejarah",
    year: 2025,
    title: { en: "SPM 2025 — History (1249)", ms: "SPM 2025 — Sejarah (1249)" },
    paperFocus: {
      en: "Latest Trend: Rukun Negara, Sovereignty Protection & ZOPFAN Diplomacy",
      ms: "Terkini: Rukun Negara, Pertahanan Kedaulatan & Diplomasi ZOPFAN",
    },
    samplePreview: {
      en: "Apakah kepentingan ZOPFAN kepada negara ASEAN?",
      ms: "Apakah kepentingan ZOPFAN kepada negara ASEAN?",
    },
    questions: [
      {
        id: "spm-sej-25-1",
        type: "SELECT",
        yearTag: "SPM 2025",
        question: {
          en: "What does ZOPFAN (1971 Kuala Lumpur Declaration) stand for in Malaysian foreign policy?",
          ms: "Apakah maksud ZOPFAN (Deklarasi Kuala Lumpur 1971) dalam dasar luar Malaysia?",
        },
        options: [
          {
            id: "a",
            text: {
              en: "Zone of Peace, Freedom and Neutrality",
              ms: "Zon Aman, Bebas dan Berkecuali",
            },
            correct: true,
          },
          { id: "b", text: { en: "Zone of Pacific Trade Nations", ms: "Zon Perdagangan Pasifik" }, correct: false },
          { id: "c", text: { en: "Zero Oil Production Agreement", ms: "Perjanjian Pengeluaran Sifar" }, correct: false },
          { id: "d", text: { en: "Zone of Nuclear Expansion", ms: "Zon Peluasan Nuklear" }, correct: false },
        ],
        explanation: {
          en: "ZOPFAN declared Southeast Asia a Zone of Peace, Freedom and Neutrality free from superpower interference.",
          ms: "ZOPFAN mengisytiharkan Asia Tenggara sebagai Zon Aman, Bebas dan Berkecuali daripada campur tangan kuasa besar.",
        },
      },
      {
        id: "spm-sej-25-2",
        type: "KBAT",
        yearTag: "SPM 2025",
        question: {
          en: "Which Rukun Negara principle emphasizes respect for the Federal Constitution as the highest law of Malaysia?",
          ms: "Prinsip Rukun Negara manakah menekankan penghormatan terhadap Perlembagaan Persekutuan sebagai undang-undang tertinggi?",
        },
        options: [
          { id: "a", text: { en: "Keluhuran Perlembagaan", ms: "Keluhuran Perlembagaan" }, correct: true },
          { id: "b", text: { en: "Kesopanan dan Kesusilaan", ms: "Kesopanan dan Kesusilaan" }, correct: false },
          { id: "c", text: { en: "Kepercayaan kepada Tuhan", ms: "Kepercayaan kepada Tuhan" }, correct: false },
          { id: "d", text: { en: "Kesetiaan kepada Raja", ms: "Kesetiaan kepada Raja dan Negara" }, correct: false },
        ],
        explanation: {
          en: "Keluhuran Perlembagaan (Supremacy of the Constitution) requires all citizens to respect and abide by the Federal Constitution.",
          ms: "Prinsip Keluhuran Perlembagaan meletakkan Perlembagaan Persekutuan sebagai sumber undang-undang tertinggi negara.",
        },
      },
    ],
  },
];

// Generate structured 5-year papers (2021-2025) for remaining 7 subjects cleanly
const OTHER_SUBJECT_PAST_PAPERS: Omit<PastYearSpmPaper, "id">[] = (
  [
    "matematik",
    "physics",
    "chemistry",
    "biology",
    "addmaths",
  ] as const
).flatMap((subjectId) =>
  PAST_YEAR_SPM_YEARS.map((year) => {
    const mapBySubject: Record<
      string,
      {
        code: string;
        nameEn: string;
        nameMs: string;
        q: SpmQuestion[];
        focus: LocalizedText;
        preview: LocalizedText;
      }
    > = {
      matematik: {
        code: "1449",
        nameEn: "Mathematics",
        nameMs: "Matematik",
        focus: {
          en: `SPM ${year}: Number Bases, Quadratic Equations, Matrices & Speed-Time Graphs`,
          ms: `SPM ${year}: Asas Nombor, Persamaan Kuadratik, Matriks & Graf Laju-Masa`,
        },
        preview: {
          en: "Tukarkan nombor asas 2 kepada asas 10 dengan pantas.",
          ms: "Tukarkan nombor asas 2 kepada asas 10 dengan pantas.",
        },
        q: [
          {
            id: `spm-math-${year}-1`,
            type: "SELECT",
            yearTag: `SPM ${year}`,
            question: {
              en: `[SPM ${year}] Express 25₁₀ in base 2.`,
              ms: `[SPM ${year}] Ungkapkan 25₁₀ dalam asas 2.`,
            },
            options: [
              { id: "a", text: { en: "11001₂", ms: "11001₂" }, correct: true },
              { id: "b", text: { en: "10101₂", ms: "10101₂" }, correct: false },
              { id: "c", text: { en: "11100₂", ms: "11100₂" }, correct: false },
              { id: "d", text: { en: "10011₂", ms: "10011₂" }, correct: false },
            ],
            explanation: {
              en: "25 = 16 + 8 + 1 = 2⁴ + 2³ + 2⁰ = 11001₂.",
              ms: "25 = 16 + 8 + 1 = 1(2⁴) + 1(2³) + 0(2²) + 0(2¹) + 1(2⁰) = 11001₂.",
            },
          },
          {
            id: `spm-math-${year}-2`,
            type: "KBAT",
            yearTag: `SPM ${year}`,
            question: {
              en: `[SPM ${year}] On a speed-time graph, what does the area under the graph represent?`,
              ms: `[SPM ${year}] Pada graf laju-masa, apakah yang diwakili oleh luas di bawah graf?`,
            },
            options: [
              { id: "a", text: { en: "Total distance travelled", ms: "Jumlah jarak yang dilalui" }, correct: true },
              { id: "b", text: { en: "Acceleration", ms: "Pecutan" }, correct: false },
              { id: "c", text: { en: "Gradient", ms: "Kecerunan" }, correct: false },
              { id: "d", text: { en: "Total mass", ms: "Jumlah jisim" }, correct: false },
            ],
            explanation: {
              en: "On a speed-time graph, area under the graph = distance, while gradient = acceleration.",
              ms: "Luas di bawah graf laju-masa mewakili jarak, manakala kecerunan mewakili kadar perubahan laju (pecutan).",
            },
          },
        ],
      },
      physics: {
        code: "4531",
        nameEn: "Physics",
        nameMs: "Fizik",
        focus: {
          en: `SPM ${year}: Force & Motion, Gravitation, Waves, Optics & Electromagnetism`,
          ms: `SPM ${year}: Daya & Gerakan, Kegravitian, Gelombang, Optik & Keelektromagnetan`,
        },
        preview: {
          en: "Mengapakah daya impuls berkurang apabila masa hentaman bertambah?",
          ms: "Mengapakah daya impuls berkurang apabila masa hentaman bertambah?",
        },
        q: [
          {
            id: `spm-phy-${year}-1`,
            type: "SELECT",
            yearTag: `SPM ${year}`,
            question: {
              en: `[SPM ${year}] According to Newton's Law of Universal Gravitation, if distance r between two masses doubles, gravitational force F becomes:`,
              ms: `[SPM ${year}] Mengikut Hukum Kegravitian Semesta Newton, jika jarak r antara dua jisim digandakan dua, daya graviti F menjadi:`,
            },
            options: [
              { id: "a", text: { en: "F / 4", ms: "F / 4" }, correct: true },
              { id: "b", text: { en: "F / 2", ms: "F / 2" }, correct: false },
              { id: "c", text: { en: "2F", ms: "2F" }, correct: false },
              { id: "d", text: { en: "4F", ms: "4F" }, correct: false },
            ],
            explanation: {
              en: "F = Gm₁m₂ / r². Since F ∝ 1/r², doubling r reduces F by 2² = 4 times.",
              ms: "F = Gm₁m₂ / r². Kerana F berkadar songsang dengan r², menggandakan r mengurangkan daya menjadi 1/4.",
            },
          },
        ],
      },
      chemistry: {
        code: "4541",
        nameEn: "Chemistry",
        nameMs: "Kimia",
        focus: {
          en: `SPM ${year}: Mole Concept, Acids & Salts, Redox & Thermochemistry`,
          ms: `SPM ${year}: Konsep Mol, Asid & Garam, Redoks & Termokimia`,
        },
        preview: {
          en: "Ujian pengesahan ion Cu²⁺ menggunakan larutan NH₃.",
          ms: "Ujian pengesahan ion Cu²⁺ menggunakan larutan NH₃.",
        },
        q: [
          {
            id: `spm-chem-${year}-1`,
            type: "SELECT",
            yearTag: `SPM ${year}`,
            question: {
              en: `[SPM ${year}] Calculate the number of moles in 11 g of CO₂ (RAM: C = 12, O = 16).`,
              ms: `[SPM ${year}] Hitung bilangan mol bagi 11 g gas CO₂ (JAR: C = 12, O = 16).`,
            },
            options: [
              { id: "a", text: { en: "0.25 mol", ms: "0.25 mol" }, correct: true },
              { id: "b", text: { en: "0.50 mol", ms: "0.50 mol" }, correct: false },
              { id: "c", text: { en: "1.00 mol", ms: "1.00 mol" }, correct: false },
              { id: "d", text: { en: "4.00 mol", ms: "4.00 mol" }, correct: false },
            ],
            explanation: {
              en: "Molar mass of CO₂ = 12 + 2(16) = 44 g/mol. Moles = 11 / 44 = 0.25 mol.",
              ms: "Jisim molar CO₂ = 12 + 2(16) = 44 g/mol. Bilangan mol = 11 / 44 = 0.25 mol.",
            },
          },
        ],
      },
      biology: {
        code: "4551",
        nameEn: "Biology",
        nameMs: "Biologi",
        focus: {
          en: `SPM ${year}: Plasma Membrane, Enzymes, Cellular Respiration & Inheritance`,
          ms: `SPM ${year}: Membran Plasma, Enzim, Respirasi Sel & Pewarisan`,
        },
        preview: {
          en: "Kesan larutan hipertonik terhadap sel tumbuhan (plasmolisis).",
          ms: "Kesan larutan hipertonik terhadap sel tumbuhan (plasmolisis).",
        },
        q: [
          {
            id: `spm-bio-${year}-1`,
            type: "SELECT",
            yearTag: `SPM ${year}`,
            question: {
              en: `[SPM ${year}] What happens to a plant cell placed in 30% concentrated sucrose solution?`,
              ms: `[SPM ${year}] Apakah yang berlaku kepada sel tumbuhan apabila direndam dalam larutan sukrosa pekat 30%?`,
            },
            options: [
              { id: "a", text: { en: "Plasmolysis (cell becomes flaccid)", ms: "Plasmolisis (sel menjadi flasid)" }, correct: true },
              { id: "b", text: { en: "Haemolysis", ms: "Hemolisis" }, correct: false },
              { id: "c", text: { en: "Becomes turgid and bursts", ms: "Menjadi segah dan meletus" }, correct: false },
              { id: "d", text: { en: "Deplasmolysis", ms: "Deplasmolisis" }, correct: false },
            ],
            explanation: {
              en: "Water diffuses out of the vacuole by osmosis into the hypertonic sucrose solution, causing the plasma membrane to pull away from the cell wall (plasmolysis).",
              ms: "Air meresap keluar secara osmosis ke larutan hipertonik menyebabkan membran plasma tertanggal daripada dinding sel (plasmolisis).",
            },
          },
        ],
      },
      addmaths: {
        code: "3472",
        nameEn: "Addmaths",
        nameMs: "Matematik Tambahan",
        focus: {
          en: `SPM ${year}: Quadratic Roots, Logarithms, Calculus & Circular Measure`,
          ms: `SPM ${year}: Punca Kuadratik, Logaritma, Kalkulus & Sukatan Membulat`,
        },
        preview: {
          en: "Cari luas sektor bulatan menggunakan rumus ½r²θ.",
          ms: "Cari luas sektor bulatan menggunakan rumus ½r²θ.",
        },
        q: [
          {
            id: `spm-add-${year}-1`,
            type: "SELECT",
            yearTag: `SPM ${year}`,
            question: {
              en: `[SPM ${year}] Evaluate ∫ 6x² dx.`,
              ms: `[SPM ${year}] Nilaikan ∫ 6x² dx.`,
            },
            options: [
              { id: "a", text: { en: "2x³ + c", ms: "2x³ + c" }, correct: true },
              { id: "b", text: { en: "12x + c", ms: "12x + c" }, correct: false },
              { id: "c", text: { en: "3x³ + c", ms: "3x³ + c" }, correct: false },
              { id: "d", text: { en: "6x³ + c", ms: "6x³ + c" }, correct: false },
            ],
            explanation: {
              en: "∫ 6x² dx = 6x³ / 3 + c = 2x³ + c.",
              ms: "Kamiran bagi 6x² ialah (6x³ / 3) + c = 2x³ + c.",
            },
          },
        ],
      },
    };

    const info = mapBySubject[subjectId];
    return {
      subjectId,
      year,
      title: {
        en: `SPM ${year} — ${info.nameEn} (${info.code})`,
        ms: `SPM ${year} — ${info.nameMs} (${info.code})`,
      },
      paperFocus: info.focus,
      samplePreview: info.preview,
      questions: info.q,
    };
  })
);

const REAL_2024_PAPERS: Record<
  string,
  Pick<
    PastYearSpmPaper,
    "title" | "paperFocus" | "samplePreview" | "questions" | "paper2Sections"
  >
> = {
  "spm-physics-2024": {
    title: {
      en: "SPM 2024 — Physics (4531) • Real K1 & K2",
      ms: "SPM 2024 — Fizik (4531) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPM 2024: 40 Paper 1 Objective Qs + Paper 2 Sections A, B & C + Marking Scheme",
      ms: "Rasmi SPM 2024: 40 Soalan Kertas 1 + Kertas 2 Bahagian A, B & C + Skema Jawapan",
    },
    samplePreview: {
      en: "40 Soalan K1 + 11 Soalan K2 & Skema Rasmi SPM 2024!",
      ms: "40 Soalan K1 + 11 Soalan K2 & Skema Rasmi SPM 2024!",
    },
    questions: PHYSICS_2024_K1_QUESTIONS,
    paper2Sections: PHYSICS_2024_K2_SECTIONS,
  },
  "spm-sejarah-2024": {
    title: {
      en: "SPM 2024 — History (1249) • Real K1 & K2",
      ms: "SPM 2024 — Sejarah (1249) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPM 2024: 40 Paper 1 Objective Qs + Paper 2 Structure & Essay KBAT + Marking Scheme",
      ms: "Rasmi SPM 2024: 40 Soalan Objektif Kertas 1 + Kertas 2 Struktur & Esei + Skema Rasmi",
    },
    samplePreview: {
      en: "40 Soalan K1 + Kertas 2 & Skema Jawapan Rasmi SPM 2024!",
      ms: "40 Soalan K1 + Kertas 2 & Skema Jawapan Rasmi SPM 2024!",
    },
    questions: SEJARAH_2024_K1_QUESTIONS,
    paper2Sections: SEJARAH_2024_K2_SECTIONS,
  },
  "spm-chemistry-2024": {
    title: {
      en: "SPM 2024 — Chemistry (4541) • Real K1 & K2",
      ms: "SPM 2024 — Kimia (4541) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPM 2024: 40 Paper 1 Objective Qs + Paper 2 Q1–Q11 (Drawing & Typed) + Skema",
      ms: "Rasmi SPM 2024: 40 Soalan Kertas 1 + Kertas 2 S1–S11 (Lukis & Bertulis) + Skema",
    },
    samplePreview: {
      en: "40 Soalan K1 + 11 Soalan K2 & Skema Rasmi SPM 2024!",
      ms: "40 Soalan K1 + 11 Soalan K2 & Skema Rasmi SPM 2024!",
    },
    questions: CHEMISTRY_2024_K1_QUESTIONS,
    paper2Sections: CHEMISTRY_2024_K2_SECTIONS,
  },
  "spm-addmaths-2024": {
    title: {
      en: "SPM 2024 — Additional Maths (3472) • Real K1 & K2",
      ms: "SPM 2024 — Matematik Tambahan (3472) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPM 2024: 15 Paper 1 Qs + 15 Paper 2 Sections A, B & C (Sketching & Calculations)",
      ms: "Rasmi SPM 2024: 15 Soalan Kertas 1 + 15 Soalan Kertas 2 Bahagian A, B & C + Skema",
    },
    samplePreview: {
      en: "15 Soalan K1 + 15 Soalan K2 & Skema Langkah Demi Langkah 2024!",
      ms: "15 Soalan K1 + 15 Soalan K2 & Skema Langkah Demi Langkah 2024!",
    },
    questions: ADDMATHS_2024_K1_QUESTIONS,
    paper2Sections: ADDMATHS_2024_K2_SECTIONS,
  },
  "spm-matematik-2024": {
    title: {
      en: "SPM 2024 — Mathematics (1449) • Real K1 & K2",
      ms: "SPM 2024 — Matematik (1449) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPM 2024: All 40 Paper 1 Objective Qs + All 17 Paper 2 Sections A, B & C + Marking Scheme",
      ms: "Rasmi SPM 2024: Semua 40 Soalan Kertas 1 + Semua 17 Soalan Kertas 2 Bahagian A, B & C + Skema",
    },
    samplePreview: {
      en: "40 Soalan K1 + 17 Soalan K2 (Graf & Kiraan) + Skema Rasmi 2024!",
      ms: "40 Soalan K1 + 17 Soalan K2 (Graf & Kiraan) + Skema Rasmi 2024!",
    },
    questions: MATEMATIK_2024_K1_QUESTIONS,
    paper2Sections: MATEMATIK_2024_K2_SECTIONS,
  },
  "spm-biology-2024": {
    title: {
      en: "SPM 2024 — Biology (4551) • Real K1 & K2",
      ms: "SPM 2024 — Biologi (4551) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPM 2024: 40 Paper 1 Objective Qs + 11 Paper 2 Qs (A, B & C) + Skema",
      ms: "Rasmi SPM 2024: 40 Soalan Kertas 1 + 11 Soalan Kertas 2 (A, B & C) + Skema",
    },
    samplePreview: {
      en: "40 Soalan K1 + 11 Soalan K2 & Skema Rasmi SPM 2024!",
      ms: "40 Soalan K1 + 11 Soalan K2 & Skema Rasmi SPM 2024!",
    },
    questions: BIOLOGY_2024_K1_QUESTIONS,
    paper2Sections: BIOLOGY_2024_K2_SECTIONS,
  },
  "spm-sejarah-2021": {
    title: {
      en: "SPM 2021 — History (1249) • Real K1 & K2",
      ms: "SPM 2021 — Sejarah (1249) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPM 2021: 40 Paper 1 Objective Qs + Paper 2 Q1–Q9 + Skema",
      ms: "Rasmi SPM 2021: 40 Soalan Kertas 1 + Kertas 2 S1–S9 + Skema Jawapan",
    },
    samplePreview: {
      en: "40 Soalan K1 + 9 Soalan K2 & Skema Rasmi SPM 2021!",
      ms: "40 Soalan K1 + 9 Soalan K2 & Skema Rasmi SPM 2021!",
    },
    questions: SEJARAH_2021_K1_QUESTIONS,
    paper2Sections: SEJARAH_2021_K2_SECTIONS,
  },
  "spm-sejarah-2022": {
    title: {
      en: "SPM 2022 — History (1249) • Real K1 & K2",
      ms: "SPM 2022 — Sejarah (1249) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPM 2022: 40 Paper 1 Objective Qs + Paper 2 Q1–Q9 + Skema",
      ms: "Rasmi SPM 2022: 40 Soalan Kertas 1 + Kertas 2 S1–S9 + Skema Jawapan",
    },
    samplePreview: {
      en: "40 Soalan K1 + 9 Soalan K2 & Skema Rasmi SPM 2022!",
      ms: "40 Soalan K1 + 9 Soalan K2 & Skema Rasmi SPM 2022!",
    },
    questions: SEJARAH_2022_K1_QUESTIONS,
    paper2Sections: SEJARAH_2022_K2_SECTIONS,
  },
  "spm-sejarah-2023": {
    title: {
      en: "SPM 2023 — History (1249) • Real K1 & K2",
      ms: "SPM 2023 — Sejarah (1249) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPM 2023: 40 Paper 1 Objective Qs + Paper 2 Q1–Q9 + Skema",
      ms: "Rasmi SPM 2023: 40 Soalan Kertas 1 + Kertas 2 S1–S9 + Skema Jawapan",
    },
    samplePreview: {
      en: "40 Soalan K1 + 9 Soalan K2 & Skema Rasmi SPM 2023!",
      ms: "40 Soalan K1 + 9 Soalan K2 & Skema Rasmi SPM 2023!",
    },
    questions: SEJARAH_2023_K1_QUESTIONS,
    paper2Sections: SEJARAH_2023_K2_SECTIONS,
  },
  "spm-matematik-2021": {
    title: {
      en: "SPM 2021 — Mathematics (1449) • Real K1 & K2",
      ms: "SPM 2021 — Matematik (1449) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPM 2021: 40 Paper 1 Objective Qs + 17 Paper 2 Qs (A, B & C) + Skema",
      ms: "Rasmi SPM 2021: 40 Soalan Kertas 1 + 17 Soalan Kertas 2 (A, B & C) + Skema",
    },
    samplePreview: {
      en: "40 Soalan K1 + 17 Soalan K2 & Skema Rasmi SPM 2021!",
      ms: "40 Soalan K1 + 17 Soalan K2 & Skema Rasmi SPM 2021!",
    },
    questions: MATEMATIK_2021_K1_QUESTIONS,
    paper2Sections: MATEMATIK_2021_K2_SECTIONS,
  },
  "spm-matematik-2022": {
    title: {
      en: "SPM 2022 — Mathematics (1449) • Real K1 & K2",
      ms: "SPM 2022 — Matematik (1449) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPM 2022: 40 Paper 1 Objective Qs + 17 Paper 2 Qs (A, B & C) + Skema",
      ms: "Rasmi SPM 2022: 40 Soalan Kertas 1 + 17 Soalan Kertas 2 (A, B & C) + Skema",
    },
    samplePreview: {
      en: "40 Soalan K1 + 17 Soalan K2 & Skema Rasmi SPM 2022!",
      ms: "40 Soalan K1 + 17 Soalan K2 & Skema Rasmi SPM 2022!",
    },
    questions: MATEMATIK_2022_K1_QUESTIONS,
    paper2Sections: MATEMATIK_2022_K2_SECTIONS,
  },
  "spm-matematik-2023": {
    title: {
      en: "SPM 2023 — Mathematics (1449) • Real K1 & K2",
      ms: "SPM 2023 — Matematik (1449) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPM 2023: 40 Paper 1 Objective Qs + 17 Paper 2 Qs (A, B & C) + Skema",
      ms: "Rasmi SPM 2023: 40 Soalan Kertas 1 + 17 Soalan Kertas 2 (A, B & C) + Skema",
    },
    samplePreview: {
      en: "40 Soalan K1 + 17 Soalan K2 & Skema Rasmi SPM 2023!",
      ms: "40 Soalan K1 + 17 Soalan K2 & Skema Rasmi SPM 2023!",
    },
    questions: MATEMATIK_2023_K1_QUESTIONS,
    paper2Sections: MATEMATIK_2023_K2_SECTIONS,
  },
  "spm-matematik-2025": {
    title: {
      en: "SPM 2025 — Mathematics (1449) • Real K1 & K2",
      ms: "SPM 2025 — Matematik (1449) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPM 2025: 40 Paper 1 Objective Qs + 17 Paper 2 Qs (A, B & C) + Skema",
      ms: "Rasmi SPM 2025: 40 Soalan Kertas 1 + 17 Soalan Kertas 2 (A, B & C) + Skema",
    },
    samplePreview: {
      en: "40 Soalan K1 + 17 Soalan K2 & Skema Rasmi SPM 2025!",
      ms: "40 Soalan K1 + 17 Soalan K2 & Skema Rasmi SPM 2025!",
    },
    questions: MATEMATIK_2025_K1_QUESTIONS,
    paper2Sections: MATEMATIK_2025_K2_SECTIONS,
  },
  "spm-sejarah-2025": {
    title: {
      en: "SPMU 2025 — History (1249) • Real K1 & K2",
      ms: "SPMU 2025 — Sejarah (1249) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPMU 2025: 40 Paper 1 Objective Qs + Paper 2 Q1–Q9 + Skema",
      ms: "Rasmi SPMU 2025: 40 Soalan Kertas 1 + Kertas 2 S1–S9 + Skema",
    },
    samplePreview: {
      en: "40 Soalan K1 + 9 Soalan K2 & Skema Rasmi SPMU 2025!",
      ms: "40 Soalan K1 + 9 Soalan K2 & Skema Rasmi SPMU 2025!",
    },
    questions: SEJARAH_2025_K1_QUESTIONS,
    paper2Sections: SEJARAH_2025_K2_SECTIONS,
  },
  "spm-addmaths-2021": {
    title: {
      en: "SPM 2021 — Additional Maths (3472) • Real K1 & K2",
      ms: "SPM 2021 — Matematik Tambahan (3472) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPM 2021: 15 Paper 1 Qs + 15 Paper 2 Qs (A, B & C) + Skema",
      ms: "Rasmi SPM 2021: 15 Soalan Kertas 1 + 15 Soalan Kertas 2 (A, B & C) + Skema",
    },
    samplePreview: {
      en: "15 Soalan K1 + 15 Soalan K2 & Skema Rasmi SPM 2021!",
      ms: "15 Soalan K1 + 15 Soalan K2 & Skema Rasmi SPM 2021!",
    },
    questions: ADDMATHS_2021_K1_QUESTIONS,
    paper2Sections: ADDMATHS_2021_K2_SECTIONS,
  },
  "spm-addmaths-2022": {
    title: {
      en: "SPM 2022 — Additional Maths (3472) • Real K1 & K2",
      ms: "SPM 2022 — Matematik Tambahan (3472) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPM 2022: 15 Paper 1 Qs + 15 Paper 2 Qs (A, B & C) + Skema",
      ms: "Rasmi SPM 2022: 15 Soalan Kertas 1 + 15 Soalan Kertas 2 (A, B & C) + Skema",
    },
    samplePreview: {
      en: "15 Soalan K1 + 15 Soalan K2 & Skema Rasmi SPM 2022!",
      ms: "15 Soalan K1 + 15 Soalan K2 & Skema Rasmi SPM 2022!",
    },
    questions: ADDMATHS_2022_K1_QUESTIONS,
    paper2Sections: ADDMATHS_2022_K2_SECTIONS,
  },
  "spm-addmaths-2023": {
    title: {
      en: "SPM 2023 — Additional Maths (3472) • Real K1 & K2",
      ms: "SPM 2023 — Matematik Tambahan (3472) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPM 2023: 15 Paper 1 Qs + 15 Paper 2 Qs (A, B & C) + Skema",
      ms: "Rasmi SPM 2023: 15 Soalan Kertas 1 + 15 Soalan Kertas 2 (A, B & C) + Skema",
    },
    samplePreview: {
      en: "15 Soalan K1 + 15 Soalan K2 & Skema Rasmi SPM 2023!",
      ms: "15 Soalan K1 + 15 Soalan K2 & Skema Rasmi SPM 2023!",
    },
    questions: ADDMATHS_2023_K1_QUESTIONS,
    paper2Sections: ADDMATHS_2023_K2_SECTIONS,
  },
  "spm-addmaths-2025": {
    title: {
      en: "SPM 2025 — Additional Maths (3472) • Real K1 & K2",
      ms: "SPM 2025 — Matematik Tambahan (3472) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPM 2025: 15 Paper 1 Qs + 15 Paper 2 Qs (A, B & C) + Skema",
      ms: "Rasmi SPM 2025: 15 Soalan Kertas 1 + 15 Soalan Kertas 2 (A, B & C) + Skema",
    },
    samplePreview: {
      en: "15 Soalan K1 + 15 Soalan K2 & Skema Rasmi SPM 2025!",
      ms: "15 Soalan K1 + 15 Soalan K2 & Skema Rasmi SPM 2025!",
    },
    questions: ADDMATHS_2025_K1_QUESTIONS,
    paper2Sections: ADDMATHS_2025_K2_SECTIONS,
  },
  "spm-biology-2021": {
    title: {
      en: "SPM 2021 — Biology (4551) • Real K1 & K2",
      ms: "SPM 2021 — Biologi (4551) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPM 2021: 40 Paper 1 Objective Qs + 11 Paper 2 Qs (A, B & C) + Skema",
      ms: "Rasmi SPM 2021: 40 Soalan Kertas 1 + 11 Soalan Kertas 2 (A, B & C) + Skema",
    },
    samplePreview: {
      en: "40 Soalan K1 + 11 Soalan K2 & Skema Rasmi SPM 2021!",
      ms: "40 Soalan K1 + 11 Soalan K2 & Skema Rasmi SPM 2021!",
    },
    questions: BIOLOGY_2021_K1_QUESTIONS,
    paper2Sections: BIOLOGY_2021_K2_SECTIONS,
  },
  "spm-biology-2023": {
    title: {
      en: "SPM 2023 — Biology (4551) • Real K1 & K2",
      ms: "SPM 2023 — Biologi (4551) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPM 2023: 40 Paper 1 Objective Qs + 11 Paper 2 Qs (A, B & C) + Skema",
      ms: "Rasmi SPM 2023: 40 Soalan Kertas 1 + 11 Soalan Kertas 2 (A, B & C) + Skema",
    },
    samplePreview: {
      en: "40 Soalan K1 + 11 Soalan K2 & Skema Rasmi SPM 2023!",
      ms: "40 Soalan K1 + 11 Soalan K2 & Skema Rasmi SPM 2023!",
    },
    questions: BIOLOGY_2023_K1_QUESTIONS,
    paper2Sections: BIOLOGY_2023_K2_SECTIONS,
  },
  "spm-chemistry-2021": {
    title: {
      en: "SPM 2021 — Chemistry (4541) • Real K1 & K2",
      ms: "SPM 2021 — Kimia (4541) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPM 2021: 40 Paper 1 Objective Qs + 11 Paper 2 Qs + Skema",
      ms: "Rasmi SPM 2021: 40 Soalan Kertas 1 + 11 Soalan Kertas 2 + Skema",
    },
    samplePreview: {
      en: "40 Soalan K1 + 11 Soalan K2 & Skema Rasmi SPM 2021!",
      ms: "40 Soalan K1 + 11 Soalan K2 & Skema Rasmi SPM 2021!",
    },
    questions: CHEMISTRY_2021_K1_QUESTIONS,
    paper2Sections: CHEMISTRY_2021_K2_SECTIONS,
  },
  "spm-chemistry-2022": {
    title: {
      en: "SPM 2022 — Chemistry (4541) • Real K1 & K2",
      ms: "SPM 2022 — Kimia (4541) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPM 2022: 40 Paper 1 Objective Qs + 11 Paper 2 Qs + Skema",
      ms: "Rasmi SPM 2022: 40 Soalan Kertas 1 + 11 Soalan Kertas 2 + Skema",
    },
    samplePreview: {
      en: "40 Soalan K1 + 11 Soalan K2 & Skema Rasmi SPM 2022!",
      ms: "40 Soalan K1 + 11 Soalan K2 & Skema Rasmi SPM 2022!",
    },
    questions: CHEMISTRY_2022_K1_QUESTIONS,
    paper2Sections: CHEMISTRY_2022_K2_SECTIONS,
  },
  "spm-chemistry-2023": {
    title: {
      en: "SPM 2023 — Chemistry (4541) • Real K2 + Practice",
      ms: "SPM 2023 — Kimia (4541) • Kertas 2 Sebenar + Latihan",
    },
    paperFocus: {
      en: "Official SPM 2023: 11 Paper 2 Qs + 18 Topic Practice Qs + Skema",
      ms: "Rasmi SPM 2023: 11 Soalan Kertas 2 + 18 Soalan Latihan Topik + Skema",
    },
    samplePreview: {
      en: "11 Soalan Kertas 2 Kimia Sebenar SPM 2023 + Skema!",
      ms: "11 Soalan Kertas 2 Kimia Sebenar SPM 2023 + Skema!",
    },
    questions: CHEMISTRY_2023_K1_QUESTIONS,
    paper2Sections: CHEMISTRY_2023_K2_SECTIONS,
  },
  "spm-chemistry-2025": {
    title: {
      en: "SPM 2025 — Chemistry (4541) • Real K2 + Practice",
      ms: "SPM 2025 — Kimia (4541) • Kertas 2 Sebenar + Latihan",
    },
    paperFocus: {
      en: "Official SPM 2025: 11 Paper 2 Qs + 18 Topic Practice Qs + Skema",
      ms: "Rasmi SPM 2025: 11 Soalan Kertas 2 + 18 Soalan Latihan Topik + Skema",
    },
    samplePreview: {
      en: "11 Soalan Kertas 2 Kimia SPM 2025 + Skema!",
      ms: "11 Soalan Kertas 2 Kimia SPM 2025 + Skema!",
    },
    questions: CHEMISTRY_2025_K1_QUESTIONS,
    paper2Sections: CHEMISTRY_2025_K2_SECTIONS,
  },
  "spm-physics-2021": {
    title: {
      en: "SPM 2021 — Physics (4531) • Real K1 & K2",
      ms: "SPM 2021 — Fizik (4531) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPM 2021: 40 Paper 1 Objective Qs + 11 Paper 2 Qs + Skema",
      ms: "Rasmi SPM 2021: 40 Soalan Kertas 1 + 11 Soalan Kertas 2 + Skema",
    },
    samplePreview: {
      en: "40 Soalan K1 + 11 Soalan K2 & Skema Rasmi SPM 2021!",
      ms: "40 Soalan K1 + 11 Soalan K2 & Skema Rasmi SPM 2021!",
    },
    questions: PHYSICS_2021_K1_QUESTIONS,
    paper2Sections: PHYSICS_2021_K2_SECTIONS,
  },
  "spm-physics-2022": {
    title: {
      en: "SPM 2022 — Physics (4531) • Real K1 & K2",
      ms: "SPM 2022 — Fizik (4531) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPM 2022: 40 Paper 1 Objective Qs + 11 Paper 2 Qs + Skema",
      ms: "Rasmi SPM 2022: 40 Soalan Kertas 1 + 11 Soalan Kertas 2 + Skema",
    },
    samplePreview: {
      en: "40 Soalan K1 + 11 Soalan K2 & Skema Rasmi SPM 2022!",
      ms: "40 Soalan K1 + 11 Soalan K2 & Skema Rasmi SPM 2022!",
    },
    questions: PHYSICS_2022_K1_QUESTIONS,
    paper2Sections: PHYSICS_2022_K2_SECTIONS,
  },
  "spm-physics-2023": {
    title: {
      en: "SPM 2023 — Physics (4531) • Real K1 & K2",
      ms: "SPM 2023 — Fizik (4531) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPM 2023: 40 Paper 1 Objective Qs + 11 Paper 2 Qs + Skema",
      ms: "Rasmi SPM 2023: 40 Soalan Kertas 1 + 11 Soalan Kertas 2 + Skema",
    },
    samplePreview: {
      en: "40 Soalan K1 + 11 Soalan K2 & Skema Rasmi SPM 2023!",
      ms: "40 Soalan K1 + 11 Soalan K2 & Skema Rasmi SPM 2023!",
    },
    questions: PHYSICS_2023_K1_QUESTIONS,
    paper2Sections: PHYSICS_2023_K2_SECTIONS,
  },
  "spm-physics-2025": {
    title: {
      en: "SPM 2025 — Physics (4531) • Real K1 & K2",
      ms: "SPM 2025 — Fizik (4531) • Kertas 1 & 2 Sebenar",
    },
    paperFocus: {
      en: "Official SPM 2025: 40 Paper 1 Objective Qs + 11 Paper 2 Qs + Skema",
      ms: "Rasmi SPM 2025: 40 Soalan Kertas 1 + 11 Soalan Kertas 2 + Skema",
    },
    samplePreview: {
      en: "40 Soalan K1 + 11 Soalan K2 & Skema Rasmi SPM 2025!",
      ms: "40 Soalan K1 + 11 Soalan K2 & Skema Rasmi SPM 2025!",
    },
    questions: PHYSICS_2025_K1_QUESTIONS,
    paper2Sections: PHYSICS_2025_K2_SECTIONS,
  },
};

function withReal2024Paper(paper: PastYearSpmPaper): PastYearSpmPaper {
  const override = REAL_2024_PAPERS[paper.id];
  return override ? { ...paper, ...override } : paper;
}

export const ALL_PAST_YEAR_SPM_PAPERS: PastYearSpmPaper[] = [
  ...PAST_YEAR_SPM_PAPERS.map(withReal2024Paper),
  ...OTHER_SUBJECT_PAST_PAPERS.map((p) =>
    withReal2024Paper({ ...p, id: `spm-${p.subjectId}-${p.year}` })
  ),
];

export function getPastYearPapersForSubject(subjectId: string) {
  return ALL_PAST_YEAR_SPM_PAPERS.filter((p) => p.subjectId === subjectId);
}
