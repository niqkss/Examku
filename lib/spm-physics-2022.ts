import type { QuizItem } from "@/components/spm-quiz-runner";

import type { SpmQuestion } from "./spm-data";
import type { Paper2SectionQuestion } from "./spm-physics-2024";

export const PHYSICS_2022_K1_QUESTIONS: SpmQuestion[] = [
  {
    id: "phy-2022-k1-1",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q1",
    question: {
      en: "A soup label reads: 'Total 55.2 g, add 150 cm³ of 80°C hot water, ready in 3 minutes, 9 kJ energy'. Which basic quantities (I: Mass, II: Time, III: Temperature, IV: Length) are stated in the label?",
      ms: "Label kotak makanan menyatakan: 'Jumlah 55.2 g, tambah 150 cm³ air panas 80°C, siap dalam 3 minit, 9 kJ tenaga'. Antara kuantiti asas berikut (I: Jisim, II: Masa, III: Suhu, IV: Panjang), manakah dinyatakan?",
    },
    options: [
      { id: "a", text: { en: "I only", ms: "I sahaja" }, correct: false },
      { id: "b", text: { en: "I and III", ms: "I dan III" }, correct: false },
      { id: "c", text: { en: "I, II and III", ms: "I, II dan III" }, correct: true },
      { id: "d", text: { en: "I, II, III and IV", ms: "I, II, III dan IV" }, correct: false },
    ],
    explanation: {
      en: "55.2 g (mass), 3 minutes (time), and 80°C (temperature) are base quantities. 150 cm³ (volume) and 9 kJ (energy) are derived quantities; length is not stated.",
      ms: "55.2 g (jisim), 3 minit (masa) dan 80°C (suhu) ialah kuantiti asas. Isi padu dan tenaga ialah kuantiti terbitan.",
    },
  },
  {
    id: "phy-2022-k1-2",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q2",
    question: {
      en: "A graph of P against V shows a smooth downward-sloping hyperbola approaching both axes without touching them. Which relationship is correct?",
      ms: "Graf P melawan V menunjukkan lengkung hiperbola menurun yang tidak menyentuh paksi. Hubungan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "P decreases linearly with V", ms: "P berkurang secara linear dengan V" }, correct: false },
      { id: "b", text: { en: "V increases linearly with P", ms: "V bertambah secara linear dengan P" }, correct: false },
      { id: "c", text: { en: "P is inversely proportional to V", ms: "P berkadar songsang dengan V" }, correct: true },
      { id: "d", text: { en: "P is directly proportional to V", ms: "P berkadar langsung dengan V" }, correct: false },
    ],
    explanation: {
      en: "A rectangular hyperbola where P decreases as V increases (PV = constant) shows that P is inversely proportional to V.",
      ms: "Lengkung hiperbola (PV = malar) menunjukkan P berkadar songsang dengan V.",
    },
  },
  {
    id: "phy-2022-k1-3",
    type: "KBAT",
    yearTag: "SPM 2022 K1 • Q3",
    question: {
      en: "Ahmad takes 1 hour to cycle from P to Q (8 km north) and then Q to R (6 km east). What is the velocity of Ahmad cycling from P to R?",
      ms: "Ahmad mengambil masa 1 jam untuk berbasikal dari P ke Q (8 km utara) dan Q ke R (6 km timur). Berapakah halaju Ahmad dari P ke R?",
    },
    options: [
      { id: "a", text: { en: "1.67 m s⁻¹", ms: "1.67 m s⁻¹" }, correct: false },
      { id: "b", text: { en: "2.22 m s⁻¹", ms: "2.22 m s⁻¹" }, correct: false },
      { id: "c", text: { en: "2.78 m s⁻¹", ms: "2.78 m s⁻¹" }, correct: true },
      { id: "d", text: { en: "3.89 m s⁻¹", ms: "3.89 m s⁻¹" }, correct: false },
    ],
    explanation: {
      en: "Displacement s = √(8² + 6²) = 10 km = 10 000 m. Time t = 3600 s. Velocity = 10 000 / 3600 = 2.78 m s⁻¹.",
      ms: "Sesaran s = √(8² + 6²) = 10 km = 10 000 m. Halaju = 10 000 / 3600 = 2.78 m s⁻¹.",
    },
  },
  {
    id: "phy-2022-k1-4",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q4",
    question: {
      en: "A displacement-time graph shows segment OP as a straight line sloping upwards from the origin and segment PQ as a horizontal flat line. Which pair describes the motion?",
      ms: "Graf sesaran-masa menunjukkan OP sebagai garis lurus menaik dari asalan dan PQ sebagai garis mendatar. Pasangan manakah betul tentang gerakan objek itu?",
    },
    options: [
      { id: "a", text: { en: "OP: Velocity increases | PQ: Zero velocity", ms: "OP: Halaju bertambah | PQ: Halaju sifar" }, correct: false },
      { id: "b", text: { en: "OP: Velocity increases | PQ: Uniform velocity", ms: "OP: Halaju bertambah | PQ: Halaju seragam" }, correct: false },
      { id: "c", text: { en: "OP: Uniform velocity | PQ: Zero velocity", ms: "OP: Halaju seragam | PQ: Halaju sifar" }, correct: true },
      { id: "d", text: { en: "OP: Zero velocity | PQ: Uniform velocity", ms: "OP: Halaju sifar | PQ: Halaju seragam" }, correct: false },
    ],
    explanation: {
      en: "Constant positive gradient in OP indicates uniform velocity; zero gradient (horizontal line) in PQ indicates zero velocity (stationary).",
      ms: "Kecerunan malar pada OP menunjukkan halaju seragam; kecerunan sifar pada PQ menunjukkan halaju sifar.",
    },
  },
  {
    id: "phy-2022-k1-5",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q5",
    question: {
      en: "Steel springs X and Y have the same initial length and wire material, but X has a wider coil diameter than Y. Which statement is correct when a 100 g load is hung on each spring?",
      ms: "Spring keluli X dan Y mempunyai panjang asal sama tetapi spring X mempunyai diameter gegelung lebih besar berbanding spring Y. Pernyataan manakah betul apabila beban 100 g digantung pada setiap spring?",
    },
    options: [
      { id: "a", text: { en: "Extension of steel spring X is the biggest", ms: "Pemanjangan spring keluli X paling besar" }, correct: true },
      { id: "b", text: { en: "Steel spring X constant is the biggest", ms: "Pemalar spring keluli X paling besar" }, correct: false },
      { id: "c", text: { en: "Extension of steel spring Y is the biggest", ms: "Pemanjangan spring keluli Y paling besar" }, correct: false },
      { id: "d", text: { en: "Steel spring X constant = steel spring Y constant", ms: "Pemalar spring keluli X = pemalar spring keluli Y" }, correct: false },
    ],
    explanation: {
      en: "A spring with a larger coil diameter is less stiff (smaller spring constant k), so spring X extends more under the same 100 g load.",
      ms: "Spring berdiameter gegelung lebih besar kurang keras (pemalar spring lebih kecil), maka pemanjangan spring X lebih besar.",
    },
  },
  {
    id: "phy-2022-k1-6",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q6",
    question: {
      en: "Which statement is correct about hot gas emission through a rocket exhaust as the rocket accelerates upwards?",
      ms: "Antara pernyataan berikut, yang manakah betul tentang pelepasan gas panas melalui ekzos roket semasa roket memecut ke atas?",
    },
    options: [
      { id: "a", text: { en: "The reduction in fuel mass due to combustion causes the upward acceleration of the rocket to increase", ms: "Pengurangan jisim bahan api akibat pembakaran menyebabkan pecutan roket ke atas bertambah" }, correct: true },
      { id: "b", text: { en: "The total momentum in the system is zero", ms: "Jumlah momentum dalam sistem adalah sifar" }, correct: false },
      { id: "c", text: { en: "The energy from burning fuel causes the thrust force to increase", ms: "Tenaga daripada pembakaran bahan api menyebabkan daya tujah bertambah" }, correct: false },
      { id: "d", text: { en: "The upward acceleration equals the gravitational acceleration", ms: "Pecutan roket ke atas sama dengan pecutan graviti" }, correct: false },
    ],
    explanation: {
      en: "As fuel burns and is expelled, the total mass of the rocket decreases while thrust continues, increasing upward acceleration (a = F_net/m).",
      ms: "Apabila bahan api terbakar, jisim roket berkurang sementara daya tujah bertindak, menyebabkan pecutan roket ke atas bertambah.",
    },
  },
  {
    id: "phy-2022-k1-7",
    type: "KBAT",
    yearTag: "SPM 2022 K1 • Q7",
    question: {
      en: "A ball of mass 0.02 kg hits a wall at 10 m s⁻¹ (to the left) and rebounds at 5 m s⁻¹ (to the right). What is the change in momentum of the ball (taking rebound direction as positive)?",
      ms: "Sebiji bola berjisim 0.02 kg menghentam dinding dengan laju 10 m s⁻¹ dan melantun semula pada 5 m s⁻¹ dalam arah bertentangan. Berapakah perubahan momentum bola itu?",
    },
    options: [
      { id: "a", text: { en: "−0.1 kg m s⁻¹", ms: "−0.1 kg m s⁻¹" }, correct: false },
      { id: "b", text: { en: "−0.2 kg m s⁻¹", ms: "−0.2 kg m s⁻¹" }, correct: false },
      { id: "c", text: { en: "0.1 kg m s⁻¹", ms: "0.1 kg m s⁻¹" }, correct: false },
      { id: "d", text: { en: "0.3 kg m s⁻¹", ms: "0.3 kg m s⁻¹" }, correct: true },
    ],
    explanation: {
      en: "Taking rebound direction as positive: u = −10 m s⁻¹, v = +5 m s⁻¹. Δp = m(v − u) = 0.02(5 − (−10)) = 0.02 × 15 = 0.3 kg m s⁻¹.",
      ms: "Mengambil arah lantunan sebagai positif: Δp = 0.02(5 − (−10)) = 0.3 kg m s⁻¹.",
    },
  },
  {
    id: "phy-2022-k1-8",
    type: "KBAT",
    yearTag: "SPM 2022 K1 • Q8",
    question: {
      en: "A stationary aeroplane on a runway takes off when its velocity reaches 100 m s⁻¹ at an acceleration of 4 m s⁻². What is its displacement before take-off?",
      ms: "Sebuah kapal terbang pegun di landasan berlepas apabila halajunya mencapai 100 m s⁻¹ pada pecutan 4 m s⁻². Berapakah sesaran kapal terbang itu sebelum berlepas?",
    },
    options: [
      { id: "a", text: { en: "400 m", ms: "400 m" }, correct: false },
      { id: "b", text: { en: "1250 m", ms: "1250 m" }, correct: true },
      { id: "c", text: { en: "2500 m", ms: "2500 m" }, correct: false },
      { id: "d", text: { en: "5000 m", ms: "5000 m" }, correct: false },
    ],
    explanation: {
      en: "From v² = u² + 2as with u = 0: 100² = 2(4)s → s = 10 000 / 8 = 1250 m.",
      ms: "Daripada v² = u² + 2as: 100² = 2(4)s → s = 1250 m.",
    },
  },
  {
    id: "phy-2022-k1-9",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q9",
    question: {
      en: "A satellite orbits the Earth to capture surface images. What keeps the satellite in its orbit?",
      ms: "Sebuah satelit mengorbit Bumi untuk pengimejan muka Bumi. Apakah yang menyebabkan satelit itu tetap berada dalam orbitnya?",
    },
    options: [
      { id: "a", text: { en: "Gravitational force between Earth and satellite is greater than centripetal force", ms: "Daya graviti lebih besar daripada daya memusat" }, correct: false },
      { id: "b", text: { en: "Gravitational force between Earth and satellite is less than centripetal force", ms: "Daya graviti kurang daripada daya memusat" }, correct: false },
      { id: "c", text: { en: "The gravitational force between the Earth and the satellite is the same as the centripetal force of the satellite", ms: "Daya graviti antara Bumi dengan satelit sama dengan daya memusat satelit" }, correct: true },
    ],
    explanation: {
      en: "Gravitational attraction provides the exact centripetal force needed to keep the satellite in circular orbit (GMm/r² = mv²/r).",
      ms: "Daya tarikan graviti bertindak sebagai daya memusat yang mengekalkan satelit dalam orbit.",
    },
  },
  {
    id: "phy-2022-k1-10",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q10",
    question: {
      en: "Which of the following is a characteristic of Geostationary satellites?",
      ms: "Antara yang berikut, yang manakah ciri-ciri satelit Geopegun?",
    },
    options: [
      { id: "a", text: { en: "Orbital period is longer than Earth's rotation period", ms: "Tempoh orbit lebih lama daripada tempoh putaran Bumi" }, correct: false },
      { id: "b", text: { en: "Position of orbit depends on size and function of satellite", ms: "Kedudukan orbit bergantung kepada saiz dan fungsi satelit" }, correct: false },
      { id: "c", text: { en: "Stationary position along the Equator", ms: "Kedudukan pegun sepanjang garisan Khatulistiwa" }, correct: false },
      { id: "d", text: { en: "Orbital period is the same as the period of rotation of the Earth", ms: "Tempoh orbit sama dengan tempoh putaran Bumi" }, correct: true },
    ],
    explanation: {
      en: "A geostationary satellite orbits with a period of 24 hours, matching Earth's rotation period (while orbiting, not physically stationary).",
      ms: "Satelit geopegun mempunyai tempoh orbit 24 jam, sama dengan tempoh putaran Bumi.",
    },
  },
  {
    id: "phy-2022-k1-11",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q11",
    question: {
      en: "A thermometer is placed under a patient's tongue and after a while shows a steady reading of 37.8°C. Which statement is correct?",
      ms: "Sebuah termometer diletakkan di bawah lidah pesakit dan selepas beberapa ketika menunjukkan suhu tetap 37.8°C. Pernyataan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "Total heat transferred between patient and thermometer is the same", ms: "Jumlah haba dipindahkan antara pesakit dengan termometer adalah sama" }, correct: false },
      { id: "b", text: { en: "Net heat transfer between the patient and thermometer is zero", ms: "Pemindahan bersih haba antara pesakit dengan termometer adalah sifar" }, correct: true },
      { id: "c", text: { en: "The temperature of thermometer will decrease", ms: "Suhu termometer akan menurun" }, correct: false },
      { id: "d", text: { en: "The temperature of the patient will increase", ms: "Suhu pesakit akan meningkat" }, correct: false },
    ],
    explanation: {
      en: "When thermal equilibrium is reached at 37.8°C, the rate of heat transfer in both directions is equal, so net heat transfer is zero.",
      ms: "Pada keseimbangan terma, suhu kedua-duanya sama dan pemindahan haba bersih adalah sifar.",
    },
  },
  {
    id: "phy-2022-k1-12",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q12",
    question: {
      en: "Clothes ironed using a steam iron become smoother and neater quickly. Why?",
      ms: "Baju yang digosok menggunakan seterika wap lebih licin dan rapi. Antara pernyataan berikut, yang manakah betul?",
    },
    options: [
      { id: "a", text: { en: "Steam has a higher temperature", ms: "Stim mempunyai suhu yang lebih tinggi" }, correct: false },
      { id: "b", text: { en: "Steam has a higher specific latent heat of vaporisation", ms: "Stim mempunyai haba pendam tentu pengewapan yang tinggi" }, correct: true },
      { id: "c", text: { en: "Steam has a higher specific heat capacity", ms: "Stim mempunyai muatan haba tentu lebih besar" }, correct: false },
      { id: "d", text: { en: "Steam dissipates heat faster", ms: "Stim menghilangkan haba lebih cepat" }, correct: false },
    ],
    explanation: {
      en: "Steam releases a large amount of heat when it condenses onto the fabric because water has a high specific latent heat of vaporisation.",
      ms: "Stim membebaskan haba yang banyak apabila terkondensasi kerana haba pendam tentu pengewapan air yang tinggi.",
    },
  },
  {
    id: "phy-2022-k1-13",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q13",
    question: {
      en: "Which situation involves Charles' Law?",
      ms: "Situasi manakah yang melibatkan Hukum Charles?",
    },
    options: [
      { id: "a", text: { en: "A dented ping pong ball expands back to round shape when placed in hot water", ms: "Bola ping pong kemek kembali bulat apabila direndam dalam air panas" }, correct: true },
      { id: "b", text: { en: "Pushing the plunger of a sealed syringe", ms: "Menolak omboh picagari bertutup" }, correct: false },
      { id: "c", text: { en: "A hot air balloon rising in the sky", ms: "Belon udara panas naik ke udara" }, correct: false },
      { id: "d", text: { en: "A light bulb lighting up", ms: "Mentol menyala" }, correct: false },
    ],
    explanation: {
      en: "Charles' Law states that gas volume increases with temperature at constant pressure, causing air in the dented ping pong ball to expand in hot water.",
      ms: "Hukum Charles menyatakan isi padu gas bertambah apabila suhu bertambah pada tekanan tetap, menyebabkan bola ping pong kemek mengembang dalam air panas.",
    },
  },
  {
    id: "phy-2022-k1-14",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q14",
    question: {
      en: "A grandmother sits on a rocking chair whose swing gradually decreases and eventually stops. Which concept explains this?",
      ms: "Seorang nenek duduk di atas kerusi goyang. Ayunan kerusi goyang berkurang dan akhirnya berhenti. Konsep manakah menerangkan situasi tersebut?",
    },
    options: [
      { id: "a", text: { en: "Resonance", ms: "Resonans" }, correct: false },
      { id: "b", text: { en: "Damping", ms: "Pelembapan" }, correct: true },
      { id: "c", text: { en: "Reflection of waves", ms: "Pantulan gelombang" }, correct: false },
      { id: "d", text: { en: "Refraction of waves", ms: "Pembiasan gelombang" }, correct: false },
    ],
    explanation: {
      en: "Damping is the gradual reduction in amplitude of an oscillating system due to energy loss to friction and air resistance.",
      ms: "Pelembapan ialah pengurangan amplitud ayunan akibat kehilangan tenaga kepada geseran dan rintangan udara.",
    },
  },
  {
    id: "phy-2022-k1-15",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q15",
    question: {
      en: "Two identical glasses are filled with different volumes of water: 11(a) (full) stays still while 11(b) (nearly empty) moves slightly when the tablecloth is pulled quickly. Which statement explains this?",
      ms: "Dua gelas serupa diisi isi padu air berbeza: 11(a) (penuh) tidak bergerak manakala 11(b) (sedikit air) bergerak sedikit apabila alas meja disentap. Pernyataan manakah menerangkan situasi tersebut?",
    },
    options: [
      { id: "a", text: { en: "When mass of water decreases, inertia of glass increases", ms: "Apabila jisim air berkurang, inersia gelas bertambah" }, correct: false },
      { id: "b", text: { en: "When mass of water increases, inertia of glass increases", ms: "Apabila jisim air bertambah, inersia gelas bertambah" }, correct: true },
      { id: "c", text: { en: "When mass of water increases, inertia of glass decreases", ms: "Apabila jisim air bertambah, inersia gelas berkurang" }, correct: false },
      { id: "d", text: { en: "When mass of water decreases, net force decreases", ms: "Apabila jisim air berkurang, daya bersih berkurang" }, correct: false },
    ],
    explanation: {
      en: "Inertia is directly related to mass: a fuller glass has larger mass and greater inertia, resisting motion when the cloth is jerked.",
      ms: "Inersia bergantung pada jisim: jisim air lebih besar menghasilkan inersia yang lebih besar untuk kekal pegun.",
    },
  },
  {
    id: "phy-2022-k1-16",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q16",
    question: {
      en: "Diagram 12 shows two bungalows made from the same material under the same sun, where one bungalow is noticeably taller than the other. Which statement is correct?",
      ms: "Rajah 12 menunjukkan dua buah rumah banglo daripada bahan sama di bawah matahari dengan ketinggian berbeza. Antara berikut, pernyataan manakah betul?",
    },
    options: [
      { id: "a", text: { en: "The height of the house affects the temperature", ms: "Ketinggian rumah mempengaruhi suhu" }, correct: true },
      { id: "b", text: { en: "The temperature is affected by the intensity of sunlight", ms: "Suhu dipengaruhi oleh keamatan cahaya matahari" }, correct: false },
      { id: "c", text: { en: "The intensity of light is affected by the width of the house", ms: "Keamatan cahaya dipengaruhi oleh lebar rumah" }, correct: false },
      { id: "d", text: { en: "The width of the house affects the temperature", ms: "Lebar rumah mempengaruhi suhu" }, correct: false },
    ],
    explanation: {
      en: "A taller house allows hot air to rise higher by convection away from the living space, affecting the indoor temperature.",
      ms: "Ketinggian rumah mempengaruhi suhu dalaman kerana udara panas naik ke bahagian atas yang lebih tinggi melalui perolakan.",
    },
  },
  {
    id: "phy-2022-k1-17",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q17",
    question: {
      en: "A ship's bulbous bow produces calmer water conditions around the hull and reduces water drag. What is the function of the bulbous bow?",
      ms: "Luar busur 'bulbous' sebuah kapal menghasilkan keadaan air lebih tenang dan mengurangkan seretan air. Apakah fungsi busur 'bulbous'?",
    },
    options: [
      { id: "a", text: { en: "Produces water waves with destructive interference when the ship is moving", ms: "Menghasilkan gelombang air yang berinterferens memusnah apabila kapal sedang bergerak" }, correct: true },
      { id: "b", text: { en: "Functions as a wave breaker", ms: "Berfungsi sebagai pemecah ombak" }, correct: false },
      { id: "c", text: { en: "Acts as a ship stabilizer", ms: "Bertindak sebagai penstabil kapal" }, correct: false },
      { id: "d", text: { en: "Increases the buoyancy force", ms: "Meningkatkan daya apungan" }, correct: false },
    ],
    explanation: {
      en: "The bulbous bow generates bow waves out of phase with the hull waves, causing destructive interference that cancels waves and reduces drag.",
      ms: "Busur bulbous menghasilkan gelombang air yang berinterferens memusnah dengan gelombang badan kapal untuk mengurangkan seretan.",
    },
  },
  {
    id: "phy-2022-k1-18",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q18",
    question: {
      en: "Light rays are refracted by water inside a camping water-bottle lamp. Which quantities change (I: Speed, II: Frequency, III: Direction, IV: Wavelength)?",
      ms: "Sinar cahaya dibiaskan oleh air dalam lampu botol air. Kuantiti manakah berubah (I: Laju, II: Frekuensi, III: Arah, IV: Panjang gelombang)?",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and III", ms: "I dan III" }, correct: false },
      { id: "c", text: { en: "I, II and III", ms: "I, II dan III" }, correct: false },
      { id: "d", text: { en: "I, III and IV", ms: "I, III dan IV" }, correct: true },
    ],
    explanation: {
      en: "During refraction, wave speed, direction, and wavelength change, while frequency remains constant.",
      ms: "Semasa pembiasan, laju, arah dan panjang gelombang berubah manakala frekuensi kekal sama.",
    },
  },
  {
    id: "phy-2022-k1-19",
    type: "KBAT",
    yearTag: "SPM 2022 K1 • Q19",
    question: {
      en: "A light ray travels from a perspex block into air: angle of incidence inside perspex is 35.2° (54.8° to boundary) and the refracted ray makes 30° with the boundary in air (angle of refraction = 60°). What is the critical angle of perspex?",
      ms: "Satu sinar cahaya merambat keluar dari bongkah perspeks ke udara dengan sudut tuju 35.2° dan sinar biasan membentuk sudut 30° dengan sempadan (sudut biasan = 60°). Berapakah nilai sudut genting perspeks itu?",
    },
    options: [
      { id: "a", text: { en: "37.73°", ms: "37.73°" }, correct: false },
      { id: "b", text: { en: "41.73°", ms: "41.73°" }, correct: true },
      { id: "c", text: { en: "60.16°", ms: "60.16°" }, correct: false },
      { id: "d", text: { en: "70.66°", ms: "70.66°" }, correct: false },
    ],
    explanation: {
      en: "n = sin 60° / sin 35.2° = 1.502. Critical angle c = sin⁻¹(1/n) = sin⁻¹(sin 35.2° / sin 60°) = 41.73°.",
      ms: "n = sin 60° / sin 35.2° = 1.502. Sudut genting c = sin⁻¹(1/n) = 41.73°.",
    },
  },
  {
    id: "phy-2022-k1-20",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q20",
    question: {
      en: "In an image formation experiment using a convex lens (fixed object distance u > f), which change of variables causes an increase in image size?",
      ms: "Dalam eksperimen pembentukan imej oleh kanta cembung, perubahan pemboleh ubah manakah yang menyebabkan pertambahan saiz imej?",
    },
    options: [
      { id: "a", text: { en: "Lens diameter: No changes | Focal length, f: Increases", ms: "Diameter kanta: Tiada perubahan | Panjang fokus, f: Bertambah" }, correct: true },
      { id: "b", text: { en: "Lens diameter: Increases | Focal length, f: No changes", ms: "Diameter kanta: Bertambah | Panjang fokus, f: Tiada perubahan" }, correct: false },
      { id: "c", text: { en: "Lens diameter: No changes | Focal length, f: Decreases", ms: "Diameter kanta: Tiada perubahan | Panjang fokus, f: Berkurang" }, correct: false },
      { id: "d", text: { en: "Lens diameter: Decreases | Focal length, f: No changes", ms: "Diameter kanta: Berkurang | Panjang fokus, f: Tiada perubahan" }, correct: false },
    ],
    explanation: {
      en: "Magnification m = f / (u − f). Increasing focal length f increases image size, whereas lens diameter only affects image brightness.",
      ms: "Pembesaran m = f / (u − f). Menambah panjang fokus f membesarkan imej manakala diameter kanta hanya mempengaruhi kecerahan imej.",
    },
  },
  {
    id: "phy-2022-k1-21",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q21",
    question: {
      en: "An aeroplane flies in the air with Thrust force T, Drag force D, Lift force L, and Weight W. Which condition produces zero acceleration?",
      ms: "Sebuah kapal terbang terbang dengan daya tujah T, daya seret D, daya angkat L dan berat W. Pernyataan manakah menghasilkan pecutan sifar?",
    },
    options: [
      { id: "a", text: { en: "T < D and L < W", ms: "T < D dan L < W" }, correct: false },
      { id: "b", text: { en: "T > D and L = W", ms: "T > D dan L = W" }, correct: false },
      { id: "c", text: { en: "T = D and L > W", ms: "T = D dan L > W" }, correct: false },
      { id: "d", text: { en: "T = D and L = W", ms: "T = D dan L = W" }, correct: true },
    ],
    explanation: {
      en: "Zero acceleration means forces are in equilibrium: horizontal thrust equals drag (T = D) and vertical lift equals weight (L = W).",
      ms: "Pecutan sifar bermaksud daya dalam keseimbangan: T = D dan L = W.",
    },
  },
  {
    id: "phy-2022-k1-22",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q22",
    question: {
      en: "In a resolution-of-forces setup, a load of mass m hangs from two strings attached to two spring balances at angles θ₁ and θ₂. Which variable must be increased to increase the readings of both spring balances?",
      ms: "Dalam eksperimen leraian daya, beban berjisim m digantung pada dua tali dengan dua neraca spring pada sudut θ₁ dan θ₂. Pemboleh ubah manakah perlu ditambah untuk meningkatkan bacaan kedua-dua neraca spring?",
    },
    options: [
      { id: "a", text: { en: "Angle θ₁", ms: "Sudut θ₁" }, correct: false },
      { id: "b", text: { en: "Angle θ₂", ms: "Sudut θ₂" }, correct: false },
      { id: "c", text: { en: "Mass of load, m", ms: "Jisim beban, m" }, correct: true },
      { id: "d", text: { en: "Length of string POQ", ms: "Panjang tali POQ" }, correct: false },
    ],
    explanation: {
      en: "Increasing the mass of the load m increases its downward weight W = mg, which increases the tension reading in both spring balances.",
      ms: "Menambahkan jisim beban m meningkatkan berat W = mg, lalu meningkatkan bacaan tegangan pada kedua-dua neraca spring.",
    },
  },
  {
    id: "phy-2022-k1-23",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q23",
    question: {
      en: "Which object operates by obeying Hooke's Law?",
      ms: "Antara berikut, objek manakah yang mematuhi Hukum Hooke?",
    },
    options: [
      { id: "a", text: { en: "Slingshot", ms: "Lastik" }, correct: true },
      { id: "b", text: { en: "Hammer", ms: "Tukul" }, correct: false },
      { id: "c", text: { en: "Electric drill", ms: "Gerudi elektrik" }, correct: false },
      { id: "d", text: { en: "Plasticine", ms: "Plastisin" }, correct: false },
    ],
    explanation: {
      en: "A slingshot uses an elastic rubber band whose extension is proportional to the stretching force (obeys Hooke's Law within elastic limit).",
      ms: "Lastik menggunakan bahan kenyal yang mematuhi Hukum Hooke (pemanjangan berkadar terus dengan daya).",
    },
  },
  {
    id: "phy-2022-k1-24",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q24",
    question: {
      en: "Two climbers climb Mount Kinabalu: climber P is higher up near the summit and climber Q is lower down near the base. Compare the atmospheric pressure at P and Q.",
      ms: "Dua pendaki mendaki Gunung Kinabalu pada altitud tinggi P dan altitud rendah Q. Bandingkan tekanan atmosfera pada altitud P dan Q.",
    },
    options: [
      { id: "a", text: { en: "Atmospheric pressure at P is higher", ms: "Tekanan atmosfera di P lebih tinggi" }, correct: false },
      { id: "b", text: { en: "Atmospheric pressure at P is lower", ms: "Tekanan atmosfera di P lebih rendah" }, correct: true },
      { id: "c", text: { en: "Atmospheric pressure at Q is lower", ms: "Tekanan atmosfera di Q lebih rendah" }, correct: false },
      { id: "d", text: { en: "Atmospheric pressure at Q is zero", ms: "Tekanan atmosfera di Q adalah sifar" }, correct: false },
    ],
    explanation: {
      en: "Atmospheric pressure decreases with increasing altitude because air density and the weight of the air column above decrease.",
      ms: "Tekanan atmosfera berkurang apabila altitud meningkat, maka tekanan di P lebih rendah daripada di Q.",
    },
  },
  {
    id: "phy-2022-k1-25",
    type: "KBAT",
    yearTag: "SPM 2022 K1 • Q25",
    question: {
      en: "In a hydraulic system, force F acts downward on small piston Y to lift a 100 N load on large piston X (10:1 area ratio as shown in standard options). What is the force F required?",
      ms: "Dalam satu sistem hidraulik, daya F bertindak ke atas omboh kecil Y untuk mengangkat beban 100 N pada omboh besar X. Hitungkan daya F.",
    },
    options: [
      { id: "a", text: { en: "10 N", ms: "10 N" }, correct: true },
      { id: "b", text: { en: "500 N", ms: "500 N" }, correct: false },
      { id: "c", text: { en: "1000 N", ms: "1000 N" }, correct: false },
      { id: "d", text: { en: "100 000 N", ms: "100 000 N" }, correct: false },
    ],
    explanation: {
      en: "By Pascal's principle, F_small / A_small = F_large / A_large, so F on the small piston Y must be smaller than the 100 N load — making 10 N the only physically valid value.",
      ms: "Mengikut Prinsip Pascal, daya pada omboh kecil Y mestilah kurang daripada beban 100 N pada omboh besar X, maka F = 10 N.",
    },
  },
  {
    id: "phy-2022-k1-26",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q26",
    question: {
      en: "A ship sails on the sea with normal cargo in Diagram 21(a) and sinks deeper with heavier cargo in Diagram 21(b). Which statement is correct?",
      ms: "Rajah 21(a) menunjukkan kapal membawa muatan biasa dan Rajah 21(b) menunjukkan kapal sama membawa muatan lebih besar sehingga tenggelam lebih dalam. Pernyataan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "Weight of ship increases, buoyant force decreases", ms: "Berat kapal bertambah, daya apungan berkurang" }, correct: false },
      { id: "b", text: { en: "Volume of ship increases, weight of displaced water decreases", ms: "Isi padu kapal bertambah, berat air tersesar berkurang" }, correct: false },
      { id: "c", text: { en: "Weight of ship increases, weight of the displaced water increases", ms: "Berat kapal bertambah, berat air tersesar bertambah" }, correct: true },
      { id: "d", text: { en: "Volume of ship decreases, buoyant force increases", ms: "Isi padu kapal berkurang, daya apungan bertambah" }, correct: false },
    ],
    explanation: {
      en: "By Archimedes' principle for a floating ship, buoyant force = weight of displaced water = weight of ship. More load means greater weight and greater displaced water weight.",
      ms: "Mengikut Prinsip Archimedes, apabila berat kapal bertambah, ia menyesarkan lebih banyak air supaya berat air tersesar (daya apungan) turut bertambah.",
    },
  },
  {
    id: "phy-2022-k1-27",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q27",
    question: {
      en: "Passengers are prohibited from standing past the yellow line at a train station platform when an express train passes because it could pull them towards the train. Which principle explains this?",
      ms: "Penumpang dilarang berdiri di atas garisan kuning di stesen kereta api semasa kereta api lalu kerana boleh tertarik ke arah kereta api. Prinsip manakah menerangkan larangan tersebut?",
    },
    options: [
      { id: "a", text: { en: "Bernoulli's principle", ms: "Prinsip Bernoulli" }, correct: true },
      { id: "b", text: { en: "Pascal's principle", ms: "Prinsip Pascal" }, correct: false },
      { id: "c", text: { en: "Archimedes' principle", ms: "Prinsip Archimedes" }, correct: false },
      { id: "d", text: { en: "Principle of conservation of momentum", ms: "Prinsip keabadian momentum" }, correct: false },
    ],
    explanation: {
      en: "Fast-moving air between the moving train and passenger creates a low-pressure region; higher air pressure behind pushes the passenger toward the train (Bernoulli's principle).",
      ms: "Udara bergerak laju di antara kereta api dan penumpang menghasilkan tekanan rendah; tekanan udara lebih tinggi di belakang menolak penumpang ke hadapan.",
    },
  },
  {
    id: "phy-2022-k1-28",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q28",
    question: {
      en: "A graph of potential difference V against current I for an ohmic conductor is a straight line passing through the origin. How is resistance determined from this graph?",
      ms: "Graf V melawan I bagi satu konduktor adalah garis lurus melalui asalan. Kaedah manakah menentukan nilai rintangan?",
    },
    options: [
      { id: "a", text: { en: "Gradient", ms: "Kecerunan" }, correct: true },
      { id: "b", text: { en: "Interpolation line", ms: "Garis interpolasi" }, correct: false },
      { id: "c", text: { en: "V-intercept", ms: "Pintasan-V" }, correct: false },
      { id: "d", text: { en: "Area under the graph", ms: "Luas di bawah graf" }, correct: false },
    ],
    explanation: {
      en: "From Ohm's law V = IR, the gradient V/I of the V–I graph gives the resistance R.",
      ms: "Daripada Hukum Ohm V = IR, kecerunan graf V–I ialah nilai rintangan R.",
    },
  },
  {
    id: "phy-2022-k1-29",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q29",
    question: {
      en: "What modification can be made to the heating element of an electrical air fryer so that more heat is produced?",
      ms: "Apakah pengubahsuaian yang boleh dilakukan pada unsur pemanas penggoreng elektrik supaya lebih banyak haba terhasil?",
    },
    options: [
      { id: "a", text: { en: "Use finer nichrome wire", ms: "Guna dawai nikrom yang lebih halus" }, correct: true },
      { id: "b", text: { en: "Use shorter nichrome wire", ms: "Guna dawai nikrom yang pendek" }, correct: false },
      { id: "c", text: { en: "Use thicker nichrome wire", ms: "Guna dawai nikrom yang lebih tebal" }, correct: false },
      { id: "d", text: { en: "Use laminated nichrome", ms: "Guna dawai nikrom yang berlamina" }, correct: false },
    ],
    explanation: {
      en: "A finer (thinner) nichrome wire has smaller cross-sectional area and higher resistance R, generating more heat per H = I²Rt.",
      ms: "Dawai nikrom yang lebih halus mempunyai rintangan lebih tinggi lalu menghasilkan lebih banyak tenaga haba (H = I²Rt).",
    },
  },
  {
    id: "phy-2022-k1-30",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q30",
    question: {
      en: "Two identical dry cells are first connected in series (Diagram 25a) and then reconnected in parallel (Diagram 25b). What happens to the total e.m.f. and internal resistance r?",
      ms: "Dua sel kering serupa disusun secara siri (Rajah 25a) kemudian disusun semula secara selari (Rajah 25b). Apakah yang berlaku kepada d.g.e. dan rintangan dalam r?",
    },
    options: [
      { id: "a", text: { en: "e.m.f: Increases | Internal resistance r: Increases", ms: "d.g.e.: Bertambah | r: Bertambah" }, correct: false },
      { id: "b", text: { en: "e.m.f: Increases | Internal resistance r: Decreases", ms: "d.g.e.: Bertambah | r: Berkurang" }, correct: false },
      { id: "c", text: { en: "e.m.f: Decreases | Internal resistance r: Increases", ms: "d.g.e.: Berkurang | r: Bertambah" }, correct: false },
      { id: "d", text: { en: "e.m.f: Decreases | Internal resistance r: Decreases", ms: "d.g.e.: Berkurang | r: Berkurang" }, correct: true },
    ],
    explanation: {
      en: "Changing from series (2ε, 2r) to parallel (ε, r/2) decreases both the total e.m.f. and the effective internal resistance.",
      ms: "Menukar daripada susunan siri kepada selari mengurangkan kedua-dua d.g.e. berkesan dan rintangan dalam berkesan.",
    },
  },
  {
    id: "phy-2022-k1-31",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q31",
    question: {
      en: "A steam iron has a power rating specification of 240 V, 1500 W. Which statement correctly explains this specification?",
      ms: "Sebuah seterika stim mempunyai spesifikasi 240 V, 1500 W. Antara berikut, pernyataan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "Uses 240 J of electrical energy every 1 second", ms: "Menggunakan 240 J tenaga elektrik setiap 1 saat" }, correct: false },
      { id: "b", text: { en: "Uses 1500 J of electrical energy when connected to 240 V supply", ms: "Menggunakan 1500 J tenaga elektrik apabila disambungkan dengan bekalan 240 V" }, correct: false },
      { id: "c", text: { en: "Uses 1500 J of electrical energy every 1 second", ms: "Menggunakan 1500 J tenaga elektrik setiap 1 saat" }, correct: false },
      { id: "d", text: { en: "Uses 1500 J of electrical energy every 1 second when connected to 240 V power supply", ms: "Menggunakan 1500 J tenaga elektrik setiap 1 saat apabila disambungkan dengan bekalan kuasa 240 V" }, correct: true },
    ],
    explanation: {
      en: "A rating of 240 V, 1500 W means the appliance consumes 1500 J of electrical energy per second when connected to a 240 V power supply.",
      ms: "Label 240 V, 1500 W bermaksud 1500 J tenaga elektrik digunakan setiap 1 saat apabila disambungkan kepada bekalan kuasa 240 V.",
    },
  },
  {
    id: "phy-2022-k1-32",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q32",
    question: {
      en: "Which of the following produces a catapult magnetic field?",
      ms: "Antara pernyataan yang berikut, yang manakah menghasilkan medan lastik?",
    },
    options: [
      { id: "a", text: { en: "Interaction between current-carrying conductor with permanent magnet", ms: "Interaksi antara konduktor pembawa arus dengan magnet kekal" }, correct: false },
      { id: "b", text: { en: "Interaction between magnetic fields from two permanent magnets", ms: "Interaksi antara medan magnet daripada dua magnet kekal" }, correct: false },
      { id: "c", text: { en: "Interaction between magnetic fields from two current-carrying conductors", ms: "Interaksi antara medan magnet daripada dua konduktor pembawa arus" }, correct: false },
      { id: "d", text: { en: "Interaction between the magnetic field from a current-carrying conductor and the magnetic field from a permanent magnet", ms: "Interaksi antara medan magnet daripada konduktor pembawa arus dengan medan magnet daripada magnet kekal" }, correct: true },
    ],
    explanation: {
      en: "A catapult field is the resultant magnetic field formed by the interaction of the magnetic field around a current-carrying conductor and the magnetic field of a permanent magnet.",
      ms: "Medan lastik terbentuk hasil interaksi antara medan magnet daripada konduktor pembawa arus dengan medan magnet daripada magnet kekal.",
    },
  },
  {
    id: "phy-2022-k1-33",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q33",
    question: {
      en: "A bar magnet is dropped vertically into a coil connected to a galvanometer. Which action produces a larger deflection of the galvanometer indicator?",
      ms: "Sebatang magnet bar dijatuhkan ke dalam sebuah gegelung yang disambung ke galvanometer. Langkah manakah menghasilkan pesongan yang lebih besar?",
    },
    options: [
      { id: "a", text: { en: "Increase the distance between the bar magnet and the coil", ms: "Menambahkan jarak antara magnet bar dan gegelung" }, correct: true },
      { id: "b", text: { en: "Replace the bar magnet with a soft iron core", ms: "Menggantikan magnet bar dengan teras besi lembut" }, correct: false },
      { id: "c", text: { en: "Reduce the number of turns of the coil", ms: "Mengurangkan bilangan lilitan gegelung" }, correct: false },
      { id: "d", text: { en: "Reduce the diameter of the coil", ms: "Mengurangkan diameter gegelung" }, correct: false },
    ],
    explanation: {
      en: "Dropping the bar magnet from a greater height (larger distance above the coil) increases its speed when entering the coil, increasing the rate of flux cutting and induced current.",
      ms: "Menambahkan jarak jatuhan magnet bar meningkatkan kelajuannya ketika memasuki gegelung, meningkatkan kadar pemotongan fluks dan arus aruhan.",
    },
  },
  {
    id: "phy-2022-k1-34",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q34",
    question: {
      en: "Which pair correctly matches a cause of energy loss in a transformer with the method to reduce it?",
      ms: "Antara berikut, padanan punca kehilangan tenaga dalam transformer dan kaedah mengurangkannya yang manakah betul?",
    },
    options: [
      { id: "a", text: { en: "Resistance of coil | Using thin copper wire", ms: "Rintangan gegelung | Menggunakan dawai kuprum nipis" }, correct: false },
      { id: "b", text: { en: "Eddy current | Using a non-laminated iron core", ms: "Arus pusar | Menggunakan teras besi tidak berlamina" }, correct: false },
      { id: "c", text: { en: "Hysteresis | Using a hard iron core", ms: "Histerisis | Menggunakan teras besi keras" }, correct: false },
      { id: "d", text: { en: "Leakage of magnetic flux | Wrap the secondary coil on top of primary coil", ms: "Kebocoran fluks magnet | Lilitkan gegelung sekunder di atas gegelung primer" }, correct: true },
    ],
    explanation: {
      en: "Winding the secondary coil directly on top of the primary coil ensures nearly all magnetic flux links both coils, minimising flux leakage.",
      ms: "Melilit gegelung sekunder di atas gegelung primer mengurangkan kebocoran fluks magnet.",
    },
  },
  {
    id: "phy-2022-k1-35",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q35",
    question: {
      en: "An a.c. supply is connected through a single diode to a resistor R and a parallel capacitor whose switch is OPEN, with a CRO across R. Which waveform appears on the CRO screen?",
      ms: "Bekalan a.u. disambung melalui satu diod ke perintang R dan kapasitor selari yang suisnya TERBUKA, dengan OSK merentasi R. Gelombang manakah betul pada skrin OSK?",
    },
    options: [
      { id: "a", text: { en: "Smoothed half-wave pulses with sawtooth decay", ms: "Denyut separuh gelombang diratakan dengan lengkung menurun" }, correct: false },
      { id: "b", text: { en: "Unsmoothed half-wave rectified positive pulses separated by flat zero intervals", ms: "Denyut separuh gelombang positif berselang garis sifar rata" }, correct: true },
      { id: "c", text: { en: "Continuous full-wave rectified positive pulses", ms: "Denyut gelombang penuh positif berterusan" }, correct: false },
      { id: "d", text: { en: "Flat horizontal DC line", ms: "Garis lurus mendatar arus terus" }, correct: false },
    ],
    explanation: {
      en: "With the capacitor switch open, the capacitor does not smooth the signal, so the single diode produces normal unsmoothed half-wave rectification.",
      ms: "Kerana suis kapasitor terbuka, kapasitor tidak meratakan arus, maka diod tunggal menghasilkan rektifikasi separuh gelombang biasa.",
    },
  },
  {
    id: "phy-2022-k1-36",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q36",
    question: {
      en: "In a transistor current amplifier circuit, bulb P is in the base circuit and bulb Q is in the collector circuit. Why does bulb P light up dimmer than bulb Q when switch S is turned on?",
      ms: "Dalam litar transistor penguat arus, mentol P berada pada litar tapak dan mentol Q pada litar pengumpul. Mengapakah mentol P menyala malap berbanding mentol Q?",
    },
    options: [
      { id: "a", text: { en: "Collector current, I_C is low", ms: "Arus pengumpul, I_C adalah rendah" }, correct: false },
      { id: "b", text: { en: "Base current, I_B is low", ms: "Arus tapak, I_B adalah rendah" }, correct: true },
      { id: "c", text: { en: "Emitter current, I_E is high", ms: "Arus pengeluar, I_E adalah tinggi" }, correct: false },
      { id: "d", text: { en: "I_B = I_E + I_C", ms: "I_B = I_E + I_C" }, correct: false },
    ],
    explanation: {
      en: "A transistor amplifies a small base current I_B into a much larger collector current I_C, so bulb P (carrying small I_B) is dimmer than bulb Q (carrying large I_C).",
      ms: "Arus tapak I_B adalah sangat kecil berbanding arus pengumpul I_C, menyebabkan mentol P menyala malap berbanding mentol Q.",
    },
  },
  {
    id: "phy-2022-k1-37",
    type: "KBAT",
    yearTag: "SPM 2022 K1 • Q37",
    question: {
      en: "Uranium decay is represented by: ²³⁸₉₂U → ²³⁴₉₂U + X + 2Y. Which pair represents X and Y?",
      ms: "Persamaan reputan radioaktif Uranium ialah: ²³⁸₉₂U → ²³⁴₉₂U + X + 2Y. Pasangan manakah mewakili X dan Y?",
    },
    options: [
      { id: "a", text: { en: "X: Alpha | Y: Beta", ms: "X: Alfa | Y: Beta" }, correct: true },
      { id: "b", text: { en: "X: Beta | Y: Alpha", ms: "X: Beta | Y: Alfa" }, correct: false },
      { id: "c", text: { en: "X: Alpha | Y: Gamma", ms: "X: Alfa | Y: Gama" }, correct: false },
      { id: "d", text: { en: "X: Beta | Y: Gamma", ms: "X: Beta | Y: Gama" }, correct: false },
    ],
    explanation: {
      en: "Mass number decreases by 4 (one alpha particle ⁴₂He), and atomic number remains 92 because 92 − 2 + 2(+1) = 92 (two beta particles ⁰₋₁e). Thus X = Alpha, Y = Beta.",
      ms: "Nombor nukleon berkurang sebanyak 4 (1 zarah alfa ⁴₂He) dan nombor proton kekal 92 kerana disertai 2 zarah beta (⁰₋₁e).",
    },
  },
  {
    id: "phy-2022-k1-38",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q38",
    question: {
      en: "What nuclear reaction is represented by: ²³⁵₉₂U + ¹₀n → ¹⁴¹₅₅Cs + ⁹³₃₇Rb + 2¹₀n + Energy?",
      ms: "Tindak balas nuklear apakah yang diwakili oleh: ²³⁵₉₂U + ¹₀n → ¹⁴¹₅₅Cs + ⁹³₃₇Rb + 2¹₀n + Tenaga?",
    },
    options: [
      { id: "a", text: { en: "Chain reaction", ms: "Tindak balas berantai" }, correct: false },
      { id: "b", text: { en: "Nuclear fission", ms: "Pembelahan nukleus" }, correct: true },
      { id: "c", text: { en: "Nuclear fusion", ms: "Pelakuran nukleus" }, correct: false },
      { id: "d", text: { en: "Radioactive decay", ms: "Reputan radioaktif" }, correct: false },
    ],
    explanation: {
      en: "Bombarding a heavy U-235 nucleus with a neutron splits it into lighter Cs and Rb nuclei plus neutrons and energy — this is nuclear fission.",
      ms: "Pembedilan nukleus berat U-235 dengan neutron yang memecahkannya kepada nukleus lebih ringan ialah pembelahan nukleus.",
    },
  },
  {
    id: "phy-2022-k1-39",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q39",
    question: {
      en: "Which of the following describes a photoelectron?",
      ms: "Antara berikut, yang manakah menerangkan fotoelektron?",
    },
    options: [
      { id: "a", text: { en: "The movement of electrons from the surface of the metal", ms: "Pergerakan elektron daripada permukaan logam" }, correct: false },
      { id: "b", text: { en: "The emission of electrons from a heated metal surface", ms: "Pancaran elektron daripada permukaan logam yang dipanaskan" }, correct: false },
      { id: "c", text: { en: "The movement of electrons from the reflection of light", ms: "Pergerakan elektron daripada pantulan cahaya" }, correct: false },
      { id: "d", text: { en: "The emission of electrons from a metal surface when illuminated by a beam of light at a certain frequency", ms: "Pancaran elektron daripada permukaan logam apabila disinari alur cahaya pada frekuensi tertentu" }, correct: true },
    ],
    explanation: {
      en: "Photoelectrons are electrons emitted from a metal surface when illuminated by light of frequency at or above the threshold frequency.",
      ms: "Fotoelektron ialah elektron yang terpancar keluar daripada permukaan logam apabila disinari cahaya berfrekuensi tertentu (melebihi frekuensi ambang).",
    },
  },
  {
    id: "phy-2022-k1-40",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q40",
    question: {
      en: "Einstein's Photoelectric Equation is written as hf = W + ½mv²_max. Which statement correctly describes a term in this equation?",
      ms: "Persamaan Teori Fotoelektrik Einstein ialah hf = W + ½mv²_maks. Pernyataan manakah yang menerangkan persamaan tersebut?",
    },
    options: [
      { id: "a", text: { en: "W represents the maximum energy to release electrons from the metal surface", ms: "W mewakili tenaga maksimum untuk membebaskan elektron" }, correct: false },
      { id: "b", text: { en: "f is the frequency of energy produced from electron release", ms: "f = Frekuensi tenaga terhasil daripada pembebasan elektron" }, correct: false },
      { id: "c", text: { en: "½mv² represents the kinetic energy of the released electrons", ms: "½mv² mewakili tenaga kinetik elektron yang terbebas" }, correct: true },
      { id: "d", text: { en: "hf is the total minimum energy to release electrons from the metal surface", ms: "hf = jumlah tenaga minimum untuk membebaskan elektron" }, correct: false },
    ],
    explanation: {
      en: "In hf = W + ½mv²_max, hf is the incident photon energy, W is the work function (minimum energy to eject an electron), and ½mv²_max is the maximum kinetic energy of the emitted photoelectrons.",
      ms: "Dalam hf = W + ½mv²_maks, ½mv²_maks mewakili tenaga kinetik maksimum fotoelektron yang terbebas.",
    },
  },
];

