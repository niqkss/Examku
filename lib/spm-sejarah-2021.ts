import type { QuizItem } from "@/components/spm-quiz-runner";

import type { SpmQuestion } from "./spm-data";
import type { Paper2SectionQuestion } from "./spm-physics-2024";

export const SEJARAH_2021_K1_QUESTIONS: SpmQuestion[] = [
  {
    id: "sej-2021-k1-1",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q1",
    question: {
      en: "In traditional Malay politics, what determined a ruler's power and influence over a territory?",
      ms: "Dalam politik Melayu tradisional, kuasa dan pengaruh seorang raja terhadap sesebuah wilayah ditentukan berdasarkan",
    },
    options: [
      { id: "a", text: { en: "Cultural similarity", ms: "Persamaan budaya" }, correct: false },
      { id: "b", text: { en: "Loyalty of the subjects", ms: "Kesetiaan rakyat" }, correct: true },
      { id: "c", text: { en: "Economic activity", ms: "Kegiatan ekonomi" }, correct: false },
      { id: "d", text: { en: "Principles of belief", ms: "Prinsip kepercayaan" }, correct: false },
    ],
    explanation: {
      en: "In traditional Malay kingdoms, a ruler's authority over a wilayah was anchored in the loyalty of the subjects (kesetiaan rakyat).",
      ms: "Kuasa dan pengaruh raja dalam politik Melayu tradisional ditentukan berdasarkan kesetiaan rakyat (T4 m.s. 4).",
    },
  },
  {
    id: "sej-2021-k1-2",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q2",
    question: {
      en: "Where did the Melaka Malay Sultanate obtain its revenue? (I: Trade, II: Tribute payments, III: Agriculture, IV: Serah system)",
      ms: "Sumber pendapatan dan kewangan Kesultanan Melayu Melaka diperoleh daripada (I: Kegiatan perdagangan, II: Pembayaran ufti, III: Aktiviti pertanian, IV: Sistem serah)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: true },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Melaka's treasury depended on port trade duties (perdagangan) and tribute (ufti) from vassal states.",
      ms: "Sumber kewangan Melaka datang daripada kegiatan perdagangan serta pembayaran ufti wilayah naungan.",
    },
  },
  {
    id: "sej-2021-k1-3",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q3",
    question: {
      en: "Raden Adjeng Kartini wrote 'Hilang Gelap Terbitlah Gelap' and 'Penulisan Seorang Puteri Jawa'. Both works highlight:",
      ms: "Raden Adjeng Kartini telah menulis dua buah karya iaitu Hilang Gelap Terbitlah Gelap dan Penulisan Seorang Puteri Jawa. Kedua-dua karya tersebut menyentuh tentang",
    },
    options: [
      { id: "a", text: { en: "Rapid economic growth", ms: "Kepesatan kegiatan ekonomi" }, correct: false },
      { id: "b", text: { en: "Weakness of the administrative system", ms: "Kelemahan sistem pentadbiran" }, correct: false },
      { id: "c", text: { en: "Threats by immigrants", ms: "Ancaman oleh kaum imigran" }, correct: false },
      { id: "d", text: { en: "Oppression against the people", ms: "Penindasan terhadap rakyat" }, correct: true },
    ],
    explanation: {
      en: "Kartini's letters exposed the oppression and backwardness experienced by indigenous Javanese under Dutch colonial rule.",
      ms: "Karya Raden Adjeng Kartini mendedahkan kemunduran dan penindasan terhadap rakyat peribumi oleh penjajah Belanda.",
    },
  },
  {
    id: "sej-2021-k1-4",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q4",
    question: {
      en: "How did colonial education systems spark nationalism in Southeast Asia?",
      ms: "Sistem pendidikan pada zaman penjajah telah membangkitkan semangat nasionalisme di Asia Tenggara. Mengapakah keadaan tersebut berlaku?",
    },
    options: [
      { id: "a", text: { en: "Uncontrolled influx of immigrants", ms: "Kemasukan kaum imigran tidak terkawal" }, correct: false },
      { id: "b", text: { en: "Emergence of many intellectuals", ms: "Kemunculan ramai golongan intelek" }, correct: true },
      { id: "c", text: { en: "Existence of aristocrats", ms: "Kewujudan golongan bangsawan" }, correct: false },
      { id: "d", text: { en: "Diverse subject syllabi", ms: "Kepelbagaian sukatan mata pelajaran" }, correct: false },
    ],
    explanation: {
      en: "Colonial schools produced educated local intellectuals who became leaders of nationalist movements.",
      ms: "Sistem pendidikan penjajah melahirkan golongan intelek tempatan yang memimpin gerakan nasionalisme.",
    },
  },
  {
    id: "sej-2021-k1-5",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q5",
    question: {
      en: "Why did the Chinese nationalist movement oppose the Manchu Dynasty?",
      ms: "Mengapakah gerakan nasionalisme di China menentang pemerintahan Dinasti Manchu?",
    },
    options: [
      { id: "a", text: { en: "Failed to block Western powers' entry", ms: "Gagal menghalang kemasukan kuasa Barat" }, correct: true },
      { id: "b", text: { en: "People burdened by high taxes", ms: "Rakyat dibebani cukai yang tinggi" }, correct: false },
      { id: "c", text: { en: "Hatred towards Mandarin elites", ms: "Membenci golongan Mandarin" }, correct: false },
      { id: "d", text: { en: "Spread of communism", ms: "Fahaman komunis berkembang" }, correct: false },
    ],
    explanation: {
      en: "The Manchu Dynasty was viewed as weak because it failed to stop Western imperialism and foreign encroachment in China.",
      ms: "Dinasti Manchu dianggap lemah kerana gagal menghalang kemasukan dan penguasaan kuasa Barat di China.",
    },
  },
  {
    id: "sej-2021-k1-6",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q6",
    question: {
      en: "In the Triple Entente (Pakatan Bertiga) during World War I: Britain, France, and X. What is X?",
      ms: "Berikut adalah negara yang terlibat dalam Pakatan Bertiga semasa Perang Dunia Pertama: Britain, Perancis, X. Apakah X?",
    },
    options: [
      { id: "a", text: { en: "Germany", ms: "Jerman" }, correct: false },
      { id: "b", text: { en: "Austria", ms: "Austria" }, correct: false },
      { id: "c", text: { en: "Hungary", ms: "Hungary" }, correct: false },
      { id: "d", text: { en: "Russia", ms: "Rusia" }, correct: true },
    ],
    explanation: {
      en: "The Triple Entente in WWI consisted of Britain, France, and Russia.",
      ms: "Pakatan Bertiga dalam Perang Dunia Pertama dianggotai oleh Britain, Perancis dan Rusia.",
    },
  },
  {
    id: "sej-2021-k1-7",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q7",
    question: {
      en: "To address economic depression in Malaya, Japan introduced: (I: Material Research Committee, II: Five-Year Production Plan, III: Young Leaders Training Institute, IV: Greater East Asia Co-Prosperity)",
      ms: "Bagi menangani kemelesetan ekonomi di Tanah Melayu, Jepun telah memperkenalkan (I: Jawatankuasa Penyelidikan Bahan, II: Rancangan Pengeluaran Lima Tahun, III: Institut Latihan Pemimpin Muda, IV: Rancangan Kesemakmuran Bersama Asia Timur)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: true },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Japan introduced Jawatankuasa Penyelidikan Bahan and Rancangan Pengeluaran Lima Tahun to manage shortages during its occupation.",
      ms: "Jepun memperkenalkan Jawatankuasa Penyelidikan Bahan dan Rancangan Pengeluaran Lima Tahun untuk menangani kemelesetan ekonomi.",
    },
  },
  {
    id: "sej-2021-k1-8",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q8",
    question: {
      en: "Japan attacked Western colonies in Asia during World War II. What action did Western powers take to halt Japan's advance?",
      ms: "Jepun menyerang tanah jajahan kuasa Barat di Asia dalam Perang Dunia Kedua. Apakah tindakan kuasa Barat untuk menghalang kemaraan Jepun?",
    },
    options: [
      { id: "a", text: { en: "Formed a regional organisation", ms: "Membentuk pertubuhan serantau" }, correct: false },
      { id: "b", text: { en: "Declared ZOPFAN", ms: "Mengisytiharkan ZOPFAN" }, correct: false },
      { id: "c", text: { en: "Freed the colonies", ms: "Membebaskan tanah jajahan" }, correct: false },
      { id: "d", text: { en: "Carried out atomic bomb attacks", ms: "Melakukan serangan bom atom" }, correct: true },
    ],
    explanation: {
      en: "The United States dropped atomic bombs on Hiroshima and Nagasaki in August 1945, forcing Japan's surrender.",
      ms: "Kuasa Barat (AS) menggugurkan bom atom di Hiroshima dan Nagasaki untuk menamatkan kemaraan dan perang Jepun.",
    },
  },
  {
    id: "sej-2021-k1-9",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q9",
    question: {
      en: "What was Rosli Dhoby's contribution to Sarawak?",
      ms: "Apakah jasa tokoh Rosli Dhoby terhadap Sarawak?",
    },
    options: [
      { id: "a", text: { en: "Opposed foreign colonial expansion", ms: "Menentang peluasan kuasa asing" }, correct: true },
      { id: "b", text: { en: "Advanced local children's education", ms: "Memajukan pendidikan anak tempatan" }, correct: false },
      { id: "c", text: { en: "Defended the monarchy", ms: "Mempertahan sistem pemerintahan beraja" }, correct: false },
      { id: "d", text: { en: "Blocked communist influence", ms: "Menghalang perkembangan pengaruh komunis" }, correct: false },
    ],
    explanation: {
      en: "Rosli Dhoby (Rukun 13) opposed British cession of Sarawak by assassinating British Governor Duncan Stewart in 1949.",
      ms: "Rosli Dhoby menentang penyerahan Sarawak kepada British dan merupakan pejuang antipenyerahan.",
    },
  },
  {
    id: "sej-2021-k1-10",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q10",
    question: {
      en: "Why has our country attracted foreigners from the 16th century until today? (I: Dense population, II: Strategic location, III: Diverse natural resources, IV: Abundant labour)",
      ms: "Mengapakah negara kita menjadi tumpuan orang asing sejak abad ke-16 sehingga masa ini? (I: Penduduk padat, II: Lokasi strategik, III: Sumber asli pelbagai, IV: Tenaga buruh banyak)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: true },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Malaysia's strategic maritime location and rich natural resources (tin, rubber, spices, petroleum) made it a magnet for foreign powers and investors.",
      ms: "Lokasi strategik di laluan perdagangan dan kekayaan sumber asli yang pelbagai menarik minat orang asing.",
    },
  },
  {
    id: "sej-2021-k1-11",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q11",
    question: {
      en: "The Federation of Malaya was formed in 1948. Why did the Malays NOT oppose its formation?",
      ms: "Persekutuan Tanah Melayu ditubuhkan pada tahun 1948. Mengapakah orang Melayu tidak menentang penubuhannya?",
    },
    options: [
      { id: "a", text: { en: "Traditional laws ended", ms: "Undang-undang tradisional tamat" }, correct: false },
      { id: "b", text: { en: "Powers of the Malay Rulers were restored", ms: "Kuasa Raja-raja Melayu dikembalikan" }, correct: true },
      { id: "c", text: { en: "Singapore was separated", ms: "Singapura dipisahkan dari Persekutuan" }, correct: false },
      { id: "d", text: { en: "Immigrants were denied citizenship", ms: "Kaum imigran tidak diberikan taraf warganegara" }, correct: false },
    ],
    explanation: {
      en: "PTM 1948 restored the sovereignty and powers of the Malay Rulers and tightened citizenship requirements.",
      ms: "PTM 1948 mengembalikan kedudukan dan kuasa Raja-raja Melayu serta mengetatkan syarat kewarganegaraan.",
    },
  },
  {
    id: "sej-2021-k1-12",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q12",
    question: {
      en: "On 1 February 1948, the Federation of Malaya was established. What was its impact on the Malay struggle?",
      ms: "1 Februari 1948: Persekutuan Tanah Melayu ditubuhkan. Apakah kesan peristiwa tersebut terhadap perjuangan orang Melayu?",
    },
    options: [
      { id: "a", text: { en: "Empowered to control administration", ms: "Berkuasa mengawal pentadbiran" }, correct: false },
      { id: "b", text: { en: "Political parties merged", ms: "Parti-parti politik digabungkan" }, correct: false },
      { id: "c", text: { en: "Citizenship rules eased", ms: "Syarat kerakyatan dipermudah" }, correct: false },
      { id: "d", text: { en: "Recognised as the indigenous people", ms: "Diiktiraf sebagai penduduk asal" }, correct: true },
    ],
    explanation: {
      en: "The 1948 Federation Agreement officially recognised Malays as the indigenous people (penduduk asal) with special status.",
      ms: "Perjanjian PTM 1948 mengiktiraf orang Melayu sebagai penduduk asal yang mempunyai kedudukan istimewa.",
    },
  },
  {
    id: "sej-2021-k1-13",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q13",
    question: {
      en: "How was communist ideology spread in Malaya? (I: Infiltrating organisations, II: Government-to-government ties, III: Trader interactions, IV: Opening Kuomintang branches)",
      ms: "Bagaimanakah ideologi komunis disebarkan di Tanah Melayu? (I: Menyusup masuk melalui pertubuhan, II: Melalui hubungan antara kerajaan, III: Interaksi antara kumpulan pedagang, IV: Pembukaan cawangan Parti Kuomintang)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: true },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Communism entered Malaya through infiltration of associations/trade unions and through Kuomintang (KMT) branches.",
      ms: "Ideologi komunis disebarkan dengan menyusup masuk ke dalam pertubuhan dan melalui pembukaan cawangan Parti Kuomintang.",
    },
  },
  {
    id: "sej-2021-k1-14",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q14",
    question: {
      en: "Communist terrorists destroyed rubber estates, disrupted mines, and sabotaged railway tracks. Why did they do this?",
      ms: "Pengganas komunis merosakkan ladang getah, mengganggu kerja di lombong dan merosakkan landasan kereta api. Mengapakah tindakan tersebut dilakukan?",
    },
    options: [
      { id: "a", text: { en: "Nationalise industries", ms: "Memiliknegarakan sektor perusahaan" }, correct: false },
      { id: "b", text: { en: "Restructure ownership", ms: "Menyusun semula sistem pemilikan" }, correct: false },
      { id: "c", text: { en: "Oppose forced labour", ms: "Menentang amalan buruh paksa" }, correct: false },
      { id: "d", text: { en: "Paralyse the British economy", ms: "Melumpuhkan ekonomi British" }, correct: true },
    ],
    explanation: {
      en: "PKM targeted rubber estates, tin mines, and railways to cripple British colonial economic revenue.",
      ms: "Tindakan keganasan tersebut bertujuan melumpuhkan ekonomi British di Tanah Melayu.",
    },
  },
  {
    id: "sej-2021-k1-15",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q15",
    question: {
      en: "What was the shared goal of Kesatuan Melayu Muda (1938) and Parti Kebangsaan Melayu Malaya (1945)?",
      ms: "Apakah persamaan matlamat perjuangan Kesatuan Melayu Muda (1938) dan Pertubuhan Kebangsaan Melayu Malaya (1945)?",
    },
    options: [
      { id: "a", text: { en: "Concept of 'Merdeka dengan Darah'", ms: "Konsep 'Merdeka dengan Darah'" }, correct: false },
      { id: "b", text: { en: "Independence via the Melayu Raya concept", ms: "Merdeka melalui konsep Melayu Raya" }, correct: true },
      { id: "c", text: { en: "Forming a multiracial party", ms: "Penubuhan sebuah parti politik pelbagai kaum" }, correct: false },
      { id: "d", text: { en: "Slogan 'Malaya Untuk Melayu'", ms: "Mengutamakan slogan Malaya Untuk Melayu" }, correct: false },
    ],
    explanation: {
      en: "Both KMM and PKMM championed independence by uniting Tanah Melayu with Indonesia under the Melayu Raya vision.",
      ms: "Kedua-dua KMM dan PKMM memperjuangkan kemerdekaan melalui gagasan Melayu Raya.",
    },
  },
  {
    id: "sej-2021-k1-16",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q16",
    question: {
      en: "Local residents were appointed as Members in the Member System (Sistem Ahli) in 1951. Why was this important?",
      ms: "Penduduk tempatan Tanah Melayu dilantik sebagai Ahli dalam Sistem Ahli pada tahun 1951. Mengapakah pelantikan tersebut penting terhadap Tanah Melayu?",
    },
    options: [
      { id: "a", text: { en: "Preserved traditional administration", ms: "Pengekalan sistem pentadbiran tradisional" }, correct: false },
      { id: "b", text: { en: "Preparation towards self-government", ms: "Persediaan ke arah berkerajaan sendiri" }, correct: true },
      { id: "c", text: { en: "Strengthened bumiputera power", ms: "Pengukuhan kuasa politik bumiputera" }, correct: false },
      { id: "d", text: { en: "Saved government spending", ms: "Penjimatan perbelanjaan kerajaan" }, correct: false },
    ],
    explanation: {
      en: "Sistem Ahli trained local leaders in ministerial portfolios as a stepping stone towards self-government.",
      ms: "Sistem Ahli menjadi latihan dan persediaan pemimpin tempatan ke arah berkerajaan sendiri.",
    },
  },
  {
    id: "sej-2021-k1-17",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q17",
    question: {
      en: "Dato' Onn bin Jaafar founded UMNO in 1946 and then the Independence of Malaya Party (IMP) in 1951. Why did he form IMP?",
      ms: "Mengapakah Dato' Onn menubuhkan Parti Kemerdekaan Malaya (IMP) pada tahun 1951 sedangkan sebelum itu beliau telah menubuhkan UMNO?",
    },
    options: [
      { id: "a", text: { en: "Prioritise inter-racial unity", ms: "Mengutamakan perpaduan antara kaum" }, correct: true },
      { id: "b", text: { en: "Yielded to British pressure", ms: "Menerima desakan daripada penjajah British" }, correct: false },
      { id: "c", text: { en: "Ensure election victory", ms: "Memastikan kemenangan dalam pilihan raya" }, correct: false },
      { id: "d", text: { en: "Strengthen Sistem Ahli", ms: "Memantapkan pengurusan dalam Sistem Ahli" }, correct: false },
    ],
    explanation: {
      en: "Dato' Onn formed IMP to open party membership to all races and promote national unity before independence.",
      ms: "Dato' Onn menubuhkan IMP untuk membuka keahlian kepada semua kaum demi perpaduan antara kaum.",
    },
  },
  {
    id: "sej-2021-k1-18",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q18",
    question: {
      en: "Pre-independence elections timeline: 1951 (George Town), 1952 (Kuala Lumpur), 1954 (State), 1955 (X). What is X?",
      ms: "Perkembangan pilihan raya sebelum merdeka: 1951 (George Town), 1952 (Kuala Lumpur), 1954 (Negeri), 1955 (X). Apakah X?",
    },
    options: [
      { id: "a", text: { en: "Melaka Municipal Council Election", ms: "Pilihan Raya Majlis Perbandaran Melaka" }, correct: false },
      { id: "b", text: { en: "Sabah Municipal Council Election", ms: "Pilihan Raya Majlis Perbandaran Sabah" }, correct: false },
      { id: "c", text: { en: "Kuching Municipal Council Election", ms: "Pilihan Raya Majlis Perbandaran Kuching" }, correct: false },
      { id: "d", text: { en: "Federal Legislative Council Election", ms: "Pilihan Raya Majlis Perundangan Persekutuan" }, correct: true },
    ],
    explanation: {
      en: "In 1955, the Federal Legislative Council (MPP) General Election was held nationwide.",
      ms: "Pada tahun 1955, Pilihan Raya Umum Majlis Perundangan Persekutuan (MPP) telah diadakan.",
    },
  },
  {
    id: "sej-2021-k1-19",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q19",
    question: {
      en: "The Malay Rulers submitted a memorandum to the Federation of Malaya Constitutional Commission (Reid Commission). Which proposal was in it?",
      ms: "Raja-raja Melayu telah mengemukakan memorandum kepada Suruhanjaya Perlembagaan Persekutuan Tanah Melayu. Cadangan manakah yang terkandung dalam memorandum tersebut?",
    },
    options: [
      { id: "a", text: { en: "Yang di-Pertuan Agong as head of state", ms: "Yang di-Pertuan Agong sebagai ketua negara" }, correct: true },
      { id: "b", text: { en: "Chief Minister leads administration", ms: "Ketua Menteri mengetuai pentadbiran kerajaan" }, correct: false },
      { id: "c", text: { en: "Enforce local laws", ms: "Undang-undang tempatan dikuatkuasakan" }, correct: false },
      { id: "d", text: { en: "Review citizenship criteria", ms: "Syarat kewarganegaraan dikaji semula" }, correct: false },
    ],
    explanation: {
      en: "The Malay Rulers' memorandum proposed establishing the office of Yang di-Pertuan Agong as the supreme head of state.",
      ms: "Memorandum Raja-raja Melayu mencadangkan pewujudan jawatan Yang di-Pertuan Agong sebagai ketua negara.",
    },
  },
  {
    id: "sej-2021-k1-20",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q20",
    question: {
      en: "As citizens of an independent nation, we must: (I: Abandon traditions, II: Work for self-interest, III: Be free from negative foreign influence, IV: Contribute ideas for the nation)",
      ms: "Sebagai rakyat dalam sebuah negara yang merdeka, kita mesti (I: Meninggalkan norma tradisional, II: Usaha kepentingan peribadi, III: Bebas pengaruh asing negatif, IV: Menyumbang idea untuk bangsa)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: true },
    ],
    explanation: {
      en: "Responsible citizens of an independent country reject harmful foreign influence and contribute constructive ideas.",
      ms: "Rakyat merdeka perlu bebas daripada pengaruh asing yang negatif serta menyumbang idea untuk kemajuan bangsa.",
    },
  },
  {
    id: "sej-2021-k1-21",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q21",
    question: {
      en: "What is the importance of the concept of Daulat in traditional Malay politics? (I: Strengthens rulers' position, II: Expands chiefs' role, III: Blocks foreign influence, IV: Binds subjects' loyalty)",
      ms: "Apakah kepentingan konsep Daulat dalam sistem politik Melayu tradisional? (I: Memperkukuh kedudukan raja, II: Memperluas peranan pembesar, III: Menyekat kuasa asing, IV: Mengikat kesetiaan rakyat)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: true },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Daulat legitimised and strengthened the ruler's authority and bound the subjects in loyalty to the king.",
      ms: "Konsep Daulat memperkukuh kedudukan raja-raja serta mengikat kesetiaan rakyat terhadap raja.",
    },
  },
  {
    id: "sej-2021-k1-22",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q22",
    question: {
      en: "Which is a power of the Yang di-Pertuan Agong?",
      ms: "Apakah bidang kuasa Yang di-Pertuan Agong?",
    },
    options: [
      { id: "a", text: { en: "Alter state borders", ms: "Mengubah sempadan negeri" }, correct: false },
      { id: "b", text: { en: "Head the civil service", ms: "Mengetuai perkhidmatan awam" }, correct: false },
      { id: "c", text: { en: "Appoint diplomats abroad", ms: "Melantik diplomat ke luar negara" }, correct: true },
      { id: "d", text: { en: "Control government spending", ms: "Mengawal perbelanjaan kerajaan" }, correct: false },
    ],
    explanation: {
      en: "Under executive powers, the Yang di-Pertuan Agong appoints Malaysian diplomats abroad and receives foreign envoys.",
      ms: "Yang di-Pertuan Agong mempunyai kuasa eksekutif untuk melantik diplomat Malaysia ke luar negara.",
    },
  },
  {
    id: "sej-2021-k1-23",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q23",
    question: {
      en: "Since independence, Malaysia has practised Parliamentary Democracy. Which statement matches this system?",
      ms: "Sejak merdeka, kerajaan telah mengamalkan Sistem Demokrasi Berparlimen. Pernyataan yang manakah berkaitan dengan sistem tersebut?",
    },
    options: [
      { id: "a", text: { en: "Conference of Rulers drafts the constitution", ms: "Majlis Raja-Raja menggubal perlembagaan" }, correct: false },
      { id: "b", text: { en: "Absolute monarchy leads government", ms: "Monarki berkuasa mutlak mengetuai pentadbiran" }, correct: false },
      { id: "c", text: { en: "Judiciary drafts laws", ms: "Badan Kehakiman merangka undang-undang" }, correct: false },
      { id: "d", text: { en: "Citizens participate in governance", ms: "Rakyat terlibat dalam pemerintahan negara" }, correct: true },
    ],
    explanation: {
      en: "In a Parliamentary Democracy, citizens participate in governance by electing representatives through general elections.",
      ms: "Dalam Demokrasi Berparlimen, rakyat terlibat dalam pemerintahan negara dengan memilih wakil melalui pilihan raya.",
    },
  },
  {
    id: "sej-2021-k1-24",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q24",
    question: {
      en: "Which matter falls under the State List (Senarai Negeri)?",
      ms: "Senarai Negeri memperuntukkan kuasa Kerajaan Negeri. Perkara yang manakah terletak dalam Senarai Negeri?",
    },
    options: [
      { id: "a", text: { en: "Land", ms: "Tanah" }, correct: true },
      { id: "b", text: { en: "Education", ms: "Pelajaran" }, correct: false },
      { id: "c", text: { en: "Health", ms: "Kesihatan" }, correct: false },
      { id: "d", text: { en: "Defence", ms: "Pertahanan" }, correct: false },
    ],
    explanation: {
      en: "Land, forestry, Islamic law, and local government (except Federal Territories) fall under the State List; education, health, and defence are Federal.",
      ms: "Urusan tanah terletak di bawah Senarai Negeri, manakala pelajaran, kesihatan dan pertahanan adalah Senarai Persekutuan.",
    },
  },
  {
    id: "sej-2021-k1-25",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q25",
    question: {
      en: "Why was the 1966 Bangkok Agreement important to Malaysia?",
      ms: "Persetujuan Bangkok dicapai pada tahun 1966 di Bangkok, Thailand. Mengapakah persetujuan tersebut penting terhadap negara?",
    },
    options: [
      { id: "a", text: { en: "Restoration of Malaysia–Indonesia ties", ms: "Pemulihan hubungan Malaysia-Indonesia" }, correct: true },
      { id: "b", text: { en: "Strengthening Malaysia–Philippines ties", ms: "Pengukuhan hubungan Malaysia-Filipina" }, correct: false },
      { id: "c", text: { en: "Brunei's entry into Malaysia", ms: "Penyertaan Brunei dalam Malaysia" }, correct: false },
      { id: "d", text: { en: "Formation of Sarawak Alliance", ms: "Pembentukan Parti Perikatan Sarawak" }, correct: false },
    ],
    explanation: {
      en: "The Bangkok Agreement (August 1966) officially ended Indonesia's Confrontation and restored Malaysia–Indonesia diplomatic relations.",
      ms: "Persetujuan Bangkok 1966 menamatkan konfrontasi dan memulihkan hubungan diplomatik Malaysia–Indonesia.",
    },
  },
  {
    id: "sej-2021-k1-26",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q26",
    question: {
      en: "Why was a referendum held in Singapore in 1962?",
      ms: "Pada tahun 1962, referendum diadakan di Singapura. Mengapakah referendum tersebut diadakan?",
    },
    options: [
      { id: "a", text: { en: "Gauge support for forming Malaysia", ms: "Menentukan sokongan terhadap pembentukan Malaysia" }, correct: true },
      { id: "b", text: { en: "Strengthen loyalty to government", ms: "Mengukuhkan kesetiaan rakyat terhadap kerajaan" }, correct: false },
      { id: "c", text: { en: "Maintain British administration", ms: "Mengekalkan sistem pentadbiran British" }, correct: false },
      { id: "d", text: { en: "Assess leftist party influence", ms: "Menilai pengaruh parti politik berhaluan kiri" }, correct: false },
    ],
    explanation: {
      en: "The 1962 Singapore Referendum determined public support and terms for Singapore joining the Federation of Malaysia.",
      ms: "Referendum Singapura 1962 diadakan untuk meninjau dan menentukan sokongan rakyat terhadap pembentukan Malaysia.",
    },
  },
  {
    id: "sej-2021-k1-27",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q27",
    question: {
      en: "What was the impact of the 1965 leadership transition in Indonesia?",
      ms: "Apakah kesan peristiwa peralihan kuasa kepimpinan di Indonesia pada tahun 1965?",
    },
    options: [
      { id: "a", text: { en: "Cold War escalated", ms: "Perang Dingin merebak" }, correct: false },
      { id: "b", text: { en: "Military pact formed", ms: "Pakatan tentera dibentuk" }, correct: false },
      { id: "c", text: { en: "Confrontation policy ended", ms: "Dasar konfrontasi berakhir" }, correct: true },
      { id: "d", text: { en: "Monarchy restored", ms: "Sistem beraja dipulihkan" }, correct: false },
    ],
    explanation: {
      en: "General Suharto's rise to power in 1965 led to peace talks and the end of Indonesia's Confrontation policy.",
      ms: "Peralihan kuasa kepimpinan daripada Sukarno kepada Suharto membawa kepada penamatan dasar konfrontasi terhadap Malaysia.",
    },
  },
  {
    id: "sej-2021-k1-28",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q28",
    question: {
      en: "Singapore and Sarawak faced communist threats in the 1960s. How did Tunku Abdul Rahman resolve this?",
      ms: "Singapura dan Sarawak menghadapi ancaman komunis pada tahun 1960-an. Bagaimanakah Tunku Abdul Rahman menyelesaikan ancaman tersebut?",
    },
    options: [
      { id: "a", text: { en: "Formed the Federation of Malaysia", ms: "Membentuk Persekutuan Malaysia" }, correct: true },
      { id: "b", text: { en: "Formed CLC", ms: "Menubuhkan Jawatankuasa Hubungan Antara Kaum" }, correct: false },
      { id: "c", text: { en: "Military pact with Indonesia", ms: "Mewujudkan kerjasama ketenteraan bersama Indonesia" }, correct: false },
      { id: "d", text: { en: "Ties with Philippines", ms: "Memperkukuh hubungan diplomatik dengan Filipina" }, correct: false },
    ],
    explanation: {
      en: "Forming Malaysia united security efforts against communist subversion in Singapore and Sarawak.",
      ms: "Pembentukan Persekutuan Malaysia merupakan langkah keselamatan untuk membendung ancaman komunis di Singapura dan Sarawak.",
    },
  },
  {
    id: "sej-2021-k1-29",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q29",
    question: {
      en: "Which factors ensured the success of independence and the formation of Malaysia? (I: Radical pressure, II: Consensus of leaders & people, III: Spirit of tolerance, IV: Multiracial population)",
      ms: "Apakah faktor yang menjayakan kemerdekaan negara dan pembentukan Persekutuan Malaysia? (I: Desakan kumpulan radikal, II: Pemimpin dan rakyat bermuafakat, III: Semangat toleransi, IV: Penduduk pelbagai kaum)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: true },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Muafakat (consensus) between leaders and citizens, along with tolerance, enabled peaceful independence and Malaysia's formation.",
      ms: "Permuafakatan pemimpin dan rakyat serta amalan semangat toleransi menjayakan kemerdekaan dan pembentukan Malaysia.",
    },
  },
  {
    id: "sej-2021-k1-30",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q30",
    question: {
      en: "Formation of Malaysia steps: Jul 1961 (MSCC), Nov 1961 (London Talks), Jan 1962 (Cobbold Commission), Aug 1962 (X). What is X?",
      ms: "Pembentukan Persekutuan Malaysia: Julai 1961 (Jawatankuasa Setiakawan Malaysia), Nov 1961 (Rundingan London), Jan 1962 (Suruhanjaya Cobbold), Ogos 1962 (X). X ialah penubuhan",
    },
    options: [
      { id: "a", text: { en: "Federal Legislative Council", ms: "Majlis Perundangan Persekutuan" }, correct: false },
      { id: "b", text: { en: "Inter-Governmental Committee (IGC)", ms: "Jawatankuasa Antara Kerajaan" }, correct: true },
      { id: "c", text: { en: "Executive Committee", ms: "Jawatankuasa Eksekutif" }, correct: false },
      { id: "d", text: { en: "Reid Commission", ms: "Suruhanjaya Reid" }, correct: false },
    ],
    explanation: {
      en: "In August 1962, the Inter-Governmental Committee (Jawatankuasa Antara Kerajaan / JAK) was formed to draft safeguards for Sabah and Sarawak.",
      ms: "Pada Ogos 1962, Jawatankuasa Antara Kerajaan (JAK) ditubuhkan bagi merangka perlembagaan dan hak Sabah serta Sarawak.",
    },
  },
  {
    id: "sej-2021-k1-31",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q31",
    question: {
      en: "Razak Report 1956 stated two key education elements for racial unity: (I: Technical skills, II: Uniform curriculum, III: Common schooling system, IV: Automatic promotion)",
      ms: "Penyata Razak 1956 menyatakan dua elemen penting dalam pendidikan untuk membentuk perpaduan kaum: (I: Kemahiran teknikal, II: Kurikulum seragam, III: Sistem persekolahan sama, IV: Kenaikan darjah automatik)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: true },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "The Razak Report 1956 emphasised a common school system and a uniform national curriculum to foster unity.",
      ms: "Penyata Razak 1956 menekankan sistem persekolahan yang sama dan kurikulum yang seragam.",
    },
  },
  {
    id: "sej-2021-k1-32",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q32",
    question: {
      en: "Why was the comprehensive schooling system (sistem persekolahan aneka jurusan) introduced based on the Aminuddin Baki Review?",
      ms: "Berdasarkan Kajian Aminuddin Baki, sistem persekolahan aneka jurusan telah diperkenalkan. Mengapakah sistem tersebut diperkenalkan?",
    },
    options: [
      { id: "a", text: { en: "Produce skilled workforce", ms: "Melahirkan tenaga kerja mahir" }, correct: true },
      { id: "b", text: { en: "Reduce vernacular schools", ms: "Mengurangkan sekolah vernakular" }, correct: false },
      { id: "c", text: { en: "Shorten schooling duration", ms: "Memendekkan tempoh persekolahan" }, correct: false },
      { id: "d", text: { en: "Place disabled students", ms: "Menempatkan murid kelainan upaya" }, correct: false },
    ],
    explanation: {
      en: "Aneka jurusan offered vocational and technical electives at lower secondary level to produce skilled workers.",
      ms: "Sistem persekolahan aneka jurusan diperkenalkan untuk melahirkan tenaga kerja mahir dalam pelbagai bidang.",
    },
  },
  {
    id: "sej-2021-k1-33",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q33",
    question: {
      en: "What is the purpose of Sukan Malaysia (SUKMA)?",
      ms: "Apakah tujuan Sukan Malaysia (SUKMA) diadakan?",
    },
    options: [
      { id: "a", text: { en: "Strengthen national economy", ms: "Memantapkan ekonomi negara" }, correct: false },
      { id: "b", text: { en: "Strengthen national unity", ms: "Memperkukuh perpaduan rakyat" }, correct: true },
      { id: "c", text: { en: "Promote tourism", ms: "Memajukan industri pelancongan" }, correct: false },
      { id: "d", text: { en: "Balance racial economy", ms: "Mengimbangi ekonomi antara kaum" }, correct: false },
    ],
    explanation: {
      en: "SUKMA brings youth from all states together to foster national unity and integration.",
      ms: "SUKMA bertujuan memperkukuh perpaduan dan integrasi nasional dalam kalangan rakyat pelbagai kaum dan negeri.",
    },
  },
  {
    id: "sej-2021-k1-34",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q34",
    question: {
      en: "What are the principles of the 1971 National Culture Policy? (I: State identity, II: Foreign elements, III: Indigenous culture base, IV: Islam as an important element)",
      ms: "Dasar Kebudayaan Kebangsaan digubal pada tahun 1971. Apakah prinsip dasar tersebut? (I: Identiti kenegerian, II: Elemen luar, III: Berasaskan kebudayaan rakyat asal, IV: Bertunjangkan ajaran Islam)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: true },
    ],
    explanation: {
      en: "The National Culture Policy is based on indigenous culture of the region, suitable elements from other cultures, and Islam.",
      ms: "Dasar Kebudayaan Kebangsaan berteraskan kebudayaan rakyat asal rantau ini dan bertunjangkan ajaran Islam.",
    },
  },
  {
    id: "sej-2021-k1-35",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q35",
    question: {
      en: "FELDA was formed on 1 July 1956 for new land development. What was its impact? (I: Living standards rose, II: Plantation sector grew, III: More entrepreneurs, IV: Commodity prices rose)",
      ms: "FELDA ditubuhkan pada 1 Julai 1956 untuk pembukaan tanah baharu. Apakah kesannya? (I: Taraf hidup rakyat meningkat, II: Sektor perladangan berkembang, III: Bilangan usahawan bertambah, IV: Harga komoditi meningkat)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: true },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "FELDA raised rural living standards and expanded commercial palm oil and rubber plantations.",
      ms: "FELDA meningkatkan taraf hidup rakyat luar bandar dan mengembangkan sektor perladangan negara.",
    },
  },
  {
    id: "sej-2021-k1-36",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q36",
    question: {
      en: "What were the goals of the Privatisation Policy (Dasar Penswastaan) in the 4th Malaysia Plan? (I: Balance wealth, II: Improve service quality, III: Boost economic progress, IV: Expand land schemes)",
      ms: "Dasar Penswastaan dilancarkan dalam Rancangan Malaysia Keempat. Apakah matlamat dasar tersebut? (I: Imbang pemilikan harta, II: Tingkatkan kualiti perkhidmatan, III: Tingkatkan kemajuan ekonomi, IV: Giatkan pembukaan tanah)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: true },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Dasar Penswastaan aimed to improve service efficiency/quality and accelerate economic growth while easing government financial burden.",
      ms: "Dasar Penswastaan bertujuan meningkatkan kualiti perkhidmatan dan mempercepat kemajuan ekonomi negara.",
    },
  },
  {
    id: "sej-2021-k1-37",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q37",
    question: {
      en: "Why did Tunku Abdul Rahman adopt a pro-Western foreign policy?",
      ms: "Mengapakah Tunku Abdul Rahman melaksanakan dasar probarat?",
    },
    options: [
      { id: "a", text: { en: "Indonesian Confrontation", ms: "Konfrontasi Indonesia" }, correct: false },
      { id: "b", text: { en: "Turmoil in Vietnam", ms: "Pergolakan di Vietnam" }, correct: false },
      { id: "c", text: { en: "Atlantic Charter call", ms: "Gesaan Piagam Atlantik" }, correct: false },
      { id: "d", text: { en: "Threat of the Malayan Communist Party", ms: "Ancaman Parti Komunis Malaya" }, correct: true },
    ],
    explanation: {
      en: "Malaysia needed British and Commonwealth military support to counter the Malayan Communist Party (PKM) threat.",
      ms: "Ancaman Parti Komunis Malaya menyebabkan Tunku Abdul Rahman mengamalkan dasar probarat dan antikomunis.",
    },
  },
  {
    id: "sej-2021-k1-38",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q38",
    question: {
      en: "What are ASEAN's contributions to its member states? (I: Strengthen social ties, II: Military aid, III: Standardise administration, IV: Focus on economic development)",
      ms: "Apakah sumbangan ASEAN terhadap negara-negara anggota? (I: Meningkatkan hubungan sosial, II: Bantuan ketenteraan, III: Seragamkan pentadbiran, IV: Menumpukan pembangunan ekonomi)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: true },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "ASEAN fosters social, cultural, and economic cooperation among Southeast Asian nations.",
      ms: "ASEAN meningkatkan kerjasama sosial dan menumpukan pembangunan ekonomi negara anggota.",
    },
  },
  {
    id: "sej-2021-k1-39",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q39",
    question: {
      en: "Which factor influences the formulation of Malaysia's foreign policy?",
      ms: "Apakah faktor yang mempengaruhi penggubalan dasar luar Malaysia?",
    },
    options: [
      { id: "a", text: { en: "Stance of regional bodies", ms: "Pendirian pertubuhan serantau" }, correct: false },
      { id: "b", text: { en: "National economic interests", ms: "Kepentingan ekonomi negara" }, correct: true },
      { id: "c", text: { en: "Wishes of superpowers", ms: "Kehendak kuasa besar" }, correct: false },
      { id: "d", text: { en: "Military necessity", ms: "Keperluan ketenteraan" }, correct: false },
    ],
    explanation: {
      en: "National economic interests (trade, investment, markets) are a core factor in shaping Malaysia's foreign policy.",
      ms: "Kepentingan ekonomi negara merupakan antara faktor utama penggubalan dasar luar Malaysia.",
    },
  },
  {
    id: "sej-2021-k1-40",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q40",
    question: {
      en: "South Africa practised the Apartheid Policy. Why did Malaysia oppose it?",
      ms: "Afrika Selatan mengamalkan Dasar Aparteid. Mengapakah Malaysia menentang dasar tersebut?",
    },
    options: [
      { id: "a", text: { en: "Limited trade ties", ms: "Hubungan dagang terhad" }, correct: false },
      { id: "b", text: { en: "Communist policy practised", ms: "Dasar komunis diamalkan" }, correct: false },
      { id: "c", text: { en: "Religious freedom restricted", ms: "Kebebasan beragama disekat" }, correct: false },
      { id: "d", text: { en: "Racial discrimination practised", ms: "Diskriminasi kaum dilaksanakan" }, correct: true },
    ],
    explanation: {
      en: "Malaysia strongly opposed Apartheid because it institutionalised racial discrimination and violated human rights.",
      ms: "Malaysia menentang Dasar Aparteid kerana ia mengamalkan diskriminasi kaum dan mencabul hak asasi manusia.",
    },
  },
];

