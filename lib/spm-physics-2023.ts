import type { QuizItem } from "@/components/spm-quiz-runner";

import type { SpmQuestion } from "./spm-data";
import type { Paper2SectionQuestion } from "./spm-physics-2024";

export const PHYSICS_2023_K1_QUESTIONS: SpmQuestion[] = [
  {
    id: "phy-2023-k1-1",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q1",
    question: {
      en: "An aeroplane moves at a uniform speed of 600 km h⁻¹ to the west. Which combination of quantities (P: Base quantity, Q: Derived quantity, R: Scalar quantity, S: Vector quantity) is found in this statement?",
      ms: "Sebuah kapal terbang bergerak dengan kelajuan tetap 600 km j⁻¹ ke arah barat. Kombinasi kuantiti manakah terdapat dalam pernyataan di atas (P: Asas, Q: Terbitan, R: Skalar, S: Vektor)?",
    },
    options: [
      { id: "a", text: { en: "P, R", ms: "P, R" }, correct: false },
      { id: "b", text: { en: "Q, R", ms: "Q, R" }, correct: false },
      { id: "c", text: { en: "P, S", ms: "P, S" }, correct: false },
      { id: "d", text: { en: "Q, S", ms: "Q, S" }, correct: true },
    ],
    explanation: {
      en: "Speed with a specified direction ('600 km h⁻¹ to the west') is velocity, which is a derived quantity (Q) and a vector quantity (S).",
      ms: "Laju dengan arah ('600 km j⁻¹ ke barat') ialah halaju, iaitu kuantiti terbitan (Q) dan kuantiti vektor (S).",
    },
  },
  {
    id: "phy-2023-k1-2",
    type: "KBAT",
    yearTag: "SPM 2023 K1 • Q2",
    question: {
      en: "A man runs around a circular path of perimeter 400 m and radius 63.6 m. After 10 minutes, he reaches half of the circular path. What is the man's displacement at that time?",
      ms: "Seorang lelaki berlari mengelilingi laluan berbentuk bulatan berperimeter 400 m dan berjejari 63.6 m. Selepas 10 minit, dia berada pada separuh bulatan laluan tersebut. Berapakah sesarannya pada masa itu?",
    },
    options: [
      { id: "a", text: { en: "0 m", ms: "0 m" }, correct: false },
      { id: "b", text: { en: "127.2 m", ms: "127.2 m" }, correct: true },
      { id: "c", text: { en: "200.0 m", ms: "200.0 m" }, correct: false },
      { id: "d", text: { en: "400.0 m", ms: "400.0 m" }, correct: false },
    ],
    explanation: {
      en: "At half of the circular path, the straight-line displacement equals the diameter: 2 × r = 2 × 63.6 = 127.2 m.",
      ms: "Pada separuh bulatan, sesaran ialah garis lurus iaitu diameter bulatan: 2 × 63.6 = 127.2 m.",
    },
  },
  {
    id: "phy-2023-k1-3",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q3",
    question: {
      en: "A parachutist is preparing to land on the ground. Which of the following is the safer landing method?",
      ms: "Seorang penerjun sedang bersedia untuk mendarat di dataran. Antara yang berikut, manakah kaedah pendaratan yang lebih selamat?",
    },
    options: [
      { id: "a", text: { en: "Spread the arms to increase the stability", ms: "Mendepangkan tangan untuk meningkatkan kestabilan" }, correct: false },
      { id: "b", text: { en: "Bend the knees to reduce impulsive force", ms: "Membengkokkan lutut untuk mengurangkan daya impuls" }, correct: true },
      { id: "c", text: { en: "Spread the legs to reduce inertia", ms: "Mengangkangkan kaki untuk mengurangkan inersia" }, correct: false },
      { id: "d", text: { en: "Lay the body down to reduce pressure", ms: "Merebahkan badan untuk mengurangkan tekanan" }, correct: false },
    ],
    explanation: {
      en: "Bending the knees lengthens the time of impact upon landing, thereby reducing the impulsive force acting on the legs (F = Δmv / t).",
      ms: "Membengkokkan lutut memanjangkan masa hentaman semasa mendarat supaya daya impuls berkurang.",
    },
  },
  {
    id: "phy-2023-k1-4",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q4",
    question: {
      en: "Two rugby players of equal mass run towards each other: Player X at 8 m s⁻¹ and Player Y at 10 m s⁻¹. Which statement is correct when both players collide and fall together?",
      ms: "Dua orang pemain ragbi berjisim sama berlari ke arah satu sama lain: Pemain X (8 m s⁻¹) dan Pemain Y (10 m s⁻¹). Pernyataan manakah betul apabila mereka berlanggar dan jatuh bersama-sama?",
    },
    options: [
      { id: "a", text: { en: "The momentum of player Y is equal to the momentum of player X", ms: "Momentum pemain Y sama dengan momentum pemain X" }, correct: false },
      { id: "b", text: { en: "The collision occurred is an elastic collision", ms: "Perlanggaran yang berlaku adalah perlanggaran kenyal" }, correct: false },
      { id: "c", text: { en: "The collision occurred is an inelastic collision", ms: "Perlanggaran yang berlaku adalah perlanggaran tak kenyal" }, correct: true },
      { id: "d", text: { en: "Total momentum after collision is greater than total momentum before collision", ms: "Jumlah momentum selepas perlanggaran lebih besar daripada sebelum perlanggaran" }, correct: false },
    ],
    explanation: {
      en: "When two objects collide and stick/move together after collision, kinetic energy is not conserved and the collision is inelastic.",
      ms: "Apabila dua objek berlanggar dan bergerak bersama-sama selepas perlanggaran, ia adalah perlanggaran tak kenyal.",
    },
  },
  {
    id: "phy-2023-k1-5",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q5",
    question: {
      en: "The relationship between force F, mass m, and acceleration a is given by F = ma. Which law correctly represents this equation?",
      ms: "Hubungan antara daya F, jisim m dan pecutan a diberi oleh persamaan F = ma. Hukum manakah mewakili persamaan tersebut?",
    },
    options: [
      { id: "a", text: { en: "Newton's first law of motion", ms: "Hukum gerakan Newton pertama" }, correct: false },
      { id: "b", text: { en: "Newton's second law of motion", ms: "Hukum gerakan Newton kedua" }, correct: true },
      { id: "c", text: { en: "Newton's third law of motion", ms: "Hukum gerakan Newton ketiga" }, correct: false },
    ],
    explanation: {
      en: "Newton's second law of motion states that the rate of change of momentum is directly proportional to the resultant force acting on it (F = ma).",
      ms: "Hukum gerakan Newton kedua menyatakan kadar perubahan momentum berkadar terus dengan daya paduan (F = ma).",
    },
  },
  {
    id: "phy-2023-k1-6",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q6",
    question: {
      en: "A metal spoon is placed inside hot coffee water. Which statement is correct about the heat flow?",
      ms: "Sebatang sudu logam diletakkan ke dalam air kopi panas. Pernyataan manakah yang betul tentang pengaliran haba?",
    },
    options: [
      { id: "a", text: { en: "Heat flows from coffee water to spoon only", ms: "Haba hanya mengalir dari air kopi ke sudu" }, correct: false },
      { id: "b", text: { en: "Net heat flows from spoon to coffee water", ms: "Haba bersih mengalir dari sudu ke air kopi" }, correct: false },
      { id: "c", text: { en: "There is no net heat flow between coffee water and spoon at thermal equilibrium", ms: "Tiada haba mengalir daripada kedua-dua air kopi dan sudu pada keseimbangan terma" }, correct: true },
      { id: "d", text: { en: "Rate of heat flow from coffee to spoon is higher than from spoon to coffee", ms: "Kadar haba mengalir dari air kopi ke sudu lebih tinggi daripada sudu ke air kopi" }, correct: false },
    ],
    explanation: {
      en: "At thermal equilibrium, both the coffee and the spoon are at the same temperature, so there is no net heat transfer between them.",
      ms: "Pada keseimbangan terma, suhu air kopi dan sudu adalah sama dan tiada pengaliran haba bersih berlaku.",
    },
  },
  {
    id: "phy-2023-k1-7",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q7",
    question: {
      en: "Cheese placed on bread is baked in an oven. Minutes after removal, the melted cheese is still hotter than the bread. Which statements (I: Cheese absorbs more heat, II: Cheese has higher specific heat capacity, III: Same specific heat capacity, IV: Cheese has lower specific heat capacity) are correct?",
      ms: "Keju di atas sekeping roti dibakar dalam oven dan selepas dikeluarkan, keju masih lebih panas berbanding roti. Pernyataan manakah betul (I: Keju menyerap haba lebih banyak, II: Keju bermuatan haba tentu tinggi, III: Muatan haba tentu sama, IV: Keju lebih rendah)?",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: true },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and IV", ms: "II dan IV" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Cheese has a higher specific heat capacity than bread (II), so it absorbs and stores more heat energy (I) and takes longer to cool down.",
      ms: "Keju mempunyai muatan haba tentu lebih tinggi (II), maka ia menyerap lebih banyak haba (I) dan lambat menyejuk.",
    },
  },
  {
    id: "phy-2023-k1-8",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q8",
    question: {
      en: "The gravitational force of the Earth on the Moon is 2.0 × 10²⁰ N. What is the gravitational force of the Moon on the Earth, F?",
      ms: "Daya graviti Bumi terhadap Bulan ialah 2.0 × 10²⁰ N. Apakah daya graviti Bulan terhadap Bumi, F?",
    },
    options: [
      { id: "a", text: { en: "F = 2.0 × 10²⁰ N", ms: "F = 2.0 × 10²⁰ N" }, correct: true },
      { id: "b", text: { en: "F < 2.0 × 10²⁰ N", ms: "F < 2.0 × 10²⁰ N" }, correct: false },
      { id: "c", text: { en: "F > 2.0 × 10²⁰ N", ms: "F > 2.0 × 10²⁰ N" }, correct: false },
    ],
    explanation: {
      en: "By Newton's Universal Law of Gravitation (F = GMm/r²) and Newton's Third Law, the mutual gravitational forces are equal in magnitude and opposite in direction.",
      ms: "Mengikut Hukum Kegravitian Semesta Newton dan Hukum Gerakan Newton Ketiga, magnitud daya graviti antara Bumi dan Bulan adalah sama.",
    },
  },
  {
    id: "phy-2023-k1-9",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q9",
    question: {
      en: "A rocket is launched with high velocity to completely overcome the Earth's gravitational force. Which statement is correct?",
      ms: "Sebuah roket dilancarkan dengan halaju tinggi untuk mengatasi daya graviti Bumi sepenuhnya. Pernyataan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "Velocity of the rocket = escape velocity", ms: "Halaju roket = halaju lepas" }, correct: true },
      { id: "b", text: { en: "Velocity of the rocket = linear speed", ms: "Halaju roket = laju linear" }, correct: false },
      { id: "c", text: { en: "Velocity of the rocket < escape velocity", ms: "Halaju roket < halaju lepas" }, correct: false },
      { id: "d", text: { en: "Velocity of the rocket < linear speed", ms: "Halaju roket < laju linear" }, correct: false },
    ],
    explanation: {
      en: "To escape Earth's gravitational field completely, the rocket must achieve at least Earth's escape velocity (v = √(2GM/R)).",
      ms: "Untuk mengatasi daya graviti Bumi dan terlepas ke angkasa lepas, roket perlu mencapai halaju lepas Bumi.",
    },
  },
  {
    id: "phy-2023-k1-10",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q10",
    question: {
      en: "A displacement-time graph of a wave shows amplitude 5 cm on the vertical axis and 1 complete oscillation taking 1.00 s on the horizontal axis. Which physical quantities can be obtained directly from the graph?",
      ms: "Graf sesaran-masa bagi suatu gelombang menunjukkan sesaran maksimum 5 cm dan satu ayunan lengkap mengambil masa 1.00 s. Kuantiti fizik manakah boleh didapati daripada graf itu?",
    },
    options: [
      { id: "a", text: { en: "Period and wave speed", ms: "Tempoh dan laju gelombang" }, correct: false },
      { id: "b", text: { en: "Amplitude and period", ms: "Amplitud dan tempoh" }, correct: true },
      { id: "c", text: { en: "Amplitude and wave speed", ms: "Amplitud dan laju gelombang" }, correct: false },
      { id: "d", text: { en: "Wavelength and wave speed", ms: "Panjang gelombang dan laju gelombang" }, correct: false },
    ],
    explanation: {
      en: "A displacement-time graph gives amplitude (from peak displacement) and period (time for one complete cycle); wavelength cannot be read without distance.",
      ms: "Graf sesaran-masa membolehkan kita memperoleh amplitud dan tempoh gelombang.",
    },
  },
  {
    id: "phy-2023-k1-11",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q11",
    question: {
      en: "A simple pendulum is set up in a laboratory. Which factor reduces the frequency of oscillation?",
      ms: "Sebuah bandul ringkas disediakan dalam makmal. Faktor manakah yang mengurangkan frekuensi ayunan?",
    },
    options: [
      { id: "a", text: { en: "Increasing the length of the thread", ms: "Menambahkan panjang tali" }, correct: true },
      { id: "b", text: { en: "Decreasing the length of the thread", ms: "Mengurangkan panjang tali" }, correct: false },
      { id: "c", text: { en: "Increasing the mass of the pendulum", ms: "Menambah jisim bandul" }, correct: false },
      { id: "d", text: { en: "Decreasing the mass of the pendulum", ms: "Mengurangkan jisim bandul" }, correct: false },
    ],
    explanation: {
      en: "Period T = 2π√(L/g) and frequency f = 1/T. Increasing thread length L increases period T and reduces oscillation frequency f (mass has no effect).",
      ms: "Menambahkan panjang tali meningkatkan tempoh ayunan dan mengurangkan frekuensi ayunan bandul.",
    },
  },
  {
    id: "phy-2023-k1-12",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q12",
    question: {
      en: "Yellow light fringes are formed during Young's double-slit experiment. How can the distance between consecutive fringes be reduced?",
      ms: "Pinggir-pinggir cahaya kuning terbentuk semasa eksperimen dwicelah Young. Jarak antara pinggir-pinggir boleh dikurangkan dengan",
    },
    options: [
      { id: "a", text: { en: "replacing the yellow light with red light", ms: "menggantikan cahaya kuning kepada cahaya merah" }, correct: false },
      { id: "b", text: { en: "replacing the yellow light with blue light", ms: "menggantikan cahaya kuning kepada cahaya biru" }, correct: true },
      { id: "c", text: { en: "decreasing the distance between the double slits", ms: "mengurangkan jarak antara dwicelah" }, correct: false },
      { id: "d", text: { en: "increasing the distance between the double slits and the screen", ms: "menambahkan jarak antara dwicelah dengan skrin" }, correct: false },
    ],
    explanation: {
      en: "From x = λD / a, replacing yellow light with blue light decreases wavelength λ, which reduces fringe separation x.",
      ms: "Daripada x = λD / a, menggantikan cahaya kuning dengan cahaya biru mengurangkan panjang gelombang λ lalu mengecilkan jarak pinggir x.",
    },
  },
  {
    id: "phy-2023-k1-13",
    type: "KBAT",
    yearTag: "SPM 2023 K1 • Q13",
    question: {
      en: "In a wave interference pattern from two in-phase coherent sources S₁ and S₂, line PQ lies along the central perpendicular bisector (P at crest + crest, Q at trough + trough). Which displacement-distance graph correctly shows the wave from P to Q?",
      ms: "Dalam corak interferens dua sumber koheren S₁ dan S₂, garisan PQ terletak di sepanjang garis tengah (P pada puncak + puncak, Q pada lembangan + lembangan). Graf sesaran-jarak manakah yang betul dari P ke Q?",
    },
    options: [
      { id: "a", text: { en: "Small-amplitude wave starting at 0 at P and ending at 0 at Q", ms: "Gelombang beramplitud kecil bermula dari 0 di P dan tamat pada 0 di Q" }, correct: false },
      { id: "b", text: { en: "Large-amplitude constructive wave starting at +crest at P and ending at −trough at Q", ms: "Gelombang interferens membina beramplitud besar bermula di +puncak pada P dan tamat di −lembangan pada Q" }, correct: true },
      { id: "c", text: { en: "Medium-amplitude wave starting at 0 going down at P", ms: "Gelombang beramplitud sederhana bermula dari 0 ke bawah di P" }, correct: false },
      { id: "d", text: { en: "Small-amplitude wave starting at 0 going down at P", ms: "Gelombang beramplitud kecil bermula dari 0 ke bawah di P" }, correct: false },
    ],
    explanation: {
      en: "Along the central antinodal line PQ, constructive interference occurs giving maximum (doubled) amplitude, starting at a crest (+peak) at P and ending at a trough (−peak) at Q.",
      ms: "Sepanjang garis antinod tengah PQ, interferens membina menghasilkan amplitud maksimum bermula pada puncak di P dan berakhir pada lembangan di Q.",
    },
  },
  {
    id: "phy-2023-k1-14",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q14",
    question: {
      en: "Part of the electromagnetic spectrum in ascending frequency order is shown as: Q | Infrared | Visible light | R | X-ray. Which pair correctly identifies Q and R?",
      ms: "Sebahagian spektrum gelombang elektromagnet disusun sebagai: Q | Infra merah | Cahaya nampak | R | Sinar-X. Pasangan manakah betul bagi Q dan R?",
    },
    options: [
      { id: "a", text: { en: "Q: Microwave | R: Ultraviolet", ms: "Q: Gelombang mikro | R: Ultra ungu" }, correct: true },
      { id: "b", text: { en: "Q: Radio wave | R: Microwave", ms: "Q: Gelombang radio | R: Gelombang mikro" }, correct: false },
      { id: "c", text: { en: "Q: Gamma ray | R: Radio wave", ms: "Q: Sinar gama | R: Gelombang radio" }, correct: false },
      { id: "d", text: { en: "Q: Ultraviolet | R: Gamma ray", ms: "Q: Ultra ungu | R: Sinar gama" }, correct: false },
    ],
    explanation: {
      en: "In order of increasing frequency: Radio → Microwave (Q) → Infrared → Visible light → Ultraviolet (R) → X-ray → Gamma ray.",
      ms: "Susunan frekuensi menaik: Gelombang radio → Gelombang mikro (Q) → Inframerah → Cahaya nampak → Ultra ungu (R) → Sinar-X → Sinar gama.",
    },
  },
  {
    id: "phy-2023-k1-15",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q15",
    question: {
      en: "A ray diagram for a convex lens shows an object placed between the optical centre and F, forming a virtual, upright, and magnified image on the same side as the object. Which equipment produces this image?",
      ms: "Rajah sinar kanta cembung menunjukkan objek diletakkan kurang daripada panjang fokus F, menghasilkan imej maya, tegak dan diperbesar. Alat manakah menghasilkan imej tersebut?",
    },
    options: [
      { id: "a", text: { en: "Magnifying lens", ms: "Kanta pembesar" }, correct: true },
      { id: "b", text: { en: "Microscope", ms: "Mikroskop" }, correct: false },
      { id: "c", text: { en: "Telescope", ms: "Teleskop" }, correct: false },
      { id: "d", text: { en: "Camera", ms: "Kamera" }, correct: false },
    ],
    explanation: {
      en: "A single convex lens with object distance u < f acts as a magnifying glass producing a virtual, upright, magnified image.",
      ms: "Kanta cembung tunggal dengan objek pada jarak u < f berfungsi sebagai kanta pembesar.",
    },
  },
  {
    id: "phy-2023-k1-16",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q16",
    question: {
      en: "A light ray inside a diamond (critical angle c = 25°) hits the diamond-air boundary at point P with an angle of incidence i ≈ 40° to normal N. Which path is correct after point P?",
      ms: "Sinar cahaya di dalam berlian (sudut genting 25°) mengenai sempadan berlian-udara pada titik P dengan sudut tuju i ≈ 40° terhadap normal N. Laluan manakah betul selepas titik P?",
    },
    options: [
      { id: "a", text: { en: "Path A (refracts into air bending toward normal)", ms: "Laluan A (membias ke udara mendekati normal)" }, correct: false },
      { id: "b", text: { en: "Path B (refracts slightly into air away from normal)", ms: "Laluan B (membias ke udara menjauhi normal)" }, correct: false },
      { id: "c", text: { en: "Path C (refracts along the 90° diamond surface)", ms: "Laluan C (membias sepanjang permukaan berlian)" }, correct: false },
      { id: "d", text: { en: "Path D (reflects back inside the diamond via total internal reflection)", ms: "Laluan D (dipantulkan ke dalam berlian melalui pantulan dalam penuh)" }, correct: true },
    ],
    explanation: {
      en: "Since light travels from denser diamond to less dense air and angle of incidence i > critical angle c (25°), Total Internal Reflection occurs along path D.",
      ms: "Cahaya dari berlian ke udara dengan sudut tuju i > 25° mengalami pantulan dalam penuh mengikut laluan D.",
    },
  },
  {
    id: "phy-2023-k1-17",
    type: "KBAT",
    yearTag: "SPM 2023 K1 • Q17",
    question: {
      en: "An image with a height of 20 cm is formed on a screen at a distance of 15 cm from a convex lens. If the object distance is 7.5 cm, what is the height of the object?",
      ms: "Suatu imej berketinggian 20 cm terbentuk pada skrin dengan jarak 15 cm daripada kanta cembung. Jika jarak objek ialah 7.5 cm, apakah ketinggian objek tersebut?",
    },
    options: [
      { id: "a", text: { en: "0.2 cm", ms: "0.2 cm" }, correct: false },
      { id: "b", text: { en: "5.0 cm", ms: "5.0 cm" }, correct: false },
      { id: "c", text: { en: "5.6 cm", ms: "5.6 cm" }, correct: false },
      { id: "d", text: { en: "10.0 cm", ms: "10.0 cm" }, correct: true },
    ],
    explanation: {
      en: "Magnification m = v / u = 15 / 7.5 = 2. Since m = h_i / h_o, h_o = 20 / 2 = 10.0 cm.",
      ms: "Pembesaran m = v / u = 15 / 7.5 = 2. Maka ketinggian objek h_o = 20 / 2 = 10.0 cm.",
    },
  },
  {
    id: "phy-2023-k1-18",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q18",
    question: {
      en: "Ali sees an upright, magnified virtual image of himself in a mirror when he stands at a distance less than the focal length of the mirror. What type of mirror is it?",
      ms: "Ali melihat imej dirinya yang tegak dan diperbesar dalam sebuah cermin apabila berdiri pada jarak kurang daripada panjang fokus cermin itu. Jenis cermin manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "Plane mirror", ms: "Cermin satah" }, correct: false },
      { id: "b", text: { en: "Convex mirror", ms: "Cermin cembung" }, correct: false },
      { id: "c", text: { en: "Concave mirror", ms: "Cermin cekung" }, correct: true },
      { id: "d", text: { en: "Uneven surface mirror", ms: "Cermin permukaan tidak rata" }, correct: false },
    ],
    explanation: {
      en: "Only a concave mirror forms a magnified, upright virtual image when the object is placed within its focal length (u < f).",
      ms: "Hanya cermin cekung menghasilkan imej maya, tegak dan diperbesar apabila objek berada pada jarak u < f.",
    },
  },
  {
    id: "phy-2023-k1-19",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q19",
    question: {
      en: "Which of the following situations shows forces in equilibrium?",
      ms: "Antara yang berikut, situasi manakah yang menunjukkan daya dalam keseimbangan?",
    },
    options: [
      { id: "a", text: { en: "An aeroplane flying at constant velocity", ms: "Kapal terbang pada halaju malar" }, correct: true },
      { id: "b", text: { en: "A boy kicking a ball", ms: "Budak lelaki menyepak bola" }, correct: false },
      { id: "c", text: { en: "A man racing in a cycling competition", ms: "Lelaki dalam pertandingan berbasikal" }, correct: false },
      { id: "d", text: { en: "A man lifting a heavy barbell upwards", ms: "Lelaki mengangkat beban berat" }, correct: false },
    ],
    explanation: {
      en: "Forces are in equilibrium when an object is stationary or moving at constant velocity (zero acceleration, resultant force = 0).",
      ms: "Daya berada dalam keseimbangan apabila objek pegun atau bergerak dengan halaju malar (daya paduan sifar).",
    },
  },
  {
    id: "phy-2023-k1-20",
    type: "KBAT",
    yearTag: "SPM 2023 K1 • Q20",
    question: {
      en: "Aina (on the left) pulls a teddy bear with 15 N while Aiza (on the right) pulls it with 10 N in the opposite direction. What is the resultant force?",
      ms: "Aina (di kiri) menarik anak patung beruang dengan daya 15 N manakala Aiza (di kanan) menarik dengan daya 10 N. Apakah daya paduan yang terhasil?",
    },
    options: [
      { id: "a", text: { en: "5 N towards Aina", ms: "5 N ke arah Aina" }, correct: true },
      { id: "b", text: { en: "5 N towards Aiza", ms: "5 N ke arah Aiza" }, correct: false },
      { id: "c", text: { en: "25 N towards Aina", ms: "25 N ke arah Aina" }, correct: false },
      { id: "d", text: { en: "25 N towards Aiza", ms: "25 N ke arah Aiza" }, correct: false },
    ],
    explanation: {
      en: "Resultant force = 15 N − 10 N = 5 N in the direction of the larger force (towards Aina).",
      ms: "Daya paduan = 15 N − 10 N = 5 N ke arah daya yang lebih besar iaitu ke arah Aina.",
    },
  },
  {
    id: "phy-2023-k1-21",
    type: "KBAT",
    yearTag: "SPM 2023 K1 • Q21",
    question: {
      en: "A trolley placed against a compressed spring is released, accelerates up to an inclined track, and slows down until it stops momentarily at the end of the track. Which velocity-time (v-t) graph represents its motion?",
      ms: "Sebuah troli di hadapan spring termampat dilepaskan lalu menaiki landasan condong sehingga berhenti seketika di hujung landasan. Graf halaju-masa (v-t) manakah mewakili gerakan troli itu?",
    },
    options: [
      { id: "a", text: { en: "V-shaped graph dropping to zero then rising", ms: "Graf berbentuk V turun ke sifar kemudian naik" }, correct: false },
      { id: "b", text: { en: "Triangle graph: starts at 0, increases linearly to peak v, then decreases linearly back to 0", ms: "Graf segi tiga: bermula 0, meningkat linear ke puncak v, kemudian menurun linear ke 0" }, correct: true },
      { id: "c", text: { en: "Vertical jump up then horizontal constant line", ms: "Naik menegak kemudian garis mendatar malar" }, correct: false },
      { id: "d", text: { en: "Linear increase then horizontal constant line", ms: "Meningkat secara linear kemudian garis mendatar malar" }, correct: false },
    ],
    explanation: {
      en: "The spring accelerates the trolley from rest to maximum velocity; as the trolley climbs the inclined track, gravity decelerates it uniformly until v = 0 at the top.",
      ms: "Spring memecutkan troli dari halaju sifar ke halaju maksimum, kemudian troli menyahpecut secara seragam menaiki landasan condong sehingga v = 0.",
    },
  },
  {
    id: "phy-2023-k1-22",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q22",
    question: {
      en: "A U-tube manometer measures the gas pressure in an inflated balloon. The coloured water level in the left arm (connected to balloon) is lower than the right arm (open to atmosphere). Which statement is correct?",
      ms: "Sebuah manometer mengukur tekanan gas dalam belon. Paras air berwarna di lengan kiri (belon) lebih rendah daripada lengan kanan (udara luar). Pernyataan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "The gas pressure in the balloon is less than atmospheric pressure", ms: "Tekanan gas dalam belon kurang daripada tekanan atmosfera" }, correct: false },
      { id: "b", text: { en: "The gas pressure in the balloon is greater than atmospheric pressure", ms: "Tekanan gas dalam belon lebih besar daripada tekanan atmosfera" }, correct: true },
      { id: "c", text: { en: "The gas pressure in the balloon is equal to atmospheric pressure", ms: "Tekanan gas dalam belon sama dengan tekanan atmosfera" }, correct: false },
    ],
    explanation: {
      en: "Because the gas pushes the water column down on the balloon side and up on the atmospheric side, P_gas = P_atm + hρg > P_atm.",
      ms: "Gas menolak turus air ke bawah di sebelah belon, bermaksud P_gas = P_atm + hρg > P_atm.",
    },
  },
  {
    id: "phy-2023-k1-23",
    type: "KBAT",
    yearTag: "SPM 2023 K1 • Q23",
    question: {
      en: "A water supply tower feeds a house water tank Q. The vertical height from the water surface in the house tank Q up to the free water surface inside the tower tank is 50 m (the tower tank itself is 17 m deep). What is the water pressure at Q? (ρ = 1000 kg m⁻³, g = 9.81 m s⁻²)",
      ms: "Sistem bekalan air dari menara air membekalkan air ke tangki rumah Q. Ketinggian menegak dari permukaan air di Q ke permukaan air di menara ialah 50 m (kedalaman tangki menara ialah 17 m). Berapakah tekanan air di Q? (ρ = 1000 kg m⁻³)",
    },
    options: [
      { id: "a", text: { en: "1.7 × 10⁵ Pa", ms: "1.7 × 10⁵ Pa" }, correct: false },
      { id: "b", text: { en: "3.3 × 10⁵ Pa", ms: "3.3 × 10⁵ Pa" }, correct: false },
      { id: "c", text: { en: "4.9 × 10⁵ Pa", ms: "4.9 × 10⁵ Pa" }, correct: true },
      { id: "d", text: { en: "6.7 × 10⁵ Pa", ms: "6.7 × 10⁵ Pa" }, correct: false },
    ],
    explanation: {
      en: "Liquid pressure P = hρg depends on the total vertical depth h = 50 m below the free water surface: P = 50 × 1000 × 9.81 = 4.905 × 10⁵ Pa ≈ 4.9 × 10⁵ Pa.",
      ms: "Tekanan cecair P = hρg menggunakan kedalaman menegak penuh h = 50 m: P = 50 × 1000 × 9.81 ≈ 4.9 × 10⁵ Pa.",
    },
  },
  {
    id: "phy-2023-k1-24",
    type: "KBAT",
    yearTag: "SPM 2023 K1 • Q24",
    question: {
      en: "A gas of constant mass at uniform temperature in a weather balloon has a pressure of 4000 Pa and volume 2.0 m³. What is its pressure when its volume expands to 2.5 m³?",
      ms: "Suatu gas berjisim tetap pada suhu seragam dalam belon kaji cuaca mempunyai tekanan 4000 Pa dan isi padu 2.0 m³. Berapakah tekanannya apabila isi padunya ialah 2.5 m³?",
    },
    options: [
      { id: "a", text: { en: "800 Pa", ms: "800 Pa" }, correct: false },
      { id: "b", text: { en: "3200 Pa", ms: "3200 Pa" }, correct: true },
      { id: "c", text: { en: "5000 Pa", ms: "5000 Pa" }, correct: false },
      { id: "d", text: { en: "20 000 Pa", ms: "20 000 Pa" }, correct: false },
    ],
    explanation: {
      en: "By Boyle's Law, P₁V₁ = P₂V₂ → 4000 × 2.0 = P₂ × 2.5 → P₂ = 8000 / 2.5 = 3200 Pa.",
      ms: "Mengikut Hukum Boyle, P₁V₁ = P₂V₂ → P₂ = (4000 × 2.0) / 2.5 = 3200 Pa.",
    },
  },
  {
    id: "phy-2023-k1-25",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q25",
    question: {
      en: "Energy loss occurs during electricity transmission from a power generating station to consumers. Which action should be taken to reduce this energy loss?",
      ms: "Masalah kehilangan tenaga berlaku semasa penghantaran elektrik dari stesen penjana kuasa kepada pengguna. Tindakan manakah perlu dilakukan?",
    },
    options: [
      { id: "a", text: { en: "Increase the current in the cable", ms: "Meningkatkan arus dalam kabel" }, correct: false },
      { id: "b", text: { en: "Transmit electricity at low voltage", ms: "Menghantar tenaga elektrik pada voltan rendah" }, correct: false },
      { id: "c", text: { en: "Increase the output voltage from the power generating station", ms: "Meningkatkan voltan output dari stesen penjana kuasa" }, correct: true },
      { id: "d", text: { en: "Use cables with small diameter", ms: "Menggunakan kabel yang berdiameter kecil" }, correct: false },
    ],
    explanation: {
      en: "Stepping up transmission voltage lowers the current (I = P/V), drastically reducing resistive heat loss (P_loss = I²R) in transmission cables.",
      ms: "Menaikkan voltan penghantaran mengurangkan arus dalam kabel lalu mengurangkan kehilangan tenaga haba I²R.",
    },
  },
  {
    id: "phy-2023-k1-26",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q26",
    question: {
      en: "A metal-coated ping pong ball hung by a nylon string oscillates between two metal plates connected to an EHT supply. Which change increases the speed of oscillation?",
      ms: "Bola ping pong bersalut logam digantung dengan tali nilon berayun di antara dua plat logam bervoltan lampau tinggi (V.L.T.). Perubahan manakah meningkatkan laju ayunan?",
    },
    options: [
      { id: "a", text: { en: "Increase the length of nylon string", ms: "Menambahkan panjang tali nilon" }, correct: false },
      { id: "b", text: { en: "Increase the distance between two metal plates", ms: "Menambahkan jarak antara dua plat logam" }, correct: false },
      { id: "c", text: { en: "Increase the potential difference of extra high tension (EHT)", ms: "Menambahkan beza keupayaan voltan lampau tinggi (V.L.T.)" }, correct: true },
      { id: "d", text: { en: "Increase the thickness of the metal plate", ms: "Menambahkan ketebalan plat logam" }, correct: false },
    ],
    explanation: {
      en: "Increasing the EHT potential difference strengthens the electric field (E = V/d), accelerating the charged ball faster between the plates.",
      ms: "Menambahkan beza keupayaan V.L.T. menguatkan medan elektrik dan memecutkan bola dengan lebih laju.",
    },
  },
  {
    id: "phy-2023-k1-27",
    type: "KBAT",
    yearTag: "SPM 2023 K1 • Q27",
    question: {
      en: "A 3 V battery is connected to a 1 Ω resistor in series with two parallel 2 Ω resistors. What is the ammeter reading in the main branch?",
      ms: "Bateri 3 V disambung kepada perintang 1 Ω secara siri dengan dua perintang 2 Ω yang disambung selari. Berapakah bacaan ammeter dalam litar utama?",
    },
    options: [
      { id: "a", text: { en: "0.6 A", ms: "0.6 A" }, correct: false },
      { id: "b", text: { en: "0.9 A", ms: "0.9 A" }, correct: false },
      { id: "c", text: { en: "1.0 A", ms: "1.0 A" }, correct: false },
      { id: "d", text: { en: "1.5 A", ms: "1.5 A" }, correct: true },
    ],
    explanation: {
      en: "Parallel resistance R_p = (2 × 2)/(2 + 2) = 1 Ω. Total resistance R = 1 + 1 = 2 Ω. Current I = V / R = 3 / 2 = 1.5 A.",
      ms: "Rintangan selari R_p = 1 Ω. Jumlah rintangan R = 1 + 1 = 2 Ω. Bacaan ammeter I = 3 / 2 = 1.5 A.",
    },
  },
  {
    id: "phy-2023-k1-28",
    type: "KBAT",
    yearTag: "SPM 2023 K1 • Q28",
    question: {
      en: "In a circuit with internal resistance r = 0.5 Ω, load resistor R = 4.5 Ω, and current I = 1.2 A (printed as 0.2 A in some scans), what is the electromotive force (e.m.f.) of the dry cell?",
      ms: "Dalam litar dengan rintangan dalam r = 0.5 Ω, perintang R = 4.5 Ω dan arus I = 1.2 A (tercetak 0.2 A pada sesetengah salinan), apakah daya gerak elektrik (d.g.e.) sel kering itu?",
    },
    options: [
      { id: "a", text: { en: "0.6 V", ms: "0.6 V" }, correct: false },
      { id: "b", text: { en: "4.8 V", ms: "4.8 V" }, correct: false },
      { id: "c", text: { en: "5.4 V", ms: "5.4 V" }, correct: false },
      { id: "d", text: { en: "6.0 V", ms: "6.0 V" }, correct: true },
    ],
    explanation: {
      en: "Using ε = I(R + r) = 1.2 × (4.5 + 0.5) = 6.0 V (note: 0.6 V = Ir, 5.4 V = IR are distractors from I = 1.2 A).",
      ms: "Menggunakan ε = I(R + r) = 1.2 × (4.5 + 0.5) = 6.0 V.",
    },
  },
  {
    id: "phy-2023-k1-29",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q29",
    question: {
      en: "A current-carrying conductor placed between N and S magnet poles moves in a specific direction. How is the direction of motion of the conductor determined?",
      ms: "Satu konduktor pembawa arus diletakkan antara kutub magnet U dan S. Arah gerakan konduktor boleh ditentukan oleh",
    },
    options: [
      { id: "a", text: { en: "Fleming's Right Hand Rule", ms: "Peraturan Tangan Kanan Fleming" }, correct: false },
      { id: "b", text: { en: "Fleming's Left Hand Rule", ms: "Peraturan Tangan Kiri Fleming" }, correct: true },
      { id: "c", text: { en: "Faraday's Law", ms: "Hukum Faraday" }, correct: false },
      { id: "d", text: { en: "Lenz's Law", ms: "Hukum Lenz" }, correct: false },
    ],
    explanation: {
      en: "Fleming's Left-Hand Rule determines the direction of the magnetic force (motion) acting on a current-carrying conductor in a magnetic field.",
      ms: "Peraturan Tangan Kiri Fleming menentukan arah daya/gerakan konduktor pembawa arus dalam medan magnet.",
    },
  },
  {
    id: "phy-2023-k1-30",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q30",
    question: {
      en: "Moving a bar magnet in and out of a solenoid causes the galvanometer needle to deflect left and right. What causes this change in deflection direction of the galvanometer needle?",
      ms: "Gerakan magnet keluar dan masuk dalam solenoid menyebabkan jarum galvanometer terpesong ke kiri dan ke kanan. Apakah yang menyebabkan perubahan pesongan jarum galvanometer?",
    },
    options: [
      { id: "a", text: { en: "Change in the direction of the induced current", ms: "Perubahan arah arus aruhan" }, correct: true },
      { id: "b", text: { en: "Change in the magnitude of the induced current", ms: "Perubahan magnitud arus aruhan" }, correct: false },
      { id: "c", text: { en: "Change in the speed of the magnet movement", ms: "Perubahan laju gerakan magnet" }, correct: false },
      { id: "d", text: { en: "Changes in the number of turns of the solenoid", ms: "Perubahan bilangan lilitan solenoid" }, correct: false },
    ],
    explanation: {
      en: "Moving the magnet in vs out reverses the direction of the induced current (by Lenz's law), causing the galvanometer pointer to deflect left and right.",
      ms: "Gerakan keluar dan masuk menukar arah arus aruhan (Hukum Lenz) lalu memesongkan jarum ke kiri dan ke kanan.",
    },
  },
  {
    id: "phy-2023-k1-31",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q31",
    question: {
      en: "Which statement is correct regarding the pointer deflection in a moving-coil ammeter?",
      ms: "Antara yang berikut, pernyataan manakah yang betul tentang pesongan penunjuk ammeter gegelung bergerak?",
    },
    options: [
      { id: "a", text: { en: "A pair of magnetic forces in opposite directions rotates the current-carrying copper coil", ms: "Pasangan daya magnet yang bertentangan arah memutarkan gegelung kuprum berarus" }, correct: true },
      { id: "b", text: { en: "A pair of magnetic forces in opposite directions rotates the control spring", ms: "Pasangan daya magnet bertentangan memutarkan spring pengawal" }, correct: false },
      { id: "c", text: { en: "A permanent magnet rotates the current-carrying copper coil", ms: "Magnet kekal memutarkan gegelung kuprum berarus" }, correct: false },
      { id: "d", text: { en: "A permanent magnet rotates the control spring", ms: "Magnet kekal memutarkan spring pengawal" }, correct: false },
    ],
    explanation: {
      en: "Opposite currents on the two sides of the copper coil in the permanent magnetic field experience a pair of opposite forces (catapult effect), creating torque to rotate the coil.",
      ms: "Pasangan daya magnet yang bertentangan arah pada kedua-dua sisi gegelung kuprum berarus menghasilkan tork putaran.",
    },
  },
  {
    id: "phy-2023-k1-32",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q32",
    question: {
      en: "Diagram 23 shows four electronic components: P (3-pin power transistor), Q (3-pin small transistor), R (2-pin capacitor/diode), and S (2-pin cylindrical capacitor). Which components can be used as a current amplifier?",
      ms: "Rajah 23 menunjukkan empat komponen elektronik: P (transistor 3 kaki), Q (transistor 3 kaki), R (komponen 2 kaki) dan S (kapasitor 2 kaki). Komponen manakah boleh digunakan sebagai penguat arus?",
    },
    options: [
      { id: "a", text: { en: "P and Q", ms: "P dan Q" }, correct: true },
      { id: "b", text: { en: "Q and R", ms: "Q dan R" }, correct: false },
      { id: "c", text: { en: "R and S", ms: "R dan S" }, correct: false },
      { id: "d", text: { en: "P and S", ms: "P dan S" }, correct: false },
    ],
    explanation: {
      en: "Transistors have 3 terminals (Base, Collector, Emitter) and act as current amplifiers or automatic switches; P and Q are transistors.",
      ms: "Transistor mempunyai 3 kaki (Tapak, Pengumpul, Pengeluar) dan berfungsi sebagai penguat arus, iaitu komponen P dan Q.",
    },
  },
  {
    id: "phy-2023-k1-33",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q33",
    question: {
      en: "An npn transistor has upper n-region X, middle p-region Y, and lower n-region Z (symbol shows arrow pointing outward at Z). Which identifies X, Y, and Z correctly?",
      ms: "Suatu transistor npn mempunyai lapisan atas X (n), tengah Y (p) dan bawah Z (n) dengan anak panah simbol keluar pada Z. Yang manakah betul bagi X, Y dan Z?",
    },
    options: [
      { id: "a", text: { en: "X: Base | Y: Collector | Z: Emitter", ms: "X: Tapak | Y: Pengumpul | Z: Pengeluar" }, correct: false },
      { id: "b", text: { en: "X: Collector | Y: Base | Z: Emitter", ms: "X: Pengumpul | Y: Tapak | Z: Pengeluar" }, correct: true },
      { id: "c", text: { en: "X: Emitter | Y: Base | Z: Collector", ms: "X: Pengeluar | Y: Tapak | Z: Pengumpul" }, correct: false },
      { id: "d", text: { en: "X: Collector | Y: Emitter | Z: Base", ms: "X: Pengumpul | Y: Pengeluar | Z: Tapak" }, correct: false },
    ],
    explanation: {
      en: "The middle terminal Y is the Base, the terminal with the arrow Z is the Emitter, and the remaining terminal X is the Collector.",
      ms: "Terminal tengah Y ialah Tapak, terminal dengan anak panah Z ialah Pengeluar dan X ialah Pengumpul.",
    },
  },
  {
    id: "phy-2023-k1-34",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q34",
    question: {
      en: "In a light-controlled switch circuit, the LDR is connected at the lower half of the potential divider across the base-emitter junction. Which combination of I_C and I_B lights up bulb M at night?",
      ms: "Dalam litar suis kawalan cahaya dengan PPC di bahagian bawah pembahagi voltan merentasi tapak-pengeluar, kombinasi I_C dan I_B manakah betul untuk menyalakan mentol M pada waktu malam?",
    },
    options: [
      { id: "a", text: { en: "I_C: Increases | I_B: Increases", ms: "I_C: Meningkat | I_B: Meningkat" }, correct: true },
      { id: "b", text: { en: "I_C: Increases | I_B: Reduces", ms: "I_C: Meningkat | I_B: Berkurang" }, correct: false },
      { id: "c", text: { en: "I_C: Reduces | I_B: Increases", ms: "I_C: Berkurang | I_B: Meningkat" }, correct: false },
      { id: "d", text: { en: "I_C: Reduces | I_B: Reduces", ms: "I_C: Berkurang | I_B: Berkurang" }, correct: false },
    ],
    explanation: {
      en: "At night, LDR resistance increases → base voltage rises → base current I_B increases → switches on a larger collector current I_C to light bulb M.",
      ms: "Pada waktu malam, rintangan PPC meningkat → voltan tapak bertambah → I_B meningkat dan menyebabkan I_C meningkat untuk menyalakan mentol.",
    },
  },
  {
    id: "phy-2023-k1-35",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q35",
    question: {
      en: "Which statement describes the use of graphite cores in nuclear reactors?",
      ms: "Pernyataan manakah yang menerangkan kegunaan teras grafit dalam reaktor nuklear?",
    },
    options: [
      { id: "a", text: { en: "Remove the heat of reaction", ms: "Menyingkirkan haba tindak balas" }, correct: false },
      { id: "b", text: { en: "Slow down the motion of neutrons", ms: "Memperlahankan gerakan neutron" }, correct: true },
      { id: "c", text: { en: "Absorb some of the secondary neutrons", ms: "Menyerap sebahagian neutron sekunder" }, correct: false },
      { id: "d", text: { en: "Increase the rate of nuclear fusion", ms: "Meningkatkan kadar tindak balas pelakuran" }, correct: false },
    ],
    explanation: {
      en: "Graphite acts as a moderator to slow down fast neutrons so they can be captured effectively by U-235 nuclei to sustain fission.",
      ms: "Teras grafit berfungsi sebagai moderator untuk memperlahankan gerakan neutron pantas.",
    },
  },
  {
    id: "phy-2023-k1-36",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q36",
    question: {
      en: "Which radioisotope is most suitable for detecting leaks in an underground water pipe?",
      ms: "Antara berikut, radioisotop manakah yang paling sesuai digunakan untuk mengesan kebocoran paip bawah tanah?",
    },
    options: [
      { id: "a", text: { en: "P (half-life 60 seconds)", ms: "P (separuh hayat 60 saat)" }, correct: false },
      { id: "b", text: { en: "Q (half-life 12 hours)", ms: "Q (separuh hayat 12 jam)" }, correct: true },
      { id: "c", text: { en: "R (half-life 6 days)", ms: "R (separuh hayat 6 hari)" }, correct: false },
      { id: "d", text: { en: "S (half-life 12 months)", ms: "S (separuh hayat 12 bulan)" }, correct: false },
    ],
    explanation: {
      en: "A short half-life of several hours (12 hours) is long enough for detection along the pipe yet short enough to decay safely without long-term contamination.",
      ms: "Separuh hayat 12 jam cukup lama untuk pengesanan kebocoran dan cukup singkat supaya tidak mencemarkan air dalam jangka panjang.",
    },
  },
  {
    id: "phy-2023-k1-37",
    type: "KBAT",
    yearTag: "SPM 2023 K1 • Q37",
    question: {
      en: "In the radioactive decay equation ⁹⁰₃₈Sr → ⁹⁰₃₉Y + Q + energy, what does Q represent?",
      ms: "Dalam persamaan reputan ⁹⁰₃₈Sr → ⁹⁰₃₉Y + Q + tenaga, apakah yang diwakili oleh Q?",
    },
    options: [
      { id: "a", text: { en: "α-particle", ms: "Zarah-α" }, correct: false },
      { id: "b", text: { en: "β-particle", ms: "Zarah-β" }, correct: true },
      { id: "c", text: { en: "γ-ray", ms: "Sinar-γ" }, correct: false },
      { id: "d", text: { en: "Neutron, n", ms: "Neutron, n" }, correct: false },
    ],
    explanation: {
      en: "Mass number stays 90 while atomic number increases by 1 (38 → 39), indicating emission of a β-particle (⁰₋₁e).",
      ms: "Nombor nukleon kekal 90 dan nombor proton bertambah 1 (38 → 39), menunjukkan pemancaran zarah-β (⁰₋₁e).",
    },
  },
  {
    id: "phy-2023-k1-38",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q38",
    question: {
      en: "Which is the unit used to measure the mass of atoms and subatomic particles?",
      ms: "Antara yang berikut, yang manakah unit bagi jisim atom dan zarah subatom?",
    },
    options: [
      { id: "a", text: { en: "Milligram", ms: "Miligram" }, correct: false },
      { id: "b", text: { en: "Becquerel", ms: "Becquerel" }, correct: false },
      { id: "c", text: { en: "Proton number", ms: "Nombor proton" }, correct: false },
      { id: "d", text: { en: "Atomic mass unit", ms: "Unit jisim atom" }, correct: true },
    ],
    explanation: {
      en: "Atomic and subatomic masses are measured in atomic mass units (u or a.m.u., where 1 u = 1.66 × 10⁻²⁷ kg).",
      ms: "Jisim atom dan zarah subatom diukur dalam unit jisim atom (u.j.a.).",
    },
  },
  {
    id: "phy-2023-k1-39",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q39",
    question: {
      en: "A piece of lithium metal in a photocell is illuminated with light, but no photoelectrons are emitted. Why?",
      ms: "Sekeping logam litium disinari cahaya dalam sel foto tetapi tiada fotoelektron dipancarkan. Pernyataan manakah betul?",
    },
    options: [
      { id: "a", text: { en: "Light intensity is insufficient to emit photoelectrons", ms: "Keamatan cahaya tidak mencukupi untuk mengeluarkan fotoelektron" }, correct: false },
      { id: "b", text: { en: "Duration of light exposure is too short", ms: "Masa plat litium didedahkan kepada cahaya adalah singkat" }, correct: false },
      { id: "c", text: { en: "Work function of lithium is lower than the energy of one photon", ms: "Fungsi kerja logam litium lebih rendah daripada tenaga satu foton" }, correct: false },
      { id: "d", text: { en: "Frequency of light is lower than the threshold frequency of lithium metal", ms: "Frekuensi cahaya lebih rendah daripada frekuensi ambang logam litium" }, correct: true },
    ],
    explanation: {
      en: "Photoelectric emission only occurs if incident light frequency equals or exceeds the metal's threshold frequency f₀, regardless of intensity or exposure time.",
      ms: "Fotoelektron hanya terpancar jika frekuensi cahaya melebihi frekuensi ambang logam tersebut.",
    },
  },
  {
    id: "phy-2023-k1-40",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q40",
    question: {
      en: "Which statement correctly expresses the Quantum Theory of Max Planck and Albert Einstein?",
      ms: "Antara pernyataan berikut, yang manakah menyatakan Teori Kuantum Max Planck dan Albert Einstein?",
    },
    options: [
      { id: "a", text: { en: "Photon energy is inversely proportional to frequency", ms: "Tenaga foton berkadar songsang dengan frekuensi" }, correct: false },
      { id: "b", text: { en: "Discrete energy packets and not continuous energy", ms: "Paket tenaga yang diskrit dan bukan tenaga selanjar" }, correct: true },
      { id: "c", text: { en: "A photon is a quantum of light energy that cannot be transferred", ms: "Foton ialah kuantum tenaga cahaya yang tidak boleh dipindahkan" }, correct: false },
      { id: "d", text: { en: "A photon is light energy existing in continuous waves", ms: "Foton ialah tenaga cahaya berterusan" }, correct: false },
    ],
    explanation: {
      en: "Planck and Einstein proposed that electromagnetic radiation consists of discrete energy packets (quanta/photons) of energy E = hf rather than continuous energy.",
      ms: "Teori Kuantum menyatakan sinaran elektromagnet terdiri daripada paket tenaga yang diskrit (foton) dan bukan tenaga selanjar.",
    },
  },
];

