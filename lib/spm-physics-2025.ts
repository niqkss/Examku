import type { QuizItem } from "@/components/spm-quiz-runner";

import type { SpmQuestion } from "./spm-data";
import type { Paper2SectionQuestion } from "./spm-physics-2024";

export const PHYSICS_2025_K1_QUESTIONS: SpmQuestion[] = [
  {
    id: "phy-2025-k1-1",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q1",
    question: {
      en: "Which of the following quantities is correctly classified as Base or Derived?",
      ms: "Antara kuantiti berikut, yang manakah betul dikelaskan sebagai Asas atau Terbitan?",
    },
    options: [
      { id: "a", text: { en: "Volume — Base", ms: "Isi padu — Asas" }, correct: false },
      { id: "b", text: { en: "Amount of substance — Derived", ms: "Kuantiti bahan — Terbitan" }, correct: false },
      { id: "c", text: { en: "Electric current — Derived", ms: "Arus elektrik — Terbitan" }, correct: false },
      { id: "d", text: { en: "Luminous intensity — Base", ms: "Keamatan berluminositi — Asas" }, correct: true },
    ],
    explanation: {
      en: "Luminous intensity (candela), amount of substance, and electric current are SI base quantities, while volume is a derived quantity.",
      ms: "Keamatan berluminositi ialah salah satu daripada 7 kuantiti asas SI; isi padu ialah kuantiti terbitan.",
    },
  },
  {
    id: "phy-2025-k1-2",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q2",
    question: {
      en: "A dog shakes its body vigorously to remove water droplets from its fur. Which physics law explains this situation?",
      ms: "Seekor anjing menggoncang badannya untuk menyingkirkan air dari bulunya. Hukum fizik manakah yang betul bagi menerangkan situasi tersebut?",
    },
    options: [
      { id: "a", text: { en: "Newton's First Law of Motion", ms: "Hukum Gerakan Newton Pertama" }, correct: true },
      { id: "b", text: { en: "Newton's Second Law of Motion", ms: "Hukum Gerakan Newton Kedua" }, correct: false },
      { id: "c", text: { en: "Newton's Third Law of Motion", ms: "Hukum Gerakan Newton Ketiga" }, correct: false },
      { id: "d", text: { en: "Newton's Universal Law of Gravitation", ms: "Hukum Kegravitian Semesta Newton" }, correct: false },
    ],
    explanation: {
      en: "By Newton's First Law (inertia), water droplets tend to remain in motion when the dog's fur suddenly reverses direction, flinging them off.",
      ms: "Mengikut Hukum Gerakan Newton Pertama (inersia), titisan air mengekalkan keadaan gerakannya apabila bulu berubah arah secara tiba-tiba.",
    },
  },
  {
    id: "phy-2025-k1-3",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q3",
    question: {
      en: "A glass slips from a person's hand and falls freely towards the floor. Which statement is correct about the motion of the glass?",
      ms: "Sebiji gelas terlepas daripada tangan dan jatuh bebas. Pernyataan manakah mengenai jenis gerakan gelas tersebut adalah betul?",
    },
    options: [
      { id: "a", text: { en: "Uniform acceleration", ms: "Pecutan seragam" }, correct: true },
      { id: "b", text: { en: "Uniform velocity", ms: "Halaju seragam" }, correct: false },
      { id: "c", text: { en: "Increasing acceleration", ms: "Pecutan meningkat" }, correct: false },
      { id: "d", text: { en: "Decreasing velocity", ms: "Halaju berkurang" }, correct: false },
    ],
    explanation: {
      en: "A freely falling object accelerates downwards at constant gravitational acceleration g = 9.81 m s⁻² (uniform acceleration).",
      ms: "Objek jatuh bebas mengalami pecutan graviti malar g = 9.81 m s⁻² (pecutan seragam).",
    },
  },
  {
    id: "phy-2025-k1-4",
    type: "KBAT",
    yearTag: "SPM 2025 K1 • Q4",
    question: {
      en: "A paintball bullet of mass 3.6 g is shot with a velocity of 90 m s⁻¹ from a rifle of mass 2.24 kg. What is the recoil velocity of the rifle?",
      ms: "Peluru paintball berjisim 3.6 g ditembak dengan halaju 90 m s⁻¹ daripada senapang berjisim 2.24 kg. Apakah halaju sentakan senapang itu?",
    },
    options: [
      { id: "a", text: { en: "−2.38 m s⁻¹", ms: "−2.38 m s⁻¹" }, correct: false },
      { id: "b", text: { en: "−1.45 m s⁻¹", ms: "−1.45 m s⁻¹" }, correct: false },
      { id: "c", text: { en: "−0.24 m s⁻¹", ms: "−0.24 m s⁻¹" }, correct: false },
      { id: "d", text: { en: "−0.14 m s⁻¹", ms: "−0.14 m s⁻¹" }, correct: true },
    ],
    explanation: {
      en: "By conservation of momentum: 0 = m₁v₁ + m₂v₂ → 2240 v₁ = −3.6 × 90 → v₁ = −324 / 2240 = −0.14 m s⁻¹.",
      ms: "Keabadian momentum: 0 = 2240 v₁ + 3.6(90) → v₁ = −0.14 m s⁻¹.",
    },
  },
  {
    id: "phy-2025-k1-5",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q5",
    question: {
      en: "Residents of cluster terrace houses experience greater heat effects than normal terrace houses. What modification helps reduce the indoor temperature?",
      ms: "Penghuni rumah teres kluster menerima kesan panas lebih tinggi berbanding rumah teres biasa. Pengubahsuaian manakah sesuai untuk mengurangkan suhu panas dalam rumah?",
    },
    options: [
      { id: "a", text: { en: "Use construction materials that have low specific heat capacity", ms: "Gunakan bahan binaan bermuatan haba tentu rendah" }, correct: false },
      { id: "b", text: { en: "Use construction materials that have high specific heat capacity", ms: "Gunakan bahan binaan bermuatan haba tentu tinggi" }, correct: true },
      { id: "c", text: { en: "Use construction materials that have low specific latent heat", ms: "Gunakan bahan binaan berhaba pendam tentu rendah" }, correct: false },
      { id: "d", text: { en: "Use construction materials that have high specific latent heat", ms: "Gunakan bahan binaan berhaba pendam tentu tinggi" }, correct: false },
    ],
    explanation: {
      en: "Materials with high specific heat capacity absorb a large amount of solar heat with only a small temperature rise, keeping the house cooler.",
      ms: "Bahan bermuatan haba tentu tinggi menyerap banyak haba dengan kenaikan suhu yang kecil, menyebabkan rumah lambat panas.",
    },
  },
  {
    id: "phy-2025-k1-6",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q6",
    question: {
      en: "What modification should be done to a hydraulic jack so that it can lift a car with a greater mass?",
      ms: "Apakah pengubahsuaian yang perlu dilakukan terhadap jek hidraulik untuk mengangkat kereta berjisim lebih besar?",
    },
    options: [
      { id: "a", text: { en: "Increase surface area of big piston", ms: "Menambahkan luas permukaan omboh besar" }, correct: true },
      { id: "b", text: { en: "Increase volume of fluid reservoir", ms: "Menambahkan isi padu takungan bendalir" }, correct: false },
      { id: "c", text: { en: "Use smaller input force", ms: "Menggunakan daya input yang lebih kecil" }, correct: false },
      { id: "d", text: { en: "Use fluid with low density", ms: "Menggunakan bendalir berketumpatan rendah" }, correct: false },
    ],
    explanation: {
      en: "By Pascal's principle, F₂ = F₁(A₂/A₁). Increasing the area A₂ of the large piston multiplies the output lifting force.",
      ms: "Berdasarkan Prinsip Pascal F₂ = F₁(A₂/A₁), menambahkan luas permukaan omboh besar menghasilkan daya angkat lebih besar.",
    },
  },
  {
    id: "phy-2025-k1-7",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q7",
    question: {
      en: "An athlete spins a hammer throw metal ball in a horizontal circular motion. What is the correct direction of the centripetal force F acting on the metal ball?",
      ms: "Seorang atlet acara baling tukul besi memutarkan bola besi dalam gerakan membulat. Apakah arah yang betul bagi daya memusat F yang bertindak ke atas bola besi itu?",
    },
    options: [
      { id: "a", text: { en: "Vertically upwards perpendicular to the circle", ms: "Menegak ke atas berserenjang dengan bulatan" }, correct: false },
      { id: "b", text: { en: "Along the wire towards the centre of the circular path", ms: "Sepanjang dawai ke arah pusat lintasan membulat" }, correct: true },
      { id: "c", text: { en: "Along the wire outwards away from the centre", ms: "Sepanjang dawai keluar menjauhi pusat" }, correct: false },
      { id: "d", text: { en: "Tangent to the circle in the direction of motion", ms: "Garis tangen mengikut arah gerakan" }, correct: false },
    ],
    explanation: {
      en: "Centripetal force always acts along the radius directed towards the centre of the circular path.",
      ms: "Daya memusat sentiasa bertindak ke arah pusat lintasan membulat.",
    },
  },
  {
    id: "phy-2025-k1-8",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q8",
    question: {
      en: "Planet X orbits the Sun in an elliptical path, sweeping out shaded areas A₁ (arc MN), A₂ (arc OP), and A₃ (arc QR) in equal time intervals. Which statement is correct?",
      ms: "Planet X mengorbit Matahari dalam laluan elips melalui lengkok MN (luas A₁), OP (luas A₂) dan QR (luas A₃) dalam selang masa yang sama. Pernyataan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "Linear speed at MN = OP = QR", ms: "Laju linear pada MN = OP = QR" }, correct: false },
      { id: "b", text: { en: "Linear speed at OP < QR < MN", ms: "Laju linear pada OP < QR < MN" }, correct: false },
      { id: "c", text: { en: "The area A₁ = A₂ = A₃", ms: "Luas A₁ = A₂ = A₃" }, correct: true },
      { id: "d", text: { en: "The area A₂ > A₃ > A₁", ms: "Luas A₂ > A₃ > A₁" }, correct: false },
    ],
    explanation: {
      en: "By Kepler's Second Law, a line joining a planet and the Sun sweeps out equal areas in equal intervals of time (A₁ = A₂ = A₃).",
      ms: "Mengikut Hukum Kepler Kedua, garis yang menyambungkan planet dan Matahari mencakupi luas yang sama dalam selang masa yang sama (A₁ = A₂ = A₃).",
    },
  },
  {
    id: "phy-2025-k1-9",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q9",
    question: {
      en: "Study the statement: 'An object takes a longer time to cool.' Which explanation is correct?",
      ms: "Kaji pernyataan: 'Satu objek mengambil masa yang lebih panjang untuk menyejuk.' Penjelasan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "Latent heat of object is low", ms: "Haba pendam objek rendah" }, correct: false },
      { id: "b", text: { en: "Latent heat of object is high", ms: "Haba pendam objek tinggi" }, correct: false },
      { id: "c", text: { en: "Heat capacity of object is low", ms: "Muatan haba objek rendah" }, correct: false },
      { id: "d", text: { en: "Heat capacity of object is high", ms: "Muatan haba objek tinggi" }, correct: true },
    ],
    explanation: {
      en: "An object with high heat capacity stores more thermal energy per degree Celsius and therefore takes longer to cool down.",
      ms: "Objek bermuatan haba tinggi menyimpan lebih banyak haba bagi setiap darjah suhu lalu mengambil masa lebih lama untuk menyejuk.",
    },
  },
  {
    id: "phy-2025-k1-10",
    type: "KBAT",
    yearTag: "SPM 2025 K1 • Q10",
    question: {
      en: "A metal of mass 0.5 kg is heated until its temperature reaches 300°C. If the heat supplied is 42 kJ and its specific heat capacity is 300 J kg⁻¹ °C⁻¹, what is the initial temperature of the metal?",
      ms: "Sebuah logam berjisim 0.5 kg dipanaskan sehingga mencapai 300°C. Jika haba dibekalkan ialah 42 kJ dan muatan haba tentu ialah 300 J kg⁻¹ °C⁻¹, berapakah suhu awal logam tersebut?",
    },
    options: [
      { id: "a", text: { en: "3.6°C", ms: "3.6°C" }, correct: false },
      { id: "b", text: { en: "20.0°C", ms: "20.0°C" }, correct: true },
      { id: "c", text: { en: "150.0°C", ms: "150.0°C" }, correct: false },
      { id: "d", text: { en: "280.0°C", ms: "280.0°C" }, correct: false },
    ],
    explanation: {
      en: "Q = mcΔθ → 42 000 = 0.5 × 300 × Δθ → Δθ = 280°C. Initial temperature = 300 − 280 = 20.0°C.",
      ms: "Δθ = 42 000 / (0.5 × 300) = 280°C. Suhu awal = 300 − 280 = 20.0°C.",
    },
  },
  {
    id: "phy-2025-k1-11",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q11",
    question: {
      en: "The piston of a sealed syringe connected to a pressure gauge is pushed inwards, reducing gas volume and increasing the pressure gauge reading (at constant temperature). Which gas law explains this?",
      ms: "Omboh picagari bertutup yang disambung ke tolok tekanan ditolak ke dalam menyebabkan bacaan tolok tekanan meningkat (suhu malar). Hukum gas manakah menerangkan situasi tersebut?",
    },
    options: [
      { id: "a", text: { en: "Boyle's Law", ms: "Hukum Boyle" }, correct: true },
      { id: "b", text: { en: "Charles' Law", ms: "Hukum Charles" }, correct: false },
      { id: "c", text: { en: "Gay-Lussac's Law", ms: "Hukum Gay-Lussac" }, correct: false },
    ],
    explanation: {
      en: "Boyle's Law states that pressure is inversely proportional to volume for a fixed mass of gas at constant temperature (PV = constant).",
      ms: "Hukum Boyle menyatakan tekanan gas berkadar songsang dengan isi padu bagi jisim gas tetap pada suhu malar.",
    },
  },
  {
    id: "phy-2025-k1-12",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q12",
    question: {
      en: "Air is blown through a straw into ethanol inside a glass cup, forming water droplets outside the cup due to cooling. What happens to the ethanol when air is blown into it?",
      ms: "Udara ditiup ke dalam etanol di dalam cawan kaca sehingga titisan air terbentuk di luar cawan. Apakah berlaku kepada etanol semasa udara ditiup ke dalamnya?",
    },
    options: [
      { id: "a", text: { en: "Ethanol molecules release specific latent heat of fusion to form bonds", ms: "Molekul etanol membebaskan haba pendam tentu pelakuran untuk membentuk ikatan" }, correct: false },
      { id: "b", text: { en: "Ethanol molecules absorb specific latent heat of fusion to break bonds", ms: "Molekul etanol menyerap haba pendam tentu pelakuran untuk memutuskan ikatan" }, correct: false },
      { id: "c", text: { en: "Ethanol molecules release specific latent heat of vaporisation to form bonds", ms: "Molekul etanol membebaskan haba pendam tentu pengewapan untuk membentuk ikatan" }, correct: false },
      { id: "d", text: { en: "Ethanol molecules absorb specific latent heat of vaporisation to break the bond between molecules", ms: "Molekul etanol menyerap haba pendam tentu pengewapan untuk memutuskan ikatan antara molekul" }, correct: true },
    ],
    explanation: {
      en: "Evaporation of ethanol absorbs latent heat of vaporisation from the ethanol and cup to break intermolecular bonds, cooling the cup.",
      ms: "Penyejatan etanol menyerap haba pendam tentu pengewapan daripada etanol dan cawan untuk memutuskan ikatan antara molekul.",
    },
  },
  {
    id: "phy-2025-k1-13",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q13",
    question: {
      en: "Part of the electromagnetic spectrum shows Gamma ray → X-ray → Ultraviolet Ray from P to Q (and the reverse direction from R to S). How do wavelength (from P to Q) and wave frequency (from R to S) change?",
      ms: "Spektrum elektromagnet menunjukkan Sinar gama → Sinar-X → Ultraungu dari P ke Q (dan arah bertentangan dari R ke S). Bagaimanakah panjang gelombang (P ke Q) dan frekuensi gelombang (R ke S) berubah?",
    },
    options: [
      { id: "a", text: { en: "P to Q: Increases | R to S: Increases", ms: "P ke Q: Bertambah | R ke S: Bertambah" }, correct: true },
      { id: "b", text: { en: "P to Q: Decreases | R to S: Decreases", ms: "P ke Q: Berkurang | R ke S: Berkurang" }, correct: false },
      { id: "c", text: { en: "P to Q: Increases | R to S: No change", ms: "P ke Q: Bertambah | R ke S: Tiada perubahan" }, correct: false },
      { id: "d", text: { en: "P to Q: No change | R to S: Decreases", ms: "P ke Q: Tiada perubahan | R ke S: Berkurang" }, correct: false },
    ],
    explanation: {
      en: "From Gamma ray to Ultraviolet (P to Q), wavelength increases; from Ultraviolet to Gamma ray (R to S), wave frequency increases.",
      ms: "Dari sinar gama ke ultraungu (P ke Q), panjang gelombang bertambah; dari ultraungu ke sinar gama (R ke S), frekuensi bertambah.",
    },
  },
  {
    id: "phy-2025-k1-14",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q14",
    question: {
      en: "A spring with a load experiences loss of energy when it oscillates up and down in water. Which phenomenon occurs?",
      ms: "Spring dengan beban mengalami kehilangan tenaga apabila berayun ke atas dan ke bawah dalam air. Fenomena manakah yang berlaku?",
    },
    options: [
      { id: "a", text: { en: "Resonance", ms: "Resonans" }, correct: false },
      { id: "b", text: { en: "Damping", ms: "Pelembapan" }, correct: true },
      { id: "c", text: { en: "Conservation of energy", ms: "Keabadian tenaga" }, correct: false },
      { id: "d", text: { en: "Conservation of momentum", ms: "Keabadian momentum" }, correct: false },
    ],
    explanation: {
      en: "Damping occurs when an oscillating system loses energy to resistive forces (water drag), decreasing its amplitude over time.",
      ms: "Pelembapan berlaku apabila sistem ayunan kehilangan tenaga akibat rintangan air, mengurangkan amplitud.",
    },
  },
  {
    id: "phy-2025-k1-15",
    type: "KBAT",
    yearTag: "SPM 2025 K1 • Q15",
    question: {
      en: "A mercury manometer connected to a gas supply has the open left column at 30 cm and the gas-side right column at 10 cm (atmospheric pressure = 75 cmHg). What is the pressure at point P inside the gas side?",
      ms: "Manometer merkuri disambung ke bekalan gas menunjukkan paras merkuri di lengan kiri (terbuka) pada 30 cm dan lengan kanan (gas) pada 10 cm (tekanan atmosfera = 75 cmHg). Berapakah nilai tekanan pada titik P?",
    },
    options: [
      { id: "a", text: { en: "75 cmHg", ms: "75 cmHg" }, correct: false },
      { id: "b", text: { en: "85 cmHg", ms: "85 cmHg" }, correct: false },
      { id: "c", text: { en: "95 cmHg", ms: "95 cmHg" }, correct: true },
      { id: "d", text: { en: "105 cmHg", ms: "105 cmHg" }, correct: false },
    ],
    explanation: {
      en: "Height difference h = 30 − 10 = 20 cm. Since the gas-side mercury level is lower, P_gas = P_atm + h = 75 + 20 = 95 cmHg.",
      ms: "Perbezaan ketinggian = 30 − 10 = 20 cm. P_gas = 75 + 20 = 95 cmHg.",
    },
  },
  {
    id: "phy-2025-k1-16",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q16",
    question: {
      en: "Plane water waves propagate through a small gap (diffraction). Which characteristic of the waves is correct after passing through the gap?",
      ms: "Gelombang air merambat melalui satu celah kecil. Ciri gelombang manakah yang betul selepas melalui celah tersebut?",
    },
    options: [
      { id: "a", text: { en: "Frequency decreases", ms: "Frekuensi berkurang" }, correct: false },
      { id: "b", text: { en: "Wavelength decreases", ms: "Panjang gelombang berkurang" }, correct: false },
      { id: "c", text: { en: "Speed of waves decreases", ms: "Kelajuan gelombang berkurang" }, correct: false },
      { id: "d", text: { en: "Amplitude decreases", ms: "Amplitud berkurang" }, correct: true },
    ],
    explanation: {
      en: "During diffraction, frequency, wavelength, and speed remain unchanged, while amplitude decreases because wave energy spreads over a wider area.",
      ms: "Selepas pembelauan, frekuensi, panjang gelombang dan kelajuan kekal sama, manakala amplitud berkurang kerana tenaga tersebar lebih luas.",
    },
  },
  {
    id: "phy-2025-k1-17",
    type: "KBAT",
    yearTag: "SPM 2025 K1 • Q17",
    question: {
      en: "A boy walks along line RS at D = 3.0 m in front of two loudspeakers separated by a = 150 cm and hears consecutive loud sounds separated by x = 2.0 cm. What is the wavelength of the sound wave?",
      ms: "Seorang budak berjalan di satah RS pada jarak D = 3.0 m di hadapan dua pembesar suara berjarak a = 150 cm dan mendengar bunyi kuat berturutan pada jarak x = 2.0 cm. Apakah panjang gelombang bunyi itu?",
    },
    options: [
      { id: "a", text: { en: "0.01 m", ms: "0.01 m" }, correct: true },
      { id: "b", text: { en: "0.04 m", ms: "0.04 m" }, correct: false },
      { id: "c", text: { en: "1.00 m", ms: "1.00 m" }, correct: false },
      { id: "d", text: { en: "2.25 m", ms: "2.25 m" }, correct: false },
    ],
    explanation: {
      en: "λ = ax / D = (150 cm × 2.0 cm) / 300 cm = 300 / 300 = 1.0 cm = 0.01 m.",
      ms: "λ = ax / D = (150 × 2.0) / 300 = 1.0 cm = 0.01 m.",
    },
  },
  {
    id: "phy-2025-k1-18",
    type: "KBAT",
    yearTag: "SPM 2025 K1 • Q18",
    question: {
      en: "A light ray travels from air into liquid X with angle of incidence i = 49° and angle of refraction r = 30°. What is the refractive index of liquid X?",
      ms: "Sinar cahaya dibiaskan dari udara memasuki cecair X dengan sudut tuju i = 49° dan sudut biasan r = 30°. Apakah indeks biasan bagi cecair X?",
    },
    options: [
      { id: "a", text: { en: "0.61", ms: "0.61" }, correct: false },
      { id: "b", text: { en: "0.66", ms: "0.66" }, correct: false },
      { id: "c", text: { en: "1.51", ms: "1.51" }, correct: true },
      { id: "d", text: { en: "1.64", ms: "1.64" }, correct: false },
    ],
    explanation: {
      en: "By Snell's Law, n = sin i / sin r = sin 49° / sin 30° = 0.7547 / 0.5 = 1.51.",
      ms: "Mengikut Hukum Snell, n = sin 49° / sin 30° = 1.51.",
    },
  },
  {
    id: "phy-2025-k1-19",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q19",
    question: {
      en: "A light ray travels from water towards air through point O at an angle of incidence i larger than the critical angle c of water. What is the correct path of the light ray after point O?",
      ms: "Sinar cahaya ditujukan dari air ke udara melalui titik O dengan sudut tuju i melebihi sudut genting c air. Lintasan manakah betul selepas titik O?",
    },
    options: [
      { id: "a", text: { en: "Refracts into air away from the normal (r > i)", ms: "Dibiaskan ke udara menjauhi normal (r > i)" }, correct: false },
      { id: "b", text: { en: "Refracts slightly into air toward the normal", ms: "Dibiaskan ke udara mendekati normal" }, correct: false },
      { id: "c", text: { en: "Refracts along the 90° water-air boundary", ms: "Dibiaskan sepanjang sempadan air-udara" }, correct: false },
      { id: "d", text: { en: "Undergoes Total Internal Reflection back into the water", ms: "Mengalami Pantulan Dalam Penuh kembali ke dalam air" }, correct: true },
    ],
    explanation: {
      en: "When light travels from optically denser water to air at i > c, Total Internal Reflection occurs and the ray reflects completely back into the water.",
      ms: "Apabila cahaya dari air ke udara mempunyai sudut tuju i > c, pantulan dalam penuh berlaku kembali ke dalam air.",
    },
  },
  {
    id: "phy-2025-k1-20",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q20",
    question: {
      en: "What happens to the size of the image formed by a magnifying glass when object distance u is less than focal length f?",
      ms: "Apakah yang berlaku pada saiz imej sebuah kanta pembesar jika jarak objek u kurang daripada panjang fokus f kanta?",
    },
    options: [
      { id: "a", text: { en: "Magnified", ms: "Diperbesar" }, correct: true },
      { id: "b", text: { en: "Diminished", ms: "Diperkecil" }, correct: false },
      { id: "c", text: { en: "Same size", ms: "Sama saiz" }, correct: false },
    ],
    explanation: {
      en: "When u < f for a convex magnifying lens, the image formed is virtual, upright, and magnified.",
      ms: "Apabila u < f bagi kanta pembesar, imej yang terbentuk adalah maya, tegak dan diperbesar.",
    },
  },
  {
    id: "phy-2025-k1-21",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q21",
    question: {
      en: "A compound microscope uses objective lens L₁ and eyepiece lens L₂ (with f_o < f_e, distance between lenses > f_o + f_e, object at f_o < u < 2f_o). Which statement is correct?",
      ms: "Mikroskop majmuk menggunakan kanta objek L₁ dan kanta mata L₂ (f_o < f_e, jarak antara kanta > f_o + f_e, f_o < u < 2f_o). Pernyataan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "Final image formed is real and magnified", ms: "Imej akhir yang terbentuk adalah nyata dan diperbesar" }, correct: false },
      { id: "b", text: { en: "Distance between L₁ and L₂ = f_o + f_e", ms: "Jarak antara L₁ dan L₂ = f_o + f_e" }, correct: false },
      { id: "c", text: { en: "Object distance < f_o", ms: "Jarak objek < f_o" }, correct: false },
      { id: "d", text: { en: "Thickness of lens L₁ > L₂", ms: "Ketebalan kanta L₁ > L₂" }, correct: true },
    ],
    explanation: {
      en: "In a compound microscope, objective lens L₁ has a shorter focal length (higher optical power) and is thicker than eyepiece L₂.",
      ms: "Kanta objek L₁ mempunyai panjang fokus lebih pendek (kuasa lebih tinggi) dan lebih tebal daripada kanta mata L₂.",
    },
  },
  {
    id: "phy-2025-k1-22",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q22",
    question: {
      en: "Two helium-filled balloons of different sizes float stationary in the air. Which statement is correct?",
      ms: "Dua biji belon berlainan saiz berisi gas helium dilepaskan dan pegun di udara. Pernyataan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "Weight of balloon increases, buoyant force increases", ms: "Berat belon bertambah, daya apungan bertambah" }, correct: true },
      { id: "b", text: { en: "Volume of air displaced decreases, buoyant force decreases", ms: "Isi padu udara tersesar berkurang, daya apungan berkurang" }, correct: false },
      { id: "c", text: { en: "Weight of balloon increases, weight of air displaced increases", ms: "Berat belon bertambah, berat udara tersesar bertambah" }, correct: false },
      { id: "d", text: { en: "Volume of air displaced decreases, weight of air displaced increases", ms: "Isi padu udara tersesar berkurang, berat udara tersesar bertambah" }, correct: false },
    ],
    explanation: {
      en: "When stationary in air, forces are balanced so buoyant force equals weight (F_B = W): as balloon weight increases, buoyant force also increases.",
      ms: "Apabila pegun di udara, F_B = W: semakin bertambah berat belon, semakin bertambah daya apungan.",
    },
  },
  {
    id: "phy-2025-k1-23",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q23",
    question: {
      en: "Which situations show forces in equilibrium? (I: A clock hangs on a wall, II: A hot air balloon accelerates upward, III: A bike runs down a hill at uniform velocity, IV: An aeroplane accelerates in the air)",
      ms: "Situasi manakah menunjukkan daya berada dalam keseimbangan? (I: Jam tergantung di dinding, II: Belon udara panas memecut ke atas, III: Basikal menuruni bukit dengan halaju seragam, IV: Kapal terbang memecut di udara)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and III", ms: "I dan III" }, correct: true },
      { id: "c", text: { en: "II and IV", ms: "II dan IV" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Forces are in equilibrium when an object is at rest (I: hanging clock) or moving at uniform velocity (III: bike at uniform velocity), where net force = 0.",
      ms: "Daya seimbang apabila objek pegun (I) atau bergerak dengan halaju seragam (III).",
    },
  },
  {
    id: "phy-2025-k1-24",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q24",
    question: {
      en: "Diagram 18(a) shows a cooling curve (flat phase QR at boiling point) and Diagram 18(b) shows a heating curve (flat phase QR at melting point). Which pair correctly explains phase QR?",
      ms: "Rajah 18(a) menunjukkan lengkung penyejukan (fasa QR pada takat didih) dan Rajah 18(b) menunjukkan lengkung pemanasan (fasa QR pada takat lebur). Pernyataan manakah betul menerangkan fasa QR?",
    },
    options: [
      { id: "a", text: { en: "18(a): Heat released to increase KE | 18(b): Heat absorbed to increase KE", ms: "18(a): Haba dibebas tingkatkan tenaga kinetik | 18(b): Haba diserap tingkatkan tenaga kinetik" }, correct: false },
      { id: "b", text: { en: "18(a): Heat released to decrease KE | 18(b): Heat absorbed to decrease KE", ms: "18(a): Haba dibebas kurangkan tenaga kinetik | 18(b): Haba diserap kurangkan tenaga kinetik" }, correct: false },
      { id: "c", text: { en: "18(a): Heat is released but kinetic energy of molecules unchanged | 18(b): Heat is absorbed but kinetic energy of molecules unchanged", ms: "18(a): Haba dibebaskan tetapi tenaga kinetik molekul tidak berubah | 18(b): Haba diserap tetapi tenaga kinetik molekul tidak berubah" }, correct: true },
      { id: "d", text: { en: "18(a): Heat released to weaken bonds | 18(b): Heat absorbed to strengthen bonds", ms: "18(a): Haba dibebas lemahkan ikatan | 18(b): Haba diserap kuatkan ikatan" }, correct: false },
    ],
    explanation: {
      en: "During a phase change (flat line QR), temperature and average molecular kinetic energy remain constant while latent heat is released (cooling) or absorbed (heating).",
      ms: "Semasa perubahan fasa pada QR, suhu dan tenaga kinetik molekul tidak berubah manakala haba pendam dibebaskan (penyejukan) atau diserap (pemanasan).",
    },
  },
  {
    id: "phy-2025-k1-25",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q25",
    question: {
      en: "A siphon transfers water from an aquarium to a lower bucket. Point X is at the water surface inside the aquarium, and point Y is at the top bend of the siphon tube above the water level. Which statement explains why water flows?",
      ms: "Sifon memindahkan air dari akuarium ke baldi. Titik X berada di permukaan air dalam akuarium dan titik Y di bahagian atas lengkok tiub sifon. Pernyataan manakah menerangkan situasi tersebut?",
    },
    options: [
      { id: "a", text: { en: "Pressure at point X < pressure at point Y", ms: "Tekanan di titik X < tekanan di titik Y" }, correct: false },
      { id: "b", text: { en: "Pressure at point Y < pressure at point X", ms: "Tekanan di titik Y < tekanan di titik X" }, correct: true },
      { id: "c", text: { en: "Pressure at point X = pressure at point Y", ms: "Tekanan di titik X = tekanan di titik Y" }, correct: false },
    ],
    explanation: {
      en: "Point Y is higher than the water surface X, so pressure at Y is lower than atmospheric pressure at X, pushing water up the siphon tube from X to Y.",
      ms: "Tekanan di titik Y lebih rendah daripada tekanan atmosfera di titik X, membolehkan air mengalir naik melalui sifon.",
    },
  },
  {
    id: "phy-2025-k1-26",
    type: "KBAT",
    yearTag: "SPM 2025 K1 • Q26",
    question: {
      en: "A 6 V transistor potential-divider circuit has a 10 kΩ resistor in series with an LDR. When the LDR detects light, the potential difference across the LDR is 1.2 V. What is the resistance of the LDR?",
      ms: "Litar transistor 6 V mempunyai perintang 10 kΩ bersiri dengan perintang peka cahaya (PPC). Apabila PPC mengesan cahaya, beza keupayaan PPC ialah 1.2 V. Apakah nilai rintangan PPC?",
    },
    options: [
      { id: "a", text: { en: "0.25 kΩ", ms: "0.25 kΩ" }, correct: false },
      { id: "b", text: { en: "0.83 kΩ", ms: "0.83 kΩ" }, correct: false },
      { id: "c", text: { en: "2.50 kΩ", ms: "2.50 kΩ" }, correct: true },
      { id: "d", text: { en: "6.50 kΩ", ms: "6.50 kΩ" }, correct: false },
    ],
    explanation: {
      en: "V across 10 kΩ = 6 − 1.2 = 4.8 V. R_LDR = (1.2 / 4.8) × 10 kΩ = 2.50 kΩ.",
      ms: "Voltan merentasi 10 kΩ = 4.8 V. R_PPC = (1.2 / 4.8) × 10 kΩ = 2.50 kΩ.",
    },
  },
  {
    id: "phy-2025-k1-27",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q27",
    question: {
      en: "A truck uses a hydraulic system to lift its tipper bed and unload sand at a construction area. What is the physics principle involved?",
      ms: "Sebuah trak menggunakan sistem hidraulik untuk menurunkan pasir dari pelonggok di kawasan pembinaan. Apakah prinsip fizik yang terlibat?",
    },
    options: [
      { id: "a", text: { en: "Principle of Conservation of Momentum", ms: "Prinsip Keabadian Momentum" }, correct: false },
      { id: "b", text: { en: "Archimedes' Principle", ms: "Prinsip Archimedes" }, correct: false },
      { id: "c", text: { en: "Bernoulli's Principle", ms: "Prinsip Bernoulli" }, correct: false },
      { id: "d", text: { en: "Pascal's Principle", ms: "Prinsip Pascal" }, correct: true },
    ],
    explanation: {
      en: "Hydraulic systems operate using Pascal's principle, where pressure applied to an enclosed fluid is transmitted uniformly throughout the fluid.",
      ms: "Sistem hidraulik beroperasi berdasarkan Prinsip Pascal (tekanan dipindahkan secara seragam dalam bendalir tertutup).",
    },
  },
  {
    id: "phy-2025-k1-28",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q28",
    question: {
      en: "A copper coil connected to a galvanometer rotates between opposite magnet poles at 40 rotations/s in Diagram 22(a) and 80 rotations/s in Diagram 22(b). Which statement is correct?",
      ms: "Gegelung kuprum disambung ke galvanometer berputar antara kutub magnet pada 40 putaran/s dalam Rajah 22(a) dan 80 putaran/s dalam Rajah 22(b). Pernyataan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "Speed of rotation of the coil increases, magnitude of induced e.m.f. increases", ms: "Kelajuan putaran bertambah, magnitud d.g.e. aruhan bertambah" }, correct: true },
      { id: "b", text: { en: "Distance between magnets increases, magnitude of induced e.m.f. increases", ms: "Jarak antara magnet bertambah, magnitud d.g.e. aruhan bertambah" }, correct: false },
      { id: "c", text: { en: "Strength of magnetic field increases, magnitude of induced e.m.f. decreases", ms: "Kekuatan medan magnet bertambah, magnitud d.g.e. aruhan berkurang" }, correct: false },
      { id: "d", text: { en: "Magnitude of induced current decreases, magnitude of induced e.m.f. increases", ms: "Magnitud arus aruhan berkurang, magnitud d.g.e. aruhan bertambah" }, correct: false },
    ],
    explanation: {
      en: "By Faraday's law, rotating the coil faster increases the rate of cutting of magnetic flux, increasing the magnitude of induced e.m.f.",
      ms: "Mengikut Hukum Faraday, kelajuan putaran lebih tinggi meningkatkan kadar pemotongan fluks magnet dan magnitud d.g.e. aruhan.",
    },
  },
  {
    id: "phy-2025-k1-29",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q29",
    question: {
      en: "A metal-coated polystyrene ball oscillates between two metal plates at the same separation, at 2 kV E.H.T. (v = 2 m s⁻¹) vs 3 kV E.H.T. (v = 5 m s⁻¹). Which statement is correct?",
      ms: "Bola polistirena bersalut logam berayun antara dua plat logam berjarak sama pada V.L.T. 2 kV (v = 2 m s⁻¹) berbanding 3 kV (v = 5 m s⁻¹). Pernyataan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "E.H.T. power supply increases, number of charges on metal plate decreases", ms: "Bekalan V.L.T. bertambah, bilangan cas pada plat logam berkurang" }, correct: false },
      { id: "b", text: { en: "Number of charges on metal plates increases, velocity of oscillation decreases", ms: "Bilangan cas pada plat bertambah, halaju ayunan berkurang" }, correct: false },
      { id: "c", text: { en: "Velocity of oscillation increases, strength of electric field decreases", ms: "Halaju ayunan bertambah, kekuatan medan elektrik berkurang" }, correct: false },
      { id: "d", text: { en: "Strength of electric field between two metal plates increases, number of charges on metal plates increases", ms: "Kekuatan medan elektrik antara dua plat logam bertambah, bilangan cas pada plat logam bertambah" }, correct: true },
    ],
    explanation: {
      en: "Higher E.H.T. voltage places more charges on the metal plates and increases electric field strength E = V/d, making the ball oscillate faster.",
      ms: "Voltan V.L.T. lebih tinggi meningkatkan bilangan cas pada plat logam dan kekuatan medan elektrik E = V/d.",
    },
  },
  {
    id: "phy-2025-k1-30",
    type: "KBAT",
    yearTag: "SPM 2025 K1 • Q30",
    question: {
      en: "A cell of e.m.f. ε = 3.0 V is connected to a 4.0 Ω resistor and an ammeter reads 0.7 A. What is the internal resistance of the circuit?",
      ms: "Sel kering ber-d.g.e. ε = 3.0 V disambung kepada perintang R = 4.0 Ω dengan bacaan ammeter 0.7 A. Berapakah rintangan dalam bagi litar tersebut?",
    },
    options: [
      { id: "a", text: { en: "0.29 Ω", ms: "0.29 Ω" }, correct: true },
      { id: "b", text: { en: "1.33 Ω", ms: "1.33 Ω" }, correct: false },
      { id: "c", text: { en: "4.00 Ω", ms: "4.00 Ω" }, correct: false },
      { id: "d", text: { en: "4.28 Ω", ms: "4.28 Ω" }, correct: false },
    ],
    explanation: {
      en: "ε = I(R + r) → 3.0 = 0.7(4.0 + r) → r = (3.0 / 0.7) − 4.0 = 4.286 − 4.0 = 0.29 Ω.",
      ms: "ε = I(R + r) → r = (3.0 / 0.7) − 4.0 = 0.29 Ω.",
    },
  },
  {
    id: "phy-2025-k1-31",
    type: "KBAT",
    yearTag: "SPM 2025 K1 • Q31",
    question: {
      en: "A washing machine specification label states: Voltage 240 V 50 Hz, Power 600 W. What is the electrical energy usage in 0.5 hour?",
      ms: "Label spesifikasi mesin basuh menyatakan: Voltan 240 V 50 Hz, Kuasa 600 W. Berapakah tenaga elektrik yang digunakan dalam masa 0.5 jam?",
    },
    options: [
      { id: "a", text: { en: "1.20 kWh", ms: "1.20 kWh" }, correct: false },
      { id: "b", text: { en: "0.48 kWh", ms: "0.48 kWh" }, correct: false },
      { id: "c", text: { en: "0.30 kWh", ms: "0.30 kWh" }, correct: true },
      { id: "d", text: { en: "0.12 kWh", ms: "0.12 kWh" }, correct: false },
    ],
    explanation: {
      en: "Power P = 600 W = 0.6 kW. Energy E = Pt = 0.6 kW × 0.5 h = 0.30 kWh.",
      ms: "Kuasa P = 0.6 kW. Tenaga E = Pt = 0.6 × 0.5 = 0.30 kWh.",
    },
  },
  {
    id: "phy-2025-k1-32",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q32",
    question: {
      en: "A catapult field exerts an upward force F on a current-carrying conductor placed between North and South magnet poles. Which factor increases the magnitude of force F?",
      ms: "Medan lastik menghasilkan daya F pada konduktor pembawa arus antara kutub Utara dan Selatan magnet. Faktor manakah meningkatkan magnitud daya F?",
    },
    options: [
      { id: "a", text: { en: "Increase the magnitude of current", ms: "Menambahkan magnitud arus" }, correct: true },
      { id: "b", text: { en: "Increase the distance between two magnets", ms: "Menambahkan jarak antara dua magnet" }, correct: false },
      { id: "c", text: { en: "Decrease the diameter of the current-carrying conductor", ms: "Mengurangkan diameter konduktor pembawa arus" }, correct: false },
      { id: "d", text: { en: "Use a longer current-carrying conductor", ms: "Menggunakan konduktor pembawa arus yang lebih panjang" }, correct: false },
    ],
    explanation: {
      en: "Increasing the current magnitude strengthens the magnetic field around the wire, increasing the resultant catapult force F.",
      ms: "Menambahkan magnitud arus menguatkan medan magnet di sekeliling konduktor dan meningkatkan daya lastik F.",
    },
  },
  {
    id: "phy-2025-k1-33",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q33",
    question: {
      en: "Which statement shows a similarity between the working principle of a direct current generator and an alternating current generator?",
      ms: "Antara yang berikut, yang manakah menunjukkan persamaan antara prinsip kerja penjana arus terus dengan penjana arus ulang-alik?",
    },
    options: [
      { id: "a", text: { en: "Slip rings are always connected to the same carbon brush", ms: "Gelang-gelang gelincir sentiasa bersentuhan dengan berus karbon yang sama" }, correct: false },
      { id: "b", text: { en: "Ends of the coil are connected to two slip rings", ms: "Hujung gegelung disambung kepada dua gelang gelincir" }, correct: false },
      { id: "c", text: { en: "Coil is rotated by an external force", ms: "Gegelung diputarkan oleh daya luar" }, correct: true },
      { id: "d", text: { en: "Output is alternating current", ms: "Output ialah arus ulang-alik" }, correct: false },
    ],
    explanation: {
      en: "Both AC and DC generators convert mechanical energy to electrical energy via electromagnetic induction when the coil is rotated by an external force.",
      ms: "Kedua-dua penjana a.t. dan a.u. mempunyai gegelung yang diputarkan oleh daya luar untuk memotong fluks magnet.",
    },
  },
  {
    id: "phy-2025-k1-34",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q34",
    question: {
      en: "Which characteristic increases the efficiency of a transformer?",
      ms: "Antara ciri berikut, manakah yang meningkatkan kecekapan sebuah transformer?",
    },
    options: [
      { id: "a", text: { en: "Using long nichrome coil wire", ms: "Menggunakan gegelung dawai nikrom yang panjang" }, correct: false },
      { id: "b", text: { en: "Using thin nichrome coil wire", ms: "Menggunakan gegelung dawai nikrom nipis" }, correct: false },
      { id: "c", text: { en: "Using laminated soft iron core", ms: "Menggunakan teras besi lembut berlamina" }, correct: true },
      { id: "d", text: { en: "Using solid soft iron core", ms: "Menggunakan teras besi lembut yang padu" }, correct: false },
    ],
    explanation: {
      en: "A laminated soft iron core reduces both eddy current losses (via lamination) and hysteresis losses (via soft iron), increasing transformer efficiency.",
      ms: "Teras besi lembut berlamina mengurangkan kehilangan tenaga akibat arus pusar dan histerisis.",
    },
  },
  {
    id: "phy-2025-k1-35",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q35",
    question: {
      en: "In a full-wave bridge rectification circuit with AC input at top/bottom vertices and CRO output taken from the right vertex (+) and left vertex (−), top-left and bottom-right diodes point rightwards. Which orientation is correct for top-right diode P and bottom-left diode Q?",
      ms: "Dalam litar rektifikasi gelombang penuh jambatan dengan diod atas-kiri dan bawah-kanan menghala ke kanan ke arah output OSK, orientasi manakah betul bagi diod P (atas-kanan) dan Q (bawah-kiri)?",
    },
    options: [
      { id: "a", text: { en: "P: pointing right (→) | Q: pointing right (→)", ms: "P: menghala ke kanan (→) | Q: menghala ke kanan (→)" }, correct: true },
      { id: "b", text: { en: "P: pointing left (←) | Q: pointing left (←)", ms: "P: menghala ke kiri (←) | Q: menghala ke kiri (←)" }, correct: false },
      { id: "c", text: { en: "P: pointing right (→) | Q: pointing left (←)", ms: "P: menghala ke kanan (→) | Q: menghala ke kiri (←)" }, correct: false },
      { id: "d", text: { en: "P: pointing left (←) | Q: pointing right (→)", ms: "P: menghala ke kiri (←) | Q: menghala ke kanan (→)" }, correct: false },
    ],
    explanation: {
      en: "In a bridge rectifier, both diodes connected to the positive output vertex point towards it (P points right), and both diodes connected to the negative left vertex point away from it (Q points right).",
      ms: "Kedua-dua diod P dan Q perlu menghala ke kanan supaya arus sentiasa keluar ke terminal positif kanan OSK pada kedua-dua separuh kitar.",
    },
  },
  {
    id: "phy-2025-k1-36",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q36",
    question: {
      en: "A cathode ray enters between two horizontal metal plates when an E.H.T. supply is switched on (top plate positive, bottom plate negative). Which path does the cathode ray follow?",
      ms: "Satu sinar katod memasuki ruang antara dua plat logam mengufuk apabila bekalan V.L.T. dihidupkan (plat atas positif, plat bawah negatif). Lintasan manakah betul?",
    },
    options: [
      { id: "a", text: { en: "Travels straight without deflection", ms: "Bergerak lurus tanpa pesongan" }, correct: false },
      { id: "b", text: { en: "Curves upwards towards the positive top plate", ms: "Melengkung ke atas ke arah plat atas positif" }, correct: true },
      { id: "c", text: { en: "Curves downwards towards the negative bottom plate", ms: "Melengkung ke bawah ke arah plat bawah negatif" }, correct: false },
      { id: "d", text: { en: "Reverses direction and turns back", ms: "Berpatah balik ke belakang" }, correct: false },
    ],
    explanation: {
      en: "Cathode rays consist of negatively charged electrons, so they are attracted and deflected upwards towards the positively charged top plate.",
      ms: "Sinar katod ialah alur elektron bercas negatif, maka ia terpesong ke atas menuju ke plat positif.",
    },
  },
  {
    id: "phy-2025-k1-37",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q37",
    question: {
      en: "A straight-line graph from the origin plots collector current I_C (mA) on the vertical axis against base current I_B (mA) on the horizontal axis. What represents the amplification factor, β?",
      ms: "Graf garis lurus dari asalan memplot arus pengumpul I_C (mA) melawan arus tapak I_B (mA). Apakah yang mewakili faktor penggandaan, β?",
    },
    options: [
      { id: "a", text: { en: "Ratio of I_B to I_C", ms: "Nisbah I_B kepada I_C" }, correct: false },
      { id: "b", text: { en: "Area under graph", ms: "Luas bawah graf" }, correct: false },
      { id: "c", text: { en: "Gradient of the graph", ms: "Kecerunan graf" }, correct: true },
      { id: "d", text: { en: "I_C value", ms: "Nilai I_C" }, correct: false },
    ],
    explanation: {
      en: "Current amplification factor β = I_C / I_B, which equals the gradient of the I_C against I_B graph.",
      ms: "Faktor penggandaan arus β = I_C / I_B bersamaan dengan kecerunan graf I_C melawan I_B.",
    },
  },
  {
    id: "phy-2025-k1-38",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q38",
    question: {
      en: "The decay equation is ᴬ_Z X → ᴬ_Z X + γ. Which characteristics describe the ray produced? (I: Neutral, II: Has large mass, III: Fast-moving electrons, IV: High-frequency electromagnetic radiation)",
      ms: "Persamaan reputan ialah ᴬ_Z X → ᴬ_Z X + γ. Ciri manakah menerangkan sinar yang terhasil? (I: Bersifat neutral, II: Berjisim besar, III: Elektron pantas, IV: Sinaran elektromagnet berfrekuensi tinggi)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "c", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
      { id: "d", text: { en: "I and IV", ms: "I dan IV" }, correct: true },
    ],
    explanation: {
      en: "Gamma rays (γ) are neutral (no charge) and are high-frequency electromagnetic waves with zero rest mass.",
      ms: "Sinar gama (γ) bersifat neutral dan merupakan gelombang elektromagnet berfrekuensi tinggi tanpa jisim.",
    },
  },
  {
    id: "phy-2025-k1-39",
    type: "KBAT",
    yearTag: "SPM 2025 K1 • Q39",
    question: {
      en: "In a radioactive decay curve, the activity drops from 120 counts/s at t = 20 minutes to 60 counts/s at t = 80 minutes. What is the half-life of the radioactive substance?",
      ms: "Dalam graf lengkung pereputan, keaktifan berkurang daripada 120 bilangan/saat pada t = 20 minit kepada 60 bilangan/saat pada t = 80 minit. Berapakah separuh hayat bahan radioaktif tersebut?",
    },
    options: [
      { id: "a", text: { en: "20 minutes", ms: "20 minit" }, correct: false },
      { id: "b", text: { en: "50 minutes", ms: "50 minit" }, correct: false },
      { id: "c", text: { en: "60 minutes", ms: "60 minit" }, correct: true },
      { id: "d", text: { en: "80 minutes", ms: "80 minit" }, correct: false },
    ],
    explanation: {
      en: "Activity halves from 120 to 60 between t = 20 min and t = 80 min, so half-life T_½ = 80 − 20 = 60 minutes.",
      ms: "Keaktifan berkurang separuh dari 120 kepada 60 dalam tempoh 80 − 20 = 60 minit.",
    },
  },
  {
    id: "phy-2025-k1-40",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q40",
    question: {
      en: "Comparing photocells: Caesium (W = 2.14 eV, f₀ = 5.16 × 10¹⁴ Hz, λ = 579 nm) and Lithium (W = 2.50 eV, f₀ = 6.03 × 10¹⁴ Hz, λ = 496 nm). Which statement is correct?",
      ms: "Perbandingan sel foto: Cesium (W = 2.14 eV, f₀ = 5.16 × 10¹⁴ Hz, λ = 579 nm) dan Litium (W = 2.50 eV, f₀ = 6.03 × 10¹⁴ Hz, λ = 496 nm). Pernyataan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "As work function increases, maximum wavelength increases", ms: "Semakin bertambah fungsi kerja, semakin bertambah panjang gelombang maksimum" }, correct: false },
      { id: "b", text: { en: "As threshold frequency increases, work function increases", ms: "Semakin bertambah frekuensi ambang, semakin bertambah fungsi kerja" }, correct: true },
      { id: "c", text: { en: "As maximum wavelength increases, threshold frequency increases", ms: "Semakin bertambah panjang gelombang maksimum, semakin bertambah frekuensi ambang" }, correct: false },
      { id: "d", text: { en: "As light intensity increases, photoelectric current decreases", ms: "Semakin bertambah keamatan cahaya, semakin berkurang arus fotoelektrik" }, correct: false },
    ],
    explanation: {
      en: "From W = hf₀, work function W is directly proportional to threshold frequency f₀ (higher f₀ in Lithium corresponds to higher W).",
      ms: "Daripada W = hf₀, semakin tinggi frekuensi ambang f₀, semakin tinggi fungsi kerja W.",
    },
  },
];

