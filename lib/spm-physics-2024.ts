import type { QuizItem } from "@/components/spm-quiz-runner";

import type { LocalizedText } from "./i18n";
import type { SpmQuestion } from "./spm-data";

export type Paper2SubPart = {
  label: string; // e.g. "(a)(i)"
  prompt: LocalizedText;
  answer: LocalizedText;
  marks: number;
};

export type Paper2SectionQuestion = {
  id: string;
  section: "A" | "B" | "C";
  questionNumber: number;
  totalMarks: number;
  stem: LocalizedText;
  parts: Paper2SubPart[];
};

export const PHYSICS_2024_K1_QUESTIONS: SpmQuestion[] = [
  {
    id: "phy-2024-k1-1",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q1",
    question: {
      en: "A long jump athlete of mass 60 kg hits the sand with a speed of 10 m s⁻¹ and stops after 0.6 s. Which classification of Base quantity and Derived quantity is correct?",
      ms: "Seorang atlet lompat jauh berjisim 60 kg menghentam pasir dengan laju 10 m s⁻¹ dan berhenti selepas 0.6 s. Pengelasan kuantiti asas dan kuantiti terbitan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "Base: Mass, Speed | Derived: Time", ms: "Asas: Jisim, Laju | Terbitan: Masa" }, correct: false },
      { id: "b", text: { en: "Base: Mass | Derived: Speed, Time", ms: "Asas: Jisim | Terbitan: Laju, Masa" }, correct: false },
      { id: "c", text: { en: "Base: Mass, Time | Derived: Speed", ms: "Asas: Jisim, Masa | Terbitan: Laju" }, correct: true },
      { id: "d", text: { en: "Base: Speed | Derived: Mass, Time", ms: "Asas: Laju | Terbitan: Jisim, Masa" }, correct: false },
    ],
    explanation: {
      en: "There are 7 base quantities: Length, mass, time, thermodynamic temperature, electric current, luminous intensity, and amount of substance. Speed is derived (distance/time).",
      ms: "Terdapat 7 kuantiti asas: Panjang, jisim, masa, suhu termodinamik, arus elektrik, keamatan berluminositi dan kuantiti bahan.",
    },
  },
  {
    id: "phy-2024-k1-2",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q2",
    question: {
      en: "Which of the following situations involves impulsive force?",
      ms: "Antara yang berikut, situasi manakah yang melibatkan daya impuls?",
    },
    options: [
      { id: "a", text: { en: "Passengers are thrown backwards when a stationary bus suddenly moves forward", ms: "Penumpang terhumban ke belakang apabila bas pegun bergerak ke hadapan secara tiba-tiba" }, correct: false },
      { id: "b", text: { en: "The driver hit the airbag that inflated during the collision", ms: "Pemandu menghentam beg udara yang mengembang ketika perlanggaran" }, correct: true },
      { id: "c", text: { en: "Raindrops fall from a wet umbrella when rotated and stopped immediately", ms: "Titisan air hujan jatuh daripada payung basah apabila diputar dan diberhentikan serta-merta" }, correct: false },
      { id: "d", text: { en: "A coconut is falling from a coconut tree", ms: "Sebiji kelapa sedang gugur dari pokok kelapa" }, correct: false },
    ],
    explanation: {
      en: "Impulsive force is the rate of change of momentum in a collision or impact in a short period of time (airbag lengthens impact time to reduce impulsive force).",
      ms: "Daya impuls merupakan kadar perubahan momentum dalam perlanggaran atau hentaman dalam masa yang singkat.",
    },
  },
  {
    id: "phy-2024-k1-3",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q3",
    question: {
      en: "For a simple pendulum oscillation T² = (4π²/g) L, which graph of T² against L is correct?",
      ms: "Bagi ayunan bandul ringkas T² = (4π²/g) L, ciri graf T² melawan L manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "Straight line starting from a positive L-intercept", ms: "Garis lurus bermula pada pintasan-L positif" }, correct: false },
      { id: "b", text: { en: "Straight line starting from a positive T²-intercept", ms: "Garis lurus bermula pada pintasan-T² positif" }, correct: false },
      { id: "c", text: { en: "Straight line passing through the origin (0, 0) with positive gradient", ms: "Garis lurus melalui asalan (0, 0) dengan kecerunan positif" }, correct: true },
      { id: "d", text: { en: "Horizontal flat line parallel to L-axis", ms: "Garis mengufuk selari dengan paksi-L" }, correct: false },
    ],
    explanation: {
      en: "Since T² = (4π²/g) L has zero y-intercept, T² is directly proportional to L (straight line through origin with gradient 4π²/g).",
      ms: "T² berkadar terus dengan L (garis lurus melalui asalan dengan kecerunan 4π²/g).",
    },
  },
  {
    id: "phy-2024-k1-4",
    type: "KBAT",
    yearTag: "SPM 2024 K1 • Q4",
    question: {
      en: "A ticker tape from a 50 Hz experiment (arrow pointing right, away from the 3.0 cm end) has 5 consecutive 1-tick intervals measuring 3.0 cm, 2.5 cm, 2.0 cm, 1.5 cm, and 1.0 cm from left to right. What is the final velocity?",
      ms: "Keratan pita detik 50 Hz (anak panah ke kanan) mempunyai 5 selang 1 detik berturutan: 3.0 cm, 2.5 cm, 2.0 cm, 1.5 cm, dan 1.0 cm dari kiri ke kanan. Berapakah halaju akhir gerakan itu?",
    },
    options: [
      { id: "a", text: { en: "50 cm s⁻¹", ms: "50 cm s⁻¹" }, correct: false },
      { id: "b", text: { en: "100 cm s⁻¹", ms: "100 cm s⁻¹" }, correct: false },
      { id: "c", text: { en: "125 cm s⁻¹", ms: "125 cm s⁻¹" }, correct: false },
      { id: "d", text: { en: "150 cm s⁻¹", ms: "150 cm s⁻¹" }, correct: true },
    ],
    explanation: {
      en: "Final velocity refers to the end of the tape at the tail of the motion arrow (3.0 cm). At 50 Hz, 1 tick = 0.02 s, so v = 3.0 cm / 0.02 s = 150 cm s⁻¹.",
      ms: "Halaju akhir merujuk kepada hujung pita di ekor anak panah arah gerakan (3.0 cm). v = 3.0 cm / 0.02 s = 150 cm s⁻¹.",
    },
  },
  {
    id: "phy-2024-k1-5",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q5",
    question: {
      en: "A ball hits a stationary can and both move separately after collision. Which statement is correct?",
      ms: "Sebiji bola menghentam sebuah tin dan kedua-duanya bergerak berasingan selepas perlanggaran. Pernyataan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "Total force before collision = Total force after collision", ms: "Jumlah daya sebelum perlanggaran = Jumlah daya selepas perlanggaran" }, correct: false },
      { id: "b", text: { en: "Total velocity before collision = Total velocity after collision", ms: "Jumlah halaju sebelum perlanggaran = Jumlah halaju selepas perlanggaran" }, correct: false },
      { id: "c", text: { en: "Total acceleration before collision = Total acceleration after collision", ms: "Jumlah pecutan sebelum perlanggaran = Jumlah pecutan selepas perlanggaran" }, correct: false },
      { id: "d", text: { en: "Total momentum before collision = Total momentum after collision", ms: "Jumlah momentum sebelum perlanggaran = Jumlah momentum selepas perlanggaran" }, correct: true },
    ],
    explanation: {
      en: "Principle of Conservation of Momentum states total momentum before collision equals total momentum after collision if no external force acts.",
      ms: "Prinsip Keabadian Momentum menyatakan jumlah momentum sebelum perlanggaran sama dengan selepas perlanggaran jika tiada daya luar bertindak.",
    },
  },
  {
    id: "phy-2024-k1-6",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q6",
    question: {
      en: "In a weightlifting event, which factor causes the barbell to be difficult to lift upwards?",
      ms: "Dalam acara angkat berat, faktor manakah yang menyebabkan barbel sukar diangkat ke atas?",
    },
    options: [
      { id: "a", text: { en: "Lifting force", ms: "Daya angkat" }, correct: false },
      { id: "b", text: { en: "Buoyant force", ms: "Daya apungan" }, correct: false },
      { id: "c", text: { en: "Gravitational force", ms: "Daya graviti" }, correct: true },
      { id: "d", text: { en: "Impulsive force", ms: "Daya impuls" }, correct: false },
    ],
    explanation: {
      en: "Gravitational force (weight of the barbell) acts downwards towards the centre of Earth.",
      ms: "Daya graviti ialah berat barbel yang bertindak ke arah pusat Bumi.",
    },
  },
  {
    id: "phy-2024-k1-7",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q7",
    question: {
      en: "Which statements are correct about the motion of free fall? (I: Uniform velocity, II: Experiences only gravitational force, III: Different masses fall with different accelerations in vacuum, IV: Experiences gravitational acceleration)",
      ms: "Pernyataan manakah yang betul tentang gerakan jatuh bebas? (I: Halaju seragam, II: Tidak mengalami daya selain daya graviti, III: Jisim berbeza jatuh dengan pecutan berbeza dalam vakum, IV: Mengalami pecutan graviti)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and III", ms: "I dan III" }, correct: false },
      { id: "c", text: { en: "II and IV", ms: "II dan IV" }, correct: true },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Free fall means only gravity acts (no air resistance/friction), accelerating all objects at g = 9.81 m s⁻² regardless of mass.",
      ms: "Gerakan jatuh bebas hanya dipengaruhi daya graviti dengan pecutan graviti g = 9.81 m s⁻² tanpa mengira jisim.",
    },
  },
  {
    id: "phy-2024-k1-8",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q8",
    question: {
      en: "Two satellites Y and Z of equal mass orbit Earth X. Satellite Z is further from X than satellite Y. Which statement is correct?",
      ms: "Dua buah satelit Y dan Z yang sama jisim mengorbit Bumi X. Kedudukan satelit Z lebih jauh berbanding satelit Y. Pernyataan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "The gravitational force of XY is greater than the gravitational force of XZ", ms: "Daya graviti XY lebih besar daripada daya graviti XZ" }, correct: true },
      { id: "b", text: { en: "The gravitational force of XY is smaller than the gravitational force of XZ", ms: "Daya graviti XY lebih kecil daripada daya graviti XZ" }, correct: false },
      { id: "c", text: { en: "The gravitational force of XY is equal to the gravitational force of XZ", ms: "Daya graviti XY sama dengan daya graviti XZ" }, correct: false },
    ],
    explanation: {
      en: "By Newton's Universal Law of Gravitation F = Gm₁m₂/r², force is inversely proportional to r². Smaller radius XY means stronger gravitational force.",
      ms: "Mengikut F = Gm₁m₂/r², daya graviti berkadar songsang dengan kuasa dua jarak r². Jarak XY lebih dekat maka daya graviti lebih besar.",
    },
  },
  {
    id: "phy-2024-k1-9",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q9",
    question: {
      en: "What will happen to a satellite when its linear speed becomes less than its intended linear speed?",
      ms: "Apakah yang terjadi kepada satelit apabila laju linear satelit menjadi kurang daripada laju linear yang sepatutnya?",
    },
    options: [
      { id: "a", text: { en: "Fall and crash immediately in a vertical line", ms: "Jatuh dan terhempas secara menegak ke Bumi" }, correct: false },
      { id: "b", text: { en: "Fall into a lower orbit and spiral down to the Earth", ms: "Jatuh ke orbit yang lebih rendah dan memusar jatuh ke Bumi" }, correct: true },
      { id: "c", text: { en: "Fall into a lower orbit and continue orbiting forever", ms: "Jatuh ke orbit lebih rendah dan terus mengorbit Bumi" }, correct: false },
      { id: "d", text: { en: "Move in a straight line into deep space", ms: "Bergerak dalam garis lurus ke angkasa lepas" }, correct: false },
    ],
    explanation: {
      en: "If linear speed drops below required orbital speed, the satellite drops to lower orbits and spirals inward until entering the atmosphere.",
      ms: "Jika laju linear kurang daripada yang sepatutnya, satelit akan jatuh ke orbit lebih rendah dan memusar mendekati Bumi.",
    },
  },
  {
    id: "phy-2024-k1-10",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q10",
    question: {
      en: "Boiling water is poured into an iron cup. Which statement is correct when thermal equilibrium is reached?",
      ms: "Air yang mendidih dituangkan ke dalam cawan besi. Pernyataan manakah yang betul apabila keseimbangan terma tercapai?",
    },
    options: [
      { id: "a", text: { en: "The water temperature keeps decreasing", ms: "Suhu air terus berkurang" }, correct: false },
      { id: "b", text: { en: "The temperature of the iron cup decreases", ms: "Suhu cawan besi berkurang" }, correct: false },
      { id: "c", text: { en: "The temperature of the iron cup and the temperature of the water are the same", ms: "Suhu cawan besi dan suhu air adalah sama" }, correct: true },
      { id: "d", text: { en: "Heat keeps flowing rapidly from iron cup to water", ms: "Haba terus mengalir pantas ke air" }, correct: false },
    ],
    explanation: {
      en: "At thermal equilibrium, both objects share the exact same temperature and net heat transfer between them is zero.",
      ms: "Pada keseimbangan terma, suhu kedua-dua objek menjadi sama dan pemindahan haba bersih adalah sifar.",
    },
  },
  {
    id: "phy-2024-k1-11",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q11",
    question: {
      en: "In a bathroom water heater, water temperature must change rapidly when adjusted. Which metal and specific heat capacity (J kg⁻¹ °C⁻¹) pair is most suitable for the heating element?",
      ms: "Dalam alat pemanas air, suhu air perlu berubah dengan cepat. Pasangan logam dan muatan haba tentu (J kg⁻¹ °C⁻¹) manakah paling sesuai sebagai elemen pemanas?",
    },
    options: [
      { id: "a", text: { en: "Copper (390)", ms: "Kuprum (390)" }, correct: false },
      { id: "b", text: { en: "Ferum / Iron (450)", ms: "Besi / Ferum (450)" }, correct: false },
      { id: "c", text: { en: "Nichrome (480)", ms: "Nikrom (480)" }, correct: true },
      { id: "d", text: { en: "Aluminium (900)", ms: "Aluminium (900)" }, correct: false },
    ],
    explanation: {
      en: "Nichrome is used for heating elements because it has low specific heat capacity, high electrical resistance, withstands high temperature, and low oxidation rate.",
      ms: "Nikrom mempunyai muatan haba tentu rendah, rintangan elektrik tinggi, tahan suhu tinggi dan kadar pengoksidaan rendah.",
    },
  },
  {
    id: "phy-2024-k1-12",
    type: "KBAT",
    yearTag: "SPM 2024 K1 • Q12",
    question: {
      en: "An air humidifier rated 36 V, 290 W converts 200 g of fragrance liquid completely into mist after 3 minutes. What is the specific latent heat of the fragrance liquid?",
      ms: "Alat pelembap udara 36 V, 290 W menukarkan 200 g cecair pewangi kepada kabus selepas 3 minit. Apakah nilai haba pendam tentu bagi cecair pewangi itu?",
    },
    options: [
      { id: "a", text: { en: "124 J g⁻¹", ms: "124 J g⁻¹" }, correct: false },
      { id: "b", text: { en: "163 J g⁻¹", ms: "163 J g⁻¹" }, correct: false },
      { id: "c", text: { en: "261 J g⁻¹", ms: "261 J g⁻¹" }, correct: true },
      { id: "d", text: { en: "322 J g⁻¹", ms: "322 J g⁻¹" }, correct: false },
    ],
    explanation: {
      en: "Pt = mℓ → 290 × (3 × 60) = 200 × ℓ → 52,200 = 200ℓ → ℓ = 261 J g⁻¹.",
      ms: "Pt = mℓ → 290 × 3 × 60 = 200 × ℓ → ℓ = 261 J g⁻¹.",
    },
  },
  {
    id: "phy-2024-k1-13",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q13",
    question: {
      en: "Two balloons have the same mass of gas: one inside a warm room and one in a snowy area (smaller volume). Which statement is correct?",
      ms: "Dua belon berjisim gas sama berada di dalam bilik panas dan di kawasan bersalji (isi padu lebih kecil). Pernyataan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "The higher the temperature, the higher the volume of gas", ms: "Semakin bertambah suhu, semakin bertambah isi padu gas" }, correct: true },
      { id: "b", text: { en: "The higher the temperature, the lower the volume of gas", ms: "Semakin bertambah suhu, semakin berkurang isi padu gas" }, correct: false },
      { id: "c", text: { en: "The higher the pressure, the higher the volume of gas", ms: "Semakin bertambah tekanan, semakin bertambah isi padu gas" }, correct: false },
      { id: "d", text: { en: "The higher the pressure, the volume of gas does not change", ms: "Semakin bertambah tekanan, isi padu gas tidak berubah" }, correct: false },
    ],
    explanation: {
      en: "Charles' Law: volume is directly proportional to absolute temperature for a fixed mass of gas at constant pressure.",
      ms: "Hukum Charles menyatakan isi padu berkadar terus dengan suhu mutlak pada tekanan malar.",
    },
  },
  {
    id: "phy-2024-k1-14",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q14",
    question: {
      en: "In 1940, the Tacoma Narrows suspension bridge collapsed due to strong winds causing the bridge to oscillate at maximum amplitude. Which phenomenon explains this?",
      ms: "Pada tahun 1940, Jambatan Gantung Tacoma Narrows runtuh akibat tiupan angin menyebabkan jambatan berayun pada amplitud maksimum. Fenomena manakah berkaitan?",
    },
    options: [
      { id: "a", text: { en: "Damping", ms: "Pelembapan" }, correct: false },
      { id: "b", text: { en: "Resonance", ms: "Resonans" }, correct: true },
      { id: "c", text: { en: "Diffraction", ms: "Pembelauan" }, correct: false },
      { id: "d", text: { en: "Interference", ms: "Interferens" }, correct: false },
    ],
    explanation: {
      en: "Resonance occurs when an external periodic force matches the natural frequency of an oscillating system, producing maximum amplitude.",
      ms: "Resonans berlaku apabila daya luar mempunyai frekuensi yang sama dengan frekuensi asli sistem dan menyebabkan amplitud maksimum.",
    },
  },
  {
    id: "phy-2024-k1-15",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q15",
    question: {
      en: "Two identical waves pass through two slits of different sizes. Which relationship is correct for wave diffraction?",
      ms: "Dua gelombang yang sama melalui dua celah penghadang berbeza saiz. Hubungan manakah betul bagi pembelauan gelombang?",
    },
    options: [
      { id: "a", text: { en: "As the size of the slit decreases, the energy carried decreases", ms: "Semakin berkurang saiz celah, semakin berkurang tenaga" }, correct: true },
      { id: "b", text: { en: "As the size of the slit increases, the amplitude increases", ms: "Semakin bertambah saiz celah, semakin bertambah amplitud" }, correct: false },
      { id: "c", text: { en: "As the size of the slit decreases, the velocity decreases", ms: "Semakin berkurang saiz celah, semakin berkurang halaju gelombang" }, correct: false },
      { id: "d", text: { en: "As the size of the slit increases, the wavelength increases", ms: "Semakin bertambah saiz celah, semakin bertambah panjang gelombang" }, correct: false },
    ],
    explanation: {
      en: "Smaller slit causes greater spreading of the wave, reducing its amplitude and therefore the energy carried.",
      ms: "Celah yang lebih kecil menyebabkan penyebaran gelombang lebih ketara, mengurangkan amplitud dan tenaga gelombang.",
    },
  },
  {
    id: "phy-2024-k1-16",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q16",
    question: {
      en: "In a water wave interference experiment (λ = ax/D), when the distance between two coherent sources 'a' increases, what happens to the distance between consecutive bright fringes 'x'?",
      ms: "Dalam eksperimen interferens gelombang (λ = ax/D), apabila jarak antara dua sumber koheren 'a' bertambah, apakah berlaku kepada jarak antara pinggir cerah berturutan 'X'?",
    },
    options: [
      { id: "a", text: { en: "a increases, X decreases", ms: "a bertambah, X berkurang" }, correct: true },
      { id: "b", text: { en: "a increases, X increases", ms: "a bertambah, X bertambah" }, correct: false },
      { id: "c", text: { en: "a decreases, X decreases", ms: "a berkurang, X berkurang" }, correct: false },
      { id: "d", text: { en: "a decreases, X unchanged", ms: "a berkurang, X tidak berubah" }, correct: false },
    ],
    explanation: {
      en: "From x = λD/a, source separation 'a' is inversely proportional to fringe separation 'x'. When 'a' increases, 'x' decreases.",
      ms: "Daripada λ = ax/D, a berkadar songsang dengan x. Apabila a bertambah, x berkurang.",
    },
  },
  {
    id: "phy-2024-k1-17",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q17",
    question: {
      en: "Which application uses infrared rays?",
      ms: "Antara berikut, aplikasi manakah berkaitan dengan sinaran inframerah?",
    },
    options: [
      { id: "a", text: { en: "Sterilisation", ms: "Pensterilan" }, correct: false },
      { id: "b", text: { en: "Remote control of television", ms: "Alat kawalan jauh televisyen" }, correct: true },
      { id: "c", text: { en: "Fake banknote detector machine", ms: "Alat pengesan wang kertas palsu" }, correct: false },
      { id: "d", text: { en: "Production of vitamin D in the body", ms: "Penghasilan vitamin D dalam badan" }, correct: false },
    ],
    explanation: {
      en: "Infrared rays are used in TV/DVD remote controls, night vision cameras, and heating; UV rays are for sterilisation, fake notes, and Vitamin D.",
      ms: "Sinaran inframerah digunakan dalam alat kawalan jauh TV, kamera inframerah dan ketuhar; sinar UV untuk pensterilan dan wang palsu.",
    },
  },
  {
    id: "phy-2024-k1-18",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q18",
    question: {
      en: "A coin in a glass of water appears shallower to an observer's eye in air. Which statement is correct?",
      ms: "Sekeping duit syiling di dalam gelas berisi air kelihatan lebih cetek oleh pemerhati di udara. Pernyataan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "Refractive index of air is higher than water", ms: "Indeks biasan udara lebih tinggi daripada air" }, correct: false },
      { id: "b", text: { en: "Speed of light in air is higher than speed of light in water", ms: "Laju cahaya dalam udara lebih tinggi daripada laju cahaya dalam air" }, correct: true },
      { id: "c", text: { en: "Optical density of air is higher than water", ms: "Ketumpatan optik udara lebih tinggi daripada air" }, correct: false },
      { id: "d", text: { en: "Wavelength of light in water is higher than in air", ms: "Panjang gelombang cahaya dalam air lebih tinggi daripada dalam udara" }, correct: false },
    ],
    explanation: {
      en: "Air has lower optical density and refractive index than water, so light speeds up and bends away from the normal when exiting water into air.",
      ms: "Udara berketumpatan optik lebih rendah, maka laju cahaya dalam udara lebih tinggi dan dibiaskan menjauhi normal.",
    },
  },
  {
    id: "phy-2024-k1-19",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q19",
    question: {
      en: "A light ray from a fish underwater strikes the water-air boundary at incident angle i = 50° (critical angle of water c = 48°). What happens to the ray?",
      ms: "Lintasan sinar cahaya dari seekor ikan di dalam air menuju ke permukaan air-udara pada sudut tuju i = 50° (sudut genting air c = 48°). Apakah berlaku kepada sinar itu?",
    },
    options: [
      { id: "a", text: { en: "Refracts straight out towards the normal into air", ms: "Dibiaskan mendekati normal ke udara" }, correct: false },
      { id: "b", text: { en: "Refracts along the 90° water surface", ms: "Dibiaskan sepanjang sempadan air-udara" }, correct: false },
      { id: "c", text: { en: "Refracts slightly downward into air", ms: "Dibiaskan sedikit ke bawah di udara" }, correct: false },
      { id: "d", text: { en: "Undergoes Total Internal Reflection back down into the water (Ray D)", ms: "Mengalami Pantulan Dalam Penuh kembali ke dalam air (Lintasan D)" }, correct: true },
    ],
    explanation: {
      en: "Light travels from denser water to less dense air with i (50°) > c (48°), so Total Internal Reflection occurs (Ray D).",
      ms: "Cahaya merambat dari air ke udara dengan i (50°) > c (48°), maka pantulan dalam penuh berlaku (Lintasan D).",
    },
  },
  {
    id: "phy-2024-k1-20",
    type: "KBAT",
    yearTag: "SPM 2024 K1 • Q20",
    question: {
      en: "An object is placed 16 cm in front of a convex lens of focal length f = 12 cm. What is the image distance v?",
      ms: "Suatu objek diletakkan 16 cm di hadapan kanta cembung dengan panjang fokus f = 12 cm. Apakah jarak imej v?",
    },
    options: [
      { id: "a", text: { en: "12 cm", ms: "12 cm" }, correct: false },
      { id: "b", text: { en: "16 cm", ms: "16 cm" }, correct: false },
      { id: "c", text: { en: "28 cm", ms: "28 cm" }, correct: false },
      { id: "d", text: { en: "48 cm", ms: "48 cm" }, correct: true },
    ],
    explanation: {
      en: "1/f = 1/u + 1/v → 1/12 = 1/16 + 1/v → 1/v = 1/12 - 1/16 = 4/192 = 1/48 → v = 48 cm.",
      ms: "1/f = 1/u + 1/v → 1/v = 1/12 - 1/16 = 1/48 → v = 48 cm.",
    },
  },
  {
    id: "phy-2024-k1-21",
    type: "KBAT",
    yearTag: "SPM 2024 K1 • Q21",
    question: {
      en: "A luggage of weight W = 50 N rests stationary on a travelator inclined at 30°. What is the frictional force Ff exerted by the luggage?",
      ms: "Sebuah beg pakaian berberat W = 50 N berada pegun di atas laluan bergerak bersudut 30°. Apakah daya geseran Ff pada satah condong itu?",
    },
    options: [
      { id: "a", text: { en: "23 N", ms: "23 N" }, correct: false },
      { id: "b", text: { en: "25 N", ms: "25 N" }, correct: true },
      { id: "c", text: { en: "29 N", ms: "29 N" }, correct: false },
      { id: "d", text: { en: "43 N", ms: "43 N" }, correct: false },
    ],
    explanation: {
      en: "Stationary luggage means forces along the slope are balanced: Ff = W sin 30° = 50 × 0.5 = 25 N.",
      ms: "Pegun bermaksud daya seimbang: Ff = Wx = 50 sin 30° = 25 N.",
    },
  },
  {
    id: "phy-2024-k1-22",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q22",
    question: {
      en: "Which device demonstrates the application of Hooke's Law?",
      ms: "Antara berikut, alat manakah menunjukkan aplikasi Hukum Hooke?",
    },
    options: [
      { id: "a", text: { en: "Rocket", ms: "Roket" }, correct: false },
      { id: "b", text: { en: "Bow and arrow", ms: "Busur dan panah" }, correct: true },
      { id: "c", text: { en: "Excavator", ms: "Jengkaut" }, correct: false },
      { id: "d", text: { en: "Hot air balloon", ms: "Belon udara panas" }, correct: false },
    ],
    explanation: {
      en: "A bow and arrow uses elastic potential energy stored in an elastic stretched string/limb obeying Hooke's Law.",
      ms: "Aplikasi Hukum Hooke ditunjukkan oleh objek yang mempunyai kekenyalan iaitu busur dan panah.",
    },
  },
  {
    id: "phy-2024-k1-23",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q23",
    question: {
      en: "Which feature will INCREASE the negative effect of inertia in a car?",
      ms: "Ciri manakah akan MENINGKATKAN kesan negatif oleh inersia di dalam kereta?",
    },
    options: [
      { id: "a", text: { en: "Using seat belt for passengers", ms: "Menggunakan tali pinggang untuk penumpang" }, correct: false },
      { id: "b", text: { en: "Installation of automatic air bag", ms: "Pemasangan beg udara automatik" }, correct: false },
      { id: "c", text: { en: "The dashboard is made of hard material", ms: "Papan pemuka diperbuat daripada bahan yang keras" }, correct: true },
      { id: "d", text: { en: "Seats equipped with headrest", ms: "Kerusi dilengkapi penyandar kepala" }, correct: false },
    ],
    explanation: {
      en: "During a head-on crash, inertia throws the driver forward; a hard dashboard creates a very short impact time and dangerously high impulsive force.",
      ms: "Papan pemuka keras menyebabkan hentaman dalam masa singkat lalu menghasilkan daya impuls tinggi yang mencederakan pemandu.",
    },
  },
  {
    id: "phy-2024-k1-24",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q24",
    question: {
      en: "On an aerofoil airplane wing, positions B, C, D are above the curved top surface and position A is below the flat bottom surface. Where is air pressure highest?",
      ms: "Pada sayap kapal terbang berbentuk aerofoil, kedudukan B, C, D di bahagian atas melengkung manakala A di bahagian bawah. Kedudukan manakah mengalami tekanan paling tinggi?",
    },
    options: [
      { id: "a", text: { en: "Position A (below the wing)", ms: "Kedudukan A (di bawah sayap)" }, correct: true },
      { id: "b", text: { en: "Position B (top leading edge)", ms: "Kedudukan B" }, correct: false },
      { id: "c", text: { en: "Position C (top middle)", ms: "Kedudukan C" }, correct: false },
      { id: "d", text: { en: "Position D (top trailing edge)", ms: "Kedudukan D" }, correct: false },
    ],
    explanation: {
      en: "By Bernoulli's principle, slower air below the wing (position A) produces higher pressure than fast-moving air above, generating upward lift.",
      ms: "Menurut prinsip Bernoulli, halaju udara rendah di bahagian bawah sayap (A) menghasilkan tekanan paling tinggi.",
    },
  },
  {
    id: "phy-2024-k1-25",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q25",
    question: {
      en: "A ping pong ball stays suspended in a filter funnel as water flows rapidly downward around it. Which principle explains this?",
      ms: "Sebiji bola ping pong tertarik ke arah aliran air yang keluar laju dari corong turas. Prinsip manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "Pascal's principle", ms: "Prinsip Pascal" }, correct: false },
      { id: "b", text: { en: "Archimedes' principle", ms: "Prinsip Archimedes" }, correct: false },
      { id: "c", text: { en: "Bernoulli's principle", ms: "Prinsip Bernoulli" }, correct: true },
      { id: "d", text: { en: "Principle of Conservation of Momentum", ms: "Prinsip Keabadian Momentum" }, correct: false },
    ],
    explanation: {
      en: "Fast water above the ball creates a low-pressure zone; higher atmospheric pressure below pushes the ball upwards (Bernoulli's principle).",
      ms: "Aliran air laju di atas bola menghasilkan tekanan rendah, manakala tekanan lebih tinggi di bawah menolak bola ke atas (Prinsip Bernoulli).",
    },
  },
  {
    id: "phy-2024-k1-26",
    type: "KBAT",
    yearTag: "SPM 2024 K1 • Q26",
    question: {
      en: "A candle flame stands between negatively charged metal plate P and positively charged metal plate Q. What happens to the flame spread when EHT power is turned on?",
      ms: "Api lilin berada di antara plat logam P (bercas negatif) dan plat logam Q (bercas positif). Apakah berlaku kepada saiz sebaran nyalaan lilin apabila bekalan kuasa V.L.T. dihidupkan?",
    },
    options: [
      { id: "a", text: { en: "Plate P: Small | Plate Q: Large", ms: "Plat P: Kecil | Plat Q: Besar" }, correct: false },
      { id: "b", text: { en: "Plate P: Large | Plate Q: Small", ms: "Plat P: Besar | Plat Q: Kecil" }, correct: true },
      { id: "c", text: { en: "Plate P: Same size | Plate Q: Same size", ms: "Plat P: Sama saiz | Plat Q: Sama saiz" }, correct: false },
    ],
    explanation: {
      en: "Positive ions have larger mass and size than negative ions/electrons, so a larger flame spread is attracted towards the negatively charged plate P.",
      ms: "Ion positif berjisim dan bersaiz lebih besar berbanding ion negatif, maka sebaran nyalaan lebih besar tertarik ke plat P bercas negatif.",
    },
  },
  {
    id: "phy-2024-k1-27",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q27",
    question: {
      en: "Four identical dry cells are connected in parallel. What happens to the effective internal resistance in the circuit?",
      ms: "Empat sel kering disambungkan secara selari. Apakah yang berlaku kepada rintangan dalam berkesan dalam litar tersebut?",
    },
    options: [
      { id: "a", text: { en: "Unchanged", ms: "Tidak berubah" }, correct: false },
      { id: "b", text: { en: "Increases", ms: "Bertambah" }, correct: false },
      { id: "c", text: { en: "Decreases", ms: "Berkurang" }, correct: true },
    ],
    explanation: {
      en: "Connecting dry cells in parallel reduces the effective internal resistance (1/r_eff = 1/r₁ + 1/r₂ + ...).",
      ms: "Sambungan sel kering secara selari dapat mengurangkan rintangan dalam berkesan.",
    },
  },
  {
    id: "phy-2024-k1-28",
    type: "KBAT",
    yearTag: "SPM 2024 K1 • Q28",
    question: {
      en: "An electric circuit has a battery of e.m.f. ε = 4.5 V connected to an 8 Ω resistor with ammeter reading 0.5 A. What is the internal resistance r of the battery?",
      ms: "Suatu litar elektrik mempunyai bateri d.g.e. ε = 4.5 V disambung kepada perintang 8 Ω dengan bacaan ammeter 0.5 A. Apakah rintangan dalam r bagi bateri itu?",
    },
    options: [
      { id: "a", text: { en: "0.56 Ω", ms: "0.56 Ω" }, correct: false },
      { id: "b", text: { en: "0.89 Ω", ms: "0.89 Ω" }, correct: false },
      { id: "c", text: { en: "1.00 Ω", ms: "1.00 Ω" }, correct: true },
      { id: "d", text: { en: "1.80 Ω", ms: "1.80 Ω" }, correct: false },
    ],
    explanation: {
      en: "E = IR + Ir → 4.5 = 0.5(8) + 0.5r → 4.5 = 4 + 0.5r → 0.5r = 0.5 → r = 1.00 Ω.",
      ms: "E = IR + Ir → 4.5 = 0.5(8) + 0.5r → 4.5 = 4 + 0.5r → r = 1 Ω.",
    },
  },
  {
    id: "phy-2024-k1-29",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q29",
    question: {
      en: "Electric Vehicles (E.V.) use a higher battery voltage (300–800 V) than hybrid cars. Why is high battery voltage advantageous?",
      ms: "Kereta elektrik (E.V.) menggunakan voltan bateri lebih tinggi (300–800 V) berbanding kereta hibrid. Pernyataan manakah betul tentang kelebihan voltan tinggi ini?",
    },
    options: [
      { id: "a", text: { en: "Can increase internal resistance in the battery", ms: "Dapat meningkatkan rintangan dalam bateri" }, correct: false },
      { id: "b", text: { en: "Battery takes longer time to charge", ms: "Masa untuk bateri dicas menjadi lebih lama" }, correct: false },
      { id: "c", text: { en: "Requires very large current during charging", ms: "Arus yang besar perlu digunakan semasa mengecas" }, correct: false },
      { id: "d", text: { en: "Can increase electric power to move the car efficiently", ms: "Dapat meningkatkan kuasa elektrik untuk menggerakkan kereta dengan efisien" }, correct: true },
    ],
    explanation: {
      en: "From P = VI, increasing voltage V boosts power without requiring excessive current I, reducing I²R heat loss in cables.",
      ms: "Berdasarkan P = VI, menaikkan voltan meningkatkan kuasa tanpa arus berlebihan, mengurangkan kehilangan tenaga haba I²R.",
    },
  },
  {
    id: "phy-2024-k1-30",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q30",
    question: {
      en: "Which change will increase the rotational force F in an electric motor?",
      ms: "Pernyataan manakah yang dapat menambahkan daya putaran F pada sebuah motor elektrik?",
    },
    options: [
      { id: "a", text: { en: "Reduces the number of turns of the coil", ms: "Mengurangkan bilangan lilitan gegelung" }, correct: false },
      { id: "b", text: { en: "Lowered the magnitude of the electric current", ms: "Merendahkan magnitud arus elektrik" }, correct: false },
      { id: "c", text: { en: "Reduces the resistance of the coil", ms: "Mengurangkan rintangan gegelung" }, correct: true },
      { id: "d", text: { en: "Reduces the strength of the magnetic field", ms: "Mengurangkan kekuatan medan magnet" }, correct: false },
    ],
    explanation: {
      en: "Lower coil resistance allows higher current to flow, increasing rotational force and motor speed.",
      ms: "Mengurangkan rintangan gegelung menyebabkan arus dalam gegelung bertambah lalu menambahkan daya putaran.",
    },
  },
  {
    id: "phy-2024-k1-31",
    type: "KBAT",
    yearTag: "SPM 2024 K1 • Q31",
    question: {
      en: "A 12 V battery drives a 6 Ω resistor in series with a parallel block containing a 2 Ω resistor, a 4 Ω resistor, and a closed (zero-resistance) switch. What is the ammeter reading when the switch is turned on?",
      ms: "Bateri 12 V disambung secara siri dengan perintang 6 Ω dan cabang selari yang mempunyai perintang 2 Ω, 4 Ω serta satu suis tertutup (tiada rintangan). Apakah bacaan ammeter apabila suis dihidupkan?",
    },
    options: [
      { id: "a", text: { en: "0.0 A", ms: "0.0 A" }, correct: false },
      { id: "b", text: { en: "1.2 A", ms: "1.2 A" }, correct: false },
      { id: "c", text: { en: "1.5 A", ms: "1.5 A" }, correct: false },
      { id: "d", text: { en: "2.0 A", ms: "2.0 A" }, correct: true },
    ],
    explanation: {
      en: "Current bypasses the 2 Ω and 4 Ω resistors through the zero-resistance closed switch (short circuit), leaving only 6 Ω. Thus I = 12 / 6 = 2.0 A.",
      ms: "Arus melalui suis yang tiada rintangan tanpa melalui perintang 2 Ω dan 4 Ω. Maka V = IR → 12 = I × 6 → I = 2.0 A.",
    },
  },
  {
    id: "phy-2024-k1-32",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q32",
    question: {
      en: "What is the physics concept used by an electric generator to produce electricity?",
      ms: "Apakah konsep yang digunakan oleh sebuah penjana elektrik untuk menghasilkan tenaga elektrik?",
    },
    options: [
      { id: "a", text: { en: "Electromagnet", ms: "Elektromagnet" }, correct: false },
      { id: "b", text: { en: "Electromotive force", ms: "Daya gerak elektrik" }, correct: false },
      { id: "c", text: { en: "Electromagnetic induction", ms: "Aruhan elektromagnet" }, correct: true },
      { id: "d", text: { en: "Force on current-carrying conductor", ms: "Daya ke atas konduktor pembawa arus" }, correct: false },
    ],
    explanation: {
      en: "Both DC and AC generators apply electromagnetic induction (cutting magnetic flux) to produce induced e.m.f.",
      ms: "Penjana arus terus dan penjana arus ulang-alik mengaplikasikan aruhan elektromagnet untuk menghasilkan d.g.e. aruhan.",
    },
  },
  {
    id: "phy-2024-k1-33",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q33",
    question: {
      en: "Which rule is used to determine the direction of deflection of cathode rays caused by a magnetic field in the Maltese cross tube?",
      ms: "Antara yang berikut, manakah digunakan untuk menentukan arah pesongan sinar katod oleh medan magnet dalam tiub palang Maltese?",
    },
    options: [
      { id: "a", text: { en: "Fleming's left-hand rule", ms: "Petua tangan kiri Fleming" }, correct: true },
      { id: "b", text: { en: "Fleming's right-hand rule", ms: "Petua tangan kanan Fleming" }, correct: false },
      { id: "c", text: { en: "Right hand grip rule", ms: "Petua genggaman tangan kanan" }, correct: false },
      { id: "d", text: { en: "Lenz's law", ms: "Hukum Lenz" }, correct: false },
    ],
    explanation: {
      en: "Fleming's left-hand rule determines the direction of magnetic force acting on moving charges (cathode ray beam).",
      ms: "Petua tangan kiri Fleming digunakan untuk menentukan arah daya pesongan sinar katod oleh medan magnet.",
    },
  },
  {
    id: "phy-2024-k1-34",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q34",
    question: {
      en: "An AC source is connected to a bridge rectifier of 4 diodes with a capacitor C connected in parallel to load resistor R. What waveform appears on the CRO screen?",
      ms: "Suatu bekalan AU disambung kepada rektifier jambatan 4 diod dengan kapasitor C disambung selari dengan beban R. Apakah bentuk isyarat output pada skrin OSK?",
    },
    options: [
      { id: "a", text: { en: "Full AC sine wave alternating positive and negative", ms: "Gelombang sinus penuh positif dan negatif" }, correct: false },
      { id: "b", text: { en: "Half-wave rectified pulses with gaps", ms: "Denyut rektifikasi separuh gelombang berselang jurang" }, correct: false },
      { id: "c", text: { en: "Half-wave smoothed ripple with wide gaps", ms: "Rektifikasi separuh gelombang diratakan" }, correct: false },
      { id: "d", text: { en: "Smoothed full-wave rectified DC output (continuous positive ripples)", ms: "Output rektifikasi gelombang penuh yang diratakan oleh kapasitor" }, correct: true },
    ],
    explanation: {
      en: "A bridge rectifier produces full-wave rectification, and the parallel capacitor C smooths the DC output ripples.",
      ms: "Rektifier jambatan menghasilkan rektifikasi gelombang penuh dan kapasitor C yang disambung selari meratakan arus output.",
    },
  },
  {
    id: "phy-2024-k1-35",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q35",
    question: {
      en: "In a transistor switching circuit, bulb L in the collector circuit lights up brightly when the switch is turned on. Which statement is correct?",
      ms: "Dalam litar bertransistor, mentol L pada litar pengumpul menyala terang apabila suis dihidupkan. Pernyataan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "The base voltage, V_BE exceeds the minimum voltage to turn on the transistor", ms: "Voltan tapak, V_BE melebihi voltan minimum untuk menghidupkan transistor" }, correct: true },
      { id: "b", text: { en: "Collector current Ic is controlled solely by emitter current", ms: "Arus pengumpul Ic dikawal oleh arus pengeluar" }, correct: false },
      { id: "c", text: { en: "Base resistance Rb is small to limit base current", ms: "Rintangan tapak Rb kecil untuk mengehadkan arus tapak" }, correct: false },
      { id: "d", text: { en: "Collector current Ic is lower than base current Ib", ms: "Arus pengumpul Ic lebih rendah daripada arus tapak Ib" }, correct: false },
    ],
    explanation: {
      en: "A small base current produces V_BE above the threshold (~0.7 V), switching on the much larger collector current Ic.",
      ms: "Arus tapak kecil menghasilkan V_BE melebihi nilai minimum supaya litar pengumpul dihidupkan.",
    },
  },
  {
    id: "phy-2024-k1-36",
    type: "KBAT",
    yearTag: "SPM 2024 K1 • Q36",
    question: {
      en: "A radioactive sample starts with an activity of 2000 counts/min at t = 0 and drops to 1000 counts/min at t = 8 days (half-life = 8 days). What is its activity after 8 days?",
      ms: "Lengkung reputan radioaktif bermula pada aktiviti 2000 bilangan/minit pada t = 0 dan mempunyai separuh hayat 8 hari. Apakah aktiviti nukleus radioaktif selepas 8 hari?",
    },
    options: [
      { id: "a", text: { en: "250", ms: "250" }, correct: false },
      { id: "b", text: { en: "500", ms: "500" }, correct: false },
      { id: "c", text: { en: "750", ms: "750" }, correct: false },
      { id: "d", text: { en: "1000", ms: "1000" }, correct: true },
    ],
    explanation: {
      en: "After 1 half-life (8 days), N = (1/2)¹ × 2000 = 1000.",
      ms: "Separuh hayat ialah 8 hari. Selepas 8 hari (n = 1), N = (1/2)¹ × 2000 = 1000.",
    },
  },
  {
    id: "phy-2024-k1-37",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q37",
    question: {
      en: "A nuclear reaction occurs in a nuclear reactor and must be controlled. Which statement accurately describes this reaction?",
      ms: "Suatu tindak balas nuklear berlaku dalam reaktor nuklear dan perlu dikawal. Pernyataan manakah menerangkan tindak balas tersebut?",
    },
    options: [
      { id: "a", text: { en: "Nuclear fission stops after one single split", ms: "Pembelahan nukleus berhenti selepas satu belahan" }, correct: false },
      { id: "b", text: { en: "Nuclear fusion produces heavier nuclei in the reactor", ms: "Pelakuran nukleus menghasilkan nukleus lebih berat dalam reaktor" }, correct: false },
      { id: "c", text: { en: "Nuclear fusion occurs continuously as a chain reaction", ms: "Pelakuran nukleus berlaku secara berterusan" }, correct: false },
      { id: "d", text: { en: "Nuclear fission reaction occurs continuously (chain reaction) and produces large amount of energy", ms: "Tindak balas pembelahan nukleus berlaku secara berterusan (tindak balas berantai) dan menghasilkan jumlah tenaga yang banyak" }, correct: true },
    ],
    explanation: {
      en: "Uranium-235 fission releases fast neutrons that bombard more U-235 nuclei in a continuous chain reaction inside the reactor.",
      ms: "Pembelahan nukleus U-235 membebaskan neutron yang membedil nukleus lain secara berterusan (tindak balas berantai).",
    },
  },
  {
    id: "phy-2024-k1-38",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q38",
    question: {
      en: "What is the function of the graphite core (moderator) in a nuclear reactor?",
      ms: "Apakah fungsi teras grafit dalam reaktor nuklear?",
    },
    options: [
      { id: "a", text: { en: "Removes heat from reaction", ms: "Mengeluarkan haba dari tindak balas" }, correct: false },
      { id: "b", text: { en: "Slows down the motion of fast neutrons", ms: "Memperlahankan gerakan neutron" }, correct: true },
      { id: "c", text: { en: "Absorbs excess secondary neutrons completely", ms: "Menyerap sebahagian neutron sekunder" }, correct: false },
      { id: "d", text: { en: "Increases rate of nuclear fusion", ms: "Meningkatkan kadar pelakuran" }, correct: false },
    ],
    explanation: {
      en: "The graphite moderator slows down fast neutrons so U-235 can capture them for fission (boron/cadmium control rods absorb excess neutrons).",
      ms: "Moderator grafit memperlahankan neutron pantas supaya pembelahan nukleus boleh berlaku.",
    },
  },
  {
    id: "phy-2024-k1-39",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q39",
    question: {
      en: "Which list arranges light colours in ASCENDING order of photon energy?",
      ms: "Cahaya manakah yang menunjukkan tenaga foton disusun secara MENAIK?",
    },
    options: [
      { id: "a", text: { en: "Blue, Green, Red", ms: "Biru, Hijau, Merah" }, correct: false },
      { id: "b", text: { en: "Blue, Red, Green", ms: "Biru, Merah, Hijau" }, correct: false },
      { id: "c", text: { en: "Red, Green, Blue", ms: "Merah, Hijau, Biru" }, correct: true },
      { id: "d", text: { en: "Red, Blue, Green", ms: "Merah, Biru, Hijau" }, correct: false },
    ],
    explanation: {
      en: "Photon energy E = hf is proportional to frequency f. Red has the lowest frequency/energy, followed by Green, then Blue (highest).",
      ms: "Tenaga foton berkadar terus dengan frekuensi cahaya: Merah paling rendah, diikuti Hijau dan Biru paling tinggi.",
    },
  },
  {
    id: "phy-2024-k1-40",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q40",
    question: {
      en: "Which statement correctly explains quantum theory?",
      ms: "Pernyataan manakah yang menerangkan teori kuantum dengan betul?",
    },
    options: [
      { id: "a", text: { en: "Intensity is always high for high frequency waves", ms: "Keamatan sinaran sentiasa tinggi bagi frekuensi tinggi" }, correct: false },
      { id: "b", text: { en: "Photon energy is directly proportional to the frequency of the light waves (E = hf)", ms: "Tenaga foton adalah berkadar terus dengan frekuensi gelombang cahaya (E = hf)" }, correct: true },
      { id: "c", text: { en: "Wave-particle duality is identical for all particles", ms: "Sifat kedualan gelombang-zarah sama bagi semua zarah" }, correct: false },
      { id: "d", text: { en: "Blackbody radiation is emitted in purely continuous non-quantised form", ms: "Gelombang elektromagnet jasad hitam sentiasa berterusan tanpa kuantum" }, correct: false },
    ],
    explanation: {
      en: "By Planck's quantum equation E = hf, photon energy E is directly proportional to frequency f.",
      ms: "Berdasarkan persamaan Planck E = hf, tenaga foton berkadar terus dengan frekuensi gelombang cahaya.",
    },
  },
];