export const PHYSICS_2023_K2_SECTIONS: Paper2SectionQuestion[] = [
  {
    id: "phy-2023-k2-q1",
    section: "A",
    questionNumber: 1,
    totalMarks: 4,
    stem: {
      en: "Diagram 1 shows a coastal breeze phenomenon occurring due to the difference in specific heat capacity between land and ocean during the day.",
      ms: "Rajah 1 menunjukkan fenomena yang berlaku disebabkan perbezaan muatan haba tentu antara daratan dengan lautan pada waktu siang.",
    },
    parts: [
      {
        label: "(a)",
        prompt: {
          en: "What is meant by specific heat capacity?",
          ms: "Apakah maksud muatan haba tentu?",
        },
        answer: {
          en: "Quantity of heat energy required to raise the temperature of 1 kg of a substance by 1°C (or 1 K).",
          ms: "Kuantiti haba yang diperlukan untuk menaikkan suhu 1 kg bahan sebanyak 1°C (atau 1 K).",
        },
        marks: 1,
      },
      {
        label: "(b)(i)-(ii)",
        prompt: {
          en: "Identify which heats up faster during daytime (land or sea water) and give one reason.",
          ms: "Nyatakan mana lebih cepat panas pada waktu siang dan beri satu sebab.",
        },
        answer: {
          en: "During day time, land heats up faster • Because land has a lower specific heat capacity than sea water.",
          ms: "Daratan lebih cepat panas pada waktu siang • Kerana muatan haba tentu daratan lebih rendah daripada air laut.",
        },
        marks: 2,
      },
      {
        label: "(c)",
        prompt: {
          en: "Name the phenomenon shown in Diagram 1.",
          ms: "Namakan fenomena yang berlaku dalam Rajah 1.",
        },
        answer: { en: "Sea breeze", ms: "Bayu laut" },
        marks: 1,
      },
    ],
  },
  {
    id: "phy-2023-k2-q2",
    section: "A",
    questionNumber: 2,
    totalMarks: 5,
    stem: {
      en: "Diagram 2 shows a straight-line graph of Force F (N) against extension of spring X (cm) for a steel spring passing through (0, 0) and (8 cm, 20 N).",
      ms: "Rajah 2 menunjukkan graf daya F (N) melawan pemanjangan spring X (cm) bagi spring keluli melalui (0, 0) dan (8 cm, 20 N).",
    },
    parts: [
      {
        label: "(a)",
        prompt: {
          en: "Name the law explaining the relationship between force and extension of a spring.",
          ms: "Nyatakan hukum yang menerangkan hubungan antara daya dengan pemanjangan spring.",
        },
        answer: { en: "Hooke's Law", ms: "Hukum Hooke" },
        marks: 1,
      },
      {
        label: "(b)",
        prompt: {
          en: "Calculate the spring constant of the steel spring from Diagram 2.",
          ms: "Hitung pemalar spring keluli tersebut berdasarkan Rajah 2.",
        },
        answer: {
          en: "k = F / X = 20 / 8 = 2.5 N cm⁻¹ (or 20 / 0.08 = 250 N m⁻¹)",
          ms: "k = F / X = 20 / 8 = 2.5 N cm⁻¹ (atau 250 N m⁻¹)",
        },
        marks: 2,
      },
      {
        label: "(c)(i)-(ii)",
        prompt: {
          en: "What happens to the gradient if replaced with an identical-dimension copper spring, and why?",
          ms: "Apakah berlaku kepada kecerunan graf jika diganti dengan spring kuprum yang serupa, dan beri sebab.",
        },
        answer: {
          en: "Gradient decreases • Because copper is less stiff / has a smaller spring constant k than steel.",
          ms: "Kecerunan graf berkurang • Kerana kuprum kurang keras / mempunyai pemalar spring lebih kecil daripada keluli.",
        },
        marks: 2,
      },
    ],
  },
  {
    id: "phy-2023-k2-q3",
    section: "A",
    questionNumber: 3,
    totalMarks: 6,
    stem: {
      en: "Diagram 3 shows part of a ray diagram for a convex lens with an object placed beyond 2F forming a diminished inverted image between F and 2F.",
      ms: "Rajah 3 menunjukkan sebahagian rajah sinar kanta cembung dengan objek diletakkan melebihi 2F membentuk imej songsang diperkecil antara F dan 2F.",
    },
    parts: [
      {
        label: "(a)-(b)",
        prompt: {
          en: "State another name for a convex lens, and describe how to complete the ray diagram with one more ray.",
          ms: "Nyatakan nama lain bagi kanta cembung dan terangkan cara melengkapkan rajah sinar dengan satu sinar lagi.",
        },
        answer: {
          en: "Converging lens • Draw a ray from the top of the object parallel to the principal axis, which refracts through the focal point F on the other side to meet the tip of the image.",
          ms: "Kanta penumpu • Lukis sinar dari puncak objek selari paksi utama dan membias melalui titik fokus F ke puncak imej.",
        },
        marks: 2,
      },
      {
        label: "(c)(i)-(ii)",
        prompt: {
          en: "When changed to a thicker convex lens (object stays at same position), what happens to focal length and image size?",
          ms: "Apabila ditukar kepada kanta lebih tebal (objek kekal), apakah berlaku kepada panjang fokus dan saiz imej?",
        },
        answer: {
          en: "Focal length decreases / becomes shorter • Image size decreases / becomes smaller.",
          ms: "Panjang fokus berkurang • Saiz imej berkurang / menjadi lebih kecil.",
        },
        marks: 2,
      },
      {
        label: "(d)",
        prompt: {
          en: "An object is placed 12 cm from the optical centre and a real image forms at 9 cm. Calculate linear magnification.",
          ms: "Objek diletakkan pada 12 cm dan imej nyata terbentuk pada 9 cm. Hitung pembesaran linear.",
        },
        answer: { en: "m = v / u = 9 / 12 = 0.75", ms: "m = v / u = 9 / 12 = 0.75" },
        marks: 2,
      },
    ],
  },
  {
    id: "phy-2023-k2-q4",
    section: "A",
    questionNumber: 4,
    totalMarks: 9,
    stem: {
      en: "Diagram 4 shows an automatic light-switch transistor circuit (18 V supply, R₂ = 10 kΩ at top, LDR at bottom, 1 kΩ base resistor). In the dark, LDR resistance is 50 kΩ.",
      ms: "Rajah 4 menunjukkan litar transistor suis automatik (bekalan 18 V, R₂ = 10 kΩ di atas, PPC di bawah, perintang tapak 1 kΩ). Dalam gelap, rintangan PPC ialah 50 kΩ.",
    },
    parts: [
      {
        label: "(a)",
        prompt: { en: "Name the type of transistor K.", ms: "Namakan jenis transistor K." },
        answer: { en: "npn transistor", ms: "Transistor npn" },
        marks: 1,
      },
      {
        label: "(b)",
        prompt: {
          en: "Explain how the bulb lights up in the dark.",
          ms: "Terangkan bagaimana mentol menyala dalam keadaan gelap.",
        },
        answer: {
          en: "In the dark, LDR resistance increases → voltage across LDR (V_BE) increases above threshold → base current flows → turns on transistor so large collector current flows to light the bulb.",
          ms: "Dalam gelap, rintangan PPC meningkat → voltan merentasi PPC bertambah → arus tapak mengalir → menghidupkan transistor supaya arus pengumpul menyalakan mentol.",
        },
        marks: 3,
      },
      {
        label: "(c)(i)-(ii)",
        prompt: {
          en: "When LDR resistance is 50 kΩ, calculate (i) voltage across LDR and (ii) current flowing through LDR.",
          ms: "Apabila rintangan PPC = 50 kΩ, hitung (i) voltan merentasi PPC dan (ii) arus mengalir melalui PPC.",
        },
        answer: {
          en: "V_LDR = (50 / (50 + 10)) × 18 = 15 V • I = 18 / (60 × 10³) = 3.0 × 10⁻⁴ A (0.3 mA)",
          ms: "V_PPC = (50 / 60) × 18 = 15 V • I = 18 / 60 000 = 3.0 × 10⁻⁴ A (0.3 mA)",
        },
        marks: 5,
      },
    ],
  },
  {
    id: "phy-2023-k2-q5",
    section: "A",
    questionNumber: 5,
    totalMarks: 9,
    stem: {
      en: "Diagrams 5.1 (a = 3.0 cm, amplitude = 1.0 cm) and 5.2 (a = 1.0 cm, amplitude = 0.6 cm) show water waves passing through slits of different sizes. Diagram 5.3 shows a flood siren near houses.",
      ms: "Rajah 5.1 (a = 3.0 cm, amplitud = 1.0 cm) dan 5.2 (a = 1.0 cm, amplitud = 0.6 cm) menunjukkan gelombang air melalui celah berbeza saiz. Rajah 5.3 menunjukkan sistem siren banjir.",
    },
    parts: [
      {
        label: "(a)-(d)",
        prompt: {
          en: "Name the phenomenon, compare slit size, amplitude, and wave spreading between 5.1 and 5.2, state the relationships, and explain why amplitude changes.",
          ms: "Namakan fenomena, bandingkan saiz celah, amplitud dan penyebaran gelombang, nyatakan hubungan dan sebab amplitud berubah.",
        },
        answer: {
          en: "Diffraction • 5.1 > 5.2 for slit size and amplitude; 5.1 < 5.2 for wave spreading • Smaller slit → greater spreading → smaller amplitude • Energy spreads over a wider wavefront area.",
          ms: "Pembelauan • 5.1 > 5.2 bagi saiz celah dan amplitud; 5.1 < 5.2 bagi penyebaran gelombang • Celah kecil → penyebaran besar → amplitud kecil kerana tenaga tersebar lebih luas.",
        },
        marks: 7,
      },
      {
        label: "(e)",
        prompt: {
          en: "Sound from the flood siren is not heard clearly by residents. What change to wave frequency solves this, and why?",
          ms: "Bunyi siren tidak didengari dengan jelas oleh penduduk. Apakah perubahan terhadap frekuensi gelombang untuk mengatasinya dan terangkan?",
        },
        answer: {
          en: "Decrease the frequency of the sound wave → increases wavelength (v = fλ) → greater diffraction around buildings/obstacles so sound reaches residents clearly.",
          ms: "Kurangkan frekuensi gelombang bunyi → panjang gelombang bertambah → pembelauan lebih ketara melepasi halangan rumah.",
        },
        marks: 2,
      },
    ],
  },
  {
    id: "phy-2023-k2-q6",
    section: "A",
    questionNumber: 6,
    totalMarks: 9,
    stem: {
      en: "Diagram 6.1 shows a current-carrying conductor between N (left) and S (right) poles with current flowing out toward bottom-left. Diagrams 6.2(a) (1.5 V, 2 rps) and 6.2(b) (3.0 V, 5 rps) show a 10-turn coil motor.",
      ms: "Rajah 6.1 menunjukkan konduktor pembawa arus antara kutub U (kiri) dan S (kanan). Rajah 6.2(a) (1.5 V, 2 putaran/s) dan 6.2(b) (3.0 V, 5 putaran/s) menunjukkan motor gegelung 10 lilitan.",
    },
    parts: [
      {
        label: "(a)(i)-(ii)",
        prompt: {
          en: "State the direction of force on the conductor in Diagram 6.1 and define catapult field.",
          ms: "Nyatakan arah daya pada konduktor dalam Rajah 6.1 dan takrifkan medan lastik.",
        },
        answer: {
          en: "Upwards (by Fleming's Left-Hand Rule) • Catapult field is the resultant magnetic field produced by interaction between the magnetic field of a current-carrying conductor and that of a permanent magnet.",
          ms: "Ke atas (Petua Tangan Kiri Fleming) • Medan lastik ialah medan magnet paduan hasil interaksi medan magnet konduktor berarus dan magnet kekal.",
        },
        marks: 2,
      },
      {
        label: "(b)-(c)",
        prompt: {
          en: "Compare number of turns, potential difference, and rotation speed between 6.2(a) and 6.2(b), and state the relationships.",
          ms: "Bandingkan bilangan lilitan, beza keupayaan dan kelajuan putaran antara 6.2(a) dengan 6.2(b) serta nyatakan hubungannya.",
        },
        answer: {
          en: "Turns: same (10); Potential difference: 6.2(b) > 6.2(a); Speed: 6.2(b) > 6.2(a) • Higher potential difference → larger force → higher speed of rotation.",
          ms: "Bilangan lilitan sama; beza keupayaan 6.2(b) > 6.2(a); kelajuan 6.2(b) > 6.2(a) • Beza keupayaan lebih tinggi → daya lebih besar → kelajuan lebih tinggi.",
        },
        marks: 5,
      },
      {
        label: "(d)",
        prompt: {
          en: "If the dry cell in 6.2(a) is replaced with a 50 Hz a.c. supply, what happens to the coil rotation and why?",
          ms: "Jika sel kering digantikan dengan bekalan a.u. 50 Hz, apakah berlaku kepada putaran gegelung dan beri sebab.",
        },
        answer: {
          en: "The coil vibrates back and forth instead of rotating continuously in one direction because the direction of current and magnetic force reverses 50 times every second.",
          ms: "Gegelung bergetar ke hadapan dan belakang (tidak berputar berterusan) kerana arah arus dan daya magnet bertukar setiap separuh kitar.",
        },
        marks: 2,
      },
    ],
  },
  {
    id: "phy-2023-k2-q7",
    section: "A",
    questionNumber: 7,
    totalMarks: 9,
    stem: {
      en: "Diagram 7 shows a communication satellite at height h = 30 500 km above Earth (R = 6370 km, M = 5.97 × 10²⁴ kg, G = 6.67 × 10⁻¹¹). Table 7 compares Satellites P (Geostationary, 24 h), Q (Non-geostationary, 12 h), and R (Geostationary, 12 h).",
      ms: "Rajah 7 menunjukkan satelit komunikasi pada ketinggian h = 30 500 km dari permukaan Bumi (R = 6370 km). Jadual 7 membandingkan Satelit P (Geopegun, 24 jam), Q (Bukan geopegun, 12 jam) dan R (Geopegun, 12 jam).",
    },
    parts: [
      {
        label: "(a)-(b)",
        prompt: {
          en: "Name the force keeping the satellite in orbit, calculate orbital radius r (in km), and calculate linear speed v = √(GM/r).",
          ms: "Namakan daya yang mengekalkan satelit pada orbit, hitung jejari orbit r (km) dan laju linear satelit v.",
        },
        answer: {
          en: "Gravitational force (Centripetal force) • r = 6370 + 30 500 = 36 870 km (3.687 × 10⁷ m) • v = √((6.67×10⁻¹¹ × 5.97×10²⁴) / 3.687×10⁷) = 3286.35 m s⁻¹",
          ms: "Daya graviti • r = 36 870 km • v = 3286.35 m s⁻¹",
        },
        marks: 4,
      },
      {
        label: "(c)-(d)",
        prompt: {
          en: "State the suitable type of satellite and orbital period for worldwide live broadcast with reasons, and choose P, Q, or R.",
          ms: "Nyatakan jenis satelit dan tempoh orbit yang sesuai untuk siaran langsung seluruh dunia berserta sebab serta pilih satelit terbaik.",
        },
        answer: {
          en: "Geostationary (stays above same geographical location for continuous signal) • 24 hours (matches Earth's rotation period) • Choose Satellite P.",
          ms: "Geopegun (kekal di atas kedudukan sama) • 24 jam (sama dengan tempoh putaran Bumi) • Pilih Satelit P.",
        },
        marks: 5,
      },
    ],
  },
  {
    id: "phy-2023-k2-q8",
    section: "A",
    questionNumber: 8,
    totalMarks: 9,
    stem: {
      en: "Diagram 8.1 shows a circuit with dry cells of e.m.f. ε = 6 V, internal resistance r = 2 Ω, and external resistor R. Diagram 8.2 shows a dim torch light using one battery.",
      ms: "Rajah 8.1 menunjukkan litar dengan sel kering d.g.e. ε = 6 V, rintangan dalam r = 2 Ω dan perintang luar R. Rajah 8.2 menunjukkan lampu suluh malap menggunakan sebiji bateri.",
    },
    parts: [
      {
        label: "(a)-(b)",
        prompt: {
          en: "Define electromotive force (e.m.f.) and state how to calculate the ammeter reading in Diagram 8.1 (with external resistance R).",
          ms: "Nyatakan maksud daya gerak elektrik (d.g.e.) dan cara menghitung bacaan ammeter dalam Rajah 8.1.",
        },
        answer: {
          en: "Energy supplied by a source to move 1 C of charge around a complete circuit • I = ε / (R + r) = 6 / (R + 2) (note: value of R is unlabelled in the printed scan).",
          ms: "Tenaga yang dibekalkan oleh sumber untuk menggerakkan 1 C cas mengelilingi litar lengkap • I = 6 / (R + 2).",
        },
        marks: 3,
      },
      {
        label: "(c)(i)-(iii)",
        prompt: {
          en: "Suggest modifications to the torch light (number of batteries, arrangement of batteries, type of bulb) with reasons to produce brighter light.",
          ms: "Cadangkan pengubahsuaian lampu suluh (bilangan bateri, susunan bateri, jenis mentol) berserta sebab supaya cahaya lebih terang.",
        },
        answer: {
          en: "Increase number of batteries (higher total e.m.f./voltage and current) • Arrange in series (voltages add up for larger e.m.f.) • Use LED / higher-power bulb (converts electrical energy to light more efficiently).",
          ms: "Tambah bilangan bateri (d.g.e. dan arus lebih tinggi) • Susunan siri (jumlah d.g.e. bertambah) • Mentol LED (lebih cekap menghasilkan cahaya terang).",
        },
        marks: 6,
      },
    ],
  },
  {
    id: "phy-2023-k2-q9",
    section: "B",
    questionNumber: 9,
    totalMarks: 20,
    stem: {
      en: "Diagram 9.1 shows a pile driver hitting a pile and a worker wearing a safety helmet. Table 9 compares piling systems P, Q, R, and S. Diagram 9.2 shows a 450 kg pile driver falling from rest for 2 s.",
      ms: "Rajah 9.1 menunjukkan mesin penghentak cerucuk dan pekerja memakai topi keselamatan. Jadual 9 membandingkan sistem cerucuk P, Q, R dan S. Rajah 9.2 menunjukkan penghentak cerucuk 450 kg jatuh dari keadaan pegun selama 2 s.",
    },
    parts: [
      {
        label: "(a)-(b)",
        prompt: {
          en: "Name the force acting on the pile and explain appropriate safety helmet features to protect the worker's head.",
          ms: "Namakan daya yang bertindak ke atas cerucuk dan terangkan ciri topi keselamatan yang sesuai.",
        },
        answer: {
          en: "Impulsive force • Hard strong outer shell (prevents cracking/penetration), thick soft foam lining inside (lengthens impact time to reduce impulsive force), lightweight material (comfortable), chin strap (secures helmet).",
          ms: "Daya impuls • Kulit luar keras dan kuat (tahan hentaman), lapisan span lembut di dalam (memanjangkan masa hentaman untuk mengurangkan daya impuls), ringan dan bertali dagu.",
        },
        marks: 5,
      },
      {
        label: "(c) [10 marks]",
        prompt: {
          en: "Determine the most suitable piling system (P, Q, R, or S) and justify all 4 characteristics.",
          ms: "Tentukan sistem cerucuk paling sesuai (P, Q, R atau S) dan terangkan kesesuaian setiap ciri.",
        },
        answer: {
          en: "Choose R: High height 12 m (higher GPE → higher impact speed/momentum), Heavy mass 200 kg (larger momentum & impulsive force), Concrete pile (strong under compression, does not rust), Pointed/sharp tip (small contact area → high pressure to penetrate ground easily).",
          ms: "Pilih R: Ketinggian 12 m (halaju hentaman tinggi), jisim 200 kg (momentum dan daya impuls besar), konkrit (kuat, tidak berkarat), hujung tajam (tekanan tinggi untuk menembusi tanah).",
        },
        marks: 10,
      },
      {
        label: "(d)(i)-(ii)",
        prompt: {
          en: "Calculate velocity of the 450 kg pile driver just before impact after falling from rest for 2 s, and its change of momentum.",
          ms: "Hitung halaju penghentak cerucuk 450 kg sejurus sebelum hentaman selepas jatuh 2 s dari keadaan pegun, serta perubahan momentumnya.",
        },
        answer: {
          en: "v = u + gt = 0 + 9.81 × 2 = 19.62 m s⁻¹ • Δp = m(v − u) = 450 × 19.62 = 8829 kg m s⁻¹",
          ms: "v = 9.81 × 2 = 19.62 m s⁻¹ • Δp = 450 × 19.62 = 8829 kg m s⁻¹",
        },
        marks: 5,
      },
    ],
  },
  {
    id: "phy-2023-k2-q10",
    section: "B",
    questionNumber: 10,
    totalMarks: 20,
    stem: {
      en: "Diagram 10.1 shows a Fortin barometer. Table 10 compares Fortin barometers P, Q, R, and S. Sea-level pressure is 76 cmHg and mountaintop pressure is 30 cmHg (ρ_Hg = 1.36 × 10⁴ kg m⁻³, ρ_air = 1.3 kg m⁻³).",
      ms: "Rajah 10.1 menunjukkan barometer Fortin. Jadual 10 membandingkan barometer P, Q, R dan S. Tekanan di paras laut ialah 76 cmHg dan di puncak gunung ialah 30 cmHg (ρ_Hg = 1.36 × 10⁴ kg m⁻³, ρ_udara = 1.3 kg m⁻³).",
    },
    parts: [
      {
        label: "(a)-(b)",
        prompt: {
          en: "Define atmospheric pressure, explain why mercury is used in a Fortin barometer, and why a vernier scale is included.",
          ms: "Nyatakan maksud tekanan atmosfera, terangkan mengapa merkuri digunakan dan mengapa skalar vernier digunakan.",
        },
        answer: {
          en: "Pressure caused by the weight of the atmosphere • Mercury has high density (short manageable column ~76 cm), does not wet glass, opaque/easy to read, low vapour pressure • Vernier scale gives high precision/accuracy (0.1 mm).",
          ms: "Tekanan akibat berat udara atmosfera • Merkuri berketumpatan tinggi (turus pendek), tidak membasahi kaca, legap/mudah dibaca • Skala vernier memberi bacaan lebih jitu.",
        },
        marks: 5,
      },
      {
        label: "(c) [10 marks]",
        prompt: {
          en: "Choose the most appropriate Fortin barometer (P, Q, R, or S) and justify all 4 component characteristics.",
          ms: "Tentukan barometer Fortin paling sesuai (P, Q, R atau S) dan terangkan kesesuaian setiap ciri.",
        },
        answer: {
          en: "Choose Q: Leather bag (flexible and durable for level adjustment), Brass protector tube (strong, does not rust), Ivory pointer (does not corrode/react with mercury, clearly visible), Thermometer (corrects readings for thermal expansion of mercury).",
          ms: "Pilih Q: Beg kulit (mudah lentur dan tahan lama), tiub loyang (kuat, tidak berkarat), penunjuk gading (tidak bertindak balas dengan merkuri), termometer (membetulkan kesan pengembangan merkuri).",
        },
        marks: 10,
      },
      {
        label: "(d)(i)-(ii)",
        prompt: {
          en: "Calculate atmospheric pressure at sea level in mbar (hPa) and calculate the height of the mountain in metres.",
          ms: "Hitung tekanan atmosfera di paras laut dalam unit milibar (mbar) dan ketinggian gunung dalam unit meter.",
        },
        answer: {
          en: "P = 0.76 × 1.36×10⁴ × 9.81 = 101 396.16 Pa = 1013.96 mbar • h = ((0.76 − 0.30) × 1.36×10⁴) / 1.3 = 4812.31 m",
          ms: "P = 1013.96 mbar • Ketinggian gunung = 4812.31 m",
        },
        marks: 5,
      },
    ],
  },
  {
    id: "phy-2023-k2-q11",
    section: "C",
    questionNumber: 11,
    totalMarks: 20,
    stem: {
      en: "Diagram 11 shows decay curves for Radioisotopes X and Y starting from the same initial number of nuclei N₀, with half-life T_X < T_Y. Radioisotope Y undergoes nuclear fission.",
      ms: "Rajah 11 menunjukkan graf separuh hayat Radioisotop X dan Y bermula dengan bilangan nukleus asal N₀ yang sama dan separuh hayat T_X < T_Y. Radioisotop Y mengalami pembelahan nukleus.",
    },
    parts: [
      {
        label: "(a)-(b)",
        prompt: {
          en: "Define half-life, compare initial nuclei, half-life, and decay rate between X and Y, relate initial nuclei to half-life, and deduce half-life vs decay rate.",
          ms: "Nyatakan maksud separuh hayat, bandingkan bilangan nukleus asal, separuh hayat dan kadar reputan X dan Y, serta nyatakan hubungannya.",
        },
        answer: {
          en: "Time taken for half of undecayed nuclei to decay • Same N₀; T_X < T_Y; Decay rate X > Y • Same initial nuclei can have different half-lives; shorter half-life → higher decay rate.",
          ms: "Masa untuk separuh nukleus mereput • N₀ sama; T_X < T_Y; Kadar reputan X > Y • Separuh hayat lebih singkat → kadar reputan lebih tinggi.",
        },
        marks: 6,
      },
      {
        label: "(c)",
        prompt: {
          en: "Explain why nuclear energy is produced during the nuclear fission process.",
          ms: "Terangkan mengapa tenaga nuklear boleh dihasilkan semasa proses pembelahan nukleus.",
        },
        answer: {
          en: "A heavy nucleus splits into two lighter nuclei → total mass of products is less than initial mass (mass defect occurs) → mass defect is converted into huge nuclear energy via E = mc².",
          ms: "Nukleus berat terbelah kepada nukleus lebih ringan → jumlah jisim hasil berkurang (cacat jisim) → cacat jisim ditukar menjadi tenaga nuklear mengikut E = mc².",
        },
        marks: 4,
      },
      {
        label: "(d) [10 marks]",
        prompt: {
          en: "Propose features for a safe, sufficient nuclear reactor and electric generator (reactor wall thickness, radioisotope type, reactor safety, turbines, and solenoids).",
          ms: "Cadangkan struktur reaktor nuklear dan penjana elektrik yang selamat dan mencukupi (ketebalan dinding reaktor, jenis radioisotop, keselamatan, turbin dan solenoid).",
        },
        answer: {
          en: "Thick concrete/lead wall (blocks radiation leakage) • Uranium-235 with long half-life (undergoes fission, lasts long) • Boron/cadmium control rods + water coolant (controls reaction rate & removes heat) • Large multi-blade turbine (high rotational KE from steam) • Solenoid with many thick copper turns & soft iron core (low resistance, strong induced current).",
          ms: "Dinding konkrit/plumbum tebal (halang kebocoran sinaran) • Uranium-235 berseparuh hayat panjang • Rod kawalan boron & sistem penyejuk air • Turbin berbilah banyak bersaiz besar • Solenoid lilitan kuprum tebal & teras besi lembut.",
        },
        marks: 10,
      },
    ],
  },
];