export const PHYSICS_2025_K2_SECTIONS: Paper2SectionQuestion[] = [
  {
    id: "phy-2025-k2-q1",
    section: "A",
    questionNumber: 1,
    totalMarks: 4,
    stem: {
      en: "Diagram 1 shows a light beam of a certain frequency illuminating a metal cathode surface, causing Particle Y to be emitted due to the photoelectric effect.",
      ms: "Rajah 1 menunjukkan alur cahaya berfrekuensi tertentu ditujukan ke atas permukaan logam (katod), menyebabkan Zarah Y terpancar akibat kesan fotoelektrik.",
    },
    parts: [
      {
        label: "(a)",
        prompt: { en: "State particle Y.", ms: "Nyatakan zarah Y." },
        answer: { en: "Photoelectron / Electron", ms: "Fotoelektron / Elektron" },
        marks: 1,
      },
      {
        label: "(b)",
        prompt: {
          en: "State one characteristic of the frequency of the light beam that enables the photoelectric effect to occur.",
          ms: "Nyatakan satu ciri bagi frekuensi alur cahaya yang membolehkan kesan fotoelektrik berlaku.",
        },
        answer: {
          en: "Frequency of light is equal to or greater than the threshold frequency (f ≥ f₀).",
          ms: "Frekuensi alur cahaya sama atau lebih besar daripada frekuensi ambang (f ≥ f₀).",
        },
        marks: 1,
      },
      {
        label: "(c)(i)-(ii)",
        prompt: {
          en: "What change to the light intensity causes the milliammeter reading to increase, and give one reason?",
          ms: "Apakah perubahan kepada keamatan cahaya supaya bacaan miliammeter meningkat dan beri satu sebab?",
        },
        answer: {
          en: "Increase intensity • More photoelectrons/electrons/Y are emitted from the metal surface per second.",
          ms: "Bertambah • Lebih banyak fotoelektron/elektron/Y dipancarkan dari permukaan logam.",
        },
        marks: 2,
      },
    ],
  },
  {
    id: "phy-2025-k2-q2",
    section: "A",
    questionNumber: 2,
    totalMarks: 5,
    stem: {
      en: "Diagram 2 shows a stamp collector using a magnifying glass (f = 10 cm) to observe a stamp placed at u = 5 cm (u < f).",
      ms: "Rajah 2 menunjukkan pengumpul setem menggunakan kanta pembesar (f = 10 cm) untuk memerhati setem pada jarak u = 5 cm (u < f).",
    },
    parts: [
      {
        label: "(a)",
        prompt: {
          en: "State the type of lens used in the magnifying glass.",
          ms: "Nyatakan jenis kanta yang digunakan dalam kanta pembesar.",
        },
        answer: { en: "Convex or converging lens", ms: "Kanta cembung atau penumpu" },
        marks: 1,
      },
      {
        label: "(b)",
        prompt: {
          en: "Besides being larger, state two other characteristics of the observed image.",
          ms: "Nyatakan dua ciri lain bagi imej yang diperhatikan oleh pengumpul setem itu.",
        },
        answer: { en: "Virtual and Upright", ms: "Maya dan Tegak" },
        marks: 2,
      },
      {
        label: "(c)",
        prompt: {
          en: "Calculate the image distance of the stamp when u = 5 cm and f = 10 cm.",
          ms: "Hitung jarak imej setem tersebut apabila jarak objek 5 cm dan panjang fokus 10 cm.",
        },
        answer: {
          en: "1/f = 1/u + 1/v → 1/10 = 1/5 + 1/v → v = −10 cm (10 cm, virtual)",
          ms: "1/10 = 1/5 + 1/v → v = −10 cm (10 cm, maya)",
        },
        marks: 2,
      },
    ],
  },
  {
    id: "phy-2025-k2-q3",
    section: "A",
    questionNumber: 3,
    totalMarks: 6,
    stem: {
      en: "Diagram 3.1 shows a man of weight W = 600 N clinging in equilibrium to two ropes angled at 30° to the vertical axis Y (60° to horizontal X).",
      ms: "Rajah 3.1 menunjukkan lelaki berberat W = 600 N bergayut dalam keseimbangan daya pada dua tali bersudut 30° dengan paksi menegak Y (60° dengan paksi mengufuk X).",
    },
    parts: [
      {
        label: "(a)",
        prompt: {
          en: "State the meaning of equilibrium of forces.",
          ms: "Nyatakan maksud keseimbangan daya.",
        },
        answer: { en: "Zero resultant / net force", ms: "Daya paduan / bersih sifar" },
        marks: 1,
      },
      {
        label: "(b)",
        prompt: {
          en: "Describe how to draw the directions of tensions T acting on the man in Diagram 3.2.",
          ms: "Terangkan cara melukis arah tegangan T yang bertindak ke atas lelaki itu pada Rajah 3.2.",
        },
        answer: {
          en: "Draw two arrows labelled T pointing upwards along each rope away from the man at 30° on either side of vertical axis Y.",
          ms: "Lukis dua anak panah berlabel T menghala ke atas sepanjang kedua-dua tali pada sudut 30° di kiri dan kanan paksi Y.",
        },
        marks: 2,
      },
      {
        label: "(c)",
        prompt: {
          en: "Calculate the tension T acting on each arm.",
          ms: "Hitung tegangan T yang bertindak pada lengan lelaki tersebut.",
        },
        answer: {
          en: "2T cos 30° = 600 → T = 600 / (2 cos 30°) = 346.41 N",
          ms: "2T kos 30° = 600 → T = 600 / (2 kos 30°) = 346.41 N",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "phy-2025-k2-q4",
    section: "A",
    questionNumber: 4,
    totalMarks: 9,
    stem: {
      en: "Diagram 4 shows ultrasonic waves (SONAR) at speed v = 1500 m s⁻¹ transmitted from a ship's transducer to detect a fish, with echo time interval t = 0.1 s.",
      ms: "Rajah 4 menunjukkan gelombang ultrasonik (SONAR) berlaju 1500 m s⁻¹ dipancarkan dari kapal untuk mengesan ikan dengan sela masa t = 0.1 s.",
    },
    parts: [
      {
        label: "(a)",
        prompt: {
          en: "State the type of wave for an ultrasonic wave.",
          ms: "Nyatakan jenis gelombang bagi gelombang ultrasonik.",
        },
        answer: { en: "Longitudinal / mechanical / progressive wave", ms: "Gelombang membujur / mekanikal / progresif" },
        marks: 1,
      },
      {
        label: "(b)",
        prompt: {
          en: "Describe how to draw the reflected ultrasonic wavefronts from the fish back to the ship.",
          ms: "Terangkan cara melukis muka gelombang ultrasonik yang dipantulkan oleh ikan ke kapal.",
        },
        answer: {
          en: "Draw at least two curved wavefronts heading back upward toward the ship with equal spacing (wavelength) between them.",
          ms: "Lukis sekurang-kurangnya dua muka gelombang pantulan melengkung ke arah kapal dengan jarak yang sama.",
        },
        marks: 2,
      },
      {
        label: "(c)",
        prompt: {
          en: "State one characteristic of ultrasonic waves suitable for SONAR and give one reason.",
          ms: "Nyatakan satu ciri gelombang ultrasonik dalam teknologi SONAR dan beri satu sebab.",
        },
        answer: {
          en: "High frequency / High energy / Short wavelength → Can travel further / Less diffracted.",
          ms: "Frekuensi tinggi / Tenaga tinggi / Panjang gelombang pendek → Boleh merambat jauh / Kurang dibelaukan.",
        },
        marks: 2,
      },
      {
        label: "(d)-(e)",
        prompt: {
          en: "Calculate the distance between the fish and the ship, and state one medical application of ultrasonic reflection.",
          ms: "Hitung jarak antara ikan dengan kapal, dan nyatakan satu aplikasi pantulan gelombang ultrasonik dalam bidang perubatan.",
        },
        answer: {
          en: "d = vt / 2 = (1500 × 0.1) / 2 = 75 m • Medical: Detect/examine foetus/internal organs or break kidney stones.",
          ms: "d = vt / 2 = (1500 × 0.1) / 2 = 75 m • Perubatan: Mengimbas fetus/organ dalaman atau memecahkan batu karang.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "phy-2025-k2-q5",
    section: "A",
    questionNumber: 5,
    totalMarks: 9,
    stem: {
      en: "Diagrams 5.1 (daytime: I_B = 100 μA, I_C = 60 mA, bulb lights up) and 5.2 (nighttime: I_B = 0 μA, I_C = 0 mA, bulb off) show a transistor circuit with light-sensitive resistor P and fixed resistors Q and R.",
      ms: "Rajah 5.1 (waktu siang: I_B = 100 μA, I_C = 60 mA, mentol menyala) dan 5.2 (waktu malam: I_B = 0 μA, I_C = 0 mA) menunjukkan litar transistor dengan perintang P dan perintang tetap Q dan R.",
    },
    parts: [
      {
        label: "(a)-(c)",
        prompt: {
          en: "Name resistor P, compare P's resistance, I_B, and I_C between 5.1 and 5.2, and relate P's resistance to I_B and I_B to I_C.",
          ms: "Namakan perintang P, bandingkan rintangan P, I_B dan I_C antara 5.1 dengan 5.2 serta nyatakan hubungannya.",
        },
        answer: {
          en: "Light-dependent resistor (LDR) • R_P: 5.1 < 5.2; I_B: 5.1 > 5.2; I_C: 5.1 > 5.2 • Lower R_P → larger I_B → larger I_C (directly proportional).",
          ms: "Perintang peka cahaya (PPC) • R_P: 5.1 < 5.2; I_B: 5.1 > 5.2; I_C: 5.1 > 5.2 • R_P rendah → I_B tinggi → I_C tinggi (berkadar terus).",
        },
        marks: 6,
      },
      {
        label: "(d)-(e)",
        prompt: {
          en: "Calculate the current amplification factor β from Diagram 5.1, and state the change to make the bulb light up at night.",
          ms: "Hitung faktor penggandaan arus β daripada Rajah 5.1, dan nyatakan perubahan supaya mentol menyala pada waktu malam.",
        },
        answer: {
          en: "β = I_C / I_B = (60 × 10⁻³) / (100 × 10⁻⁶) = 600 • Interchange the positions of P (LDR) and Q.",
          ms: "β = (60 × 10⁻³) / (100 × 10⁻⁶) = 600 • Saling tukar kedudukan P dan Q.",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "phy-2025-k2-q6",
    section: "A",
    questionNumber: 6,
    totalMarks: 9,
    stem: {
      en: "Diagrams 6.1 (P = 1.8 kW, 1.0 L water, 2.0 kg fish) and 6.2 (P = 1.2 kW, 1.5 L water, 1.2 kg fish) show electric steamers. Specific latent heat of vaporisation of water l_v = 2.26 × 10⁶ J kg⁻¹.",
      ms: "Rajah 6.1 (P = 1.8 kW, 1.0 L air, 2.0 kg ikan) dan 6.2 (P = 1.2 kW, 1.5 L air, 1.2 kg ikan) menunjukkan pengukus elektrik. Haba pendam tentu pengewapan air l_v = 2.26 × 10⁶ J kg⁻¹.",
    },
    parts: [
      {
        label: "(a)-(c)",
        prompt: {
          en: "Define specific latent heat of vaporisation, compare heat absorbed, l_v for 500 g condensed water, and steaming time between 6.1 and 6.2, and state the relationships.",
          ms: "Nyatakan maksud haba pendam tentu pengewapan, bandingkan haba diserap, l_v bagi 500 g air dan masa memasak serta nyatakan hubungannya.",
        },
        answer: {
          en: "Heat absorbed/released to change 1 kg between liquid and gas at constant temperature • Heat: 6.1 > 6.2; l_v: Same; Time: 6.1 < 6.2 • Quantity of heat does not change l_v; higher heat → shorter steaming time.",
          ms: "Haba untuk menukar fasa 1 kg cecair-gas pada suhu tetap • Haba: 6.1 > 6.2; l_v: Sama; Masa: 6.1 < 6.2 • Haba tinggi → masa mengukus singkat.",
        },
        marks: 6,
      },
      {
        label: "(d)",
        prompt: {
          en: "Calculate the amount of heat absorbed by the fish when 500 g of steam condenses on it.",
          ms: "Hitung jumlah haba yang diserap oleh ikan apabila 500 g stim terkondensasi pada ikan.",
        },
        answer: {
          en: "Q = ml_v = 0.5 × 2.26 × 10⁶ = 1.13 × 10⁶ J",
          ms: "Q = ml_v = 0.5 × 2.26 × 10⁶ = 1.13 × 10⁶ J",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "phy-2025-k2-q7",
    section: "A",
    questionNumber: 7,
    totalMarks: 9,
    stem: {
      en: "Diagram 7.1 shows a homopolar motor using a copper conductor, dry cell, and neodymium magnet (S on top, N on bottom; wire R carries current rightward). Diagrams 7.2 & 7.3 compare conductor material, s.w.g., and cell voltage.",
      ms: "Rajah 7.1 menunjukkan motor homopolar ringkas dengan konduktor, sel kering dan magnet neodymium (S di atas, U di bawah). Rajah 7.2 & 7.3 membandingkan bahan, ketebalan s.w.g. dan voltan sel kering.",
    },
    parts: [
      {
        label: "(a)-(d)",
        prompt: {
          en: "State the rule used, direction of force on wire R, energy conversion, and why a neodymium magnet's strong field is needed.",
          ms: "Nyatakan petua digunakan, arah daya pada dawai R, perubahan tenaga dan sebab kekuatan medan magnet tinggi diperlukan.",
        },
        answer: {
          en: "Fleming's Left-Hand Rule • Out from paper • Electrical energy → Kinetic energy • Produces high force / strong catapult field / strong resultant magnetic field.",
          ms: "Petua Tangan Kiri Fleming • Keluar dari kertas • Tenaga elektrik → Tenaga kinetik • Menghasilkan daya tinggi / medan lastik kuat.",
        },
        marks: 4,
      },
      {
        label: "(e)-(f)",
        prompt: {
          en: "State suitable conductor material and thickness (s.w.g.) with reasons, and choose the better dry cell (1.5 V vs 3.7 V) for faster rotation.",
          ms: "Nyatakan bahan konduktor dan ketebalan (s.w.g.) yang sesuai berserta sebab, serta pilih sel kering lebih sesuai (1.5 V vs 3.7 V).",
        },
        answer: {
          en: "Copper (low resistance/resistivity → high current & high force) • Low s.w.g. / s.w.g. 18 / thick wire (low resistance → high current & force) • Choose 3.7 V cell (high e.m.f./voltage).",
          ms: "Kuprum (rintangan rendah, arus tinggi) • s.w.g. rendah / s.w.g. 18 / tebal (rintangan rendah, arus tinggi) • Sel kering 3.7 V (d.g.e. tinggi).",
        },
        marks: 5,
      },
    ],
  },
  {
    id: "phy-2025-k2-q8",
    section: "A",
    questionNumber: 8,
    totalMarks: 9,
    stem: {
      en: "Diagram 8 shows a rocket launched from the Earth's surface (M = 5.97 × 10²⁴ kg, R = 6.37 × 10⁶ m, G = 6.67 × 10⁻¹¹).",
      ms: "Rajah 8 menunjukkan sebuah roket dilancarkan dari permukaan Bumi (M = 5.97 × 10²⁴ kg, R = 6.37 × 10⁶ m, G = 6.67 × 10⁻¹¹).",
    },
    parts: [
      {
        label: "(a)-(b)",
        prompt: {
          en: "Define gravitational field strength and calculate the escape velocity of the Earth.",
          ms: "Nyatakan maksud kekuatan medan graviti dan hitung halaju lepas Bumi.",
        },
        answer: {
          en: "Gravitational force per unit mass (g = F/m) • v = √(2GM/R) = √(2 × 6.67×10⁻¹¹ × 5.97×10²⁴ / 6.37×10⁶) = 11 181.38 m s⁻¹",
          ms: "Daya graviti per unit jisim • v = 11 181.38 m s⁻¹",
        },
        marks: 3,
      },
      {
        label: "(c)(i)-(iii)",
        prompt: {
          en: "Suggest modifications to the rocket (engine power, rocket mass, fuel combustion rate) with reasons to achieve greater speed.",
          ms: "Cadangkan pengubahsuaian pada roket (kuasa enjin, jisim roket, kadar pembakaran bahan api) berserta sebab supaya mencapai kelajuan lebih tinggi.",
        },
        answer: {
          en: "High engine power (large thrust/acceleration/energy) • Low/light rocket mass (high acceleration/low inertia) • High rate of fuel combustion (large thrust/momentum change/acceleration).",
          ms: "Kuasa enjin tinggi (daya tujah besar) • Jisim roket rendah/ringan (pecutan tinggi, inersia rendah) • Kadar pembakaran bahan api tinggi (daya tujah dan momentum besar).",
        },
        marks: 6,
      },
    ],
  },
  {
    id: "phy-2025-k2-q9",
    section: "B",
    questionNumber: 9,
    totalMarks: 20,
    stem: {
      en: "Diagram 9.2 shows a train velocity-time graph: constant 20 m s⁻¹ (0–2 s), accelerating linearly to 40 m s⁻¹ (2–6 s), and constant 40 m s⁻¹ (6–10 s). Table 1 compares electric trains J, K, L, and M.",
      ms: "Rajah 9.2 menunjukkan graf halaju-masa kereta api: malar 20 m s⁻¹ (0–2 s), memecut ke 40 m s⁻¹ (2–6 s), dan malar 40 m s⁻¹ (6–10 s). Jadual 1 membandingkan kereta api elektrik J, K, L dan M.",
    },
    parts: [
      {
        label: "(a)-(b)",
        prompt: {
          en: "State the meaning of velocity 20 m s⁻¹, calculate acceleration from 2 s to 6 s, and calculate average velocity from 0 s to 10 s.",
          ms: "Nyatakan maksud halaju 20 m s⁻¹, hitung pecutan dari 2 s hingga 6 s dan halaju purata dari 0 s hingga 10 s.",
        },
        answer: {
          en: "Displacement of 20 m per second • a = (40 − 20) / (6 − 2) = 5 m s⁻² • s = (2×20) + ½(20+40)(4) + (4×40) = 320 m → v_avg = 320 / 10 = 32 m s⁻¹",
          ms: "Sesaran 20 m dalam 1 saat • a = 5 m s⁻² • s = 320 m → halaju purata = 32 m s⁻¹",
        },
        marks: 6,
      },
      {
        label: "(c)",
        prompt: {
          en: "Explain why the train moving at 40 m s⁻¹ takes a long time to stop when brakes are applied.",
          ms: "Terangkan mengapa kereta api pada halaju 40 m s⁻¹ mengambil masa lama untuk berhenti apabila brek dikenakan.",
        },
        answer: {
          en: "Large mass → high inertia • Large forward momentum (p = mv) • Large opposite/frictional force is needed over time to stop the train.",
          ms: "Jisim besar → inersia tinggi → momentum ke hadapan besar → daya geseran bertentangan yang besar diperlukan untuk memberhentikannya.",
        },
        marks: 4,
      },
      {
        label: "(d) [10 marks]",
        prompt: {
          en: "Choose the most suitable electric train (J, K, L, or M) to move faster and farther, explaining all 4 characteristics.",
          ms: "Tentukan kereta api elektrik paling sesuai (J, K, L atau M) untuk bergerak lebih laju dan jauh serta terangkan 4 ciri.",
        },
        answer: {
          en: "Choose L: Aerodynamic head (reduces air resistance/drag), Low-density body material (lightweight, low inertia, high acceleration), High engine power (large thrust/acceleration), Alternating current supply (allows transformer to step voltage up/down).",
          ms: "Pilih L: Bentuk aerodinamik (kurang rintangan udara), ketumpatan bahan rendah (ringan, pecutan tinggi), kuasa enjin tinggi (tujahan besar), arus ulang-alik (membolehkan transformer beroperasi).",
        },
        marks: 10,
      },
    ],
  },
  {
    id: "phy-2025-k2-q10",
    section: "B",
    questionNumber: 10,
    totalMarks: 20,
    stem: {
      en: "Table 2 specifies a copper wire: radius r = 0.380 mm, length l = 7.00 cm, resistivity ρ = 1.68 × 10⁻⁸ Ω m (π = 3.142), with 10 V across it. Table 3 compares bread toasters W, X, Y, and Z.",
      ms: "Jadual 2 memberi spesifikasi dawai kuprum: jejari r = 0.380 mm, panjang l = 7.00 cm, kerintangan ρ = 1.68 × 10⁻⁸ Ω m (π = 3.142) dengan beza keupayaan 10 V. Jadual 3 membandingkan pembakar roti W, X, Y dan Z.",
    },
    parts: [
      {
        label: "(a)(i)-(iii)",
        prompt: {
          en: "Define resistivity, calculate resistance of the copper wire (π = 3.142), and calculate power dissipated at 10 V.",
          ms: "Nyatakan maksud kerintangan, hitung rintangan dawai kuprum (π = 3.142) dan kuasa dilesapkan pada 10 V.",
        },
        answer: {
          en: "Measure of a conductor's ability to oppose current flow • R = (1.68×10⁻⁸ × 0.07) / (3.142 × (0.38×10⁻³)²) = 2.592 × 10⁻³ Ω • P = V²/R = 10² / (2.592×10⁻³) = 38 580.34 W",
          ms: "Ukuran keupayaan konduktor menentang arus • R = 2.592 × 10⁻³ Ω • P = 38 580.34 W",
        },
        marks: 6,
      },
      {
        label: "(b)(i)-(ii)",
        prompt: {
          en: "Derive E = VIt from the definitions of V and I, and derive P = V²/R from P = E/t and V = IR.",
          ms: "Terbitkan rumus E = VIt daripada definisi V dan I, serta terbitkan P = V²/R daripada P = E/t dan V = IR.",
        },
        answer: {
          en: "V = E/Q and I = Q/t → E = VQ = V(It) = VIt • P = E/t = VIt/t = VI; since I = V/R, P = V(V/R) = V²/R.",
          ms: "V = E/Q dan I = Q/t → E = VIt • P = E/t = VI = V(V/R) = V²/R.",
        },
        marks: 4,
      },
      {
        label: "(c) [10 marks]",
        prompt: {
          en: "Choose the most effective bread toaster (W, X, Y, or Z) to toast 250 slices in 4 hours and justify all 4 specifications.",
          ms: "Tentukan pembakar roti paling efektif (W, X, Y atau Z) untuk membakar 250 keping roti dalam 4 jam dan terangkan setiap ciri.",
        },
        answer: {
          en: "Choose Y: High resistivity heating element 100×10⁻⁸ Ω m (high resistance, more heat), Large spring constant (large upward force/high ejection speed), Thick spring wire (large spring constant/stiffness, durable), Strong magnetic field (strong holding force during toasting).",
          ms: "Pilih Y: Kerintangan tinggi 100×10⁻⁸ Ω m (lebih haba), pemalar spring besar (daya besar, cepat keluar), dawai spring tebal (kuat dan kenyal), medan magnet kuat (menahan pemegang).",
        },
        marks: 10,
      },
    ],
  },
  {
    id: "phy-2025-k2-q11",
    section: "C",
    questionNumber: 11,
    totalMarks: 20,
    stem: {
      en: "Diagram 11.1 shows a rising hot-air sky lantern. Diagram 11.2 compares identical sky lanterns P (smaller flame, lower) and Q (larger flame, higher). Diagram 11.3 shows a hot air balloon carrying tourists.",
      ms: "Rajah 11.1 menunjukkan tanglung udara panas yang naik. Rajah 11.2 membandingkan tanglung P (api kecil, rendah) dan Q (api besar, tinggi). Rajah 11.3 menunjukkan belon udara panas membawa pelancong.",
    },
    parts: [
      {
        label: "(a)-(b)",
        prompt: {
          en: "Name the physics principle causing the sky lantern to rise, and explain how it rises in the air.",
          ms: "Namakan prinsip fizik yang menyebabkan tanglung naik ke udara, dan terangkan bagaimana ia bergerak naik.",
        },
        answer: {
          en: "Archimedes' principle • Flame heats air inside lantern → air temperature rises → air density inside decreases → upward buoyant force (F = ρgV) exceeds weight of lantern → net upward force lifts lantern.",
          ms: "Prinsip Archimedes • Suhu udara dalam tanglung tinggi → ketumpatan udara dalam rendah → daya apungan lebih besar daripada berat tanglung → daya paduan ke atas.",
        },
        marks: 5,
      },
      {
        label: "(c)(i)-(ii)",
        prompt: {
          en: "Compare air temperature, air density, and buoyant force between P and Q, and state the two relationships.",
          ms: "Bandingkan suhu udara, ketumpatan udara dan daya apungan antara P dengan Q, serta nyatakan dua hubungannya.",
        },
        answer: {
          en: "Temperature Q > P; Density Q < P; Buoyant force Q > P • Higher air temperature → lower air density; Lower air density → higher buoyant force.",
          ms: "Suhu Q > P; Ketumpatan Q < P; Daya apungan Q > P • Suhu tinggi → ketumpatan rendah → daya apungan bertambah.",
        },
        marks: 5,
      },
      {
        label: "(d) [10 marks]",
        prompt: {
          en: "Suggest modifications to the hot air balloon (burner, balloon material, basket material, and additional equipment) to carry more tourists safely, float longer, and rise higher.",
          ms: "Cadangkan pengubahsuaian belon udara panas (pembakar, bahan belon, bahan bakul dan peralatan tambahan) supaya menampung ramai pelancong dengan selamat, terapung lebih lama dan naik lebih tinggi.",
        },
        answer: {
          en: "More/multiple burners using propane/LPG (heats air quickly, lowers density) • Large balloon of strong, lightweight, heat-resistant nylon/polyester (displaces more air for larger buoyant force, won't tear) • Large, lightweight strong carbon fibre/rattan basket (holds more tourists safely) • Safety cables, parachute valve (controls descent), soft cushion below basket (reduces landing impulsive force).",
          ms: "Banyak pembakar gas propana/LPG • Belon besar daripada nilon/poliester kuat, ringan dan tahan haba • Bakul besar ringan dan kuat (gentian karbon/rotan) • Tali keselamatan, injap payung terjun dan alas lembut di bawah bakul.",
        },
        marks: 10,
      },
    ],
  },
];

export function getPhysics2025K2QuizItems(): QuizItem[] {
  return [
    {
      id: "phy-2025-k2-type-q2",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2025 K2 • Q2(c) (Typed)",
      question: {
        en: "[Kertas 2 Q2(c)] A stamp is placed 5 cm in front of a convex magnifying lens of focal length 10 cm. Calculate the image distance v (in cm).",
        ms: "[Kertas 2 Q2(c)] Setem diletakkan 5 cm di hadapan kanta cembung berpanjang fokus 10 cm. Hitung jarak imej v (dalam cm).",
      },
      options: [],
      correctKeywords: ["-10", "10"],
      sampleAnswer: {
        en: "1/10 = 1/5 + 1/v → v = −10 cm (10 cm, virtual)",
        ms: "1/10 = 1/5 + 1/v → v = −10 cm (10 cm, maya)",
      },
      explanation: {
        en: "1/v = 1/10 − 1/5 = −1/10 → v = −10 cm (virtual image 10 cm on the same side as object).",
        ms: "1/v = 1/10 − 1/5 = −1/10 → v = −10 cm.",
      },
    },
    {
      id: "phy-2025-k2-type-q3",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2025 K2 • Q3(c) (Typed)",
      question: {
        en: "[Kertas 2 Q3(c)] A man of weight 600 N hangs in equilibrium from two symmetrical ropes each angled 30° from the vertical. Calculate the tension T in each rope (in N).",
        ms: "[Kertas 2 Q3(c)] Seorang lelaki berberat 600 N bergayut dalam keseimbangan pada dua tali bersudut 30° daripada garis menegak. Hitung tegangan T pada setiap tali (dalam N).",
      },
      options: [],
      correctKeywords: ["346.4", "346.41", "346"],
      sampleAnswer: {
        en: "2T cos 30° = 600 → T = 346.41 N",
        ms: "2T kos 30° = 600 → T = 346.41 N",
      },
      explanation: {
        en: "T = 600 / (2 cos 30°) = 346.41 N (3 marks).",
        ms: "T = 600 / (2 kos 30°) = 346.41 N (3 markah).",
      },
    },
    {
      id: "phy-2025-k2-draw-q4",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2025 K2 • Q4(b) (Drawing)",
      question: {
        en: "[Kertas 2 Q4(b)] Draw the reflected ultrasonic wavefronts travelling back from the fish towards the ship's transducer.",
        ms: "[Kertas 2 Q4(b)] Lukis muka gelombang ultrasonik yang dipantulkan oleh ikan kembali ke transduser kapal.",
      },
      options: [],
      drawingChecklist: [
        { en: "At least two curved reflected wavefronts drawn above the fish heading upward", ms: "Sekurang-kurangnya dua muka gelombang pantulan dilukis menuju ke kapal" },
        { en: "Distance (wavelength) between consecutive reflected wavefronts is equal", ms: "Jarak antara muka gelombang pantulan adalah sama" },
        { en: "Wavefront curves face upward towards the ship transducer", ms: "Lengkungan muka gelombang menghadap ke atas ke arah kapal" },
      ],
      sampleAnswer: {
        en: "Equally spaced concentric arcs propagating upwards from the fish towards the transducer.",
        ms: "Lengkungan muka gelombang berjarak sama merambat ke atas menuju ke kapal.",
      },
      explanation: {
        en: "Reflected ultrasonic waves travel back at the same speed and frequency, keeping equal wavelength spacing.",
        ms: "Gelombang pantulan merambat balik dengan laju dan frekuensi sama, mengekalkan jarak gelombang yang sekata.",
      },
    },
    {
      id: "phy-2025-k2-type-q4",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2025 K2 • Q4(d) (Typed)",
      question: {
        en: "[Kertas 2 Q4(d)] Ultrasonic waves at 1500 m s⁻¹ return an echo from a fish in 0.1 s. Calculate the depth/distance of the fish from the ship (in m).",
        ms: "[Kertas 2 Q4(d)] Gelombang ultrasonik berlaju 1500 m s⁻¹ menerima gema dari ikan selepas 0.1 s. Hitung jarak antara ikan dengan kapal (dalam m).",
      },
      options: [],
      correctKeywords: ["75"],
      sampleAnswer: {
        en: "d = vt / 2 = (1500 × 0.1) / 2 = 75 m",
        ms: "d = vt / 2 = (1500 × 0.1) / 2 = 75 m",
      },
      explanation: {
        en: "Since 0.1 s is the round-trip time, d = (1500 × 0.1) / 2 = 75 m.",
        ms: "Kerana 0.1 s ialah masa pergi balik, d = (1500 × 0.1) / 2 = 75 m.",
      },
    },
    {
      id: "phy-2025-k2-type-q5",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2025 K2 • Q5(d) (Typed)",
      question: {
        en: "[Kertas 2 Q5(d)] In Diagram 5.1, base current I_B = 100 μA and collector current I_C = 60 mA. Calculate the current amplification factor β.",
        ms: "[Kertas 2 Q5(d)] Dalam Rajah 5.1, arus tapak I_B = 100 μA dan arus pengumpul I_C = 60 mA. Hitung faktor penggandaan arus β.",
      },
      options: [],
      correctKeywords: ["600"],
      sampleAnswer: {
        en: "β = (60 × 10⁻³) / (100 × 10⁻⁶) = 600",
        ms: "β = (60 × 10⁻³) / (100 × 10⁻⁶) = 600",
      },
      explanation: {
        en: "β = I_C / I_B = 0.06 / 0.0001 = 600.",
        ms: "β = I_C / I_B = 0.06 / 0.0001 = 600.",
      },
    },
    {
      id: "phy-2025-k2-type-q6",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2025 K2 • Q6(d) (Typed)",
      question: {
        en: "[Kertas 2 Q6(d)] Calculate the heat absorbed by the fish when 500 g of steam condenses on it (l_v = 2.26 × 10⁶ J kg⁻¹) (in J).",
        ms: "[Kertas 2 Q6(d)] Hitung jumlah haba diserap ikan apabila 500 g stim terkondensasi (l_v = 2.26 × 10⁶ J kg⁻¹) (dalam J).",
      },
      options: [],
      correctKeywords: ["1.13", "1130000"],
      sampleAnswer: {
        en: "Q = 0.5 × 2.26 × 10⁶ = 1.13 × 10⁶ J",
        ms: "Q = 0.5 × 2.26 × 10⁶ = 1.13 × 10⁶ J",
      },
      explanation: {
        en: "Convert 500 g = 0.5 kg; Q = ml_v = 0.5 × 2.26 × 10⁶ = 1.13 × 10⁶ J.",
        ms: "m = 0.5 kg; Q = ml_v = 1.13 × 10⁶ J.",
      },
    },
    {
      id: "phy-2025-k2-draw-q9",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2025 K2 • Q9(b) (Drawing)",
      question: {
        en: "[Kertas 2 Q9(b)] Sketch the train's velocity-time (v-t) graph: 20 m s⁻¹ constant (0–2 s), linear increase to 40 m s⁻¹ (2–6 s), and 40 m s⁻¹ constant (6–10 s).",
        ms: "[Kertas 2 Q9(b)] Lukis graf halaju-masa (v-t) kereta api: malar 20 m s⁻¹ (0–2 s), meningkat linear ke 40 m s⁻¹ (2–6 s) dan malar 40 m s⁻¹ (6–10 s).",
      },
      options: [],
      drawingChecklist: [
        { en: "Axes labelled clearly: Velocity (m s⁻¹) vs Time (s)", ms: "Paksi berlabel jelas: Halaju (m s⁻¹) melawan Masa (s)" },
        { en: "Horizontal line at 20 from t = 0 to 2 s, then straight slope up to (6, 40)", ms: "Garis mendatar pada 20 dari t = 0–2 s, kemudian garis lurus menaik ke (6, 40)" },
        { en: "Horizontal line at 40 from t = 6 to 10 s", ms: "Garis mendatar pada 40 dari t = 6–10 s" },
      ],
      sampleAnswer: {
        en: "Flat at 20 (0–2 s), straight ramp up to 40 (2–6 s), flat at 40 (6–10 s).",
        ms: "Mendatar 20 (0–2 s), condong naik ke 40 (2–6 s), mendatar 40 (6–10 s).",
      },
      explanation: {
        en: "Area under the three segments (rectangle + trapezium + rectangle) equals total displacement 320 m.",
        ms: "Luas di bawah ketiga-tiga bahagian graf memberikan jumlah sesaran 320 m.",
      },
    },
    {
      id: "phy-2025-k2-type-q9",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2025 K2 • Q9(b)(ii) (Typed)",
      question: {
        en: "[Kertas 2 Q9(b)(ii)] For the velocity-time graph (20 m s⁻¹ for 0–2 s, accelerating to 40 m s⁻¹ over 2–6 s, 40 m s⁻¹ for 6–10 s), calculate the average velocity from 0 s to 10 s (in m s⁻¹).",
        ms: "[Kertas 2 Q9(b)(ii)] Bagi graf halaju-masa (20 m s⁻¹ bagi 0–2 s, memecut ke 40 m s⁻¹ bagi 2–6 s, 40 m s⁻¹ bagi 6–10 s), hitung halaju purata dari 0 s hingga 10 s (dalam m s⁻¹).",
      },
      options: [],
      correctKeywords: ["32"],
      sampleAnswer: {
        en: "s = 40 + 120 + 160 = 320 m; v_avg = 320 / 10 = 32 m s⁻¹",
        ms: "s = 320 m; halaju purata = 320 / 10 = 32 m s⁻¹",
      },
      explanation: {
        en: "Displacement s = (2×20) + ½(20+40)(4) + (4×40) = 320 m; average velocity = 320 / 10 = 32 m s⁻¹.",
        ms: "Sesaran = 320 m; halaju purata = 320 / 10 = 32 m s⁻¹.",
      },
    },
  ];
}
