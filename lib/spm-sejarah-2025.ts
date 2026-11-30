import type { QuizItem } from "@/components/spm-quiz-runner";

import type { SpmQuestion } from "./spm-data";
import type { Paper2SectionQuestion } from "./spm-physics-2024";

export const SEJARAH_2025_K1_QUESTIONS: SpmQuestion[] = [
  {
    id: "sej-2025-k1-1",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q1",
    question: {
      en: "How did law form a nation-state characteristic of the Malay World Kingdoms (Kerajaan Alam Melayu)?",
      ms: "Bagaimana undang-undang membentuk ciri negara bangsa Kerajaan Alam Melayu?",
    },
    options: [
      { id: "a", text: { en: "Expanded territories of influence", ms: "Meluaskan wilayah pengaruh" }, correct: false },
      { id: "b", text: { en: "Strengthened the king's sovereignty", ms: "Mengukuhkan kedaulatan raja" }, correct: false },
      { id: "c", text: { en: "Became a guide for governance", ms: "Menjadi panduan pemerintahan" }, correct: true },
      { id: "d", text: { en: "Proved the loyalty of subjects", ms: "Membuktikan kesetiaan rakyat" }, correct: false },
    ],
    explanation: {
      en: "In Kerajaan Alam Melayu, laws applied across the realm to ensure prosperity and served as a guide for administration (Textbook T4 p. 4).",
      ms: "Undang-undang dilaksanakan bagi memastikan kesejahteraan kerajaan, terpakai di seluruh wilayah pengaruh dan menjadi panduan dalam pentadbiran (Buku Teks T4 m.s. 4).",
    },
  },
  {
    id: "sej-2025-k1-2",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q2",
    question: {
      en: "The diagram shows the reciprocal relationship between the Rulers (Golongan pemerintah) and the Subjects (Golongan diperintah) during the Melaka Malay Sultanate. What is the importance of this relationship? (I: Administrative excellence inherited, II: People's welfare guaranteed, III: King's sovereignty preserved, IV: National progress achieved)",
      ms: "Rajah berkaitan hubungan timbal balik antara golongan pemerintah dengan golongan diperintah semasa Kesultanan Melayu Melaka. Apakah kepentingan hubungan tersebut? (I: Keunggulan pentadbiran diwarisi, II: Kesejahteraan rakyat terjamin, III: Kedaulatan raja terpelihara, IV: Kemajuan negara tercapai)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: true },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "The reciprocal bond (waadat) ensured rulers protected people's welfare and security (II), while loyal subjects preserved the ruler's sovereignty (III) (T4 p. 13).",
      ms: "Hubungan timbal balik menjamin golongan pemerintah menjaga keselamatan dan kesejahteraan rakyat (II), manakala rakyat taat setia memelihara kedaulatan raja (III) (T4 m.s. 13).",
    },
  },
  {
    id: "sej-2025-k1-3",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q3",
    question: {
      en: "Indonesian nationalist Raden Adjeng Kartini wrote the work 'Habis Gelap Terbitlah Terang'. What was exposed through this work?",
      ms: "Maklumat berikut adalah judul karya nasionalis Indonesia, Raden Adjeng Kartini: Habis Gelap Terbitlah Terang. Apakah pendedahan yang diketengahkan melalui karya tersebut?",
    },
    options: [
      { id: "a", text: { en: "The people's role in governance", ms: "Peranan rakyat dalam pemerintahan" }, correct: false },
      { id: "b", text: { en: "Economic restrictions by colonisers", ms: "Sekatan ekonomi pihak penjajah" }, correct: false },
      { id: "c", text: { en: "Progress of the Indonesian nation", ms: "Kemajuan bangsa Indonesia" }, correct: false },
      { id: "d", text: { en: "Dutch discriminatory policies", ms: "Dasar diskriminasi Belanda" }, correct: true },
    ],
    explanation: {
      en: "Raden Adjeng Kartini's letters published in 'Habis Gelap Terbitlah Terang' exposed Dutch colonial discrimination that oppressed and held back Indonesians (T4 p. 30).",
      ms: "Karya 'Habis Gelap Terbitlah Terang' oleh Raden Adjeng Kartini mendedahkan dasar diskriminasi Belanda yang menindas dan memundurkan bangsa Indonesia (T4 m.s. 30).",
    },
  },
  {
    id: "sej-2025-k1-4",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q4",
    question: {
      en: "The development of nationalism in Thailand differed from other Southeast Asian countries. How did nationalism develop in Thailand?",
      ms: "Perkembangan nasionalisme di Thailand berbeza berbanding negara-negara Asia Tenggara yang lain. Bagaimanakah nasionalisme di Thailand berkembang?",
    },
    options: [
      { id: "a", text: { en: "Improving the fate of the people", ms: "Mengubah nasib rakyat" }, correct: false },
      { id: "b", text: { en: "Manifestation of monks' struggle", ms: "Manifestasi perjuangan sami" }, correct: false },
      { id: "c", text: { en: "Maintaining national sovereignty", ms: "Mengekalkan kedaulatan negara" }, correct: true },
      { id: "d", text: { en: "Eliminating foreign colonisation", ms: "Menghapuskan penjajahan asing" }, correct: false },
    ],
    explanation: {
      en: "Unlike anti-colonial movements elsewhere in Southeast Asia, Thai nationalism aimed to defend national sovereignty and reform absolute monarchy from within (T4 p. 31).",
      ms: "Nasionalisme di Thailand bukan bersifat antipenjajah tetapi bertujuan mengekalkan kedaulatan negara serta menuntut penglibatan rakyat dalam pemerintahan (T4 m.s. 31).",
    },
  },
  {
    id: "sej-2025-k1-5",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q5",
    question: {
      en: "The work 'Cerita Terkukur' was published in newspapers in Malaya before World War II. What was the message of this work?",
      ms: "Maklumat berikut adalah judul karya yang disiarkan dalam akhbar di Tanah Melayu sebelum Perang Dunia Kedua: Cerita Terkukur. Apakah mesej karya tersebut?",
    },
    options: [
      { id: "a", text: { en: "Awareness of the nation's fate", ms: "Kesedaran nasib bangsa" }, correct: true },
      { id: "b", text: { en: "World political turmoil", ms: "Pergolakan politik dunia" }, correct: false },
      { id: "c", text: { en: "Rise of local leaders", ms: "Kebangkitan tokoh tempatan" }, correct: false },
      { id: "d", text: { en: "Opposition to the colonial system", ms: "Penentangan sistem penjajah" }, correct: false },
    ],
    explanation: {
      en: "Published in 1920 using allegory (the tekukur bird trapped in a golden cage), 'Cerita Terkukur' raised awareness of the Malay nation's loss of freedom under British rule (T4 p. 53).",
      ms: "Karya 'Cerita Terkukur' menggunakan kiasan burung tekukur yang terkurung dalam sangkar emas untuk membangkitkan kesedaran nasib bangsa dan tanah air yang dijajah (T4 m.s. 53).",
    },
  },
  {
    id: "sej-2025-k1-6",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q6",
    question: {
      en: "What factor sparked the First World War?",
      ms: "Apakah faktor yang mencetuskan Perang Dunia Pertama?",
    },
    options: [
      { id: "a", text: { en: "Emergence of intellectuals", ms: "Kemunculan golongan intelektual" }, correct: false },
      { id: "b", text: { en: "Failure of the League of Nations", ms: "Kegagalan Liga Bangsa" }, correct: false },
      { id: "c", text: { en: "Rise of local figures", ms: "Kebangkitan tokoh tempatan" }, correct: false },
      { id: "d", text: { en: "Rivalry among imperialist powers", ms: "Persaingan kuasa imperialis" }, correct: true },
    ],
    explanation: {
      en: "Rivalry among European imperialist powers for colonies and raw materials, military alliances, and the Balkan crisis triggered World War I (T4 p. 54).",
      ms: "Persaingan kuasa imperialis Barat merebut tanah jajahan dan bahan mentah, pakatan ketenteraan serta krisis rantau Balkan mencetuskan Perang Dunia Pertama (T4 m.s. 54).",
    },
  },
  {
    id: "sej-2025-k1-7",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q7",
    question: {
      en: "The First World War had a major impact on Europe. What was that impact?",
      ms: "Perang Dunia Pertama memberikan kesan besar terhadap Eropah. Apakah kesan tersebut?",
    },
    options: [
      { id: "a", text: { en: "Collapse of monarchies", ms: "Kejatuhan sistem beraja" }, correct: true },
      { id: "b", text: { en: "Extinction of communist ideology", ms: "Kepupusan ideologi komunis" }, correct: false },
      { id: "c", text: { en: "Decline of the British Empire", ms: "Kemerosotan empayar British" }, correct: false },
      { id: "d", text: { en: "Weakness of the League of Nations", ms: "Kelemahan Liga Bangsa-Bangsa" }, correct: false },
    ],
    explanation: {
      en: "World War I ended centuries-old monarchies in Germany, Austria-Hungary, Russia, and the Ottoman Empire (T4 p. 57).",
      ms: "Perang Dunia Pertama menyebabkan keruntuhan pemerintahan beraja di Jerman, Austria-Hungary, Rusia dan Empayar Uthmaniyah (T4 m.s. 57).",
    },
  },
  {
    id: "sej-2025-k1-8",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q8",
    question: {
      en: "What was the core principle of building nationalism during the Meiji Restoration era in Japan?",
      ms: "Apakah prinsip asas pembinaan nasionalisme semasa era Pemulihan Meiji di Jepun?",
    },
    options: [
      { id: "a", text: { en: "Bushido", ms: "Bushido" }, correct: true },
      { id: "b", text: { en: "Kokokai", ms: "Kokokai" }, correct: false },
      { id: "c", text: { en: "Syonan-to", ms: "Syonan-to" }, correct: false },
      { id: "d", text: { en: "Koa Kunrenjo", ms: "Koa Kunrenjo" }, correct: false },
    ],
    explanation: {
      en: "Semangat Bushido (willingness to sacrifice for the ruler and nation) became the foundation of Japanese nationalism during the Meiji Restoration (T4 p. 27).",
      ms: "Semangat Bushido iaitu sikap sanggup menanggung risiko, bersungguh-sungguh dan berkorban demi negara menjadi asas pembinaan nasionalisme era Pemulihan Meiji (T4 m.s. 27).",
    },
  },
  {
    id: "sej-2025-k1-9",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q9",
    question: {
      en: "Success in the European war gave the Allied Powers confidence to confront Japan's expansionist policy. What action did the Allies take against Japan?",
      ms: "Kejayaan dalam perang di Eropah memberi keyakinan kepada Pihak Bersekutu untuk menghadapi dasar peluasan kuasa Jepun. Apakah tindakan Pihak Bersekutu terhadap Jepun?",
    },
    options: [
      { id: "a", text: { en: "Created the New Order in Asia", ms: "Mewujudkan Orde Baharu Asia" }, correct: false },
      { id: "b", text: { en: "Joined a Military Pact", ms: "Menyertai Pakatan Ketenteraan" }, correct: false },
      { id: "c", text: { en: "Conquered southern territories", ms: "Menguasai wilayah di selatan" }, correct: false },
      { id: "d", text: { en: "Imposed economic sanctions", ms: "Mengenakan sekatan ekonomi" }, correct: true },
    ],
    explanation: {
      en: "The US, Britain, and the Netherlands imposed economic sanctions halting trade and freezing Japanese assets to block raw materials for Japan's military (T4 p. 65).",
      ms: "Pihak Bersekutu (Amerika Syarikat, British dan Belanda) mengenakan sekatan ekonomi bagi menghalang Jepun memperoleh bahan mentah untuk industri dan perang (T4 m.s. 65).",
    },
  },
  {
    id: "sej-2025-k1-10",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q10",
    question: {
      en: "The Japanese attack on Malaya began with troops landing in Kelantan on 8 December 1941. What were the factors behind Japan's arrival in Malaya? (I: Emergence of a new ideology, II: Failure of the League of Nations, III: Exploitation of raw materials, IV: Strategic military importance)",
      ms: "Serangan Jepun di Tanah Melayu bermula dengan pendaratan tentera Jepun di Kelantan pada 8 Disember 1941. Apakah faktor kedatangan Jepun ke Tanah Melayu? (I: Kemunculan ideologi baharu, II: Kegagalan Liga Bangsa-Bangsa, III: Eksploitasi sumber bahan mentah, IV: Kepentingan strategik ketenteraan)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: true },
    ],
    explanation: {
      en: "Japan invaded Malaya to exploit raw materials like tin, rubber, and bauxite (III) and for Singapore's strategic military naval base (IV) (T4 p. 68).",
      ms: "Faktor kedatangan Jepun ialah mengeksploitasi bahan mentah (bijih timah, getah, bauksit) dan kepentingan strategik ketenteraan khususnya pangkalan tentera laut Singapura (T4 m.s. 68).",
    },
  },
  {
    id: "sej-2025-k1-11",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q11",
    question: {
      en: "During the conference of the Malay Rulers of Malaya and Sumatra in Singapore, the Japanese administration recognised the Malay Rulers. What form did this recognition take?",
      ms: "Dalam persidangan Raja-raja Tanah Melayu dan Sumatera di Singapura, pentadbiran Jepun telah mengiktiraf Raja-raja Melayu. Apakah bentuk pengiktirafan tersebut?",
    },
    options: [
      { id: "a", text: { en: "Determining tax collection", ms: "Menentukan kutipan cukai" }, correct: false },
      { id: "b", text: { en: "Assisting administrative powers", ms: "Membantu kuasa mentadbir" }, correct: false },
      { id: "c", text: { en: "Becoming the head of Islam", ms: "Menjadi ketua agama Islam" }, correct: true },
      { id: "d", text: { en: "Granting legislative power", ms: "Memberikan kuasa perundangan" }, correct: false },
    ],
    explanation: {
      en: "At the January 1943 Singapore conference, Japan recognised the Sultans as heads of Islamic affairs and Malay customs with pre-war pensions, though under Japanese supervision (T4 p. 71).",
      ms: "Jepun mengiktiraf kedudukan Raja-raja Melayu sebagai ketua dalam hal ehwal agama Islam dan adat Melayu serta dibayar pencen seperti sebelum perang (T4 m.s. 71).",
    },
  },
  {
    id: "sej-2025-k1-12",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q12",
    question: {
      en: "After Japan surrendered, Bintang Tiga took the opportunity to control Malaya's administration for 14 days. What was the impact of Bintang Tiga's rule on the Malays?",
      ms: "Selepas Jepun menyerah kalah, Bintang Tiga mengambil kesempatan menguasai pemerintahan di Tanah Melayu selama 14 hari. Apakah kesan penguasaan Bintang Tiga terhadap orang Melayu?",
    },
    options: [
      { id: "a", text: { en: "Malays opposed the Fi-Sabilillah movement", ms: "Orang Melayu menentang gerakan Fi-Sabilillah" }, correct: false },
      { id: "b", text: { en: "Malays realised the importance of peace", ms: "Orang Melayu sedar tentang kepentingan perdamaian" }, correct: true },
      { id: "c", text: { en: "Malay Rulers supported Bintang Tiga's rule", ms: "Raja-raja Melayu menyokong penguasaan Bintang Tiga" }, correct: false },
      { id: "d", text: { en: "Malay leaders enforced military law", ms: "Pemimpin Melayu melaksanakan undang-undang tentera" }, correct: false },
    ],
    explanation: {
      en: "Following violent clashes between Bintang Tiga and the Malay Fi-Sabilillah defence groups, Malay leaders and Rulers realised the importance of peace and negotiation (e.g., Dato' Onn Jaafar in Batu Pahat) (T4 p. 84).",
      ms: "Pertembungan dengan Bintang Tiga serta kebangkitan Gerakan Fi-Sabilillah menyedarkan pemimpin dan Raja-raja Melayu tentang kepentingan perdamaian dan kompromi bagi mengelak konflik kaum (T4 m.s. 84).",
    },
  },
  {
    id: "sej-2025-k1-13",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q13",
    question: {
      en: "The British Military Administration (BMA) was introduced in 1945 to restore stability and peace in Malaya. Why did the BMA fail to carry out this task?",
      ms: "British Military Administration (BMA) diperkenalkan pada tahun 1945 bertujuan untuk mengembalikan kestabilan dan keamanan di Tanah Melayu. Mengapakah BMA tidak berjaya melaksanakan tugas tersebut?",
    },
    options: [
      { id: "a", text: { en: "Opposition from local leaders", ms: "Penentangan pemimpin tempatan" }, correct: false },
      { id: "b", text: { en: "Implementation of curfews", ms: "Pelaksanaan perintah berkurung" }, correct: false },
      { id: "c", text: { en: "Increase in criminal activities", ms: "Peningkatan kegiatan jenayah" }, correct: true },
      { id: "d", text: { en: "Spread of infectious diseases", ms: "Penularan wabak penyakit" }, correct: false },
    ],
    explanation: {
      en: "To restore stability and security, the BMA tried to disband MPAJA and collect weapons, but failed to curb rising crime, violence, secret societies, and racial tension (T4 p. 94).",
      ms: "BMA gagal mengembalikan kestabilan dan keamanan kerana gagal mengumpul senjata MPAJA serta membanteras kegiatan jenayah, keganasan dan kongsi gelap yang meningkat (T4 m.s. 94).",
    },
  },
  {
    id: "sej-2025-k1-14",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q14",
    question: {
      en: "Why did the Malays accept the Federation of Malaya 1948 but reject the Malayan Union 1946?",
      ms: "Mengapakah orang Melayu menerima Persekutuan Tanah Melayu 1948 tetapi menolak Malayan Union 1946?",
    },
    options: [
      { id: "a", text: { en: "Rulers held absolute power", ms: "Raja berkuasa mutlak" }, correct: false },
      { id: "b", text: { en: "Special rights were guaranteed", ms: "Hak istimewa terjamin" }, correct: true },
      { id: "c", text: { en: "Loose citizenship conditions", ms: "Syarat kerakyatan longgar" }, correct: false },
      { id: "d", text: { en: "Distribution of power was ended", ms: "Pengagihan kuasa ditamatkan" }, correct: false },
    ],
    explanation: {
      en: "The Federation of Malaya Agreement 1948 restored the sovereignty of the Malay Rulers, tightened citizenship rules, and guaranteed the special position of the Malays (T4 p. 136).",
      ms: "Persekutuan Tanah Melayu 1948 memulihkan kedudukan Raja-raja Melayu, mengetatkan syarat kewarganegaraan dan menjamin kedudukan istimewa orang Melayu (T4 m.s. 136).",
    },
  },
  {
    id: "sej-2025-k1-15",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q15",
    question: {
      en: "Why was the Communist Party of Malaya (PKM) pressed with the conditions of the 1955 Baling Talks? (I: Refused to surrender, II: Unwilling to lay down arms, III: International communist recommendation, IV: Inadequate compensation)",
      ms: "Mengapakah Parti Komunis Malaya (PKM) dipaksa menerima syarat Rundingan Baling pada tahun 1955? (I: Enggan menyerah diri, II: Tidak mahu meletakkan senjata, III: Saranan komunis antarabangsa, IV: Pampasan tidak setimpal)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: true },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "At the 1955 Baling Talks, Tunku Abdul Rahman demanded PKM dissolve, lay down arms, and surrender; PKM's refusal to surrender (I) and lay down arms unconditionally (II) caused the talks to fail (T4 p. 160).",
      ms: "Dalam Rundingan Baling 1955, kerajaan menuntut PKM membubarkan parti, meletakkan senjata dan menyerah diri, namun PKM enggan menyerah diri (I) serta tidak mahu meletakkan senjata tanpa syarat (II) (T4 m.s. 160).",
    },
  },
  {
    id: "sej-2025-k1-16",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q16",
    question: {
      en: "On 1 July 1946, Vyner Brooke ceded Sarawak to the British. What was the factor behind this cession?",
      ms: "Pada 1 Julai 1946, Vyner Brooke menyerahkan Sarawak kepada British. Apakah faktor penyerahan tersebut?",
    },
    options: [
      { id: "a", text: { en: "People's support", ms: "Sokongan rakyat" }, correct: false },
      { id: "b", text: { en: "Indigenous demands", ms: "Tuntutan peribumi" }, correct: false },
      { id: "c", text: { en: "Pressure from chiefs", ms: "Desakan pembesar" }, correct: false },
      { id: "d", text: { en: "Financial problems", ms: "Masalah kewangan" }, correct: true },
    ],
    explanation: {
      en: "Vyner Brooke ceded Sarawak due to succession issues, pressure from the British government, and severe post-WWII financial problems in rebuilding Sarawak (T4 p. 107).",
      ms: "Vyner Brooke menyerahkan Sarawak kepada British kerana masalah pewarisan takhta, desakan kerajaan British dan masalah kewangan untuk memulihkan Sarawak selepas Perang Dunia Kedua (T4 m.s. 107).",
    },
  },
  {
    id: "sej-2025-k1-17",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q17",
    question: {
      en: "The Sungkit Berdarah incident led to the assassination of Governor Duncan Stewart by Rukun 13. What was the impact of this event on the people of Sarawak?",
      ms: "Peristiwa Sungkit Berdarah membawa kepada pembunuhan Gabenor Duncan Steward oleh Rukun 13. Apakah kesan peristiwa tersebut terhadap penduduk Sarawak?",
    },
    options: [
      { id: "a", text: { en: "Created political stability", ms: "Mewujudkan kestabilan politik" }, correct: false },
      { id: "b", text: { en: "Caused racial division", ms: "Mewujudkan perpecahan kaum" }, correct: false },
      { id: "c", text: { en: "Reduced people's resistance", ms: "Mengurangkan penentangan rakyat" }, correct: false },
      { id: "d", text: { en: "Awakened the spirit of nationalism", ms: "Membangkitkan semangat nasionalisme" }, correct: true },
    ],
    explanation: {
      en: "Although the British crushed the anti-cession movement and executed Rosli Dhoby, the Sungkit Berdarah incident awakened nationalist spirit among Sarawakians (T4 p. 112).",
      ms: "Walaupun gerakan antipenyerahan berjaya dipatahkan oleh British, peristiwa Sungkit Berdarah telah membangkitkan semangat nasionalisme dalam kalangan masyarakat Sarawak (T4 m.s. 112).",
    },
  },
  {
    id: "sej-2025-k1-18",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q18",
    question: {
      en: "The Working Committee drafting the Federation of Malaya Agreement 1948 consisted of Representatives of the Malay Rulers, Representatives of the British Government, and UMNO Representatives. Why did radical Malay nationalists reject its formation?",
      ms: "Maklumat berikut berkaitan keahlian Jawatankuasa Kerja yang merangka Perjanjian Persekutuan Tanah Melayu 1948: Wakil Raja-raja Melayu, Wakil kerajaan British, Wakil UMNO. Mengapakah golongan nasionalis Melayu radikal menolak penubuhan jawatankuasa tersebut?",
    },
    options: [
      { id: "a", text: { en: "No representation in the negotiations", ms: "Tiada wakil dalam perundingan" }, correct: true },
      { id: "b", text: { en: "People's Constitution was rejected", ms: "Perlembagaan Rakyat ditolak" }, correct: false },
      { id: "c", text: { en: "National sovereignty was threatened", ms: "Kedaulatan negara terancam" }, correct: false },
      { id: "d", text: { en: "Indigenous rights were undermined", ms: "Hak peribumi terjejas" }, correct: false },
    ],
    explanation: {
      en: "Radical Malay nationalists (such as PKMM) opposed the Working Committee because the talks were closed-door and excluded their representatives (T4 p. 128).",
      ms: "Golongan nasionalis Melayu radikal membantah Jawatankuasa Kerja kerana perundingan dijalankan secara tertutup tanpa melibatkan wakil mereka (T4 m.s. 128).",
    },
  },
  {
    id: "sej-2025-k1-19",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q19",
    question: {
      en: "Ahmad Boestamam was the leader of Angkatan Pemuda Insaf (API) founded in 1946. What was the goal of this organisation?",
      ms: "Ahmad Boestamam merupakan pemimpin pertubuhan Angkatan Pemuda Insaf (API) yang ditubuhkan pada tahun 1946. Apakah matlamat pertubuhan tersebut?",
    },
    options: [
      { id: "a", text: { en: "Demand indigenous rights", ms: "Menuntut hak peribumi" }, correct: false },
      { id: "b", text: { en: "Unite the population", ms: "Menyatupadukan penduduk" }, correct: false },
      { id: "c", text: { en: "Fight for independence", ms: "Memperjuangkan kemerdekaan" }, correct: true },
      { id: "d", text: { en: "Preserve language interests", ms: "Memelihara kepentingan bahasa" }, correct: false },
    ],
    explanation: {
      en: "API aimed to fight for an independent nation, democracy, social justice, and people-centred economics, famously using the slogan 'Merdeka dengan Darah' (T4 p. 172).",
      ms: "API bermatlamat memperjuangkan kemerdekaan negara, pemerintahan demokrasi dan keadilan sosial menerusi risalah Testament Politik API (T4 m.s. 172).",
    },
  },
  {
    id: "sej-2025-k1-20",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q20",
    question: {
      en: "In the 1954 state-level elections, the UMNO-MCA Alliance won 226 out of 268 seats. Why did the party achieve such a major victory?",
      ms: "Maklumat berikut berkaitan pilihan raya peringkat negeri 1954: Parti Perikatan UMNO-MCA memenangi 226 daripada 268 kerusi. Mengapakah parti tersebut memperoleh kejayaan besar?",
    },
    options: [
      { id: "a", text: { en: "Preparation towards independence", ms: "Persediaan ke arah kemerdekaan" }, correct: false },
      { id: "b", text: { en: "Selection of constituencies", ms: "Pemilihan kawasan pilihan raya" }, correct: false },
      { id: "c", text: { en: "Prominence of contesting candidates", ms: "Ketokohan calon bertanding" }, correct: false },
      { id: "d", text: { en: "Cooperation between races", ms: "Kerjasama antara kaum" }, correct: true },
    ],
    explanation: {
      en: "The Alliance's landslide victory in 1954 showed strong voter support for inter-racial cooperation and compromise between UMNO and MCA (T4 p. 197).",
      ms: "Kemenangan besar Parti Perikatan (UMNO-MCA) membuktikan penerimaan rakyat terhadap kerjasama dan permuafakatan antara kaum (T4 m.s. 197).",
    },
  },
  {
    id: "sej-2025-k1-21",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q21",
    question: {
      en: "Why does Malaysia hold general elections every five years?",
      ms: "Mengapakah Malaysia mengadakan pilihan raya umum setiap lima tahun sekali?",
    },
    options: [
      { id: "a", text: { en: "Encourage political party competition", ms: "Menggalakkan persaingan parti politik" }, correct: false },
      { id: "b", text: { en: "Choose a stable and strong government", ms: "Memilih kerajaan yang mantap" }, correct: true },
      { id: "c", text: { en: "Continue national heritage", ms: "Meneruskan warisan bangsa" }, correct: false },
      { id: "d", text: { en: "Guarantee public welfare", ms: "Menjamin kesejahteraan awam" }, correct: false },
    ],
    explanation: {
      en: "Periodic general elections every five years allow citizens to exercise their democratic right to choose a capable, stable government (T4 p. 194).",
      ms: "Pilihan raya umum diadakan setiap lima tahun sekali supaya rakyat dapat memilih kerajaan yang mantap dan berwibawa dalam sistem demokrasi (T4 m.s. 194).",
    },
  },
  {
    id: "sej-2025-k1-22",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q22",
    question: {
      en: "What was a key term of reference contained in the drafting of the Federation of Malaya Agreement 1957?",
      ms: "Apakah terma rujukan utama yang terkandung dalam Perjanjian Persekutuan 1957?",
    },
    options: [
      { id: "a", text: { en: "A strong State Government", ms: "Kerajaan Negeri yang kukuh" }, correct: false },
      { id: "b", text: { en: "Preserving national sovereignty", ms: "Memelihara kedaulatan negara" }, correct: false },
      { id: "c", text: { en: "Citizenship based on birthplace", ms: "Kewarganegaraan berasaskan tempat lahir" }, correct: false },
      { id: "d", text: { en: "Guaranteeing the special position of the Malays", ms: "Menjamin kedudukan istimewa orang Melayu" }, correct: true },
    ],
    explanation: {
      en: "The Reid Commission's terms of reference included creating a strong federal government, safeguarding Rulers as constitutional monarchs, a common nationality, and protecting the special position of the Malays and legitimate interests of other communities (T4 p. 220).",
      ms: "Antara terma rujukan utama Suruhanjaya Perlembagaan 1957 ialah menjaga kedudukan istimewa orang Melayu dan kepentingan sah kaum lain, kerajaan pusat yang kuat serta kewarganegaraan yang sama (T4 m.s. 220).",
    },
  },
  {
    id: "sej-2025-k1-23",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q23",
    question: {
      en: "The following figures played major roles in the nation's independence: Tunku Abdul Rahman, Ong Yoke Lin, V.T. Sambanthan. Which values can be emulated from them? (I: Politeness, II: Thriftiness, III: Consensus, IV: Openness)",
      ms: "Tokoh berikut berperanan besar dalam kemerdekaan negara: Tunku Abdul Rahman, Ong Yoke Lin, V.T. Sambanthan. Apakah nilai yang boleh dicontohi daripada tokoh tersebut? (I: Bersopan santun, II: Berjimat cermat, III: Muafakat, IV: Keterbukaan)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: true },
    ],
    explanation: {
      en: "Leaders of UMNO, MCA, and MIC demonstrated consensus (III) and openness/tolerance (IV) in negotiating the Federal Constitution for independence (T4 p. 223).",
      ms: "Pemimpin pelbagai kaum tersebut mengamalkan semangat muafakat (III) dan keterbukaan (IV) dalam rundingan mencapai kemerdekaan negara (T4 m.s. 223).",
    },
  },
  {
    id: "sej-2025-k1-24",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q24",
    question: {
      en: "The Union Jack flag was lowered on the eve of independence. What was the impact of this event on Malaya?",
      ms: "Bendera Union Jack diturunkan pada malam ambang kemerdekaan. Apakah kesan peristiwa tersebut kepada Tanah Melayu?",
    },
    options: [
      { id: "a", text: { en: "Influx of immigrants ended", ms: "Kemasukan imigran berakhir" }, correct: false },
      { id: "b", text: { en: "Emergence of a sovereign nation", ms: "Wujudnya negara yang berdaulat" }, correct: true },
      { id: "c", text: { en: "Restored absolute monarchy", ms: "Mengembalikan raja berkuasa mutlak" }, correct: false },
      { id: "d", text: { en: "Communist threat was eradicated", ms: "Ancaman komunis berjaya dibanteras" }, correct: false },
    ],
    explanation: {
      en: "Lowering the Union Jack at midnight on 30 August 1957 symbolised the end of British colonial rule and the birth of a free, sovereign nation (T4 p. 238).",
      ms: "Penurunan bendera Union Jack menandakan berakhirnya penjajahan British dan wujudnya Persekutuan Tanah Melayu sebagai sebuah negara yang merdeka dan berdaulat (T4 m.s. 238).",
    },
  },
  {
    id: "sej-2025-k1-25",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q25",
    question: {
      en: "Which of the following relates to the Sovereignty of Law (Kedaulatan Undang-undang)?",
      ms: "Antara berikut, yang manakah berkaitan dengan kedaulatan undang-undang?",
    },
    options: [
      { id: "a", text: { en: "Formation of a nation-state", ms: "Pembentukan negara bangsa" }, correct: false },
      { id: "b", text: { en: "King as supreme ruler", ms: "Raja pemerintah kuasa tertinggi" }, correct: false },
      { id: "c", text: { en: "Obeyed by both government and citizens", ms: "Dipatuhi oleh kerajaan dan rakyat" }, correct: true },
      { id: "d", text: { en: "Absolute monarchical system", ms: "Sistem pemerintah berkuasa mutlak" }, correct: false },
    ],
    explanation: {
      en: "Rule of law (kedaulatan undang-undang) means the Constitution and laws apply equally and must be obeyed by both the government and all citizens (T5 p. 7).",
      ms: "Kedaulatan undang-undang bermaksud kerajaan dan rakyat keseluruhannya terikat serta wajib mematuhi undang-undang demi menjamin keadilan dan keamanan (T5 m.s. 7).",
    },
  },
  {
    id: "sej-2025-k1-26",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q26",
    question: {
      en: "The Federation of Malaya Constitution 1957 was amended following the formation of Malaysia. What was the purpose of this amendment?",
      ms: "Perlembagaan Persekutuan Tanah Melayu 1957 telah dipinda selepas pembentukan Malaysia. Apakah tujuan pindaan tersebut?",
    },
    options: [
      { id: "a", text: { en: "Insert new clauses", ms: "Memasukkan klausa baharu" }, correct: true },
      { id: "b", text: { en: "Divide parliamentary seats", ms: "Membahagikan kerusi Parlimen" }, correct: false },
      { id: "c", text: { en: "Prevent communist threats", ms: "Mengelakkan ancaman komunis" }, correct: false },
      { id: "d", text: { en: "Strengthen the power of the Yang di-Pertuan Agong", ms: "Mengukuhkan kuasa Yang di-Pertuan Agong" }, correct: false },
    ],
    explanation: {
      en: "The 1963 constitutional amendment inserted new clauses to accommodate Sabah, Sarawak, and Singapore (such as the Federal Court, Borneo High Court, and Yang di-Pertua Negeri) (T5 p. 30).",
      ms: "Pindaan Perlembagaan 1963 bertujuan memasukkan klausa baharu pada bahagian tertentu bagi menyesuaikan peruntukan dengan kemasukan Sarawak, Sabah dan Singapura (T5 m.s. 30).",
    },
  },
  {
    id: "sej-2025-k1-27",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q27",
    question: {
      en: "Parliament is the highest legislative body in Malaysia. What is the role of Parliament?",
      ms: "Parlimen adalah badan perundangan tertinggi Malaysia. Apakah peranan Parlimen?",
    },
    options: [
      { id: "a", text: { en: "Interpreting the Federal Constitution", ms: "Mentafsir Perlembagaan Persekutuan" }, correct: false },
      { id: "b", text: { en: "Implementing national development", ms: "Melaksanakan pembangunan negara" }, correct: false },
      { id: "c", text: { en: "Amending laws", ms: "Membuat pindaan undang-undang" }, correct: true },
      { id: "d", text: { en: "Adjudicating disputes among citizens", ms: "Mengadili pertikaian antara rakyat" }, correct: false },
    ],
    explanation: {
      en: "Parliament's core legislative role is to enact, amend, and pass federal laws (while the Judiciary interprets laws/settles disputes and the Executive implements policies) (T5 p. 53).",
      ms: "Parlimen merupakan badan perundangan yang berperanan menggubal serta membuat pindaan undang-undang Persekutuan (T5 m.s. 53).",
    },
  },
  {
    id: "sej-2025-k1-28",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q28",
    question: {
      en: "The Concurrent List (Senarai Bersama) allows Parliament and State Legislative Assemblies (DUN) to legislate on the same matters. Which items are in the Concurrent List? (I: Public welfare, II: Citizenship, III: Local government, IV: Wildlife protection)",
      ms: "Senarai Bersama membolehkan Parlimen dan Dewan Undangan Negeri (DUN) menggubal undang-undang untuk perkara yang sama. Perkara yang terkandung dalam Senarai Bersama ialah (I: kebajikan awam, II: kewarganegaraan, III: kerajaan tempatan, IV: perlindungan hidupan liar)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: true },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Public welfare (I) and wildlife protection/national parks (IV) fall under the Concurrent List; citizenship is Federal and local government is State (T5 p. 70).",
      ms: "Kebajikan awam (I) dan perlindungan hidupan liar serta taman negara (IV) terletak di bawah Senarai Bersama, manakala kewarganegaraan di bawah Senarai Persekutuan dan kerajaan tempatan di bawah Senarai Negeri (T5 m.s. 70).",
    },
  },
  {
    id: "sej-2025-k1-29",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q29",
    question: {
      en: "The idea of the Malaysia federation involved uniting former British colonies in Southeast Asia. What was the aim of this proposal?",
      ms: "Idea gagasan Malaysia ialah menggabungkan bekas tanah jajahan British di Asia Tenggara. Apakah tujuan gagasan tersebut?",
    },
    options: [
      { id: "a", text: { en: "Streamline the administrative system", ms: "Melicinkan sistem pentadbiran" }, correct: true },
      { id: "b", text: { en: "Increase administrative opportunities", ms: "Meningkatkan peluang pentadbiran" }, correct: false },
      { id: "c", text: { en: "Encourage inflow of investors", ms: "Menggalakkan kemasukan pelabur" }, correct: false },
      { id: "d", text: { en: "Strengthen diplomatic relations", ms: "Mengukuhkan hubungan diplomatik" }, correct: false },
    ],
    explanation: {
      en: "British officials originally proposed combining British territories in Southeast Asia into one administrative and economic system to simplify and streamline governance (T5 p. 90).",
      ms: "Pegawai British mencadangkan penggabungan wilayah penguasaan British dalam satu sistem pentadbiran dan ekonomi bagi melicinkan serta memudahkan pentadbiran (T5 m.s. 90).",
    },
  },
  {
    id: "sej-2025-k1-30",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q30",
    question: {
      en: "On 30 September 1965, power in Indonesia shifted to General Suharto. What was the impact of this event on Malaysia?",
      ms: "Maklumat berikut berkaitan perubahan politik di Indonesia: Tarikh 30 September 1965 — Peralihan kuasa kepada Jeneral Suharto. Apakah kesan peristiwa tersebut terhadap Malaysia?",
    },
    options: [
      { id: "a", text: { en: "Change in national borders", ms: "Perubahan sempadan negara" }, correct: false },
      { id: "b", text: { en: "Expansion of communist influence", ms: "Pengaruh komunis meluas" }, correct: false },
      { id: "c", text: { en: "End of the Confrontation policy", ms: "Dasar konfrontasi tamat" }, correct: true },
      { id: "d", text: { en: "End of the monarchical system", ms: "Sistem beraja berakhir" }, correct: false },
    ],
    explanation: {
      en: "General Suharto's rise ended Sukarno's Confrontation (Konfrontasi) against Malaysia through peace talks signed in August 1966 (T5 p. 109).",
      ms: "Peralihan kuasa kepada Jeneral Suharto membawa kepada rundingan damai yang menamatkan dasar Konfrontasi Indonesia terhadap Malaysia pada tahun 1966 (T5 m.s. 109).",
    },
  },
  {
    id: "sej-2025-k1-31",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q31",
    question: {
      en: "Why was the proclamation of the formation of Malaysia, originally scheduled for 31 August 1963, postponed?",
      ms: "Mengapakah pengisytiharan pembentukan Malaysia yang dirancang pada 31 Ogos 1963 ditangguhkan?",
    },
    options: [
      { id: "a", text: { en: "Communist threat in Southeast Asia", ms: "Ancaman komunis Asia Tenggara" }, correct: false },
      { id: "b", text: { en: "Boycott by local residents", ms: "Pemulauan penduduk tempatan" }, correct: false },
      { id: "c", text: { en: "Objection from Indonesian leaders", ms: "Bantahan pemimpin Indonesia" }, correct: true },
      { id: "d", text: { en: "Request of the Malay Rulers", ms: "Permintaan Raja-raja Melayu" }, correct: false },
    ],
    explanation: {
      en: "Objections from Indonesia and the Philippines prompted a UN fact-finding mission in Sabah and Sarawak whose report was only completed on 14 September 1963, postponing Malaysia Day to 16 September 1963 (T5 p. 104).",
      ms: "Bantahan pemimpin Indonesia dan Filipina menyebabkan misi PBB meninjau pandangan penduduk Sarawak dan Sabah sehingga laporan siap pada 14 September 1963, lalu pembentukan Malaysia diisytiharkan pada 16 September 1963 (T5 m.s. 104).",
    },
  },
  {
    id: "sej-2025-k1-32",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q32",
    question: {
      en: "Why was the Constitution of the Federation of Malaya amended in 1963?",
      ms: "Mengapakah Perlembagaan Persekutuan Tanah Melayu dipinda pada tahun 1963?",
    },
    options: [
      { id: "a", text: { en: "Implementation of elections", ms: "Pelaksanaan pilihan raya" }, correct: false },
      { id: "b", text: { en: "Formation of Malaysia", ms: "Pembentukan Malaysia" }, correct: true },
      { id: "c", text: { en: "Dissolution of Parliament", ms: "Pembubaran Parlimen" }, correct: false },
      { id: "d", text: { en: "Lifting of the Emergency", ms: "Pemansuhan darurat" }, correct: false },
    ],
    explanation: {
      en: "The 1963 constitutional amendments incorporated Sarawak, Sabah, and Singapore into the newly formed Federation of Malaysia (T5 p. 30).",
      ms: "Perlembagaan Persekutuan Tanah Melayu dipinda pada tahun 1963 berikutan pembentukan Malaysia yang menggabungkan Tanah Melayu, Sarawak, Sabah dan Singapura (T5 m.s. 30).",
    },
  },
  {
    id: "sej-2025-k1-33",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q33",
    question: {
      en: "What immediate action did the government take to halt the racial riots on 13 May 1969?",
      ms: "Apakah tindakan serta-merta yang diambil oleh kerajaan untuk menghentikan peristiwa rusuhan kaum pada 13 Mei 1969?",
    },
    options: [
      { id: "a", text: { en: "Censorship of fake news", ms: "Penapisan berita palsu" }, correct: false },
      { id: "b", text: { en: "Proclamation of a state of emergency", ms: "Pengisytiharan perintah darurat" }, correct: true },
      { id: "c", text: { en: "Resettlement of communities", ms: "Penempatan semula masyarakat" }, correct: false },
      { id: "d", text: { en: "Strengthening security forces", ms: "Pemerkasaan pasukan keselamatan" }, correct: false },
    ],
    explanation: {
      en: "The Yang di-Pertuan Agong proclaimed a state of emergency on 16 May 1969, suspending Parliament and forming MAGERAN to restore law and order (T5 p. 129).",
      ms: "Kerajaan mengisytiharkan perintah darurat serta-merta dan menubuhkan MAGERAN bagi mengawal keadaan dan memulihkan keamanan negara (T5 m.s. 129).",
    },
  },
  {
    id: "sej-2025-k1-34",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q34",
    question: {
      en: "The challenges leading to Singapore's separation from Malaysia included demands for a common market, additional taxes on Singapore, and interest on a RM150 million loan. Why did these challenges occur?",
      ms: "Maklumat berikut berkaitan cabaran pemisahan Singapura daripada Malaysia: Tuntutan pasaran bersama, Cukai tambahan terhadap Singapura, Faedah pinjaman RM150 juta. Mengapakah cabaran tersebut terjadi?",
    },
    options: [
      { id: "a", text: { en: "Foreign instigation", ms: "Hasutan kuasa asing" }, correct: false },
      { id: "b", text: { en: "Communist party provocation", ms: "Provokasi parti komunis" }, correct: false },
      { id: "c", text: { en: "Emergence of radical groups", ms: "Kemunculan golongan radikal" }, correct: false },
      { id: "d", text: { en: "Failure of negotiations", ms: "Kegagalan rundingan" }, correct: true },
    ],
    explanation: {
      en: "Economic disputes between the Federal Government and Singapore persisted due to failed negotiations over the common market, federal taxation, and the RM150 million Sabah-Sarawak development loan (T5 p. 120).",
      ms: "Pertikaian ekonomi antara Kerajaan Persekutuan dengan Singapura berlaku akibat kegagalan rundingan mengenai pasaran bersama, cukai tambahan serta faedah pinjaman RM150 juta (T5 m.s. 120).",
    },
  },
  {
    id: "sej-2025-k1-35",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q35",
    question: {
      en: "What was the factor behind Singapore's separation from Malaysia in 1965?",
      ms: "Apakah faktor pemisahan Singapura daripada Malaysia pada tahun 1965?",
    },
    options: [
      { id: "a", text: { en: "Communist threat", ms: "Ancaman komunis" }, correct: false },
      { id: "b", text: { en: "Election results", ms: "Keputusan pilihan raya" }, correct: false },
      { id: "c", text: { en: "State Council protest", ms: "Bantahan Majlis Negeri" }, correct: false },
      { id: "d", text: { en: "Conflict among leaders", ms: "Konflik antara pemimpin" }, correct: true },
    ],
    explanation: {
      en: "Political conflict between PAP leaders (Lee Kuan Yew's 'Malaysian Malaysia' campaign) and Alliance leaders, alongside economic and racial tensions, led to separation (T5 p. 119).",
      ms: "Konflik antara pemimpin PAP dan Perikatan (termasuk kempen 'Malaysian Malaysia'), selain isu ekonomi dan ketegangan kaum, menjadi faktor pemisahan Singapura (T5 m.s. 119).",
    },
  },
  {
    id: "sej-2025-k1-36",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q36",
    question: {
      en: "The principles of the National Culture Policy (Dasar Kebudayaan Kebangsaan) are: other suitable cultures, Islam as an important element, and the culture of the indigenous people of the region. How do these principles shape national identity?",
      ms: "Maklumat berikut berkaitan prinsip Dasar Kebudayaan Kebangsaan: Kebudayaan lain yang sesuai, Islam sebagai unsur penting, Kebudayaan rakyat asal. Bagaimanakah prinsip tersebut membentuk identiti negara?",
    },
    options: [
      { id: "a", text: { en: "Uphold national heritage", ms: "Memartabat warisan bangsa" }, correct: false },
      { id: "b", text: { en: "Foster a distinguished national character", ms: "Memupuk keperibadian unggul" }, correct: true },
      { id: "c", text: { en: "Improve quality of life", ms: "Meningkatkan kualiti kehidupan" }, correct: false },
      { id: "d", text: { en: "Produce a knowledgeable society", ms: "Melahirkan masyarakat berilmu" }, correct: false },
    ],
    explanation: {
      en: "A core objective of the National Culture Policy is to foster and preserve a distinct, distinguished national personality/identity (keperibadian kebangsaan) (T5 p. 151).",
      ms: "Salah satu matlamat utama Dasar Kebudayaan Kebangsaan adalah memupuk dan memelihara keperibadian kebangsaan yang unggul sebagai identiti negara (T5 m.s. 151).",
    },
  },
  {
    id: "sej-2025-k1-37",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q37",
    question: {
      en: "How did the New Economic Policy (DEB) from 1970 to 1990 bring fairness to all races?",
      ms: "Bagaimanakah Dasar Ekonomi Baru 1970 hingga 1990 dapat memberi keadilan kepada semua kaum?",
    },
    options: [
      { id: "a", text: { en: "Ending illiteracy", ms: "Menamatkan buta huruf" }, correct: false },
      { id: "b", text: { en: "Achieving development", ms: "Menjayakan pembangunan" }, correct: false },
      { id: "c", text: { en: "Restructuring society", ms: "Menyusun semula masyarakat" }, correct: true },
      { id: "d", text: { en: "Increasing the population", ms: "Meningkatkan jumlah penduduk" }, correct: false },
    ],
    explanation: {
      en: "DEB had a two-pronged strategy: eradicating poverty regardless of race and restructuring society to eliminate ethnic identification by economic function (T5 p. 167).",
      ms: "DEB melaksanakan strategi serampang dua mata iaitu membasmi kemiskinan tanpa mengira kaum dan menyusun semula masyarakat untuk menghapuskan pengenalan kaum mengikut fungsi ekonomi (T5 m.s. 167).",
    },
  },
  {
    id: "sej-2025-k1-38",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q38",
    question: {
      en: "What was the goal of the cooperation between the Federal Land Development Authority (FELDA) and Yayasan Sabah?",
      ms: "Apakah matlamat kerjasama Lembaga Kemajuan Tanah Persekutuan (FELDA) dan Yayasan Sabah?",
    },
    options: [
      { id: "a", text: { en: "Conducting research and development", ms: "Melaksanakan penyelidikan dan pembangunan" }, correct: false },
      { id: "b", text: { en: "Increasing Bumiputera equity ownership", ms: "Menambah pemilikan saham bumiputera" }, correct: false },
      { id: "c", text: { en: "Strengthening the domestic market", ms: "Memperkasakan pasaran tempatan" }, correct: false },
      { id: "d", text: { en: "Opening new agricultural land", ms: "Membuka tanah pertanian baharu" }, correct: true },
    ],
    explanation: {
      en: "FELDA partnered with Yayasan Sabah to open new agricultural land schemes in Sabah, such as Felda Wilayah Sahabat (Lahad Datu) and Felda Umas (Tawau) (T5 p. 170).",
      ms: "Kerjasama FELDA dan Yayasan Sabah bertujuan membuka tanah pertanian baharu secara teratur seperti Felda Wilayah Sahabat di Lahad Datu dan Felda Umas di Tawau (T5 m.s. 170).",
    },
  },
  {
    id: "sej-2025-k1-39",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q39",
    question: {
      en: "Why did Malaysia oppose the Apartheid Policy practised in South Africa?",
      ms: "Mengapakah Malaysia menentang Dasar Aparteid yang diamalkan di Afrika Selatan?",
    },
    options: [
      { id: "a", text: { en: "Obstructing religious freedom", ms: "Menghalang kebebasan beragama" }, correct: false },
      { id: "b", text: { en: "Abolishing the monarchy", ms: "Menghapus sistem beraja" }, correct: false },
      { id: "c", text: { en: "Violating human rights", ms: "Mencabuli hak asasi" }, correct: true },
      { id: "d", text: { en: "Restricting national exports", ms: "Menyekat eksport negara" }, correct: false },
    ],
    explanation: {
      en: "Malaysia opposed Apartheid because racial segregation and discrimination against the black majority severely violated universal human rights (T5 p. 207).",
      ms: "Malaysia menentang Dasar Aparteid kerana dasar pemisahan dan diskriminasi kaum tersebut mencabuli hak asasi manusia sejagat (T5 m.s. 207).",
    },
  },
  {
    id: "sej-2025-k1-40",
    type: "SELECT",
    yearTag: "SPMU 2025 K1 • Q40",
    question: {
      en: "What reason did developed nations give for launching the anti-palm oil campaign against Malaysian palm oil?",
      ms: "Apakah alasan negara maju melancarkan gerakan antiminyak kelapa sawit keluaran Malaysia?",
    },
    options: [
      { id: "a", text: { en: "Contains hazardous substances", ms: "Mengandungi bahan berbahaya" }, correct: false },
      { id: "b", text: { en: "Pollutes the environment", ms: "Mencemarkan alam sekitar" }, correct: true },
      { id: "c", text: { en: "Harms health levels", ms: "Menjejaskan tahap kesihatan" }, correct: false },
      { id: "d", text: { en: "Causes tax increases", ms: "Menyebabkan kenaikan cukai" }, correct: false },
    ],
    explanation: {
      en: "European environmental NGOs claimed palm oil cultivation polluted the environment and destroyed forests/wildlife habitats, while US soybean producers also campaigned against its competition (T5 p. 228).",
      ms: "NGO pencinta alam di Eropah mendakwa penanaman kelapa sawit mencemarkan alam sekitar, memusnahkan hutan dan mengancam hidupan liar (T5 m.s. 228).",
    },
  },
];

