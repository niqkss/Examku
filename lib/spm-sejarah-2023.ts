import type { QuizItem } from "@/components/spm-quiz-runner";

import type { SpmQuestion } from "./spm-data";
import type { Paper2SectionQuestion } from "./spm-physics-2024";

export const SEJARAH_2023_K1_QUESTIONS: SpmQuestion[] = [
  {
    id: "sej-2023-k1-1",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q1",
    question: {
      en: "What was the importance of Sistem Pembesar Empat Lipatan in the Melaka Malay Sultanate?",
      ms: "Apakah kepentingan Sistem Pembesar Empat Lipatan dalam pemerintahan Kesultanan Melayu Melaka?",
    },
    options: [
      { id: "a", text: { en: "Ensure royal customs obeyed", ms: "Memastikan adat istiadat dipatuhi" }, correct: false },
      { id: "b", text: { en: "Guarantee administrative integrity", ms: "Menjamin keutuhan pemerintahan" }, correct: true },
      { id: "c", text: { en: "Defend legal system", ms: "Mempertahan sistem perundangan" }, correct: false },
      { id: "d", text: { en: "Preserve heritage system", ms: "Memastikan sistem warisan terpelihara" }, correct: false },
    ],
    explanation: {
      en: "Sistem Pembesar Empat Lipatan provided a structured hierarchy that ensured strong, stable governance.",
      ms: "Sistem Pembesar Empat Lipatan mewujudkan pentadbiran tersusun bagi menjamin keutuhan pemerintahan Melaka.",
    },
  },
  {
    id: "sej-2023-k1-2",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q2",
    question: {
      en: "Why did the Melaka Sultanate create the post of Syahbandar?",
      ms: "Mengapakah Kerajaan Kesultanan Melayu Melaka mewujudkan jawatan Syahbandar?",
    },
    options: [
      { id: "a", text: { en: "Carry out palace protocol", ms: "Melaksanakan protokol istana" }, correct: false },
      { id: "b", text: { en: "Lead diplomatic missions", ms: "Mengetuai rombongan diplomatik" }, correct: false },
      { id: "c", text: { en: "Maintain domestic security", ms: "Mengawal keamanan dalam negeri" }, correct: false },
      { id: "d", text: { en: "Smooth port tax collection", ms: "Melicinkan kutipan cukai di pelabuhan" }, correct: true },
    ],
    explanation: {
      en: "The Syahbandar managed port affairs, warehouses, merchant welfare, and smooth tax collection.",
      ms: "Syahbandar bertugas menguruskan pelabuhan dan melicinkan kutipan cukai perdagangan.",
    },
  },
  {
    id: "sej-2023-k1-3",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q3",
    question: {
      en: "Ibrahim Haji Yaakob, Ishak Haji Muhammad, and Ahmad Boestamam were pre-WWII nationalists. How did the British weaken their struggle?",
      ms: "Ibrahim Haji Yaakob, Ishak Haji Muhammad dan Ahmad Boestamam ialah tokoh nasionalis sebelum Perang Dunia Kedua. Bagaimanakah British bertindak untuk melemahkan perjuangan mereka?",
    },
    options: [
      { id: "a", text: { en: "Imposed prison sentences", ms: "Mengenakan hukuman penjara" }, correct: true },
      { id: "b", text: { en: "Blocked financial sources", ms: "Menyekat sumber kewangan yang diperoleh" }, correct: false },
      { id: "c", text: { en: "Cooperated with radicals", ms: "Menjalin kerjasama dengan golongan radikal" }, correct: false },
      { id: "d", text: { en: "Used Sultan's orders", ms: "Menggunakan perintah sultan untuk bertindak" }, correct: false },
    ],
    explanation: {
      en: "British authorities arrested and imprisoned KMM leaders (e.g. in 1941) to curb anti-colonial activism.",
      ms: "British menahan dan memenjarakan pemimpin KMM tersebut bagi melemahkan gerakan nasionalisme radikal.",
    },
  },
  {
    id: "sej-2023-k1-4",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q4",
    question: {
      en: "Thai nationalism was aimed at their own king. What action by the Thai king caused this?",
      ms: "Gerakan nasionalisme di Thailand disasarkan terhadap pemerintahan raja mereka sendiri. Apakah tindakan raja Thailand yang menyebabkan keadaan tersebut berlaku?",
    },
    options: [
      { id: "a", text: { en: "Burdensome taxation", ms: "Melaksanakan sistem percukaian yang membebankan" }, correct: false },
      { id: "b", text: { en: "Abolished traditional laws", ms: "Menghapuskan sistem perundangan tradisional" }, correct: false },
      { id: "c", text: { en: "Placed royal relatives in politics", ms: "Meletakkan kerabat diraja dalam urusan politik" }, correct: true },
      { id: "d", text: { en: "Handed administration to Westerners", ms: "Menyerahkan pentadbiran kepada kuasa Barat" }, correct: false },
    ],
    explanation: {
      en: "King Vajiravudh and King Prajadhipok concentrated political power among royal relatives, sparking the 1932 revolution.",
      ms: "Penguasaan kerabat diraja dalam politik dan pentadbiran mencetuskan revolusi 1932 menentang raja berkuasa mutlak.",
    },
  },
  {
    id: "sej-2023-k1-5",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q5",
    question: {
      en: "How did Germany violate the 1919 Treaty of Versailles?",
      ms: "Bagaimanakah Jerman melanggar syarat-syarat Perjanjian Versailles 1919?",
    },
    options: [
      { id: "a", text: { en: "Strengthened its armed forces", ms: "Memperkuat angkatan tentera" }, correct: true },
      { id: "b", text: { en: "Ended diplomatic ties", ms: "Menamatkan hubungan diplomatik" }, correct: false },
      { id: "c", text: { en: "Exported weapons abroad", ms: "Mengeksport senjata ke luar negara" }, correct: false },
      { id: "d", text: { en: "Allied with communists", ms: "Menjalin kerjasama dengan komunis" }, correct: false },
    ],
    explanation: {
      en: "Hitler rearmed Germany and rebuilt its military forces, directly violating the Treaty of Versailles.",
      ms: "Jerman di bawah Hitler memperkuat semula angkatan tenteranya yang melanggar Perjanjian Versailles.",
    },
  },
  {
    id: "sej-2023-k1-6",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q6",
    question: {
      en: "Japan defeated China (1895) and Russia (1905). What was the impact of these victories on Southeast Asia?",
      ms: "Kejayaan Jepun menewaskan China (1895) dan Rusia (1905). Apakah kesan kejayaan tersebut terhadap Asia Tenggara?",
    },
    options: [
      { id: "a", text: { en: "Stronger defence systems", ms: "Pengukuhan sistem pertahanan" }, correct: false },
      { id: "b", text: { en: "Expansion of governance", ms: "Peluasan kawasan pemerintahan" }, correct: false },
      { id: "c", text: { en: "Emergence of nationalism", ms: "Kemunculan semangat nasionalisme" }, correct: true },
      { id: "d", text: { en: "Stronger local rulers", ms: "Kemantapan kuasa pemerintahan tempatan" }, correct: false },
    ],
    explanation: {
      en: "Japan's defeat of a European power (Russia) inspired Asian peoples that Western powers could be challenged.",
      ms: "Kejayaan Jepun menewaskan Rusia menyuntik keyakinan dan membangkitkan semangat nasionalisme di Asia Tenggara.",
    },
  },
  {
    id: "sej-2023-k1-7",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q7",
    question: {
      en: "How did local residents respond to Japanese brutality during the occupation of Malaya?",
      ms: "Apakah tindakan penduduk tempatan dalam menghadapi kekejaman penjajahan Jepun di Tanah Melayu?",
    },
    options: [
      { id: "a", text: { en: "Supported Islah movement", ms: "Menyokong gerakan Islah" }, correct: false },
      { id: "b", text: { en: "Held street protests", ms: "Mengadakan tunjuk perasaan" }, correct: false },
      { id: "c", text: { en: "Joined associations", ms: "Melibatkan diri dalam persatuan" }, correct: false },
      { id: "d", text: { en: "Cooperated with the British", ms: "Memberi kerjasama dengan British" }, correct: true },
    ],
    explanation: {
      en: "Local fighters cooperated with British Force 136 and anti-Japanese resistance units to fight Japanese occupation.",
      ms: "Penduduk tempatan bekerjasama dengan British (seperti Force 136) untuk menentang kekejaman tentera Jepun.",
    },
  },
  {
    id: "sej-2023-k1-8",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q8",
    question: {
      en: "Why did the British unite the Straits Settlements, FMS, and UFMS during their administration?",
      ms: "Mengapakah British menyatukan Negeri-Negeri Selat, Negeri-Negeri Melayu Bersekutu dan Negeri-Negeri Melayu Tidak Bersekutu?",
    },
    options: [
      { id: "a", text: { en: "Administrative costs could be reduced", ms: "Kos pengurusan dapat dikurangkan" }, correct: true },
      { id: "b", text: { en: "Weaken opponents", ms: "Melemahkan golongan penentang" }, correct: false },
      { id: "c", text: { en: "Protect indigenous rights", ms: "Hak kaum peribumi terpelihara" }, correct: false },
      { id: "d", text: { en: "Strengthen monarchy", ms: "Sistem monarki diperkukuh" }, correct: false },
    ],
    explanation: {
      en: "Uniting the three administrative units under Malayan Union aimed to standardise administration and cut costs.",
      ms: "Penyatuan tersebut bertujuan melicinkan pentadbiran dan mengurangkan kos pengurusan British.",
    },
  },
  {
    id: "sej-2023-k1-9",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q9",
    question: {
      en: "Why was the newspaper 'Suara Rakyat' published by Malay radicals in the 1940s?",
      ms: "Akhbar Suara Rakyat diterbitkan oleh golongan Melayu radikal pada tahun 1940-an. Mengapakah akhbar tersebut diterbitkan?",
    },
    options: [
      { id: "a", text: { en: "Block foreign media", ms: "Menyekat penularan pengaruh media asing" }, correct: false },
      { id: "b", text: { en: "Spread ideas of independence from colonisers", ms: "Memperluas idea kemerdekaan daripada penjajah" }, correct: true },
      { id: "c", text: { en: "Improve local literature", ms: "Meningkatkan mutu hasil kesusasteraan tempatan" }, correct: false },
      { id: "d", text: { en: "Support government modernisation", ms: "Menyokong pemodenan sistem pentadbiran kerajaan" }, correct: false },
    ],
    explanation: {
      en: "Suara Rakyat was used by PKMM/radical nationalists to spread anti-colonial and independence ideals.",
      ms: "Akhbar Suara Rakyat diterbitkan untuk menyebarkan kesedaran dan idea kemerdekaan daripada penjajah.",
    },
  },
  {
    id: "sej-2023-k1-10",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q10",
    question: {
      en: "How did radical Malay nationalists work to unite all races before independence?",
      ms: "Bagaimanakah golongan nasionalis Melayu radikal memainkan peranan mereka untuk menyatukan semua kaum sebelum merdeka?",
    },
    options: [
      { id: "a", text: { en: "Forming a strong and fair government", ms: "Membentuk kerajaan yang kuat dan adil" }, correct: true },
      { id: "b", text: { en: "Emphasising free speech", ms: "Menekankan kebebasan bersuara" }, correct: false },
      { id: "c", text: { en: "Compromising with colonisers", ms: "Berkompromi dengan penjajah" }, correct: false },
      { id: "d", text: { en: "Peaceful assembly", ms: "Berhimpun secara aman" }, correct: false },
    ],
    explanation: {
      en: "Through PUTERA-AMCJA and the People's Constitution, they advocated a fair, united self-government for all.",
      ms: "Mereka memperjuangkan pembentukan sebuah kerajaan yang kuat dan adil untuk semua kaum.",
    },
  },
  {
    id: "sej-2023-k1-11",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q11",
    question: {
      en: "What was the impact of the 1948 Federation of Malaya Agreement on the Malays?",
      ms: "1948: Perjanjian Persekutuan Tanah Melayu ditandatangani. Apakah kesan peristiwa tersebut kepada orang Melayu?",
    },
    options: [
      { id: "a", text: { en: "Recognised as indigenous people", ms: "Diiktiraf sebagai penduduk asal" }, correct: true },
      { id: "b", text: { en: "Controlled administration", ms: "Berkuasa mengawal pentadbiran" }, correct: false },
      { id: "c", text: { en: "Political parties merged", ms: "Parti-parti politik digabungkan" }, correct: false },
      { id: "d", text: { en: "Citizenship rules eased", ms: "Syarat kerakyatan dipermudah" }, correct: false },
    ],
    explanation: {
      en: "PTM 1948 recognised Malays as the indigenous inhabitants and safeguarded their special position.",
      ms: "Perjanjian PTM 1948 mengiktiraf orang Melayu sebagai penduduk asal negara ini.",
    },
  },
  {
    id: "sej-2023-k1-12",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q12",
    question: {
      en: "Why did the December 1955 Baling Talks fail to persuade PKM to lay down arms?",
      ms: "Rundingan Baling diadakan pada Disember 1955. Mengapakah rundingan tersebut gagal mendesak PKM meletakkan senjata?",
    },
    options: [
      { id: "a", text: { en: "Power-sharing failed", ms: "Perkongsian kuasa gagal dicapai" }, correct: false },
      { id: "b", text: { en: "PKM was not recognised by the government", ms: "PKM tidak diiktiraf oleh kerajaan" }, correct: true },
      { id: "c", text: { en: "PKM refused to end violence", ms: "PKM enggan menamatkan keganasan" }, correct: false },
      { id: "d", text: { en: "Amnesty was denied", ms: "Pengampunan oleh kerajaan gagal diperoleh" }, correct: false },
    ],
    explanation: {
      en: "Chin Peng demanded that PKM be legally recognised as a political party, which Tunku Abdul Rahman rejected.",
      ms: "Kerajaan enggan mengiktiraf PKM sebagai parti politik yang sah seperti yang dituntut oleh Chin Peng.",
    },
  },
  {
    id: "sej-2023-k1-13",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q13",
    question: {
      en: "In 1946, UMNO was founded. What was its initial purpose?",
      ms: "Pada tahun 1946, Parti Kebangsaan Melayu Bersatu (UMNO) telah ditubuhkan. Apakah tujuan penubuhan parti tersebut?",
    },
    options: [
      { id: "a", text: { en: "Reduce immigration", ms: "Mengurangkan kemasukan imigran" }, correct: false },
      { id: "b", text: { en: "Demand immediate independence", ms: "Menuntut kemerdekaan Tanah Melayu" }, correct: false },
      { id: "c", text: { en: "Foster multiracial unity", ms: "Mengeratkan perpaduan pelbagai kaum" }, correct: false },
      { id: "d", text: { en: "Block the Malayan Union", ms: "Menghalang pelaksanaan Malayan Union" }, correct: true },
    ],
    explanation: {
      en: "UMNO was formed on 11 May 1946 to unite Malays in opposing the Malayan Union.",
      ms: "UMNO ditubuhkan pada tahun 1946 untuk menentang dan menghalang pelaksanaan Malayan Union.",
    },
  },
  {
    id: "sej-2023-k1-14",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q14",
    question: {
      en: "Before independence, the education system could not foster unity in Malaya. Why?",
      ms: "Sebelum merdeka, sistem pendidikan tidak dapat memupuk perpaduan di Tanah Melayu. Mengapakah keadaan tersebut berlaku?",
    },
    options: [
      { id: "a", text: { en: "Limited basic facilities", ms: "Kemudahan asas terhad" }, correct: false },
      { id: "b", text: { en: "Shortage of teachers", ms: "Tenaga pengajar kurang" }, correct: false },
      { id: "c", text: { en: "Different school curricula", ms: "Kurikulum pelajaran berbeza" }, correct: true },
      { id: "d", text: { en: "Reduced funding", ms: "Peruntukan kewangan dikurangkan" }, correct: false },
    ],
    explanation: {
      en: "Vernacular schools (Malay, Chinese, Tamil, English) followed separate curricula oriented towards their respective homelands.",
      ms: "Sekolah vernakular menggunakan bahasa pengantar dan kurikulum pelajaran yang berbeza mengikut kaum.",
    },
  },
  {
    id: "sej-2023-k1-15",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q15",
    question: {
      en: "Why is the responsibility of voting in elections important?",
      ms: "Mengapakah tanggungjawab untuk mengundi dalam pilihan raya penting?",
    },
    options: [
      { id: "a", text: { en: "Choose party leader", ms: "Memilih ketua parti" }, correct: false },
      { id: "b", text: { en: "Preserve national tradition", ms: "Mengekalkan tradisi bangsa" }, correct: false },
      { id: "c", text: { en: "Strengthen the monarchy", ms: "Memperkukuh sistem beraja" }, correct: false },
      { id: "d", text: { en: "Form a government", ms: "Membentuk sebuah kerajaan" }, correct: true },
    ],
    explanation: {
      en: "Voting allows citizens to elect representatives who form a democratic government.",
      ms: "Mengundi membolehkan rakyat memilih wakil untuk membentuk sebuah kerajaan yang sah.",
    },
  },
  {
    id: "sej-2023-k1-16",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q16",
    question: {
      en: "What agreement was reached at the London Talks (18 Jan – 8 Feb 1956)?",
      ms: "Apakah persetujuan yang dicapai dalam Rundingan London (18 Januari – 8 Februari 1956)?",
    },
    options: [
      { id: "a", text: { en: "Form CLC", ms: "Penubuhan Jawatankuasa Antara Kaum" }, correct: false },
      { id: "b", text: { en: "Set citizenship rules", ms: "Penetapan syarat mendapatkan kerakyatan" }, correct: false },
      { id: "c", text: { en: "Form a commission to draft the constitution", ms: "Pembentukan Suruhanjaya untuk merangka perlembagaan" }, correct: true },
      { id: "d", text: { en: "Hold MPP elections", ms: "Pelaksanaan pilihan raya Majlis Perundangan Persekutuan" }, correct: false },
    ],
    explanation: {
      en: "The London Talks agreed to set up an independent Constitutional Commission (Reid Commission) to draft Malaya's constitution.",
      ms: "Rundingan London bersetuju menubuhkan suruhanjaya bebas (Suruhanjaya Reid) untuk merangka perlembagaan.",
    },
  },
  {
    id: "sej-2023-k1-17",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q17",
    question: {
      en: "Which statement relates to the 1957 Federation of Malaya Agreement?",
      ms: "Apakah yang berkaitan dengan Perjanjian Persekutuan Tanah Melayu 1957?",
    },
    options: [
      { id: "a", text: { en: "High Commissioner post retained", ms: "Pengekalan jawatan Pesuruhjaya Tinggi" }, correct: false },
      { id: "b", text: { en: "Other races' rights reduced", ms: "Kepentingan sah kaum lain dikurangkan" }, correct: false },
      { id: "c", text: { en: "Finances controlled by British", ms: "Kewangan negara masih dikawal oleh British" }, correct: false },
      { id: "d", text: { en: "Bahasa Melayu recognised as medium/national language", ms: "Pengiktirafan BM bahasa pengantar" }, correct: true },
    ],
    explanation: {
      en: "The 1957 Agreement recognised Bahasa Melayu as the national language while safeguarding legitimate interests of other communities.",
      ms: "Perjanjian PTM 1957 mengiktiraf Bahasa Melayu sebagai bahasa kebangsaan/pengantar.",
    },
  },
  {
    id: "sej-2023-k1-18",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q18",
    question: {
      en: "Which types of citizenship were accepted in the 1957 Agreement? (I: By application, II: By operation of law, III: Consent of Conference of Rulers, IV: State Assembly approval)",
      ms: "Apakah jenis kerakyatan yang telah diterima dalam Perjanjian PTM 1957? (I: Permohonan sebagai rakyat, II: Penguatkuasaan undang-undang, III: Perkenan Majlis Raja-Raja, IV: Persetujuan DUN)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: true },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Citizenship in 1957 was granted through operation of law (penguatkuasaan undang-undang), registration/application, and naturalisation.",
      ms: "Kewarganegaraan 1957 diperoleh melalui penguatkuasaan undang-undang, memohon didaftarkan sebagai rakyat dan naturalisasi.",
    },
  },
  {
    id: "sej-2023-k1-19",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q19",
    question: {
      en: "Why is our independence considered unique and admired by world leaders? (I: Spiritual economy, II: Consensus and negotiation, III: No bloodshed, IV: End of Confrontation)",
      ms: "Mengapa peristiwa kemerdekaan negara kita dianggap unik? (I: Ekonomi kerohanian, II: Permuafakatan dan rundingan dilaksanakan, III: Pertumpahan darah tidak berlaku, IV: Penamatan konfrontasi)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: true },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Malaya achieved independence peacefully through negotiation and consensus without armed bloodshed.",
      ms: "Kemerdekaan dicapai melalui permuafakatan dan rundingan tanpa berlaku pertumpahan darah.",
    },
  },
  {
    id: "sej-2023-k1-20",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q20",
    question: {
      en: "How does sovereignty protect citizens' rights?",
      ms: "Bagaimanakah kedaulatan dapat memelihara hak rakyat?",
    },
    options: [
      { id: "a", text: { en: "Practise one-party system", ms: "Mengamalkan sistem satu parti" }, correct: false },
      { id: "b", text: { en: "Prioritise individual justice", ms: "Mengutamakan keadilan individu" }, correct: false },
      { id: "c", text: { en: "Allow freedom of speech", ms: "Membenarkan kebebasan bersuara" }, correct: true },
      { id: "d", text: { en: "Encourage state spirit", ms: "Menggalakkan semangat kenegerian" }, correct: false },
    ],
    explanation: {
      en: "A sovereign democratic state guarantees fundamental liberties such as freedom of speech within the law.",
      ms: "Kedaulatan memelihara hak asasi rakyat termasuk kebebasan bersuara mengikut perlembagaan.",
    },
  },
  {
    id: "sej-2023-k1-21",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q21",
    question: {
      en: "What is the importance of the concept of Daulat? (I: Strengthens rulers, II: Expands chiefs' role, III: Blocks foreign influence, IV: Binds subjects' loyalty)",
      ms: "Apakah kepentingan konsep Daulat dalam politik Melayu tradisional? (I: Memperkukuh kedudukan raja, II: Memperluas peranan pembesar, III: Menyekat kuasa asing, IV: Mengikat taat setia rakyat terhadap raja)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: true },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Daulat reinforced the king's supreme status and ensured subjects remained loyal.",
      ms: "Daulat memperkukuh kedudukan raja dan mengikat taat setia rakyat kepada raja.",
    },
  },
  {
    id: "sej-2023-k1-22",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q22",
    question: {
      en: "What is the role of citizens in ensuring racial unity in Malaysia? (I: Draft laws, II: Diplomatic ties, III: Use national language, IV: Respect other religions)",
      ms: "Apakah peranan rakyat dalam memastikan perpaduan tercapai? (I: Menggubal undang-undang, II: Hubungan diplomatik, III: Menggunakan bahasa kebangsaan, IV: Menghormati agama lain)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: true },
    ],
    explanation: {
      en: "Using Bahasa Kebangsaan and respecting each other's religions are key ways citizens foster unity.",
      ms: "Rakyat memupuk perpaduan dengan menggunakan bahasa kebangsaan dan menghormati agama lain.",
    },
  },
  {
    id: "sej-2023-k1-23",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q23",
    question: {
      en: "Why is a Constitution important to a country?",
      ms: "Mengapakah perlembagaan penting terhadap sesebuah negara?",
    },
    options: [
      { id: "a", text: { en: "Keep absolute royal power", ms: "Mengekalkan kuasa mutlak raja-raja" }, correct: false },
      { id: "b", text: { en: "Give unlimited freedom", ms: "Memberikan kebebasan penuh kepada rakyat" }, correct: false },
      { id: "c", text: { en: "Keep full state power", ms: "Mengekalkan kuasa penuh Kerajaan negeri" }, correct: false },
      { id: "d", text: { en: "Set the direction of governance", ms: "Menetapkan hala tuju pemerintahan negara" }, correct: true },
    ],
    explanation: {
      en: "The Constitution establishes the legal framework and direction for governing the nation.",
      ms: "Perlembagaan menetapkan hala tuju dan panduan pemerintahan negara.",
    },
  },
  {
    id: "sej-2023-k1-24",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q24",
    question: {
      en: "Why did the British introduce Charter of Justice I, II, and III in the Straits Settlements?",
      ms: "Mengapakah Charter of Justice I, II dan III diperkenalkan oleh British di Negeri-Negeri Selat?",
    },
    options: [
      { id: "a", text: { en: "Limit royal power", ms: "Mengehadkan kuasa raja" }, correct: false },
      { id: "b", text: { en: "Oppose religious spread", ms: "Menentang penyebaran agama" }, correct: false },
      { id: "c", text: { en: "Prevent oppression", ms: "Menghalang berlaku penindasan" }, correct: true },
      { id: "d", text: { en: "Reduce chiefs' role", ms: "Mengurangkan peranan pembesar" }, correct: false },
    ],
    explanation: {
      en: "The Charter of Justice established courts to uphold justice and prevent oppression of residents.",
      ms: "Charter of Justice diwujudkan untuk menegakkan keadilan dan menghalang penindasan terhadap penduduk.",
    },
  },
  {
    id: "sej-2023-k1-25",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q25",
    question: {
      en: "Malaysia practises Parliamentary Democracy. Which statement applies?",
      ms: "Malaysia telah mengamalkan sistem Demokrasi Berparlimen sejak merdeka. Apakah perkara yang berkaitan dengan sistem tersebut?",
    },
    options: [
      { id: "a", text: { en: "Absolute monarchy rules", ms: "Monarki berkuasa mutlak mengetuai pentadbiran" }, correct: false },
      { id: "b", text: { en: "Judiciary passes laws", ms: "Badan kehakiman meluluskan undang-undang" }, correct: false },
      { id: "c", text: { en: "Conference of Rulers drafts laws", ms: "Majlis Raja-Raja menggubal undang-undang" }, correct: false },
      { id: "d", text: { en: "Citizens participate in governance", ms: "Rakyat terlibat dalam pemerintahan negara" }, correct: true },
    ],
    explanation: {
      en: "In Parliamentary Democracy, citizens participate in governance through elected representatives.",
      ms: "Rakyat terlibat dalam pemerintahan negara dengan memilih wakil rakyat melalui pilihan raya.",
    },
  },
  {
    id: "sej-2023-k1-26",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q26",
    question: {
      en: "Head of Federation: Yang di-Pertuan Agong. Head of State: X. What is X?",
      ms: "Ketua utama Negara (Persekutuan): Yang di-Pertuan Agong. Ketua utama Negeri: X. Apakah X?",
    },
    options: [
      { id: "a", text: { en: "Sultan", ms: "Sultan" }, correct: true },
      { id: "b", text: { en: "Menteri Besar", ms: "Menteri Besar" }, correct: false },
      { id: "c", text: { en: "Prime Minister", ms: "Perdana Menteri" }, correct: false },
      { id: "d", text: { en: "State EXCO", ms: "EXCO Kerajaan" }, correct: false },
    ],
    explanation: {
      en: "At the state level, the Sultan (or Raja / Yang di-Pertuan Besar / Yang di-Pertua Negeri) is the constitutional head of state.",
      ms: "Sultan (atau Raja/Yang di-Pertua Negeri) merupakan ketua utama di peringkat negeri.",
    },
  },
  {
    id: "sej-2023-k1-27",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q27",
    question: {
      en: "Tunku Abdul Rahman proposed uniting Malaya, Sabah, X, and Y. What are X and Y? (I: Indonesia, II: Singapore, III: Brunei, IV: Philippines)",
      ms: "Tunku Abdul Rahman mencadangkan wilayah Tanah Melayu, Sabah, X dan Y digabungkan. Apakah X dan Y? (I: Indonesia, II: Singapura, III: Brunei, IV: Filipina)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: true },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Tunku's 1961 proposal included Malaya, Singapore, Sabah, Sarawak, and Brunei.",
      ms: "Cadangan asal Tunku Abdul Rahman merangkumi Tanah Melayu, Sabah, Sarawak, Singapura dan Brunei.",
    },
  },
  {
    id: "sej-2023-k1-28",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q28",
    question: {
      en: "Federal Government powers: Foreign Affairs, Internal Security, and X. What is X?",
      ms: "Bidang kuasa Kerajaan Persekutuan: Hal Ehwal Luar Negeri, Keselamatan Dalam Negeri, dan X. Apakah X?",
    },
    options: [
      { id: "a", text: { en: "Education", ms: "Pelajaran" }, correct: true },
      { id: "b", text: { en: "Forestry", ms: "Perhutanan" }, correct: false },
      { id: "c", text: { en: "Public entertainment", ms: "Hiburan Awam" }, correct: false },
      { id: "d", text: { en: "Town planning", ms: "Perancangan bandar" }, correct: false },
    ],
    explanation: {
      en: "Education (Pelajaran) is under the Federal List; forestry is State, and town planning is Concurrent.",
      ms: "Pelajaran terletak di bawah bidang kuasa Kerajaan Persekutuan (Senarai Persekutuan).",
    },
  },
  {
    id: "sej-2023-k1-29",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q29",
    question: {
      en: "The Federation of Malaysia was formed on 16 September 1963. What was its impact? (I: International pressure fell, II: Raw materials shared, III: Independence of involved territories, IV: British influence grew)",
      ms: "Persekutuan Malaysia dibentuk pada 16 September 1963. Apakah kesannya? (I: Tekanan antarabangsa berkurangan, II: Bahan mentah dikongsi bersama, III: Kemerdekaan wilayah terlibat, IV: Pengaruh British meningkat)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: true },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Forming Malaysia granted independence to Sabah, Sarawak, and Singapore and enabled shared economic resources.",
      ms: "Pembentukan Malaysia memerdekakan wilayah terlibat dan membolehkan perkongsian sumber bahan mentah serta ekonomi.",
    },
  },
  {
    id: "sej-2023-k1-30",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q30",
    question: {
      en: "Why was Singapore interested in merging with the Federation of Malaya since the 1950s?",
      ms: "Singapura menunjukkan minat bergabung dengan Persekutuan Tanah Melayu sejak tahun 1950-an. Mengapakah Singapura berminat?",
    },
    options: [
      { id: "a", text: { en: "Give citizenship to foreigners", ms: "Memberi kerakyatan kepada orang dagang" }, correct: false },
      { id: "b", text: { en: "Reduce racial tension", ms: "Mengurangkan perasaan perkauman" }, correct: false },
      { id: "c", text: { en: "Accelerate independence", ms: "Mempercepat proses kemerdekaan" }, correct: true },
      { id: "d", text: { en: "Defend monarchy", ms: "Mempertahan sistem monarki" }, correct: false },
    ],
    explanation: {
      en: "Singapore's leaders (Lee Kuan Yew) saw merger as the fastest way to gain independence from Britain and curb communism.",
      ms: "Penggabungan membolehkan Singapura mempercepat kemerdekaan daripada British.",
    },
  },
  {
    id: "sej-2023-k1-31",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q31",
    question: {
      en: "Why did Britain support the formation of Malaysia? (I: Block immigrants, II: Curb communist influence, III: Strengthen defence, IV: Keep monarchy)",
      ms: "Mengapakah British menyokong pembentukan Persekutuan Malaysia? (I: Halang imigran, II: Membendung pengaruh komunis, III: Memperkukuh sistem pertahanan, IV: Mengekalkan beraja)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: true },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Britain backed the merger to contain communist influence in Singapore/Borneo and strengthen regional defence.",
      ms: "British menyokong pembentukan Malaysia bagi membendung pengaruh komunis dan memperkukuh pertahanan serantau.",
    },
  },
  {
    id: "sej-2023-k1-32",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q32",
    question: {
      en: "Why was Singapore separated from Malaysia in 1965?",
      ms: "Mengapakah Singapura dipisahkan daripada Persekutuan Malaysia pada tahun 1965?",
    },
    options: [
      { id: "a", text: { en: "Requested British protection", ms: "Memohon naungan pihak British" }, correct: false },
      { id: "b", text: { en: "Refused to comply with government policy", ms: "Enggan mematuhi dasar kerajaan" }, correct: true },
      { id: "c", text: { en: "Did not recognise leftist parties", ms: "Tidak mengiktiraf parti berhaluan kiri" }, correct: false },
      { id: "d", text: { en: "Followed bumiputera demands", ms: "Menurut kehendak kaum bumiputera" }, correct: false },
    ],
    explanation: {
      en: "Political, economic, and policy conflicts between Singapore's leadership and the Federal Government led to separation.",
      ms: "Perselisihan dasar politik dan ekonomi menyebabkan Singapura dipisahkan daripada Malaysia pada tahun 1965.",
    },
  },
  {
    id: "sej-2023-k1-33",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q33",
    question: {
      en: "Which behaviour matches the fourth principle of Rukun Negara ('Rule of Law' / Kedaulatan undang-undang)?",
      ms: "Apakah sikap warganegara Malaysia yang menepati prinsip keempat Rukun Negara (Kedaulatan undang-undang)?",
    },
    options: [
      { id: "a", text: { en: "Respect Negaraku", ms: "Menghormati lagu Negaraku" }, correct: false },
      { id: "b", text: { en: "Obey traffic regulations", ms: "Mematuhi peraturan jalan raya" }, correct: true },
      { id: "c", text: { en: "Respect neighbours", ms: "Menghormati sesama jiran tetangga" }, correct: false },
      { id: "d", text: { en: "Practise religious teachings", ms: "Mematuhi ajaran agama yang dianuti" }, correct: false },
    ],
    explanation: {
      en: "Obeying traffic rules and national laws reflects respect for the Rule of Law.",
      ms: "Mematuhi peraturan jalan raya mencerminkan kepatuhan kepada prinsip Kedaulatan undang-undang.",
    },
  },
  {
    id: "sej-2023-k1-34",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q34",
    question: {
      en: "What is the purpose of Sukan Malaysia (SUKMA) 2022?",
      ms: "Apakah tujuan Sukan Malaysia (SUKMA) 2022 diadakan?",
    },
    options: [
      { id: "a", text: { en: "Strengthen national economy", ms: "Memantapkan ekonomi negara" }, correct: false },
      { id: "b", text: { en: "Strengthen national unity", ms: "Memperkukuh perpaduan rakyat" }, correct: true },
      { id: "c", text: { en: "Boost tourism", ms: "Memajukan industri pelancongan" }, correct: false },
      { id: "d", text: { en: "Balance racial economy", ms: "Mengimbangi ekonomi antara kaum" }, correct: false },
    ],
    explanation: {
      en: "SUKMA fosters national unity and integration across all Malaysian states.",
      ms: "SUKMA diadakan untuk memperkukuh perpaduan dan integrasi nasional.",
    },
  },
  {
    id: "sej-2023-k1-35",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q35",
    question: {
      en: "How can the New Economic Policy (DEB) goal of building unity and harmony be achieved?",
      ms: "Matlamat Dasar Ekonomi Baru (DEB) ialah membina perpaduan dan keharmonian masyarakat. Bagaimanakah matlamat tersebut boleh dicapai?",
    },
    options: [
      { id: "a", text: { en: "Nationalise industries", ms: "Memiliknegarakan industri" }, correct: false },
      { id: "b", text: { en: "Reduce foreign ownership", ms: "Mengurangkan hak milik asing" }, correct: false },
      { id: "c", text: { en: "Restructure financial system", ms: "Sistem kewangan disusun semula" }, correct: false },
      { id: "d", text: { en: "Share national wealth together", ms: "Kekayaan negara dikongsi bersama" }, correct: true },
    ],
    explanation: {
      en: "Sharing economic prosperity equitably among all races reduces disparity and builds harmony.",
      ms: "Perkongsian kekayaan negara secara adil membina perpaduan dan keharmonian masyarakat.",
    },
  },
  {
    id: "sej-2023-k1-36",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q36",
    question: {
      en: "Why was the Privatisation Policy (Dasar Penswastaan) implemented?",
      ms: "Mengapakah Dasar Penswastaan dilaksanakan?",
    },
    options: [
      { id: "a", text: { en: "Improve service quality", ms: "Meningkatkan kualiti perkhidmatan" }, correct: true },
      { id: "b", text: { en: "Expand land development", ms: "Memperluas pembukaan tanah baharu" }, correct: false },
      { id: "c", text: { en: "Increase bumiputera capital", ms: "Menambah pemilikan modal kaum bumiputera" }, correct: false },
      { id: "d", text: { en: "Multiply foreign firms", ms: "Memperbanyak syarikat milik pengusaha asing" }, correct: false },
    ],
    explanation: {
      en: "Privatisation aimed to enhance efficiency, productivity, and quality of public services.",
      ms: "Dasar Penswastaan dilaksanakan untuk meningkatkan kecekapan dan kualiti perkhidmatan.",
    },
  },
  {
    id: "sej-2023-k1-37",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q37",
    question: {
      en: "Why did member nations establish the Association of Southeast Asia (ASA)?",
      ms: "Mengapakah negara-negara anggota menubuhkan Persatuan Negara-Negara Asia Tenggara (ASA)?",
    },
    options: [
      { id: "a", text: { en: "Counter communist threats", ms: "Mengatasi ancaman komunis" }, correct: true },
      { id: "b", text: { en: "Set border areas", ms: "Menetapkan kawasan sempadan" }, correct: false },
      { id: "c", text: { en: "Standardise administration", ms: "Menyelaraskan struktur pentadbiran" }, correct: false },
      { id: "d", text: { en: "Uniform legal systems", ms: "Menyeragamkan sistem perundangan" }, correct: false },
    ],
    explanation: {
      en: "ASA (1961: Malaya, Thailand, Philippines) fostered economic/social cooperation and helped counter communist threats.",
      ms: "ASA ditubuhkan untuk kerjasama serantau serta membendung ancaman pengaruh komunis.",
    },
  },
  {
    id: "sej-2023-k1-38",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q38",
    question: {
      en: "Why did Malaysia oppose South Africa's Apartheid Policy through the UN?",
      ms: "Malaysia telah menentang Dasar Apartheid di Afrika Selatan melalui PBB. Mengapakah Malaysia menentang dasar tersebut?",
    },
    options: [
      { id: "a", text: { en: "Defend the rights of indigenous people", ms: "Mempertahankan hak penduduk asal" }, correct: true },
      { id: "b", text: { en: "Ban chemical weapons", ms: "Menghalang program senjata kimia" }, correct: false },
      { id: "c", text: { en: "Nationalise foreign investments", ms: "Memiliknegarakan pelaburan asing" }, correct: false },
      { id: "d", text: { en: "Lift trade sanctions", ms: "Menghapuskan sekatan perdagangan" }, correct: false },
    ],
    explanation: {
      en: "Malaysia opposed Apartheid to defend the human rights and equality of South Africa's indigenous population.",
      ms: "Malaysia menentang Dasar Apartheid bagi mempertahankan hak asasi penduduk asal Afrika Selatan.",
    },
  },
  {
    id: "sej-2023-k1-39",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q39",
    question: {
      en: "What factor influences the formulation of Malaysia's foreign policy?",
      ms: "Apakah faktor yang mempengaruhi penggubalan dasar luar Malaysia?",
    },
    options: [
      { id: "a", text: { en: "Stance of regional bodies", ms: "Pendirian pertubuhan serantau" }, correct: false },
      { id: "b", text: { en: "National economic interests", ms: "Kepentingan ekonomi negara" }, correct: true },
      { id: "c", text: { en: "Military necessity", ms: "Keperluan ketenteraan" }, correct: false },
      { id: "d", text: { en: "Superpower influence", ms: "Pengaruh kuasa besar" }, correct: false },
    ],
    explanation: {
      en: "National economic interests (trade, markets, investment) strongly shape Malaysia's foreign policy.",
      ms: "Kepentingan ekonomi negara merupakan faktor utama dalam penggubalan dasar luar Malaysia.",
    },
  },
  {
    id: "sej-2023-k1-40",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q40",
    question: {
      en: "Malaysians actively assist humanitarian crises in Palestine, Syria, and the Aceh tsunami. Which value does this reflect?",
      ms: "Maklumat berkaitan isu kemanusiaan (Isu Palestin, Isu Syria, Tsunami di Acheh) yang melibatkan rakyat Malaysia. Apakah nilai daripada pelibatan tersebut?",
    },
    options: [
      { id: "a", text: { en: "Responsible", ms: "Bertanggungjawab" }, correct: false },
      { id: "b", text: { en: "Appreciative", ms: "Menghargai" }, correct: false },
      { id: "c", text: { en: "Perseverant", ms: "Kegigihan" }, correct: false },
      { id: "d", text: { en: "Compassionate / Caring", ms: "Prihatin" }, correct: true },
    ],
    explanation: {
      en: "Volunteering and sending aid to disaster and war victims shows compassion and care (prihatin).",
      ms: "Pelibatan rakyat Malaysia dalam misi bantuan kemanusiaan menunjukkan sikap prihatin.",
    },
  },
];