export const PHYSICS_2022_K2_SECTIONS: Paper2SectionQuestion[] = [
  {
    id: "phy-2022-k2-q1",
    section: "A",
    questionNumber: 1,
    totalMarks: 4,
    stem: {
      en: "Diagram 1 shows a straight-line graph of buoyant force F_B (N) against depth of rod immersed in water d (m), passing through (0, 0) and (0.10 m, 0.25 N).",
      ms: "Rajah 1 menunjukkan graf garis lurus daya apungan F_B (N) melawan kedalaman rod tenggelam d (m) melalui (0, 0) dan (0.10 m, 0.25 N).",
    },
    parts: [
      {
        label: "(a)",
        prompt: {
          en: "State the type of physical quantity for buoyant force, F_B.",
          ms: "Nyatakan jenis kuantiti fizik bagi daya apungan, F_B.",
        },
        answer: { en: "Derived quantity / Vector quantity", ms: "Kuantiti terbitan // Kuantiti vektor" },
        marks: 1,
      },
      {
        label: "(b)(i)",
        prompt: {
          en: "Identify the manipulated variable in the experiment.",
          ms: "Nyatakan pemboleh ubah dimanipulasi dalam eksperimen tersebut.",
        },
        answer: { en: "Depth of rod immersed in water, d", ms: "Kedalaman rod tenggelam di dalam air, d" },
        marks: 1,
      },
      {
        label: "(b)(ii)",
        prompt: {
          en: "Determine the value of F_B when d = 0.07 m from the graph.",
          ms: "Tentukan nilai F_B apabila d = 0.07 m daripada graf.",
        },
        answer: {
          en: "Gradient = 0.25 / 0.10 = 2.5 N m⁻¹ → F_B = 2.5 × 0.07 = 0.175 N",
          ms: "F_B = 0.175 N (ditunjukkan dengan garis putus-putus pada d = 0.07 m)",
        },
        marks: 2,
      },
    ],
  },
  {
    id: "phy-2022-k2-q2",
    section: "A",
    questionNumber: 2,
    totalMarks: 5,
    stem: {
      en: "Diagram 2 shows a photocell circuit where light illuminates a light-sensitive metal cathode, causing the milliammeter pointer to deflect. Threshold frequency f₀ = 5.2 × 10¹⁴ Hz.",
      ms: "Rajah 2 menunjukkan litar sel foto di mana cahaya menyinari katod logam peka cahaya dan jarum miliammeter terpesong. Frekuensi ambang f₀ = 5.2 × 10¹⁴ Hz.",
    },
    parts: [
      {
        label: "(a)",
        prompt: {
          en: "Name the phenomenon that causes electrons to emit from the metal surface.",
          ms: "Namakan fenomena yang menyebabkan elektron terpancar keluar dari permukaan logam.",
        },
        answer: { en: "Photoelectric effect", ms: "Kesan fotoelektrik" },
        marks: 1,
      },
      {
        label: "(b)",
        prompt: {
          en: "Explain how the milliammeter pointer deflects.",
          ms: "Terangkan bagaimana penunjuk miliammeter terpesong.",
        },
        answer: {
          en: "Photoelectrons emitted from the cathode move towards the positive anode, completing the circuit so photoelectric current flows through the milliammeter.",
          ms: "Fotoelektron yang terpancar dari katod bergerak ke anod, melengkapkan litar lalu arus fotoelektrik mengalir.",
        },
        marks: 2,
      },
      {
        label: "(c)",
        prompt: {
          en: "Calculate the work function of the light-sensitive metal (h = 6.63 × 10⁻³⁴ J s).",
          ms: "Hitung fungsi kerja bagi logam peka cahaya dalam sel foto itu (h = 6.63 × 10⁻³⁴ J s).",
        },
        answer: {
          en: "W = hf₀ = 6.63 × 10⁻³⁴ × 5.2 × 10¹⁴ = 3.45 × 10⁻¹⁹ J",
          ms: "W = hf₀ = 6.63 × 10⁻³⁴ × 5.2 × 10¹⁴ = 3.45 × 10⁻¹⁹ J",
        },
        marks: 2,
      },
    ],
  },
  {
    id: "phy-2022-k2-q3",
    section: "A",
    questionNumber: 3,
    totalMarks: 6,
    stem: {
      en: "Diagram 3 shows an activity-time decay graph for Iodine-131 starting at 1000 counts/min (t = 0) and dropping to 500 at t = 8 min, 250 at t = 16 min, and 125 at t = 24 min.",
      ms: "Rajah 3 menunjukkan graf aktiviti melawan masa bagi reputan Iodin-131 bermula 1000 bilangan/minit (t = 0) dan menurun kepada 500 pada t = 8 min, 250 pada t = 16 min, dan 125 pada t = 24 min.",
    },
    parts: [
      {
        label: "(a)",
        prompt: { en: "What is meant by half-life?", ms: "Apakah maksud separuh hayat?" },
        answer: {
          en: "The time taken for half of the undecayed radioactive nuclei (or activity) to decay.",
          ms: "Masa yang diambil untuk separuh daripada nukleus radioaktif asal mereput.",
        },
        marks: 1,
      },
      {
        label: "(b)",
        prompt: {
          en: "Determine the half-life of Iodine-131 from Diagram 3.",
          ms: "Tentukan nilai separuh hayat Iodin-131 daripada Rajah 3.",
        },
        answer: { en: "8 minutes", ms: "8 minit" },
        marks: 2,
      },
      {
        label: "(c)",
        prompt: {
          en: "Determine the activity after four half-lives.",
          ms: "Tentukan aktiviti selepas empat separuh hayat.",
        },
        answer: {
          en: "1000 × (1/2)⁴ = 1000 / 16 = 62.5 counts per minute",
          ms: "1000 × (1/2)⁴ = 62.5 bilangan per minit",
        },
        marks: 2,
      },
      {
        label: "(d)",
        prompt: {
          en: "Why does the radioisotope decay continue to occur?",
          ms: "Mengapakah reputan radioisotop tersebut terus berlaku?",
        },
        answer: {
          en: "The nucleus is still unstable and decays spontaneously to achieve a more stable state.",
          ms: "Nukleus masih tidak stabil dan terus mereput secara spontan untuk mencapai kestabilan.",
        },
        marks: 1,
      },
    ],
  },
  {
    id: "phy-2022-k2-q4",
    section: "A",
    questionNumber: 4,
    totalMarks: 9,
    stem: {
      en: "Diagram 4 shows a non-geostationary weather satellite orbiting Earth at height h = 850 km (M = 5.97 × 10²⁴ kg, R = 6.37 × 10⁶ m, G = 6.67 × 10⁻¹¹ N m² kg⁻²).",
      ms: "Rajah 4 menunjukkan satelit kaji cuaca bukan geopegun mengorbit Bumi pada ketinggian h = 850 km (M = 5.97 × 10²⁴ kg, R = 6.37 × 10⁶ m, G = 6.67 × 10⁻¹¹ N m² kg⁻²).",
    },
    parts: [
      {
        label: "(a)",
        prompt: {
          en: "State one characteristic of a non-geostationary satellite.",
          ms: "Nyatakan satu ciri satelit bukan geopegun.",
        },
        answer: {
          en: "Orbital period is shorter or longer than 24 hours / Moves over different positions on Earth's surface.",
          ms: "Tempoh orbit lebih pendek atau lebih lama daripada 24 jam // Tidak kekal di atas satu lokasi yang sama.",
        },
        marks: 1,
      },
      {
        label: "(b)(i)-(ii)",
        prompt: {
          en: "Calculate the linear speed v = √(GM/r) and orbital period T (T² = 4π²r³/GM) of the satellite.",
          ms: "Hitung laju linear satelit v = √(GM/r) dan tempoh orbit T (T² = 4π²r³/GM).",
        },
        answer: {
          en: "r = 6.37×10⁶ + 0.85×10⁶ = 7.22 × 10⁶ m • v = 7426.46 m s⁻¹ • T = 6108.4 s (1.70 hours)",
          ms: "r = 7.22 × 10⁶ m • v = 7426.46 m s⁻¹ • T = 6108.4 s (1.70 jam)",
        },
        marks: 5,
      },
      {
        label: "(c)",
        prompt: {
          en: "State three effects on a satellite when its linear speed decreases below the proper orbital speed.",
          ms: "Nyatakan tiga kesan kepada satelit apabila laju linearnya berkurang daripada laju yang sepatutnya.",
        },
        answer: {
          en: "1. Drops to a lower orbit • 2. Spirals inward towards Earth • 3. Experiences atmospheric friction and burns up / crashes to Earth.",
          ms: "1. Jatuh ke orbit lebih rendah • 2. Memusar mendekati Bumi • 3. Mengalami geseran atmosfera lalu terbakar atau terhempas.",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "phy-2022-k2-q5",
    section: "A",
    questionNumber: 5,
    totalMarks: 9,
    stem: {
      en: "Diagrams 5.1 & 5.2 show interference patterns of two coherent sources S₁ and S₂ (smaller source distance a in 5.1, larger a in 5.2). Diagram 5.3 has λ = 1.8 cm, a = 3 cm, D = 10 cm.",
      ms: "Rajah 5.1 & 5.2 menunjukkan corak interferens dua sumber koheren S₁ dan S₂ (jarak sumber a lebih kecil dalam 5.1). Rajah 5.3 mempunyai λ = 1.8 cm, a = 3 cm, D = 10 cm.",
    },
    parts: [
      {
        label: "(a)-(c)",
        prompt: {
          en: "Define coherent sources, compare a, X, and D between 5.1 and 5.2, relate a to X, and name the wave phenomenon.",
          ms: "Nyatakan maksud sumber koheren, bandingkan a, X dan D, hubungkan a dengan X dan namakan fenomena gelombang.",
        },
        answer: {
          en: "Same frequency and constant phase difference • a: 5.1 < 5.2; X: 5.1 > 5.2; D: Same • Smaller a → larger X (inversely proportional) • Phenomenon: Interference.",
          ms: "Frekuensi sama dan beza fasa tetap • a: 5.1 < 5.2; X: 5.1 > 5.2; D: Sama • a berkurang → X bertambah • Interferens gelombang.",
        },
        marks: 6,
      },
      {
        label: "(d)(i)-(ii)",
        prompt: {
          en: "Calculate distance X between two consecutive antinodal lines in Diagram 5.3, and state what happens to X if frequency increases.",
          ms: "Hitung jarak X antara dua garis antinod berturutan dalam Rajah 5.3 dan nyatakan kesan jika frekuensi ditingkatkan.",
        },
        answer: {
          en: "X = λD / a = (1.8 × 10) / 3 = 6.0 cm • If frequency increases, λ decreases so X decreases.",
          ms: "X = (1.8 × 10) / 3 = 6.0 cm • Jika frekuensi meningkat, panjang gelombang berkurang maka X berkurang.",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "phy-2022-k2-q6",
    section: "A",
    questionNumber: 6,
    totalMarks: 9,
    stem: {
      en: "Diagram 6 shows identical kayaks P and Q (300 N each) floating on river water (ρ = 1000 kg m⁻³). Athlete X (800 N) rows kayak P and Athlete Y (500 N) rows kayak Q.",
      ms: "Rajah 6 menunjukkan kayak P dan Q serupa (berat 300 N setiap satu) terapung di air sungai (ρ = 1000 kg m⁻³). Atlet X (800 N) mendayung kayak P dan Atlet Y (500 N) mendayung kayak Q.",
    },
    parts: [
      {
        label: "(a)-(b)",
        prompt: {
          en: "Define weight, state how the kayaks float using forces, and calculate the volume of river water displaced by kayak P.",
          ms: "Nyatakan maksud berat, bagaimana kayak terapung menggunakan konsep daya, dan hitung isi padu air tersesar oleh kayak P.",
        },
        answer: {
          en: "Gravitational force on an object • Buoyant force equals total weight • Total weight P = 300 + 800 = 1100 N → V = 1100 / (1000 × 9.81) = 0.112 m³",
          ms: "Daya graviti ke atas objek • Daya apungan sama dengan jumlah berat • V = 1100 / (1000 × 9.81) = 0.112 m³",
        },
        marks: 4,
      },
      {
        label: "(c)-(d)",
        prompt: {
          en: "Compare which kayak has a larger load, displaces more water, and has greater buoyant force, and state the two relationships.",
          ms: "Bandingkan kayak mana menampung beban lebih besar, menyesarkan lebih banyak air dan mempunyai daya apungan lebih besar serta nyatakan hubungannya.",
        },
        answer: {
          en: "Kayak P has larger load, displaces more water, and has greater buoyant force • Greater weight of load → greater volume of water displaced and greater buoyant force.",
          ms: "Kayak P bagi ketiga-tiganya • Semakin besar berat beban, semakin besar isi padu air tersesar dan semakin besar daya apungan.",
        },
        marks: 5,
      },
    ],
  },
  {
    id: "phy-2022-k2-q7",
    section: "A",
    questionNumber: 7,
    totalMarks: 9,
    stem: {
      en: "Diagram 7.1 shows a light ray entering a 45° glass prism (n = 1.49) and striking point O on the hypotenuse at 45°. Table 1 compares macro lenses P (90.0 cm, Big), Q (35.0 mm, Big), and R (90.0 mm, Small).",
      ms: "Rajah 7.1 menunjukkan sinar cahaya memasuki prisma kaca 45° (n = 1.49) dan mengenai titik O pada sudut tuju 45°. Jadual 1 membandingkan kanta P, Q dan R.",
    },
    parts: [
      {
        label: "(a)-(b)",
        prompt: {
          en: "Define refractive index, calculate the critical angle of the prism, and describe the ray path after point O.",
          ms: "Takrifkan indeks biasan, hitung sudut genting prisma kaca, dan terangkan lintasan sinar selepas titik O.",
        },
        answer: {
          en: "Ratio of speed of light in vacuum to speed in medium (n = c/v) • sin c = 1/1.49 → c = 42.16° • Since i (45°) > c, total internal reflection occurs vertically downwards.",
          ms: "Nisbah laju cahaya dalam vakum kepada laju dalam medium • c = 42.16° • Mengalami pantulan dalam penuh tegak ke bawah.",
        },
        marks: 4,
      },
      {
        label: "(c)-(d)",
        prompt: {
          en: "State suitable focal length and lens diameter for a macro lens with reasons, and choose the most suitable lens (P, Q, or R).",
          ms: "Nyatakan ciri panjang fokus dan diameter kanta yang sesuai untuk kanta makro berserta sebab dan pilih kanta terbaik.",
        },
        answer: {
          en: "Short focal length (higher power / larger magnification for close objects) • Big diameter (allows more light to enter for brighter/clearer image) • Choose Lens Q.",
          ms: "Panjang fokus pendek (kuasa tinggi / pembesaran lebih besar) • Diameter besar (lebih banyak cahaya masuk / imej lebih terang) • Pilih Kanta Q.",
        },
        marks: 5,
      },
    ],
  },
  {
    id: "phy-2022-k2-q8",
    section: "A",
    questionNumber: 8,
    totalMarks: 9,
    stem: {
      en: "Diagram 8.1 shows a single-diode rectification circuit with a parallel capacitor (switch open). Diagram 8.2 shows a 240 V a.c. to 12 V d.c. computer adapter containing Box P and a capacitor.",
      ms: "Rajah 8.1 menunjukkan litar rektifikasi dengan suis kapasitor terbuka. Rajah 8.2 menunjukkan penyesuai komputer 240 V a.u. kepada 12 V a.t. dengan Kotak P dan kapasitor.",
    },
    parts: [
      {
        label: "(a)-(b)",
        prompt: {
          en: "Name the type of rectification in Diagram 8.1 and explain how closing the capacitor switch changes the current trace.",
          ms: "Namakan jenis rektifikasi dalam Rajah 8.1 dan jelaskan bagaimana kapasitor mengubah surihan arus apabila suis dihidupkan.",
        },
        answer: {
          en: "Half-wave rectification • Capacitor charges during positive half-cycle and discharges through R when diode blocks, smoothing the output current.",
          ms: "Rektifikasi separuh gelombang • Kapasitor mengecas semasa separuh kitar positif dan menyahcas melalui R semasa diod menyekat arus untuk meratakan arus.",
        },
        marks: 3,
      },
      {
        label: "(c)-(d)",
        prompt: {
          en: "Suggest number of diodes in Box P and capacitance magnitude with reasons, and calculate the primary-to-secondary turns ratio (240 V to 12 V).",
          ms: "Cadangkan bilangan diod dalam Kotak P dan magnitud kapasitans berserta sebab, serta hitung nisbah gegelung primer kepada sekunder (240 V ke 12 V).",
        },
        answer: {
          en: "4 diodes (full-wave bridge rectification) • High capacitance (stores more charge and discharges slowly for smooth uniform d.c.) • Ratio Np : Ns = 240 : 12 = 20 : 1",
          ms: "4 diod (rektifikasi gelombang penuh) • Kapasitans tinggi (menyimpan lebih cas untuk meratakan arus terus) • Nisbah Np : Ns = 20 : 1",
        },
        marks: 6,
      },
    ],
  },
  {
    id: "phy-2022-k2-q9",
    section: "B",
    questionNumber: 9,
    totalMarks: 20,
    stem: {
      en: "Diagram 9.1 shows a bar magnet (North pole facing left end X) pushed into a solenoid connected between terminals A and B of a galvanometer. Table 2 compares induction cookers J, K, L, and M.",
      ms: "Rajah 9.1 menunjukkan magnet bar (kutub Utara menghadap X) ditolak mendekati solenoid yang disambung ke galvanometer AB. Jadual 2 membandingkan dapur aruhan J, K, L dan M.",
    },
    parts: [
      {
        label: "(a)-(b)",
        prompt: {
          en: "Define electromagnetic induction, state polarities at X and Y, state current direction in the galvanometer, and explain using Lenz's law.",
          ms: "Nyatakan maksud aruhan elektromagnet, kekutuban di X dan Y, arah arus melalui galvanometer dan penerangannya.",
        },
        answer: {
          en: "Production of induced e.m.f./current when magnetic flux is cut/changed • X: North, Y: South • Galvanometer current flows B → A (deflects left) • By Lenz's law, induced current creates a North pole at X to oppose the approaching North pole.",
          ms: "Penghasilan d.g.e./arus aruhan apabila fluks magnet dipotong • X: Utara, Y: Selatan • Arus mengalir dari B → A (pesongan ke kiri) • Hukum Lenz menentang gerakan magnet mendekati solenoid.",
        },
        marks: 6,
      },
      {
        label: "(c)",
        prompt: {
          en: "Explain how an induced current is produced in the solenoid based on electromagnetic induction.",
          ms: "Terangkan bagaimana arus aruhan terhasil dalam solenoid berdasarkan aruhan elektromagnet.",
        },
        answer: {
          en: "Moving magnet causes magnetic field lines to be cut by the solenoid (change of magnetic flux) → induces e.m.f. across solenoid → closed circuit allows induced current to flow.",
          ms: "Gerakan magnet memotong garisan medan magnet (perubahan fluks magnet) → menghasilkan d.g.e. aruhan → litar lengkap membolehkan arus aruhan mengalir.",
        },
        marks: 4,
      },
      {
        label: "(d) [10 marks]",
        prompt: {
          en: "Choose the most effective and economical induction cooker (J, K, L, or M) and justify all 4 characteristics.",
          ms: "Tentukan dapur aruhan paling berkesan (J, K, L atau M) dan terangkan kesesuaian setiap ciri.",
        },
        answer: {
          en: "Choose L: Alternating current (produces changing magnetic field to induce eddy currents), Ceramic cooker surface (heat resistant, insulator, easy to clean), Iron pot base (ferromagnetic conductor generates strong eddy currents and heat), Copper coil (low resistance, high current, strong magnetic field).",
          ms: "Pilih L: Arus ulang-alik (medan magnet berubah-ubah), permukaan seramik (penebat haba, tahan panas), dasar periuk besi (konduktor feromagnet menghasilkan arus pusar kuat), gegelung kuprum (rintangan rendah).",
        },
        marks: 10,
      },
    ],
  },
  {
    id: "phy-2022-k2-q10",
    section: "B",
    questionNumber: 10,
    totalMarks: 20,
    stem: {
      en: "Diagram 10.1 shows a dry cell, switch, bulb, ammeter, and voltmeter. Diagram 10.2 compares circuits P, Q, R, and S. Diagram 10.3 shows two 9.0 V (r = 0.5 Ω) dry cells in parallel powering a 60 Ω mini fan.",
      ms: "Rajah 10.1 menunjukkan litar dengan sel kering, suis, mentol, ammeter dan voltmeter. Rajah 10.2 membandingkan litar P, Q, R dan S. Rajah 10.3 menunjukkan dua sel kering 9.0 V (r = 0.5 Ω) selari dengan kipas mini 60 Ω.",
    },
    parts: [
      {
        label: "(a)-(b)",
        prompt: {
          en: "State the function of voltmeter, what happens to ammeter and voltmeter readings when the switch turns on, and explain why.",
          ms: "Nyatakan fungsi voltmeter, perubahan bacaan ammeter dan voltmeter apabila suis dihidupkan, dan jelaskan sebabnya.",
        },
        answer: {
          en: "Measures potential difference • Ammeter reading increases; voltmeter reading decreases slightly • Current flows in closed circuit, and potential drops across internal resistance (V = ε − Ir).",
          ms: "Mengukur beza keupayaan • Bacaan ammeter meningkat; bacaan voltmeter menurun sedikit kerana kehilangan voltan merentasi rintangan dalam.",
        },
        marks: 5,
      },
      {
        label: "(c)(i)-(ii) [10 marks]",
        prompt: {
          en: "Explain the suitability of each specification in Diagram 10.2 and choose the circuit (P, Q, R, or S) producing brighter light and not easily flammable.",
          ms: "Terangkan kesesuaian setiap spesifikasi dalam Rajah 10.2 dan pilih litar yang menghasilkan cahaya lebih cerah dan tidak mudah terbakar.",
        },
        answer: {
          en: "Choose Circuit R: Type II dry cell connection (2 series in parallel → higher e.m.f. & lower internal resistance), LED light source (brighter, energy efficient, cool/not easily flammable), Low resistivity wire (less heat/power loss), Parallel light arrangement (uniform voltage, independent branches).",
          ms: "Pilih Litar R: Sambungan sel Jenis II (d.g.e. lebih tinggi dan rintangan dalam rendah), sumber cahaya LED (lebih terang dan kurang haba), dawai kerintangan rendah (kurang kehilangan kuasa).",
        },
        marks: 10,
      },
      {
        label: "(d)(i)-(ii)",
        prompt: {
          en: "Calculate the effective internal resistance of the two parallel 9.0 V (0.5 Ω) cells and the ammeter reading with the 60 Ω fan.",
          ms: "Hitung rintangan dalam berkesan dua sel 9.0 V (0.5 Ω) selari dan bacaan ammeter bersama kipas 60 Ω.",
        },
        answer: {
          en: "1/r_eff = 1/0.5 + 1/0.5 = 4 → r_eff = 0.25 Ω • I = 9.0 / (60 + 0.25) = 0.149 A (≈ 0.15 A)",
          ms: "r_eff = 0.25 Ω • I = 9.0 / (60 + 0.25) = 0.149 A",
        },
        marks: 5,
      },
    ],
  },
  {
    id: "phy-2022-k2-q11",
    section: "C",
    questionNumber: 11,
    totalMarks: 20,
    stem: {
      en: "Diagrams 11.1 & 11.2 show different masses of liquid X (smaller in 11.1a, larger in 11.1b) heated by identical heaters for 10 minutes. Diagram 11.3 shows a green building house.",
      ms: "Rajah 11.1 & 11.2 menunjukkan jisim cecair X berbeza (kecil dalam 11.1a, besar dalam 11.1b) dipanaskan selama 10 minit oleh pemanas sama. Rajah 11.3 menunjukkan rumah berkonsepkan bangunan hijau.",
    },
    parts: [
      {
        label: "(a)-(b)",
        prompt: {
          en: "Define temperature, compare initial temperature, mass, and temperature rise between (a) and (b), relate mass to temperature rise, and state the constant quantity.",
          ms: "Nyatakan maksud suhu, bandingkan suhu awal, jisim dan kenaikan suhu antara (a) dengan (b), hubungkan jisim dengan kenaikan suhu dan nyatakan kuantiti dimalarkan.",
        },
        answer: {
          en: "Measure of degree of hotness • Initial temperature: same; Mass: 11.1(a) < 11.1(b); Rise in temperature: 11.2(a) > 11.2(b) • Larger mass → smaller temperature rise • Constant: Heat supplied / heater power & time.",
          ms: "Ukuran darjah kepanasan • Suhu awal sama; Jisim 11.1(a) < 11.1(b); Kenaikan suhu 11.2(a) > 11.2(b) • Jisim bertambah → kenaikan suhu berkurang • Kuantiti dimalarkan: Haba dibekalkan.",
        },
        marks: 6,
      },
      {
        label: "(c)",
        prompt: {
          en: "Explain why beach sand heats up faster than sea water under the same sunlight.",
          ms: "Terangkan mengapa pasir di pantai lebih cepat panas daripada air laut di bawah cahaya matahari yang sama.",
        },
        answer: {
          en: "Sand has a lower specific heat capacity than sea water; for the same mass and heat absorbed from the Sun, sand experiences a larger temperature rise (Q = mcΔθ).",
          ms: "Pasir mempunyai muatan haba tentu lebih rendah daripada air laut, maka kenaikan suhunya lebih tinggi bagi haba yang sama.",
        },
        marks: 4,
      },
      {
        label: "(d) [10 marks]",
        prompt: {
          en: "Suggest materials and house design features (specific heat capacity & material of walls/roof, number of windows, house design) to increase ventilation and keep indoor temperature low.",
          ms: "Cadangkan bahan dan reka bentuk rumah (muatan haba tentu dan bahan dinding/bumbung, bilangan tingkap, reka bentuk rumah) untuk meningkatkan pengudaraan dan menurunkan suhu.",
        },
        answer: {
          en: "High specific heat capacity brick/concrete walls & clay roof tiles (absorbs much heat with small temperature rise, slows heat conduction) • Many large windows (good cross-ventilation) • High ceiling with upper air vents & wide eaves (hot air rises and escapes, walls shaded from direct sun).",
          ms: "Dinding konkrit/bata & bumbung genting bermuatan haba tentu tinggi (lambat panas) • Banyak tingkap besar (pengudaraan baik) • Siling tinggi dengan lubang udara dan bumbung lebar (mengeluarkan udara panas dan meneduhkan dinding).",
        },
        marks: 10,
      },
    ],
  },
];

export function getPhysics2022K2QuizItems(): QuizItem[] {
  return [
    {
      id: "phy-2022-k2-type-q1",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2022 K2 • Q1(b)(ii) (Typed)",
      question: {
        en: "[Kertas 2 Q1(b)(ii)] From a linear graph of buoyant force F_B against immersion depth d passing through (0, 0) and (0.10 m, 0.25 N), determine F_B when d = 0.07 m (in N).",
        ms: "[Kertas 2 Q1(b)(ii)] Daripada graf garis lurus F_B melawan d melalui (0, 0) dan (0.10 m, 0.25 N), tentukan nilai F_B apabila d = 0.07 m (dalam N).",
      },
      options: [],
      correctKeywords: ["0.175", "0.18"],
      sampleAnswer: {
        en: "F_B = (0.25 / 0.10) × 0.07 = 0.175 N",
        ms: "F_B = (0.25 / 0.10) × 0.07 = 0.175 N",
      },
      explanation: {
        en: "Gradient = 0.25 / 0.10 = 2.5 N m⁻¹ → F_B = 2.5 × 0.07 = 0.175 N.",
        ms: "Kecerunan = 2.5 N m⁻¹ → F_B = 2.5 × 0.07 = 0.175 N.",
      },
    },
    {
      id: "phy-2022-k2-type-q3",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2022 K2 • Q3(c) (Typed)",
      question: {
        en: "[Kertas 2 Q3(c)] Iodine-131 has an initial activity of 1000 counts/min. Calculate its activity after four half-lives (in counts/min).",
        ms: "[Kertas 2 Q3(c)] Iodin-131 mempunyai keaktifan awal 1000 bilangan/minit. Hitung keaktifannya selepas empat separuh hayat.",
      },
      options: [],
      correctKeywords: ["62.5"],
      sampleAnswer: {
        en: "1000 × (1/2)⁴ = 62.5 counts/min",
        ms: "1000 × (1/2)⁴ = 62.5 bilangan/minit",
      },
      explanation: {
        en: "1000 → 500 → 250 → 125 → 62.5 counts/min after 4 half-lives.",
        ms: "1000 → 500 → 250 → 125 → 62.5 bilangan/minit selepas 4 separuh hayat.",
      },
    },
    {
      id: "phy-2022-k2-type-q4",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2022 K2 • Q4(b)(i) (Typed)",
      question: {
        en: "[Kertas 2 Q4(b)(i)] A weather satellite orbits 850 km above Earth (R = 6.37 × 10⁶ m, M = 5.97 × 10²⁴ kg, G = 6.67 × 10⁻¹¹). Calculate its linear speed v = √(GM/r) (in m s⁻¹).",
        ms: "[Kertas 2 Q4(b)(i)] Satelit mengorbit pada ketinggian 850 km (R = 6.37 × 10⁶ m, M = 5.97 × 10²⁴ kg, G = 6.67 × 10⁻¹¹). Hitung laju linear v = √(GM/r) (dalam m s⁻¹).",
      },
      options: [],
      correctKeywords: ["7426", "7427"],
      sampleAnswer: {
        en: "v = √((6.67×10⁻¹¹ × 5.97×10²⁴) / 7.22×10⁶) = 7426.46 m s⁻¹",
        ms: "v = 7426.46 m s⁻¹",
      },
      explanation: {
        en: "r = 6.37 × 10⁶ + 0.85 × 10⁶ = 7.22 × 10⁶ m; v = 7426.46 m s⁻¹.",
        ms: "r = 7.22 × 10⁶ m; v = 7426.46 m s⁻¹.",
      },
    },
    {
      id: "phy-2022-k2-type-q5",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2022 K2 • Q5(d)(i) (Typed)",
      question: {
        en: "[Kertas 2 Q5(d)(i)] Given λ = 1.8 cm, source separation a = 3 cm, and D = 10 cm, calculate the distance between consecutive antinodal lines X (in cm).",
        ms: "[Kertas 2 Q5(d)(i)] Diberi λ = 1.8 cm, jarak sumber a = 3 cm dan D = 10 cm. Hitung jarak antara dua garis antinod berturutan X (dalam cm).",
      },
      options: [],
      correctKeywords: ["6", "6.0"],
      sampleAnswer: {
        en: "X = λD / a = (1.8 × 10) / 3 = 6.0 cm",
        ms: "X = λD / a = (1.8 × 10) / 3 = 6.0 cm",
      },
      explanation: {
        en: "From λ = aX / D, X = (1.8 × 10) / 3 = 6.0 cm.",
        ms: "Daripada λ = aX / D, X = 6.0 cm.",
      },
    },
    {
      id: "phy-2022-k2-draw-q7",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2022 K2 • Q7(b)(ii) (Drawing)",
      question: {
        en: "[Kertas 2 Q7(b)(ii)] Draw the path of the light ray after striking point O on the hypotenuse of the 45° glass prism (n = 1.49, critical angle = 42.16°).",
        ms: "[Kertas 2 Q7(b)(ii)] Lukis lintasan sinar cahaya selepas titik O pada hipotenus prisma kaca 45° (n = 1.49, sudut genting = 42.16°).",
      },
      options: [],
      drawingChecklist: [
        { en: "Normal line drawn perpendicular to the hypotenuse at point O", ms: "Garis normal dilukis serenjang dengan hipotenus di titik O" },
        { en: "Ray undergoes Total Internal Reflection (i = r = 45° > 42.16°) straight downwards", ms: "Sinar mengalami pantulan dalam penuh (i = r = 45°) tegak ke bawah" },
        { en: "Ray exits bottom face perpendicularly without bending, with arrowheads", ms: "Sinar keluar serenjang di muka bawah tanpa membias bersama anak panah" },
      ],
      sampleAnswer: {
        en: "Total internal reflection at O directs the ray 90° downwards straight out of the base of the prism.",
        ms: "Pantulan dalam penuh di titik O memantulkan sinar 90° ke bawah keluar tegak dari tapak prisma.",
      },
      explanation: {
        en: "Angle of incidence 45° exceeds critical angle 42.16°, so total internal reflection occurs downwards.",
        ms: "Sudut tuju 45° melebihi sudut genting 42.16°, maka pantulan dalam penuh berlaku ke bawah.",
      },
    },
    {
      id: "phy-2022-k2-type-q8",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2022 K2 • Q8(d) (Typed)",
      question: {
        en: "[Kertas 2 Q8(d)] A transformer converts 240 V a.c. to 12 V. Calculate the turns ratio of primary coil to secondary coil (Np : Ns).",
        ms: "[Kertas 2 Q8(d)] Sebuah transformer menukar 240 V a.u. kepada 12 V. Hitung nisbah lilitan gegelung primer kepada sekunder (Np : Ns).",
      },
      options: [],
      correctKeywords: ["20:1", "20 : 1", "20"],
      sampleAnswer: {
        en: "Np : Ns = 240 : 12 = 20 : 1",
        ms: "Np : Ns = 240 : 12 = 20 : 1",
      },
      explanation: {
        en: "Np / Ns = Vp / Vs = 240 / 12 = 20 : 1.",
        ms: "Np / Ns = Vp / Vs = 240 / 12 = 20 : 1.",
      },
    },
    {
      id: "phy-2022-k2-draw-q8",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2022 K2 • Q8(c) (Drawing)",
      question: {
        en: "[Kertas 2 Q8(c)] Sketch the full-wave bridge rectifier circuit (4 diodes in Box P) and show the smoothed DC waveform across the parallel capacitor.",
        ms: "[Kertas 2 Q8(c)] Lukis litar rektifier jambatan 4 diod (Kotak P) serta lakar bentuk gelombang arus terus yang diratakan oleh kapasitor.",
      },
      options: [],
      drawingChecklist: [
        { en: "4 diodes arranged in bridge configuration (two pairs pointing toward positive DC output)", ms: "4 diod disusun dalam jambatan menghala ke terminal positif output" },
        { en: "Capacitor connected in parallel across the load output", ms: "Kapasitor disambung secara selari dengan beban output" },
        { en: "Smoothed continuous positive DC ripple waveform drawn", ms: "Gelombang output a.t. beriak kecil dan berterusan dilukis" },
      ],
      sampleAnswer: {
        en: "4-diode bridge feeds positive pulses to parallel capacitor, producing continuous smoothed DC ripples.",
        ms: "Jambatan 4 diod menghasilkan rektifikasi gelombang penuh dan kapasitor selari meratakan riak output.",
      },
      explanation: {
        en: "A bridge rectifier uses 4 diodes for full-wave rectification and a high-capacitance parallel capacitor to smooth out voltage ripples.",
        ms: "4 diod menghasilkan rektifikasi gelombang penuh dan kapasitor berkapasitans tinggi meratakan arus output.",
      },
    },
    {
      id: "phy-2022-k2-type-q10",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2022 K2 • Q10(d) (Typed)",
      question: {
        en: "[Kertas 2 Q10(d)] Two 9.0 V dry cells (each r = 0.5 Ω) are connected in parallel to a 60 Ω mini fan. Calculate the ammeter reading (in A).",
        ms: "[Kertas 2 Q10(d)] Dua sel kering 9.0 V (setiap satu r = 0.5 Ω) disambung selari dengan kipas mini 60 Ω. Hitung bacaan ammeter (dalam A).",
      },
      options: [],
      correctKeywords: ["0.149", "0.15"],
      sampleAnswer: {
        en: "r_eff = 0.25 Ω; I = 9.0 / (60 + 0.25) = 0.149 A",
        ms: "r_eff = 0.25 Ω; I = 9.0 / (60 + 0.25) = 0.149 A",
      },
      explanation: {
        en: "Parallel cells give ε = 9.0 V and r_eff = 0.5/2 = 0.25 Ω. Thus I = 9.0 / 60.25 = 0.149 A.",
        ms: "Sel selari memberi d.g.e. 9.0 V dan r_eff = 0.25 Ω. Maka I = 9.0 / 60.25 = 0.149 A.",
      },
    },
  ];
}