export const SEJARAH_2021_K2_SECTIONS: Paper2SectionQuestion[] = [
  {
    id: "sej-2021-k2-q1",
    section: "A",
    questionNumber: 1,
    totalMarks: 10,
    stem: {
      en: "Nation-state characteristics in the Malay World (Alam Melayu) before Western arrival and ways to make our nation greater.",
      ms: "Ciri negara bangsa di Alam Melayu sebelum kedatangan Barat dan cara menjadikan negara dan bangsa lebih cemerlang.",
    },
    parts: [
      {
        label: "(a) [2m]",
        prompt: {
          en: "State two characteristics of a nation-state in the Malay World before Western arrival.",
          ms: "Nyatakan dua ciri negara bangsa di Alam Melayu sebelum kedatangan Barat.",
        },
        answer: {
          en: "Raja (King), Undang-undang (Laws), Wilayah Pengaruh (Territory of Influence), Rakyat (Subjects).",
          ms: "Raja, Undang-undang, Wilayah Pengaruh, Rakyat.",
        },
        marks: 2,
      },
      {
        label: "(b) [4m]",
        prompt: {
          en: "Explain the two characteristics stated in 1(a).",
          ms: "Jelaskan kedua-dua ciri negara bangsa dalam 1(a).",
        },
        answer: {
          en: "Raja is the supreme pillar obeyed by subjects and considered sacred; Undang-undang ensures order and welfare (e.g. Kutara Manawa); Wilayah Pengaruh is the area where subjects accept the ruler's authority; Rakyat are inhabitants loyal to the king.",
          ms: "Raja tonggak utama kerajaan dan ditaati rakyat; Undang-undang menjamin kesejahteraan rakyat dan panduan pentadbiran; Wilayah Pengaruh kawasan rakyat mengakui pemerintahan raja; Rakyat penduduk yang setia dan tidak menderhaka.",
        },
        marks: 4,
      },
      {
        label: "(c) [4m KBAT]",
        prompt: {
          en: "How can we make our nation and people more excellent?",
          ms: "Bagaimanakah cara untuk menjadikan negara dan bangsa kita lebih cemerlang?",
        },
        answer: {
          en: "Strengthen racial unity, master science/technology/AI, obey laws and constitution, uphold integrity and patriotism.",
          ms: "Mengukuhkan perpaduan kaum, menguasai ilmu pengetahuan dan teknologi, mematuhi undang-undang serta memupuk semangat patriotisme dan integriti.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "sej-2021-k2-q2",
    section: "A",
    questionNumber: 2,
    totalMarks: 10,
    stem: {
      en: "Education Committee Statement 1956 (Penyata Razak) and the formation of the national education system.",
      ms: "Penyata Jawatankuasa Pelajaran 1956 (Penyata Razak) dan teras pembentukan sistem pendidikan kebangsaan.",
    },
    parts: [
      {
        label: "(a) [3m]",
        prompt: {
          en: "State three pillars of the national education system proposed in the 1956 statement.",
          ms: "Nyatakan tiga teras pembentukan sistem pendidikan kebangsaan tersebut.",
        },
        answer: {
          en: "Uniform curriculum, uniform examination system, Bahasa Melayu as the main medium of instruction / national language.",
          ms: "Kurikulum yang seragam, sistem peperiksaan yang sama, Bahasa Melayu sebagai bahasa pengantar utama.",
        },
        marks: 3,
      },
      {
        label: "(b) [3m]",
        prompt: {
          en: "List three recommendations made by the committee.",
          ms: "Senaraikan tiga cadangan yang dikemukakan oleh jawatankuasa tersebut.",
        },
        answer: {
          en: "Same schooling system for all children; Bahasa Melayu and English compulsory in all primary & secondary schools; national-type schools use Malay/English/Chinese/Tamil with uniform syllabus.",
          ms: "Sistem persekolahan sama bagi semua kanak-kanak; Bahasa Melayu dan Bahasa Inggeris wajib diajar; sekolah jenis kebangsaan menggunakan kurikulum seragam.",
        },
        marks: 3,
      },
      {
        label: "(c) [4m]",
        prompt: {
          en: "Explain the importance of those recommendations for our country.",
          ms: "Jelaskan kepentingan cadangan dalam 2(b) terhadap negara kita.",
        },
        answer: {
          en: "Fosters racial unity and national integration, reduces polarisation from colonial vernacular schools, builds shared national identity and skilled citizens.",
          ms: "Memupuk perpaduan kaum, mengurangkan jurang antara sekolah vernakular, membentuk identiti nasional dan melahirkan warganegara berilmu.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "sej-2021-k2-q3",
    section: "A",
    questionNumber: 3,
    totalMarks: 10,
    stem: {
      en: "The Malay Rulers institution from the Melaka Sultanate through British rule and Rukun Negara's 2nd principle.",
      ms: "Institusi Raja-Raja Melayu dari zaman Kesultanan Melayu Melaka, zaman British hingga prinsip kedua Rukun Negara.",
    },
    parts: [
      {
        label: "(a) [3m]",
        prompt: {
          en: "Briefly explain the monarchy system during the Melaka Malay Sultanate.",
          ms: "Jelaskan secara ringkas sistem pemerintahan beraja pada zaman Kesultanan Melayu Melaka.",
        },
        answer: {
          en: "The Sultan held absolute authority over governance, defence, foreign relations, and Islam, assisted by Pembesar Empat Lipatan.",
          ms: "Raja berkuasa mutlak dalam pemerintahan, perundangan, ketenteraan dan hubungan luar dengan dibantu oleh Pembesar Empat Lipatan.",
        },
        marks: 3,
      },
      {
        label: "(b) [3m]",
        prompt: {
          en: "What was the situation of the monarchy in Malay states during British rule?",
          ms: "Bagaimanakah situasi sistem pemerintahan beraja di negeri-negeri Melayu pada zaman British?",
        },
        answer: {
          en: "Rulers remained sovereign heads of state, but had to accept British Residents/Advisers in all matters except Islam and Malay customs.",
          ms: "Raja kekal berdaulat tetapi perlu menerima nasihat Residen/Penasihat British kecuali dalam hal agama Islam dan adat istiadat Melayu.",
        },
        marks: 3,
      },
      {
        label: "(c) [4m KBAT]",
        prompt: {
          en: "Why is 'Kesetiaan Kepada Raja dan Negara' made the second principle of Rukun Negara?",
          ms: "Pada pandangan anda, mengapakah Kesetiaan Kepada Raja dan Negara dijadikan prinsip Rukun Negara?",
        },
        answer: {
          en: "The Yang di-Pertuan Agong and Rulers symbolise national unity and sovereignty; loyalty prevents treason, preserves stability, and unites all races.",
          ms: "Raja merupakan payung perpaduan dan simbol kedaulatan negara; kesetiaan rakyat mengelakkan perpecahan serta mengekalkan kestabilan dan keamanan.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "sej-2021-k2-q4",
    section: "A",
    questionNumber: 4,
    totalMarks: 10,
    stem: {
      en: "Territories in the Federation of Malaysia (1963), Brunei's reaction, and the blessings of forming Malaysia.",
      ms: "Wilayah dalam Persekutuan Malaysia 1963, reaksi Brunei dan nikmat pembentukan Malaysia.",
    },
    parts: [
      {
        label: "(a) [3m]",
        prompt: {
          en: "State three territories that formed the Federation of Malaysia in 1963.",
          ms: "Nyatakan wilayah yang membentuk Persekutuan tersebut.",
        },
        answer: {
          en: "Persekutuan Tanah Melayu (Federation of Malaya), Singapura (Singapore), Sarawak, Sabah.",
          ms: "Persekutuan Tanah Melayu, Singapura, Sarawak, Sabah.",
        },
        marks: 3,
      },
      {
        label: "(b) [3m]",
        prompt: {
          en: "How did Brunei react to the formation of Malaysia?",
          ms: "Bagaimanakah reaksi Brunei terhadap pembentukan Persekutuan Malaysia?",
        },
        answer: {
          en: "Initially Sultan Omar Ali Saifuddien welcomed it, but Parti Rakyat Brunei (A.M. Azahari) opposed it; Brunei later withdrew due to oil revenue and Sultanate precedence disputes.",
          ms: "Sultan Brunei pada awalnya menyokong, namun Parti Rakyat Brunei menentang; akhirnya Brunei menarik diri kerana isu hasil minyak dan kekananan Sultan.",
        },
        marks: 3,
      },
      {
        label: "(c) [4m KBAT]",
        prompt: {
          en: "Prove the truth of the statement: 'The formation of Malaysia brought blessings to the nation.'",
          ms: "Buktikan kebenaran penyataan 'Pembentukan Malaysia bawa nikmat kepada negara'.",
        },
        answer: {
          en: "Accelerated independence for Sabah & Sarawak, strengthened security against communism, expanded domestic market and shared economic resources, and fostered regional stability.",
          ms: "Mempercepat kemerdekaan Sabah dan Sarawak, memperkukuh keselamatan daripada ancaman komunis, memperluas pasaran ekonomi serta mengekalkan kestabilan serantau.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "sej-2021-k2-q5",
    section: "B",
    questionNumber: 5,
    totalMarks: 20,
    stem: {
      en: "British Military Administration (BMA), Malay opposition to Malayan Union, and lessons learned.",
      ms: "Pentadbiran Tentera British (BMA), penentangan terhadap Malayan Union dan iktibar.",
    },
    parts: [
      {
        label: "(a) [4m]",
        prompt: {
          en: "Why did the British implement BMA in Malaya?",
          ms: "Mengapakah British melaksanakan BMA di Tanah Melayu?",
        },
        answer: {
          en: "Restore peace and order after Japanese surrender, disarm MPAJA/Bintang Tiga, revive damaged economy/infrastructure, and restore trust in British rule.",
          ms: "Mengembalikan keamanan selepas perang, membubarkan MPAJA, memulihkan ekonomi/infrastruktur dan mengembalikan kepercayaan rakyat kepada British.",
        },
        marks: 4,
      },
      {
        label: "(b)(i)-(ii) [8m]",
        prompt: {
          en: "Why did the Malays oppose Malayan Union and how was the opposition carried out?",
          ms: "Mengapakah orang Melayu menentang Malayan Union dan bagaimanakah penentangan dilakukan?",
        },
        answer: {
          en: "Reasons: Threatened Malay Rulers' sovereignty, loose jus soli citizenship, MacMichael's coercion • Methods: Protest rallies, Malay newspapers (Utusan Melayu/Majlis), Kongres Melayu, forming UMNO, boycotting Governor's installation.",
          ms: "Sebab: Menggugat kedaulatan Raja-raja Melayu, syarat kewarganegaraan jus soli longgar, ugutan MacMichael • Cara: Demonstrasi aman, akhbar Melayu, Kongres Melayu, penubuhan UMNO dan memulaukan majlis pelantikan Gabenor.",
        },
        marks: 8,
      },
      {
        label: "(c) [8m KBAT]",
        prompt: {
          en: "Elaborate on the lessons (iktibar) from events in 5(a) and 5(b).",
          ms: "Huraikan pengajaran atau iktibar yang berkaitan dengan peristiwa di 5(a) dan 5(b).",
        },
        answer: {
          en: "Unity and consensus overcome threats; defend national sovereignty wisely without bloodshed; leaders must stay vigilant against foreign manipulation.",
          ms: "Perpaduan dan muafakat mampu mempertahankan hak negara; kebijaksanaan berunding mengelakkan pertumpahan darah; rakyat perlu sentiasa peka mempertahankan kedaulatan.",
        },
        marks: 8,
      },
    ],
  },
  {
    id: "sej-2021-k2-q6",
    section: "B",
    questionNumber: 6,
    totalMarks: 20,
    stem: {
      en: "Communist terrorism, Emergency measures, and why PKM and the British fought for Malaya.",
      ms: "Keganasan komunis, langkah kerajaan mengatasi zaman darurat dan persaingan PKM–British.",
    },
    parts: [
      {
        label: "(a) [4m]",
        prompt: {
          en: "Why is communist terrorism described as a deep scar in Malaysia's history?",
          ms: "Mengapakah sejarah keganasan komunis diibaratkan seperti parut luka besar dalam sejarah Malaysia?",
        },
        answer: {
          en: "Caused massive loss of lives (civilians & security forces), destroyed rubber estates/mines/railways, and triggered prolonged fear and curfew during the 1948–1960 Emergency.",
          ms: "Mengorbankan ribuan nyawa rakyat dan anggota keselamatan, memusnahkan harta benda/ekonomi serta menimbulkan ketakutan berpanjangan semasa Darurat 1948–1960.",
        },
        marks: 4,
      },
      {
        label: "(b) [8m]",
        prompt: {
          en: "How did the government overcome the communist threat during the Emergency?",
          ms: "Bagaimanakah kerajaan mengatasi ancaman komunis semasa zaman darurat?",
        },
        answer: {
          en: "Emergency Regulations, expanding security forces & Home Guard, National Registration (ICs), Briggs Plan (New Villages to cut Min Yuen supplies), psychological warfare (amnesty leaflets), and Baling Talks.",
          ms: "Undang-Undang Darurat, memperbesar pasukan keselamatan/Home Guard, kad pengenalan, Rancangan Briggs (Kampung Baru), perang saraf/pengampunan dan Rundingan Baling.",
        },
        marks: 8,
      },
      {
        label: "(c) [8m KBAT]",
        prompt: {
          en: "Why did PKM and the British both strive hard to control Malaya?",
          ms: "Pada pendapat anda, mengapakah PKM dan British bersungguh-sungguh untuk menguasai/mempertahankan Tanah Melayu?",
        },
        answer: {
          en: "Malaya's strategic location and rich tin/rubber resources were vital: PKM wanted to establish a communist republic in Southeast Asia, while British relied on Malaya's dollar-earning exports for post-war recovery.",
          ms: "Kedudukan strategik dan kekayaan bijih timah/getah: PKM mahu menubuhkan republik komunis, manakala British bergantung kepada hasil ekonomi Tanah Melayu untuk memulihkan ekonomi selepas Perang Dunia Kedua.",
        },
        marks: 8,
      },
    ],
  },
  {
    id: "sej-2021-k2-q7",
    section: "B",
    questionNumber: 7,
    totalMarks: 20,
    stem: {
      en: "Concept of sovereignty (kedaulatan), characteristics of a sovereign nation, and defending national sovereignty.",
      ms: "Konsep kedaulatan, ciri negara berdaulat dan mesej mempertahankan kedaulatan negara.",
    },
    parts: [
      {
        label: "(a) [4m]",
        prompt: {
          en: "What do you understand by the concept of sovereignty?",
          ms: "Apakah yang anda faham dengan konsep kedaulatan?",
        },
        answer: {
          en: "Supreme power and authority of an independent state to govern itself free from external control (kedaulatan tradisional, moden, undang-undang, antarabangsa).",
          ms: "Kuasa tertinggi dan kewibawaan sesebuah negara yang bebas serta merdeka untuk memerintah sendiri tanpa campur tangan kuasa luar.",
        },
        marks: 4,
      },
      {
        label: "(b) [8m]",
        prompt: {
          en: "Explain the characteristics of a sovereign nation.",
          ms: "Jelaskan ciri-ciri negara yang berdaulat.",
        },
        answer: {
          en: "1) Having a government (kerajaan sistematik), 2) Clear borders (sempadan jelas), 3) Legislation/laws (perundangan), 4) Citizens (rakyat yang bersatu dan taat setia).",
          ms: "1) Mempunyai pemerintahan yang teratur, 2) Mempunyai sempadan yang jelas, 3) Mempunyai perundangan sendiri, 4) Mempunyai rakyat yang diikat oleh identiti dan kesetiaan.",
        },
        marks: 8,
      },
      {
        label: "(c) [8m KBAT]",
        prompt: {
          en: "Elaborate on the message in the poster ('Bersatu Kita Pertahankan Kedaulatan Negara — avoid negative sentiments').",
          ms: "Huraikan mesej yang terkandung dalam poster tersebut.",
        },
        answer: {
          en: "Citizens must unite regardless of race/religion to defend sovereignty, reject divisive/negative sentiments that threaten stability, and work together for shared national progress and prosperity.",
          ms: "Rakyat perlu bersatu padu mempertahankan kedaulatan negara, mengelakkan sentimen negatif atau perkauman yang boleh menggugat perpaduan demi kemajuan dan kemakmuran bersama.",
        },
        marks: 8,
      },
    ],
  },
  {
    id: "sej-2021-k2-q8",
    section: "B",
    questionNumber: 8,
    totalMarks: 20,
    stem: {
      en: "New Economic Policy (DEB) background, measures up to 1990, and regional/income imbalance excerpt.",
      ms: "Latar belakang Dasar Ekonomi Baru (DEB), langkah hingga 1990 serta isu ketidakseimbangan wilayah dan pendapatan.",
    },
    parts: [
      {
        label: "(a) [3m]",
        prompt: {
          en: "Explain the background to the formation of the New Economic Policy (DEB).",
          ms: "Jelaskan latar belakang pembentukan Dasar Ekonomi Baru (DEB).",
        },
        answer: {
          en: "Launched in 1970 (RRJP1) after the 13 May 1969 tragedy to eradicate poverty regardless of race and restructure society to eliminate economic identification by race.",
          ms: "Dilancarkan pada tahun 1970 selepas peristiwa 13 Mei 1969 untuk membasmi kemiskinan tanpa mengira kaum dan menyusun semula masyarakat.",
        },
        marks: 3,
      },
      {
        label: "(b) [9m]",
        prompt: {
          en: "Elaborate on government measures to achieve DEB goals up to 1990.",
          ms: "Huraikan langkah kerajaan untuk mencapai matlamat DEB sehingga tahun 1990.",
        },
        answer: {
          en: "Rural poverty eradication (FELDA, FELCRA, Buku Hijau), Bumiputera equity/entrepreneurship (MARA, PERNAS, PNB/ASN), education & technical training, and regional development agencies (KESEDAR, KETENGAH, DARA).",
          ms: "Pembasmian kemiskinan luar bandar (FELDA, FELCRA, Buku Hijau), meningkatkan pemilikan modal Bumiputera (MARA, PERNAS, PNB/ASN), pendidikan serta pembangunan wilayah (KESEDAR, KETENGAH, DARA).",
        },
        marks: 9,
      },
      {
        label: "(c) [8m KBAT]",
        prompt: {
          en: "Explain the information in the excerpt (regional & racial income gaps) and its impact if unresolved.",
          ms: "Jelaskan maklumat dalam petikan tersebut dan kesan terhadap negara sekiranya tidak diatasi.",
        },
        answer: {
          en: "Excerpt shows development lag in Kedah, Perlis, Kelantan, Sabah, Sarawak vs Klang Valley/Johor/Penang and 3.5x Bumiputera–Chinese income gap; if unresolved, it triggers social resentment, rural-urban migration, and threatens national unity.",
          ms: "Petikan menunjukkan jurang pembangunan wilayah (Kedah, Kelantan, Sabah, Sarawak ketinggalan) dan jurang pendapatan kaum; jika tidak diatasi akan mencetuskan ketidakpuasan sosial dan menggugat perpaduan negara.",
        },
        marks: 8,
      },
    ],
  },
  {
    id: "sej-2021-k2-q9",
    section: "B",
    questionNumber: 9,
    totalMarks: 20,
    stem: {
      en: "Melaka Sultanate foreign relations, factors shaping Malaysia's foreign policy, and South China Sea security.",
      ms: "Hubungan luar Kesultanan Melayu Melaka, faktor penggubalan dasar luar Malaysia dan isu Laut China Selatan.",
    },
    parts: [
      {
        label: "(a) [3m]",
        prompt: {
          en: "Explain foreign relations during the Melaka Malay Sultanate.",
          ms: "Jelaskan hubungan luar pada zaman Kesultanan Melayu Melaka.",
        },
        answer: {
          en: "Established diplomatic and trade ties with China (Ming), Ryukyu, Siam, Pasai, and Arab/Indian merchants to ensure security and prosperity.",
          ms: "Menjalin hubungan diplomatik dan perdagangan dengan China (Dinasti Ming), Ryukyu, Siam, Pasai serta pedagang Arab dan India bagi menjamin keselamatan dan kemakmuran.",
        },
        marks: 3,
      },
      {
        label: "(b) [9m]",
        prompt: {
          en: "Elaborate on the factors shaping Malaysia's foreign policy.",
          ms: "Huraikan faktor penggubalan dasar luar negara Malaysia.",
        },
        answer: {
          en: "Historical & cultural ties, national interest (security/sovereignty), leadership wisdom, external environment (Cold War/post-Cold War), strategic geography, economic trade needs, and demographic/religious solidarity.",
          ms: "Ikatan sejarah dan budaya, keperluan nasional, kebijaksanaan pemimpin, persekitaran luar, kedudukan geografi strategik, kepentingan ekonomi dan faktor demografi/keagamaan.",
        },
        marks: 9,
      },
      {
        label: "(c) [8m KBAT]",
        prompt: {
          en: "As a national leader, how would you handle foreign warships (China & US) operating in the South China Sea near Petronas oil rigs?",
          ms: "Jika anda sebagai pemimpin negara, bagaimanakah cara untuk menangani situasi kapal perang asing di Laut China Selatan?",
        },
        answer: {
          en: "Use diplomacy and ASEAN solidarity (ZOPFAN & Code of Conduct), uphold UNCLOS international maritime law, avoid military provocation, and strengthen maritime patrols (TLDM/APMM) to protect sovereignty.",
          ms: "Mengutamakan rundingan diplomatik melalui ASEAN (ZOPFAN), berpegang kepada undang-undang laut antarabangsa (UNCLOS), mengelakkan konflik ketenteraan serta memperkukuh rondaan maritim negara.",
        },
        marks: 8,
      },
    ],
  },
];

export function getSejarah2021K2QuizItems(): QuizItem[] {
  return SEJARAH_2021_K2_SECTIONS.map((q) => ({
    id: q.id,
    type: "KBAT",
    inputMode: "typed",
    yearTag: `SPM 2021 K2 • S${q.questionNumber} [${q.totalMarks}m]`,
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