export const SEJARAH_2023_K2_SECTIONS: Paper2SectionQuestion[] = [
  {
    id: "sej-2023-k2-q1",
    section: "A",
    questionNumber: 1,
    totalMarks: 10,
    stem: {
      en: "Japanese propaganda newspaper 'Semangat Asia', reasons for Japanese invasion of Southeast Asia, and commentary on the slogan.",
      ms: "Akhbar Semangat Asia zaman pendudukan Jepun, sebab penaklukan Asia Tenggara dan ulasan slogan.",
    },
    parts: [
      {
        label: "(a) [2m]",
        prompt: { en: "What was the purpose of publishing 'Semangat Asia'?", ms: "Apakah tujuan akhbar Semangat Asia diterbitkan?" },
        answer: {
          en: "Spread Japanese propaganda, win local support for Japan's Co-Prosperity Sphere, and foster anti-Western sentiment.",
          ms: "Menyebarkan propaganda Jepun, menanam semangat anti-Barat dan meraih sokongan penduduk tempatan.",
        },
        marks: 2,
      },
      {
        label: "(b) [4m]",
        prompt: { en: "Why did Japan invade Southeast Asia?", ms: "Mengapakah Jepun menjajah Asia Tenggara?" },
        answer: {
          en: "Secure raw materials (oil, rubber, tin, iron) for Japan's military industry and expand Japan's empire after Western economic sanctions.",
          ms: "Mendapatkan bahan mentah (minyak, getah, bijih timah) untuk keperluan industri dan perang serta meluaskan empayar.",
        },
        marks: 4,
      },
      {
        label: "(c) [4m KBAT]",
        prompt: { en: "Give your comment on Japan's use of the slogan 'Semangat Asia' to dominate Asian countries.", ms: "Slogan 'Semangat Asia' digunakan oleh Jepun untuk menguasai negara Asia. Beri komen anda." },
        answer: {
          en: "It was deceptive propaganda disguising Japanese imperialism ('Asia for Asians' meant Asia for Japan); citizens must think critically and never fall for foreign slogans.",
          ms: "Slogan itu hanyalah propaganda tipu helah untuk menutup agenda penjajahan Jepun; rakyat perlu berwaspada dan tidak mudah terpedaya dengan dakyah kuasa asing.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "sej-2023-k2-q2",
    section: "A",
    questionNumber: 2,
    totalMarks: 10,
    stem: {
      en: "Formation of the Member System (Sistem Ahli) in 1951: members, portfolios, features, and British agreement.",
      ms: "Pembentukan Sistem Ahli pada tahun 1951: anggota, portfolio, ciri dan sebab persetujuan British.",
    },
    parts: [
      {
        label: "(a)-(b) [4m]",
        prompt: { en: "Name two Malayan citizens in Sistem Ahli and list two portfolios.", ms: "Namakan dua warganegara PTM dalam Sistem Ahli dan senaraikan dua portfolio." },
        answer: {
          en: "Members: Dato' Onn Jaafar (Home Affairs), E.E.C. Thuraisingham (Education), Tunku Yaacob (Agriculture & Forestry), Lee Tiang Keng (Health), Dr. Ismail Abdul Rahman.",
          ms: "Anggota: Dato' Onn Jaafar (Hal Ehwal Dalam Negeri), E.E.C. Thuraisingham (Pelajaran), Tunku Yaacob (Pertanian & Perhutanan), Lee Tiang Keng (Kesihatan).",
        },
        marks: 4,
      },
      {
        label: "(c)-(d) [6m]",
        prompt: { en: "State two features of Sistem Ahli and explain why Britain agreed to establish it.", ms: "Nyatakan dua ciri Sistem Ahli dan mengapakah British bersetuju menubuhkannya?" },
        answer: {
          en: "Features: Cabinet-like system, appointed by High Commissioner with Rulers' consent, responsible for drafting bills • Why British agreed: Train locals for self-government (decolonisation) and reduce communist influence.",
          ms: "Ciri: Sistem kabinet bayangan, dilantik Pesuruhjaya Tinggi dengan persetujuan Raja-raja, mencadangkan undang-undang • Sebab British setuju: Melatih penduduk tempatan berkerajaan sendiri dan membendung pengaruh komunis.",
        },
        marks: 6,
      },
    ],
  },
  {
    id: "sej-2023-k2-q3",
    section: "A",
    questionNumber: 3,
    totalMarks: 10,
    stem: {
      en: "Durbar (1897), role of the Conference of Rulers under PTM 1948, and ruler–subject bond.",
      ms: "Pembentukan Durbar 1897, peranan Majlis Raja-Raja Melayu 1948 dan hubungan raja dengan rakyat.",
    },
    parts: [
      {
        label: "(a) [2m]",
        prompt: { en: "List the states involved in the 1897 Durbar conference.", ms: "Senaraikan negeri-negeri yang terlibat dengan majlis persidangan Durbar 1897." },
        answer: { en: "Perak, Selangor, Negeri Sembilan, Pahang (Federated Malay States).", ms: "Perak, Selangor, Negeri Sembilan, Pahang (NNMB)." },
        marks: 2,
      },
      {
        label: "(b) [4m]",
        prompt: { en: "How did the Conference of Rulers function under the 1948 Federation of Malaya Agreement?", ms: "Bagaimanakah Majlis Raja-Raja Melayu berperanan berdasarkan Perjanjian PTM 1948?" },
        answer: {
          en: "Consulted by the High Commissioner on immigration, bills, and Malay special position; met regularly to safeguard Rulers' sovereignty.",
          ms: "Berhak dirundingi oleh Pesuruhjaya Tinggi dalam hal imigresen, rang undang-undang serta memelihara kedudukan istimewa orang Melayu.",
        },
        marks: 4,
      },
      {
        label: "(c) [4m KBAT]",
        prompt: { en: "Review the poster 'Daulat Tuanku: Raja dan Rakyat Berpisah Tiada'.", ms: "Beri ulasan anda tentang poster 'Raja dan Rakyat Berpisah Tiada'." },
        answer: {
          en: "Rulers act as a unifying umbrella caring for citizens' welfare, while loyal citizens respect and defend the monarchy, ensuring peace and stability.",
          ms: "Raja menjadi payung perpaduan yang prihatin terhadap kebajikan rakyat, manakala rakyat menumpahkan taat setia kepada raja demi kestabilan negara.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "sej-2023-k2-q4",
    section: "A",
    questionNumber: 4,
    totalMarks: 10,
    stem: {
      en: "Racial unity, national integration, government social efforts, and unity as a priceless gift.",
      ms: "Perpaduan kaum, integrasi nasional, usaha sosial kerajaan dan kepentingan memelihara perpaduan.",
    },
    parts: [
      {
        label: "(a) [2m]",
        prompt: { en: "Explain the concepts of Racial Unity (Perpaduan Kaum) and National Integration (Integrasi Nasional).", ms: "Jelaskan konsep Perpaduan Kaum dan Integrasi Nasional." },
        answer: {
          en: "Perpaduan Kaum: Peaceful coexistence and harmony among diverse races • Integrasi Nasional: Uniting different regions (Peninsula, Sabah, Sarawak) into one shared national identity.",
          ms: "Perpaduan Kaum: Rakyat pelbagai kaum hidup aman dan bersatu • Integrasi Nasional: Proses menyatupadukan wilayah dan masyarakat berbeza menjadi satu bangsa.",
        },
        marks: 2,
      },
      {
        label: "(b) [4m]",
        prompt: { en: "Explain social efforts implemented by the government to strengthen unity.", ms: "Jelaskan usaha-usaha dari aspek sosial untuk memperkasa perpaduan kaum dan integrasi nasional." },
        answer: {
          en: "National Education Policy (Bahasa Melayu as medium), Rukun Negara, National Culture Policy, SUKMA sports, RIMUP, and festive open houses.",
          ms: "Dasar Pendidikan Kebangsaan, Rukun Negara, Dasar Kebudayaan Kebangsaan, sukan SUKMA, program RIMUP dan rumah terbuka.",
        },
        marks: 4,
      },
      {
        label: "(c) [4m KBAT]",
        prompt: { en: "Comment on the statement that unity is a priceless gift to be cherished.", ms: "Ulaskan pernyataan 'Perpaduan adalah hadiah tidak ternilai harganya yang mesti dipelihara'." },
        answer: {
          en: "Without unity, racial strife destroys peace and economy; cherishing unity attracts investment, ensures harmony, and secures Malaysia's future.",
          ms: "Tanpa perpaduan negara boleh huru-hara; memelihara perpaduan menjamin keamanan, menarik pelabur dan memastikan kemakmuran berterusan.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "sej-2023-k2-q5",
    section: "B",
    questionNumber: 5,
    totalMarks: 20,
    stem: {
      en: "Role of religious intellectuals in nationalism, political & economic impacts, and role of intellectuals in nation-building.",
      ms: "Peranan intelektual berpendidikan agama, kesan nasionalisme dan peranan intelektual membina negara bangsa.",
    },
    parts: [
      {
        label: "(a) [6m]",
        prompt: { en: "Explain the role of religious-educated intellectuals in sparking nationalism.", ms: "Jelaskan peranan golongan intelektual berpendidikan agama dalam membangkitkan semangat nasionalisme." },
        answer: {
          en: "Kaum Muda (Syed Sheikh al-Hadi, Sheikh Tahir Jalaluddin) published Al-Imam/Neracha, established madrasahs, urged Islamic reform, education for women, and self-reliance.",
          ms: "Golongan Kaum Muda menerbitkan akhbar Al-Imam/Neracha, menubuhkan madrasah dan menyeru kemajuan ilmu serta pembaharuan Islam.",
        },
        marks: 6,
      },
      {
        label: "(b) [6m]",
        prompt: { en: "Explain the political and economic impacts of nationalism.", ms: "Terangkan kesan perkembangan semangat nasionalisme dari aspek politik dan ekonomi." },
        answer: {
          en: "Political: Growth of Malay associations (KMS, PASPAM, KMM), higher Malay representation in civil service • Economic: Malay cooperative/entrepreneurship awareness and establishment of Malay schools/colleges.",
          ms: "Politik: Penubuhan persatuan Melayu (KMS, KMM) dan peningkatan penyertaan pentadbiran • Ekonomi: Kesedaran berniaga, menubuhkan syarikat kerjasama dan kemajuan pendidikan.",
        },
        marks: 6,
      },
      {
        label: "(c) [8m KBAT]",
        prompt: { en: "Elaborate on the message in the excerpt about intellectuals' role and lessons learned.", ms: "Huraikan mesej petikan peranan golongan intelektual dan iktibar yang boleh diambil." },
        answer: {
          en: "Intellectuals sacrificed selflessly for independence and collaborate with government to craft people-first policies; lesson: youth must pursue knowledge, serve the nation selflessly, and contribute constructive ideas.",
          ms: "Intelektual berjuang tanpa imbuhan demi kemerdekaan dan bekerjasama menggubal dasar rakyat; iktibar: generasi muda perlu menuntut ilmu dan berbakti kepada negara.",
        },
        marks: 8,
      },
    ],
  },
  {
    id: "sej-2023-k2-q6",
    section: "B",
    questionNumber: 6,
    totalMarks: 20,
    stem: {
      en: "Proclamation of Independence (31 August 1957) chronology, benefits of independence, and poster analysis.",
      ms: "Kronologi Pemasyhuran Kemerdekaan 31 Ogos 1957, kebaikan kemerdekaan dan maklumat poster.",
    },
    parts: [
      {
        label: "(a) [6m]",
        prompt: { en: "Explain the chronology of the Proclamation of Independence on 31 August 1957.", ms: "Jelaskan kronologi peristiwa pemasyhuran kemerdekaan 31 Ogos 1957." },
        answer: {
          en: "Night of 30 Aug at Padang Kelab Selangor: Union Jack lowered at midnight, Persekutuan Tanah Melayu flag raised, 7 shouts of 'Merdeka!' • Morning of 31 Aug at Stadium Merdeka: Duke of Gloucester handed constitutional instrument to Tunku Abdul Rahman, who read the Proclamation of Independence.",
          ms: "Malam 30 Ogos di Padang Kelab Selangor: Bendera Union Jack diturunkan tepat 12 tengah malam dan bendera PTM dinaikkan • Pagi 31 Ogos di Stadium Merdeka: Duke of Gloucester menyerahkan watikah perlembagaan dan Tunku membaca Pemasyhuran Kemerdekaan.",
        },
        marks: 6,
      },
      {
        label: "(b) [6m]",
        prompt: { en: "Prove that independence brought benefits to the nation.", ms: "Kemerdekaan membawa kebaikan kepada negara. Buktikan pernyataan tersebut." },
        answer: {
          en: "Self-governance under Parliamentary Democracy & Constitutional Monarchy, rapid economic growth & infrastructure, expanded education/health, and sovereign international standing (UN, Commonwealth).",
          ms: "Berkerajaan sendiri di bawah Demokrasi Berparlimen, pembangunan ekonomi dan infrastruktur pesat, peningkatan pendidikan/kesihatan dan pengiktirafan antarabangsa.",
        },
        marks: 6,
      },
      {
        label: "(c) [8m KBAT]",
        prompt: { en: "Elaborate on the information in the poster ('Rakyat Teras Kemajuan Negara — Keselamatan Negara & Wawasan Kemakmuran Bersama').", ms: "Huraikan maklumat yang terkandung dalam poster tersebut." },
        answer: {
          en: "Citizens are the core of national progress; national security and peace are prerequisites for shared prosperity (Wawasan Kemakmuran Bersama) and sustainable development.",
          ms: "Rakyat menjadi teras kemajuan; keamanan dan keselamatan negara merupakan asas penting untuk mencapai kemakmuran bersama.",
        },
        marks: 8,
      },
    ],
  },
  {
    id: "sej-2023-k2-q7",
    section: "B",
    questionNumber: 7,
    totalMarks: 20,
    stem: {
      en: "Factors sparking the formation of Malaysia, Indonesia's reaction, and Malaysia–Indonesia bilateral ties.",
      ms: "Faktor pembentukan Malaysia, reaksi Indonesia dan kepentingan hubungan Malaysia–Indonesia.",
    },
    parts: [
      {
        label: "(a) [6m]",
        prompt: { en: "Explain the factors that sparked the formation of Malaysia.", ms: "Jelaskan faktor yang mencetuskan pembentukan Malaysia." },
        answer: {
          en: "National security (curbing communism in Singapore & Sarawak), racial demographic balance, accelerating decolonisation for Sabah/Sarawak/Singapore, and shared economic development.",
          ms: "Keselamatan (membendung ancaman komunis), keseimbangan komposisi penduduk, mempercepat kemerdekaan wilayah terlibat dan pembangunan ekonomi bersama.",
        },
        marks: 6,
      },
      {
        label: "(b) [6m]",
        prompt: { en: "Explain Indonesia's reaction towards the Malaysia proposal.", ms: "Terangkan reaksi Indonesia terhadap idea gagasan Malaysia." },
        answer: {
          en: "Initially Foreign Minister Subandrio welcomed it, but later President Sukarno opposed it as 'neo-colonialism' and launched Konfrontasi ('Ganyang Malaysia', 1963–1966) until Suharto ended it.",
          ms: "Pada awalnya menyokong, namun kemudian Presiden Sukarno menentang dan melancarkan Konfrontasi (Ganyang Malaysia) sehingga tamat pada 1966.",
        },
        marks: 6,
      },
      {
        label: "(c) [8m KBAT]",
        prompt: { en: "Based on the excerpt ('air yang dicincang tak akan putus'), comment on the importance of Malaysia–Indonesia ties.", ms: "Ulaskan kepentingan hubungan Malaysia dan Indonesia berdasarkan pernyataan tersebut." },
        answer: {
          en: "Shared language, culture, and border make cooperation essential for ASEAN stability, bilateral trade/labour, cross-border security, and tourism.",
          ms: "Persamaan budaya, bahasa dan sempadan menjadikan hubungan baik penting untuk kestabilan ASEAN, perdagangan, keselamatan sempadan dan pelancongan.",
        },
        marks: 8,
      },
    ],
  },
  {
    id: "sej-2023-k2-q8",
    section: "B",
    questionNumber: 8,
    totalMarks: 20,
    stem: {
      en: "DEB & DPN achievements (high-tech industry, new industrial zones, national car) and balanced development.",
      ms: "Kejayaan ekonomi DEB dan DPN (industri berteknologi tinggi, kawasan perindustrian, kereta nasional) dan ulasan petikan.",
    },
    parts: [
      {
        label: "(a) [12m]",
        prompt: { en: "Explain Malaysia's achievements in High-Tech Industry, New Industrial Zones, and National Car Industry.", ms: "Jelaskan kejayaan negara dari aspek Perindustrian Berteknologi Tinggi, Kawasan Perindustrian Baharu dan Industri Kereta Nasional." },
        answer: {
          en: "High-Tech: HICOM (1980), steel/petrochemical/cement plants • Industrial Zones: Free Trade Zones (FTZ), industrial estates (Shah Alam, Bayan Lepas, Kulim Hi-Tech) • National Car: PROTON (1983/1985 Saga), PERODUA (1993), MODENAS.",
          ms: "Teknologi Tinggi: Penubuhan HICOM, kilang simen/keluli • Kawasan Perindustrian: Zon Perdagangan Bebas (Bayan Lepas, Kulim Hi-Tech) • Kereta Nasional: PROTON, PERODUA dan MODENAS.",
        },
        marks: 12,
      },
      {
        label: "(b) [8m KBAT]",
        prompt: { en: "Comment on the excerpt comparing DEB (1971–1990) and DPN in reducing economic imbalances.", ms: "Beri komen anda terhadap maklumat petikan mengenai DEB dan DPN dalam mengurangkan ketidakseimbangan ekonomi." },
        answer: {
          en: "DPN continued DEB's mission to narrow gaps not only between ethnic groups but also between rich/poor and regions through balanced development and fair distribution for social justice and national unity.",
          ms: "DPN meneruskan usaha DEB mengurangkan jurang ekonomi antara kaum, golongan kaya-miskin serta wilayah berasaskan pengagihan saksama demi keadilan sosial dan perpaduan.",
        },
        marks: 8,
      },
    ],
  },
  {
    id: "sej-2023-k2-q9",
    section: "B",
    questionNumber: 9,
    totalMarks: 20,
    stem: {
      en: "Langkawi Declaration, Malaysia's role in Antarctica as common heritage, and UN Sustainable Development Goals (SDGs).",
      ms: "Deklarasi Langkawi, peranan Malaysia dalam isu Antartika dan Matlamat Pembangunan Lestari (SDG) PBB.",
    },
    parts: [
      {
        label: "(a) [6m]",
        prompt: { en: "Explain Malaysia's efforts and benefits gained in championing the Langkawi Declaration.", ms: "Jelaskan usaha dan manfaat yang diperolehi Malaysia dalam menjayakan Deklarasi Langkawi." },
        answer: {
          en: "Hosted CHOGM 1989 and issued Langkawi Declaration on environment; benefits: global recognition for green leadership, Anugerah Langkawi, and sustainable forest/marine conservation.",
          ms: "Menganjurkan CHOGM 1989 dan mengisytiharkan Deklarasi Langkawi tentang alam sekitar; manfaat: pengiktirafan antarabangsa dan pemuliharaan alam sekitar.",
        },
        marks: 6,
      },
      {
        label: "(b) [6m]",
        prompt: { en: "How did Malaysia play a role in making Antarctica a common heritage of mankind?", ms: "Bagaimanakah Malaysia berperanan dalam usaha menjadikan Antartika sebagai warisan sejagat?" },
        answer: {
          en: "Raised the issue at NAM & UN (1982–1983), argued Antarctica should not be monopolised by select treaty nations, and established Malaysian Antarctic Research Centre (UM) & Sultan Mizan Station.",
          ms: "Mengemukakan usul di NAM dan PBB agar Antartika dikongsi bersama serta menubuhkan Pusat Penyelidikan Antartika Negara.",
        },
        marks: 6,
      },
      {
        label: "(c) [8m KBAT]",
        prompt: { en: "Why does the UN focus on solving the Sustainable Development Goals (No Poverty, Zero Hunger, Good Health, Quality Education)?", ms: "Mengapakah PBB fokus untuk menyelesaikan masalah dalam infografik Matlamat Pembangunan Lestari tersebut?" },
        answer: {
          en: "Eradicating poverty and hunger, ensuring healthcare and quality education are fundamental human rights that reduce inequality, prevent conflict, and ensure sustainable global peace and prosperity.",
          ms: "Membasmi kemiskinan, kelaparan serta menjamin kesihatan dan pendidikan berkualiti adalah asas hak manusia untuk mengurangkan jurang global dan menjamin keamanan sejagat.",
        },
        marks: 8,
      },
    ],
  },
];

export function getSejarah2023K2QuizItems(): QuizItem[] {
  return SEJARAH_2023_K2_SECTIONS.map((q) => ({
    id: q.id,
    type: "KBAT",
    inputMode: "typed",
    yearTag: `SPM 2023 K2 • S${q.questionNumber} [${q.totalMarks}m]`,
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