export const PHYSICS_2024_K2_SECTIONS: Paper2SectionQuestion[] = [
  {
    id: "phy-2024-k2-q1",
    section: "A",
    questionNumber: 1,
    totalMarks: 4,
    stem: {
      en: "Diagrams 1.1 & 1.2 show two velocity-time graphs, and Diagram 1.3 shows travel data: Distance = 500 km, Time = 5 hours, Average velocity = 90 km h⁻¹.",
      ms: "Rajah 1.1 & 1.2 menunjukkan dua graf halaju melawan masa, dan Rajah 1.3 menunjukkan maklumat perjalanan: Jarak = 500 km, Masa = 5 jam, Halaju purata = 90 km j⁻¹.",
    },
    parts: [
      {
        label: "(a)(i)",
        prompt: {
          en: "State the relationship between velocity and time in Diagram 1.1 (decreasing curve).",
          ms: "Nyatakan hubungan antara halaju dengan masa bagi Rajah 1.1.",
        },
        answer: { en: "Inversely proportional", ms: "Berkadar songsang" },
        marks: 1,
      },
      {
        label: "(a)(ii)",
        prompt: {
          en: "State the relationship between velocity and time in Diagram 1.2 (straight line from origin).",
          ms: "Nyatakan hubungan antara halaju dengan masa bagi Rajah 1.2.",
        },
        answer: { en: "Linearly increases / Directly proportional", ms: "Bertambah secara linear" },
        marks: 1,
      },
      {
        label: "(b)",
        prompt: {
          en: "Based on Diagram 1.3, identify one scalar quantity and one vector quantity.",
          ms: "Berdasarkan Rajah 1.3, kenal pasti satu kuantiti skalar dan satu kuantiti vektor.",
        },
        answer: {
          en: "Scalar: Distance / Time • Vector: Average velocity",
          ms: "Kuantiti skalar: Jarak // Masa • Kuantiti vektor: Halaju purata",
        },
        marks: 2,
      },
    ],
  },
  {
    id: "phy-2024-k2-q2",
    section: "A",
    questionNumber: 2,
    totalMarks: 5,
    stem: {
      en: "A boy of weight W = 300 N slides down a rough inclined plane angled at 30° with constant velocity.",
      ms: "Seorang budak lelaki berberat W = 300 N menggelongsor menuruni satu satah condong kasar bersudut 30° dengan halaju malar.",
    },
    parts: [
      {
        label: "(a)",
        prompt: {
          en: "State the force F that opposes the boy's direction of motion.",
          ms: "Nyatakan daya F yang menentang arah gerakan budak lelaki itu.",
        },
        answer: {
          en: "Frictional force / Air resistance / Drag",
          ms: "Daya geseran // Rintangan udara // Seretan",
        },
        marks: 1,
      },
      {
        label: "(b)",
        prompt: {
          en: "Calculate the component of weight parallel to the inclined plane, Wx.",
          ms: "Hitung komponen berat yang selari dengan satah condong, Wx.",
        },
        answer: {
          en: "sin 30° = Wx / 300 → Wx = 300 sin 30° = 150 N",
          ms: "sin 30° = Wx / 300 → Wx = 300 sin 30° = 150 N",
        },
        marks: 2,
      },
      {
        label: "(c)(i)-(ii)",
        prompt: {
          en: "Relate F to Wx when sliding at constant velocity, and state the physics concept involved.",
          ms: "Nyatakan persamaan mengaitkan F dengan Wx dan konsep fizik terlibat.",
        },
        answer: {
          en: "F = Wx (or Wx - F = 0) • Concept: Forces in equilibrium / Zero resultant force",
          ms: "F = Wx (atau Wx - F = 0) • Konsep: Keseimbangan daya / Daya paduan sifar",
        },
        marks: 2,
      },
    ],
  },
  {
    id: "phy-2024-k2-q3",
    section: "A",
    questionNumber: 3,
    totalMarks: 6,
    stem: {
      en: "Radon-222 (²²²₈₆Rn) decays into Polonium-218 (²¹⁸₈₄Po) by emitting an alpha particle with mass defect 0.513 a.m.u. (1 a.m.u. = 1.66 × 10⁻²⁷ kg, c = 3 × 10⁸ m s⁻¹).",
      ms: "Radon-222 (²²²₈₆Rn) mereput menjadi Polonium-218 (²¹⁸₈₄Po) dengan memancarkan zarah alfa dan cacat jisim 0.513 u.j.a.",
    },
    parts: [
      {
        label: "(a)(i)-(ii)",
        prompt: {
          en: "Complete the decay equation and state why radioactive decay occurs.",
          ms: "Lengkapkan persamaan reputan dan nyatakan mengapa reputan berlaku.",
        },
        answer: {
          en: "⁴₂He (α) • Occurs because the nucleus is unstable / big mass nucleus",
          ms: "⁴₂He (α) • Berlaku kerana nukleus tidak stabil / berjisim besar",
        },
        marks: 2,
      },
      {
        label: "(b)(i)",
        prompt: {
          en: "Calculate the mass defect in kg.",
          ms: "Hitung cacat jisim dalam unit kg.",
        },
        answer: {
          en: "0.513 × 1.66 × 10⁻²⁷ = 8.5158 × 10⁻²⁸ kg",
          ms: "0.513 × 1.66 × 10⁻²⁷ = 8.5158 × 10⁻²⁸ kg",
        },
        marks: 1,
      },
      {
        label: "(b)(ii) & (c)",
        prompt: {
          en: "Calculate nuclear energy released (E = mc²) and state the physics concept involved.",
          ms: "Hitung tenaga nuklear yang dibebaskan dan nyatakan konsep fizik terlibat.",
        },
        answer: {
          en: "E = 8.5158 × 10⁻²⁸ × (3 × 10⁸)² = 7.6642 × 10⁻¹¹ J • Concept: Conservation of mass and energy",
          ms: "E = 7.6642 × 10⁻¹¹ J • Konsep: Keabadian jisim dan tenaga",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "phy-2024-k2-q4",
    section: "A",
    questionNumber: 4,
    totalMarks: 9,
    stem: {
      en: "A hydrometer of mass 0.028 kg floats in a salt solution of density 1020 kg m⁻³, which is later replaced by glycerine of density 1260 kg m⁻³.",
      ms: "Sebuah hidrometer berjisim 0.028 kg terapung dalam larutan garam berketumpatan 1020 kg m⁻³, kemudian digantikan dengan gliserin 1260 kg m⁻³.",
    },
    parts: [
      {
        label: "(a)",
        prompt: { en: "State the use of a hydrometer.", ms: "Nyatakan kegunaan hidrometer." },
        answer: { en: "To measure density of a liquid", ms: "Mengukur ketumpatan cecair" },
        marks: 1,
      },
      {
        label: "(b)(i)-(iii)",
        prompt: {
          en: "Calculate weight of hydrometer, buoyant force, and volume of salt solution displaced.",
          ms: "Hitung berat hidrometer, daya apungan dan isi padu larutan garam tersesar.",
        },
        answer: {
          en: "W = 0.028 × 9.81 = 0.2747 N • Buoyant force = Weight = 0.2747 N • V = 0.2747 / (1020 × 9.81) = 2.745 × 10⁻⁵ m³",
          ms: "W = 0.2747 N • Daya apungan = 0.2747 N • V = 2.745 × 10⁻⁵ m³",
        },
        marks: 5,
      },
      {
        label: "(c)(i)-(ii)",
        prompt: {
          en: "When replaced by denser glycerine, what happens to the submerged depth and why?",
          ms: "Apabila diganti gliserin lebih tumpat, apakah berlaku kepada kedalaman tenggelam dan jelaskan.",
        },
        answer: {
          en: "Decreases • Because buoyant force remains constant (= weight), higher density means smaller displaced volume needed.",
          ms: "Berkurang • Daya apungan tetap sama, ketumpatan gliserin lebih tinggi maka isi padu tersesar berkurang.",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "phy-2024-k2-q5",
    section: "A",
    questionNumber: 5,
    totalMarks: 9,
    stem: {
      en: "Two wheeled bar magnets roll down slopes of different heights into solenoids connected to milliammeters X and Y. Later, a 0.04 kg magnet accelerates at 0.05 m s⁻² with forward thrust 0.3 N.",
      ms: "Dua magnet bar beroda dilepaskan dari ketinggian berbeza memasuki solenoid. Kemudian magnet 0.04 kg bergerak dengan pecutan 0.05 m s⁻² dan daya tujah 0.3 N.",
    },
    parts: [
      {
        label: "(a)-(c)",
        prompt: {
          en: "State the physics concept, compare Diagram 4.2 vs 4.1, and deduce relationships.",
          ms: "Nyatakan konsep fizik, bandingkan Rajah 4.2 vs 4.1 dan deduksikan hubungan.",
        },
        answer: {
          en: "Electromagnetic induction / Cutting of flux • Diagram 4.2 > Diagram 4.1 for height, speed, and induced current • Greater height → higher speed → greater induced current.",
          ms: "Aruhan elektromagnet / Pemotongan fluks • Rajah 4.2 > Rajah 4.1 • Ketinggian tinggi → laju bertambah → arus aruhan bertambah.",
        },
        marks: 6,
      },
      {
        label: "(d)-(e)",
        prompt: {
          en: "Explain the repulsive force on the magnet and calculate Fp from T - Fp = ma.",
          ms: "Terangkan daya tolakan ke atas magnet dan hitung nilai Fp.",
        },
        answer: {
          en: "Induced current creates a like pole on the solenoid (Lenz's Law) • 0.3 - Fp = 0.04 × 0.05 → Fp = 0.298 N",
          ms: "Arus aruhan menghasilkan kutub yang sama pada solenoid • 0.3 - Fp = 0.04 × 0.05 → Fp = 0.298 N",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "phy-2024-k2-q6",
    section: "A",
    questionNumber: 6,
    totalMarks: 9,
    stem: {
      en: "Two identical dented ping pong balls are soaked in water at 45°C (Diagram 5.1) and 90°C (Diagram 5.2). Initial temperature is 28°C (301 K) and actual ball volume is 33.5 cm³.",
      ms: "Dua bola ping pong kemek serupa direndam dalam air 45°C dan 90°C. Suhu awal ialah 28°C (301 K) dan isi padu sebenar ialah 33.5 cm³.",
    },
    parts: [
      {
        label: "(a)-(d)",
        prompt: {
          en: "Explain why volume increases in hot water, compare diagrams, and identify the Gas Law.",
          ms: "Terangkan mengapa isi padu bertambah dalam air panas, bandingkan rajah dan nyatakan hukum fizik.",
        },
        answer: {
          en: "Kinetic energy of gas molecules increases → higher collision rate → volume expands • Charles' Law (V ∝ T at constant pressure/mass).",
          ms: "Tenaga kinetik molekul gas bertambah → isi padu mengembang • Hukum Charles (suhu bertambah, isi padu bertambah).",
        },
        marks: 7,
      },
      {
        label: "(e)",
        prompt: {
          en: "Calculate the dented ping pong ball volume before immersion (at 28°C).",
          ms: "Hitung isi padu bola ping pong kemek sebelum direndam (pada 28°C).",
        },
        answer: {
          en: "V₁ / 301 = 33.5 / 363 → V₁ = 27.78 cm³ (or 2.778 × 10⁻⁵ m³)",
          ms: "V₁ / 301 = 33.5 / 363 → V₁ = 27.78 cm³",
        },
        marks: 2,
      },
    ],
  },
  {
    id: "phy-2024-k2-q7",
    section: "A",
    questionNumber: 7,
    totalMarks: 9,
    stem: {
      en: "A filament wire has length 0.54 m, cross-sectional area 1.25 × 10⁻⁵ cm², and resistivity 5.6 × 10⁻⁸ Ω m. Table 2 compares bulbs J (30W, 49×10⁻⁸), K (40W, 100×10⁻⁸), and L (50W, 1.68×10⁻⁸).",
      ms: "Dawai filamen mempunyai panjang 0.54 m, luas keratan rentas 1.25 × 10⁻⁵ cm², dan kerintangan 5.6 × 10⁻⁸ Ω m.",
    },
    parts: [
      {
        label: "(a)-(b)",
        prompt: {
          en: "Define resistivity and calculate resistance R = ρl/A in SI units.",
          ms: "Nyatakan maksud kerintangan dan hitung rintangan dalam unit SI.",
        },
        answer: {
          en: "A measure of a conductor's ability to resist current flow • A = 1.25 × 10⁻⁹ m² → R = (5.6×10⁻⁸ × 0.54) / (1.25×10⁻⁹) = 24.192 Ω",
          ms: "Ukuran keupayaan konduktor menentang arus • R = 24.192 Ω",
        },
        marks: 4,
      },
      {
        label: "(c)-(d)",
        prompt: {
          en: "Choose suitable bulb power & filament resistivity for the brightest bulb and select J, K, or L.",
          ms: "Pilih ciri mentol paling terang dan nyatakan pilihan mentol J, K atau L.",
        },
        answer: {
          en: "High bulb power (more energy) + High resistivity (high resistance/heat) → Bulb K",
          ms: "Kuasa mentol tinggi + Kerintangan tinggi → Mentol K",
        },
        marks: 5,
      },
    ],
  },
  {
    id: "phy-2024-k2-q8",
    section: "A",
    questionNumber: 8,
    totalMarks: 9,
    stem: {
      en: "A weather satellite orbits Earth with orbital radius r = 4.237 × 10⁷ m (G = 6.67 × 10⁻¹¹, M = 5.97 × 10²⁴ kg).",
      ms: "Satelit kaji cuaca mengorbit Bumi dengan jejari orbit r = 4.237 × 10⁷ m.",
    },
    parts: [
      {
        label: "(a)-(b)",
        prompt: {
          en: "State the satellite type and calculate its linear speed v = √(GM/r).",
          ms: "Nyatakan jenis satelit dan hitung laju linear v = √(GM/r).",
        },
        answer: {
          en: "Non-geostationary • v = √((6.67×10⁻¹¹ × 5.97×10²⁴) / 4.237×10⁷) = 3065.64 m s⁻¹",
          ms: "Bukan geopegun • v = 3065.64 m s⁻¹",
        },
        marks: 3,
      },
      {
        label: "(c)(i)-(iii)",
        prompt: {
          en: "Suggest antenna size, energy source, and satellite mass with reasons.",
          ms: "Cadangkan saiz antena, sumber tenaga dan jisim satelit berserta sebab.",
        },
        answer: {
          en: "Big/wide antenna (collect more signals) • Solar/Nuclear (renewable/long-lasting) • Small/light mass (less launch energy, higher acceleration)",
          ms: "Antena besar/lebar (kumpul banyak isyarat) • Tenaga suria/nuklear (tahan lama) • Jisim kecil/ringan (kurang tenaga pelancaran)",
        },
        marks: 6,
      },
    ],
  },
  {
    id: "phy-2024-k2-q9",
    section: "B",
    questionNumber: 9,
    totalMarks: 20,
    stem: {
      en: "Coherent sources S₁ & S₂ (60 m apart) produce sea wave interference (λ = 34 m, distance D = 50 m, speed v = 20 m s⁻¹). Boats P (on antinode) and Q (on node) float in water. Table 3 lists wave breaker embankments K, L, M, N.",
      ms: "Dua sumber koheren S₁ & S₂ (a = 60 m) menghasilkan interferens gelombang (λ = 34 m, D = 50 m, v = 20 m s⁻¹). Bot P berayun kuat manakala bot Q tenang.",
    },
    parts: [
      {
        label: "(a)-(b)",
        prompt: {
          en: "Give an example of transverse wave and explain why boat P swings strongly while Q stays calm.",
          ms: "Berikan contoh gelombang melintang dan terangkan keadaan bot P dan Q.",
        },
        answer: {
          en: "Water/Light/EM wave • P is on antinode line (constructive interference, max amplitude); Q is on node line (destructive interference, zero amplitude).",
          ms: "Gelombang air/cahaya • Bot P di garis antinod (interferens membina, amplitud maksimum); Bot Q di garis nod (interferens memusnah, amplitud sifar).",
        },
        marks: 5,
      },
      {
        label: "(c)(i)-(ii)",
        prompt: {
          en: "Calculate closest distance between P and Q (x/2) and the wave frequency f.",
          ms: "Hitung jarak terdekat antara bot P dan Q serta frekuensi gelombang.",
        },
        answer: {
          en: "x = (34×50)/60 = 28.33 m → closest P-Q = 28.33/2 = 14.17 m • f = v/λ = 20/34 = 0.5882 Hz",
          ms: "Jarak terdekat = 14.17 m • f = 20/34 = 0.5882 Hz",
        },
        marks: 5,
      },
      {
        label: "(d) [10 marks]",
        prompt: {
          en: "Choose the most suitable wave breaker embankment (K, L, M, or N) and justify 4 characteristics.",
          ms: "Tentukan tambak pemecah ombak paling sesuai (K, L, M atau N) dan nyatakan 4 ciri berserta sebab.",
        },
        answer: {
          en: "Choose M: High embankment (withstands high waves), Narrow opening (more diffraction/less energy), Sloped shape (decreases depth & speed), Rough surface (reflects unevenly, absorbs energy).",
          ms: "Pilih M: Tambak tinggi, bukaan sempit (pembelauan ketara), bentuk bercerun (kurangkan kedalaman/laju), permukaan kasar (pantul pelbagai arah).",
        },
        marks: 10,
      },
    ],
  },
  {
    id: "phy-2024-k2-q10",
    section: "B",
    questionNumber: 10,
    totalMarks: 20,
    stem: {
      en: "A cathode ray tube accelerates electrons via 6000 V EHT power supply (e = 1.6×10⁻¹⁹ C, m = 9.11×10⁻³¹ kg). Table 4 compares CRTs P, Q, R, S for a heart rate monitor.",
      ms: "Tiub sinar katod memecutkan elektron menggunakan bekalan V.L.T. 6000 V. Jadual 4 membandingkan tiub P, Q, R dan S untuk mesin pemantau degupan jantung.",
    },
    parts: [
      {
        label: "(a)-(b)",
        prompt: {
          en: "State milliammeter function and calculate electron kinetic energy K = eV & max velocity v = √(2eV/m).",
          ms: "Nyatakan fungsi miliammeter dan hitung tenaga kinetik K serta halaju maksimum elektron.",
        },
        answer: {
          en: "Measures current • K = 1.6×10⁻¹⁹ × 6000 = 9.6×10⁻¹⁶ J • v = √(2×9.6×10⁻¹⁶ / 9.11×10⁻³¹) = 4.591 × 10⁷ m s⁻¹",
          ms: "Mengukur arus • K = 9.6×10⁻¹⁶ J • v = 4.591 × 10⁷ m s⁻¹",
        },
        marks: 6,
      },
      {
        label: "(c)-(d) [14 marks]",
        prompt: {
          en: "Explain thermionic emission, magnetic deflection, and choose the best CRT (P, Q, R, or S).",
          ms: "Terangkan pancaran termion, pesongan magnet dan pilih tiub sinar katod terbaik.",
        },
        answer: {
          en: "Cathode heated → high electron KE; magnetic field + Fleming's Left-Hand Rule deflects beam • Choose Q: High power supply X (more thermionic electrons), High Y (high velocity/energy), Has deflection plates, Vacuum (no air collisions).",
          ms: "Pilih Q: Bekalan kuasa X tinggi, bekalan kuasa Y tinggi, ada plat pemesongan dan keadaan vakum.",
        },
        marks: 14,
      },
    ],
  },
  {
    id: "phy-2024-k2-q11",
    section: "C",
    questionNumber: 11,
    totalMarks: 20,
    stem: {
      en: "Light enters Block S (n = 1.52) and Block T (n = 2.42) at incident angle i = 60°. Diagram 10.3 shows a coin underwater appearing shallower, and Diagram 10.4 shows an optical fibre endoscope.",
      ms: "Cahaya merambat dari udara (i = 60°) ke Blok S (n = 1.52) dan Blok T (n = 2.42). Rajah 10.3 menunjukkan duit syiling kelihatan cetek dan Rajah 10.4 menunjukkan gentian optik endoskop.",
    },
    parts: [
      {
        label: "(a)-(c)",
        prompt: {
          en: "Identify the light phenomenon, compare Blocks S & T, and deduce relationships.",
          ms: "Nyatakan fenomena cahaya, bandingkan Blok S & T serta deduksikan hubungan.",
        },
        answer: {
          en: "Refraction • Angle of refraction S > T; Optical density S < T; Light speed S > T • Higher n → higher optical density & lower light speed.",
          ms: "Pembiasan • Sudut biasan 10.1 > 10.2; Ketumpatan optik 10.1 < 10.2; Halaju 10.1 > 10.2.",
        },
        marks: 6,
      },
      {
        label: "(d)",
        prompt: {
          en: "Explain why the observer sees the coin closer to the water surface.",
          ms: "Terangkan mengapa pemerhati melihat duit syiling lebih dekat dengan permukaan air.",
        },
        answer: {
          en: "Light travels from denser water to less dense air → refracts away from normal → speed increases in air → virtual image forms at apparent depth above real coin.",
          ms: "Cahaya dari air ke udara dibiaskan menjauhi normal kerana laju cahaya dalam udara lebih tinggi, menghasilkan imej pada dalam ketara.",
        },
        marks: 4,
      },
      {
        label: "(e) [10 marks]",
        prompt: {
          en: "Recommend 5 specifications to improve the optical fibre endoscope for clearer imaging.",
          ms: "Cadangkan 5 spesifikasi gentian optik endoskop untuk menghasilkan imej lebih jelas.",
        },
        answer: {
          en: "High flexibility (bends easily), High inner core refractive index (small critical angle / TIR), High purity (no signal/energy loss), Glass/fibreglass core, Low cladding refractive index (TIR at inner core), Bundled form (carries more light/clearer image).",
          ms: "Kelenturan tinggi, indeks biasan teras dalam tinggi, ketulenan tinggi, kaca/gentian kaca, indeks biasan penyalut luar rendah, dan bentuk himpunan (lebih banyak cahaya/imej jelas).",
        },
        marks: 10,
      },
    ],
  },
];

export function getPhysics2024K2QuizItems(): QuizItem[] {
  return [
    {
      id: "phy-2024-k2-draw-q1",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2024 K2 • Q1 (Drawing)",
      question: {
        en: "[Kertas 2 Q1] Sketch the two Velocity-Time graphs: Diagram 1.1 (velocity inversely proportional to time) and Diagram 1.2 (velocity linearly increasing from origin).",
        ms: "[Kertas 2 Q1] Lukis dua graf Halaju-Masa: Rajah 1.1 (berkadar songsang) dan Rajah 1.2 (bertambah secara linear dari asalan).",
      },
      options: [],
      drawingChecklist: [
        { en: "Axes labelled clearly (Velocity / Halaju vs Time / Masa)", ms: "Paksi berlabel jelas (Halaju lawan Masa)" },
        { en: "Diagram 1.1: Smooth downward hyperbola curve (inversely proportional)", ms: "Rajah 1.1: Lengkung menurun licin (berkadar songsang)" },
        { en: "Diagram 1.2: Straight upward line starting from origin (0, 0)", ms: "Rajah 1.2: Garis lurus menaik dari asalan (0, 0)" },
      ],
      sampleAnswer: {
        en: "Diagram 1.1: Smooth downward curve; Diagram 1.2: Straight upward line from (0,0).",
        ms: "Rajah 1.1: Lengkung menurun; Rajah 1.2: Garis lurus menaik dari asalan.",
      },
      explanation: {
        en: "1 mark for Diagram 1.1 (Inversely proportional curve) + 1 mark for Diagram 1.2 (Linearly increasing line).",
        ms: "1 markah untuk lengkung berkadar songsang (Rajah 1.1) dan 1 markah untuk garis lurus linear (Rajah 1.2).",
      },
    },
    {
      id: "phy-2024-k2-type-q2",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2024 K2 • Q2 (Typed)",
      question: {
        en: "[Kertas 2 Q2(b)] A boy of weight W = 300 N slides down a 30° rough inclined plane. Type your calculation and final value for Wx (in N).",
        ms: "[Kertas 2 Q2(b)] Berat budak lelaki ialah W = 300 N di atas satah condong 30°. Taip jalan kira dan nilai komponen berat selari satah, Wx (dalam N).",
      },
      options: [],
      correctKeywords: ["150"],
      sampleAnswer: {
        en: "Wx = 300 sin 30° = 150 N",
        ms: "Wx = 300 sin 30° = 150 N",
      },
      explanation: {
        en: "1 mark for substitution (300 sin 30°) + 1 mark for correct answer with unit (150 N).",
        ms: "1 markah untuk gantian (300 sin 30°) dan 1 markah untuk jawapan dengan unit (150 N).",
      },
    },
    {
      id: "phy-2024-k2-type-q3",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2024 K2 • Q3 (Typed)",
      question: {
        en: "[Kertas 2 Q3(b)(ii)] Given mass defect = 8.5158 × 10⁻²⁸ kg and c = 3 × 10⁸ m s⁻¹, calculate the nuclear energy released E = mc² (in J).",
        ms: "[Kertas 2 Q3(b)(ii)] Diberi cacat jisim = 8.5158 × 10⁻²⁸ kg dan c = 3 × 10⁸ m s⁻¹. Hitung tenaga nuklear dibebaskan E = mc² (dalam J).",
      },
      options: [],
      correctKeywords: ["7.66", "7.664"],
      sampleAnswer: {
        en: "7.6642 × 10⁻¹¹ J",
        ms: "7.6642 × 10⁻¹¹ J",
      },
      explanation: {
        en: "E = 8.5158 × 10⁻²⁸ × (3 × 10⁸)² = 7.6642 × 10⁻¹¹ J (2 marks).",
        ms: "E = 8.5158 × 10⁻²⁸ × (3 × 10⁸)² = 7.6642 × 10⁻¹¹ J (2 markah).",
      },
    },
    {
      id: "phy-2024-k2-type-q4",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2024 K2 • Q4 (Typed)",
      question: {
        en: "[Kertas 2 Q4(b)(i)] A hydrometer has mass 0.028 kg (g = 9.81 m s⁻²). Type its weight W (in N).",
        ms: "[Kertas 2 Q4(b)(i)] Hidrometer berjisim 0.028 kg (g = 9.81 m s⁻²). Taip berat hidrometer W (dalam N).",
      },
      options: [],
      correctKeywords: ["0.274", "0.275", "0.2747"],
      sampleAnswer: {
        en: "W = 0.028 × 9.81 = 0.2747 N",
        ms: "W = 0.028 × 9.81 = 0.2747 N",
      },
      explanation: {
        en: "W = mg = 0.028 × 9.81 = 0.2747 N (or 0.275 N).",
        ms: "W = mg = 0.028 × 9.81 = 0.2747 N.",
      },
    },
    {
      id: "phy-2024-k2-type-q5",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2024 K2 • Q5(e) (Typed)",
      question: {
        en: "[Kertas 2 Q5(e)] A 0.04 kg magnet accelerates at 0.05 m s⁻² with thrust T = 0.3 N. Using T - Fp = ma, calculate repulsive force Fp (in N).",
        ms: "[Kertas 2 Q5(e)] Magnet 0.04 kg memecut 0.05 m s⁻² dengan daya tujah T = 0.3 N. Hitung daya tolakan Fp (dalam N).",
      },
      options: [],
      correctKeywords: ["0.298"],
      sampleAnswer: {
        en: "0.3 - Fp = 0.04 × 0.05 → Fp = 0.298 N",
        ms: "0.3 - Fp = 0.04 × 0.05 → Fp = 0.298 N",
      },
      explanation: {
        en: "0.3 - Fp = 0.002 → Fp = 0.298 N (2 marks).",
        ms: "0.3 - Fp = 0.002 → Fp = 0.298 N (2 markah).",
      },
    },
    {
      id: "phy-2024-k2-type-q6",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2024 K2 • Q6(e) (Typed)",
      question: {
        en: "[Kertas 2 Q6(e)] Using Charles' Law (V₁/301 = 33.5/363), calculate the volume V₁ (in cm³) of the dented ping pong ball at 28°C.",
        ms: "[Kertas 2 Q6(e)] Menggunakan Hukum Charles (V₁/301 = 33.5/363), hitung isi padu V₁ (dalam cm³) bola ping pong pada 28°C.",
      },
      options: [],
      correctKeywords: ["27.78", "27.8"],
      sampleAnswer: {
        en: "V₁ = 27.78 cm³",
        ms: "V₁ = 27.78 cm³",
      },
      explanation: {
        en: "Convert 28°C = 301 K and 90°C = 363 K. V₁ = (33.5 × 301) / 363 = 27.78 cm³.",
        ms: "V₁ = (33.5 × 301) / 363 = 27.78 cm³.",
      },
    },
    {
      id: "phy-2024-k2-type-q7",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2024 K2 • Q7(b) (Typed)",
      question: {
        en: "[Kertas 2 Q7(b)] Calculate resistance R = ρl/A where l = 0.54 m, A = 1.25 × 10⁻⁹ m², and ρ = 5.6 × 10⁻⁸ Ω m (give value in Ω).",
        ms: "[Kertas 2 Q7(b)] Hitung rintangan R = ρl/A apabila l = 0.54 m, A = 1.25 × 10⁻⁹ m², dan ρ = 5.6 × 10⁻⁸ Ω m (dalam Ω).",
      },
      options: [],
      correctKeywords: ["24.19", "24.2"],
      sampleAnswer: {
        en: "24.192 Ω",
        ms: "24.192 Ω",
      },
      explanation: {
        en: "R = (5.6 × 10⁻⁸ × 0.54) / (1.25 × 10⁻⁹) = 24.192 Ω.",
        ms: "R = (5.6 × 10⁻⁸ × 0.54) / (1.25 × 10⁻⁹) = 24.192 Ω.",
      },
    },
    {
      id: "phy-2024-k2-draw-q11",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2024 K2 • Q11 (Drawing)",
      question: {
        en: "[Kertas 2 Q11(d)-(e)] Draw the ray diagram showing light travelling from the coin underwater into the observer's eye in air (bending away from normal) AND total internal reflection inside an optical fibre core.",
        ms: "[Kertas 2 Q11(d)-(e)] Lukis rajah sinar cahaya dari duit syiling di dalam air ke mata pemerhati di udara (menjauhi normal) DAN pantulan dalam penuh dalam gentian optik.",
      },
      options: [],
      drawingChecklist: [
        { en: "Normal line perpendicular to water-air surface with ray bending AWAY from normal", ms: "Garis normal serenjang dengan permukaan air-udara dan sinar membias MENJAUHI normal" },
        { en: "Arrowheads shown on rays travelling from coin to eye", ms: "Anak panah arah sinar ditunjukkan dari syiling ke mata" },
        { en: "Optical fibre shows ray undergoing repeated Total Internal Reflection inside core (i > c)", ms: "Gentian optik menunjukkan sinar memantul dalam penuh berulang kali dalam teras" },
      ],
      sampleAnswer: {
        en: "Ray refracts away from normal at water-air boundary; inside fibre, ray reflects totally inside high-n core.",
        ms: "Sinar membias menjauhi normal di sempadan air-udara; di dalam gentian optik, sinar mengalami pantulan dalam penuh.",
      },
      explanation: {
        en: "Light speeds up in air (refracts away from normal → apparent depth). In optical fibre, high-n inner core and low-n outer cladding keep light trapped via TIR.",
        ms: "Cahaya dibiaskan menjauhi normal menghasilkan dalam ketara. Teras dalam berindeks biasan tinggi memantulkan cahaya sepenuhnya.",
      },
    },
  ];
}

