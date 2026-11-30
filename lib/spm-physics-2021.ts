import type { QuizItem } from "@/components/spm-quiz-runner";

import type { SpmQuestion } from "./spm-data";
import type { Paper2SectionQuestion } from "./spm-physics-2024";

export const PHYSICS_2021_K1_QUESTIONS: SpmQuestion[] = [
  {
    id: "phy-2021-k1-1",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q1",
    question: {
      en: "Which quantity is a base quantity?",
      ms: "Kuantiti manakah adalah kuantiti asas?",
    },
    options: [
      { id: "a", text: { en: "Power", ms: "Kuasa" }, correct: false },
      { id: "b", text: { en: "Energy", ms: "Tenaga" }, correct: false },
      { id: "c", text: { en: "Current", ms: "Arus" }, correct: true },
      { id: "d", text: { en: "Potential difference", ms: "Beza keupayaan" }, correct: false },
    ],
    explanation: {
      en: "Electric current is one of the 7 SI base quantities (length, mass, time, temperature, electric current, luminous intensity, amount of substance). Power, energy, and potential difference are derived quantities.",
      ms: "Arus elektrik ialah salah satu daripada 7 kuantiti asas SI. Kuasa, tenaga dan beza keupayaan ialah kuantiti terbitan.",
    },
  },
  {
    id: "phy-2021-k1-2",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q2",
    question: {
      en: "The driver and passengers of a car are advised to wear seat belts to prevent them from being thrown forward and hurting themselves. The purpose of wearing seat belts is to reduce the negative effect of",
      ms: "Pemandu dan penumpang sebuah kereta dinasihatkan untuk memakai tali pinggang keledar bagi menghalang mereka daripada terhumban ke hadapan. Tujuan pemakaian tali pinggang keledar adalah untuk mengurangkan kesan negatif bagi",
    },
    options: [
      { id: "a", text: { en: "force", ms: "daya" }, correct: false },
      { id: "b", text: { en: "inertia", ms: "inersia" }, correct: true },
      { id: "c", text: { en: "mass", ms: "jisim" }, correct: false },
      { id: "d", text: { en: "weight", ms: "berat" }, correct: false },
    ],
    explanation: {
      en: "When a car brakes or crashes suddenly, inertia causes passengers to continue moving forward. Seat belts restrain them and reduce the negative effect of inertia.",
      ms: "Apabila kereta berhenti secara tiba-tiba, inersia menyebabkan penumpang terus bergerak ke hadapan. Tali pinggang keledar mengurangkan kesan negatif inersia.",
    },
  },
  {
    id: "phy-2021-k1-3",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q3",
    question: {
      en: "Abu drops a box off a cliff at a height of 15 m on the Earth's surface. If Abu does the same activity on the Moon using the same box, which quantity will increase?",
      ms: "Abu menjatuhkan sebuah kotak dari tebing pada ketinggian 15 m di permukaan Bumi. Sekiranya Abu melakukan aktiviti itu dengan kotak yang sama di Bulan, kuantiti manakah yang akan bertambah?",
    },
    options: [
      { id: "a", text: { en: "Time taken by the box to reach the surface, t", ms: "Masa yang diambil untuk kotak sampai ke permukaan, t" }, correct: true },
      { id: "b", text: { en: "Gravitational field strength, g", ms: "Kekuatan medan graviti, g" }, correct: false },
      { id: "c", text: { en: "Weight of object, W", ms: "Berat objek, W" }, correct: false },
      { id: "d", text: { en: "Mass of object, m", ms: "Jisim objek, m" }, correct: false },
    ],
    explanation: {
      en: "On the Moon, gravitational acceleration g is smaller (~1/6 of Earth's). From s = ½gt², smaller g gives a longer time t = √(2s/g) to fall 15 m. Mass stays constant and weight decreases.",
      ms: "Di Bulan, kekuatan medan graviti g lebih kecil. Daripada s = ½gt², nilai g yang lebih kecil menyebabkan masa t untuk jatuh 15 m bertambah.",
    },
  },
  {
    id: "phy-2021-k1-4",
    type: "KBAT",
    yearTag: "SPM 2021 K1 • Q4",
    question: {
      en: "Mei Mei's displacement-time graph goes linearly from (0, 0) to P (100 s, 100 m), stays flat at 100 m until Q (150 s), then goes linearly down through R (250 s, 0 m) to S (300 s, −50 m). Which velocity-time graph describes her motion?",
      ms: "Graf sesaran-masa Mei Mei naik secara linear dari (0, 0) ke P (100 s, 100 m), mendatar ke Q (150 s, 100 m), kemudian turun secara linear melalui R (250 s, 0 m) ke S (300 s, −50 m). Ciri graf halaju-masa manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "0–P positive constant, P–Q zero, Q–R zero, R–S negative constant", ms: "0–P malar positif, P–Q sifar, Q–R sifar, R–S malar negatif" }, correct: false },
      { id: "b", text: { en: "0–P positive constant (+1 m s⁻¹), P–Q zero, Q–S constant negative (−1 m s⁻¹)", ms: "0–P malar positif (+1 m s⁻¹), P–Q sifar, Q–S malar negatif (−1 m s⁻¹)" }, correct: true },
      { id: "c", text: { en: "0–P positive constant, P–Q zero, Q–R negative, R–S more negative", ms: "0–P malar positif, P–Q sifar, Q–R negatif, R–S lebih negatif" }, correct: false },
      { id: "d", text: { en: "0–P positive constant, P–Q zero, Q–R more negative, R–S less negative", ms: "0–P malar positif, P–Q sifar, Q–R lebih negatif, R–S kurang negatif" }, correct: false },
    ],
    explanation: {
      en: "Gradient of s-t graph = velocity. 0–P: +100/100 = +1 m s⁻¹; P–Q: 0 m s⁻¹; Q–R: (0−100)/(250−150) = −1 m s⁻¹; R–S: (−50−0)/(300−250) = −1 m s⁻¹. Thus Q to S is a single constant negative velocity.",
      ms: "Kecerunan graf s-t ialah halaju. 0–P: +1 m s⁻¹, P–Q: 0 m s⁻¹, dan dari Q ke S kecerunan adalah seragam iaitu −1 m s⁻¹.",
    },
  },
  {
    id: "phy-2021-k1-5",
    type: "KBAT",
    yearTag: "SPM 2021 K1 • Q5",
    question: {
      en: "A durian falls from a branch with a height of 5 m. What is the velocity of the durian just before it hits the ground? (g = 9.81 m s⁻²)",
      ms: "Sebiji buah durian gugur daripada dahan yang mempunyai ketinggian 5 m. Apakah halaju buah durian sejurus sebelum ia mencecah tanah? (g = 9.81 m s⁻²)",
    },
    options: [
      { id: "a", text: { en: "9.90 m s⁻¹", ms: "9.90 m s⁻¹" }, correct: true },
      { id: "b", text: { en: "10.15 m s⁻¹", ms: "10.15 m s⁻¹" }, correct: false },
      { id: "c", text: { en: "11.10 m s⁻¹", ms: "11.10 m s⁻¹" }, correct: false },
      { id: "d", text: { en: "13.94 m s⁻¹", ms: "13.94 m s⁻¹" }, correct: false },
    ],
    explanation: {
      en: "Using v² = u² + 2gs with u = 0: v = √(2 × 9.81 × 5) = √98.1 = 9.90 m s⁻¹.",
      ms: "Menggunakan v² = u² + 2gs: v = √(2 × 9.81 × 5) = 9.90 m s⁻¹.",
    },
  },
  {
    id: "phy-2021-k1-6",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q6",
    question: {
      en: "A rocket is taking off from the surface of the Earth. What is the factor that influences the escape velocity of the rocket so that it can take off from the surface of the Earth?",
      ms: "Sebuah roket sedang berlepas dari permukaan Bumi. Apakah faktor yang mempengaruhi halaju lepas supaya roket itu boleh berlepas dari permukaan Bumi?",
    },
    options: [
      { id: "a", text: { en: "Mass of the rocket", ms: "Jisim roket" }, correct: false },
      { id: "b", text: { en: "Mass of the rocket and the Earth", ms: "Jisim roket dan Bumi" }, correct: false },
      { id: "c", text: { en: "Distance of the object from the centre of the Earth", ms: "Jarak objek dari pusat Bumi" }, correct: true },
      { id: "d", text: { en: "Distance of the object from the surface of the Earth", ms: "Jarak objek dari permukaan Bumi" }, correct: false },
    ],
    explanation: {
      en: "Escape velocity v = √(2GM/r) depends on Earth's mass M and distance r from the centre of the Earth, independent of the rocket's mass.",
      ms: "Halaju lepas v = √(2GM/r) bergantung pada jisim Bumi M dan jarak objek dari pusat Bumi r, serta tidak bergantung pada jisim roket.",
    },
  },
  {
    id: "phy-2021-k1-7",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q7",
    question: {
      en: "Which graph shows the correct relationship between gravitational acceleration, g to the distance, r from the centre of the Earth (radius R)?",
      ms: "Graf manakah yang menunjukkan hubungan yang betul antara pecutan graviti, g dengan jarak, r dari pusat Bumi (jejari R)?",
    },
    options: [
      { id: "a", text: { en: "Straight line increasing to r = R, then straight line decreasing to 0", ms: "Garis lurus menaik sehingga r = R, kemudian garis lurus menurun ke 0" }, correct: false },
      { id: "b", text: { en: "Curve increasing to r = R, then curve decreasing inversely with r²", ms: "Lengkung menaik sehingga r = R, kemudian lengkung menurun" }, correct: false },
      { id: "c", text: { en: "Straight line increasing from origin to GM/R² at r = R, then smooth decreasing curve for r > R", ms: "Garis lurus menaik dari asalan ke GM/R² pada r = R, kemudian lengkung menurun licin bagi r > R" }, correct: true },
      { id: "d", text: { en: "Concave-down curve from origin to r = R, then smooth decreasing curve", ms: "Lengkung melengkung ke atas dari asalan ke r = R, kemudian lengkung menurun" }, correct: false },
    ],
    explanation: {
      en: "Inside Earth (r ≤ R), g is directly proportional to r (straight line from origin). Outside Earth (r ≥ R), g = GM/r² (inverse-square decreasing curve).",
      ms: "Di dalam Bumi (r ≤ R), g berkadar terus dengan r (garis lurus dari asalan). Di luar Bumi (r ≥ R), g = GM/r² (lengkung menurun).",
    },
  },
  {
    id: "phy-2021-k1-8",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q8",
    question: {
      en: "Which of the following is the characteristic of non-geostationary satellites?",
      ms: "Antara yang berikut, yang manakah ciri-ciri satelit bukan geopegun?",
    },
    options: [
      { id: "a", text: { en: "Direction of rotation is the same as the direction of Earth rotation", ms: "Arah putarannya sama dengan arah putaran Bumi" }, correct: false },
      { id: "b", text: { en: "Orbit period can be more or less than 24 hours", ms: "Tempoh orbitnya boleh melebihi atau kurang daripada 24 jam" }, correct: true },
      { id: "c", text: { en: "Used to communicate throughout the whole world", ms: "Digunakan untuk berkomunikasi dengan seluruh dunia" }, correct: false },
      { id: "d", text: { en: "The position of satellite is above the same geographical location on the Earth surface", ms: "Kedudukan satelit berada di atas kedudukan geografi yang sama di permukaan Bumi" }, correct: false },
    ],
    explanation: {
      en: "Non-geostationary satellites orbit at different altitudes and have orbital periods shorter or longer than 24 hours, moving over different geographical locations.",
      ms: "Satelit bukan geopegun mempunyai tempoh orbit kurang atau lebih daripada 24 jam dan tidak kekal di atas lokasi geografi yang sama.",
    },
  },
  {
    id: "phy-2021-k1-9",
    type: "KBAT",
    yearTag: "SPM 2021 K1 • Q9",
    question: {
      en: "A long jump athlete with a mass of 54 kg is at r = 6.37 × 10⁶ m from the centre of the Earth (M = 5.97 × 10²⁴ kg, G = 6.67 × 10⁻¹¹ N m² kg⁻²). What is the gravitational force between the athlete and the Earth?",
      ms: "Seorang atlet lompat jauh berjisim 54 kg berada pada jarak r = 6.37 × 10⁶ m dari pusat Bumi (M = 5.97 × 10²⁴ kg, G = 6.67 × 10⁻¹¹ N m² kg⁻²). Apakah daya graviti di antara atlet dengan Bumi?",
    },
    options: [
      { id: "a", text: { en: "3.84 × 10⁻²⁷ N", ms: "3.84 × 10⁻²⁷ N" }, correct: false },
      { id: "b", text: { en: "2.45 × 10⁻²⁰ N", ms: "2.45 × 10⁻²⁰ N" }, correct: false },
      { id: "c", text: { en: "5.30 × 10² N", ms: "5.30 × 10² N" }, correct: true },
      { id: "d", text: { en: "3.38 × 10⁹ N", ms: "3.38 × 10⁹ N" }, correct: false },
    ],
    explanation: {
      en: "F = GMm / r² = (6.67 × 10⁻¹¹ × 5.97 × 10²⁴ × 54) / (6.37 × 10⁶)² = 529.9 N ≈ 5.30 × 10² N.",
      ms: "F = GMm / r² = (6.67 × 10⁻¹¹ × 5.97 × 10²⁴ × 54) / (6.37 × 10⁶)² = 5.30 × 10² N.",
    },
  },
  {
    id: "phy-2021-k1-10",
    type: "KBAT",
    yearTag: "SPM 2021 K1 • Q10",
    question: {
      en: "A student uses a Y-shaped slingshot in an experiment to determine v² for different stone masses m, governed by FD = mv² (F = pulling force, D = extension distance). Which statement is correct about this experiment?",
      ms: "Seorang murid menggunakan lastik berbentuk Y untuk menentukan nilai v² bagi jisim batu berbeza m dengan hubungan FD = mv² (F = daya tarikan, D = jarak regangan). Pernyataan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "The gradient of graph v² against 1/m is equal to F", ms: "Kecerunan graf v² melawan 1/m bersamaan dengan nilai F" }, correct: false },
      { id: "b", text: { en: "The velocity of stone increases as the mass of stone increases", ms: "Halaju batu meningkat apabila jisim batu meningkat" }, correct: false },
      { id: "c", text: { en: "The product of F and D is always constant for different mass of stones", ms: "Hasil darab F dan D sentiasa tetap bagi jisim batu yang berbeza" }, correct: true },
      { id: "d", text: { en: "As F increases, D increases", ms: "Apabila F bertambah, D bertambah" }, correct: false },
    ],
    explanation: {
      en: "In testing v² for different masses m, the pulling force F and extension D are kept constant (fixed variables), so the product FD remains constant (and equals the gradient of v² vs 1/m).",
      ms: "Dalam eksperimen mengkaji v² bagi jisim m yang berbeza, F dan D dimalarkan supaya hasil darab FD sentiasa tetap.",
    },
  },
  {
    id: "phy-2021-k1-11",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q11",
    question: {
      en: "An empty sealed plastic bottle is placed in a refrigerator. After a few minutes of cooling, the plastic bottle dents. Decreasing the temperature causes",
      ms: "Botol plastik kosong yang bertutup diletakkan di dalam peti sejuk. Selepas beberapa minit disejukkan, botol plastik itu kemek. Penurunan suhu menyebabkan",
    },
    options: [
      { id: "a", text: { en: "distance between air molecules decreases", ms: "jarak antara molekul udara berkurang" }, correct: true },
      { id: "b", text: { en: "kinetic energy of air molecules increases", ms: "tenaga kinetik molekul udara bertambah" }, correct: false },
      { id: "c", text: { en: "rate of collision between air molecules increases", ms: "kadar pelanggaran antara molekul udara bertambah" }, correct: false },
      { id: "d", text: { en: "number of air molecules decreases", ms: "bilangan molekul udara berkurangan" }, correct: false },
    ],
    explanation: {
      en: "Cooling lowers molecular kinetic energy and internal pressure, so atmospheric pressure outside compresses the bottle, reducing its volume and the distance between air molecules inside.",
      ms: "Penurunan suhu mengurangkan tekanan udara di dalam botol lalu tekanan atmosfera memampatkannya sehingga isi padu dan jarak antara molekul berkurang.",
    },
  },
  {
    id: "phy-2021-k1-12",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q12",
    question: {
      en: "1 kg of substances R, S, and T have specific latent heats of fusion of 339, 334, and 257 kJ kg⁻¹ respectively. Which comparison of heat released during solidification (Q_R, Q_S, Q_T) is correct?",
      ms: "1 kg bahan R, S dan T mempunyai haba pendam tentu pelakuran masing-masing 339, 334 dan 257 kJ kg⁻¹. Perbandingan manakah betul bagi haba yang dibebaskan semasa pembekuan?",
    },
    options: [
      { id: "a", text: { en: "Q_R > Q_S > Q_T", ms: "Q_R > Q_S > Q_T" }, correct: true },
      { id: "b", text: { en: "Q_S > Q_T > Q_R", ms: "Q_S > Q_T > Q_R" }, correct: false },
      { id: "c", text: { en: "Q_T > Q_S > Q_R", ms: "Q_T > Q_S > Q_R" }, correct: false },
    ],
    explanation: {
      en: "From Q = mℓ with m = 1 kg, heat released during solidification equals specific latent heat of fusion, so Q_R (339) > Q_S (334) > Q_T (257).",
      ms: "Daripada Q = mℓ dengan m = 1 kg, haba dibebaskan berkadar terus dengan ℓ, maka Q_R > Q_S > Q_T.",
    },
  },
  {
    id: "phy-2021-k1-13",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q13",
    question: {
      en: "In Barton's pendulum apparatus, driver brass pendulum X has the same string length as pendulum K (while J is shorter, L and M are longer). Which statement is correct?",
      ms: "Dalam radas bandul Barton, bandul penggerak X mempunyai panjang tali yang sama dengan bandul K (J lebih pendek, L dan M lebih panjang). Pernyataan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "Pendulum J oscillates faster because it has a shorter string length", ms: "Bandul J berayun lebih laju kerana mempunyai panjang tali lebih pendek" }, correct: false },
      { id: "b", text: { en: "Pendulum K oscillates with maximum amplitude because its natural frequency is the same as the frequency of pendulum X", ms: "Bandul K berayun dengan amplitud maksimum kerana frekuensi aslinya sama dengan frekuensi bandul X" }, correct: true },
      { id: "c", text: { en: "Pendulum L oscillates faster because it absorbs energy carried by J, K and M", ms: "Bandul L berayun lebih laju kerana menyerap tenaga daripada bandul J, K dan M" }, correct: false },
      { id: "d", text: { en: "Pendulum M oscillates with maximum amplitude because energy absorbed is maximum", ms: "Bandul M berayun dengan amplitud maksimum kerana tenaga diserap maksimum" }, correct: false },
    ],
    explanation: {
      en: "Pendulum K has the same length and hence the same natural frequency as driver pendulum X, causing resonance and maximum oscillation amplitude.",
      ms: "Bandul K mempunyai panjang sama dengan bandul X, maka frekuensi aslinya sama dengan X dan mengalami resonans dengan amplitud maksimum.",
    },
  },
  {
    id: "phy-2021-k1-14",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q14",
    question: {
      en: "Water waves move from deep region A into shallow region B over a submerged glass plate in a ripple tank. What variable causes the wavelength to decrease?",
      ms: "Gelombang air bergerak dari kawasan dalam A ke kawasan cetek B di atas plat kaca dalam tangki riak. Apakah pemboleh ubah yang menyebabkan panjang gelombang berkurang?",
    },
    options: [
      { id: "a", text: { en: "Volume", ms: "Isi padu" }, correct: false },
      { id: "b", text: { en: "Frequency", ms: "Frekuensi" }, correct: false },
      { id: "c", text: { en: "Depth", ms: "Kedalaman" }, correct: true },
      { id: "d", text: { en: "Density", ms: "Ketumpatan" }, correct: false },
    ],
    explanation: {
      en: "Decreasing water depth slows down water waves; since frequency stays constant, wavelength decreases (v = fλ).",
      ms: "Pengurangan kedalaman air memperlahankan gelombang air; kerana frekuensi malar, panjang gelombang berkurang.",
    },
  },
  {
    id: "phy-2021-k1-15",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q15",
    question: {
      en: "Bluetooth is a wireless technology with a frequency range of 2.4 GHz to 2.48 GHz used over short distances. Based on this information, Bluetooth is a type of",
      ms: "Bluetooth adalah teknologi tanpa wayar dengan julat frekuensi 2.4 GHz hingga 2.48 GHz dalam jarak pendek. Bluetooth adalah sejenis",
    },
    options: [
      { id: "a", text: { en: "ultrasonic wave", ms: "gelombang ultrasonik" }, correct: false },
      { id: "b", text: { en: "micro wave", ms: "gelombang mikro" }, correct: true },
      { id: "c", text: { en: "infrared rays", ms: "sinar infra merah" }, correct: false },
      { id: "d", text: { en: "ultraviolet rays", ms: "sinar ultra ungu" }, correct: false },
    ],
    explanation: {
      en: "Electromagnetic waves around 2.4 GHz (gigahertz range) belong to the microwave band.",
      ms: "Gelombang elektromagnet pada frekuensi sekitar 2.4 GHz tergolong dalam spektrum gelombang mikro.",
    },
  },
  {
    id: "phy-2021-k1-16",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q16",
    question: {
      en: "An object is placed 10 cm in front of a concave mirror of focal length f = 5 cm. What are the characteristics of the image formed?",
      ms: "Satu objek diletakkan 10 cm di hadapan sebuah cermin cekung yang mempunyai panjang fokus, f = 5 cm. Apakah ciri-ciri imej yang terbentuk?",
    },
    options: [
      { id: "a", text: { en: "Real, same size, inverted", ms: "Nyata, sama saiz, songsang" }, correct: true },
      { id: "b", text: { en: "Real, diminished, inverted", ms: "Nyata, diperkecil, songsang" }, correct: false },
      { id: "c", text: { en: "Virtual, same size, upright", ms: "Maya, sama saiz, tegak" }, correct: false },
      { id: "d", text: { en: "Virtual, diminished, upright", ms: "Maya, diperkecil, tegak" }, correct: false },
    ],
    explanation: {
      en: "Since u = 10 cm = 2f = C (centre of curvature), a concave mirror forms a real, inverted, same-size image at C.",
      ms: "Kerana u = 10 cm = 2f = C (pusat kelengkungan), cermin cekung membentuk imej nyata, sama saiz dan songsang.",
    },
  },
  {
    id: "phy-2021-k1-17",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q17",
    question: {
      en: "Two ray diagrams of a convex lens with the same focal length show an object moved closer to F from Diagram 10(a) to Diagram 10(b) (h₂ > h₁). Which relationship between object distance and image height is correct?",
      ms: "Dua rajah sinar kanta cembung dengan panjang fokus sama menunjukkan objek dialihkan lebih dekat kepada F dari Rajah 10(a) ke Rajah 10(b) (h₂ > h₁). Manakah hubungan yang betul?",
    },
    options: [
      { id: "a", text: { en: "Object distance: Same | Image height: Increases", ms: "Jarak objek: Sama | Ketinggian imej: Bertambah" }, correct: false },
      { id: "b", text: { en: "Object distance: Increases | Image height: Same", ms: "Jarak objek: Bertambah | Ketinggian imej: Sama" }, correct: false },
      { id: "c", text: { en: "Object distance: Decreases | Image height: Decreases", ms: "Jarak objek: Berkurang | Ketinggian imej: Berkurang" }, correct: false },
      { id: "d", text: { en: "Object distance: Decreases | Image height: Increases", ms: "Jarak objek: Berkurang | Ketinggian imej: Bertambah" }, correct: true },
    ],
    explanation: {
      en: "As the object moves closer to the focal point F (object distance decreases while u > f), linear magnification and image height increase.",
      ms: "Apabila jarak objek berkurang mendekati F (u > f), pembesaran linear dan ketinggian imej bertambah.",
    },
  },
  {
    id: "phy-2021-k1-18",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q18",
    question: {
      en: "Diagram 11(a) shows a close-up enlarged image of a table from a camera lens, while Diagram 11(b) shows a wide diminished view of the entire room using a lens of the same focal length. Which pair of object positions is correct?",
      ms: "Rajah 11(a) menunjukkan imej meja yang besar dan dekat daripada kanta kamera, manakala Rajah 11(b) menunjukkan imej keseluruhan bilik yang diperkecil dengan panjang fokus sama. Pasangan kedudukan objek manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "11(a): u = 2f | 11(b): f < u < 2f", ms: "11(a): u = 2f | 11(b): f < u < 2f" }, correct: false },
      { id: "b", text: { en: "11(a): u > 2f | 11(b): u = 2f", ms: "11(a): u > 2f | 11(b): u = 2f" }, correct: false },
      { id: "c", text: { en: "11(a): u > 2f | 11(b): f < u < 2f", ms: "11(a): u > 2f | 11(b): f < u < 2f" }, correct: false },
      { id: "d", text: { en: "11(a): f < u < 2f | 11(b): u > 2f", ms: "11(a): f < u < 2f | 11(b): u > 2f" }, correct: true },
    ],
    explanation: {
      en: "An enlarged real image (Diagram 11a) forms when f < u < 2f; a diminished real image showing the whole room (Diagram 11b) forms when u > 2f.",
      ms: "Imej nyata diperbesar terbentuk apabila f < u < 2f (Rajah 11a), manakala imej nyata diperkecil terbentuk apabila u > 2f (Rajah 11b).",
    },
  },
  {
    id: "phy-2021-k1-19",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q19",
    question: {
      en: "A graph of image distance, v (cm) against linear magnification, m is a straight line with a positive y-intercept X. What is represented by X?",
      ms: "Graf jarak imej, v (cm) melawan pembesaran linear, m ialah satu garis lurus dengan pintasan-v positif pada X. Apakah yang diwakili oleh X?",
    },
    options: [
      { id: "a", text: { en: "object distance", ms: "jarak objek" }, correct: false },
      { id: "b", text: { en: "focal length", ms: "panjang fokus" }, correct: true },
      { id: "c", text: { en: "power of lens", ms: "kuasa kanta" }, correct: false },
      { id: "d", text: { en: "distance between image and object", ms: "jarak antara imej dengan objek" }, correct: false },
    ],
    explanation: {
      en: "From 1/f = 1/u + 1/v, multiplying by v gives v/f = v/u + 1 = m + 1, so v = fm + f. When m = 0, the y-intercept X = f (focal length).",
      ms: "Daripada 1/f = 1/u + 1/v, diperoleh v = fm + f. Maka pintasan-v pada X ialah panjang fokus f.",
    },
  },
  {
    id: "phy-2021-k1-20",
    type: "KBAT",
    yearTag: "SPM 2021 K1 • Q20",
    question: {
      en: "A construction worker pushes a trolley with a force of 500 N downward at an angle of 60° to the horizontal floor surface. What is the net horizontal force exerted on the trolley?",
      ms: "Seorang pekerja binaan menolak troli dengan daya 500 N pada sudut 60° dari permukaan lantai mengufuk. Apakah daya mengufuk yang dikenakan ke atas troli itu?",
    },
    options: [
      { id: "a", text: { en: "50 N", ms: "50 N" }, correct: false },
      { id: "b", text: { en: "250 N", ms: "250 N" }, correct: true },
      { id: "c", text: { en: "433 N", ms: "433 N" }, correct: false },
      { id: "d", text: { en: "866 N", ms: "866 N" }, correct: false },
    ],
    explanation: {
      en: "Horizontal component F_x = F cos 60° = 500 × 0.5 = 250 N.",
      ms: "Komponen daya mengufuk F_x = 500 kos 60° = 250 N.",
    },
  },
  {
    id: "phy-2021-k1-21",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q21",
    question: {
      en: "Two wagons R and S are pulled from rest with the same force F. In 30 s, R travels 5 m while S travels 2 m. Which statement is correct?",
      ms: "Dua gerabak R dan S ditarik dengan daya F yang sama. Dalam 30 s, jarak dilalui oleh R dan S ialah 5 m dan 2 m masing-masing. Pernyataan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "Increasing mass will increase the acceleration of the wagon", ms: "Peningkatan jisim beban akan meningkatkan pecutan gerabak" }, correct: false },
      { id: "b", text: { en: "Decreasing velocity will increase the acceleration of the wagon", ms: "Pengurangan halaju akan meningkatkan pecutan gerabak" }, correct: false },
      { id: "c", text: { en: "Increasing velocity will decrease the acceleration of the wagon", ms: "Peningkatan halaju akan mengurangkan pecutan gerabak" }, correct: false },
      { id: "d", text: { en: "Decreasing mass will increase the acceleration of the wagon", ms: "Pengurangan jisim beban akan meningkatkan pecutan gerabak" }, correct: true },
    ],
    explanation: {
      en: "From F = ma, for a constant force F, acceleration a is inversely proportional to mass m (decreasing mass increases acceleration).",
      ms: "Daripada F = ma, pada daya F yang malar, pecutan berkadar songsang dengan jisim: pengurangan jisim meningkatkan pecutan.",
    },
  },
  {
    id: "phy-2021-k1-22",
    type: "KBAT",
    yearTag: "SPM 2021 K1 • Q22",
    question: {
      en: "An object of weight 1000 N is pulled up an inclined plane (angle 30°) by a force of 850 N, while a frictional force of 150 N opposes the motion. What is the resultant force acting on the object?",
      ms: "Suatu objek berberat 1000 N ditarik dengan daya 850 N menaiki satah condong bersudut 30°. Daya geseran yang menentang gerakan ialah 150 N. Berapakah daya paduan ke atas objek itu?",
    },
    options: [
      { id: "a", text: { en: "200 N", ms: "200 N" }, correct: true },
      { id: "b", text: { en: "500 N", ms: "500 N" }, correct: false },
      { id: "c", text: { en: "600 N", ms: "600 N" }, correct: false },
      { id: "d", text: { en: "1200 N", ms: "1200 N" }, correct: false },
    ],
    explanation: {
      en: "Weight component down the plane = 1000 sin 30° = 500 N. Resultant force = 850 − 500 − 150 = 200 N up the slope.",
      ms: "Komponen berat selari satah = 1000 sin 30° = 500 N. Daya paduan = 850 − 500 − 150 = 200 N.",
    },
  },
  {
    id: "phy-2021-k1-23",
    type: "KBAT",
    yearTag: "SPM 2021 K1 • Q23",
    question: {
      en: "A mercury barometer placed in an underground mine shows a 10 cm vacuum at the top of the tube, a mercury column height of 90 cm above the container mercury surface, and 5 cm of tube submerged. What is the atmospheric pressure in the mine?",
      ms: "Sebuah barometer merkuri dalam lombong bawah tanah mempunyai ruang vakum 10 cm di bahagian atas, ketinggian turus merkuri 90 cm dari permukaan merkuri dalam bekas, dan 5 cm tiub terendam. Apakah tekanan atmosfera dalam lombong itu?",
    },
    options: [
      { id: "a", text: { en: "10 cmHg", ms: "10 cmHg" }, correct: false },
      { id: "b", text: { en: "85 cmHg", ms: "85 cmHg" }, correct: false },
      { id: "c", text: { en: "90 cmHg", ms: "90 cmHg" }, correct: true },
      { id: "d", text: { en: "100 cmHg", ms: "100 cmHg" }, correct: false },
    ],
    explanation: {
      en: "Atmospheric pressure equals the vertical height of the mercury column measured from the mercury surface in the container up to the mercury meniscus (90 cmHg).",
      ms: "Tekanan atmosfera bersamaan dengan ketinggian menegak turus merkuri dari permukaan merkuri dalam bekas ke atas turus merkuri iaitu 90 cmHg.",
    },
  },
  {
    id: "phy-2021-k1-24",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q24",
    question: {
      en: "Two aquariums of different shapes and widths are filled with water to the same level, with fish at a depth of 12 cm. The pressure on the fish is influenced by",
      ms: "Dua akuarium berbeza bentuk diisi air pada paras yang sama dengan ikan pada kedalaman 12 cm. Tekanan ke atas ikan dipengaruhi oleh",
    },
    options: [
      { id: "a", text: { en: "volume of water", ms: "isi padu air" }, correct: false },
      { id: "b", text: { en: "mass of fish", ms: "jisim ikan" }, correct: false },
      { id: "c", text: { en: "diameter of the container", ms: "diameter bekas" }, correct: false },
      { id: "d", text: { en: "depth of fish", ms: "kedalaman ikan" }, correct: true },
    ],
    explanation: {
      en: "Liquid pressure P = hρg depends only on depth h, liquid density ρ, and gravitational acceleration g — independent of container shape or volume.",
      ms: "Tekanan cecair P = hρg hanya bergantung pada kedalaman h, ketumpatan cecair ρ dan g, tidak bergantung pada bentuk atau isi padu bekas.",
    },
  },
  {
    id: "phy-2021-k1-25",
    type: "KBAT",
    yearTag: "SPM 2021 K1 • Q25",
    question: {
      en: "In a hydraulic jack model, the pressure exerted in the hydraulic fluid at R is 150 N cm⁻². What is the maximum weight that can be lifted by the large piston of surface area 200 cm²?",
      ms: "Dalam satu model jek hidraulik, tekanan yang dikenakan pada R ialah 150 N cm⁻². Berapakah berat maksimum yang boleh diangkat oleh omboh besar berluas permukaan 200 cm²?",
    },
    options: [
      { id: "a", text: { en: "133 N", ms: "133 N" }, correct: false },
      { id: "b", text: { en: "350 N", ms: "350 N" }, correct: false },
      { id: "c", text: { en: "7500 N", ms: "7500 N" }, correct: false },
      { id: "d", text: { en: "30 000 N", ms: "30 000 N" }, correct: true },
    ],
    explanation: {
      en: "By Pascal's principle, F = P × A = 150 N cm⁻² × 200 cm² = 30 000 N.",
      ms: "Mengikut Prinsip Pascal, F = P × A = 150 × 200 = 30 000 N.",
    },
  },
  {
    id: "phy-2021-k1-26",
    type: "KBAT",
    yearTag: "SPM 2021 K1 • Q26",
    question: {
      en: "A hot air balloon of mass 250 kg has a weight of 2500 N and experiences an upward buoyant force of 2400 N. What is the acceleration of the hot air balloon?",
      ms: "Sebuah belon udara panas berjisim 250 kg mempunyai berat 2500 N dan daya apungan ke atas 2400 N. Berapakah pecutan belon udara panas itu?",
    },
    options: [
      { id: "a", text: { en: "0.4 m s⁻²", ms: "0.4 m s⁻²" }, correct: true },
      { id: "b", text: { en: "2.5 m s⁻²", ms: "2.5 m s⁻²" }, correct: false },
      { id: "c", text: { en: "8.6 m s⁻²", ms: "8.6 m s⁻²" }, correct: false },
      { id: "d", text: { en: "9.6 m s⁻²", ms: "9.6 m s⁻²" }, correct: false },
    ],
    explanation: {
      en: "Net force F = 2500 − 2400 = 100 N downwards. Acceleration a = F/m = 100 / 250 = 0.4 m s⁻².",
      ms: "Daya paduan F = 2500 − 2400 = 100 N ke bawah. Pecutan a = 100 / 250 = 0.4 m s⁻².",
    },
  },
  {
    id: "phy-2021-k1-27",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q27",
    question: {
      en: "A metal-coated polystyrene ball suspended by a nylon thread oscillates between two metal plates connected to an E.H.T. supply. The frequency of oscillation increases when",
      ms: "Bola polistirena bersalut cat logam yang digantung dengan benang nilon berayun di antara dua plat logam bervoltan lampau tinggi (V.L.T.). Frekuensi ayunan bertambah apabila",
    },
    options: [
      { id: "a", text: { en: "the length of nylon thread increases", ms: "panjang benang nilon bertambah" }, correct: false },
      { id: "b", text: { en: "the mass of polystyrene ball increases", ms: "jisim bola polistirena bertambah" }, correct: false },
      { id: "c", text: { en: "the distance between metal plates increases", ms: "jarak antara plat logam bertambah" }, correct: false },
      { id: "d", text: { en: "the potential difference between metal plates increases", ms: "beza keupayaan antara plat logam bertambah" }, correct: true },
    ],
    explanation: {
      en: "Higher potential difference produces a stronger electric field (E = V/d), exerting a greater electrostatic force on the charged ball and increasing its oscillation frequency.",
      ms: "Beza keupayaan lebih tinggi menghasilkan medan elektrik lebih kuat (E = V/d), meningkatkan daya elektrostatik dan frekuensi ayunan.",
    },
  },
  {
    id: "phy-2021-k1-28",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q28",
    question: {
      en: "Two circuits A and B have identical dry cells and bulbs, with connecting wires of the same material and length but different thickness. The bulb in circuit B (thicker wire) lights up brighter. Which relationship is correct?",
      ms: "Dua litar A dan B mempunyai sel kering dan mentol serupa dengan dawai penyambung daripada bahan dan panjang sama tetapi ketebalan berbeza. Mentol dalam litar B (dawai lebih tebal) menyala lebih cerah. Hubungan manakah betul?",
    },
    options: [
      { id: "a", text: { en: "The greater the thickness of wire, the lower the current", ms: "Semakin bertambah ketebalan dawai, semakin berkurang arus" }, correct: false },
      { id: "b", text: { en: "The greater the thickness of wire, the lower the resistance", ms: "Semakin bertambah ketebalan dawai, semakin berkurang rintangan" }, correct: true },
      { id: "c", text: { en: "The smaller the thickness of wire, the brighter the bulb", ms: "Semakin berkurang ketebalan dawai, kecerahan mentol bertambah" }, correct: false },
      { id: "d", text: { en: "The smaller the thickness of wire, the potential difference across the bulb decreases", ms: "Semakin berkurang ketebalan dawai, beza keupayaan merentasi mentol berkurang" }, correct: false },
    ],
    explanation: {
      en: "Resistance is inversely proportional to cross-sectional area (R = ρl/A). A thicker wire has lower resistance, allowing larger current so the bulb shines brighter.",
      ms: "Rintangan berkadar songsang dengan luas keratan rentas (R = ρl/A). Dawai lebih tebal mempunyai rintangan lebih rendah dan menghasilkan arus lebih besar.",
    },
  },
  {
    id: "phy-2021-k1-29",
    type: "KBAT",
    yearTag: "SPM 2021 K1 • Q29",
    question: {
      en: "An electric kettle operates at a voltage of 240 V, resistance 25 Ω, and current 9.6 A. How much power is dissipated by the kettle?",
      ms: "Satu cerek elektrik beroperasi pada voltan 240 V, rintangan 25 Ω dan arus 9.6 A. Berapakah jumlah kuasa yang dilesapkan oleh cerek itu?",
    },
    options: [
      { id: "a", text: { en: "25 W", ms: "25 W" }, correct: false },
      { id: "b", text: { en: "240 W", ms: "240 W" }, correct: false },
      { id: "c", text: { en: "2304 W", ms: "2304 W" }, correct: true },
      { id: "d", text: { en: "6000 W", ms: "6000 W" }, correct: false },
    ],
    explanation: {
      en: "P = VI = 240 × 9.6 = 2304 W (or P = I²R = 9.6² × 25 = 2304 W).",
      ms: "P = VI = 240 × 9.6 = 2304 W.",
    },
  },
  {
    id: "phy-2021-k1-30",
    type: "KBAT",
    yearTag: "SPM 2021 K1 • Q30",
    question: {
      en: "A graph of terminal potential difference V against current I for a dry cell starts at V = 3.0 V when I = 0 A and decreases linearly to V = 0.5 V when I = 3.0 A. What is the magnitude of the internal resistance, r?",
      ms: "Graf beza keupayaan V melawan arus I bagi satu sel kering bermula pada V = 3.0 V apabila I = 0 A dan turun secara linear ke V = 0.5 V apabila I = 3.0 A. Berapakah magnitud rintangan dalam, r?",
    },
    options: [
      { id: "a", text: { en: "0.17 Ω", ms: "0.17 Ω" }, correct: false },
      { id: "b", text: { en: "0.83 Ω", ms: "0.83 Ω" }, correct: true },
      { id: "c", text: { en: "1.00 Ω", ms: "1.00 Ω" }, correct: false },
      { id: "d", text: { en: "1.20 Ω", ms: "1.20 Ω" }, correct: false },
    ],
    explanation: {
      en: "Internal resistance r = −gradient = (ε − V) / I = (3.0 − 0.5) / 3.0 = 2.5 / 3.0 = 0.83 Ω.",
      ms: "Rintangan dalam r = −kecerunan = (3.0 − 0.5) / 3.0 = 0.83 Ω.",
    },
  },
  {
    id: "phy-2021-k1-31",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q31",
    question: {
      en: "An electric generator has a coil PQRS rotating horizontally (parallel to the magnetic field between N and S poles) and connected to a split-ring commutator and carbon brushes across resistor R. What is the type of current in R and the magnitude of induced current at this instant?",
      ms: "Sebuah penjana elektrik mempunyai gegelung PQRS yang berputar pada kedudukan mengufuk (selari medan magnet) dan disambung kepada komutator gelang terbelah melalui berus karbon ke perintang R. Apakah jenis arus dan magnitud arus aruhan ketika ini?",
    },
    options: [
      { id: "a", text: { en: "Direct current (d.c.) | Maximum", ms: "Arus terus (a.t.) | Maksimum" }, correct: true },
      { id: "b", text: { en: "Direct current (d.c.) | Minimum", ms: "Arus terus (a.t.) | Minimum" }, correct: false },
      { id: "c", text: { en: "Alternating current (a.c.) | Maximum", ms: "Arus ulang-alik (a.u.) | Maksimum" }, correct: false },
      { id: "d", text: { en: "Alternating current (a.c.) | Minimum", ms: "Arus ulang-alik (a.u.) | Minimum" }, correct: false },
    ],
    explanation: {
      en: "A split-ring commutator reverses coil connections every half turn to produce direct current (d.c.). At the horizontal position, the coil cuts magnetic flux perpendicularly at the maximum rate, giving maximum induced current.",
      ms: "Gelang terbelah menukarkan sambungan setiap separuh pusingan untuk menghasilkan arus terus (a.t.). Pada kedudukan mengufuk, pemotongan fluks magnet adalah maksimum.",
    },
  },
  {
    id: "phy-2021-k1-32",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q32",
    question: {
      en: "A catapult force F is produced when a current-carrying conductor lies in a uniform magnetic field between N and S poles. How can the catapult force be increased?",
      ms: "Daya lastik F terhasil apabila konduktor pembawa arus berada dalam medan magnet antara kutub U dan S. Daya lastik boleh ditingkatkan dengan",
    },
    options: [
      { id: "a", text: { en: "increase the distance between the magnet", ms: "menambahkan jarak antara magnet" }, correct: false },
      { id: "b", text: { en: "use a curved magnet", ms: "menggunakan magnet melengkung" }, correct: false },
      { id: "c", text: { en: "use a small diameter conductor", ms: "menggunakan konduktor berdiameter kecil" }, correct: false },
      { id: "d", text: { en: "increase the length of the conductor", ms: "menambahkan panjang konduktor" }, correct: true },
    ],
    explanation: {
      en: "By F = BIL, increasing the effective length L of the current-carrying conductor inside the magnetic field increases the catapult force F.",
      ms: "Berdasarkan F = BIL, menambahkan panjang konduktor dalam medan magnet akan meningkatkan daya lastik F.",
    },
  },
  {
    id: "phy-2021-k1-33",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q33",
    question: {
      en: "Two step-up transformers X and Y with the same coil turns and 240 V input give output voltages of 450 V and 480 V respectively. Which pair of core/coil factors explains this difference?",
      ms: "Dua transformer X dan Y dengan bilangan lilitan sama dan input 240 V menghasilkan output 450 V dan 480 V masing-masing. Pasangan faktor manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "X: copper coil | Y: nichrome coil", ms: "X: gegelung kuprum | Y: gegelung nikrom" }, correct: false },
      { id: "b", text: { en: "X: laminated iron core | Y: solid iron core", ms: "X: teras besi berlamina | Y: teras besi padu" }, correct: false },
      { id: "c", text: { en: "X: steel iron core | Y: soft iron core", ms: "X: teras besi keluli | Y: teras besi lembut" }, correct: true },
      { id: "d", text: { en: "X: bigger coil wire diameter | Y: smaller coil wire diameter", ms: "X: diameter dawai lebih besar | Y: diameter dawai lebih kecil" }, correct: false },
    ],
    explanation: {
      en: "Transformer Y is more efficient (480 V vs 450 V) because a soft iron core magnetises and demagnetises easily with low hysteresis loss, whereas a steel core causes high hysteresis energy loss.",
      ms: "Transformer Y lebih cekap (480 V) kerana teras besi lembut mudah dimagnet dan dinyahmagnetkan dengan kehilangan histerisis rendah berbanding teras keluli.",
    },
  },
  {
    id: "phy-2021-k1-34",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q34",
    question: {
      en: "In two circuits with identical dry cells and bulbs: Circuit A has a diode pointing in the direction of current flow (forward biased), while Circuit B has the diode pointing against current flow (reverse biased). What happens when both switches are turned on?",
      ms: "Dalam dua litar dengan sel kering dan mentol serupa: diod dalam Litar A disambung mengikut arah arus (pincang hadapan) manakala diod dalam Litar B disambung berlawanan arah arus (pincang songsang). Pernyataan manakah betul apabila suis dihidupkan?",
    },
    options: [
      { id: "a", text: { en: "Bulbs A and B light up because both diodes are forward biased", ms: "Mentol A dan B menyala kerana kedua-dua diod pincang hadapan" }, correct: false },
      { id: "b", text: { en: "Bulbs A and B do not light up because both diodes are reverse biased", ms: "Mentol A dan B tidak menyala kerana kedua-dua diod pincang songsang" }, correct: false },
      { id: "c", text: { en: "Bulb A lights up because diode is in forward biased; Bulb B does not light up because diode is in reverse biased", ms: "Mentol A menyala kerana diod dalam keadaan pincang hadapan; Mentol B tidak menyala kerana diod dalam keadaan pincang songsang" }, correct: true },
      { id: "d", text: { en: "Bulb A does not light up; Bulb B lights up", ms: "Mentol A tidak menyala; Mentol B menyala" }, correct: false },
    ],
    explanation: {
      en: "A semiconductor diode only allows current to flow when forward biased (Bulb A lights up) and blocks current when reverse biased (Bulb B stays off).",
      ms: "Diod hanya membenarkan arus mengalir semasa pincang hadapan (Mentol A menyala) dan menghalang arus semasa pincang songsang.",
    },
  },
  {
    id: "phy-2021-k1-35",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q35",
    question: {
      en: "In a full-wave bridge rectification circuit with top vertex M, bottom vertex S, right vertex N, and left vertex T (CRO connected across N and T, diodes pointing M→N, S→N, T→M, T→S), which is a valid direction of current flow?",
      ms: "Dalam litar rektifikasi jambatan gelombang penuh dengan bucu atas M, bawah S, kanan N dan kiri T (OSK merentasi N dan T, arah diod M→N, S→N, T→M, T→S), arah pengaliran arus manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "S → N → T → M", ms: "S → N → T → M" }, correct: false },
      { id: "b", text: { en: "M → T → N → S", ms: "M → T → N → S" }, correct: false },
      { id: "c", text: { en: "M → N → T → S", ms: "M → N → T → S" }, correct: true },
      { id: "d", text: { en: "S → T → N → M", ms: "S → T → N → M" }, correct: false },
    ],
    explanation: {
      en: "During the positive half-cycle from M, current flows through forward-biased diode M→N, through the CRO load N→T, and returns via T→S. (In the alternate half-cycle it flows S→N→T→M, always N→T across the CRO).",
      ms: "Semasa separuh kitar positif dari M, arus mengalir melalui M → N → OSK → T → S (sentiasa dari N ke T merentasi beban).",
    },
  },
  {
    id: "phy-2021-k1-36",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q36",
    question: {
      en: "In the electron gun of a Cathode Ray Oscilloscope, electrode P is the control grid right in front of the cathode, and electrode Q is the focusing/accelerating anode further ahead. Which polarities are correct for P and Q?",
      ms: "Dalam struktur utama Osiloskop Sinar Katod, elektrod P ialah grid kawalan di hadapan katod, dan elektrod Q ialah anod pemfokus/pemecut. Sambungan manakah betul bagi P dan Q?",
    },
    options: [
      { id: "a", text: { en: "P: Positive | Q: Negative", ms: "P: Positif | Q: Negatif" }, correct: false },
      { id: "b", text: { en: "P: Negative | Q: Positive", ms: "P: Negatif | Q: Positif" }, correct: true },
      { id: "c", text: { en: "P: Positive | Q: Positive", ms: "P: Positif | Q: Positif" }, correct: false },
      { id: "d", text: { en: "P: Negative | Q: Negative", ms: "P: Negatif | Q: Negatif" }, correct: false },
    ],
    explanation: {
      en: "The control grid P is connected to a negative potential to control electron beam brightness, while anode Q is connected to a high positive potential to focus and accelerate electrons.",
      ms: "Grid kawalan P disambung ke terminal negatif untuk mengawal kecerahan, manakala anod Q disambung ke terminal positif untuk memecutkan elektron.",
    },
  },
  {
    id: "phy-2021-k1-37",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q37",
    question: {
      en: "A strong radioactive substance in a solid state needs to be transferred from an experiment site to a store container. Which is the best safety precaution to handle the situation?",
      ms: "Suatu bahan radioaktif yang kuat dalam keadaan pepejal perlu dipindahkan dari tempat eksperimen ke bekas penyimpanan. Langkah keselamatan manakah yang terbaik?",
    },
    options: [
      { id: "a", text: { en: "Use robotic arms", ms: "Menggunakan lengan robotik" }, correct: true },
      { id: "b", text: { en: "Use forceps", ms: "Menggunakan forsep" }, correct: false },
      { id: "c", text: { en: "Wear a radioactive symbol badge", ms: "Memakai lencana simbol radioaktif" }, correct: false },
      { id: "d", text: { en: "Keep substance inside metal container", ms: "Menyimpan bahan dalam bekas logam" }, correct: false },
    ],
    explanation: {
      en: "Strong radioactive sources emit intense radiation; using remote robotic arms maximises distance from the operator for maximum safety (forceps are only for weak sources).",
      ms: "Sumber radioaktif yang kuat hendaklah dikendalikan menggunakan lengan robotik kawalan jauh bagi menjarakkan pengendali daripada sinaran berbahaya.",
    },
  },
  {
    id: "phy-2021-k1-38",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q38",
    question: {
      en: "In a nuclear reactor used to generate electrical energy, which match of part and function is correct?",
      ms: "Dalam sebuah reaktor nuklear untuk menjana tenaga elektrik, pasangan bahagian dan fungsi manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "Graphite moderator | Lower the temperature of reactor", ms: "Moderator grafit | Menurunkan suhu reaktor" }, correct: false },
      { id: "b", text: { en: "Boron control rod | Slow the speed of neutrons", ms: "Rod kawalan boron | Memperlahankan kelajuan neutron" }, correct: false },
      { id: "c", text: { en: "Graphite moderator | Avoid leakage of radioactive rays", ms: "Moderator grafit | Menghalang kebocoran sinar radioaktif" }, correct: false },
      { id: "d", text: { en: "Boron control rod | Absorb excessive neutrons", ms: "Rod kawalan boron | Menyerap neutron berlebihan" }, correct: true },
    ],
    explanation: {
      en: "Boron/cadmium control rods absorb excess neutrons to control the rate of nuclear fission; graphite moderators slow down fast neutrons.",
      ms: "Rod kawalan boron menyerap neutron berlebihan untuk mengawal kadar tindak balas pembelahan nukleus.",
    },
  },
  {
    id: "phy-2021-k1-39",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q39",
    question: {
      en: "Which of the following is the advantage of using nuclear fuel compared to fossil fuel to generate electrical energy?",
      ms: "Antara yang berikut, yang manakah kelebihan menggunakan bahan api nuklear berbanding bahan api fosil untuk menjana tenaga elektrik?",
    },
    options: [
      { id: "a", text: { en: "Reduces global warming", ms: "Mengurangkan pemanasan global" }, correct: true },
      { id: "b", text: { en: "Energy which is renewable", ms: "Tenaga yang boleh diperbaharui" }, correct: false },
      { id: "c", text: { en: "Less environmental impact", ms: "Kurang impak persekitaran" }, correct: false },
      { id: "d", text: { en: "High cost source", ms: "Kos sumber yang tinggi" }, correct: false },
    ],
    explanation: {
      en: "Nuclear power plants do not burn fossil fuels and therefore do not emit greenhouse gases like CO₂, helping reduce global warming.",
      ms: "Loji kuasa nuklear tidak membebaskan gas rumah hijau seperti karbon dioksida, sekali gus mengurangkan pemanasan global.",
    },
  },
  {
    id: "phy-2021-k1-40",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q40",
    question: {
      en: "Which of the following is involved in nuclear fusion?",
      ms: "Antara yang berikut, yang manakah terlibat dalam proses pelakuran nukleus?",
    },
    options: [
      { id: "a", text: { en: "Krypton", ms: "Kripton" }, correct: false },
      { id: "b", text: { en: "Barium", ms: "Barium" }, correct: false },
      { id: "c", text: { en: "Hydrogen", ms: "Hidrogen" }, correct: true },
      { id: "d", text: { en: "Uranium", ms: "Uranium" }, correct: false },
    ],
    explanation: {
      en: "Nuclear fusion combines light nuclei such as hydrogen isotopes (deuterium and tritium) into a heavier helium nucleus, releasing massive energy.",
      ms: "Pelakuran nukleus menggabungkan nukleus ringan seperti isotop hidrogen (deuterium dan tritium) membentuk helium.",
    },
  },
];

