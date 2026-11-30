import type { QuizItem } from "@/components/spm-quiz-runner";

import type { SpmQuestion } from "./spm-data";
import type { Paper2SectionQuestion } from "./spm-physics-2024";

export const MATEMATIK_2024_K1_QUESTIONS: SpmQuestion[] = [
  {
    id: "math-2024-k1-1",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q1",
    question: { en: "Calculate 11001₂ + 10111₂ =", ms: "Hitung 11001₂ + 10111₂ =" },
    options: [
      { id: "a", text: { en: "110000₂", ms: "110000₂" }, correct: true },
      { id: "b", text: { en: "101110₂", ms: "101110₂" }, correct: false },
      { id: "c", text: { en: "101100₂", ms: "101100₂" }, correct: false },
      { id: "d", text: { en: "100000₂", ms: "100000₂" }, correct: false },
    ],
    explanation: {
      en: "11001₂ (25₁₀) + 10111₂ (23₁₀) = 48₁₀ = 110000₂.",
      ms: "11001₂ + 10111₂ = 110000₂.",
    },
  },
  {
    id: "math-2024-k1-2",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q2",
    question: {
      en: "Deemi Boutique sells a wallet for RM225 with a RM15 discount. Calculate the price in base 7.",
      ms: "Butik Deemi menjual dompet berharga RM225 dengan diskaun RM15. Hitung harga dalam asas 7 yang perlu dibayar.",
    },
    options: [
      { id: "a", text: { en: "RM405₇", ms: "RM405₇" }, correct: false },
      { id: "b", text: { en: "RM420₇", ms: "RM420₇" }, correct: true },
      { id: "c", text: { en: "RM441₇", ms: "RM441₇" }, correct: false },
      { id: "d", text: { en: "RM462₇", ms: "RM462₇" }, correct: false },
    ],
    explanation: {
      en: "Price = RM225 − RM15 = RM210₁₀. Repeated division by 7: 210 = 4×49 + 2×7 + 0 = 420₇.",
      ms: "RM225 − RM15 = RM210₁₀ = 420₇.",
    },
  },
  {
    id: "math-2024-k1-3",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q3",
    question: {
      en: "Simplify: (m⁴ × n⁻⁶)^(1/2) ÷ (m⁻²n)²",
      ms: "Ringkaskan: (m⁴ × n⁻⁶)^(1/2) ÷ (m⁻²n)²",
    },
    options: [
      { id: "a", text: { en: "m⁻²n⁻²", ms: "m⁻²n⁻²" }, correct: false },
      { id: "b", text: { en: "m⁻²n⁻¹", ms: "m⁻²n⁻¹" }, correct: false },
      { id: "c", text: { en: "m⁶n⁻⁷", ms: "m⁶n⁻⁷" }, correct: false },
      { id: "d", text: { en: "m⁶n⁻⁵", ms: "m⁶n⁻⁵" }, correct: true },
    ],
    explanation: {
      en: "(m²n⁻³) ÷ (m⁻⁴n²) = m^(2−(−4)) n^(−3−2) = m⁶n⁻⁵.",
      ms: "m²n⁻³ ÷ m⁻⁴n² = m^(2−(−4)) n^(−3−2) = m⁶n⁻⁵.",
    },
  },
  {
    id: "math-2024-k1-4",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q4",
    question: {
      en: "Given the number sequence: 3/2, 7/4, 2, x, 5/2, y, ... Calculate the value of x + y.",
      ms: "Diberi jujukan nombor: 3/2, 7/4, 2, x, 5/2, y, ... Hitung nilai bagi x + y.",
    },
    options: [
      { id: "a", text: { en: "5", ms: "5" }, correct: true },
      { id: "b", text: { en: "7", ms: "7" }, correct: false },
      { id: "c", text: { en: "9", ms: "9" }, correct: false },
      { id: "d", text: { en: "10", ms: "10" }, correct: false },
    ],
    explanation: {
      en: "Sequence in quarters: 6/4, 7/4, 8/4, 9/4, 10/4, 11/4 → x = 9/4, y = 11/4 → x + y = 20/4 = 5.",
      ms: "Jujukan bertambah 1/4: x = 9/4, y = 11/4 → x + y = 5.",
    },
  },
  {
    id: "math-2024-k1-5",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q5",
    question: {
      en: "A closed cubical water tank has a volume of 1728 m³. Calculate its total surface area in m².",
      ms: "Sebuah tangki tertutup berbentuk kubus mempunyai isi padu 1728 m³. Hitung jumlah luas permukaan (m²) tangki itu.",
    },
    options: [
      { id: "a", text: { en: "576", ms: "576" }, correct: false },
      { id: "b", text: { en: "720", ms: "720" }, correct: false },
      { id: "c", text: { en: "864", ms: "864" }, correct: true },
      { id: "d", text: { en: "1152", ms: "1152" }, correct: false },
    ],
    explanation: {
      en: "Side = ∛1728 = 12 m. Surface area = 6 × 12² = 6 × 144 = 864 m².",
      ms: "Panjang sisi = ∛1728 = 12 m. Jumlah luas permukaan = 6 × 12² = 864 m².",
    },
  },
  {
    id: "math-2024-k1-6",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q6",
    question: {
      en: "Zali's May salary was RM8 000 with expenses (savings RM800, housing RM1200, insurance RM400, car RM1000, groceries RM1500, utilities RM650, children RM600, petrol RM700). In June he got a 10% raise and increased fixed savings by RM200. Calculate June's cash flow.",
      ms: "Gaji Zali bulan Mei RM8 000 dengan perbelanjaan (simpanan RM800, rumah RM1200, insurans RM400, kereta RM1000, dapur RM1500, utiliti RM650, anak RM600, petrol RM700). Bulan Jun gajinya naik 10% dan simpanan tetap ditambah RM200. Hitung aliran tunainya.",
    },
    options: [
      { id: "a", text: { en: "RM950", ms: "RM950" }, correct: false },
      { id: "b", text: { en: "RM1 150", ms: "RM1 150" }, correct: false },
      { id: "c", text: { en: "RM1 750", ms: "RM1 750" }, correct: true },
      { id: "d", text: { en: "RM1 950", ms: "RM1 950" }, correct: false },
    ],
    explanation: {
      en: "June salary = 8000 × 1.1 = RM8 800. Total outflow = 1000+1200+400+1000+1500+650+600+700 = RM7 050. Cash flow = 8800 − 7050 = RM1 750.",
      ms: "Gaji Jun = RM8 800; jumlah perbelanjaan = RM7 050 → Aliran tunai = RM1 750.",
    },
  },
  {
    id: "math-2024-k1-7",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q7",
    question: {
      en: "Fahmi pays RM184.50 assessment tax every half year. If his home's annual value is RM7 380, calculate the property assessment tax rate.",
      ms: "Fahmi membayar cukai pintu RM184.50 setiap setengah tahun. Hitung kadar cukai pintu jika nilai tahunan kediamannya ialah RM7 380.",
    },
    options: [
      { id: "a", text: { en: "2.5%", ms: "2.5%" }, correct: false },
      { id: "b", text: { en: "5.0%", ms: "5.0%" }, correct: true },
      { id: "c", text: { en: "6.0%", ms: "6.0%" }, correct: false },
      { id: "d", text: { en: "10.0%", ms: "10.0%" }, correct: false },
    ],
    explanation: {
      en: "Annual tax = 184.50 × 2 = RM369. Rate = (369 / 7380) × 100% = 5.0%.",
      ms: "Cukai setahun = RM184.50 × 2 = RM369 → Kadar = (369 / 7380) × 100% = 5%.",
    },
  },
  {
    id: "math-2024-k1-8",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q8",
    question: {
      en: "Ben bought a third party motor insurance policy. Which situation is covered by this policy?",
      ms: "Ben membeli polisi insurans motor pihak ketiga. Situasi manakah dilindungi oleh polisi tersebut?",
    },
    options: [
      { id: "a", text: { en: "Ben's car was stolen", ms: "Kereta Ben dicuri" }, correct: false },
      { id: "b", text: { en: "The repair cost of the car hit by Ben", ms: "Kos baik pulih kereta yang dilanggar oleh Ben" }, correct: true },
      { id: "c", text: { en: "The repair cost of Ben's own car due to accident", ms: "Kos baik pulih kereta Ben akibat kemalangan" }, correct: false },
      { id: "d", text: { en: "Ben's car caught on fire by fuel tank leakage", ms: "Kereta Ben terbakar akibat kebocoran tangki minyak" }, correct: false },
    ],
    explanation: {
      en: "Third-party motor insurance covers injury/death or property damage suffered by other (third) parties caused by Ben's vehicle.",
      ms: "Polisi pihak ketiga hanya melindungi kecederaan atau kerosakan harta benda pihak ketiga yang dilanggar.",
    },
  },
  {
    id: "math-2024-k1-9",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q9",
    question: {
      en: "Sue's 1600 cc car (Peninsular) has Third Party base premium RM135.00 and NCD 45%. Calculate the insurance amount she pays.",
      ms: "Kereta 1600 cc Sue (Semenanjung) mempunyai premium polisi pihak ketiga RM135.00 dengan NCD 45%. Cari amaun insurans perlu dibayar.",
    },
    options: [
      { id: "a", text: { en: "RM54.27", ms: "RM54.27" }, correct: false },
      { id: "b", text: { en: "RM60.75", ms: "RM60.75" }, correct: false },
      { id: "c", text: { en: "RM66.33", ms: "RM66.33" }, correct: false },
      { id: "d", text: { en: "RM74.25", ms: "RM74.25" }, correct: true },
    ],
    explanation: {
      en: "NCD = 45% × 135 = RM60.75. Payable = 135 − 60.75 = RM74.25.",
      ms: "NCD 45% = RM60.75 → Amaun dibayar = RM135 − RM60.75 = RM74.25.",
    },
  },
  {
    id: "math-2024-k1-10",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q10",
    question: { en: "Given 2 − (3/4)m = 2(m − 1), find the value of m.", ms: "Diberi 2 − (3/4)m = 2(m − 1), cari nilai m." },
    options: [
      { id: "a", text: { en: "5/7", ms: "5/7" }, correct: false },
      { id: "b", text: { en: "10/11", ms: "10/11" }, correct: false },
      { id: "c", text: { en: "16/11", ms: "16/11" }, correct: true },
      { id: "d", text: { en: "9/5", ms: "9/5" }, correct: false },
    ],
    explanation: {
      en: "2 − (3/4)m = 2m − 2 → (11/4)m = 4 → m = 16/11.",
      ms: "2m + 3/4 m = 4 → 11/4 m = 4 → m = 16/11.",
    },
  },
  {
    id: "math-2024-k1-11",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q11",
    question: {
      en: "Express (k + 2)/k − (1 − k)/(3k) as a single fraction in simplest form.",
      ms: "Ungkapkan (k + 2)/k − (1 − k)/(3k) sebagai pecahan tunggal dalam bentuk termudah.",
    },
    options: [
      { id: "a", text: { en: "(2k + 1) / (3k)", ms: "(2k + 1) / (3k)" }, correct: false },
      { id: "b", text: { en: "(2k + 5) / (3k)", ms: "(2k + 5) / (3k)" }, correct: false },
      { id: "c", text: { en: "(4k + 1) / (3k)", ms: "(4k + 1) / (3k)" }, correct: false },
      { id: "d", text: { en: "(4k + 5) / (3k)", ms: "(4k + 5) / (3k)" }, correct: true },
    ],
    explanation: {
      en: "(3(k + 2) − (1 − k)) / (3k) = (3k + 6 − 1 + k) / (3k) = (4k + 5) / (3k).",
      ms: "(3k + 6 − 1 + k) / 3k = (4k + 5) / 3k.",
    },
  },
  {
    id: "math-2024-k1-12",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q12",
    question: {
      en: "Line GH has H(9, 8) and G on the positive x-axis (0 < x < 9). Given length GH = 10 units, find the x-intercept of GH.",
      ms: "Garis lurus GH mempunyai H(9, 8) dan G di paksi-x positif (0 < x < 9). Diberi GH = 10 unit, cari pintasan-x bagi GH.",
    },
    options: [
      { id: "a", text: { en: "1", ms: "1" }, correct: false },
      { id: "b", text: { en: "2", ms: "2" }, correct: false },
      { id: "c", text: { en: "3", ms: "3" }, correct: true },
      { id: "d", text: { en: "4", ms: "4" }, correct: false },
    ],
    explanation: {
      en: "(9 − x)² + (8 − 0)² = 10² → (9 − x)² = 36 → 9 − x = 6 → x = 3 (since x < 9).",
      ms: "√((9−x)² + 8²) = 10 → 9 − x = 6 → x = 3.",
    },
  },
  {
    id: "math-2024-k1-13",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q13",
    question: {
      en: "Diagram 3 shows a downward parabola with maximum point P(−1, 9) and y-intercept 8. Which quadratic function represents the graph?",
      ms: "Rajah 3 menunjukkan graf kuadratik dengan titik maksimum P(−1, 9) dan pintasan-y = 8. Fungsi manakah mewakilinya?",
    },
    options: [
      { id: "a", text: { en: "f(x) = x² + 2x + 8", ms: "f(x) = x² + 2x + 8" }, correct: false },
      { id: "b", text: { en: "f(x) = x² − 2x + 8", ms: "f(x) = x² − 2x + 8" }, correct: false },
      { id: "c", text: { en: "f(x) = −x² + 2x + 8", ms: "f(x) = −x² + 2x + 8" }, correct: false },
      { id: "d", text: { en: "f(x) = −x² − 2x + 8", ms: "f(x) = −x² − 2x + 8" }, correct: true },
    ],
    explanation: {
      en: "Maximum shape → a = −1. Axis of symmetry x = −b/(2a) = −1 → −b/(−2) = −1 → b = −2. Thus f(x) = −x² − 2x + 8.",
      ms: "Bentuk masam (−x²); pada x = −1, −(−1)² − 2(−1) + 8 = 9 → f(x) = −x² − 2x + 8.",
    },
  },
  {
    id: "math-2024-k1-14",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q14",
    question: {
      en: "Zara allocates at most RM330 to buy x baju kurung (RM60 each) and y baju kebaya (RM75 each). Which inequality represents this?",
      ms: "Zara memperuntukkan selebih-lebihnya RM330 membeli x baju kurung (RM60 sepasang) dan y baju kebaya (RM75 sepasang). Ketaksamaan manakah betul?",
    },
    options: [
      { id: "a", text: { en: "60x + 75y ≤ 330", ms: "60x + 75y ≤ 330" }, correct: true },
      { id: "b", text: { en: "60x + 75y ≥ 330", ms: "60x + 75y ≥ 330" }, correct: false },
      { id: "c", text: { en: "60x + 75y < 330", ms: "60x + 75y < 330" }, correct: false },
      { id: "d", text: { en: "60x + 75y > 330", ms: "60x + 75y > 330" }, correct: false },
    ],
    explanation: {
      en: "'At most' (selebih-lebihnya) translates to less than or equal to (≤): 60x + 75y ≤ 330.",
      ms: "'Selebih-lebihnya' bermaksud kurang daripada atau sama dengan (≤): 60x + 75y ≤ 330.",
    },
  },
  {
    id: "math-2024-k1-15",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q15",
    question: {
      en: "Diagram 4 shows a car travelling 120 km in a total time of 2 hours (including a 0.2 h rest). Calculate its average speed in km h⁻¹.",
      ms: "Rajah 4 menunjukkan perjalanan sejauh 120 km dalam masa 2 jam. Hitung laju purata dalam km j⁻¹ bagi keseluruhan perjalanan.",
    },
    options: [
      { id: "a", text: { en: "85.0", ms: "85.0" }, correct: false },
      { id: "b", text: { en: "60.0", ms: "60.0" }, correct: true },
      { id: "c", text: { en: "57.5", ms: "57.5" }, correct: false },
      { id: "d", text: { en: "40.5", ms: "40.5" }, correct: false },
    ],
    explanation: {
      en: "Average speed = Total distance / Total time = 120 km / 2 h = 60.0 km h⁻¹.",
      ms: "Laju purata = 120 km / 2 j = 60.0 km j⁻¹.",
    },
  },
  {
    id: "math-2024-k1-16",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q16",
    question: {
      en: "In Diagram 5, speed drops from 20 m s⁻¹ at t = 10 s to 0 m s⁻¹ at t = 15 s. Calculate the deceleration in m s⁻².",
      ms: "Dalam Rajah 5, laju menyusut dari 20 m s⁻¹ pada t = 10 s kepada 0 m s⁻¹ pada t = 15 s. Hitung nyahpecutan dalam m s⁻².",
    },
    options: [
      { id: "a", text: { en: "8", ms: "8" }, correct: false },
      { id: "b", text: { en: "6", ms: "6" }, correct: false },
      { id: "c", text: { en: "4", ms: "4" }, correct: true },
      { id: "d", text: { en: "2", ms: "2" }, correct: false },
    ],
    explanation: {
      en: "Deceleration = (20 − 0) / (15 − 10) = 20 / 5 = 4 m s⁻².",
      ms: "Nyahpecutan = 20 / (15 − 10) = 4 m s⁻².",
    },
  },
  {
    id: "math-2024-k1-17",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q17",
    question: {
      en: "A 2 N load stretches a spring by x = 10 cm. Given F ∝ x, find the value of F when x = 15 cm.",
      ms: "Beban 2 N memanjangkan spring sebanyak 10 cm. Diberi F ∝ x, cari nilai F apabila x = 15 cm.",
    },
    options: [
      { id: "a", text: { en: "3 N", ms: "3 N" }, correct: true },
      { id: "b", text: { en: "7 N", ms: "7 N" }, correct: false },
      { id: "c", text: { en: "20 N", ms: "20 N" }, correct: false },
      { id: "d", text: { en: "25 N", ms: "25 N" }, correct: false },
    ],
    explanation: {
      en: "k = F/x = 2/10 = 1/5 → F = (1/5)(15) = 3 N.",
      ms: "F = kx; k = 2/10 = 1/5 → F(15) = 3 N.",
    },
  },
  {
    id: "math-2024-k1-18",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q18",
    question: {
      en: "p varies inversely as √w. Given p = 4 when w = 9, find the relation between p and w.",
      ms: "p berubah secara songsang dengan √w. Diberi p = 4 apabila w = 9, cari hubungan antara p dan w.",
    },
    options: [
      { id: "a", text: { en: "p = 18 / √w", ms: "p = 18 / √w" }, correct: false },
      { id: "b", text: { en: "p = 12 / √w", ms: "p = 12 / √w" }, correct: true },
      { id: "c", text: { en: "p = (9/2)√w", ms: "p = (9/2)√w" }, correct: false },
      { id: "d", text: { en: "p = (4/3)√w", ms: "p = (4/3)√w" }, correct: false },
    ],
    explanation: {
      en: "k = p√w = 4 × √9 = 12 → p = 12 / √w.",
      ms: "k = 4√9 = 12 → p = 12 / √w.",
    },
  },
  {
    id: "math-2024-k1-19",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q19",
    question: {
      en: "r varies directly as s and inversely as t³. When s = 4, t = 2, r = 6. Calculate m when r = 3, s = m, t = 8.",
      ms: "r berubah secara langsung dengan s dan songsang dengan t³. Bila s=4, t=2, r=6. Hitung m apabila r=3, s=m, t=8.",
    },
    options: [
      { id: "a", text: { en: "1/32", ms: "1/32" }, correct: false },
      { id: "b", text: { en: "1/2", ms: "1/2" }, correct: false },
      { id: "c", text: { en: "128", ms: "128" }, correct: true },
      { id: "d", text: { en: "512", ms: "512" }, correct: false },
    ],
    explanation: {
      en: "k = r t³ / s = (6 × 8) / 4 = 12. Then 3 = 12m / 8³ = 12m / 512 → m = 1536 / 12 = 128.",
      ms: "k = 6(2)³/4 = 12 → 3 = 12m / 512 → m = 128.",
    },
  },
  {
    id: "math-2024-k1-20",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q20",
    question: {
      en: "Evaluate matrix expression: 2[2, 3; 1, 2] − [4, −7; −1, 3] + [−1, 4; 5, 2]",
      ms: "Nilaikan: 2[2, 3; 1, 2] − [4, −7; −1, 3] + [−1, 4; 5, 2]",
    },
    options: [
      { id: "a", text: { en: "[−1, 17; 8, 3]", ms: "[−1, 17; 8, 3]" }, correct: true },
      { id: "b", text: { en: "[−1, 17; 7, 1]", ms: "[−1, 17; 7, 1]" }, correct: false },
      { id: "c", text: { en: "[−1, 14; 8, 1]", ms: "[−1, 14; 8, 1]" }, correct: false },
      { id: "d", text: { en: "[−1, 3; 6, 3]", ms: "[−1, 3; 6, 3]" }, correct: false },
    ],
    explanation: {
      en: "[4, 6; 2, 4] − [4, −7; −1, 3] + [−1, 4; 5, 2] = [−1, 17; 8, 3].",
      ms: "[4−4−1, 6+7+4; 2+1+5, 4−3+2] = [−1, 17; 8, 3].",
    },
  },
  {
    id: "math-2024-k1-21",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q21",
    question: {
      en: "Matrix K = [(−13 + x)/3, 20]ᵀ equals matrix L = [−3, 4y − x]ᵀ. Find x and y.",
      ms: "Matriks K = [(−13+x)/3; 20] sama dengan L = [−3; 4y−x]. Cari nilai x dan y.",
    },
    options: [
      { id: "a", text: { en: "x = −4, y = −6", ms: "x = −4, y = −6" }, correct: false },
      { id: "b", text: { en: "x = −4, y = 4", ms: "x = −4, y = 4" }, correct: false },
      { id: "c", text: { en: "x = 4, y = 4", ms: "x = 4, y = 4" }, correct: false },
      { id: "d", text: { en: "x = 4, y = 6", ms: "x = 4, y = 6" }, correct: true },
    ],
    explanation: {
      en: "(−13 + x)/3 = −3 → −13 + x = −9 → x = 4. Then 4y − 4 = 20 → 4y = 24 → y = 6.",
      ms: "(−13 + x)/3 = −3 → x = 4; 4y − 4 = 20 → y = 6.",
    },
  },
  {
    id: "math-2024-k1-22",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q22",
    question: {
      en: "PQRST is a regular pentagon with extended straight lines QVU, STU, PVT, and ∠QVP = 130° (∠TVU = 50°). Find x (∠VUT).",
      ms: "PQRST ialah pentagon sekata dengan garis lurus QVU, STU, PVT serta ∠PVQ = 130° (∠TVU = 50°). Cari nilai x.",
    },
    options: [
      { id: "a", text: { en: "54", ms: "54" }, correct: false },
      { id: "b", text: { en: "58", ms: "58" }, correct: true },
      { id: "c", text: { en: "70", ms: "70" }, correct: false },
      { id: "d", text: { en: "72", ms: "72" }, correct: false },
    ],
    explanation: {
      en: "Exterior angle of regular pentagon ∠VTU = 360°/5 = 72°. In ΔTVU, x = 180° − 72° − 50° = 58°.",
      ms: "Sudut peluaran pentagon = 72°. Dalam ΔTVU, x = 180° − 72° − 50° = 58°.",
    },
  },
  {
    id: "math-2024-k1-23",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q23",
    question: {
      en: "Four 2 m × 2 m squares form grid L-M-N / K-S-T / R-Q-P (S at centre). Blue team moves equidistant from L and N; Red team moves 2 m from S. Where do they intersect?",
      ms: "Gabungan empat segi empat sama bersisi 2 m membentuk grid L-M-N / K-S-T / R-Q-P (S di tengah). Pasukan biru bergerak sama jarak dari L dan N; pasukan merah sentiasa 2 m dari S. Tentukan titik persilangan.",
    },
    options: [
      { id: "a", text: { en: "M", ms: "M" }, correct: true },
      { id: "b", text: { en: "T", ms: "T" }, correct: false },
      { id: "c", text: { en: "S", ms: "S" }, correct: false },
      { id: "d", text: { en: "K", ms: "K" }, correct: false },
    ],
    explanation: {
      en: "Perpendicular bisector of LN is vertical line MSQ, and M sits 2 m vertically above centre S.",
      ms: "Pembahagi dua sama serenjang LN ialah garis MSQ, dan M terletak tepat 2 m dari S.",
    },
  },
  {
    id: "math-2024-k1-24",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q24",
    question: {
      en: "In Diagram 9, projection lines through corresponding vertices of Triangles I and II converge at which grid point (centre of enlargement)?",
      ms: "Dalam Rajah 9, garis sambungan bucu-bucu sepadan segi tiga I dan II bertemu pada titik manakah (pusat pembesaran)?",
    },
    options: [
      { id: "a", text: { en: "A", ms: "A" }, correct: false },
      { id: "b", text: { en: "B", ms: "B" }, correct: false },
      { id: "c", text: { en: "C", ms: "C" }, correct: true },
      { id: "d", text: { en: "D", ms: "D" }, correct: false },
    ],
    explanation: {
      en: "Drawing straight rays connecting each image vertex back through its object vertex converges at point C.",
      ms: "Garis lurus yang menyambungkan pasangan bucu imej dan objek bersilang pada titik C.",
    },
  },
  {
    id: "math-2024-k1-25",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q25",
    question: {
      en: "Nora divides a right trapezium plot (base 120 m, heights 48 m and 192 m) into 3 congruent sections: Pineapple, Mango, Rambutan. Calculate the fence length for the middle Mango section.",
      ms: "Nora membahagikan tanah trapezium (tapak 120 m, tinggi kiri 48 m, kanan 192 m) kepada 3 bahagian kongruen (Nanas, Mangga, Rambutan). Hitung panjang pagar bahagian Mangga.",
    },
    options: [
      { id: "a", text: { en: "357.56", ms: "357.56" }, correct: false },
      { id: "b", text: { en: "360.00", ms: "360.00" }, correct: false },
      { id: "c", text: { en: "362.38", ms: "362.38" }, correct: true },
      { id: "d", text: { en: "379.94", ms: "379.94" }, correct: false },
    ],
    explanation: {
      en: "Height diff per slanted roof = (192 − 48)/2? Left sides: 72 m − 48 m = 24 m drop over 120 m → slanted edge = √(24² + 120²) = 122.38 m. Fence = 72 + 120 + 48 + 122.38 = 362.38 m.",
      ms: "Sisi condong = √(24² + 120²) = 122.38 m → Panjang pagar = 72 + 120 + 48 + 122.38 = 362.38 m.",
    },
  },
  {
    id: "math-2024-k1-26",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q26",
    question: {
      en: "In Diagram 11, Trapezium R (bottom-right) is the image of Trapezium P (top-right) under combined transformation UV (V first, then U), passing through Q (bottom-left). Identify V and U.",
      ms: "Dalam Rajah 11, Trapezium R ialah imej bagi P di bawah gabungan transformasi UV (V dahulu, diikuti U) melalui Q. Yang manakah betul bagi V dan U?",
    },
    options: [
      { id: "a", text: { en: "V: Reflection in y = −x | U: Translation (10, −5)", ms: "V: Pantulan pada y = −x | U: Translasi (10, −5)" }, correct: true },
      { id: "b", text: { en: "V: Reflection in y = −x | U: Translation (−10, 5)", ms: "V: Pantulan pada y = −x | U: Translasi (−10, 5)" }, correct: false },
      { id: "c", text: { en: "V: Translation (−10, 5) | U: Reflection in y = x", ms: "V: Translasi (−10, 5) | U: Pantulan pada y = x" }, correct: false },
      { id: "d", text: { en: "V: Translation (10, −5) | U: Reflection in y = x", ms: "V: Translasi (10, −5) | U: Pantulan pada y = x" }, correct: false },
    ],
    explanation: {
      en: "First V reflects P across y = −x onto Q; then U translates Q right 10 and down 5: (10, −5) onto R.",
      ms: "Transformasi V (pantulan pada y = −x) memeta P kepada Q, diikuti U (translasi (10, −5)) ke R.",
    },
  },
  {
    id: "math-2024-k1-27",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q27",
    question: {
      en: "On a unit circle, P(0.57, 0.82) makes 55° in Quadrant I, then reflects to Quadrant II with reference angle 55° (obtuse θ = 125°). Find cos θ.",
      ms: "Pada bulatan unit, P(0.57, 0.82) bersudut 55° di sukuan I dan θ di sukuan II bersudut rujukan 55° (θ = 125°). Cari kos θ.",
    },
    options: [
      { id: "a", text: { en: "0.82", ms: "0.82" }, correct: false },
      { id: "b", text: { en: "0.57", ms: "0.57" }, correct: false },
      { id: "c", text: { en: "−0.82", ms: "−0.82" }, correct: false },
      { id: "d", text: { en: "−0.57", ms: "−0.57" }, correct: true },
    ],
    explanation: {
      en: "In Quadrant II, cosine is negative: cos 125° = −cos 55° = −0.57.",
      ms: "Di sukuan II, kosinus bernilai negatif: kos 125° = −kos 55° = −0.57.",
    },
  },
  {
    id: "math-2024-k1-28",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q28",
    question: {
      en: "Diagram 13 shows y = sin x with point Q at y = −0.5 between 180° and 270°. What are the coordinates of Q?",
      ms: "Rajah 13 menunjukkan graf y = sin x dengan titik Q pada y = −0.5 antara 180° hingga 270°. Apakah koordinat Q?",
    },
    options: [
      { id: "a", text: { en: "(−0.5, 225°)", ms: "(−0.5, 225°)" }, correct: false },
      { id: "b", text: { en: "(−0.5, 210°)", ms: "(−0.5, 210°)" }, correct: false },
      { id: "c", text: { en: "(225°, −0.5)", ms: "(225°, −0.5)" }, correct: false },
      { id: "d", text: { en: "(210°, −0.5)", ms: "(210°, −0.5)" }, correct: true },
    ],
    explanation: {
      en: "sin x = −0.5 in Quadrant III gives x = 180° + 30° = 210°, so coordinates (x, y) are (210°, −0.5).",
      ms: "sin 210° = −0.5; maka koordinat Q ialah (210°, −0.5).",
    },
  },
  {
    id: "math-2024-k1-29",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q29",
    question: {
      en: "Statement: 'If 3 is a root of x² − 9 = 0, then 3 is not a root of (x + 3)(x − 3) = 0.' Which correctly identifies one of its related implications?",
      ms: "Pernyataan: 'Jika 3 ialah punca bagi x² − 9 = 0, maka 3 bukan punca bagi (x + 3)(x − 3) = 0.' Antara berikut, manakah betul?",
    },
    options: [
      { id: "a", text: { en: "Implication: If 3 is a root of (x+3)(x−3)=0, then 3 is not a root of x²−9=0", ms: "Implikasi: Jika 3 punca (x+3)(x−3)=0, maka bukan punca x²−9=0" }, correct: false },
      { id: "b", text: { en: "Converse: If 3 is a root of x²−9=0, then 3 is not a root of (x+3)(x−3)=0", ms: "Akas: Jika 3 punca x²−9=0, maka bukan punca (x+3)(x−3)=0" }, correct: false },
      { id: "c", text: { en: "Inverse: If 3 is not a root of x²−9=0, then 3 is a root of (x+3)(x−3)=0", ms: "Songsangan: Jika 3 bukan punca x²−9=0, maka 3 punca (x+3)(x−3)=0" }, correct: true },
      { id: "d", text: { en: "Contrapositive: If 3 is not a root of (x+3)(x−3)=0, then 3 is a root of x²−9=0", ms: "Kontrapositif: Jika 3 bukan punca (x+3)(x−3)=0, maka 3 punca x²−9=0" }, correct: false },
    ],
    explanation: {
      en: "Inverse negates both antecedent p and consequent q (~p → ~q): 'If 3 is not a root of x²−9=0, then 3 is a root of (x+3)(x−3)=0'.",
      ms: "Songsangan menafikan kedua-dua p dan q (~p → ~q) — jawapan tepat ialah C.",
    },
  },
  {
    id: "math-2024-k1-30",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q30",
    question: {
      en: "Cone arrangements have 3, 5, 7 cones respectively, each with diameter 6 cm and height 7 cm. Calculate total volume in cm³ in the 6th arrangement.",
      ms: "Susunan kon mempunyai bilangan 3, 5, 7 dengan diameter 6 cm dan tinggi 7 cm setiap satu. Hitung jumlah isi padu (cm³) susunan ke-6.",
    },
    options: [
      { id: "a", text: { en: "84 π", ms: "84 π" }, correct: false },
      { id: "b", text: { en: "126 π", ms: "126 π" }, correct: false },
      { id: "c", text: { en: "231 π", ms: "231 π" }, correct: false },
      { id: "d", text: { en: "273 π", ms: "273 π" }, correct: true },
    ],
    explanation: {
      en: "1 cone volume = (1/3)π(3²)(7) = 21π. 6th term in 3, 5, 7,... is 3 + 5(2) = 13 cones. Total = 13 × 21π = 273π.",
      ms: "Isi padu 1 kon = 21π; susunan ke-6 = 13 kon → 13 × 21π = 273π.",
    },
  },
  {
    id: "math-2024-k1-31",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q31",
    question: {
      en: "Given ξ = P ∪ Q ∪ R, P = {a, b, c, d, e}, Q = {c, d, e, f}, R = {d, e, f, g}. List elements of P ∩ R'.",
      ms: "Diberi P = {a, b, c, d, e}, Q = {c, d, e, f}, R = {d, e, f, g}. Senaraikan unsur bagi P ∩ R'.",
    },
    options: [
      { id: "a", text: { en: "{d, e}", ms: "{d, e}" }, correct: false },
      { id: "b", text: { en: "{a, b, c}", ms: "{a, b, c}" }, correct: true },
      { id: "c", text: { en: "{a, b, f, g}", ms: "{a, b, f, g}" }, correct: false },
      { id: "d", text: { en: "{a, b, c, d, e}", ms: "{a, b, c, d, e}" }, correct: false },
    ],
    explanation: {
      en: "R' = {a, b, c}, so P ∩ R' = {a, b, c}.",
      ms: "R' = {a, b, c}, maka P ∩ R' = {a, b, c}.",
    },
  },
  {
    id: "math-2024-k1-32",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q32",
    question: {
      en: "18 students like Science, 15 like Maths, and 29 like Science or Maths. Find how many like both Science and Maths.",
      ms: "18 murid meminati Sains, 15 meminati Matematik, dan 29 meminati Sains atau Matematik. Cari bilangan murid meminati Sains dan Matematik.",
    },
    options: [
      { id: "a", text: { en: "3", ms: "3" }, correct: false },
      { id: "b", text: { en: "4", ms: "4" }, correct: true },
      { id: "c", text: { en: "10", ms: "10" }, correct: false },
      { id: "d", text: { en: "13", ms: "13" }, correct: false },
    ],
    explanation: {
      en: "n(S ∩ M) = n(S) + n(M) − n(S ∪ M) = 18 + 15 − 29 = 4.",
      ms: "n(S ∩ M) = 18 + 15 − 29 = 4.",
    },
  },
  {
    id: "math-2024-k1-33",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q33",
    question: {
      en: "Diagram 16 shows a graph with 10 edges (including a loop at H). Which gives the correct Sum of degrees and vertex pairs for Hall (D)?",
      ms: "Rajah 16 menunjukkan graf 7 bucu dengan 10 tepi (termasuk 1 gelung di H). Yang manakah betul untuk Jumlah darjah dan pasangan bucu Dewan (D)?",
    },
    options: [
      { id: "a", text: { en: "20 | {(D, G), (D, K)}", ms: "20 | {(D, G), (D, K)}" }, correct: false },
      { id: "b", text: { en: "20 | {(D, G), (D, H), (D, K)}", ms: "20 | {(D, G), (D, H), (D, K)}" }, correct: true },
      { id: "c", text: { en: "18 | {(G, D), (K, D)}", ms: "18 | {(G, D), (K, D)}" }, correct: false },
      { id: "d", text: { en: "18 | {(G, D), (H, D), (K, D)}", ms: "18 | {(G, D), (H, D), (K, D)}" }, correct: false },
    ],
    explanation: {
      en: "Sum of degrees = 2 × E = 2 × 10 = 20 (degrees: 3+2+3+4+3+3+2 = 20). Vertex D connects to G, K, and H.",
      ms: "Jumlah darjah = 2(10) = 20; bucu D berhubung dengan G, H, K.",
    },
  },
  {
    id: "math-2024-k1-34",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q34",
    question: {
      en: "Mean height of 5 students is 1.52 m. Ain (1.60 m) and Hazra (1.58 m) join the group. Calculate the new mean height.",
      ms: "Min tinggi 5 murid ialah 1.52 m. Ain (1.60 m) dan Hazra (1.58 m) menyertai kumpulan itu. Hitung min tinggi baharu.",
    },
    options: [
      { id: "a", text: { en: "1.54", ms: "1.54" }, correct: true },
      { id: "b", text: { en: "1.56", ms: "1.56" }, correct: false },
      { id: "c", text: { en: "1.57", ms: "1.57" }, correct: false },
      { id: "d", text: { en: "1.59", ms: "1.59" }, correct: false },
    ],
    explanation: {
      en: "New mean = (5 × 1.52 + 1.60 + 1.58) / 7 = 10.78 / 7 = 1.54 m.",
      ms: "Min baharu = (7.6 + 1.6 + 1.58) / 7 = 1.54.",
    },
  },
  {
    id: "math-2024-k1-35",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q35",
    question: {
      en: "Determine the median of: 76, 62, 90, 35, 50, 76, 35, 68, 90, 40.",
      ms: "Tentukan median bagi data: 76, 62, 90, 35, 50, 76, 35, 68, 90, 40.",
    },
    options: [
      { id: "a", text: { en: "62", ms: "62" }, correct: false },
      { id: "b", text: { en: "63", ms: "63" }, correct: false },
      { id: "c", text: { en: "65", ms: "65" }, correct: true },
      { id: "d", text: { en: "68", ms: "68" }, correct: false },
    ],
    explanation: {
      en: "Ordered: 35, 35, 40, 50, 62, 68, 76, 76, 90, 90. Median = (62 + 68) / 2 = 65.",
      ms: "Susunan menaik memberi nilai tengah 62 dan 68 → Median = (62+68)/2 = 65.",
    },
  },
  {
    id: "math-2024-k1-36",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q36",
    question: {
      en: "A society has 24 Form 3 & Form 5 students, of whom 5/8 are Form 5. After 4 new Form 3 students join, find the probability a Form 3 student is chosen.",
      ms: "Persatuan ada 24 murid Tingkatan 3 dan 5, di mana 5/8 ialah Tingkatan 5. Kemudian 4 murid Tingkatan 3 baharu menyertai. Hitung kebarangkalian memilih murid Tingkatan 3.",
    },
    options: [
      { id: "a", text: { en: "9/28", ms: "9/28" }, correct: false },
      { id: "b", text: { en: "13/28", ms: "13/28" }, correct: true },
      { id: "c", text: { en: "15/28", ms: "15/28" }, correct: false },
      { id: "d", text: { en: "19/28", ms: "19/28" }, correct: false },
    ],
    explanation: {
      en: "Form 5 = (5/8)×24 = 15, so Form 3 initially = 9. After +4 join: Form 3 = 13, Total = 28 → P = 13/28.",
      ms: "Tingkatan 3 = (24 − 15) + 4 = 13 daripada 28 orang → 13/28.",
    },
  },
  {
    id: "math-2024-k1-37",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q37",
    question: {
      en: "From the BMI dot plot (Diagram 17: smallest dot at 17, tallest column of 5 dots at 20), calculate the difference between mode and smallest BMI.",
      ms: "Daripada plot titik BMI (Rajah 17: mod pada 20, nilai terkecil pada 17), hitung beza antara mod dan nilai terkecil.",
    },
    options: [
      { id: "a", text: { en: "3", ms: "3" }, correct: true },
      { id: "b", text: { en: "4", ms: "4" }, correct: false },
      { id: "c", text: { en: "7", ms: "7" }, correct: false },
      { id: "d", text: { en: "10", ms: "10" }, correct: false },
    ],
    explanation: {
      en: "Mode = 20, Smallest value = 17 → Difference = 20 − 17 = 3.",
      ms: "Beza = 20 − 17 = 3.",
    },
  },
  {
    id: "math-2024-k1-38",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q38",
    question: {
      en: "For 9 students in a quiz, Σx = 1484 and Σx² = 245 508. Calculate the variance.",
      ms: "Bagi 9 murid dalam satu kuiz, Σx = 1484 dan Σx² = 245 508. Hitung varians data tersebut.",
    },
    options: [
      { id: "a", text: { en: "38.59", ms: "38.59" }, correct: false },
      { id: "b", text: { en: "54.89", ms: "54.89" }, correct: false },
      { id: "c", text: { en: "55.05", ms: "55.05" }, correct: false },
      { id: "d", text: { en: "90.32", ms: "90.32" }, correct: true },
    ],
    explanation: {
      en: "σ² = 245508 / 9 − (1484 / 9)² = 27278.67 − 27188.35 = 90.32.",
      ms: "Varians = 245508/9 − (1484/9)² = 90.32.",
    },
  },
  {
    id: "math-2024-k1-39",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q39",
    question: {
      en: "In Venn Diagram 18, set Q sits partly inside P (sharing 3), while R and T are separate. Which is a non-mutually exclusive event?",
      ms: "Dalam gambar rajah Venn 18, P dan Q bertindih (unsur 3), manakala R dan T terasing. Yang manakah peristiwa tidak saling eksklusif?",
    },
    options: [
      { id: "a", text: { en: "P and R", ms: "P dan R" }, correct: false },
      { id: "b", text: { en: "P and Q", ms: "P dan Q" }, correct: true },
      { id: "c", text: { en: "Q and R", ms: "Q dan R" }, correct: false },
      { id: "d", text: { en: "R and T", ms: "R dan T" }, correct: false },
    ],
    explanation: {
      en: "Non-mutually exclusive events share an intersection (P ∩ Q = {3} ≠ ∅), whereas A, C, and D are disjoint.",
      ms: "P dan Q mempunyai persilangan (unsur 3), maka tidak saling eksklusif.",
    },
  },
  {
    id: "math-2024-k1-40",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q40",
    question: {
      en: "Diagram 19 ogive shows car speeds from 79.5 to 139.5 km h⁻¹ (total frequency 60, median at cf=30 is ~113.5, Q1~104, Q3~123). Which box plot matches?",
      ms: "Rajah 19 ialah ogif laju kereta dari 79.5 hingga 139.5 km j⁻¹ (N=60, median pada 113.5). Plot kotak manakah mewakili ogif itu?",
    },
    options: [
      { id: "a", text: { en: "A (0–60 axis scale)", ms: "A (paksi 0–60)" }, correct: false },
      { id: "b", text: { en: "B (0–60 axis scale)", ms: "B (paksi 0–60)" }, correct: false },
      { id: "c", text: { en: "C (79.5–139.5 axis with median 113.5)", ms: "C (paksi 79.5–139.5, median 113.5)" }, correct: true },
      { id: "d", text: { en: "D (79.5–139.5 axis with wrong median)", ms: "D (paksi 79.5–139.5, median salah)" }, correct: false },
    ],
    explanation: {
      en: "Speeds must span 79.5 to 139.5 km h⁻¹ (ruling out A & B) with median 113.5 inside the box (Box plot C).",
      ms: "Laju bermula 79.5 hingga 139.5 km j⁻¹ dengan median tepat 113.5 pada plot kotak C.",
    },
  },
];