export function getPhysics2023K2QuizItems(): QuizItem[] {
  return [
    {
      id: "phy-2023-k2-type-q2",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2023 K2 • Q2(b) (Typed)",
      question: {
        en: "[Kertas 2 Q2(b)] From a linear Force-Extension graph passing through (0, 0) and (8 cm, 20 N), calculate the spring constant k (in N cm⁻¹ or N m⁻¹).",
        ms: "[Kertas 2 Q2(b)] Daripada graf daya melawan pemanjangan melalui (0, 0) dan (8 cm, 20 N), hitung pemalar spring k (dalam N cm⁻¹ atau N m⁻¹).",
      },
      options: [],
      correctKeywords: ["2.5", "250"],
      sampleAnswer: {
        en: "k = 20 / 8 = 2.5 N cm⁻¹ (or 250 N m⁻¹)",
        ms: "k = 20 / 8 = 2.5 N cm⁻¹ (atau 250 N m⁻¹)",
      },
      explanation: {
        en: "Spring constant k = F / x = 20 N / 8 cm = 2.5 N cm⁻¹ (250 N m⁻¹).",
        ms: "Pemalar spring k = F / x = 20 N / 8 cm = 2.5 N cm⁻¹ (250 N m⁻¹).",
      },
    },
    {
      id: "phy-2023-k2-draw-q3",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2023 K2 • Q3(b) (Drawing)",
      question: {
        en: "[Kertas 2 Q3(b)] Complete the ray diagram of a convex lens for an object placed beyond 2F by drawing the ray passing parallel to the principal axis and refracting through F to form the inverted image.",
        ms: "[Kertas 2 Q3(b)] Lengkapkan rajah sinar kanta cembung bagi objek di luar 2F dengan melukis sinar selari paksi utama yang membias melalui F membentuk imej songsang.",
      },
      options: [],
      drawingChecklist: [
        { en: "Ray 1 drawn straight through optical centre to image tip", ms: "Sinar 1 lurus melalui pusat optik ke puncak imej" },
        { en: "Ray 2 drawn parallel to principal axis from object tip, then refracted through F to image tip", ms: "Sinar 2 selari paksi utama kemudian membias melalui F ke puncak imej" },
        { en: "Inverted real image drawn between F and 2F with arrow direction", ms: "Imej nyata songsang dilukis antara F dan 2F berserta anak panah sinar" },
      ],
      sampleAnswer: {
        en: "Ray parallel to principal axis refracts through focal point F to intersect the central ray between F and 2F.",
        ms: "Sinar selari paksi utama membias melalui F dan bersilang antara F dan 2F.",
      },
      explanation: {
        en: "Light parallel to the principal axis converges through focal point F on the opposite side of a convex lens.",
        ms: "Cahaya selari paksi utama ditumpukan melalui titik fokus F oleh kanta cembung.",
      },
    },
    {
      id: "phy-2023-k2-type-q4",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2023 K2 • Q4(c)(i) (Typed)",
      question: {
        en: "[Kertas 2 Q4(c)(i)] An 18 V potential divider has a 10 kΩ resistor in series with a 50 kΩ LDR in the dark. Calculate the voltage across the LDR (in V).",
        ms: "[Kertas 2 Q4(c)(i)] Pembahagi voltan 18 V mempunyai perintang 10 kΩ bersiri dengan PPC 50 kΩ dalam gelap. Hitung voltan merentasi PPC (dalam V).",
      },
      options: [],
      correctKeywords: ["15"],
      sampleAnswer: {
        en: "V_LDR = (50 / (50 + 10)) × 18 = 15 V",
        ms: "V_PPC = (50 / (50 + 10)) × 18 = 15 V",
      },
      explanation: {
        en: "V_LDR = (50 / 60) × 18 = 15 V (3 marks).",
        ms: "V_PPC = (50 / 60) × 18 = 15 V (3 markah).",
      },
    },
    {
      id: "phy-2023-k2-type-q7",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2023 K2 • Q7(b)(ii) (Typed)",
      question: {
        en: "[Kertas 2 Q7(b)(ii)] A satellite orbits at radius r = 36 870 km (3.687 × 10⁷ m), with G = 6.67 × 10⁻¹¹ and M = 5.97 × 10²⁴ kg. Calculate its linear speed v = √(GM/r) (in m s⁻¹).",
        ms: "[Kertas 2 Q7(b)(ii)] Satelit mengorbit pada jejari r = 36 870 km (3.687 × 10⁷ m). Hitung laju linear v = √(GM/r) (dalam m s⁻¹).",
      },
      options: [],
      correctKeywords: ["3286", "3286.3", "3286.4"],
      sampleAnswer: {
        en: "v = √((6.67×10⁻¹¹ × 5.97×10²⁴) / 3.687×10⁷) = 3286.35 m s⁻¹",
        ms: "v = 3286.35 m s⁻¹",
      },
      explanation: {
        en: "v = √(3.98199×10¹⁴ / 3.687×10⁷) = 3286.35 m s⁻¹.",
        ms: "v = 3286.35 m s⁻¹.",
      },
    },
    {
      id: "phy-2023-k2-type-q9",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2023 K2 • Q9(d)(ii) (Typed)",
      question: {
        en: "[Kertas 2 Q9(d)(ii)] A 450 kg pile driver falls from rest for 2 s (g = 9.81 m s⁻²). Calculate its change of momentum just before impact (in kg m s⁻¹).",
        ms: "[Kertas 2 Q9(d)(ii)] Penghentak cerucuk 450 kg jatuh dari keadaan pegun selama 2 s (g = 9.81 m s⁻²). Hitung perubahan momentumnya sejurus sebelum hentaman (dalam kg m s⁻¹).",
      },
      options: [],
      correctKeywords: ["8829"],
      sampleAnswer: {
        en: "v = 9.81 × 2 = 19.62 m s⁻¹; Δp = 450 × 19.62 = 8829 kg m s⁻¹",
        ms: "v = 19.62 m s⁻¹; Δp = 450 × 19.62 = 8829 kg m s⁻¹",
      },
      explanation: {
        en: "v = gt = 19.62 m s⁻¹, then Δp = mv − 0 = 450 × 19.62 = 8829 kg m s⁻¹.",
        ms: "v = 19.62 m s⁻¹, maka Δp = 450 × 19.62 = 8829 kg m s⁻¹.",
      },
    },
    {
      id: "phy-2023-k2-type-q10a",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2023 K2 • Q10(d)(i) (Typed)",
      question: {
        en: "[Kertas 2 Q10(d)(i)] Sea-level atmospheric pressure is 76 cmHg (ρ_Hg = 1.36 × 10⁴ kg m⁻³, g = 9.81 m s⁻²). Calculate the pressure in mbar (1 mbar = 1 hPa = 100 Pa).",
        ms: "[Kertas 2 Q10(d)(i)] Tekanan atmosfera di paras laut ialah 76 cmHg (ρ_Hg = 1.36 × 10⁴ kg m⁻³, g = 9.81 m s⁻²). Hitung tekanan dalam unit milibar (mbar).",
      },
      options: [],
      correctKeywords: ["1013.9", "1014"],
      sampleAnswer: {
        en: "P = 0.76 × 1.36×10⁴ × 9.81 = 101 396 Pa = 1013.96 mbar",
        ms: "P = 101 396 Pa = 1013.96 mbar",
      },
      explanation: {
        en: "P = hρg = 0.76 × 13600 × 9.81 = 101 396.16 Pa = 1013.96 mbar.",
        ms: "P = 0.76 × 13600 × 9.81 = 1013.96 mbar.",
      },
    },
    {
      id: "phy-2023-k2-type-q10b",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2023 K2 • Q10(d)(ii) (Typed)",
      question: {
        en: "[Kertas 2 Q10(d)(ii)] Atmospheric pressure is 76 cmHg at sea level and 30 cmHg at a mountain peak (ρ_Hg = 1.36 × 10⁴ kg m⁻³, ρ_air = 1.3 kg m⁻³). Calculate the mountain height (in m).",
        ms: "[Kertas 2 Q10(d)(ii)] Tekanan ialah 76 cmHg di paras laut dan 30 cmHg di puncak gunung (ρ_Hg = 1.36 × 10⁴ kg m⁻³, ρ_udara = 1.3 kg m⁻³). Hitung ketinggian gunung (dalam m).",
      },
      options: [],
      correctKeywords: ["4812"],
      sampleAnswer: {
        en: "h = (0.46 × 1.36 × 10⁴) / 1.3 = 4812.31 m",
        ms: "h = (0.46 × 1.36 × 10⁴) / 1.3 = 4812.31 m",
      },
      explanation: {
        en: "Δh_Hg × ρ_Hg × g = h_air × ρ_air × g → h_air = (0.46 × 13600) / 1.3 = 4812.31 m.",
        ms: "h_udara = (0.46 × 13600) / 1.3 = 4812.31 m.",
      },
    },
    {
      id: "phy-2023-k2-draw-q11",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2023 K2 • Q11(b) (Drawing)",
      question: {
        en: "[Kertas 2 Q11(b)] Sketch the radioactive decay curves (Number of nuclei N vs Time t) for Radioisotope X (shorter half-life T_X) and Radioisotope Y (longer half-life T_Y) starting from the same N₀.",
        ms: "[Kertas 2 Q11(b)] Lukis graf lengkung reputan (Bilangan nukleus N melawan Masa t) bagi Radioisotop X (separuh hayat singkat T_X) dan Y (separuh hayat panjang T_Y) bermula daripada N₀ yang sama.",
      },
      options: [],
      drawingChecklist: [
        { en: "Both curves start at the same initial nuclei N₀ at t = 0", ms: "Kedua-dua lengkung bermula pada bilangan nukleus asal N₀ yang sama" },
        { en: "Curve X decays steeper/faster, reaching N₀/2 at smaller T_X", ms: "Lengkung X menurun lebih curam dan mencapai N₀/2 pada masa lebih singkat T_X" },
        { en: "Curve Y decays more gently, reaching N₀/2 at larger T_Y", ms: "Lengkung Y menurun lebih landai dan mencapai N₀/2 pada T_Y" },
      ],
      sampleAnswer: {
        en: "Two exponential decay curves from N₀: X drops steeply crossing N₀/2 at T_X; Y drops more gradually crossing N₀/2 at T_Y > T_X.",
        ms: "Dua lengkung eksponen dari N₀ dengan X lebih curam (T_X < T_Y).",
      },
      explanation: {
        en: "A shorter half-life corresponds to a higher decay rate and a steeper exponential decay curve.",
        ms: "Separuh hayat lebih singkat bermaksud kadar reputan lebih tinggi dan lengkung lebih curam.",
      },
    },
  ];
}