export const SEJARAH_2025_K2_SECTIONS: Paper2SectionQuestion[] = [
  {
    id: "sej-2025-k2-q1",
    section: "A",
    questionNumber: 1,
    totalMarks: 10,
    stem: {
      en: "Socio-cultural and political associations established in the early 20th century, their objectives, and how school clubs and uniformed bodies foster patriotism.",
      ms: "Persatuan bersifat sosiobudaya dan politik awal abad ke-20, tujuan penubuhan serta peranan kegiatan berpersatuan dan badan beruniform di sekolah memupuk patriotisme.",
    },
    parts: [
      {
        label: "(a) [2m]",
        prompt: {
          en: "List two associations of this type formed in the early 20th century.",
          ms: "Senaraikan dua persatuan tersebut.",
        },
        answer: {
          en: "Kesatuan Melayu Singapura (KMS), Persaudaraan Sahabat Pena (PASPAM), Kesatuan Melayu Muda (KMM), Persatuan Melayu Sarawak (PMS), Central Indian Association of Malaya (CIAM).",
          ms: "Kesatuan Melayu Singapura (KMS), Persaudaraan Sahabat Pena (PASPAM), Kesatuan Melayu Muda (KMM), Persatuan Melayu Sarawak (PMS), Central Indian Association of Malaya (CIAM).",
        },
        marks: 2,
      },
      {
        label: "(b) [4m]",
        prompt: {
          en: "Explain the objectives behind establishing the associations in 1(a).",
          ms: "Jelaskan tujuan penubuhan persatuan di 1(a).",
        },
        answer: {
          en: "Encourage unity and exchange of ideas among members; advance education, economy, and socio-economic welfare of locals; defend political rights and interests; foster national consciousness and fight colonialism (e.g., KMM sought independence via Melayu Raya).",
          ms: "Menggalakkan ahli bersatu dan bertukar pendapat; memajukan pendidikan, ekonomi serta taraf sosioekonomi masyarakat; membela nasib dan kepentingan politik kaum; memupuk kesedaran kebangsaan dan menentang penjajahan.",
        },
        marks: 4,
      },
      {
        label: "(c) [4m KBAT]",
        prompt: {
          en: "How can school club activities and uniformed bodies ignite patriotism among the younger generation?",
          ms: "Bagaimanakah kegiatan berpersatuan dan badan beruniform di sekolah dapat menyemarakkan semangat patriotisme dalam kalangan generasi muda?",
        },
        answer: {
          en: "Cultivate unity and teamwork across races through group activities; instil discipline, identity, and leadership; participate in National Month parades and patriotic programmes to honour national heroes; train students to serve society and love the country.",
          ms: "Memupuk perpaduan dan kerjasama antara kaum melalui aktiviti berkumpulan; menanam disiplin, jati diri dan kepimpinan; menyertai sambutan Bulan Kebangsaan dan perbarisan untuk menghargai jasa pejuang; melatih murid berbakti kepada masyarakat dan cinta akan negara.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "sej-2025-k2-q2",
    section: "A",
    questionNumber: 2,
    totalMarks: 10,
    stem: {
      en: "The 1956 Independence Mission to London (MV Asia from Singapore to Karachi on 1 Jan 1956, arriving in London on 14 Jan 1956): delegates, objectives, and lessons on unity.",
      ms: "Perjalanan rombongan ke London (1 Januari 1956 menaiki kapal laut MV Asia ke Karachi, tiba di London pada 14 Januari 1956): wakil terlibat, tujuan dan ulasan iktibar bersatu padu.",
    },
    parts: [
      {
        label: "(a) [2m]",
        prompt: {
          en: "Name the representatives involved in the mission.",
          ms: "Namakan wakil yang terlibat dalam rombongan tersebut.",
        },
        answer: {
          en: "Representatives of the Malay Rulers (Dato' Panglima Bukit Gantang, Encik Abdul Aziz Abdul Majid, Dato' Mohamad Seth Mohamad Said, Dato' Nik Ahmad Kamil) and Alliance Party representatives (Tunku Abdul Rahman, Dato' Abdul Razak Hussein, H.S. Lee, Dr. Ismail Abdul Rahman).",
          ms: "Wakil Raja-raja Melayu (Dato' Panglima Bukit Gantang, Abdul Aziz Abdul Majid, Dato' Mohamad Seth, Dato' Nik Ahmad Kamil) dan Wakil Parti Perikatan (Tunku Abdul Rahman, Dato' Abdul Razak Hussein, H.S. Lee, Dr. Ismail Abdul Rahman).",
        },
        marks: 2,
      },
      {
        label: "(b) [4m]",
        prompt: {
          en: "What was the purpose of the mission to London?",
          ms: "Apakah tujuan rombongan tersebut ke London?",
        },
        answer: {
          en: "Negotiate independence for the Federation of Malaya with the British government; discuss defence/security, finance, public service, and foreign affairs; seek an independent Constitutional Commission to draft the constitution; build consensus between Rulers' and Alliance delegates aboard MV Asia.",
          ms: "Merundingkan kemerdekaan Persekutuan Tanah Melayu dengan kerajaan British; membincangkan isu keselamatan, kewangan, perkhidmatan awam dan hubungan luar; menuntut pembentukan Suruhanjaya Bebas bagi menggubal perlembagaan; memupuk persefahaman antara wakil Raja-raja Melayu dengan wakil Perikatan.",
        },
        marks: 4,
      },
      {
        label: "(c) [4m KBAT]",
        prompt: {
          en: "Review the statement: 'The purpose of the London mission should serve as a lesson for all citizens to remain united.'",
          ms: "'Tujuan rombongan ke London patut menjadi iktibar dan pengajaran kepada semua rakyat untuk terus bersatu.' Berikan ulasan anda.",
        },
        answer: {
          en: "The success of the London mission proved that unity and consensus between Rulers and multi-ethnic leaders achieved independence peacefully without bloodshed. Citizens today must set aside differences, practise tolerance and unity to safeguard national sovereignty, stability, and prosperity.",
          ms: "Kejayaan rombongan ke London membuktikan muafakat dan perpaduan antara Raja-raja Melayu dengan pemimpin pelbagai kaum berjaya mencapai kemerdekaan secara aman tanpa pertumpahan darah. Rakyat masa kini perlu mengetepikan perbezaan serta terus bersatu padu demi mempertahankan kedaulatan dan kestabilan negara.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "sej-2025-k2-q3",
    section: "A",
    questionNumber: 3,
    totalMarks: 10,
    stem: {
      en: "Fundamental liberties guaranteed by the Malaysian Constitution (drafted after the 1948 Universal Declaration of Human Rights) and commentary on the 'Suara Kami Hak Kami' poster.",
      ms: "Kebebasan asasi yang dijamin oleh Perlembagaan Malaysia (selepas Perisytiharan Hak-hak Asasi Manusia Sejagat 1948) dan ulasan poster 'Suara Kami Hak Kami'.",
    },
    parts: [
      {
        label: "(a) [2m]",
        prompt: {
          en: "State two fundamental liberties guaranteed by the Malaysian Constitution.",
          ms: "Nyatakan dua kebebasan asasi yang dijamin oleh Perlembagaan Malaysia.",
        },
        answer: {
          en: "Liberty of the person (Kebebasan diri); Freedom of religion (Kebebasan beragama); Rights in respect of education (Hak berkenaan dengan pendidikan); Freedom of speech, assembly, and association (Kebebasan bersuara, berhimpun dan berpersatuan).",
          ms: "Kebebasan diri; Kebebasan beragama; Hak berkenaan dengan pendidikan; Kebebasan bersuara, berhimpun dan berpersatuan.",
        },
        marks: 2,
      },
      {
        label: "(b) [4m]",
        prompt: {
          en: "Explain the fundamental liberties stated in 3(a).",
          ms: "Jelaskan kebebasan asasi di 3(a).",
        },
        answer: {
          en: "(i) Liberty of the person: No person may be deprived of life or personal liberty save in accordance with law, and has the right to legal counsel and to be informed of arrest grounds. (ii) Freedom of religion: Islam is the religion of the Federation, while other religions may be practised in peace and harmony.",
          ms: "(i) Kebebasan diri: Seseorang tidak boleh diambil nyawanya atau dilucutkan kebebasan dirinya kecuali mengikut undang-undang serta berhak mendapat pembelaan peguam. (ii) Kebebasan beragama: Islam ialah agama Persekutuan, manakala agama lain boleh diamalkan dengan aman dan harmoni.",
        },
        marks: 4,
      },
      {
        label: "(c) [4m KBAT]",
        prompt: {
          en: "Examine and comment on the poster ('Suara Kami Hak Kami' featuring social media icons, newspapers, and SPR ballot box).",
          ms: "Ulaskan maklumat yang terkandung dalam poster 'Suara Kami Hak Kami' (ikon media sosial, akhbar arus perdana dan peti undi SPR).",
        },
        answer: {
          en: "The poster highlights citizens' freedom of expression across print and social media and the democratic right to vote via the Election Commission (SPR). However, these freedoms must be exercised responsibly without spreading slander or inciting sensitive issues so that harmony and national security remain protected.",
          ms: "Poster menggambarkan hak kebebasan bersuara rakyat melalui media cetak dan media sosial serta hak mengundi menerusi SPR dalam sistem demokrasi. Namun, kebebasan ini mestilah diamalkan secara berhemah dan bertanggungjawab tanpa menyebar fitnah atau menyentuh isu sensitif demi kestabilan negara.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "sej-2025-k2-q4",
    section: "A",
    questionNumber: 4,
    totalMarks: 10,
    stem: {
      en: "Malaysia's efforts in sustaining global environmental sustainability (National Environment Policy 2002, Bali Climate Conference 2007), ASEAN cooperation on haze, and shared responsibility for river care.",
      ms: "Usaha Malaysia mengekalkan kelestarian global (Dasar Alam Sekitar Negara 2002, Persidangan Bali 2007), peranan bersama ASEAN menangani jerebu dan tanggungjawab menjaga sungai.",
    },
    parts: [
      {
        label: "(a) [2m]",
        prompt: {
          en: "State other efforts undertaken by Malaysia to ensure environmental preservation.",
          ms: "Nyatakan usaha lain yang dilakukan oleh Malaysia dalam memastikan pemeliharaan alam sekitar.",
        },
        answer: {
          en: "Issuing the Langkawi Declaration (1989); establishing Anugerah Langkawi (1991); participating in the Rio Earth Summit (1992) and Paris Agreement; conserving forests and wildlife; promoting green technology and plastic reduction.",
          ms: "Mengisytiharkan Deklarasi Langkawi (1989); memperkenalkan Anugerah Langkawi (1991); menyertai Sidang Kemuncak Bumi di Rio de Janeiro (1992); pemuliharaan hutan serta menggalakkan teknologi hijau.",
        },
        marks: 2,
      },
      {
        label: "(b) [4m]",
        prompt: {
          en: "How does Malaysia work together with ASEAN in addressing the haze issue?",
          ms: "Bagaimanakah Malaysia bersama-sama Persatuan Negara-negara Asia Tenggara (ASEAN) berperanan dalam menangani isu jerebu?",
        },
        answer: {
          en: "Signed the ASEAN Agreement on Transboundary Haze Pollution (2002); promoted 'Haze-Free ASEAN 2020' and open-burning prevention; conducted joint weather monitoring, research, and information sharing with Singapore and Indonesia; enforced laws on plantation firms and carried out cloud seeding.",
          ms: "Menandatangani Perjanjian ASEAN berkaitan Pencemaran Jerebu Merentas Sempadan (2002); melaksanakan konsep 'ASEAN Tanpa Jerebu 2020'; menjalankan kerjasama penyelidikan, pemantauan cuaca dan perkongsian maklumat; mengambil tindakan undang-undang terhadap pembakaran terbuka.",
        },
        marks: 4,
      },
      {
        label: "(c) [4m KBAT]",
        prompt: {
          en: "Elaborate on the quote: 'River conservation is not solely the duty of government departments, but the responsibility of all segments of society.'",
          ms: "Huraikan pernyataan: 'Isu penjagaan sungai bukan hanya terletak di bahu jabatan kerajaan sahaja, sebaliknya adalah tanggungjawab semua pihak dalam kalangan masyarakat.'",
        },
        answer: {
          en: "Protecting rivers requires joint commitment from government, industry, NGOs, and citizens because rivers supply clean water, sustain ecosystems, and prevent flash floods. Citizens must stop dumping rubbish or toxic waste into rivers, join river clean-up gotong-royong drives, and instil water-conservation values in youth.",
          ms: "Penjagaan sungai memerlukan kerjasama bersepadu kerajaan, industri, NGO dan masyarakat kerana sungai membekalkan sumber air bersih, mengekalkan ekosistem serta mencegah banjir kilat. Masyarakat perlu mengelakkan pembuangan sampah atau sisa toksik, menyertai gotong-royong pembersihan sungai serta mendidik generasi muda menghargai alam sekitar.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "sej-2025-k2-q5",
    section: "B",
    questionNumber: 5,
    totalMarks: 20,
    stem: {
      en: "Nation-state features in Kerajaan Alam Melayu (Raja and Rakyat), functions of Hukum Kanun Melaka, and the role of Rukun Negara (Keluhuran Perlembagaan) in national unity.",
      ms: "Ciri-ciri negara bangsa Kerajaan Alam Melayu (Raja dan Rakyat), fungsi Hukum Kanun Melaka serta huraian petikan Rukun Negara dan Keluhuran Perlembagaan.",
    },
    parts: [
      {
        label: "(a) [6m]",
        prompt: {
          en: "Explain the following nation-state features of Kerajaan Alam Melayu: (i) Raja [3m], (ii) Rakyat [3m].",
          ms: "Jelaskan ciri-ciri negara bangsa Kerajaan Alam Melayu berikut: (i) Raja [3m], (ii) Rakyat [3m].",
        },
        answer: {
          en: "(i) Raja: The core pillar of the kingdom supported by chiefs in administration; commanded full loyalty from subjects; revered as sacred (e.g., Champa rulers linked to Shiva). (ii) Rakyat: Inhabitants within the realm who owed allegiance to the king and never committed treason (e.g., Srivijaya's Telaga Batu oath-water ceremony).",
          ms: "(i) Raja: Tonggak utama kerajaan yang dibantu pembesar dalam pentadbiran; memperoleh ketaatan rakyat dan dianggap suci (seperti Raja Champa dikaitkan dengan Dewa Siva). (ii) Rakyat: Penduduk dalam wilayah yang taat setia kepada raja dan tidak menderhaka (contoh rakyat Srivijaya meminum air sumpah Inskripsi Telaga Batu).",
        },
        marks: 6,
      },
      {
        label: "(b) [6m]",
        prompt: {
          en: "How did Hukum Kanun Melaka function in the Melaka Malay Sultanate?",
          ms: "Bagaimanakah Hukum Kanun Melaka dalam Kerajaan Melayu Melaka berfungsi?",
        },
        answer: {
          en: "Comprised 44 clauses guiding governance and law: defined powers and responsibilities of the Sultan and chiefs; imposed strict criminal punishments (for murder, theft, stabbing) to preserve order; regulated family law (marriage, divorce, 4 witnesses) for social harmony; governed commerce (prohibiting usury/riba and setting valid trade conditions).",
          ms: "Mengandungi 44 fasal yang menjadi panduan pentadbiran dan perundangan: menetapkan bidang kuasa raja dan pembesar; menjatuhkan hukuman setimpal terhadap jenayah (membunuh, mencuri, menikam) bagi menjaga keamanan; mengatur hukum kekeluargaan (perkahwinan, saksi); mengawal urusan ekonomi seperti larangan riba dan syarat jual beli.",
        },
        marks: 6,
      },
      {
        label: "(c) [8m KBAT]",
        prompt: {
          en: "Elaborate on the excerpt regarding Rukun Negara's goal of strong unity, national identity, and the five principles including Supremacy of the Constitution.",
          ms: "Huraikan maklumat yang terkandung dalam petikan mengenai pembentukan Rukun Negara untuk perpaduan kukuh, identiti rakyat dan prinsip Keluhuran Perlembagaan.",
        },
        answer: {
          en: "Proclaimed after 13 May 1969, Rukun Negara serves as Malaysia's national ideology to forge solid unity and a shared identity among diverse communities. All five principles must be internalised across society; in particular, Supremacy of the Constitution (Keluhuran Perlembagaan) requires citizens to respect and uphold the Federal Constitution as supreme law protecting fundamental rights, social harmony, and democratic stability.",
          ms: "Rukun Negara dibentuk selepas peristiwa 13 Mei 1969 sebagai ideologi kebangsaan untuk membina perpaduan kukuh dan identiti rakyat Malaysia. Lima prinsipnya wajib dihayati setiap lapisan masyarakat; prinsip Keluhuran Perlembagaan menuntut rakyat menghormati, mematuhi dan mempertahankan Perlembagaan Persekutuan sebagai undang-undang tertinggi demi keadilan, kestabilan dan keharmonian negara.",
        },
        marks: 8,
      },
    ],
  },
  {
    id: "sej-2025-k2-q6",
    section: "B",
    questionNumber: 6,
    totalMarks: 20,
    stem: {
      en: "Post-WWII cession of Sarawak and Sabah to Britain, why Sabahans did not oppose SBUB's cession, and the patriotic message of Rosli Dhoby's final letter (1 March 1950).",
      ms: "Penyerahan Sarawak dan Sabah kepada British selepas Perang Dunia Kedua, sebab penduduk Sabah tidak menentang dan mesej warkah terakhir Rosli Dhoby (1 Mac 1950).",
    },
    parts: [
      {
        label: "(a) [6m]",
        prompt: {
          en: "Explain the factors behind the cession of Sarawak to the British.",
          ms: "Jelaskan faktor penyerahan Sarawak kepada British.",
        },
        answer: {
          en: "Succession problem: Vyner Brooke was ageing and lacked a suitable heir (his nephew Anthony Brooke was deemed unsuitable). British pressure: The Colonial Office pushed for control over Sarawak's economic resources (oil, timber) and investments. Financial difficulties: Sarawak suffered severe WWII destruction and Vyner Brooke lacked funds to rebuild.",
          ms: "Masalah pewarisan takhta kerana Vyner Brooke semakin tua dan uzur serta tiada pengganti layak (Anthony Brooke dianggap tidak layak); desakan Kerajaan British yang mahu menguasai kekayaan ekonomi Sarawak dan melindungi pelaburan; masalah kewangan akibat kemusnahan Perang Dunia Kedua sehingga Vyner Brooke tidak mampu membangunkan semula Sarawak.",
        },
        marks: 6,
      },
      {
        label: "(b) [6m]",
        prompt: {
          en: "The British North Borneo Company (SBUB) ceded Sabah to Britain on 26 June 1946. Why did the people of Sabah not oppose this cession?",
          ms: "Syarikat Borneo Utara British (SBUB) menyerahkan Sabah kepada British pada 26 Jun 1946. Mengapakah penduduk Sabah tidak menentang penyerahan tersebut?",
        },
        answer: {
          en: "British suppression of associations (e.g., transferring leaders of PKML and BARIP to distant districts weakened organised opposition); socio-economic expectations that direct British rule would boost trade, infrastructure, and jobs; limited political awareness, poor transport/communication links, and ethnic diversity hindering unified mass resistance.",
          ms: "Dasar British menindas kegiatan berpersatuan (memindahkan pemimpin PKML dan BARIP ke luar daerah sehingga melemahkan persatuan); kepentingan sosioekonomi kerana penduduk mengharapkan pentadbiran British memajukan perdagangan, infrastruktur dan peluang pekerjaan; kurang kesedaran politik serta kesukaran perhubungan menyukarkan penyatuan penentangan.",
        },
        marks: 6,
      },
      {
        label: "(c) [8m KBAT]",
        prompt: {
          en: "Elaborate on the message contained in Rosli Dhoby's final letter written on 1 March 1950.",
          ms: "Huraikan mesej yang terkandung dalam warkah terakhir Rosli Dhoby bertarikh 1 Mac 1950.",
        },
        answer: {
          en: "Rosli Dhoby's letter conveys profound patriotism, courage, and self-sacrifice against colonial oppression following the Sungkit Berdarah incident. Facing execution without fear, he asked forgiveness from his parents, affirmed his willingness to die for his people's freedom, and urged future generations never to retreat but keep fighting forward for sovereignty and national dignity.",
          ms: "Warkah Rosli Dhoby memancarkan semangat patriotisme, keberanian dan pengorbanan tertinggi menentang penjajahan British demi membela nasib rakyat yang ditindas. Beliau reda dan tidak gentar menghadapi hukuman mati, memohon maaf kepada ibu bapa serta menyeru generasi seterusnya terus berjuang dan tidak berundur demi mempertahankan kedaulatan serta maruah tanah air.",
        },
        marks: 8,
      },
    ],
  },
  {
    id: "sej-2025-k2-q7",
    section: "B",
    questionNumber: 7,
    totalMarks: 20,
    stem: {
      en: "Communities Liaison Committee (CLC) formed in January 1949: background, communal issues resolved, and poster message on tolerance and mutual understanding.",
      ms: "Jawatankuasa Hubungan Antara Kaum (CLC) Januari 1949: latar belakang, isu yang diselesaikan serta mesej poster sikap bertolak ansur dan persefahaman.",
    },
    parts: [
      {
        label: "(a) [6m]",
        prompt: {
          en: "Explain the background to the establishment of the Communities Liaison Committee (CLC).",
          ms: "Jelaskan latar belakang penubuhan jawatankuasa tersebut.",
        },
        answer: {
          en: "Formed in January 1949 amid post-WWII racial tensions heightened by Malayan Union and the Emergency; initiated by Malcolm MacDonald (British Commissioner-General) with leaders Dato' Onn Jaafar (UMNO), Tan Cheng Lock (MCA), and E.E.C. Thuraisingham; initially called the Communities Liaison Committee to foster inter-ethnic trust and negotiate solutions towards self-government.",
          ms: "Ditubuhkan pada Januari 1949 berikutan ketegangan hubungan antara kaum selepas Perang Dunia Kedua, isu Malayan Union dan ancaman Darurat; diterajui oleh pemimpin seperti Dato' Onn Jaafar (UMNO), Tan Cheng Lock (MCA), E.E.C. Thuraisingham dan Malcolm MacDonald bagi membina persefahaman serta merundingkan penyelesaian ke arah berkerajaan sendiri.",
        },
        marks: 6,
      },
      {
        label: "(b) [6m]",
        prompt: {
          en: "The committee discussed various communal issues: (i) Explain the issues [3m], (ii) How were these issues resolved? [3m].",
          ms: "Jawatankuasa tersebut membincangkan pelbagai isu hubungan antara kaum: (i) Jelaskan isu tersebut [3m], (ii) Bagaimanakah isu tersebut diselesaikan? [3m].",
        },
        answer: {
          en: "(i) Issues: Preparation for self-government; Malay special position vs legitimate rights of other races; Malay economic backwardness; non-Malay citizenship; separate vernacular education systems. (ii) Resolutions: Phased transition to self-rule via local-to-federal elections; recognition of Malay special rights alongside non-Malay interests; creation of RIDA (1950) for rural Malay economy; easing citizenship rules (1951/1952); unified education proposals.",
          ms: "(i) Isu: Persediaan ke arah berkerajaan sendiri; kedudukan istimewa orang Melayu dan kepentingan sah kaum lain; kemunduran ekonomi orang Melayu; kewarganegaraan bukan Melayu; sistem pendidikan berbeza mengikut kaum. (ii) Penyelesaian: Pelaksanaan pilihan raya berperingkat; pengiktirafan hak istimewa Melayu dan kepentingan sah kaum lain; penubuhan RIDA (1950) memajukan ekonomi luar bandar; kelonggaran syarat kewarganegaraan serta jawatankuasa pendidikan seragam.",
        },
        marks: 6,
      },
      {
        label: "(c) [8m KBAT]",
        prompt: {
          en: "Elaborate on the message in the poster: 'Practise tolerance & foster mutual understanding among us to strengthen the nation so that it is respected by other countries.'",
          ms: "Huraikan mesej yang terkandung dalam poster Jabatan Penerangan Malaysia ('Amalkan sikap bertolak ansur & pupuk persefahaman antara kita agar dapat memantapkan negara supaya dihormati oleh negara lain').",
        },
        answer: {
          en: "The poster emphasises that tolerance, mutual respect, and understanding among Malaysia's diverse races (symbolised by interlocking hands over the Jalur Gemilang) are the bedrock of national unity. Strong unity secures political stability, economic resilience, and peace, elevating Malaysia's global reputation as a harmonious, respected multi-ethnic nation.",
          ms: "Poster menegaskan bahawa sikap bertolak ansur, saling menghormati dan persefahaman antara rakyat berbilang kaum (dilambangkan pautan tangan berlatarbelakangkan Jalur Gemilang) ialah kunci perpaduan nasional. Perpaduan yang teguh memantapkan kestabilan politik, keselamatan dan ekonomi negara, sekali gus mengangkat imej Malaysia agar dihormati di persada antarabangsa.",
        },
        marks: 8,
      },
    ],
  },
  {
    id: "sej-2025-k2-q8",
    section: "B",
    questionNumber: 8,
    totalMarks: 20,
    stem: {
      en: "Poverty reduction under DEB and DPN (1970: 49.3%, 1990: 19.1%, 2000: 7.2%), government measures to raise quality of life, and poster on building citizens' prosperity.",
      ms: "Pencapaian DEB dan DPN menurunkan kadar kemiskinan (1970: 49.3%, 1990: 19.1%, 2000: 7.2%), usaha meningkatkan kualiti hidup rakyat dan ulasan poster 'Membina Kesejahteraan Rakyat'.",
    },
    parts: [
      {
        label: "(a) [6m]",
        prompt: {
          en: "Explain the government's efforts in ensuring this decline in poverty rates.",
          ms: "Jelaskan usaha kerajaan dalam memastikan penurunan kadar kemiskinan tersebut.",
        },
        answer: {
          en: "Implemented the Green Book Plan (Rancangan Buku Hijau) and new land development schemes (FELDA, FELCRA, KEJORA, KETENGAH, DARA); expanded employment, skills training, and entrepreneurship via MARA, PERNAS, and UDA; provided agricultural/fishery subsidies (LKIM, LPP, RISDA); promoted industrialisation (HICOM, Free Trade Zones) and Bumiputera equity schemes (ASN/ASB).",
          ms: "Melaksanakan Rancangan Buku Hijau dan pembukaan tanah baharu (FELDA, FELCRA, KEJORA, KETENGAH, DARA); memperluas peluang pekerjaan, latihan dan keusahawanan melalui MARA, PERNAS serta UDA; menyalurkan subsidi pertanian/perikanan (LKIM, LPP, RISDA); memperkasa perindustrian (HICOM) serta skim amanah saham (ASN/ASB).",
        },
        marks: 6,
      },
      {
        label: "(b) [6m]",
        prompt: {
          en: "How did the New Economic Policy (DEB) and National Development Policy (DPN) succeed in improving the quality of life of the people?",
          ms: "Bagaimanakah Dasar Ekonomi Baru (DEB) dan Dasar Pembangunan Nasional (DPN) berjaya meningkatkan kualiti hidup rakyat?",
        },
        answer: {
          en: "Expanded access to education and technical training to raise skills and social mobility; upgraded public healthcare, rural clinics, clean water, and electricity supplies; built modern transport networks and low-cost housing; eradicated hardcore poverty and narrowed income disparities between ethnic groups as well as between urban and rural areas.",
          ms: "Memperluas akses pendidikan dan latihan teknikal bagi meningkatkan kemahiran serta mobiliti sosial; menyediakan kemudahan kesihatan, klinik desa, bekalan air bersih dan elektrik; membina infrastruktur pengangkutan serta perumahan kos rendah; membasmi kemiskinan tegar dan merapatkan jurang ekonomi antara kaum serta bandar-luar bandar.",
        },
        marks: 6,
      },
      {
        label: "(c) [8m KBAT]",
        prompt: {
          en: "Comment on the poster ('Building Citizens' Prosperity — Pinnacle of National Progress', showing Petronas Twin Towers, offshore oil rig, oil palm trees, Bank Negara Malaysia, and Jalur Gemilang).",
          ms: "Ulaskan maklumat yang terkandung dalam poster ('Membina Kesejahteraan Rakyat — Mercu kemajuan negara' yang memaparkan Menara Berkembar Petronas, pelantar minyak, kelapa sawit, Bank Negara Malaysia dan Jalur Gemilang).",
        },
        answer: {
          en: "The poster illustrates Malaysia's balanced economic transformation from commercial agriculture (oil palm) and energy resources (petroleum/gas) to modern industry, strong financial governance (Bank Negara Malaysia), and iconic infrastructure (Petronas Twin Towers). Sustained economic growth and sound monetary stability generate jobs, raise household incomes, and uphold shared prosperity under a sovereign nation.",
          ms: "Poster memaparkan kejayaan pembangunan ekonomi Malaysia yang seimbang daripada sektor pertanian komersial (kelapa sawit) dan tenaga (petroleum) kepada industri moden, sistem kewangan kukuh (Bank Negara Malaysia) serta prasarana bertaraf dunia (Menara Berkembar Petronas). Kemajuan terancang ini menjana peluang pekerjaan, meningkatkan pendapatan rakyat dan membina kesejahteraan bersama di bawah naungan negara berdaulat.",
        },
        marks: 8,
      },
    ],
  },
  {
    id: "sej-2025-k2-q9",
    section: "B",
    questionNumber: 9,
    totalMarks: 20,
    stem: {
      en: "Establishment of ASEAN, economic benefits gained by Malaysia, and evidence of ASEAN's success in regional stability, economic growth, and solidarity.",
      ms: "Latar belakang penubuhan ASEAN, manfaat kerjasama ekonomi kepada Malaysia dan bukti kejayaan ASEAN dalam kestabilan serantau, pertumbuhan ekonomi serta solidariti.",
    },
    parts: [
      {
        label: "(a) [6m]",
        prompt: {
          en: "Explain the background to the establishment of ASEAN.",
          ms: "Jelaskan latar belakang penubuhan ASEAN.",
        },
        answer: {
          en: "Earlier regional bodies such as ASA (1961) and MAPHILINDO (1963) faltered due to regional disputes and Confrontation. After Confrontation ended, five founding nations (Malaysia, Indonesia, Singapore, Thailand, Philippines) signed the Bangkok Declaration on 8 August 1967 to accelerate economic growth, social/cultural progress, and regional peace free from foreign interference, later expanding to 10 Southeast Asian members.",
          ms: "Usaha kerjasama serantau terdahulu seperti ASA (1961) dan MAPHILINDO (1963) gagal bertahan akibat konflik serantau dan Konfrontasi. Selepas Konfrontasi tamat, lima negara pengasas (Malaysia, Indonesia, Singapura, Thailand, Filipina) menandatangani Deklarasi Bangkok pada 8 Ogos 1967 bagi mempercepat pertumbuhan ekonomi, kemajuan sosial dan kestabilan serantau sebelum keanggotaan berkembang kepada 10 negara Asia Tenggara.",
        },
        marks: 6,
      },
      {
        label: "(b) [6m]",
        prompt: {
          en: "Explain the benefits gained by Malaysia through economic cooperation within ASEAN.",
          ms: "Jelaskan manfaat yang diperoleh Malaysia melalui kerjasama ekonomi dalam ASEAN.",
        },
        answer: {
          en: "Expanded markets for Malaysian goods and services via the ASEAN Free Trade Area (AFTA) through tariff reductions; promoted joint industrial projects (such as the ASEAN Urea Project in Bintulu); attracted foreign direct investment and boosted bilateral trade and tourism; developed sub-regional growth triangles (IMS-GT, IMT-GT, BIMP-EAGA) stimulating border state economies.",
          ms: "Meluaskan pasaran barangan dan perkhidmatan Malaysia melalui Kawasan Perdagangan Bebas ASEAN (AFTA) menerusi pengurangan tarif; menjayakan projek perindustrian bersama (Projek Baja Urea ASEAN di Bintulu); menarik pelaburan asing serta merancakkan perdagangan dan pelancongan; membangunkan Segi Tiga Pertumbuhan (IMS-GT, IMT-GT, BIMP-EAGA) bagi memajukan ekonomi negeri terlibat.",
        },
        marks: 6,
      },
      {
        label: "(c) [8m KBAT]",
        prompt: {
          en: "Based on the Bernama excerpt (8 August 2024), prove ASEAN's success in fostering regional stability, economic growth, and solidarity.",
          ms: "Berdasarkan maklumat petikan (Bernama, 8 Ogos 2024), buktikan kejayaan ASEAN dalam memupuk kestabilan serantau, pertumbuhan ekonomi dan solidariti.",
        },
        answer: {
          en: "ASEAN has preserved regional peace and neutrality through ZOPFAN (1971) and the Southeast Asia Nuclear-Weapon-Free Zone Treaty (SEANWFZ), preventing major-power intervention. Economically, AFTA, the ASEAN Economic Community (AEC), and ASEAN+3 partnerships turned ASEAN into a resilient trade and investment hub. Diplomatic solidarity in resolving regional crises (e.g., Cambodia) and socio-cultural ties (SEAMEO, SEA Games) demonstrate ASEAN as a successful model of regional cooperation.",
          ms: "ASEAN berjaya mengekalkan keamanan dan kestabilan rantau melalui pengisytiharan ZOPFAN (1971) serta Perjanjian SEANWFZ yang mengelakkan campur tangan kuasa besar. Dari segi ekonomi, AFTA, Komuniti Ekonomi ASEAN (AEC) dan kerjasama ASEAN+3 memacu pertumbuhan perdagangan serta pelaburan yang berdaya tahan. Selain itu, semangat solidariti dalam menyelesaikan konflik secara diplomasi (seperti isu Kemboja) serta kerjasama pendidikan dan sukan (SEAMEO, Sukan SEA) membuktikan ASEAN sebagai simbol kejayaan kerjasama serantau.",
        },
        marks: 8,
      },
    ],
  },
];

export function getSejarah2025K2QuizItems(): QuizItem[] {
  return SEJARAH_2025_K2_SECTIONS.map((q) => ({
    id: q.id,
    type: "KBAT",
    inputMode: "typed",
    yearTag: `SPMU 2025 K2 • S${q.questionNumber} [${q.totalMarks}m]`,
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