export const MATEMATIK_2024_K2_SECTIONS: Paper2SectionQuestion[] = [
  {
    id: "math-2024-k2-q1",
    section: "A",
    questionNumber: 1,
    totalMarks: 4,
    stem: {
      en: "Mathematical Reasoning: (a) Statement checks (i) '4 is a multiple of 2', (ii) y = 2x + 5. (b) Implication: 'If 2+2 = 2×2, then 3+3 = 3×3'.",
      ms: "Penaakulan Matematik: (a) Penyataan (i) 4 gandaan 2, (ii) y = 2x + 5. (b) Implikasi: 'Jika 2+2 = 2×2, maka 3+3 = 3×3'.",
    },
    parts: [
      { label: "1(a)-(b)", prompt: { en: "Identify statements and write the inverse plus its truth value.", ms: "Kenal pasti pernyataan serta tulis songsangan dan nilai kebenarannya." }, answer: { en: "(a)(i) Statement, (ii) Not a statement. (b)(i) If 2+2 ≠ 2×2, then 3+3 ≠ 3×3. (ii) True.", ms: "(a)(i) Pernyataan, (ii) Bukan pernyataan. (b)(i) Jika 2+2 ≠ 2×2, maka 3+3 ≠ 3×3. (ii) Benar." }, marks: 4 },
    ],
  },
  {
    id: "math-2024-k2-q2",
    section: "A",
    questionNumber: 2,
    totalMarks: 3,
    stem: {
      en: "Draw the quadratic graph y = −x² + 4 for −3 ≤ x ≤ 2 using points (−3,−5), (−2.1,−0.4), (−1,3), (0,4), (1,3), (2,0).",
      ms: "Lukis graf kuadratik y = −x² + 4 untuk −3 ≤ x ≤ 2.",
    },
    parts: [
      { label: "2", prompt: { en: "Plot points smoothly forming an inverted parabola peaking at (0, 4).", ms: "Plot titik dan lukis lengkung parabola licin berpuncak di (0, 4)." }, answer: { en: "Smooth inverted U-curve passing through (−3, −5), (0, 4), and (2, 0).", ms: "Lengkung parabola licin melalui (−3, −5), (0, 4) dan (2, 0)." }, marks: 3 },
    ],
  },
  {
    id: "math-2024-k2-q3",
    section: "A",
    questionNumber: 3,
    totalMarks: 3,
    stem: {
      en: "Square-base pyramid V with midpoint S of RT (side 4 m), W at centre, and V 3.5 m vertically above W.",
      ms: "Piramid tapak segi empat sama PQRT bersisi 4 m, S titik tengah RT dan V 3.5 m tegak di atas W.",
    },
    parts: [
      { label: "3(a)-(b)", prompt: { en: "Name and calculate the angle of elevation of V from S.", ms: "Namakan dan hitung sudut dongak V dari S." }, answer: { en: "∠VSW (or ∠WSV); SW = 2 m → tan θ = 3.5 / 2 → θ = 60°15' (60.26°).", ms: "∠VSW; tan θ = 3.5 / 2 → θ = 60°15'." }, marks: 3 },
    ],
  },
  {
    id: "math-2024-k2-q4",
    section: "A",
    questionNumber: 4,
    totalMarks: 3,
    stem: {
      en: "Suzie's surgery cost RM38 000 with RM3 000 deductible and 75/25 co-insurance.",
      ms: "Kos pembedahan Suzie RM38 000 dengan deduktibel RM3 000 dan ko-insurans 75/25.",
    },
    parts: [
      { label: "4(a)-(b)", prompt: { en: "Find cost after deductible and total borne by Suzie.", ms: "Cari kos selepas deduktibel dan jumlah ditanggung oleh Suzie." }, answer: { en: "(a) RM35 000. (b) 25% × 35 000 + 3 000 = RM11 750.", ms: "(a) RM35 000. (b) RM11 750." }, marks: 3 },
    ],
  },
  {
    id: "math-2024-k2-q5",
    section: "A",
    questionNumber: 5,
    totalMarks: 4,
    stem: {
      en: "A cuboid of height 60 cm, width w cm, and length (w + 10) cm has volume 120 000 cm³.",
      ms: "Kuboid berisipadu 120 000 cm³ mempunyai tinggi 60 cm, lebar w cm dan panjang (w + 10) cm.",
    },
    parts: [
      { label: "5(a)-(b)", prompt: { en: "Show that w² + 10w − 2000 = 0 and find w.", ms: "Tunjukkan w² + 10w − 2000 = 0 dan cari lebar w." }, answer: { en: "60w(w+10) = 120000 → w² + 10w − 2000 = 0 → (w−40)(w+50) = 0 → w = 40 cm.", ms: "(w−40)(w+50) = 0 → w = 40 cm." }, marks: 4 },
    ],
  },
  {
    id: "math-2024-k2-q6",
    section: "A",
    questionNumber: 6,
    totalMarks: 4,
    stem: {
      en: "Weighted graph of bus fares between Melaka, Shah Alam, Kuala Lumpur, and Ipoh.",
      ms: "Graf tidak terarah berpemberat tambang bas antara Melaka, Shah Alam, KL dan Ipoh.",
    },
    parts: [
      { label: "6(a)-(b)", prompt: { en: "List vertex set, sum of degrees, and cheapest route Melaka → Ipoh avoiding direct.", ms: "Senaraikan bucu, jumlah darjah, dan laluan termurah Melaka → Ipoh." }, answer: { en: "V = {Melaka, KL, Shah Alam, Ipoh}, Σdeg = 12; Melaka → KL → Ipoh = RM14.40 + RM25.50 = RM39.90.", ms: "Σdeg = 12; Melaka → KL → Ipoh = RM39.90." }, marks: 4 },
    ],
  },
  {
    id: "math-2024-k2-q7",
    section: "A",
    questionNumber: 7,
    totalMarks: 4,
    stem: {
      en: "Razi earns RM3 800/month and lists May expenses (rent RM480, insurance RM250, groceries RM750, bills RM350, petrol RM420, parents RM400, entertainment RM200).",
      ms: "Gaji Razi RM3 800 dengan perbelanjaan bulan Mei.",
    },
    parts: [
      { label: "7(a)-(b)", prompt: { en: "State one fixed expense and calculate 80% of excess cash flow saved.", ms: "Nyatakan satu perbelanjaan tetap dan 80% daripada lebihan aliran tunai." }, answer: { en: "House rent / Insurance premium; Surplus = 3800 − 2850 = RM950 → 80% = RM760.", ms: "Sewa rumah / Insurans; Simpanan = 80% × RM950 = RM760." }, marks: 4 },
    ],
  },
  {
    id: "math-2024-k2-q8",
    section: "A",
    questionNumber: 8,
    totalMarks: 6,
    stem: {
      en: "Library time survey Table 3: classes 11–15(2), 16–20(6), 21–25(12), 26–30(15), 31–35(17), 36–40(6). Two missing data (19 min & 35 min) are added.",
      ms: "Jadual 3 tempoh masa perpustakaan dengan dua data tertinggal (19 min dan 35 min) ditambah.",
    },
    parts: [
      { label: "8(a)-(b)", prompt: { en: "Complete midpoints, actual frequencies, and draw frequency polygon for 60 students.", ms: "Lengkapkan titik tengah, kekerapan sebenar dan lukis poligon kekerapan." }, answer: { en: "Midpoints: 13, 18, 23, 28, 33, 38; Actual freq: 2, 7, 12, 15, 18, 6 (anchored at 8 and 43).", ms: "Titik tengah 13..38; Kekerapan sebenar: 2, 7, 12, 15, 18, 6 (hujung 8 dan 43)." }, marks: 6 },
    ],
  },
  {
    id: "math-2024-k2-q9",
    section: "A",
    questionNumber: 9,
    totalMarks: 5,
    stem: {
      en: "Speed-time graphs OABCD (particle X) and OPQRS (particle Y).",
      ms: "Graf laju-masa zarah X (OABCD) dan zarah Y (OPQRS).",
    },
    parts: [
      { label: "9(a)-(b)", prompt: { en: "Uniform speed of X, acceleration of Y (first 5s), and difference in distance after t = 6 s.", ms: "Laju seragam X, pecutan Y (5s pertama), dan beza jarak selepas saat ke-6." }, answer: { en: "25 m s⁻¹; a = 50/5 = 10 m s⁻²; Diff = ½(3+6)(30) − ½(5)(25) = 135 − 62.5 = 72.5 m.", ms: "25 m s⁻¹; 10 m s⁻²; Beza jarak = 72.5 m." }, marks: 5 },
    ],
  },
  {
    id: "math-2024-k2-q10",
    section: "A",
    questionNumber: 10,
    totalMarks: 4,
    stem: {
      en: "Ferris wheel height y = −a cos bx + 10 oscillating between 2 m and 18 m with period 60 s.",
      ms: "Ketinggian roda Ferris y = −a kos bx + 10 antara 2 m dan 18 m berperiod 60 s.",
    },
    parts: [
      { label: "10(a)-(b)", prompt: { en: "Find a, b, and Azlan's height at t = 73 s.", ms: "Cari nilai a, b, dan ketinggian pada saat ke-73." }, answer: { en: "a = (18−2)/2 = 8; b = 360°/60 = 6; y = −8 cos(6×73) + 10 = 8.34 m.", ms: "a = 8, b = 6; y(73) = 8.34 m." }, marks: 4 },
    ],
  },
  {
    id: "math-2024-k2-q11",
    section: "B",
    questionNumber: 11,
    totalMarks: 9,
    stem: {
      en: "Congruent rotation (PQRS → TUVW) and combined transformation HG (PQRST → XWVUT), where G is reflection in PT and total area = 240 cm².",
      ms: "Putaran PQRS → TUVW serta gabungan transformasi HG pada pentagon PQRST → XWVUT dengan jumlah luas 240 cm².",
    },
    parts: [
      { label: "11(a)-(b)", prompt: { en: "State corresponding side/angle, draw G, describe enlargement H, find area ratio & area of PQRST.", ms: "Nyatakan sisi/sudut sepadan, perihalkan pembesaran H, nisbah luas 1:9 dan luas PQRST." }, answer: { en: "Side UV; ∠PSR. H = Enlargement scale factor 3 at centre T. Area ratio = 1 : 9 → Area PQRST = 240 / 10 = 24 cm².", ms: "Sisi UV, ∠PSR; Pembesaran k = 3 pada pusat T; Nisbah 1:9 → Luas PQRST = 24 cm²." }, marks: 9 },
    ],
  },
  {
    id: "math-2024-k2-q12",
    section: "B",
    questionNumber: 12,
    totalMarks: 8,
    stem: {
      en: "15 marks: 36, 40, 45, 48, 50, 63, 63, 67, 72, 74, 75, 75, 76, 80, 82.",
      ms: "15 markah ujian Matematik.",
    },
    parts: [
      { label: "12(a)-(b)", prompt: { en: "Draw box plot, calculate mean, shape, and check if subtracting 2 keeps modes identical.", ms: "Lukis plot kotak, hitung min, bentuk taburan dan semak penyataan mod selepas tolak 2." }, answer: { en: "Min=36, Q1=48, Med=67, Q3=75, Max=82; Mean = 946/15 = 63.07; Left-skewed; Statement wrong because new modes become 61 & 73.", ms: "Min=63.07; Pencong ke kiri; Salah kerana mod baharu ialah 61 dan 73." }, marks: 8 },
    ],
  },
  {
    id: "math-2024-k2-q13",
    section: "B",
    questionNumber: 13,
    totalMarks: 9,
    stem: {
      en: "Set notation (Diagrams 10.1 & 10.2: 24 camp students, 10 in ≥ 2 activities).",
      ms: "Operasi set gambar rajah Venn (Rajah 10.1 dan 10.2: 24 murid, 10 dalam ≥ 2 aktiviti).",
    },
    parts: [
      { label: "13(a)-(b)", prompt: { en: "List elements, shade C∩B', find x, y, and represent shaded region.", ms: "Senaraikan unsur, lorek C∩B', cari x, y dan perwakilan set berlorek." }, answer: { en: "{fishing, cooking}; {swimming, cycling}; x=2, y=3; F ∩ (C ∪ H)'.", ms: "x = 2, y = 3; F ∩ (C ∪ H)'." }, marks: 9 },
    ],
  },
  {
    id: "math-2024-k2-q14",
    section: "B",
    questionNumber: 14,
    totalMarks: 9,
    stem: {
      en: "Handbag factory: max 42 premium (x), exclusive (y) ≤ 2x, plus shaded graph threshold y > 46.",
      ms: "Kilang beg tangan: x ≤ 42, y ≤ 2x, dan graf y > 46.",
    },
    parts: [
      { label: "14(a)-(c)", prompt: { en: "Write inequalities, shade region, max exclusive bags, and test point (25, 60).", ms: "Tulis ketaksamaan, lorek rantau, maks y dan uji titik (25, 60)." }, answer: { en: "x ≤ 42, y ≤ 2x; y > 46; Max y = 83; No, (25, 60) lies outside the shaded region.", ms: "x ≤ 42, y ≤ 2x, y > 46; Maks = 83; Tidak, (25, 60) di luar rantau berlorek." }, marks: 9 },
    ],
  },
  {
    id: "math-2024-k2-q15",
    section: "B",
    questionNumber: 15,
    totalMarks: 10,
    stem: {
      en: "Encik Ali & wife income tax (RM73 000 vs RM68 000, separate vs joint RM150 000 assessment).",
      ms: "Cukai pendapatan Encik Ali dan isteri (taksiran berasingan vs bersama).",
    },
    parts: [
      { label: "15(a)-(b)", prompt: { en: "Calculate Encik Ali's tax relief, separate vs joint tax, and better option.", ms: "Hitung pelepasan cukai, cukai berasingan, cukai bersama dan pilihan terbaik." }, answer: { en: "Relief = RM16 650 (National Zoo donation excluded from relief). Separate: RM4 270 + RM3 480 = RM7 750 vs Joint RM21 900 → Individual assessment is much lower.", ms: "Pelepasan RM16 650; Individu (RM4 270 & RM3 480) lebih rendah daripada Bersama (RM21 900)." }, marks: 10 },
    ],
  },
  {
    id: "math-2024-k2-q16",
    section: "C",
    questionNumber: 16,
    totalMarks: 15,
    stem: {
      en: "Encik Faiz clears land (C ∝ L), sells papayas & bananas (May RM3975, June RM2645), completes harvest chart, and compares fixed deposit Bank P (5% compounded quarterly) vs Bank Q (5.5% yearly) for RM70 000 over 3 years.",
      ms: "Encik Faiz membersihkan tanah, menjual betik & pisang, melengkapkan carta palang dan membandingkan simpanan tetap Bank P vs Q.",
    },
    parts: [
      { label: "16(a)-(d)", prompt: { en: "Formula C(L), matrix prices b & p, Week 3 papaya mass, and better bank.", ms: "Rumus C, harga matriks b & p, jisim betik minggu 3, dan bank terbaik." }, answer: { en: "C = 0.4L; Papaya RM4/kg, Banana RM3.50/kg; Week 3 papaya = 480 kg; Bank Q RM82 196.90 > Bank P RM81 252.82 → Choose Bank Q.", ms: "C = 0.4L; Betik RM4, Pisang RM3.50; 480 kg; Bank Q (RM82 196.90) lebih tinggi." }, marks: 15 },
    ],
  },
  {
    id: "math-2024-k2-q17",
    section: "C",
    questionNumber: 17,
    totalMarks: 15,
    stem: {
      en: "Lyn's bakery: mini tarts N ∝ TM (240 tarts with 600g flour & 400g butter), bun matrix prices, 5-day cake profit comparison, and RM25 000 loan repayment (12% of RM6500 income = RM780 limit).",
      ms: "Bakeri Lyn: tart mini N ∝ TM, matriks harga ban, perbandingan untung kek dan pinjaman RM25 000.",
    },
    parts: [
      { label: "17(a)-(d)", prompt: { en: "Variation N, bun prices, Monday lemon cakes & profit claim, and loan Bank V vs W.", ms: "Ubahan N, harga ban keju/kaya, untung kek dan pilihan Bank V vs W." }, answer: { en: "N = TM/1000; Cheese RM2.35, Kaya RM2.15; Monday=5, Chocolate profit RM1 350 > Lemon RM1 248 (claim false); Bank V RM512.50/mo ≤ RM780 limit (Bank W RM794.44 > limit) → Choose Bank V.", ms: "N = TM/1000; Keju RM2.35, Kaya RM2.15; Isnin 5 biji (Coklat lebih untung); Pilih Bank V (RM512.50)." }, marks: 15 },
    ],
  },
];

