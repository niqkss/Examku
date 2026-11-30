import type { QuizItem } from "@/components/spm-quiz-runner";

import type { SpmQuestion } from "./spm-data";
import type { Paper2SectionQuestion } from "./spm-physics-2024";

export const SEJARAH_2022_K1_QUESTIONS: SpmQuestion[] = [
  {
    id: "sej-2022-k1-1",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q1",
    question: {
      en: "Why did the Melaka Malay Sultanate become a renowned Malay kingdom? (I: Protected by neighbours, II: Visionary rulers, III: Strategic location, IV: Foreign aid)",
      ms: "Kesultanan Melayu Melaka menjadi kerajaan Melayu yang terkenal kerana (I: Dinaungi kerajaan berhampiran, II: Pemerintah mempunyai wawasan, III: Berada di laluan yang strategik, IV: Mendapat bantuan dari luar)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: true },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Melaka rose to prominence due to visionary leadership and its strategic position along the Straits of Melaka.",
      ms: "Melaka terkenal kerana pemerintahnya berwawasan dan kedudukannya di laluan perdagangan strategik.",
    },
  },
  {
    id: "sej-2022-k1-2",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q2",
    question: {
      en: "What was the duty of the Bendahara during the Melaka Malay Sultanate?",
      ms: "Apakah tugas Bendahara pada zaman Kesultanan Melayu Melaka?",
    },
    options: [
      { id: "a", text: { en: "Head of administration", ms: "Mengetuai pentadbiran" }, correct: true },
      { id: "b", text: { en: "Manage state finances", ms: "Menguruskan kewangan" }, correct: false },
      { id: "c", text: { en: "Guard city security", ms: "Menjaga keselamatan kota" }, correct: false },
      { id: "d", text: { en: "Collect port taxes", ms: "Mengutip cukai perdagangan" }, correct: false },
    ],
    explanation: {
      en: "The Bendahara was the chief minister who headed administration and advised the Sultan.",
      ms: "Bendahara bertindak sebagai ketua pentadbir, ketua turus angkatan perang dan penasihat Sultan.",
    },
  },
  {
    id: "sej-2022-k1-3",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q3",
    question: {
      en: "Why did Chinese nationalism oppose the Manchu Dynasty?",
      ms: "Mengapakah gerakan nasionalisme di China menentang pemerintahan Dinasti Manchu?",
    },
    options: [
      { id: "a", text: { en: "Failed to block Western powers' entry", ms: "Gagal menghalang kemasukan Barat" }, correct: true },
      { id: "b", text: { en: "High taxes on citizens", ms: "Rakyat dibebani cukai yang tinggi" }, correct: false },
      { id: "c", text: { en: "Opposed Mandarin officials", ms: "Menentang golongan Mandarin" }, correct: false },
      { id: "d", text: { en: "Spread of communism", ms: "Fahaman komunis berkembang" }, correct: false },
    ],
    explanation: {
      en: "The Manchu government lost legitimacy after failing to resist Western imperial penetration in China.",
      ms: "Dinasti Manchu ditentang kerana gagal menghalang kemasukan dan penguasaan kuasa Barat.",
    },
  },
  {
    id: "sej-2022-k1-4",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q4",
    question: {
      en: "Which pair correctly compares nationalism in Thailand vs other Southeast Asian countries?",
      ms: "Pasangan pernyataan yang manakah betul tentang tujuan gerakan nasionalisme di Thailand dengan negara lain di Asia Tenggara?",
    },
    options: [
      { id: "a", text: { en: "Thailand: Oppose foreign powers | Others: Oppose monarchy", ms: "Thailand: Menentang kuasa asing | Lain: Menentang sistem beraja" }, correct: false },
      { id: "b", text: { en: "Thailand: Oppose absolute monarchy | Others: Oppose foreign colonisation", ms: "Thailand: Menentang raja berkuasa mutlak | Lain: Menentang penjajahan kuasa asing" }, correct: true },
      { id: "c", text: { en: "Thailand: Restore nobles' power | Others: Restore religious elites", ms: "Thailand: Mengembalikan kuasa bangsawan | Lain: Mengembalikan kuasa agama" }, correct: false },
      { id: "d", text: { en: "Thailand: Defend immigrants | Others: Reduce immigrants", ms: "Thailand: Membela kaum imigran | Lain: Mengurangkan kaum imigran" }, correct: false },
    ],
    explanation: {
      en: "Thailand was never colonised, so its 1932 nationalist revolution targeted absolute monarchy, whereas other SEA countries fought Western colonisers.",
      ms: "Nasionalisme di Thailand menentang pemerintahan raja berkuasa mutlak, manakala negara Asia Tenggara lain menentang penjajahan kuasa asing.",
    },
  },
  {
    id: "sej-2022-k1-5",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q5",
    question: {
      en: "Why did nationalist movements emerge in our country?",
      ms: "Mengapakah gerakan nasionalisme muncul di negara kita?",
    },
    options: [
      { id: "a", text: { en: "Emergence of intellectuals", ms: "Kemunculan golongan intelek" }, correct: true },
      { id: "b", text: { en: "Diverse economic activities", ms: "Kegiatan ekonomi pelbagai" }, correct: false },
      { id: "c", text: { en: "Government encouragement", ms: "Galakan daripada kerajaan" }, correct: false },
      { id: "d", text: { en: "Foreign aid", ms: "Bantuan negara luar" }, correct: false },
    ],
    explanation: {
      en: "Religious, English-educated, and Malay-educated intellectuals spearheaded nationalist awareness.",
      ms: "Kemunculan golongan intelek (berpendidikan agama, Inggeris dan Melayu) menggerakkan kesedaran nasionalisme.",
    },
  },
  {
    id: "sej-2022-k1-6",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q6",
    question: {
      en: "The French Revolution occurred in 1789. What was its outcome for France?",
      ms: "Revolusi Perancis berlaku pada tahun 1789. Apakah kesan revolusi tersebut terhadap Perancis?",
    },
    options: [
      { id: "a", text: { en: "Nobility strengthened", ms: "Kedudukan bangsawan kukuh" }, correct: false },
      { id: "b", text: { en: "Republic system implemented", ms: "Sistem republik dilaksanakan" }, correct: true },
      { id: "c", text: { en: "Parliamentary power weakened", ms: "Kuasa parlimen tergugat" }, correct: false },
      { id: "d", text: { en: "Small regions gained independence", ms: "Wilayah kecil merdeka" }, correct: false },
    ],
    explanation: {
      en: "The French Revolution overthrew the absolute monarchy and established the French Republic.",
      ms: "Revolusi Perancis menamatkan pemerintahan beraja mutlak dan melahirkan sistem republik.",
    },
  },
  {
    id: "sej-2022-k1-7",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q7",
    question: {
      en: "The Paris Peace Conference produced Woodrow Wilson's Fourteen Points. What did it state?",
      ms: "Persidangan Damai Paris telah menghasilkan Deklarasi Empat Belas Perkara Woodrow Wilson. Apakah perkara yang terkandung dalam deklarasi tersebut?",
    },
    options: [
      { id: "a", text: { en: "National borders determined by nationality/nation", ms: "Sempadan negara ditentukan berasaskan bangsa" }, correct: true },
      { id: "b", text: { en: "People united by religion", ms: "Rakyat disatukan berdasarkan agama" }, correct: false },
      { id: "c", text: { en: "Realpolitik banned", ms: "Amalan realpolitik diharamkan" }, correct: false },
      { id: "d", text: { en: "Monarchy restored", ms: "Sistem monarki dipulihkan" }, correct: false },
    ],
    explanation: {
      en: "Wilson's Fourteen Points advocated self-determination and drawing national borders based on nationality.",
      ms: "Deklarasi Woodrow Wilson menekankan penentuan nasib sendiri dan sempadan negara berasaskan bangsa.",
    },
  },
  {
    id: "sej-2022-k1-8",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q8",
    question: {
      en: "To tackle economic depression in Malaya, Japan introduced: (I: Material Research Committee, II: Five-Year Production Plan, III: KOA Kunrenjo, IV: Co-Prosperity Sphere)",
      ms: "Bagi menangani kemelesetan ekonomi di Tanah Melayu, Jepun telah memperkenalkan (I: Jawatankuasa Penyelidikan Bahan, II: Rancangan Pengeluaran Lima Tahun, III: Institut Latihan Pemimpin Muda, IV: Rancangan Kemakmuran Bersama Asia Timur)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: true },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Japan set up Jawatankuasa Penyelidikan Bahan and Rancangan Pengeluaran Lima Tahun to manage scarce resources.",
      ms: "Jepun memperkenalkan Jawatankuasa Penyelidikan Bahan dan Rancangan Pengeluaran Lima Tahun.",
    },
  },
  {
    id: "sej-2022-k1-9",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q9",
    question: {
      en: "What is the similarity between Federated Malay States (1896), Malayan Union (1946), and Federation of Malaya (1948)?",
      ms: "Apakah persamaan yang terkandung dalam Negeri-Negeri Melayu Bersekutu 1896, Malayan Union 1946 dan Persekutuan Tanah Melayu 1948?",
    },
    options: [
      { id: "a", text: { en: "Absolute monarchy", ms: "Raja berkuasa mutlak" }, correct: false },
      { id: "b", text: { en: "Union of several states", ms: "Penyatuan beberapa negeri" }, correct: true },
      { id: "c", text: { en: "Strengthening customary laws", ms: "Pengukuhan undang-undang adat" }, correct: false },
      { id: "d", text: { en: "Dissolution of Federal Council", ms: "Majlis Perundangan Persekutuan dibubarkan" }, correct: false },
    ],
    explanation: {
      en: "All three systems represented constitutional/administrative unification of Malay states under a central framework.",
      ms: "Ketiga-tiga sistem tersebut merupakan bentuk penyatuan beberapa buah negeri di bawah satu pentadbiran pusat.",
    },
  },
  {
    id: "sej-2022-k1-10",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q10",
    question: {
      en: "What was the impact of the 1948 Federation of Malaya Agreement on Malaya?",
      ms: "Apakah kesan Perjanjian Persekutuan Tanah Melayu 1948 terhadap Tanah Melayu?",
    },
    options: [
      { id: "a", text: { en: "Balanced racial composition", ms: "Komposisi kaum seimbang" }, correct: false },
      { id: "b", text: { en: "State powers reduced", ms: "Kuasa kerajaan negeri kurang" }, correct: false },
      { id: "c", text: { en: "Opportunity for self-government", ms: "Berpeluang berkerajaan sendiri" }, correct: true },
      { id: "d", text: { en: "Traditional laws abolished", ms: "Undang-undang tradisional mansuh" }, correct: false },
    ],
    explanation: {
      en: "The 1948 Agreement paved the road towards self-government and eventual independence.",
      ms: "Perjanjian PTM 1948 membuka ruang ke arah berkerajaan sendiri dan kemerdekaan.",
    },
  },
  {
    id: "sej-2022-k1-11",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q11",
    question: {
      en: "Which provision was included in the 1948 Federation of Malaya Agreement?",
      ms: "Perkara yang manakah terkandung dalam Perjanjian Persekutuan Tanah Melayu 1948?",
    },
    options: [
      { id: "a", text: { en: "Citizenship requirements", ms: "Syarat kewarganegaraan" }, correct: true },
      { id: "b", text: { en: "Independence of the nation", ms: "Kemerdekaan tanah air" }, correct: false },
      { id: "c", text: { en: "Vernacular education", ms: "Pendidikan vernakular" }, correct: false },
      { id: "d", text: { en: "General elections", ms: "Pilihan raya umum" }, correct: false },
    ],
    explanation: {
      en: "The 1948 Agreement defined stricter citizenship rules (by operation of law and application).",
      ms: "Perjanjian PTM 1948 menetapkan syarat kewarganegaraan yang lebih ketat.",
    },
  },
  {
    id: "sej-2022-k1-12",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q12",
    question: {
      en: "Under the 1948 Emergency Regulations, the government could: (I: Detain communist suspects, II: Deport immigrants, III: Plant food crops, IV: Impose death penalty for carrying firearms)",
      ms: "Di bawah Undang-Undang Darurat 1948, kerajaan berkuasa (I: Menahan disyaki komunis, II: Menghantar pulang imigran, III: Mempelbagai tanaman makanan, IV: Hukuman mati membawa senjata api)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: true },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Emergency powers allowed detention without trial of suspected communists and capital punishment for illegal firearms.",
      ms: "Undang-Undang Darurat membolehkan penahanan sesiapa yang disyaki terlibat komunis dan hukuman mati bagi pembawa senjata api.",
    },
  },
  {
    id: "sej-2022-k1-13",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q13",
    question: {
      en: "The Malayan Communist Party (PKM) was founded on 30 April 1930 in Kuala Pilah. What was its goal?",
      ms: "Parti Komunis Malaya ditubuhkan pada 30 April 1930 di Kuala Pilah, Negeri Sembilan. Apakah matlamat perjuangan komunis di Tanah Melayu?",
    },
    options: [
      { id: "a", text: { en: "Expel all colonisers", ms: "Mengusir semua penjajah" }, correct: false },
      { id: "b", text: { en: "Unite all races", ms: "Menyatukan pelbagai kaum" }, correct: false },
      { id: "c", text: { en: "Oppose Melayu Raya", ms: "Menentang konsep Melayu Raya" }, correct: false },
      { id: "d", text: { en: "Establish a communist republic", ms: "Menubuhkan sebuah negara republik" }, correct: true },
    ],
    explanation: {
      en: "PKM aimed to overthrow British rule and establish a Communist Republic of Malaya.",
      ms: "Matlamat PKM adalah untuk menggulingkan British dan menubuhkan sebuah negara Republik Komunis.",
    },
  },
  {
    id: "sej-2022-k1-14",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q14",
    question: {
      en: "How did the 1951 Member System (Sistem Ahli) fulfil Britain's decolonisation goal?",
      ms: "Sistem Ahli diperkenalkan oleh British di Tanah Melayu pada tahun 1951. Sejauh manakah sistem tersebut menepati matlamat British untuk mematuhi proses dekolonisasi?",
    },
    options: [
      { id: "a", text: { en: "Governance free from central control", ms: "Pemerintahan bebas daripada kawalan kerajaan pusat" }, correct: false },
      { id: "b", text: { en: "Local leaders drafted policies", ms: "Pemimpin tempatan merangka dasar kerajaan" }, correct: false },
      { id: "c", text: { en: "Recognition of monarchy", ms: "Pengiktirafan terhadap pemerintahan beraja" }, correct: false },
      { id: "d", text: { en: "Locals given opportunity to administer", ms: "Penduduk tempatan diberi peluang mentadbir" }, correct: true },
    ],
    explanation: {
      en: "Sistem Ahli gave local leaders hands-on experience in ministerial administration as part of British decolonisation.",
      ms: "Sistem Ahli memberi peluang kepada penduduk tempatan untuk berlatih mentadbir kerajaan sebelum merdeka.",
    },
  },
  {
    id: "sej-2022-k1-15",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q15",
    question: {
      en: "Why was each Member in Sistem Ahli (1951) tasked with holding a portfolio and proposing laws?",
      ms: "Mengapakah tugas memegang satu portfolio dan mencadangkan undang-undang ditetapkan pada setiap Ahli dalam Sistem Ahli pada tahun 1951?",
    },
    options: [
      { id: "a", text: { en: "Attract investors", ms: "Menggalakkan kemasukan pelabur" }, correct: false },
      { id: "b", text: { en: "Save government spending", ms: "Menjimatkan perbelanjaan kerajaan" }, correct: false },
      { id: "c", text: { en: "Provide steps towards self-government", ms: "Menyediakan langkah berkerajaan sendiri" }, correct: true },
      { id: "d", text: { en: "Preserve traditional administration", ms: "Mengekalkan sistem pentadbiran tradisional" }, correct: false },
    ],
    explanation: {
      en: "Managing portfolios and bills trained local leaders for self-rule.",
      ms: "Tugas tersebut melatih pemimpin tempatan sebagai persediaan ke arah berkerajaan sendiri.",
    },
  },
  {
    id: "sej-2022-k1-16",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q16",
    question: {
      en: "Why are elections held?",
      ms: "Mengapakah pilihan raya dilaksanakan?",
    },
    options: [
      { id: "a", text: { en: "Encourage party formation", ms: "Menggalakkan penubuhan parti politik" }, correct: false },
      { id: "b", text: { en: "Form a stable government", ms: "Membentuk kerajaan yang mantap" }, correct: true },
      { id: "c", text: { en: "Save state expenditure", ms: "Menjimatkan perbelanjaan negara" }, correct: false },
      { id: "d", text: { en: "Continue national heritage", ms: "Meneruskan warisan bangsa" }, correct: false },
    ],
    explanation: {
      en: "Elections allow citizens to choose representatives and form a legitimate, stable government.",
      ms: "Pilihan raya dilaksanakan bagi membolehkan rakyat memilih wakil untuk membentuk kerajaan yang mantap.",
    },
  },
  {
    id: "sej-2022-k1-17",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q17",
    question: {
      en: "The first General Election in 1955 aimed to: (I: Control citizenship, II: Strengthen political cooperation, III: Accelerate independence, IV: Block immigrants)",
      ms: "Pilihan Raya Umum pertama pada tahun 1955 bertujuan untuk (I: Kawal kerakyatan, II: Memperkukuh kerjasama rakyat dalam politik, III: Mempercepat proses kemerdekaan tanah air, IV: Menghalang imigran)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: true },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "The 1955 election strengthened multiracial political cooperation (Perikatan) and sped up independence.",
      ms: "Pilihan Raya 1955 memperkukuh kerjasama politik antara kaum dan mempercepat proses kemerdekaan.",
    },
  },
  {
    id: "sej-2022-k1-18",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q18",
    question: {
      en: "Which provisions relate to the 1957 Federation of Malaya Agreement? (I: British advisers advise rulers, II: Malay special position retained, III: Islam as religion of Federation, IV: Sultans sit in MPP)",
      ms: "Antara berikut, yang manakah berkaitan dengan isi Perjanjian Persekutuan Tanah Melayu 1957? (I: Pegawai British nasihat raja, II: Kedudukan istimewa orang Melayu dikekalkan, III: Agama Islam agama Persekutuan, IV: Sultan ahli MPP)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: true },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "The 1957 Independence Agreement retained Malay special position and established Islam as the religion of the Federation.",
      ms: "Perjanjian PTM 1957 mengekalkan kedudukan istimewa orang Melayu dan menetapkan agama Islam sebagai agama Persekutuan.",
    },
  },
  {
    id: "sej-2022-k1-19",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q19",
    question: {
      en: "Functions of the Reid Commission: Define Federal & State powers, establish a unified nation-state, and X. What is X?",
      ms: "Fungsi Suruhanjaya Perlembagaan (Suruhanjaya Reid): Menetapkan kuasa Kerajaan Pusat dan Negeri, mewujudkan rupa bangsa PTM, dan X. Apakah X?",
    },
    options: [
      { id: "a", text: { en: "Determine state borders", ms: "Menentukan sempadan negeri" }, correct: false },
      { id: "b", text: { en: "Formulate citizenship terms", ms: "Menggubal syarat kerakyatan" }, correct: true },
      { id: "c", text: { en: "Draft national constitution", ms: "Merangka perlembagaan negara" }, correct: false },
      { id: "d", text: { en: "Propose election date", ms: "Mencadangkan tarikh pilihan raya" }, correct: false },
    ],
    explanation: {
      en: "The Reid Commission's terms of reference included formulating common citizenship criteria alongside federal-state powers.",
      ms: "Suruhanjaya Reid berperanan menggubal syarat kerakyatan yang saksama serta menetapkan pembahagian kuasa Pusat dan Negeri.",
    },
  },
  {
    id: "sej-2022-k1-20",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q20",
    question: {
      en: "What does the traditional concept of sovereignty (kedaulatan tradisional) refer to?",
      ms: "Konsep kedaulatan tradisional merujuk kepada",
    },
    options: [
      { id: "a", text: { en: "The king holds supreme power in administration", ms: "Raja memiliki kuasa tertinggi dalam pentadbiran" }, correct: true },
      { id: "b", text: { en: "International recognition of a state", ms: "Pengiktirafan badan antarabangsa terhadap negara" }, correct: false },
      { id: "c", text: { en: "Power-sharing among branches", ms: "Perkongsian kuasa antara badan pemerintah" }, correct: false },
      { id: "d", text: { en: "Citizens determine national direction", ms: "Rakyat berhak menentukan hala tuju pentadbiran" }, correct: false },
    ],
    explanation: {
      en: "Traditional sovereignty centres on the absolute and supreme authority of the king.",
      ms: "Kedaulatan tradisional merujuk kepada sistem pemerintahan berkuasa mutlak oleh raja yang menguasai pentadbiran.",
    },
  },
  {
    id: "sej-2022-k1-21",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q21",
    question: {
      en: "Which are characteristics of a sovereign nation? (I: Systematic government, II: Clear borders, III: Multiracial citizens, IV: Foreign protection)",
      ms: "Apakah ciri negara yang berdaulat? (I: Kerajaan yang sistematik, II: Sempadan yang jelas, III: Rakyat berbilang kaum, IV: Mendapat naungan kerajaan asing)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: true },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "A sovereign nation has an organised government, clear territorial borders, legislation, and citizens.",
      ms: "Negara berdaulat mempunyai pemerintahan yang sistematik, sempadan yang jelas, perundangan dan rakyat.",
    },
  },
  {
    id: "sej-2022-k1-22",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q22",
    question: {
      en: "Why is a Constitution important to a country?",
      ms: "Mengapakah Perlembagaan penting terhadap sesebuah negara?",
    },
    options: [
      { id: "a", text: { en: "Keeps full state power", ms: "Mengekalkan kuasa penuh kerajaan negeri" }, correct: false },
      { id: "b", text: { en: "Gives unlimited freedom", ms: "Memberi kebebasan penuh kepada rakyat" }, correct: false },
      { id: "c", text: { en: "Preserves absolute monarchy", ms: "Mengekalkan kuasa mutlak raja-raja" }, correct: false },
      { id: "d", text: { en: "Sets the direction of national governance", ms: "Menetapkan hala tuju pemerintahan negara" }, correct: true },
    ],
    explanation: {
      en: "The Constitution is the supreme law that sets the framework and direction of government.",
      ms: "Perlembagaan menjadi undang-undang tertinggi yang menetapkan hala tuju dan panduan pemerintahan negara.",
    },
  },
  {
    id: "sej-2022-k1-23",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q23",
    question: {
      en: "Why was the Federal Constitution amended in 1965?",
      ms: "Mengapakah pindaan perlembagaan negara dilakukan pada tahun 1965?",
    },
    options: [
      { id: "a", text: { en: "Singapore separated from Malaysia", ms: "Singapura berpisah daripada Malaysia" }, correct: true },
      { id: "b", text: { en: "Autonomy of Sarawak and Sabah", ms: "Hak autonomi Sarawak dan Sabah" }, correct: false },
      { id: "c", text: { en: "Declaration of national language", ms: "Pengisytiharan bahasa kebangsaan" }, correct: false },
      { id: "d", text: { en: "Separation of powers", ms: "Pengasingan kuasa pemerintahan" }, correct: false },
    ],
    explanation: {
      en: "The 1965 constitutional amendment removed Singapore-related provisions following Singapore's separation on 9 August 1965.",
      ms: "Pindaan Perlembagaan 1965 dilakukan berikutan pemisahan Singapura daripada Malaysia pada Ogos 1965.",
    },
  },
  {
    id: "sej-2022-k1-24",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q24",
    question: {
      en: "Why did the British introduce the Charter of Justice in the Straits Settlements in the 19th century?",
      ms: "British telah memperkenalkan Charter of Justice di Negeri-Negeri Selat pada abad ke-19. Mengapakah British memperkenalkan Charter of Justice tersebut?",
    },
    options: [
      { id: "a", text: { en: "Diversify economic activities", ms: "Mempelbagai kegiatan ekonomi" }, correct: false },
      { id: "b", text: { en: "Curb communist violence", ms: "Membendung keganasan komunis" }, correct: false },
      { id: "c", text: { en: "Prevent foreign interference", ms: "Menghalang campur tangan kuasa asing" }, correct: false },
      { id: "d", text: { en: "Prevent oppression of residents", ms: "Mengelakkan penindasan terhadap penduduk" }, correct: true },
    ],
    explanation: {
      en: "The Charter of Justice established courts and legal protection to protect residents from injustice and oppression.",
      ms: "Charter of Justice diperkenalkan untuk melindungi penduduk daripada penindasan dan ketidakadilan.",
    },
  },
  {
    id: "sej-2022-k1-25",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q25",
    question: {
      en: "Components of Malaysia's Parliament: Yang di-Pertuan Agong, X, and Dewan Rakyat. What is X?",
      ms: "Komponen Parlimen Malaysia terdiri daripada Yang di-Pertuan Agong, X dan Dewan Rakyat. Apakah X?",
    },
    options: [
      { id: "a", text: { en: "Dewan Negara (Senate)", ms: "Dewan Negara" }, correct: true },
      { id: "b", text: { en: "Cabinet", ms: "Jemaah Menteri" }, correct: false },
      { id: "c", text: { en: "Malay Rulers", ms: "Raja-Raja Melayu" }, correct: false },
      { id: "d", text: { en: "Judiciary", ms: "Badan Kehakiman" }, correct: false },
    ],
    explanation: {
      en: "Malaysia's Parliament comprises three components: Yang di-Pertuan Agong, Dewan Negara, and Dewan Rakyat.",
      ms: "Parlimen Malaysia terdiri daripada Yang di-Pertuan Agong, Dewan Negara dan Dewan Rakyat.",
    },
  },
  {
    id: "sej-2022-k1-26",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q26",
    question: {
      en: "Malaysia practises Parliamentary Democracy. What is the right of citizens under this system?",
      ms: "Malaysia mengamalkan sistem Demokrasi Berparlimen. Apakah hak rakyat dalam sistem tersebut?",
    },
    options: [
      { id: "a", text: { en: "Appoint the Yang di-Pertuan Agong", ms: "Melantik Yang di-Pertuan Agong" }, correct: false },
      { id: "b", text: { en: "Practise unrestricted lifestyle", ms: "Mengamalkan gaya hidup bebas" }, correct: false },
      { id: "c", text: { en: "Hold dual citizenship", ms: "Memiliki dua kewarganegaraan" }, correct: false },
      { id: "d", text: { en: "Elect national leaders", ms: "Memilih pemimpin negara" }, correct: true },
    ],
    explanation: {
      en: "Citizens exercise their democratic right by voting to elect leaders and representatives.",
      ms: "Rakyat berhak mengundi untuk memilih wakil dan pemimpin negara melalui pilihan raya.",
    },
  },
  {
    id: "sej-2022-k1-27",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q27",
    question: {
      en: "Local authorities (City Council, District Council, Municipal Council) perform which function?",
      ms: "Majlis Bandaraya, Majlis Daerah dan Majlis Perbandaran ialah kerajaan tempatan. Fungsi kerajaan tempatan tersebut ialah",
    },
    options: [
      { id: "a", text: { en: "Provide financial aid", ms: "Memberi bantuan kewangan" }, correct: false },
      { id: "b", text: { en: "Build public amenities", ms: "Membina kemudahan awam" }, correct: true },
      { id: "c", text: { en: "Guard state borders", ms: "Mengawal sempadan negeri" }, correct: false },
      { id: "d", text: { en: "Build houses of worship", ms: "Membina rumah ibadat" }, correct: false },
    ],
    explanation: {
      en: "Local authorities manage municipal services, sanitation, markets, and public amenities.",
      ms: "Kerajaan tempatan bertanggungjawab menyediakan dan menyelenggara kemudahan awam serta kebersihan bandar.",
    },
  },
  {
    id: "sej-2022-k1-28",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q28",
    question: {
      en: "Which items belong in the Concurrent List (Senarai Bersama)? (I: Finance, II: Citizenship, III: Public welfare, IV: Local government/town planning)",
      ms: "Antara berikut, yang manakah bidang kuasa dalam Senarai Bersama? (I: Kewangan, II: Kerakyatan, III: Kebajikan awam, IV: Kerajaan tempatan)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: true },
    ],
    explanation: {
      en: "Finance and Citizenship are strictly under the Federal List, leaving III and IV (public welfare & local planning/territories).",
      ms: "Kewangan dan kerakyatan ialah Senarai Persekutuan; maka III dan IV ialah jawapan tepat.",
    },
  },
  {
    id: "sej-2022-k1-29",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q29",
    question: {
      en: "How do the Federal and State Governments help middle-income citizens own homes?",
      ms: "Kerajaan Persekutuan dan Kerajaan Negeri berusaha membolehkan golongan pertengahan memiliki rumah kediaman. Bagaimanakah kedua-dua kerajaan mencapai matlamat tersebut?",
    },
    options: [
      { id: "a", text: { en: "Ban luxury housing", ms: "Menyekat pembinaan rumah mewah" }, correct: false },
      { id: "b", text: { en: "Increase affordable housing", ms: "Memperbanyak pembinaan rumah mampu milik" }, correct: true },
      { id: "c", text: { en: "Offer interest-free loans", ms: "Menyediakan pinjaman perumahan tanpa faedah" }, correct: false },
      { id: "d", text: { en: "Ban foreigners from buying homes", ms: "Melarang warga asing membeli rumah" }, correct: false },
    ],
    explanation: {
      en: "Federal and State agencies collaborate to build affordable housing (PR1MA, Rumah Selangorku, etc.).",
      ms: "Kerajaan Persekutuan dan Negeri bekerjasama membina banyak rumah mampu milik untuk golongan pertengahan dan berpendapatan rendah.",
    },
  },
  {
    id: "sej-2022-k1-30",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q30",
    question: {
      en: "Dr. Burhanuddin al-Helmi, Ibrahim Haji Yaakob, and Ahmad Boestamam proposed merging Malaya with:",
      ms: "Dr. Burhanuddin al-Helmi, Ibrahim Haji Yaakob dan Ahmad Boestamam mencadangkan supaya Tanah Melayu digabungkan dengan",
    },
    options: [
      { id: "a", text: { en: "Sabah", ms: "Sabah" }, correct: false },
      { id: "b", text: { en: "Sarawak", ms: "Sarawak" }, correct: false },
      { id: "c", text: { en: "Indonesia", ms: "Indonesia" }, correct: true },
      { id: "d", text: { en: "Thailand", ms: "Thailand" }, correct: false },
    ],
    explanation: {
      en: "They championed the Melayu Raya / Indonesia Raya concept uniting Tanah Melayu and Indonesia.",
      ms: "Tokoh-tokoh tersebut mencadangkan penggabungan Tanah Melayu dan Indonesia di bawah gagasan Melayu Raya.",
    },
  },
  {
    id: "sej-2022-k1-31",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q31",
    question: {
      en: "Why did British officials (Lord Brassey, Malcolm MacDonald, Geofroy Tory) propose forming Malaysia? (I: Ease pressure, II: Strengthen power, III: Harness economic potential, IV: Enhance regional security)",
      ms: "Mengapakah pegawai British (Lord Brassey, Malcolm MacDonald, Geofroy Tory) mencadangkan pembentukan Malaysia? (I: Meredakan tekanan, II: Memperkukuh kuasa, III: Memanfaatkan potensi ekonomi, IV: Memperkasa keselamatan wilayah)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: true },
    ],
    explanation: {
      en: "British officials saw economic synergy and regional security against communism as key reasons to merge the territories.",
      ms: "Pegawai British mencadangkan penggabungan untuk memanfaatkan potensi ekonomi dan memperkasa keselamatan wilayah.",
    },
  },
  {
    id: "sej-2022-k1-32",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q32",
    question: {
      en: "Why did Singapore separate from Malaysia in 1965?",
      ms: "Mengapakah Singapura berpisah daripada Malaysia pada tahun 1965?",
    },
    options: [
      { id: "a", text: { en: "Communist party threat", ms: "Ancaman daripada parti komunis" }, correct: false },
      { id: "b", text: { en: "Refused to abide by government policies", ms: "Enggan mematuhi dasar kerajaan" }, correct: true },
      { id: "c", text: { en: "Opposed state elections", ms: "Menentang pilihan raya negeri" }, correct: false },
      { id: "d", text: { en: "State Council protest", ms: "Bantahan oleh Majlis Negeri" }, correct: false },
    ],
    explanation: {
      en: "Sharp political, economic, and 'Malaysian Malaysia' policy disagreements led to Singapore's separation on 9 August 1965.",
      ms: "Pertelingkahan politik dan keengganan mematuhi dasar kerajaan pusat menyebabkan Singapura berpisah daripada Malaysia.",
    },
  },
  {
    id: "sej-2022-k1-33",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q33",
    question: {
      en: "Colonial divide-and-rule created economic imbalance across races and regions. How did the government resolve it?",
      ms: "Dasar pecah dan perintah penjajah mewujudkan ketidakseimbangan ekonomi antara kaum dan wilayah. Bagaimanakah kerajaan mengatasi masalah tersebut?",
    },
    options: [
      { id: "a", text: { en: "Formed MAPEN", ms: "Menubuhkan Majlis Perundingan Negara (MAPEN)" }, correct: false },
      { id: "b", text: { en: "Formed Rural Development Ministry", ms: "Membentuk Kementerian Pembangunan Luar Bandar" }, correct: false },
      { id: "c", text: { en: "Introduced First Malaysia Plan", ms: "Memperkenalkan Rancangan Malaysia Pertama" }, correct: false },
      { id: "d", text: { en: "Launched the New Economic Policy (DEB)", ms: "Melancarkan Dasar Ekonomi Baru (DEB)" }, correct: true },
    ],
    explanation: {
      en: "The New Economic Policy (DEB, 1970–1990) was launched to eradicate poverty and restructure society.",
      ms: "Kerajaan melancarkan Dasar Ekonomi Baru (DEB) pada tahun 1970 untuk mengatasi ketidakseimbangan ekonomi.",
    },
  },
  {
    id: "sej-2022-k1-34",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q34",
    question: {
      en: "Why did the 1979 Cabinet Committee Report emphasise co-curricular activities (clubs, uniformed units, sports)?",
      ms: "Mengapakah aktiviti kokurikulum (persatuan, unit beruniform, sukan) diberi tumpuan dalam Laporan Jawatankuasa Kabinet 1979?",
    },
    options: [
      { id: "a", text: { en: "Foster racial unity", ms: "Memupuk perpaduan kaum" }, correct: true },
      { id: "b", text: { en: "Produce world-class athletes", ms: "Melahirkan atlet bertaraf dunia" }, correct: false },
      { id: "c", text: { en: "Diversify school streams", ms: "Mempelbagai aliran persekolahan" }, correct: false },
      { id: "d", text: { en: "Improve tech skills", ms: "Meningkatkan kemahiran teknologi" }, correct: false },
    ],
    explanation: {
      en: "Co-curricular activities encourage interaction and teamwork among students of different backgrounds.",
      ms: "Aktiviti kokurikulum memupuk perpaduan kaum dan semangat kerjasama dalam kalangan murid.",
    },
  },
  {
    id: "sej-2022-k1-35",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q35",
    question: {
      en: "Why was the Feri Malaysia service introduced in 1986?",
      ms: "Mengapakah perkhidmatan Feri Malaysia diperkenalkan pada tahun 1986?",
    },
    options: [
      { id: "a", text: { en: "Boost trade activities", ms: "Memperkasa aktiviti perdagangan" }, correct: false },
      { id: "b", text: { en: "Enhance national security", ms: "Meningkatkan keselamatan negara" }, correct: false },
      { id: "c", text: { en: "Boost resource exploration", ms: "Menggiatkan penerokaan sumber asli" }, correct: false },
      { id: "d", text: { en: "Increase integration between regions", ms: "Meningkatkan integrasi antara wilayah" }, correct: true },
    ],
    explanation: {
      en: "Feri Malaysia linked Peninsular Malaysia with Sabah and Sarawak to strengthen national integration.",
      ms: "Feri Malaysia menghubungkan Semenanjung dengan Sabah dan Sarawak bagi meningkatkan integrasi antara wilayah.",
    },
  },
  {
    id: "sej-2022-k1-36",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q36",
    question: {
      en: "During British rule, Malays farmed in villages, Chinese worked in mining/towns, and Indians worked on estates. What was the effect of this polarisation?",
      ms: "Apakah kesan polarisasi kaum (Melayu di kampung, Cina di bandar/lombong, India di estet) di Tanah Melayu pada zaman British?",
    },
    options: [
      { id: "a", text: { en: "Weak national unity", ms: "Perpaduan rakyat lemah" }, correct: true },
      { id: "b", text: { en: "Living standards rose", ms: "Taraf hidup meningkat" }, correct: false },
      { id: "c", text: { en: "National identity faded", ms: "Identiti bangsa luntur" }, correct: false },
      { id: "d", text: { en: "Uniform administration", ms: "Pentadbiran seragam" }, correct: false },
    ],
    explanation: {
      en: "Geographic and economic segregation weakened social interaction and racial unity.",
      ms: "Pengasingan petempatan dan kegiatan ekonomi menyebabkan perpaduan rakyat lemah.",
    },
  },
  {
    id: "sej-2022-k1-37",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q37",
    question: {
      en: "How did the New Economic Policy (DEB) achieve its goal of eradicating poverty and restructuring society?",
      ms: "Dasar Ekonomi Baru bertujuan membasmi kemiskinan dan menyusun semula masyarakat. Bagaimanakah cara untuk mencapai tujuan tersebut?",
    },
    options: [
      { id: "a", text: { en: "Open new villages", ms: "Membuka kampung-kampung baharu" }, correct: false },
      { id: "b", text: { en: "Implement regional development", ms: "Melaksanakan pembangunan wilayah" }, correct: true },
      { id: "c", text: { en: "Reduce immigration", ms: "Mengurangkan kemasukan imigran" }, correct: false },
      { id: "d", text: { en: "Reduce foreign equity", ms: "Mengurangkan saham milik asing" }, correct: false },
    ],
    explanation: {
      en: "Regional development agencies (KEJORA, KETENGAH, DARA, KESEDAR) balanced rural-urban growth under DEB.",
      ms: "Pembangunan wilayah melalui agensi seperti KEJORA, DARA dan KESEDAR dilaksanakan untuk mencapai matlamat DEB.",
    },
  },
  {
    id: "sej-2022-k1-38",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q38",
    question: {
      en: "Malaysia establishes regional relations with several neighbouring countries. What is the impact?",
      ms: "Malaysia menjalin hubungan serantau dengan beberapa buah negara. Apakah kesan hubungan serantau tersebut?",
    },
    options: [
      { id: "a", text: { en: "More immigrants", ms: "Kemasukan imigran bertambah" }, correct: false },
      { id: "b", text: { en: "Resources shared", ms: "Hasil bumi dikongsi bersama" }, correct: false },
      { id: "c", text: { en: "National sovereignty guaranteed", ms: "Kedaulatan negara terjamin" }, correct: true },
      { id: "d", text: { en: "Administrative area expanded", ms: "Wilayah pentadbiran meluas" }, correct: false },
    ],
    explanation: {
      en: "Regional cooperation (ASEAN, ZOPFAN) maintains peace and safeguards national sovereignty.",
      ms: "Hubungan serantau menjamin keamanan, kestabilan dan kedaulatan negara.",
    },
  },
  {
    id: "sej-2022-k1-39",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q39",
    question: {
      en: "When Tunku Abdul Rahman was Prime Minister, Malaysia's foreign policy was:",
      ms: "Semasa Tunku Abdul Rahman menjawat jawatan Perdana Menteri, beliau mengamalkan dasar luar",
    },
    options: [
      { id: "a", text: { en: "Non-aligned", ms: "Tidak memihak kepada mana-mana kuasa" }, correct: false },
      { id: "b", text: { en: "Friendly with all nations", ms: "Berbaik-baik dengan semua negara" }, correct: false },
      { id: "c", text: { en: "Prioritised regional countries", ms: "Mengutamakan negara serantau" }, correct: false },
      { id: "d", text: { en: "Pro-Western and anti-communist", ms: "Probarat dan antikomunis" }, correct: true },
    ],
    explanation: {
      en: "During Tunku Abdul Rahman's era (1957–1970), Malaysia was pro-Western and anti-communist due to security and economic ties.",
      ms: "Pada era Tunku Abdul Rahman, dasar luar Malaysia bersifat probarat dan antikomunis.",
    },
  },
  {
    id: "sej-2022-k1-40",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q40",
    question: {
      en: "Malaysia introduced the Langkawi Award (Anugerah Langkawi) in 1991. What is its purpose?",
      ms: "Malaysia telah memperkenalkan Anugerah Langkawi mulai tahun 1991. Apakah tujuan anugerah tersebut diperkenalkan?",
    },
    options: [
      { id: "a", text: { en: "Honour peace contributions", ms: "Menghargai sumbangan dalam bidang keamanan" }, correct: false },
      { id: "b", text: { en: "Honour environmental contributions", ms: "Menghargai sumbangan dalam bidang alam sekitar" }, correct: true },
      { id: "c", text: { en: "Encourage tech involvement", ms: "Menggalakkan penglibatan dalam bidang teknologi" }, correct: false },
      { id: "d", text: { en: "Recognise humanitarian work", ms: "Mengiktiraf penglibatan dalam bidang kemanusiaan" }, correct: false },
    ],
    explanation: {
      en: "Anugerah Langkawi recognises individuals and organisations contributing to environmental conservation.",
      ms: "Anugerah Langkawi mengiktiraf sumbangan rakyat Malaysia dalam pemeliharaan dan pemuliharaan alam sekitar.",
    },
  },
];

