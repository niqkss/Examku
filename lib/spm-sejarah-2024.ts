import type { QuizItem } from "@/components/spm-quiz-runner";

import type { SpmQuestion } from "./spm-data";
import type { Paper2SectionQuestion } from "./spm-physics-2024";

export const SEJARAH_2024_K1_QUESTIONS: SpmQuestion[] = [
  {
    id: "sej-2024-k1-1",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q1",
    question: {
      en: "What determines the power and influence of a ruler over a territory in the traditional Malay political system?",
      ms: "Apakah yang menentukan kuasa dan pengaruh seorang raja terhadap sesebuah wilayah dalam sistem politik Melayu tradisional?",
    },
    options: [
      { id: "a", text: { en: "Cultural similarity", ms: "Persamaan budaya" }, correct: false },
      { id: "b", text: { en: "Loyalty of the subjects (Kesetiaan rakyat)", ms: "Kesetiaan rakyat" }, correct: true },
      { id: "c", text: { en: "Economic activity", ms: "Kegiatan ekonomi" }, correct: false },
      { id: "d", text: { en: "Religious belief", ms: "Konsep kepercayaan" }, correct: false },
    ],
    explanation: {
      en: "In traditional Malay kingdoms, a ruler's power and territory of influence rested on the subjects' loyalty and recognition of the ruler.",
      ms: "Kuasa dan pengaruh seorang raja dalam sistem politik Melayu tradisional diperoleh melalui kesetiaan rakyat yang mengakui pemerintahan raja (Buku Teks T4 m.s. 4).",
    },
  },
  {
    id: "sej-2024-k1-2",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q2",
    question: {
      en: "Why did the Melaka Malay Sultanate become a renowned Malay kingdom? (I: Visionary rulers, II: Located on a strategic trade route, III: Foreign aid, IV: Protected by superpowers)",
      ms: "Mengapakah Kesultanan Melayu Melaka menjadi kerajaan Melayu yang terkenal? (I: Pemerintah berwawasan, II: Berada di laluan strategik, III: Bantuan luar, IV: Dinaungi kuasa besar)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: true },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Melaka thrived due to its structured Pembesar Empat Lipatan administration (visionary rulers) and strategic location along the Straits of Melaka trade route.",
      ms: "Kesultanan Melayu Melaka mempunyai pentadbiran Pembesar Empat Lipatan yang tersusun serta kedudukan strategik dalam perdagangan (T4 m.s. 9).",
    },
  },
  {
    id: "sej-2024-k1-3",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q3",
    question: {
      en: "How did 20th-century Southeast Asian novels like 'Habis Gelap Terbitlah Terang' and 'Melor Kuala Lumpur' ignite nationalism?",
      ms: "Bagaimanakah novel 'Habis Gelap Terbitlah Terang' dan 'Melor Kuala Lumpur' menyemarakkan semangat nasionalisme di Asia Tenggara?",
    },
    options: [
      { id: "a", text: { en: "Highlighting colonial economic activities", ms: "Memuatkan kegiatan ekonomi penjajah" }, correct: false },
      { id: "b", text: { en: "Exposing oppression against the people", ms: "Mendedahkan penindasan terhadap rakyat" }, correct: true },
      { id: "c", text: { en: "Reviewing foreign citizens' progress", ms: "Mengulas kemajuan penduduk negara luar" }, correct: false },
      { id: "d", text: { en: "Criticising local leaders' weaknesses", ms: "Mengkritik kelemahan pemimpin tempatan" }, correct: false },
    ],
    explanation: {
      en: "Creative literature expressed the suffering of colonised citizens and exposed colonial discrimination, awakening nationalist consciousness.",
      ms: "Karya kreatif digunakan untuk mengungkap keperitan hidup bangsa yang dijajah dan mendedahkan penindasan penjajah (T4 m.s. 30 & 34).",
    },
  },
  {
    id: "sej-2024-k1-4",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q4",
    question: {
      en: "Which pair correctly compares nationalism in Thailand versus other Southeast Asian nations?",
      ms: "Pasangan pernyataan manakah betul tentang tujuan gerakan nasionalisme di Thailand dengan negara lain di Asia Tenggara?",
    },
    options: [
      { id: "a", text: { en: "Thailand: Opposed foreign powers | Others: Opposed monarchy", ms: "Thailand: Menentang kuasa asing | Lain: Menentang sistem beraja" }, correct: false },
      { id: "b", text: { en: "Thailand: Opposed absolute monarchy | Others: Opposed colonial rule", ms: "Thailand: Menentang raja berkuasa mutlak | Lain: Menentang penjajahan kuasa asing" }, correct: true },
      { id: "c", text: { en: "Thailand: Restored nobility power | Others: Restored clergy", ms: "Thailand: Mengembalikan kuasa bangsawan | Lain: Mengembalikan golongan agama" }, correct: false },
      { id: "d", text: { en: "Thailand: Defended immigrants | Others: Reduced immigrants", ms: "Thailand: Membela kaum imigran | Lain: Mengurangkan kaum imigran" }, correct: false },
    ],
    explanation: {
      en: "Thailand was never colonised; its 1932 Revolution opposed absolute monarchy to establish constitutional rule, whereas neighbours fought Western colonisation.",
      ms: "Nasionalisme Thailand menentang raja berkuasa mutlak (Revolusi Thai 1932), berbeza dengan negara lain yang bersifat antipenjajah (T4 m.s. 31).",
    },
  },
  {
    id: "sej-2024-k1-5",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q5",
    question: {
      en: "What was the immediate trigger of World War I in 1914?",
      ms: "Perang Dunia Pertama tercetus pada tahun 1914. Mengapakah perang tersebut tercetus?",
    },
    options: [
      { id: "a", text: { en: "Assassination of the Austro-Hungarian heir", ms: "Pembunuhan pewaris takhta Austria-Hungary" }, correct: true },
      { id: "b", text: { en: "Invasion of German territories", ms: "Pencerobohan terhadap wilayah Jerman" }, correct: false },
      { id: "c", text: { en: "Dispute between Russia and Britain", ms: "Persengketaan Rusia dengan Britain" }, correct: false },
      { id: "d", text: { en: "Bombing of Pearl Harbour", ms: "Pengeboman Pearl Harbour" }, correct: false },
    ],
    explanation: {
      en: "The assassination of Archduke Franz Ferdinand of Austria-Hungary by a Serbian nationalist triggered WWI.",
      ms: "Pembunuhan pewaris takhta Austria-Hungary oleh orang Serbia menjadi faktor serta-merta Perang Dunia Pertama (T4 m.s. 54).",
    },
  },
  {
    id: "sej-2024-k1-6",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q6",
    question: {
      en: "Why did military alliances (Central Powers & Triple Entente) trigger war in Europe? (I: Preserve independence, II: Expand sphere of influence, III: Compete for raw materials, IV: Form international bodies)",
      ms: "Apakah faktor pencetus peperangan antara Kuasa Tengah dan Pakatan Bertiga di Eropah? (I: Kekalkan kemerdekaan, II: Luaskan pengaruh, III: Kuasai bahan mentah, IV: Wujudkan pertubuhan antarabangsa)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: true },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Rivalry for colonies, spheres of influence, and raw materials fuelled an arms race between the two blocs.",
      ms: "Persaingan meluaskan kawasan pengaruh dan menguasai sumber bahan mentah mencetuskan ketegangan dan peperangan (T4 m.s. 54).",
    },
  },
  {
    id: "sej-2024-k1-7",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q7",
    question: {
      en: "Which political ideology turns the economy and consumer goods into state-owned property?",
      ms: "Apakah fahaman ideologi politik yang menjadikan ekonomi dan barang pengguna sebagai milik negara?",
    },
    options: [
      { id: "a", text: { en: "Feudalism", ms: "Feudalisme" }, correct: false },
      { id: "b", text: { en: "Socialism", ms: "Sosialisme" }, correct: false },
      { id: "c", text: { en: "Capitalism", ms: "Kapitalisme" }, correct: false },
      { id: "d", text: { en: "Communism", ms: "Komunisme" }, correct: true },
    ],
    explanation: {
      en: "Communism (founded by Karl Marx and Friedrich Engels) places all economic means and goods under state ownership.",
      ms: "Komunisme diasaskan oleh Karl Marx dan Friedrich Engels yang menjadikan ekonomi dan barang pengguna sebagai milik negara (T4 m.s. 146).",
    },
  },
  {
    id: "sej-2024-k1-8",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q8",
    question: {
      en: "Why did the Malay Rulers of Kedah, Perak, and Johor send protest letters to George Henry Hall in London in 1946?",
      ms: "Mengapakah Raja-raja Melayu dari Kedah, Perak dan Johor menghantar surat bantahan kepada George Henry Hall di London pada tahun 1946?",
    },
    options: [
      { id: "a", text: { en: "Criticising Western laws", ms: "Mengkritik undang-undang Barat" }, correct: false },
      { id: "b", text: { en: "Announcing council decisions", ms: "Memaklumkan keputusan mesyuarat" }, correct: false },
      { id: "c", text: { en: "Stopping British treaty breach", ms: "Menghalang British melanggar perjanjian" }, correct: false },
      { id: "d", text: { en: "Claiming they were deceived/coerced by the British representative (MacMichael)", ms: "Mendakwa diperdaya oleh wakil kerajaan British (MacMichael)" }, correct: true },
    ],
    explanation: {
      en: "Several Sultans stated Harold MacMichael threatened and deceived them into signing the Malayan Union agreements without time to consult.",
      ms: "Baginda mendakwa diperdaya dan diugut oleh Harold MacMichael supaya menurunkan tandatangan tanpa menyedari akibatnya (T4 m.s. 100).",
    },
  },
  {
    id: "sej-2024-k1-9",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q9",
    question: {
      en: "Why did the Malays oppose 'Jus Soli' citizenship under the Malayan Union 1946?",
      ms: "Mengapakah orang Melayu menentang syarat kerakyatan jus soli dalam Malayan Union pada tahun 1946?",
    },
    options: [
      { id: "a", text: { en: "Fierce competition with foreign immigrants causing demographic imbalance", ms: "Persaingan dengan orang asing menyebabkan ketidakseimbangan penduduk" }, correct: true },
      { id: "b", text: { en: "Protectorate status remained", ms: "Taraf negeri naungan dikekalkan" }, correct: false },
      { id: "c", text: { en: "Nobles' powers expanded", ms: "Kuasa golongan pembesar meluas" }, correct: false },
      { id: "d", text: { en: "Communism easily took root", ms: "Fahaman komunis mudah bertapak" }, correct: false },
    ],
    explanation: {
      en: "Loose Jus Soli citizenship threatened the indigenous demographic balance and political position of the Malays.",
      ms: "Syarat kerakyatan jus soli yang longgar menyebabkan persaingan tinggi dengan orang asing dan meminggirkan penduduk asal (T4 m.s. 129).",
    },
  },
  {
    id: "sej-2024-k1-10",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q10",
    question: {
      en: "On 1 July 1946, Vyner Brooke ceded Sarawak to the British government. What was the immediate effect on Sarawak?",
      ms: "Pada 1 Julai 1946, Vyner Brooke menyerahkan Sarawak kepada kerajaan British. Apakah kesan tindakan tersebut terhadap Sarawak?",
    },
    options: [
      { id: "a", text: { en: "Gained self-government status", ms: "Mendapat taraf pemerintahan sendiri" }, correct: false },
      { id: "b", text: { en: "Became a British Crown colony", ms: "Menjadi tanah jajahan kuasa asing (British)" }, correct: true },
      { id: "c", text: { en: "Immigrant numbers dropped", ms: "Kaum imigran semakin berkurang" }, correct: false },
      { id: "d", text: { en: "Small territories united", ms: "Wilayah-wilayah kecil bersatu" }, correct: false },
    ],
    explanation: {
      en: "Sarawak's protectorate status was abolished and it officially became a British Crown Colony on 1 July 1946.",
      ms: "Taraf Sarawak sebagai negeri naungan dimansuhkan dan disahkan sebagai tanah jajahan British (T4 m.s. 108).",
    },
  },
  {
    id: "sej-2024-k1-11",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q11",
    question: {
      en: "What was the key impact of the Federation of Malaya Agreement 1948 (PTM 1948)?",
      ms: "Apakah kesan Perjanjian Persekutuan Tanah Melayu 1948 terhadap Tanah Melayu?",
    },
    options: [
      { id: "a", text: { en: "Equalised racial population immediately", ms: "Komposisi kaum seimbang" }, correct: false },
      { id: "b", text: { en: "Opened the path toward self-government and independence", ms: "Berpeluang berkerajaan sendiri dan merintis kemerdekaan" }, correct: true },
      { id: "c", text: { en: "Reduced state government powers", ms: "Kuasa kerajaan negeri berkurang" }, correct: false },
      { id: "d", text: { en: "Abolished traditional laws", ms: "Undang-undang tradisional mansuh" }, correct: false },
    ],
    explanation: {
      en: "PTM 1948 restored the Rulers' sovereignty, safeguarded Malay special position, fostered unity via CLC, and paved the way to 1957 Merdeka.",
      ms: "PTM 1948 mengembalikan kuasa raja, memupuk perpaduan melalui CLC dan membuka jalan berkerajaan sendiri (T4 m.s. 160).",
    },
  },
  {
    id: "sej-2024-k1-12",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q12",
    question: {
      en: "Why did the British agree to the Federation of Malaya 1948 proposal?",
      ms: "Mengapakah British bersetuju menerima cadangan pembentukan Persekutuan Tanah Melayu 1948?",
    },
    options: [
      { id: "a", text: { en: "To simplify general elections", ms: "Memudahkan pelaksanaan pilihan raya umum" }, correct: false },
      { id: "b", text: { en: "To delay independence", ms: "Melambatkan proses kemerdekaan tanah air" }, correct: false },
      { id: "c", text: { en: "To reduce the influence of radical groups", ms: "Mengurangkan pengaruh golongan radikal" }, correct: true },
      { id: "d", text: { en: "To restore aristocratic monopoly", ms: "Memulihkan kuasa golongan bangsawan" }, correct: false },
    ],
    explanation: {
      en: "British administrators supported PTM 1948 for peace, economic stability, and to curb radical groups (AMCJA-PUTERA).",
      ms: "Pentadbir British menyokong PTM 1948 kerana dapat mewujudkan kestabilan serta mengurangkan pengaruh golongan radikal (T4 m.s. 129 & 133).",
    },
  },
  {
    id: "sej-2024-k1-13",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q13",
    question: {
      en: "How did National Registration and Identity Cards (introduced in 1948) help weaken communists?",
      ms: "Bagaimanakah sistem pendaftaran kebangsaan dan kad pengenalan (1948) membantu British melemahkan komunis?",
    },
    options: [
      { id: "a", text: { en: "Increased security personnel", ms: "Menambah anggota keselamatan kerajaan" }, correct: false },
      { id: "b", text: { en: "Increased loyalty to the government", ms: "Meningkatkan kesetiaan rakyat terhadap kerajaan" }, correct: false },
      { id: "c", text: { en: "Easier local population census", ms: "Memudahkan pengiraan jumlah penduduk tempatan" }, correct: false },
      { id: "d", text: { en: "Enabled authorities to easily distinguish civilians from communists", ms: "Memudahkan pihak berkuasa mengenal pasti orang awam dengan komunis" }, correct: true },
    ],
    explanation: {
      en: "Every resident aged 12+ had to register and carry an IC, allowing security forces to control movement and identify civilians vs guerrillas.",
      ms: "Langkah ini memudahkan pihak keselamatan membezakan orang awam daripada pengganas komunis (T4 m.s. 156).",
    },
  },
  {
    id: "sej-2024-k1-14",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q14",
    question: {
      en: "What common goal did KMM (1938) and PKMM (1945) share?",
      ms: "Apakah persamaan matlamat perjuangan Kesatuan Melayu Muda (1938) dan Parti Kebangsaan Melayu Malaya (1945)?",
    },
    options: [
      { id: "a", text: { en: "Concept of 'Independence with Blood'", ms: "Konsep 'Merdeka dengan Darah'" }, correct: false },
      { id: "b", text: { en: "Independence through the concept of Melayu Raya", ms: "Merdeka melalui konsep Melayu Raya" }, correct: true },
      { id: "c", text: { en: "Slogan 'Malaya for Malays'", ms: "Mengutamakan slogan Malaya untuk Melayu" }, correct: false },
      { id: "d", text: { en: "Forming a multiracial union party", ms: "Penubuhan parti politik pelbagai kaum" }, correct: false },
    ],
    explanation: {
      en: "Both KMM (Ibrahim Haji Yaakob) and PKMM (Dr. Burhanuddin al-Helmi) fought for freedom via the Melayu Raya union concept.",
      ms: "Kedua-dua KMM dan PKMM memperjuangkan kemerdekaan melalui konsep Melayu Raya (T4 m.s. 172).",
    },
  },
  {
    id: "sej-2024-k1-15",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q15",
    question: {
      en: "How did Sistem Ahli (1951) strengthen national unity among citizens?",
      ms: "Bagaimanakah Sistem Ahli (1951) dapat memperkukuh perpaduan rakyat?",
    },
    options: [
      { id: "a", text: { en: "Monitored by independent commissions", ms: "Ahli dipantau oleh suruhanjaya bebas" }, correct: false },
      { id: "b", text: { en: "Anti-racism laws enacted", ms: "Undang-undang anti perkauman digubal" }, correct: false },
      { id: "c", text: { en: "Members were appointed from leaders of various races", ms: "Ahli dilantik dalam kalangan pemimpin pelbagai kaum" }, correct: true },
      { id: "d", text: { en: "Enforced national language usage", ms: "Mewajibkan penggunaan bahasa kebangsaan" }, correct: false },
    ],
    explanation: {
      en: "Sistem Ahli united leaders from Malay, Chinese, and Indian communities (Dato' Onn Jaafar, Dr. Lee Tiang Keng, E.E.C. Thuraisingham, etc.).",
      ms: "Ahlinya terdiri daripada gabungan pemimpin pelbagai kaum yang mentadbir bersama-sama (T4 m.s. 179).",
    },
  },
  {
    id: "sej-2024-k1-16",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q16",
    question: {
      en: "What were the roles of Sistem Ahli members (Dato' Onn Jaafar, Dr. Lee Tiang Keng, E.E.C. Thuraisingham)? (I: Head portfolios, II: Pass laws, III: Make supreme policies, IV: Manage daily department administration)",
      ms: "Apakah peranan ahli dalam Sistem Ahli? (I: Mengetuai portfolio, II: Meluluskan undang-undang, III: Membuat dasar tertinggi, IV: Mengurus pentadbiran harian jabatan)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: true },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Members held ministerial rank heading portfolios and managing daily administration of government departments under the High Commissioner.",
      ms: "Ahli bertaraf 'Menteri' mengetuai portfolio dan mengurus pentadbiran harian jabatan kerajaan (T4 m.s. 179).",
    },
  },
  {
    id: "sej-2024-k1-17",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q17",
    question: {
      en: "Why was the first General Election of Malaya held in 1955? (I: Control foreign citizenship, II: Strengthen inter-racial political cooperation, III: Accelerate independence, IV: Block immigrants)",
      ms: "Mengapakah pilihan raya umum pertama Tanah Melayu diadakan pada tahun 1955? (I: Kawal kerakyatan asing, II: Kukuhkan kerjasama kaum dalam politik, III: Percepat kemerdekaan, IV: Halang imigran)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: true },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "The 1955 General Election proved cross-ethnic cooperation under Parti Perikatan and accelerated the road to Merdeka.",
      ms: "PRU 1955 membuktikan kerjasama antara kaum melalui Parti Perikatan dan mempercepatkan kemerdekaan negara (T4 m.s. 196).",
    },
  },
  {
    id: "sej-2024-k1-18",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q18",
    question: {
      en: "Why was the formation of the first Cabinet after the 1955 General Election significant?",
      ms: "Mengapakah pembentukan kabinet pertama selepas pilihan raya umum 1955 penting?",
    },
    options: [
      { id: "a", text: { en: "Curbed communist influence", ms: "Menyekat pengaruh komunis" }, correct: false },
      { id: "b", text: { en: "Strengthened royal loyalty", ms: "Memperkukuh kesetiaan rakyat" }, correct: false },
      { id: "c", text: { en: "Proved unity of political parties / leadership towards self-government", ms: "Membuktikan penyatuan parti politik ke arah berkerajaan sendiri" }, correct: true },
      { id: "d", text: { en: "Fought for local council power", ms: "Memperjuangkan pentadbiran tempatan" }, correct: false },
    ],
    explanation: {
      en: "Tunku Abdul Rahman became Chief Minister heading 10 ministers from local elected representatives, marking real progress toward self-rule.",
      ms: "Kabinet pertama ini dibarisi pemimpin tempatan yang dipilih rakyat untuk mentadbir negara ke arah berkerajaan sendiri (T4 m.s. 206).",
    },
  },
  {
    id: "sej-2024-k1-19",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q19",
    question: {
      en: "Which issue was part of the Terms of Reference for the Constitutional Commission (Reid Commission) drafting the 1957 Constitution?",
      ms: "Apakah isu yang menjadi perhatian terma rujukan Suruhanjaya Perlembagaan dalam merangka Perlembagaan PTM 1957?",
    },
    options: [
      { id: "a", text: { en: "Maintaining absolute monarchy", ms: "Mengekalkan raja berkuasa mutlak" }, correct: false },
      { id: "b", text: { en: "Creating a strong state government with weak centre", ms: "Mewujudkan kerajaan negeri yang lebih kuat" }, correct: false },
      { id: "c", text: { en: "Providing a single form of citizenship for the Federation", ms: "Menyediakan satu bentuk kewarganegaraan bagi Persekutuan Tanah Melayu" }, correct: true },
      { id: "d", text: { en: "Strengthening position of immigrant communities over rulers", ms: "Mengukuhkan kedudukan rakyat pelbagai kaum mengatasi raja" }, correct: false },
    ],
    explanation: {
      en: "Its 7 terms of reference included establishing a strong central government, protecting Malay Rulers, a single common citizenship, and safeguarding Malay special position & legitimate rights of others.",
      ms: "Antara 7 terma rujukan ialah mengadakan satu bentuk kewarganegaraan bagi PTM, melindungi Raja-raja Melayu serta menjaga kedudukan istimewa Melayu (T4 m.s. 220).",
    },
  },
  {
    id: "sej-2024-k1-20",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q20",
    question: {
      en: "What must citizens do in an independent nation?",
      ms: "Apakah yang perlu dilakukan sebagai rakyat dalam sebuah negara yang merdeka?",
    },
    options: [
      { id: "a", text: { en: "Free ourselves from negative foreign influences", ms: "Membebaskan diri daripada pengaruh asing yang negatif" }, correct: true },
      { id: "b", text: { en: "Prioritise personal self-interest", ms: "Meningkatkan usaha demi kepentingan peribadi" }, correct: false },
      { id: "c", text: { en: "Abandon traditional national norms", ms: "Meninggalkan norma-norma tradisional bangsa" }, correct: false },
      { id: "d", text: { en: "Donate funds to political leaders", ms: "Menyumbang dana untuk pemimpin" }, correct: false },
    ],
    explanation: {
      en: "True independence means freedom from colonial control and safeguarding national sovereignty from negative external influences.",
      ms: "Merdeka bererti bebas daripada cengkaman kuasa asing serta sentiasa bersedia menangkis pengaruh asing yang negatif (T4 m.s. 234).",
    },
  },
  {
    id: "sej-2024-k1-21",
    type: "KBAT",
    yearTag: "SPM 2024 K1 • Q21",
    question: {
      en: "Why did the government declare states of emergency during 13 May 1969, severe haze (1997/2005/2013), and Covid-19 (2021)?",
      ms: "Mengapakah kerajaan melaksanakan pengisytiharan darurat (13 Mei 1969, jerebu teruk dan wabak Covid-19)?",
    },
    options: [
      { id: "a", text: { en: "Block foreign interference", ms: "Menyekat campur tangan negara asing" }, correct: false },
      { id: "b", text: { en: "Preserve the safety, wellbeing, and harmony of the people", ms: "Memelihara keselamatan, kesejahteraan dan keharmonian hidup rakyat" }, correct: true },
      { id: "c", text: { en: "Increase loyalty to individuals", ms: "Kesetiaan rakyat dapat ditingkatkan" }, correct: false },
      { id: "d", text: { en: "Speed up citizen relocation", ms: "Melicinkan pemindahan penduduk" }, correct: false },
    ],
    explanation: {
      en: "Emergencies are proclaimed during crises threatening national security or public health to protect citizens' safety and harmony.",
      ms: "Darurat dilaksanakan apabila keadaan negara diancam bahaya demi menjaga keselamatan dan keharmonian rakyat (KBAT).",
    },
  },
  {
    id: "sej-2024-k1-22",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q22",
    question: {
      en: "What is the definition of a sovereign country (negara berdaulat)?",
      ms: "Apakah maksud negara yang berdaulat?",
    },
    options: [
      { id: "a", text: { en: "Having supreme authority and self-governance free from external control", ms: "Memiliki pemerintahan sendiri serta kekuasaan tertinggi yang bebas" }, correct: true },
      { id: "b", text: { en: "Possessing vast land area", ms: "Mempunyai wilayah yang luas" }, correct: false },
      { id: "c", text: { en: "Under superpower protection", ms: "Mendapat naungan kuasa besar" }, correct: false },
      { id: "d", text: { en: "Practising democracy only", ms: "Mengamalkan sistem demokrasi semata-mata" }, correct: false },
    ],
    explanation: {
      en: "Sovereignty is supreme power and authority of an independent state to govern and administer itself.",
      ms: "Kedaulatan ialah kekuasaan tertinggi dan kewibawaan sesebuah negara yang bebas melaksanakan pemerintahan sendiri (T5 m.s. 4).",
    },
  },
  {
    id: "sej-2024-k1-23",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q23",
    question: {
      en: "Why did the British introduce the Charter of Justice in the Straits Settlements in the 19th century?",
      ms: "Mengapakah British memperkenalkan Charter of Justice di Negeri-Negeri Selat pada abad ke-19?",
    },
    options: [
      { id: "a", text: { en: "Curb communist violence", ms: "Membendung keganasan komunis" }, correct: false },
      { id: "b", text: { en: "Diversify economic activities", ms: "Mempelbagaikan kegiatan ekonomi" }, correct: false },
      { id: "c", text: { en: "Prevent foreign power intrusion", ms: "Menghalang campur tangan kuasa asing" }, correct: false },
      { id: "d", text: { en: "Protect native residents from oppression and injustice", ms: "Mengelakkan penindasan dan ketidakadilan terhadap penduduk asal" }, correct: true },
    ],
    explanation: {
      en: "The Charter of Justice established uniform courts in Penang, Melaka, and Singapore to protect residents from oppression and injustice.",
      ms: "Charter of Justice diperkenalkan untuk melindungi penduduk asal daripada penindasan dan ketidakadilan (T5 m.s. 24).",
    },
  },
  {
    id: "sej-2024-k1-24",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q24",
    question: {
      en: "Why was the 1957 Federal Constitution amended in 1963?",
      ms: "Pada tahun 1963, Perlembagaan Persekutuan Tanah Melayu telah dipinda. Mengapakah pindaan tersebut dilakukan?",
    },
    options: [
      { id: "a", text: { en: "Lifting of the Emergency", ms: "Pemansuhan darurat" }, correct: false },
      { id: "b", text: { en: "Separation of Singapore", ms: "Pemisahan Singapura" }, correct: false },
      { id: "c", text: { en: "Dissolution of Parliament", ms: "Pembubaran Parlimen" }, correct: false },
      { id: "d", text: { en: "Formation of Malaysia (integrating Sabah, Sarawak & Singapore)", ms: "Pembentukan Malaysia" }, correct: true },
    ],
    explanation: {
      en: "The 1963 Amendment added clauses for Malaysia's formation, including the High Court of Borneo and the office of Yang di-Pertua Negeri.",
      ms: "Pindaan 1963 dibuat selepas pembentukan Malaysia termasuk pembentukan Mahkamah Tinggi Borneo dan jawatan Yang di-Pertua Negeri (T5 m.s. 30).",
    },
  },
  {
    id: "sej-2024-k1-25",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q25",
    question: {
      en: "Which statement relates to Malaysia's Parliamentary Democracy since independence?",
      ms: "Apakah perkara yang berkaitan dengan sistem Demokrasi Berparlimen yang diamalkan oleh Malaysia sejak merdeka?",
    },
    options: [
      { id: "a", text: { en: "Constitution, elections, fundamental liberties & separation of powers are enshrined", ms: "Perlembagaan, pilihan raya, kebebasan asasi dan pembahagian kuasa diperuntukkan" }, correct: true },
      { id: "b", text: { en: "Absolute monarchy rules administration", ms: "Pentadbiran dikuasai monarki berkuasa mutlak" }, correct: false },
      { id: "c", text: { en: "Judiciary passes parliamentary bills", ms: "Badan kehakiman menggubal undang-undang" }, correct: false },
      { id: "d", text: { en: "Only ministers vote in elections", ms: "Hanya menteri terlibat dalam pilihan raya" }, correct: false },
    ],
    explanation: {
      en: "Parliamentary Democracy guarantees free elections where eligible citizens mandate elected representatives under the Federal Constitution.",
      ms: "Ciri demokrasi seperti pilihan raya, kebebasan asasi dan pembahagian kuasa dinyatakan jelas dalam Perlembagaan Persekutuan (T5 m.s. 50).",
    },
  },
  {
    id: "sej-2024-k1-26",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q26",
    question: {
      en: "Why did the British unite Selangor, Pahang, Perak, and Negeri Sembilan into the Federated Malay States (NNMB) in 1896?",
      ms: "Mengapakah British menyatukan Selangor, Pahang, Perak dan Negeri Sembilan dalam sebuah Persekutuan (NNMB)?",
    },
    options: [
      { id: "a", text: { en: "Increase tax collection only", ms: "Meningkatkan kutipan cukai" }, correct: false },
      { id: "b", text: { en: "Strengthen Sultans' powers", ms: "Memperkukuh kuasa sultan" }, correct: false },
      { id: "c", text: { en: "Streamline and facilitate British administration", ms: "Memudahkan pentadbiran British" }, correct: true },
      { id: "d", text: { en: "Control merchants", ms: "Mengawal kaum dagang" }, correct: false },
    ],
    explanation: {
      en: "The 1895 Federation Treaty united the four states as NNMB under a Resident-General to centralise and simplify British administration.",
      ms: "Gabungan NNMB pada 1896 memudahkan British menguruskan pentadbiran di keempat-empat negeri (T5 m.s. 66).",
    },
  },
  {
    id: "sej-2024-k1-27",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q27",
    question: {
      en: "Which additional power is granted under the State List specifically for Sabah and Sarawak?",
      ms: "Perlembagaan Persekutuan memberikan kuasa tambahan di bawah Senarai Negeri kepada Sarawak dan Sabah. Apakah kuasa tambahan tersebut?",
    },
    options: [
      { id: "a", text: { en: "Defence", ms: "Pertahanan" }, correct: false },
      { id: "b", text: { en: "Citizenship rights", ms: "Hak kewarganegaraan" }, correct: false },
      { id: "c", text: { en: "Federal taxes", ms: "Cukai persekutuan" }, correct: false },
      { id: "d", text: { en: "Native Courts (Mahkamah Anak Negeri) & native customary law", ms: "Mahkamah Anak Negeri serta undang-undang adat anak negeri" }, correct: true },
    ],
    explanation: {
      en: "Additional State List items for Sabah & Sarawak include Native Law & Custom, Native Courts, and railways in Sabah.",
      ms: "Tambahan Senarai Negeri bagi Sarawak dan Sabah termasuk Undang-undang adat anak negeri, Mahkamah Anak Negeri dan kereta api di Sabah (T5 m.s. 70).",
    },
  },
  {
    id: "sej-2024-k1-28",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q28",
    question: {
      en: "The Yang di-Pertuan Agong exercises powers across three branches: Executive, [X], and Judiciary. What power belongs to legislative branch [X]?",
      ms: "Kuasa Yang di-Pertuan Agong meliputi Eksekutif, [X], dan Kehakiman. Apakah bidang kuasa bagi [X] (Perundangan)?",
    },
    options: [
      { id: "a", text: { en: "Proclaiming a state of emergency / summoning Parliament / assenting to Bills", ms: "Membuat pengisytiharan darurat / memanggil Parlimen / memperkenan Rang Undang-Undang" }, correct: true },
      { id: "b", text: { en: "Granting court pardons", ms: "Mempunyai kuasa pengampunan" }, correct: false },
      { id: "c", text: { en: "Changing state borders alone", ms: "Memperkenan perubahan sempadan negeri" }, correct: false },
      { id: "d", text: { en: "Appointing Cabinet Ministers", ms: "Melantik menteri dalam pentadbiran" }, correct: false },
    ],
    explanation: {
      en: "In the Legislature (Perundangan), the YDPA summons/dissolves Parliament, assents to Bills, and proclaims emergencies (while pardons = Judiciary, appointing Ministers = Executive).",
      ms: "Dalam kuasa Perundangan, YDPA berkuasa memanggil Parlimen bersidang, memperkenan Rang Undang-Undang dan mengisytihar darurat (T5 m.s. 48–49).",
    },
  },
  {
    id: "sej-2024-k1-29",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q29",
    question: {
      en: "Why was the formation of Malaysia postponed from 31 August 1963 to 16 September 1963?",
      ms: "Mengapakah pembentukan Malaysia ditunda dari 31 Ogos 1963 ke 16 September 1963?",
    },
    options: [
      { id: "a", text: { en: "Military invasion from neighbours", ms: "Serangan ketenteraan negara jiran" }, correct: false },
      { id: "b", text: { en: "Trade embargo by other countries", ms: "Sekatan perdagangan oleh negara lain" }, correct: false },
      { id: "c", text: { en: "North Kalimantan National Army attack", ms: "Serangan Tentera Nasional Kalimantan Utara" }, correct: false },
      { id: "d", text: { en: "Awaiting the United Nations Malaysia Mission (UNMM) report verifying Sabah & Sarawak support", ms: "Menunggu laporan tinjauan Pertubuhan Bangsa-Bangsa Bersatu (UNMM)" }, correct: true },
    ],
    explanation: {
      en: "Following objections from Indonesia & Philippines, UN Secretary-General U Thant sent UNMM (led by Laurence Michelmore), whose favourable report was completed on 14 September 1963.",
      ms: "Penangguhan dibuat kerana menunggu laporan misi PBB (UNMM) yang meninjau pandangan rakyat Sabah dan Sarawak hingga siap pada 14 September 1963 (T5 m.s. 104).",
    },
  },
  {
    id: "sej-2024-k1-30",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q30",
    question: {
      en: "What key factor ensured the success of Malaysia's independence and formation?",
      ms: "Apakah faktor yang menjayakan kemerdekaan dan pembentukan Malaysia?",
    },
    options: [
      { id: "a", text: { en: "Multi-ethnic population", ms: "Penduduk terdiri daripada pelbagai bangsa" }, correct: false },
      { id: "b", text: { en: "Pressure from radical factions", ms: "Desakan daripada kumpulan radikal" }, correct: false },
      { id: "c", text: { en: "Practising tolerance, negotiation, and cooperation across leaders and citizens", ms: "Semangat toleransi dan muafakat menjadi amalan" }, correct: true },
      { id: "d", text: { en: "Leaders protecting only their own race", ms: "Pemimpin menjaga kepentingan kaum masing-masing" }, correct: false },
    ],
    explanation: {
      en: "Mutual tolerance and consensus between leaders and communities achieved peaceful independence and Malaysia's formation.",
      ms: "Sikap toleransi dan kerjasama antara pemimpin serta rakyat menjamin kejayaan kemerdekaan dan pembentukan Malaysia (T5 m.s. 102).",
    },
  },
  {
    id: "sej-2024-k1-31",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q31",
    question: {
      en: "Why did the Third General Election trigger the 13 May 1969 racial riots?",
      ms: "Mengapakah Pilihan Raya Umum Ketiga menjadi pencetus berlakunya peristiwa rusuhan kaum pada 13 Mei 1969?",
    },
    options: [
      { id: "a", text: { en: "Credibility of candidates questioned", ms: "Kewibawaan calon pilihan raya dipertikai" }, correct: false },
      { id: "b", text: { en: "Campaigns exploited racial and religious sensitivities plus uncontrolled victory processions", ms: "Kempen melibatkan isu sensitiviti kaum dan perarakan kemenangan tidak terkawal" }, correct: true },
      { id: "c", text: { en: "Unfair election count", ms: "Keputusan pemilihan tidak adil" }, correct: false },
      { id: "d", text: { en: "Foreign political crisis", ms: "Keadaan politik negara asing" }, correct: false },
    ],
    explanation: {
      en: "Exploitation of racial/religious sensitivities during campaigning followed by provocative victory parades ignited tensions on 13 May 1969.",
      ms: "Parti politik mengeksploitasi sentimen perkauman semasa berkempen dan perarakan kemenangan yang tidak terkawal menimbulkan kekacauan (T5 m.s. 129).",
    },
  },
  {
    id: "sej-2024-k1-32",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q32",
    question: {
      en: "How did MAGERAN curb fake news after 13 May 1969? (I: Temporarily suspend newspaper publications, II: Control local journalists, III: Restructure Information Dept, IV: Enforce Sedition Act 1948)",
      ms: "Bagaimanakah kerajaan (MAGERAN) mengatasi penyebaran berita palsu? (I: Gantung penerbitan akhbar, II: Kawal penulisan wartawan, III: Rombak Jabatan Penerangan, IV: Kuatkuasa Akta Hasutan 1948)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: true },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "MAGERAN temporarily suspended newspapers until order returned, enforced the Sedition Act 1948, and filtered fake news via Jabatan Penerangan.",
      ms: "MAGERAN menggantung sementara penerbitan akhbar dan menguatkuasakan Akta Hasutan 1948 (T5 m.s. 130).",
    },
  },
  {
    id: "sej-2024-k1-33",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q33",
    question: {
      en: "How were the goals of the National Culture Policy (Dasar Kebudayaan Kebangsaan) implemented?",
      ms: "Bagaimanakah matlamat Dasar Kebudayaan Kebangsaan (mengukuhkan perpaduan dan identiti) boleh dicapai?",
    },
    options: [
      { id: "a", text: { en: "Encouraging intermarriage", ms: "Menggalakkan perkahwinan campur" }, correct: false },
      { id: "b", text: { en: "Forming racial diversity congresses", ms: "Menubuhkan kongres kepelbagaian kaum" }, correct: false },
      { id: "c", text: { en: "Empowering foreign languages", ms: "Memperkasakan penggunaan bahasa asing" }, correct: false },
      { id: "d", text: { en: "Introducing the Citrawarna Malaysia programme uniting all communities", ms: "Memperkenalkan Program Citrawarna Kebangsaan" }, correct: true },
    ],
    explanation: {
      en: "Citrawarna Malaysia (since 1999) showcased Malaysia's diverse cultural dances, attire, and music across all races.",
      ms: "Program Citrawarna Malaysia menampilkan kepelbagaian budaya, pakaian dan tarian rakyat pelbagai kaum (T5 m.s. 153).",
    },
  },
  {
    id: "sej-2024-k1-34",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q34",
    question: {
      en: "What was the similarity between KBSR (1982) and KBSM (1988) curricula?",
      ms: "Apakah persamaan kandungan kurikulum KBSR (1982) dan KBSM (1988)?",
    },
    options: [
      { id: "a", text: { en: "Automatic promotion without exams", ms: "Kenaikan darjah secara automatik" }, correct: false },
      { id: "b", text: { en: "Emphasised skills, communication, humanities & holistic student development", ms: "Menekankan aktiviti kemahiran, komunikasi, kemanusiaan dan perkembangan diri" }, correct: true },
      { id: "c", text: { en: "Used foreign languages exclusively", ms: "Menggalakkan bahasa asing semata-mata" }, correct: false },
      { id: "d", text: { en: "Removed academic subjects", ms: "Menghapuskan aliran akademik" }, correct: false },
    ],
    explanation: {
      en: "Both KBSR and KBSM emphasised communication, humanities/environment, and individual skill development to produce balanced citizens.",
      ms: "Kedua-dua KBSR dan KBSM menekankan kemahiran komunikasi, kemanusiaan serta perkembangan diri individu (T5 m.s. 146).",
    },
  },
  {
    id: "sej-2024-k1-35",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q35",
    question: {
      en: "Why were the Second (1971–1975) and Third Malaysia Plans (1976–1980) introduced under the New Economic Policy (DEB)?",
      ms: "Mengapakah Rancangan Malaysia Kedua dan Ketiga di bawah Dasar Ekonomi Baru diperkenalkan?",
    },
    options: [
      { id: "a", text: { en: "To balance citizens' socio-economic wellbeing by eradicating poverty & restructuring society", ms: "Mengimbangi sosioekonomi rakyat (membasmi kemiskinan dan menyusun semula masyarakat)" }, correct: true },
      { id: "b", text: { en: "To strengthen regional security", ms: "Mengukuhkan keamanan serantau" }, correct: false },
      { id: "c", text: { en: "To exploit local timber only", ms: "Memanfaatkan sumber tempatan sahaja" }, correct: false },
      { id: "d", text: { en: "To streamline civil service hours", ms: "Melancarkan pentadbiran negara" }, correct: false },
    ],
    explanation: {
      en: "RMK-2 and RMK-3 executed DEB's two-pronged goals: poverty eradication across all races and social restructuring to achieve socio-economic balance.",
      ms: "Matlamat DEB melalui RMK-2 dan RMK-3 adalah membasmi kemiskinan serta menyusun semula masyarakat bagi menyeimbangkan sosioekonomi rakyat (T5 m.s. 167).",
    },
  },
  {
    id: "sej-2024-k1-36",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q36",
    question: {
      en: "What was the goal of the Privatisation Policy (Dasar Penswastaan) launched in March 1983?",
      ms: "Apakah matlamat Dasar Penswastaan yang dilancarkan dalam Rancangan Malaysia Keempat pada bulan Mac 1983?",
    },
    options: [
      { id: "a", text: { en: "Expanding agricultural land opening", ms: "Memperhebat pembukaan tanah" }, correct: false },
      { id: "b", text: { en: "Increasing physical sports facilities", ms: "Meningkatkan kemudahan fizikal" }, correct: false },
      { id: "c", text: { en: "Improving service/product quality & productivity through private sector capital", ms: "Meningkatkan kualiti perkhidmatan dan produktiviti" }, correct: true },
      { id: "d", text: { en: "Redistributing property across states", ms: "Mengimbangi pemilikan harta antara kaum" }, correct: false },
    ],
    explanation: {
      en: "Launched by Tun Dr. Mahathir Mohamad in 1983, Privatisation raised productivity and service quality while accelerating growth via private capital.",
      ms: "Dasar Penswastaan bertujuan meningkatkan produktiviti serta kualiti perkhidmatan melalui pelaburan sektor swasta (T5 m.s. 178).",
    },
  },
  {
    id: "sej-2024-k1-37",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q37",
    question: {
      en: "How did regional development agencies KEJORA, KETENGAH, and DARA operate?",
      ms: "Bagaimanakah agensi KEJORA, KETENGAH dan DARA berperanan memajukan ekonomi luar bandar?",
    },
    options: [
      { id: "a", text: { en: "Upgrading urban housing estates", ms: "Membaikpulih penempatan tersusun" }, correct: false },
      { id: "b", text: { en: "Opening land to expand commercial rubber and oil palm plantations", ms: "Memperluas tanaman komersial (getah dan kelapa sawit)" }, correct: true },
      { id: "c", text: { en: "Establishing financial banks", ms: "Menubuhkan institusi kewangan" }, correct: false },
      { id: "d", text: { en: "Providing cash handouts only", ms: "Memberi bantuan dana semata-mata" }, correct: false },
    ],
    explanation: {
      en: "KEJORA, KETENGAH, and DARA opened regional land schemes specifically for commercial rubber and palm oil agriculture.",
      ms: "Program pembangunan wilayah membuka tanah untuk memperluas tanaman komersial getah dan kelapa sawit (T5 m.s. 171).",
    },
  },
  {
    id: "sej-2024-k1-38",
    type: "KBAT",
    yearTag: "SPM 2024 K1 • Q38",
    question: {
      en: "Malaysia actively voiced support for Palestine and helped mediate the Iran-Iraq conflict via OIC. What is the impact on Malaysia?",
      ms: "Malaysia menyuarakan pandangan tentang isu pencerobohan di Palestin dan konflik Iran-Iraq melalui OIC. Apakah kesan tindakan tersebut terhadap negara kita?",
    },
    options: [
      { id: "a", text: { en: "Enhances Malaysia's international standing and image", ms: "Menaikkan imej dan maruah negara di mata dunia" }, correct: true },
      { id: "b", text: { en: "Receives direct foreign military aid", ms: "Mendapat bantuan pertahanan" }, correct: false },
      { id: "c", text: { en: "Avoids all global trade competition", ms: "Mengelakkan persaingan kuasa" }, correct: false },
      { id: "d", text: { en: "Expands territorial waters", ms: "Meluaskan sempadan perairan" }, correct: false },
    ],
    explanation: {
      en: "Malaysia's principled diplomatic stance on humanitarian and Islamic solidarity issues earned deep respect across the OIC and globally.",
      ms: "Tindakan Malaysia memperjuangkan hak Palestin dan perdamaian melalui OIC dipandang tinggi oleh masyarakat antarabangsa (T5 m.s. 216).",
    },
  },
  {
    id: "sej-2024-k1-39",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q39",
    question: {
      en: "Malaysia maintains regional relations with neighbouring countries via Wisma Putra and ASEAN. What is the key benefit?",
      ms: "Malaysia menjalin hubungan serantau dengan beberapa buah negara. Apakah kesan hubungan tersebut?",
    },
    options: [
      { id: "a", text: { en: "Increased uncontrolled migration", ms: "Kemasukan imigran bertambah" }, correct: false },
      { id: "b", text: { en: "Shared domestic oil reserves", ms: "Hasil bumi dikongsi bersama" }, correct: false },
      { id: "c", text: { en: "Expanded administrative borders", ms: "Wilayah pentadbiran meluas" }, correct: false },
      { id: "d", text: { en: "National sovereignty and mutual regional stability are guaranteed", ms: "Kedaulatan dan kepentingan negara terjamin" }, correct: true },
    ],
    explanation: {
      en: "Active regional diplomacy safeguards Malaysia's sovereignty while delivering economic, social, and security benefits.",
      ms: "Pelibatan Malaysia melalui Wisma Putra dalam pertubuhan serantau mengekalkan kedaulatan dan faedah ekonomi-sosial negara (T5 m.s. 217).",
    },
  },
  {
    id: "sej-2024-k1-40",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q40",
    question: {
      en: "Which global issue was discussed at the 1992 Earth Summit in Rio de Janeiro, Brazil (attended by Malaysia)?",
      ms: "Apakah isu yang dibincangkan dalam Sidang Kemuncak Bumi di Rio de Janeiro, Brazil pada tahun 1992?",
    },
    options: [
      { id: "a", text: { en: "Racial polarisation", ms: "Polarisasi kaum" }, correct: false },
      { id: "b", text: { en: "Population density", ms: "Kepadatan penduduk" }, correct: false },
      { id: "c", text: { en: "Freshwater shortage only", ms: "Kekurangan bekalan air" }, correct: false },
      { id: "d", text: { en: "Environmental pollution and conservation", ms: "Pencemaran dan pemuliharaan alam sekitar" }, correct: true },
    ],
    explanation: {
      en: "The 1992 UN Earth Summit focused on environmental pollution, biodiversity conservation, and sustainable development.",
      ms: "Sidang Kemuncak Bumi di Rio membincangkan isu pencemaran dan pemuliharaan alam sekitar global (T5 m.s. 239).",
    },
  },
];