export function getMatematik2024K2QuizItems(): QuizItem[] {
  return [
    {
      id: "math-2024-k2-draw-parabola",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2024 K2 • Q2 Drawing [3m]",
      question: {
        en: "Paper 2 Graphing Task (Q2): Draw axes and plot a smooth quadratic curve y = −x² + 4 for −3 ≤ x ≤ 2 passing through (−3, −5), (0, 4), and (2, 0).",
        ms: "Tugas Graf Kertas 2 (S2): Lukis paksi Cartes dan plot lengkung licin y = −x² + 4 bagi −3 ≤ x ≤ 2 melalui (−3, −5), (0, 4) dan (2, 0).",
      },
      options: [],
      drawingChecklist: [
        { en: "Cartesian x and y axes drawn cleanly", ms: "Paksi-x dan paksi-y dilukis jelas" },
        { en: "Smooth inverted U-shaped parabola peaking at (0, 4)", ms: "Lengkung parabola licin berpuncak maksimum pada (0, 4)" },
      ],
      sampleAnswer: {
        en: "Inverted parabola y = −x² + 4 starting at (−3, −5), peaking at (0, 4), crossing x = −2 and x = 2.",
        ms: "Graf lengkung parabola licin melalui (−3, −5), puncak (0, 4) dan pintasan x = 2.",
      },
      explanation: {
        en: "Skema Q2: 1m–2m for accurate plotted points, 1m smooth continuous curve.",
        ms: "Skema S2: Plot tepat dan lengkung licin berterusan.",
      },
    },
    {
      id: "math-2024-k2-typed-q3-q5",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2024 K2 • Q3, Q4 & Q5 [10m]",
      question: {
        en: "Paper 2 Calculations (Q3–Q5): Find (a) angle of elevation ∠VSW for pyramid (height 3.5 m, base 4 m), (b) medical cost Suzie pays on RM38 000 (deductible RM3 000, co-insurance 75/25), and (c) width w of cuboid (volume 120 000 cm³, height 60 cm, length w + 10).",
        ms: "Pengiraan Kertas 2 (S3–S5): Cari (a) sudut dongak ∠VSW, (b) kos dibayar Suzie bagi RM38 000 (deduktibel RM3 000, ko-insurans 75/25), dan (c) lebar kuboid w.",
      },
      options: [],
      correctKeywords: ["60", "11750", "11 750", "40"],
      sampleAnswer: {
        en: "∠VSW = 60.26° (60°15'), Suzie pays RM11 750, cuboid width w = 40 cm.",
        ms: "∠VSW = 60°15', Suzie bayar RM11 750, lebar kuboid w = 40 cm.",
      },
      explanation: {
        en: "Skema Q3–Q5: tan θ = 3.5/2 → 60°15'; 0.25(35000)+3000 = RM11 750; (w−40)(w+50)=0 → 40 cm.",
        ms: "Skema S3–S5: 60°15'; RM11 750; w = 40 cm.",
      },
    },
    {
      id: "math-2024-k2-typed-q10-q15",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2024 K2 • Q10, Q11 & Q15 [23m]",
      question: {
        en: "Paper 2 Working (Q10, Q11, Q15): Give constants a & b and height at t = 73 s for y = −a cos bx + 10 (min 2 m, max 18 m, period 60 s); state area of pentagon PQRST (total 240 cm², ratio 1:9); and calculate Encik Ali's tax relief.",
        ms: "Kerja Kiraan (S10, S11, S15): Nyatakan a, b dan ketinggian pada t = 73 s; luas pentagon PQRST (jumlah 240 cm², nisbah 1:9); dan jumlah pelepasan cukai Encik Ali.",
      },
      options: [],
      correctKeywords: ["8.34", "24", "16650", "16 650"],
      sampleAnswer: {
        en: "Q10: a = 8, b = 6, y(73) = 8.34 m. Q11: Area PQRST = 24 cm². Q15: Total relief = RM16 650.",
        ms: "S10: a = 8, b = 6, y = 8.34 m. S11: Luas PQRST = 24 cm². S15: Pelepasan RM16 650.",
      },
      explanation: {
        en: "Skema Q10–Q15: 8.34 m; 24 cm²; RM16 650.",
        ms: "Skema S10–S15: 8.34 m; 24 cm²; RM16 650.",
      },
    },
    {
      id: "math-2024-k2-typed-q16-q17",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2024 K2 • Q16 & Q17 [30m]",
      question: {
        en: "Paper 2 Section C (Q16–Q17): Which bank gives higher return on RM70 000 over 3 years (Bank P 5% quarterly vs Bank Q 5.5% yearly), and which loan should Lyn pick on RM780/month budget (Bank V RM512.50 vs Bank W RM794.44)?",
        ms: "Bahagian C (S16–S17): Pilih bank terbaik bagi simpanan tetap RM70 000 (Bank P 5% suku tahun vs Bank Q 5.5% tahunan), dan bank pinjaman Lyn mengikut bajet RM780/bulan.",
      },
      options: [],
      correctKeywords: ["bank q", "bank v", "82196", "512.50"],
      sampleAnswer: {
        en: "Encik Faiz: Bank Q (RM82 196.90 > RM81 252.82). Lyn: Bank V (RM512.50 ≤ RM780 limit).",
        ms: "Encik Faiz: Bank Q (RM82 196.90). Lyn: Bank V (RM512.50 ≤ RM780).",
      },
      explanation: {
        en: "Skema Q16–Q17: Bank Q gives more FD return; Lyn can afford Bank V only.",
        ms: "Skema S16–S17: Bank Q bagi simpanan tetap; Bank V bagi pinjaman Lyn.",
      },
    },
  ];
}