export const SEJARAH_2022_K2_SECTIONS: Paper2SectionQuestion[] = [
  {
    id: "sej-2022-k2-q1",
    section: "A",
    questionNumber: 1,
    totalMarks: 10,
    stem: {
      en: "Malayan Union (1946), handover of Sarawak by Vyner Brooke, and their impacts.",
      ms: "Pengenalan Malayan Union, penyerahan Sarawak oleh Vyner Brooke dan kesannya.",
    },
    parts: [
      {
        label: "(a) [3m]",
        prompt: {
          en: "Why did the British introduce the Malayan Union in Malaya?",
          ms: "Mengapakah British memperkenalkan Malayan Union di Tanah Melayu?",
        },
        answer: {
          en: "Standardise administration and cut costs, prepare Malaya for self-government, ensure continuous supply of tin/rubber, and integrate immigrants.",
          ms: "Melicinkan pentadbiran dan menjimatkan kos, menyediakan Tanah Melayu ke arah berkerajaan sendiri dan menguasai sumber ekonomi.",
        },
        marks: 3,
      },
      {
        label: "(b) [3m]",
        prompt: {
          en: "Explain why Vyner Brooke ceded Sarawak to the British.",
          ms: "Jelaskan sebab Vyner Brooke menyerahkan Sarawak kepada British.",
        },
        answer: {
          en: "Ageing and lacked a capable heir (Anthony Brooke not trusted), financial inability to rebuild Sarawak after WWII destruction, and British pressure.",
          ms: "Masalah pewarisan takhta (faktor usia dan tiada pengganti yang layak), kekurangan kewangan untuk memulihkan Sarawak selepas perang serta desakan British.",
        },
        marks: 3,
      },
      {
        label: "(c) [4m KBAT]",
        prompt: {
          en: "What was the impact of those British and Vyner Brooke actions? Explain.",
          ms: "Apakah kesan tindakan British dan Vyner Brooke tersebut? Jelaskan.",
        },
        answer: {
          en: "Triggered widespread anti-Malayan Union protests and formation of UMNO (1946); in Sarawak, sparked anti-cession movement (Rukun 13, Rosli Dhoby) and strengthened nationalism.",
          ms: "Mencetuskan penentangan hebat orang Melayu dan penubuhan UMNO; di Sarawak mencetuskan gerakan antipenyerahan (Rukun 13) serta membangkitkan semangat nasionalisme.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "sej-2022-k2-q2",
    section: "A",
    questionNumber: 2,
    totalMarks: 10,
    stem: {
      en: "Meaning of independence (merdeka), 1956 London Talks, and guarding against modern neo-colonialism.",
      ms: "Maksud merdeka, Rundingan Kemerdekaan London 1956 dan menghadapi penjajahan baharu.",
    },
    parts: [
      {
        label: "(a) [2m]",
        prompt: { en: "Explain the meaning of merdeka (independence).", ms: "Jelaskan maksud merdeka." },
        answer: {
          en: "Freedom from foreign control and colonialism; sovereignty to govern the nation independently (Kamus Dewan / Tunku Abdul Rahman).",
          ms: "Bebas daripada penjajahan, kurungan atau naungan kuasa asing serta berdaulat menentukan hala tuju negara sendiri.",
        },
        marks: 2,
      },
      {
        label: "(b) [4m]",
        prompt: {
          en: "Explain two matters agreed upon in the London Independence Talks (Jan–Feb 1956).",
          ms: "Jelaskan dua perkara yang dipersetujui dalam rundingan kemerdekaan di London pada bulan Januari hingga Februari 1956.",
        },
        answer: {
          en: "Set independence date (31 August 1957), formed an independent Constitutional Commission (Reid Commission), and agreed on defence/economic transition.",
          ms: "Menetapkan tarikh kemerdekaan pada 31 Ogos 1957, menubuhkan Suruhanjaya Perlembagaan bebas (Suruhanjaya Reid) dan perjanjian pertahanan.",
        },
        marks: 4,
      },
      {
        label: "(c) [4m KBAT]",
        prompt: {
          en: "Elaborate on the statement that an independent society must appreciate sacrifice to face new forms of colonisation.",
          ms: "Huraikan pernyataan bahawa masyarakat merdeka perlu menghayati erti pengorbanan untuk berhadapan dengan penjajahan baharu.",
        },
        answer: {
          en: "Modern colonisation takes economic, cultural, and digital/cyber forms; citizens must stay united, master technology, strengthen local economy, and defend national identity.",
          ms: "Penjajahan baharu berlaku melalui ekonomi, budaya dan teknologi/siber; rakyat mesti menghayati pengorbanan pejuang terdahulu, memperkukuh jati diri, perpaduan dan penguasaan ilmu.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "sej-2022-k2-q3",
    section: "A",
    questionNumber: 3,
    totalMarks: 10,
    stem: {
      en: "Separation of powers in Malaysia (Legislative, Executive, Judiciary) and its importance.",
      ms: "Konsep pengasingan kuasa di Malaysia (Legislatif, Eksekutif, Kehakiman) dan kepentingannya.",
    },
    parts: [
      {
        label: "(a)(i)-(iii) [6m]",
        prompt: {
          en: "Explain the functions of the Legislative, Executive, and Judiciary branches.",
          ms: "Jelaskan fungsi Badan Perundangan, Badan Eksekutif dan Badan Kehakiman.",
        },
        answer: {
          en: "Legislative (Parliament/DUN): Enacts and amends laws • Executive (Cabinet/PM): Implements policies and administers the country • Judiciary (Courts): Interprets laws, upholds Constitution, and delivers justice.",
          ms: "Perundangan (Parlimen/DUN): Menggubal undang-undang • Eksekutif (Jemaah Menteri): Melaksanakan dasar dan mentadbir negara • Kehakiman (Mahkamah): Mentafsir undang-undang dan menegakkan keadilan.",
        },
        marks: 6,
      },
      {
        label: "(b) [4m KBAT]",
        prompt: {
          en: "Why is the separation of powers important?",
          ms: "Mengapakah konsep pengasingan kuasa penting?",
        },
        answer: {
          en: "Prevents abuse and concentration of power, ensures checks and balances, protects citizens' rights, and strengthens democracy.",
          ms: "Mengelakkan pemusatan dan penyalahgunaan kuasa, mewujudkan semak dan imbang, melindungi hak rakyat serta memelihara demokrasi.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "sej-2022-k2-q4",
    section: "A",
    questionNumber: 4,
    totalMarks: 10,
    stem: {
      en: "Sports as a bridge for racial unity in Malaysia and additional ways to strengthen unity.",
      ms: "Peranan sukan memupuk perpaduan kaum dan cadangan lain memperkukuh perpaduan.",
    },
    parts: [
      {
        label: "(a) [2m]",
        prompt: { en: "State two sports in Malaysia that foster racial unity.", ms: "Nyatakan dua sukan yang terdapat di Malaysia untuk memupuk perpaduan kaum." },
        answer: { en: "Badminton, football (bola sepak), hockey, athletics, SUKMA.", ms: "Badminton, bola sepak, hoki, olahraga." },
        marks: 2,
      },
      {
        label: "(b) [4m]",
        prompt: { en: "How does sports foster unity?", ms: "Bagaimanakah sukan dapat memupuk perpaduan?" },
        answer: {
          en: "Brings athletes and spectators of all races together, builds teamwork and mutual respect, and unites Malaysians cheering for the national team.",
          ms: "Melibatkan penyertaan pelbagai kaum, memupuk semangat berpasukan dan hormat-menghormati serta menyatukan rakyat menyokong pasukan negara.",
        },
        marks: 4,
      },
      {
        label: "(c) [4m KBAT]",
        prompt: { en: "Suggest other ways to strengthen racial unity besides sports.", ms: "Beri cadangan anda untuk memupuk perpaduan kaum selain melalui sukan." },
        answer: {
          en: "Festive open houses (rumah terbuka), Sekolah Wawasan / RIMUP programmes, community gotong-royong, and using Bahasa Melayu as the unifying language.",
          ms: "Sambutan rumah terbuka perayaan, program RIMUP di sekolah, aktiviti gotong-royong serta penggunaan Bahasa Kebangsaan.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "sej-2022-k2-q5",
    section: "B",
    questionNumber: 5,
    totalMarks: 20,
    stem: {
      en: "Melaka Sultanate nation-state traits, Pembesar Empat Lipatan, and preserving national heritage.",
      ms: "Ciri negara bangsa Kesultanan Melayu Melaka, Pembesar Empat Lipatan dan pemeliharaan warisan.",
    },
    parts: [
      {
        label: "(a) [6m]",
        prompt: { en: "Explain the nation-state characteristics of the Melaka Sultanate.", ms: "Jelaskan ciri-ciri negara bangsa Kesultanan Melayu Melaka." },
        answer: {
          en: "Kerajaan (Sultan + Pembesar Empat Lipatan), Rakyat (loyal Orang Melayu & Orang Laut), Kedaulatan (supreme royal authority), Wilayah Pengaruh (via conquest/tribute/marriage), Undang-undang (Hukum Kanun Melaka & Undang-undang Laut Melaka), Lambang Kebesaran (regalia, nobat, cap mohor).",
          ms: "Kerajaan, Rakyat, Kedaulatan, Wilayah Pengaruh, Undang-undang (Hukum Kanun Melaka & Undang-undang Laut Melaka) dan Lambang Kebesaran.",
        },
        marks: 6,
      },
      {
        label: "(b) [6m]",
        prompt: { en: "Describe the Pembesar Empat Lipatan administrative system.", ms: "Terangkan sistem pentadbiran Pembesar Empat Lipatan." },
        answer: {
          en: "Sultan at the apex assisted by 4 main ministers: Bendahara (chief minister), Penghulu Bendahari (treasurer), Temenggung (internal security), Laksamana (naval commander), supported by Pembesar Berlapan, Enam Belas, Tiga Puluh Dua.",
          ms: "Sultan dibantu oleh Bendahara, Penghulu Bendahari, Temenggung dan Laksamana serta disokong oleh pembesar berlapan, enam belas dan tiga puluh dua.",
        },
        marks: 6,
      },
      {
        label: "(c) [8m KBAT]",
        prompt: { en: "Elaborate on the message in the excerpt on protecting cultural heritage.", ms: "Huraikan mesej yang terkandung dalam petikan mengenai perlindungan warisan dan budaya." },
        answer: {
          en: "Heritage and history are priceless treasures shaping national identity; protecting monuments, traditions, and historical records preserves pride for future generations and boosts cultural tourism.",
          ms: "Warisan dan budaya membentuk identiti bangsa dan jati diri; pemeliharaan khazanah sejarah memupuk kebanggaan generasi akan datang serta memajukan pelancongan budaya.",
        },
        marks: 8,
      },
    ],
  },
  {
    id: "sej-2022-k2-q6",
    section: "B",
    questionNumber: 6,
    totalMarks: 20,
    stem: {
      en: "Japanese invasion factors, Japanese administrative policies, and strained racial relations.",
      ms: "Faktor penaklukan Jepun, dasar pentadbiran Jepun dan kesan hubungan renggang antara kaum.",
    },
    parts: [
      {
        label: "(a) [6m]",
        prompt: { en: "Explain why Japan invaded Malaya, Sarawak, and Sabah.", ms: "Terangkan faktor Jepun menakluki Tanah Melayu, Sarawak dan Sabah." },
        answer: {
          en: "To exploit raw materials (oil in Miri/Lutong, rubber, tin) for Japan's war industry after US embargo, and strategic military position to control Southeast Asia.",
          ms: "Mengeksploitasi bahan mentah (minyak, getah, bijih timah) selepas sekatan ekonomi AS serta kedudukan strategik ketenteraan.",
        },
        marks: 6,
      },
      {
        label: "(b) [6m]",
        prompt: { en: "Describe Japanese administrative policy in our country.", ms: "Bagaimanakah dasar pentadbiran Jepun di negara kita?" },
        answer: {
          en: "Military administration (Malai Baru combined with Sumatra initially), Nipponisation (Nippon-go, Kimigayo), harsh Kempeitai policing, controlled economy/rationing, and divide-and-rule treatment of Malays, Chinese, and Indians.",
          ms: "Pentadbiran tentera, dasar Jepunisasi (bahasa & budaya Jepun), kawalan ketat Kempeitai, ekonomi kawalan/catuan makanan dan layanan berbeza mengikut kaum.",
        },
        marks: 6,
      },
      {
        label: "(c) [8m KBAT]",
        prompt: { en: "Explain the impact of strained ethnic relations caused by the Japanese occupation.", ms: "Huraikan kesan hubungan renggang antara kaum terhadap negara." },
        answer: {
          en: "Distrust and racial clashes (e.g. MPAJA/Bintang Tiga vs Malays after 1945) weakened social cohesion, delayed political consensus, and taught Malaysians the vital need for inter-ethnic harmony.",
          ms: "Mencetuskan syak wasangka dan pergaduhan kaum (seperti Bintang Tiga selepas perang), menjejaskan kestabilan serta menyedarkan rakyat pentingnya perpaduan.",
        },
        marks: 8,
      },
    ],
  },
  {
    id: "sej-2022-k2-q7",
    section: "B",
    questionNumber: 7,
    totalMarks: 20,
    stem: {
      en: "Foundations of the Malaysian Constitution (Malay & English laws), drafting history, and appreciating the Constitution.",
      ms: "Asas pembentukan Perlembagaan, sejarah penggubalan dan memasyarakatkan Perlembagaan.",
    },
    parts: [
      {
        label: "(a) [6m]",
        prompt: { en: "Explain the foundations of our Constitution: Malay States' Laws and English Laws.", ms: "Jelaskan asas pembentukan Perlembagaan: Undang-undang Negeri Melayu dan Undang-undang Inggeris." },
        answer: {
          en: "Malay Laws: Hukum Kanun Melaka, Undang-Undang Laut Melaka, Undang-Undang 99 Perak, Undang-Undang Tubuh Johor/Terengganu • English Laws: Charter of Justice in Straits Settlements and Civil Law Act.",
          ms: "Undang-undang Negeri Melayu: Hukum Kanun Melaka, Undang-undang 99 Perak, Undang-undang Tubuh Negeri • Undang-undang Inggeris: Charter of Justice di NNS dan Civil Law.",
        },
        marks: 6,
      },
      {
        label: "(b) [6m]",
        prompt: { en: "Explain the drafting history of the Federal Constitution.", ms: "Terangkan sejarah penggubalan Perlembagaan Persekutuan." },
        answer: {
          en: "Charter of Justice -> State Constitutions -> PTM 1948 -> Reid Commission (1956, 131 memoranda) -> London approval -> enforced 31 Aug 1957 -> amended 1963 for Malaysia.",
          ms: "Bermula dengan undang-undang tradisional, Charter of Justice, PTM 1948, Suruhanjaya Reid (131 memorandum) hingga penguatkuasaan pada 31 Ogos 1957 dan pindaan 1963.",
        },
        marks: 6,
      },
      {
        label: "(c) [8m KBAT]",
        prompt: { en: "Explain the excerpt on appreciating the Constitution and its impact on the nation.", ms: "Jelaskan maklumat petikan memasyarakatkan Perlembagaan dan kesannya terhadap negara." },
        answer: {
          en: "Understanding the Constitution reduces conflicts over sensitive issues (Islam, Bahasa Melayu, Malay special position, Rulers), strengthens unity and patriotism, and builds an inclusive, law-abiding society.",
          ms: "Penghayatan Perlembagaan mengurangkan konflik isu sensitif (Islam, Bahasa Melayu, Raja-Raja Melayu), mengukuhkan perpaduan dan semangat patriotisme rakyat.",
        },
        marks: 8,
      },
    ],
  },
  {
    id: "sej-2022-k2-q8",
    section: "B",
    questionNumber: 8,
    totalMarks: 20,
    stem: {
      en: "Singapore joining Malaysia (1963), separation factors (1965), and whether separation could have been avoided.",
      ms: "Penyertaan Singapura, faktor pemisahan 1965 dan hujah sama ada pemisahan boleh dielakkan.",
    },
    parts: [
      {
        label: "(a) [4m]",
        prompt: { en: "Why did Singapore join the Federation of Malaysia?", ms: "Mengapakah Singapura menyertai Persekutuan Malaysia?" },
        answer: {
          en: "Gain independence earlier from Britain, curb communist threat (Barisan Sosialis), and expand common market for trade.",
          ms: "Mempercepat kemerdekaan daripada British, membendung ancaman komunis serta menikmati pasaran ekonomi bersama.",
        },
        marks: 4,
      },
      {
        label: "(b) [8m]",
        prompt: { en: "Explain the factors behind Singapore's separation in 1965.", ms: "Terangkan faktor pemisahan Singapura." },
        answer: {
          en: "Political rivalry (PAP vs Alliance / 'Malaysian Malaysia' campaign), economic disputes (common market & revenue contribution), and 1964 racial riots in Singapore.",
          ms: "Persaingan politik (PAP dengan Perikatan / kempen Malaysian Malaysia), pertikaian ekonomi/cukai dan rusuhan kaum 1964 di Singapura.",
        },
        marks: 8,
      },
      {
        label: "(c) [8m KBAT]",
        prompt: { en: "In your opinion, could the separation have been avoided? Justify.", ms: "Pada pendapat anda, bolehkah pemisahan tersebut dielakkan? Beri hujah anda." },
        answer: {
          en: "Could be avoided if both sides prioritised consensus, respected constitutional agreements, and avoided racial rhetoric; OR unavoidable because irreconcilable political ideologies threatened wider bloodshed.",
          ms: "Boleh dielakkan jika kedua-dua pihak bermuafakat dan menghormati perjanjian; ATAU sukar dielakkan kerana perbezaan ideologi politik yang ketara boleh mencetuskan konflik kaum lebih besar.",
        },
        marks: 8,
      },
    ],
  },
  {
    id: "sej-2022-k2-q9",
    section: "B",
    questionNumber: 9,
    totalMarks: 20,
    stem: {
      en: "Malaysia's participation in international organisations, UN involvement, and opposing Apartheid.",
      ms: "Penyertaan Malaysia dalam pertubuhan antarabangsa, PBB dan penentangan Dasar Aparteid.",
    },
    parts: [
      {
        label: "(a) [4m]",
        prompt: { en: "Why does Malaysia join international organisations?", ms: "Mengapakah Malaysia menyertai pertubuhan antarabangsa?" },
        answer: {
          en: "Protect sovereignty and security, expand trade/investment, uphold human rights and world peace, and strengthen diplomatic voice.",
          ms: "Menjamin keselamatan dan kedaulatan, memperluas ekonomi/perdagangan, memperjuangkan hak asasi dan keamanan sejagat.",
        },
        marks: 4,
      },
      {
        label: "(b) [8m]",
        prompt: { en: "Explain Malaysia's involvement in the United Nations (UN/PBB).", ms: "Terangkan pelibatan Malaysia dalam Pertubuhan Bangsa-Bangsa Bersatu." },
        answer: {
          en: "UN peacekeeping missions (Congo, Somalia, Bosnia, Lebanon), leadership roles (Security Council non-permanent member, UNGA President Razali Ismail), UNESCO/WHO/UNHCR cooperation, and championing Antarctica as common heritage.",
          ms: "Misi pengaman PBB (Congo, Bosnia, Lubnan), ahli tidak tetap Majlis Keselamatan, kerjasama agensi UNESCO/WHO serta memperjuangkan Antartika sebagai warisan sejagat.",
        },
        marks: 8,
      },
      {
        label: "(c) [8m KBAT]",
        prompt: { en: "Explain the excerpt on Malaysia's stand against Apartheid and give your comment.", ms: "Jelaskan maklumat petikan penentangan Dasar Aparteid dan berikan komen anda." },
        answer: {
          en: "Apartheid oppressed Black South Africans; Malaysia cut diplomatic ties and backed Commonwealth sanctions until Apartheid ended. This shows Malaysia's principled commitment to justice, equality, and human rights.",
          ms: "Dasar Aparteid menindas kulit hitam; Malaysia memutuskan hubungan diplomatik dan menyokong sekatan Komanwel sehingga dasar itu dimansuhkan, membuktikan komitmen Malaysia terhadap keadilan dan hak asasi manusia.",
        },
        marks: 8,
      },
    ],
  },
];

export function getSejarah2022K2QuizItems(): QuizItem[] {
  return SEJARAH_2022_K2_SECTIONS.map((q) => ({
    id: q.id,
    type: "KBAT",
    inputMode: "typed",
    yearTag: `SPM 2022 K2 • S${q.questionNumber} [${q.totalMarks}m]`,
    question: q.stem,
    options: [],
    correctKeywords: q.parts.flatMap((p) =>
      p.answer.ms
        .toLowerCase()
        .split(/[\s,;•()]+/)
        .filter((w) => w.length >= 5)
        .slice(0, 4)
    ),
    sampleAnswer: {
      en: q.parts.map((p) => `${p.label}: ${p.answer.en}`).join(" | "),
      ms: q.parts.map((p) => `${p.label}: ${p.answer.ms}`).join(" | "),
    },
    explanation: {
      en: q.parts.map((p) => `${p.label}: ${p.answer.en}`).join(" "),
      ms: q.parts.map((p) => `${p.label}: ${p.answer.ms}`).join(" "),
    },
  }));
}