export const SEJARAH_2024_K2_SECTIONS: Paper2SectionQuestion[] = [
  {
    id: "sej-2024-k2-q1",
    section: "A",
    questionNumber: 1,
    totalMarks: 10,
    stem: {
      en: "Emergence of nationalist consciousness in early 20th-century Malaya, Asia, and the West.",
      ms: "Kemunculan kesedaran nasionalisme pada awal abad ke-20 di Tanah Melayu.",
    },
    parts: [
      {
        label: "(a) [2m]",
        prompt: {
          en: "State two factors behind the emergence of nationalism in Malaya in the early 20th century.",
          ms: "Nyatakan dua faktor kemunculan gerakan nasionalisme di negara kita pada awal abad ke-20.",
        },
        answer: {
          en: "Role of religion, creative writing, print media, education system, intellectuals, foreign/regional influence.",
          ms: "Peranan agama, penulisan kreatif, media cetak, sistem pendidikan, kemunculan golongan intelektual, pengaruh luar & serantau.",
        },
        marks: 2,
      },
      {
        label: "(b) [4m]",
        prompt: {
          en: "Explain those factors in detail.",
          ms: "Jelaskan faktor-faktor kemunculan gerakan nasionalisme di 1(a).",
        },
        answer: {
          en: "Students in Egypt exposed to Islah (Sayyid Jamal al-Din al-Afghani/Abduh); Newspapers like Al-Imam & Fajar Sarawak spread ideas; MCKK & SITC trained intellectuals like Syed Sheikh al-Hadi & Ibrahim Yaakob.",
          ms: "Pelajar di Mesir terdedah gerakan Islah; akhbar Al-Imam & Fajar Sarawak menyebar idea pembaharuan; SITC & MCKK melahirkan intelektual; kejayaan Jepun & Jose Rizal/Soekarno memberi inspirasi.",
        },
        marks: 4,
      },
      {
        label: "(c) [4m KBAT]",
        prompt: {
          en: "Why is patriotism important for the younger generation?",
          ms: "Mengapakah semangat cinta akan negara penting kepada generasi muda?",
        },
        answer: {
          en: "Youth are future leaders, possess creative/innovative ideas, act as catalysts for development, and defend national sovereignty.",
          ms: "Generasi muda ialah bakal pemimpin negara, memiliki idea bernas/inovatif, pemangkin kemajuan serta pembela tanah air.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "sej-2024-k2-q2",
    section: "A",
    questionNumber: 2,
    totalMarks: 10,
    stem: {
      en: "SBUB handed over Sabah to the British via agreement signed on 26 June 1946; plus modern Sulu claim context.",
      ms: "Syarikat Borneo Utara British (SBUB) menyerahkan Sabah kepada British pada 26 Jun 1946 serta isu tuntutan Sulu.",
    },
    parts: [
      {
        label: "(a) [2m]",
        prompt: {
          en: "State two reasons Sabah was ceded to Britain.",
          ms: "Nyatakan dua sebab Sabah diserahkan kepada British.",
        },
        answer: {
          en: "British strategic/raw material interests, SBUB financial difficulties/lack of funds, high cost of post-war infrastructure reconstruction.",
          ms: "Memenuhi kepentingan British (bahan mentah & pasaran), masalah kewangan SBUB, dan kos pemulihan prasarana yang besar.",
        },
        marks: 2,
      },
      {
        label: "(b) [4m]",
        prompt: {
          en: "Explain the local reaction in Sabah toward the cession.",
          ms: "Jelaskan reaksi penduduk tempatan terhadap penyerahan tersebut.",
        },
        answer: {
          en: "Little open opposition because diverse ethnic groups struggled to unite, lacked Western administrative experience, British suppressed associations and transferred leaders like Tengku Noordin/Zakaria Gunn.",
          ms: "Tidak mendapat tentangan hebat kerana kepelbagaian etnik sukar bersatu, British menindas persatuan dan memindahkan tokoh ke bandar lain.",
        },
        marks: 4,
      },
      {
        label: "(c) [4m KBAT]",
        prompt: {
          en: "Comment on Malaysia's pledge to defend Sabah's dignity and sovereignty against Sulu claims.",
          ms: "Ulasan tentang jaminan kerajaan mempertahankan maruah dan kedaulatan Sabah daripada tuntutan Sulu.",
        },
        answer: {
          en: "Strengthen defence systems & modernise military assets, citizens unite to protect peace and share security info with leaders.",
          ms: "Memperkukuh pertahanan, memodenkan aset ketenteraan, rakyat bersatu padu menjaga keamanan dan mempertahankan kedaulatan negara.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "sej-2024-k2-q3",
    section: "A",
    questionNumber: 3,
    totalMarks: 10,
    stem: {
      en: "Three tiers of administration in Malaysia: Federal Government, State Government, Local Government.",
      ms: "Tiga peringkat pentadbiran di Malaysia: Kerajaan Persekutuan, Kerajaan Negeri dan Kerajaan Tempatan.",
    },
    parts: [
      {
        label: "(a)-(b) [6m]",
        prompt: {
          en: "List 3 Federal Government powers and explain why power division exists.",
          ms: "Senaraikan tiga bidang kuasa Kerajaan Persekutuan dan jelaskan kepentingan pembahagian kuasa.",
        },
        answer: {
          en: "Powers: Foreign affairs, Defence, Internal security, Finance, Education, Health • Reasons: Smooth administration, avoid federal-state disputes, ensure national stability.",
          ms: "Kuasa: Hal ehwal luar, Pertahanan, Keselamatan dalam negeri, Kewangan, Pelajaran • Kepentingan: Melicinkan pentadbiran, elak konflik, menjamin kestabilan.",
        },
        marks: 6,
      },
      {
        label: "(c) [4m]",
        prompt: {
          en: "Prove how Local Government (PBT) determines citizens' wellbeing.",
          ms: "Buktikan peranan Kerajaan Tempatan dalam menentukan kesejahteraan rakyat.",
        },
        answer: {
          en: "Provides waste/cleaning services, business licenses, public housing, sports/recreation facilities, road & drainage maintenance, and public health.",
          ms: "Menyediakan perkhidmatan pembersihan, lesen penjaja, perumahan awam, kemudahan sukan, menyelenggara jalan/saliran dan menjaga kesihatan awam.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "sej-2024-k2-q4",
    section: "A",
    questionNumber: 4,
    totalMarks: 10,
    stem: {
      en: "Communist security threats (1974 Utusan Malaysia clipping: KPN Tan Sri Abdul Rahman Hashim assassinated).",
      ms: "Keratan akhbar Utusan Malaysia (8 Jun 1974) mengenai ancaman keselamatan komunis di Semenanjung Malaysia.",
    },
    parts: [
      {
        label: "(a)-(b) [6m]",
        prompt: {
          en: "Why did communists carry out attacks and how did the government counter them?",
          ms: "Mengapakah komunis bertindak sedemikian dan bagaimanakah kerajaan mengatasinya?",
        },
        answer: {
          en: "Why: Destabilise nation, weaken confidence in government, spread communism • How: COIN (winning hearts & minds), Border Agreements with Thailand, Hatyai Peace Accord (2 Dec 1989) where PKM disbanded.",
          ms: "Sebab: Menggugat keamanan dan menubuhkan Republik Komunis • Langkah: Strategi COIN, Perjanjian Sempadan dengan Thailand & Perjanjian Hatyai 1989.",
        },
        marks: 6,
      },
      {
        label: "(c) [4m KBAT]",
        prompt: {
          en: "Explain why peace and racial harmony ensure prosperity of a developed nation.",
          ms: "Jelaskan kepentingan keamanan dan keharmonian kaum bagi menjamin kemakmuran negara maju.",
        },
        answer: {
          en: "Enables peaceful dialogue, win-win solutions, mutual respect, prevents conflict, and promotes cooperation for economic growth.",
          ms: "Mewujudkan situasi menang-menang, menghormati pendapat, masalah diselesaikan aman dan rakyat bekerjasama membangunkan ekonomi.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "sej-2024-k2-q5",
    section: "B",
    questionNumber: 5,
    totalMarks: 20,
    stem: {
      en: "World War II (1939–1945) in Europe involving Axis Powers and Allied Powers.",
      ms: "Perang Dunia Kedua (1939–1945) di Eropah melibatkan Kuasa Paksi dan Kuasa Bersekutu.",
    },
    parts: [
      {
        label: "(a) [6m]",
        prompt: {
          en: "Explain the factors causing World War II in Europe.",
          ms: "Jelaskan faktor tercetusnya Perang Dunia Kedua di Eropah.",
        },
        answer: {
          en: "1) Rise of new ideologies (Fascism in Italy under Mussolini; Nazism in Germany under Hitler) • 2) Dissatisfaction with Treaty of Versailles (unfair reparations, lost colonies) • 3) Failure of League of Nations to enforce disarmament.",
          ms: "F1 Kemunculan ideologi baharu (Fasisme Itali & Nazisme Jerman) • F2 Ketidakpuasan hati Perjanjian Versailles • F3 Kegagalan Liga Bangsa-Bangsa.",
        },
        marks: 6,
      },
      {
        label: "(b) [6m]",
        prompt: {
          en: "Discuss how Allied cooperation ended WWII in Europe.",
          ms: "Bincangkan kejayaan kerjasama pihak Bersekutu menamatkan Perang Dunia Kedua di Eropah.",
        },
        answer: {
          en: "Big Three leaders (Roosevelt, Churchill, Stalin) coordinated Land/Air/Sea under Supreme Commander; D-Day Normandy landing deceived German forces at Calais; Allies advanced from West while Russia pushed from East.",
          ms: "Kerjasama Kuasa Besar (AS, Britain, Rusia) merancang strategi ketenteraan bersama dan kejayaan Operasi D-Day di Normandy membebaskan Perancis dan Jerman.",
        },
        marks: 6,
      },
      {
        label: "(c) [8m KBAT]",
        prompt: {
          en: "Based on the war-destruction poster, give your message to world leaders to keep the world peaceful.",
          ms: "Beri mesej anda kepada pemimpin dunia supaya dunia aman dan selamat untuk didiami.",
        },
        answer: {
          en: "War destroys cities, kills innocents, displaces families; leaders must prioritise diplomacy/consensus, reject ego, and commit to lasting global peace.",
          ms: "Peperangan membawa kemusnahan dan kehilangan nyawa; pemimpin dunia mesti mencapai kata sepakat, buang sikap ego dan utamakan keamanan sejagat.",
        },
        marks: 8,
      },
    ],
  },
  {
    id: "sej-2024-k2-q7",
    section: "B",
    questionNumber: 7,
    totalMarks: 20,
    stem: {
      en: "Main features of the Federal Constitution (Traditional & Modern) and adherence to rule of law.",
      ms: "Ciri utama Perlembagaan Persekutuan (Tradisional & Moden) serta kepentingan mematuhi undang-undang.",
    },
    parts: [
      {
        label: "(a)(i)-(ii) [12m]",
        prompt: {
          en: "Explain the Traditional and Modern features of the Federal Constitution.",
          ms: "Jelaskan ciri Tradisional dan ciri Moden Perlembagaan Persekutuan.",
        },
        answer: {
          en: "Traditional: Malay Sultanate / YDPA, Islam as religion of Federation, Bahasa Melayu as national/official language, Malay & Bumiputera special position • Modern: Federal Government system, Parliamentary Democracy (elections & SPR), Common Citizenship.",
          ms: "Tradisional: Pemerintahan beraja (YDPA & Sultan), Agama Islam, Bahasa Melayu & Kedudukan istimewa Melayu/bumiputera • Moden: Kerajaan Persekutuan, Demokrasi Berparlimen & Kewarganegaraan.",
        },
        marks: 12,
      },
      {
        label: "(b) [8m KBAT]",
        prompt: {
          en: "Comment on the excerpt warning that disobeying laws causes chaos and threatens democracy.",
          ms: "Berikan ulasan anda tentang kepentingan mematuhi undang-undang dan peraturan dalam negara demokrasi.",
        },
        answer: {
          en: "Lawlessness triggers chaos and destabilises security; obeying laws ensures smooth administration, preserves sovereignty from foreign meddling, and protects citizens, rulers, and government.",
          ms: "Ketidakpatuhan undang-undang menggugat keselamatan dan menyukarkan pemulihan; kepatuhan memastikan pentadbiran lancar, kedaulatan terpelihara dan rakyat dilindungi.",
        },
        marks: 8,
      },
    ],
  },
  {
    id: "sej-2024-k2-q9",
    section: "B",
    questionNumber: 9,
    totalMarks: 20,
    stem: {
      en: "Malaysia's Foreign Policy goals, formulation factors, and humanitarian aid (42 tonnes to Syria).",
      ms: "Matlamat, faktor penggubalan Dasar Luar Malaysia dan bantuan kemanusiaan Malaysia ke Syria (42 tan).",
    },
    parts: [
      {
        label: "(a)-(b) [12m]",
        prompt: {
          en: "Explain the goals and factors shaping Malaysia's Foreign Policy.",
          ms: "Jelaskan matlamat dan faktor penggubalan Dasar Luar Malaysia.",
        },
        answer: {
          en: "Goals: Defend independence/sovereignty, protect national interests, foster goodwill • Factors: Historical/cultural ties, national interest, leadership wisdom (1970s shift to non-aligned/ZOPFAN), strategic geography, economic trade, demographic diversity, religious solidarity (OIC).",
          ms: "Matlamat: Mempertahankan kedaulatan & kepentingan nasional • Faktor: Ikatan sejarah/budaya, keperluan nasional, kebijaksanaan pemimpin, persekitaran luar, geografi strategik, kepentingan ekonomi & keagamaan.",
        },
        marks: 12,
      },
      {
        label: "(c) [8m KBAT]",
        prompt: {
          en: "Explain the excerpt on 42 tonnes of humanitarian aid to Syria and the importance of harmonious international relations.",
          ms: "Huraikan maklumat petikan bantuan 42 tan ke Syria dan kepentingan mewujudkan hubungan harmoni dengan negara lain.",
        },
        answer: {
          en: "42 tonnes of food, baby supplies, medicine, generators from Malaysians via agencies & NGOs show compassion; harmonious foreign ties preserve stability, boost cooperation/diplomacy, and raise Malaysia's global image.",
          ms: "42 tan bantuan makanan/ubat/generator membuktikan keprihatinan rakyat dan kerjasama NGO-kerajaan; hubungan harmoni menjamin kestabilan, kerjasama diplomatik dan menaikkan imej negara.",
        },
        marks: 8,
      },
    ],
  },
];

export function getSejarah2024K2QuizItems(): QuizItem[] {
  return SEJARAH_2024_K2_SECTIONS.map((sec) => ({
    id: `${sec.id}-typed`,
    type: "KBAT",
    inputMode: "typed",
    yearTag: `SPM 2024 K2 • Q${sec.questionNumber} [${sec.totalMarks}m]`,
    question: {
      en: `[Kertas 2 Section ${sec.section} Q${sec.questionNumber}] ${sec.stem.en} — ${sec.parts[0].prompt.en}`,
      ms: `[Kertas 2 Bahagian ${sec.section} S${sec.questionNumber}] ${sec.stem.ms} — ${sec.parts[0].prompt.ms}`,
    },
    options: [],
    correctKeywords: ["peranan", "faktor", "kedaulatan", "sabah", "persekutuan", "komunis", "perang", "perlembagaan", "dasar", "role", "federal", "sovereignty", "war", "law"],
    sampleAnswer: sec.parts[0].answer,
    explanation: {
      en: sec.parts.map((p) => `${p.label}: ${p.answer.en}`).join(" | "),
      ms: sec.parts.map((p) => `${p.label}: ${p.answer.ms}`).join(" | "),
    },
  }));
}