export const PHYSICS_2021_K2_SECTIONS: Paper2SectionQuestion[] = [
  {
    id: "phy-2021-k2-q1",
    section: "A",
    questionNumber: 1,
    totalMarks: 4,
    stem: {
      en: "Diagram 1 shows a cooling curve for a metal initially in the liquid state: P→Q (temperature drops), Q→R (temperature constant), R→S (temperature drops).",
      ms: "Rajah 1 menunjukkan lengkung penyejukan bagi suatu logam dalam keadaan cecair: P→Q (suhu menurun), Q→R (suhu malar), R→S (suhu menurun).",
    },
    parts: [
      {
        label: "(a)(i)",
        prompt: {
          en: "State the type of heat involved from Q to R (Heat capacity / Latent heat).",
          ms: "Nyatakan jenis haba yang terlibat dari Q ke R (Muatan haba / Haba pendam).",
        },
        answer: { en: "Latent heat (of fusion)", ms: "Haba pendam (pelakuran)" },
        marks: 1,
      },
      {
        label: "(a)(ii)",
        prompt: {
          en: "Name the state of matter from Q to R.",
          ms: "Namakan keadaan jirim dari Q ke R.",
        },
        answer: { en: "Liquid and solid", ms: "Cecair dan pepejal" },
        marks: 1,
      },
      {
        label: "(a)(iii)",
        prompt: {
          en: "Give one reason why the temperature is constant from Q to R.",
          ms: "Beri satu sebab mengapa suhu adalah malar dari Q ke R.",
        },
        answer: {
          en: "Heat lost to the surroundings is balanced by latent heat released as intermolecular bonds form during solidification (kinetic energy unchanged).",
          ms: "Haba yang hilang ke persekitaran diimbangi oleh haba pendam yang dibebaskan semasa ikatan molekul terbentuk (tenaga kinetik tidak berubah).",
        },
        marks: 1,
      },
      {
        label: "(b)",
        prompt: {
          en: "What happens to the heat energy during the cooling process from R to S?",
          ms: "Apakah yang berlaku kepada tenaga haba semasa proses penyejukan dari R ke S?",
        },
        answer: {
          en: "Heat energy is released to the surroundings (average kinetic energy of particles decreases).",
          ms: "Tenaga haba dibebaskan ke persekitaran (tenaga kinetik zarah berkurang).",
        },
        marks: 1,
      },
    ],
  },
  {
    id: "phy-2021-k2-q2",
    section: "A",
    questionNumber: 2,
    totalMarks: 5,
    stem: {
      en: "Diagram 2 shows an apparatus to study the photoelectric effect on zinc metal. Electrons are emitted and move towards the anode. The frequency given is 9 × 10¹⁴ Hz (h = 6.6 × 10⁻³⁴ J s).",
      ms: "Rajah 2 menunjukkan radas mengkaji kesan fotoelektrik pada logam zink. Elektron dibebaskan dan bergerak ke anod. Frekuensi yang diberi ialah 9 × 10¹⁴ Hz (h = 6.6 × 10⁻³⁴ J s).",
    },
    parts: [
      {
        label: "(a)",
        prompt: {
          en: "What is the meaning of threshold frequency, f₀?",
          ms: "Apakah yang dimaksudkan dengan frekuensi ambang, f₀?",
        },
        answer: {
          en: "The minimum frequency of light photon required to emit photoelectrons from a metal surface.",
          ms: "Frekuensi minimum foton cahaya yang diperlukan untuk membebaskan fotoelektron daripada permukaan logam.",
        },
        marks: 1,
      },
      {
        label: "(b)",
        prompt: {
          en: "Calculate the work function of zinc metal using w = hf₀ (substituting 9 × 10¹⁴ Hz as printed in the paper).",
          ms: "Hitung fungsi kerja logam zink menggunakan w = hf₀ (menggunakan nilai 9 × 10¹⁴ Hz seperti tercetak).",
        },
        answer: {
          en: "w = (6.6 × 10⁻³⁴)(9 × 10¹⁴) = 5.94 × 10⁻¹⁹ J",
          ms: "w = (6.6 × 10⁻³⁴)(9 × 10¹⁴) = 5.94 × 10⁻¹⁹ J",
        },
        marks: 2,
      },
      {
        label: "(c)",
        prompt: {
          en: "Explain why the intensity of light striking the zinc surface does not affect the kinetic energy of the emitted electrons.",
          ms: "Terangkan mengapa keamatan cahaya yang menghentam permukaan zink tidak mempengaruhi tenaga kinetik elektron.",
        },
        answer: {
          en: "Kinetic energy of each photoelectron depends only on photon energy (hf) / frequency of light, whereas higher intensity only increases the number of photons hitting the surface per second.",
          ms: "Tenaga kinetik fotoelektron hanya bergantung pada tenaga foton (hf) / frekuensi cahaya; keamatan tinggi hanya meningkatkan bilangan foton sesaat.",
        },
        marks: 2,
      },
    ],
  },
  {
    id: "phy-2021-k2-q3",
    section: "A",
    questionNumber: 3,
    totalMarks: 6,
    stem: {
      en: "Diagram 3 shows a rubber stopper of mass 0.2 kg tied to a nylon thread passing through a glass tube to a hanging load, spun in a horizontal circular path at constant speed.",
      ms: "Rajah 3 menunjukkan penyumbat getah berjisim 0.2 kg diikat dengan benang nilon melalui tiub kaca kepada beban dan diputarkan dalam lintasan membulat mengufuk dengan laju tetap.",
    },
    parts: [
      {
        label: "(a)(i)-(iii)",
        prompt: {
          en: "Name the force keeping the stopper in circular motion, state its direction, and state the direction of linear speed v at position M.",
          ms: "Namakan daya yang mengekalkan lintasan membulat, arah daya F, dan arah laju linear v pada kedudukan M.",
        },
        answer: {
          en: "(i) Centripetal force • (ii) Along the string towards the centre of the circular path • (iii) Tangent to the circular path at M (along the direction of rotation).",
          ms: "(i) Daya memusat • (ii) Sepanjang tali ke arah pusat bulatan • (iii) Garis tangen kepada bulatan pada kedudukan M.",
        },
        marks: 3,
      },
      {
        label: "(b)",
        prompt: {
          en: "Calculate the force acting on the 0.2 kg rubber stopper when spun at 10 m s⁻¹ with radius 1.5 m.",
          ms: "Hitung daya yang bertindak ke atas penyumbat getah 0.2 kg apabila diputar dengan laju 10 m s⁻¹ dan jejari 1.5 m.",
        },
        answer: {
          en: "F = mv²/r = (0.2 × 10²) / 1.5 = 13.33 N",
          ms: "F = mv²/r = (0.2 × 10²) / 1.5 = 13.33 N",
        },
        marks: 2,
      },
      {
        label: "(c)",
        prompt: {
          en: "What happens to the radius of the circular path when the rubber stopper is spun at a higher speed?",
          ms: "Apakah yang berlaku kepada jejari lintasan membulat apabila penyumbat getah diputar dengan kelajuan lebih tinggi?",
        },
        answer: {
          en: "Increases (since centripetal force from the constant load stays fixed while v increases).",
          ms: "Bertambah (kerana daya memusat daripada beban adalah tetap apabila laju bertambah).",
        },
        marks: 1,
      },
    ],
  },
  {
    id: "phy-2021-k2-q4",
    section: "A",
    questionNumber: 4,
    totalMarks: 9,
    stem: {
      en: "Diagram 4 shows an automatic light-controlled transistor circuit with a 6 V supply, 10 kΩ resistor R at top, LDR at bottom (p.d. = 1.2 V in light), I_B = 50 μA, and I_C = 5 mA.",
      ms: "Rajah 4 menunjukkan litar transistor kawalan cahaya dengan bekalan 6 V, perintang 10 kΩ di atas, PPC di bawah (beza keupayaan 1.2 V apabila mengesan cahaya), I_B = 50 μA dan I_C = 5 mA.",
    },
    parts: [
      {
        label: "(a)(i)",
        prompt: {
          en: "State the function of the transistor in this circuit.",
          ms: "Nyatakan fungsi transistor itu.",
        },
        answer: { en: "Automatic switch / Current amplifier", ms: "Suis automatik // Penguat arus" },
        marks: 1,
      },
      {
        label: "(a)(ii)",
        prompt: {
          en: "Calculate the resistance of the LDR when it detects light.",
          ms: "Hitung rintangan PPC apabila mengesan cahaya.",
        },
        answer: {
          en: "V_R = 6 − 1.2 = 4.8 V • R_LDR / (R_LDR + 10) × 6 = 1.2 → R_LDR = (1.2 / 4.8) × 10 kΩ = 2.5 kΩ (2500 Ω)",
          ms: "V_R = 6 − 1.2 = 4.8 V → R_PPC = (1.2 / 4.8) × 10 kΩ = 2.5 kΩ (2500 Ω)",
        },
        marks: 3,
      },
      {
        label: "(a)(iii)",
        prompt: {
          en: "Calculate the amplification factor, β.",
          ms: "Hitung faktor penggandaan, β.",
        },
        answer: {
          en: "β = I_C / I_B = (5 × 10⁻³) / (50 × 10⁻⁶) = 100",
          ms: "β = I_C / I_B = (5 × 10⁻³) / (50 × 10⁻⁶) = 100",
        },
        marks: 2,
      },
      {
        label: "(b)",
        prompt: {
          en: "Explain how the bulb lights up when the surroundings are dark.",
          ms: "Terangkan bagaimanakah mentol menyala apabila persekitaran gelap.",
        },
        answer: {
          en: "In the dark, LDR resistance increases → potential difference across LDR (V_BE) increases above threshold → base current I_B flows → switches on transistor so large collector current I_C flows and lights the bulb.",
          ms: "Dalam gelap, rintangan PPC meningkat → beza keupayaan merentasi PPC bertambah melebihi voltan minimum → arus tapak I_B mengalir → menghidupkan transistor supaya arus pengumpul I_C yang besar menyalakan mentol.",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "phy-2021-k2-q5",
    section: "A",
    questionNumber: 5,
    totalMarks: 9,
    stem: {
      en: "Diagram 5.1 shows water waves moving from shallow Region X to deep Region Y. Diagram 5.2 shows sea waves travelling from deep water towards a headland.",
      ms: "Rajah 5.1 menunjukkan gelombang air bergerak dari Kawasan X (cetek) ke Kawasan Y (dalam). Rajah 5.2 menunjukkan gelombang laut menuju ke tanjung.",
    },
    parts: [
      {
        label: "(a)-(d)",
        prompt: {
          en: "Identify wave type, compare depth, wavelength, and frequency between X and Y, state the relationship, and name the wave phenomenon.",
          ms: "Nyatakan jenis gelombang air, bandingkan kedalaman, panjang gelombang dan frekuensi antara X dan Y, hubungkaitkan serta namakan fenomena terlibat.",
        },
        answer: {
          en: "Transverse wave • Depth: Y > X • Wavelength: Y > X • Frequency: Same • Deeper water → longer wavelength • Phenomenon: Refraction of waves.",
          ms: "Gelombang melintang • Kedalaman: Y > X • Panjang gelombang: Y > X • Frekuensi: Sama • Air lebih dalam → panjang gelombang lebih besar • Pembiasan gelombang.",
        },
        marks: 6,
      },
      {
        label: "(e)(i)-(ii)",
        prompt: {
          en: "Draw the propagation direction toward the headland and calculate deep-water speed when shallow λ = 8 m, v = 2.5 m s⁻¹, and deep λ = 20 m.",
          ms: "Lukis arah perambatan gelombang menghampiri tanjung dan kira laju di kawasan air dalam apabila di air cetek λ = 8 m, v = 2.5 m s⁻¹ dan di air dalam λ = 20 m.",
        },
        answer: {
          en: "Propagation arrows perpendicular to wavefronts converging onto headland • v₂/20 = 2.5/8 → v₂ = 6.25 m s⁻¹",
          ms: "Anak panah serenjang muka gelombang menumpu ke tanjung • v₂ = (2.5 × 20) / 8 = 6.25 m s⁻¹",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "phy-2021-k2-q6",
    section: "A",
    questionNumber: 6,
    totalMarks: 9,
    stem: {
      en: "Diagrams 6.1(a) and 6.1(b) compare a thin and a thick copper wire swinging in a magnetic field. Diagram 6.2 shows a rectangular coil between N (top) and S (bottom) poles.",
      ms: "Rajah 6.1(a) dan 6.1(b) membandingkan dawai kuprum nipis dan tebal berayun dalam medan magnet. Rajah 6.2 menunjukkan gegelung antara kutub U (atas) dan S (bawah).",
    },
    parts: [
      {
        label: "(a)-(c)",
        prompt: {
          en: "Name the rule used, compare thickness, swing angle, and force between 6.1(a) and 6.1(b), and state the relationships.",
          ms: "Namakan petua digunakan, bandingkan ketebalan, sudut ayunan dan daya antara 6.1(a) dengan 6.1(b), serta nyatakan hubungannya.",
        },
        answer: {
          en: "Fleming's Left-Hand Rule • 6.1(b) > 6.1(a) for thickness, swing angle, and force • Thicker wire → larger force → larger swing angle.",
          ms: "Petua Tangan Kiri Fleming • 6.1(b) > 6.1(a) bagi ketebalan, sudut ayunan dan daya • Wayar lebih tebal → daya lebih besar → sudut ayunan lebih besar.",
        },
        marks: 6,
      },
      {
        label: "(d)-(e)",
        prompt: {
          en: "State what happens when magnet poles are reversed, mark current in Diagram 6.2 (+ top brush), and state the coil's direction of rotation.",
          ms: "Nyatakan kesan jika kutub magnet diterbalikkan, arah arus dalam Rajah 6.2, dan arah putaran gegelung.",
        },
        answer: {
          en: "Swings in the opposite direction • Current flows from + terminal into upper arm and out from lower arm to − terminal • Coil rotates anticlockwise.",
          ms: "Berayun dalam arah bertentangan • Arus dari + masuk ke lengan atas dan keluar melalui lengan bawah ke − • Berputar lawan arah jam.",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "phy-2021-k2-q7",
    section: "A",
    questionNumber: 7,
    totalMarks: 9,
    stem: {
      en: "Diagram 7 shows a nuclear reactor with mass defect 0.198264 u from U-235 fission (1 u = 1.66 × 10⁻²⁷ kg, c = 3 × 10⁸ m s⁻¹). Table 1 compares Models J (Boron/Cadmium), K (Boron/Graphite), and L (Graphite/Boron).",
      ms: "Rajah 7 menunjukkan reaktor nuklear dengan cacat jisim 0.198264 u daripada pembelahan U-235. Jadual 1 membandingkan Model J (Boron/Kadmium), K (Boron/Grafit) dan L (Grafit/Boron).",
    },
    parts: [
      {
        label: "(a)-(b)",
        prompt: {
          en: "Define nuclear fission, convert 0.198264 u to kg, and calculate the nuclear energy produced.",
          ms: "Takrifkan pembelahan nukleus, tukarkan cacat jisim kepada kg dan hitung tenaga nuklear terhasil.",
        },
        answer: {
          en: "Splitting of a heavy nucleus into two lighter nuclei releasing energy • m = 0.198264 × 1.66×10⁻²⁷ = 3.2912 × 10⁻²⁸ kg • E = mc² = 3.2912×10⁻²⁸ × (3×10⁸)² = 2.962 × 10⁻¹¹ J",
          ms: "Pemecahan nukleus berat kepada dua nukleus lebih ringan • m = 3.2912 × 10⁻²⁸ kg • E = 2.962 × 10⁻¹¹ J",
        },
        marks: 4,
      },
      {
        label: "(c)-(d)",
        prompt: {
          en: "State the suitable control rod and moderator materials with reasons, and choose the best reactor model (J, K, or L).",
          ms: "Nyatakan ciri sesuai bagi rod pengawal dan moderator berserta sebab, serta pilih model reaktor paling sesuai.",
        },
        answer: {
          en: "Control rod: Boron (absorbs excess neutrons to control reaction rate) • Moderator: Graphite (slows down fast neutrons for efficient fission) • Choose Model K.",
          ms: "Rod pengawal: Boron (menyerap neutron berlebihan) • Moderator: Grafit (memperlahankan neutron pantas) • Pilih Model K.",
        },
        marks: 5,
      },
    ],
  },
  {
    id: "phy-2021-k2-q8",
    section: "A",
    questionNumber: 8,
    totalMarks: 9,
    stem: {
      en: "Diagram 8 shows a ring with a gemstone of refractive index n = 1.5.",
      ms: "Rajah 8 menunjukkan sebentuk cincin dengan batu permata berindeks biasan n = 1.5.",
    },
    parts: [
      {
        label: "(a)-(b)",
        prompt: {
          en: "State the physics phenomenon that makes the gemstone sparkle, and calculate its critical angle.",
          ms: "Nyatakan fenomena fizik yang menyebabkan batu permata berkilau, dan hitung sudut gentingnya.",
        },
        answer: {
          en: "Total internal reflection • sin c = 1 / 1.5 → c = 41.81°",
          ms: "Pantulan dalam penuh • sin c = 1 / 1.5 → c = 41.81°",
        },
        marks: 3,
      },
      {
        label: "(c)(i)-(iii)",
        prompt: {
          en: "State suitable characteristics and reasons for critical angle, optical density, and surface of a replacement gemstone to sparkle more.",
          ms: "Nyatakan ciri dan sebab bagi sudut genting, ketumpatan optik dan permukaan batu permata supaya lebih berkilau.",
        },
        answer: {
          en: "Critical angle: Small (total internal reflection occurs easily) • Optical density: High (high refractive index / smaller critical angle / bends light more) • Surface: Smooth / flat / many facets (reflects light cleanly / promotes TIR).",
          ms: "Sudut genting: Kecil (mudah mengalami pantulan dalam penuh) • Ketumpatan optik: Tinggi (indeks biasan tinggi / sudut genting kecil) • Permukaan: Licin / banyak satah (memantul cahaya dengan baik).",
        },
        marks: 6,
      },
    ],
  },
  {
    id: "phy-2021-k2-q9",
    section: "B",
    questionNumber: 9,
    totalMarks: 20,
    stem: {
      en: "A painting of weight 15 N is hung by two strings inclined at θ = 30° to the horizontal frame; each string can withstand max tension 10 N. Later it snaps and drops from height 4 m. Diagram 9.2 compares four lorry-pulling methods R, S, T, U.",
      ms: "Sebuah lukisan berberat 15 N digantung pada dinding dengan dua tali bersudut θ = 30°; setiap tali menampung daya maksimum 10 N. Kemudian tali putus dan lukisan jatuh dari ketinggian 4 m. Rajah 9.2 membandingkan kaedah R, S, T dan U menarik lori.",
    },
    parts: [
      {
        label: "(a)-(b)",
        prompt: {
          en: "Define weight, calculate the tension in each string and resultant force, and explain why the string snaps.",
          ms: "Nyatakan maksud berat, hitung tegangan tali dan daya paduan serta terangkan mengapa tali terputus.",
        },
        answer: {
          en: "Weight is gravitational force acting on an object • 2T sin 30° = 15 → T = 15 N (exceeds max 10 N, so string snaps; resultant force when balanced = 0 N, after snapping = 15 N downwards).",
          ms: "Berat ialah daya graviti ke atas objek • 2T sin 30° = 15 → T = 15 N (melebihi had 10 N lalu terputus; daya paduan sebelum putus = 0 N, selepas putus = 15 N ke bawah).",
        },
        marks: 5,
      },
      {
        label: "(c)(i)-(iii)",
        prompt: {
          en: "Calculate time taken to reach the floor from 4 m, velocity just before impact, and state why the painting breaks.",
          ms: "Hitung masa untuk mencecah lantai dari 4 m, halaju sebelum mencecah lantai, dan sebab lukisan pecah.",
        },
        answer: {
          en: "4 = ½(9.81)t² → t = 0.903 s • v = 9.81 × 0.903 = 8.86 m s⁻¹ • High impulsive force due to short impact time on hard floor.",
          ms: "t = 0.903 s • v = 8.86 m s⁻¹ • Daya impuls tinggi akibat masa hentaman singkat di atas lantai keras.",
        },
        marks: 5,
      },
      {
        label: "(d) [10 marks]",
        prompt: {
          en: "Choose the most suitable method (R, S, T, or U) to pull the lorry stuck in mud and explain the 4 aspects.",
          ms: "Tentukan kaedah paling sesuai (R, S, T atau U) menarik lori dari lumpur dan terangkan 4 aspek.",
        },
        answer: {
          en: "Choose S: Small angle 30° between cables (larger resultant pulling force), Inelastic cable (does not stretch, transfers force directly), High maximum tension cable (does not snap easily), Wood plank under tyre (larger surface area reduces pressure so tyre does not sink).",
          ms: "Pilih S: Sudut kecil 30° (daya paduan besar), kabel tidak kenyal (tidak meregang), tegangan maksimum tinggi (tidak mudah putus), papan kayu di bawah tayar (luas permukaan besar mengurangkan tekanan).",
        },
        marks: 10,
      },
    ],
  },
  {
    id: "phy-2021-k2-q10",
    section: "B",
    questionNumber: 10,
    totalMarks: 20,
    stem: {
      en: "Diagram 10.1 shows an electric cooker labelled 1000 W 240 V. Current through the resistance wire is 4.2 A. Table 2 compares heating elements K, L, M, and N.",
      ms: "Rajah 10.1 menunjukkan dapur elektrik berlabel 1000 W 240 V. Arus dalam dawai perintang ialah 4.2 A. Jadual 2 membandingkan elemen pemanas K, L, M dan N.",
    },
    parts: [
      {
        label: "(a)-(b)",
        prompt: {
          en: "Define electric current, calculate resistance of the resistance wire, and calculate power produced when current is 4.2 A.",
          ms: "Nyatakan maksud arus elektrik, kira rintangan dawai perintang dan kira kuasa terhasil apabila arus ialah 4.2 A.",
        },
        answer: {
          en: "Rate of flow of electric charge • R = V²/P = 240²/1000 = 57.6 Ω • P = I²R = 4.2² × 57.6 = 1016.06 W",
          ms: "Kadar pengaliran cas elektrik • R = 240²/1000 = 57.6 Ω • P = 4.2² × 57.6 = 1016.06 W",
        },
        marks: 6,
      },
      {
        label: "(c)",
        prompt: {
          en: "Explain how the heating element heats up the food in the pot.",
          ms: "Terangkan bagaimana elemen pemanas memanaskan makanan dalam periuk.",
        },
        answer: {
          en: "Current flows through high-resistance wire → electrical energy converts to heat energy → heat transfers by conduction through casing and pot base to water/food → convection currents spread heat evenly.",
          ms: "Arus melalui dawai berintangan tinggi menukarkan tenaga elektrik kepada haba → haba mengalir secara konduksi melalui salutan dan periuk → arus perolakan memanaskan makanan.",
        },
        marks: 4,
      },
      {
        label: "(d) [10 marks]",
        prompt: {
          en: "Choose the heating element (K, L, M, or N) that lasts long and heats food fastest, explaining all 4 characteristics.",
          ms: "Pilih elemen pemanas (K, L, M atau N) yang tahan lama dan paling cepat memanaskan makanan serta terangkan 4 ciri.",
        },
        answer: {
          en: "Choose L: Coiled shape (longer wire, higher resistance, more heat), High resistivity (higher resistance, heats faster), Nichrome wire (high melting point, low oxidation rate), Steel casing (strong, durable, high melting point).",
          ms: "Pilih L: Bentuk bergelung (rintangan tinggi, lebih haba), kerintangan tinggi (cepat panas), nikrom (takat lebur tinggi, tidak mudah teroksida), salutan keluli (kuat dan tahan lama).",
        },
        marks: 10,
      },
    ],
  },
  {
    id: "phy-2021-k2-q11",
    section: "C",
    questionNumber: 11,
    totalMarks: 20,
    stem: {
      en: "Diagram 11.1 shows a hydrofoil surfboard. Diagrams 11.2 and 11.3 compare a motorised surfboard (22.4 kW) without and with a hydrofoil over 5 s. Diagram 11.4 shows a hydrofoil boat.",
      ms: "Rajah 11.1 menunjukkan papan hidrofoil. Rajah 11.2 dan 11.3 membandingkan papan luncur bermotor (22.4 kW) tanpa dan dengan hidrofoil selama 5 s. Rajah 11.4 menunjukkan bot hidrofoil.",
    },
    parts: [
      {
        label: "(a)-(b)",
        prompt: {
          en: "State Bernoulli's principle and explain how the hydrofoil lifts the board when moving forward.",
          ms: "Nyatakan Prinsip Bernoulli dan terangkan bagaimana hidrofoil mengangkat papan apabila bergerak ke hadapan.",
        },
        answer: {
          en: "Where fluid speed is high, pressure is low (and vice versa) • Hydrofoil aerofoil shape makes water flow faster over top surface than bottom → lower pressure above, higher pressure below → upward lift force.",
          ms: "Halaju bendalir tinggi menghasilkan tekanan rendah • Bentuk aerofoil menyebabkan air mengalir lebih laju di atas berbanding bawah → tekanan lebih tinggi di bawah menghasilkan daya angkat.",
        },
        marks: 5,
      },
      {
        label: "(c)",
        prompt: {
          en: "Compare height from water, water friction, and speed between 11.2 and 11.3; relate height to friction and deduce friction vs speed.",
          ms: "Bandingkan ketinggian, geseran air dan laju antara 11.2 dan 11.3; hubungkan ketinggian dengan geseran dan deduksikan geseran dengan laju.",
        },
        answer: {
          en: "Height 11.3 > 11.2; Water friction 11.3 < 11.2; Speed 11.3 > 11.2 • Greater height above water → smaller water friction → higher surfboard speed.",
          ms: "Ketinggian 11.3 > 11.2; Geseran air 11.3 < 11.2; Laju 11.3 > 11.2 • Lebih tinggi dari air → geseran air berkurang → laju bertambah.",
        },
        marks: 5,
      },
      {
        label: "(d) [10 marks]",
        prompt: {
          en: "Design a hydrofoil boat that moves faster, carries more passengers, and is safe (boat size/shape, hydrofoil characteristics/size, engine power, number of hydrofoils).",
          ms: "Rekacipta bot hidrofoil yang lebih laju, membawa ramai penumpang dan selamat (ciri/saiz bot, ciri/saiz hidrofoil, kuasa enjin, bilangan hidrofoil).",
        },
        answer: {
          en: "Aerodynamic/streamlined & large boat of light strong material (low drag, carries more passengers) • Large aerofoil-shaped hydrofoil of strong material (greater lift, withstands pressure) • High-power engine (high thrust/speed) • Multiple hydrofoils (greater lift & stability).",
          ms: "Bot larus/aerodinamik bersaiz besar & bahan ringan kuat • Hidrofoil berbentuk aerofoil bersaiz besar & bahan kuat • Enjin berkuasa tinggi • Banyak hidrofoil (daya angkat besar dan lebih stabil).",
        },
        marks: 10,
      },
    ],
  },
];

export function getPhysics2021K2QuizItems(): QuizItem[] {
  return [
    {
      id: "phy-2021-k2-draw-q1",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2021 K2 • Q1 (Drawing)",
      question: {
        en: "[Kertas 2 Q1] Sketch the cooling curve of a liquid metal from P→Q (liquid cooling), Q→R (constant temperature during freezing), and R→S (solid cooling).",
        ms: "[Kertas 2 Q1] Lukis lengkung penyejukan logam cecair dari P→Q (cecair menyejuk), Q→R (suhu malar semasa pembekuan) dan R→S (pepejal menyejuk).",
      },
      options: [],
      drawingChecklist: [
        { en: "Axes labelled: Temperature vs Time", ms: "Paksi berlabel: Suhu melawan Masa" },
        { en: "P→Q decreasing curve, Q→R horizontal plateau (constant T), R→S decreasing curve", ms: "P→Q menurun, Q→R garis mendatar (suhu malar), R→S menurun" },
        { en: "Points P, Q, R, S labelled in sequence", ms: "Titik P, Q, R, S dilabel mengikut turutan" },
      ],
      sampleAnswer: {
        en: "Curve slopes down P→Q, flat horizontal plateau Q→R at freezing point, slopes down R→S.",
        ms: "Lengkung menurun P→Q, garis mendatar Q→R pada takat beku, menurun R→S.",
      },
      explanation: {
        en: "During Q→R, latent heat of fusion is released while bonds form, keeping temperature constant.",
        ms: "Dari Q→R, haba pendam pelakuran dibebaskan semasa ikatan terbentuk menyebabkan suhu malar.",
      },
    },
    {
      id: "phy-2021-k2-type-q3",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2021 K2 • Q3(b) (Typed)",
      question: {
        en: "[Kertas 2 Q3(b)] A 0.2 kg rubber stopper is spun in a circular path of radius 1.5 m at 10 m s⁻¹. Calculate the centripetal force F (in N).",
        ms: "[Kertas 2 Q3(b)] Penyumbat getah 0.2 kg diputar dalam bulatan berjejari 1.5 m dengan laju 10 m s⁻¹. Hitung daya memusat F (dalam N).",
      },
      options: [],
      correctKeywords: ["13.3", "13.33"],
      sampleAnswer: {
        en: "F = mv²/r = (0.2 × 10²) / 1.5 = 13.33 N",
        ms: "F = mv²/r = (0.2 × 10²) / 1.5 = 13.33 N",
      },
      explanation: {
        en: "F = (0.2 × 100) / 1.5 = 13.33 N (2 marks).",
        ms: "F = (0.2 × 100) / 1.5 = 13.33 N (2 markah).",
      },
    },
    {
      id: "phy-2021-k2-type-q4",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2021 K2 • Q4(a)(ii) (Typed)",
      question: {
        en: "[Kertas 2 Q4(a)(ii)] In a 6 V potential divider with a 10 kΩ resistor in series with an LDR whose potential difference is 1.2 V, calculate the LDR resistance (in kΩ or Ω).",
        ms: "[Kertas 2 Q4(a)(ii)] Dalam pembahagi voltan 6 V dengan perintang 10 kΩ dan PPC berbeza keupayaan 1.2 V, hitung rintangan PPC (dalam kΩ atau Ω).",
      },
      options: [],
      correctKeywords: ["2.5", "2500"],
      sampleAnswer: {
        en: "R_LDR = (1.2 / 4.8) × 10 kΩ = 2.5 kΩ",
        ms: "R_PPC = (1.2 / 4.8) × 10 kΩ = 2.5 kΩ",
      },
      explanation: {
        en: "Voltage across 10 kΩ = 6 − 1.2 = 4.8 V. R_LDR = (1.2 / 4.8) × 10 = 2.5 kΩ (2500 Ω).",
        ms: "Beza keupayaan perintang 10 kΩ = 4.8 V. R_PPC = (1.2 / 4.8) × 10 = 2.5 kΩ.",
      },
    },
    {
      id: "phy-2021-k2-type-q5",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2021 K2 • Q5(e)(ii) (Typed)",
      question: {
        en: "[Kertas 2 Q5(e)(ii)] In shallow water, wavelength is 8 m and speed is 2.5 m s⁻¹. Calculate wave speed in deep water where wavelength is 20 m (in m s⁻¹).",
        ms: "[Kertas 2 Q5(e)(ii)] Di air cetek, panjang gelombang ialah 8 m dan laju ialah 2.5 m s⁻¹. Hitung laju gelombang di air dalam dengan panjang gelombang 20 m (dalam m s⁻¹).",
      },
      options: [],
      correctKeywords: ["6.25"],
      sampleAnswer: {
        en: "v₂ = (2.5 × 20) / 8 = 6.25 m s⁻¹",
        ms: "v₂ = (2.5 × 20) / 8 = 6.25 m s⁻¹",
      },
      explanation: {
        en: "Frequency stays constant: v₁/λ₁ = v₂/λ₂ → v₂ = (2.5 / 8) × 20 = 6.25 m s⁻¹.",
        ms: "Frekuensi tetap: v₁/λ₁ = v₂/λ₂ → v₂ = 6.25 m s⁻¹.",
      },
    },
    {
      id: "phy-2021-k2-type-q7",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2021 K2 • Q7(b)(ii) (Typed)",
      question: {
        en: "[Kertas 2 Q7(b)(ii)] Mass defect is 0.198264 u (1 u = 1.66 × 10⁻²⁷ kg, c = 3 × 10⁸ m s⁻¹). Calculate nuclear energy released E = mc² (in J).",
        ms: "[Kertas 2 Q7(b)(ii)] Cacat jisim ialah 0.198264 u (1 u = 1.66 × 10⁻²⁷ kg, c = 3 × 10⁸ m s⁻¹). Hitung tenaga nuklear terhasil E = mc² (dalam J).",
      },
      options: [],
      correctKeywords: ["2.96", "2.962"],
      sampleAnswer: {
        en: "2.962 × 10⁻¹¹ J",
        ms: "2.962 × 10⁻¹¹ J",
      },
      explanation: {
        en: "m = 0.198264 × 1.66 × 10⁻²⁷ = 3.2912 × 10⁻²⁸ kg; E = mc² = 2.962 × 10⁻¹¹ J.",
        ms: "m = 3.2912 × 10⁻²⁸ kg; E = mc² = 2.962 × 10⁻¹¹ J.",
      },
    },
    {
      id: "phy-2021-k2-type-q8",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2021 K2 • Q8(b) (Typed)",
      question: {
        en: "[Kertas 2 Q8(b)] The refractive index of a ring's gemstone is 1.5. Calculate its critical angle (in degrees).",
        ms: "[Kertas 2 Q8(b)] Indeks biasan batu permata cincin ialah 1.5. Hitung sudut gentingnya (dalam darjah).",
      },
      options: [],
      correctKeywords: ["41.8", "41.81"],
      sampleAnswer: {
        en: "c = sin⁻¹(1 / 1.5) = 41.81°",
        ms: "c = sin⁻¹(1 / 1.5) = 41.81°",
      },
      explanation: {
        en: "n = 1 / sin c → sin c = 1 / 1.5 = 0.6667 → c = 41.81°.",
        ms: "n = 1 / sin c → c = 41.81°.",
      },
    },
    {
      id: "phy-2021-k2-draw-q5",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2021 K2 • Q5(e)(i) (Drawing)",
      question: {
        en: "[Kertas 2 Q5(e)(i)] Sketch sea wavefronts refracting as they approach a headland from deep water into shallow water, and draw arrows showing the direction of wave propagation.",
        ms: "[Kertas 2 Q5(e)(i)] Lukis muka gelombang air membias menghampiri tanjung dari air dalam ke air cetek, berserta anak panah arah perambatan gelombang.",
      },
      options: [],
      drawingChecklist: [
        { en: "Wavefronts bend to follow the shape of the headland/coastline", ms: "Muka gelombang membengkok mengikut bentuk tanjung/pantai" },
        { en: "Wavelength (spacing) becomes shorter near the shallow headland", ms: "Panjang gelombang menjadi lebih pendek di kawasan air cetek" },
        { en: "Propagation arrows drawn perpendicular to wavefronts converging on headland", ms: "Anak panah arah perambatan serenjang dengan muka gelombang dan menumpu ke tanjung" },
      ],
      sampleAnswer: {
        en: "Wavefronts bend around headland with shorter wavelength in shallow water; arrows converge perpendicularly onto headland.",
        ms: "Muka gelombang membengkok mengikut bentuk tanjung dengan jarak lebih rapat; anak panah menumpu ke tanjung.",
      },
      explanation: {
        en: "Waves slow down in shallow water near the headland, causing wavefronts to refract and energy to converge at the headland.",
        ms: "Gelombang menjadi perlahan di air cetek berhampiran tanjung, menyebabkan pembiasan dan penumpuan tenaga di tanjung.",
      },
    },
    {
      id: "phy-2021-k2-type-q10",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2021 K2 • Q10(b)(i) (Typed)",
      question: {
        en: "[Kertas 2 Q10(b)(i)] An electric cooker is rated 1000 W, 240 V. Calculate the resistance of its resistance wire (in Ω).",
        ms: "[Kertas 2 Q10(b)(i)] Sebuah dapur elektrik berlabel 1000 W, 240 V. Hitung rintangan dawai perintangnya (dalam Ω).",
      },
      options: [],
      correctKeywords: ["57.6"],
      sampleAnswer: {
        en: "R = V² / P = 240² / 1000 = 57.6 Ω",
        ms: "R = V² / P = 240² / 1000 = 57.6 Ω",
      },
      explanation: {
        en: "Using P = V²/R: R = 57600 / 1000 = 57.6 Ω.",
        ms: "Menggunakan P = V²/R: R = 57600 / 1000 = 57.6 Ω.",
      },
    },
  ];
}
