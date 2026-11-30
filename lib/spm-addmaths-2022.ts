import type { QuizItem } from "@/components/spm-quiz-runner";

import type { SpmQuestion } from "./spm-data";
import type { Paper2SectionQuestion } from "./spm-physics-2024";

export const ADDMATHS_2022_K1_QUESTIONS: SpmQuestion[] = [
  {
    id: "addm-2022-k1-1",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q1 [3m]",
    question: {
      en: "Diagram 1 shows the mapping of function f: x ↦ 3p/(6 − x), where x = 2 maps to 9. (a) State the object which has no image. (b) Find the value of p.",
      ms: "Rajah 1 menunjukkan pemetaan fungsi f: x ↦ 3p/(6 − x) dengan 2 memeta ke 9. (a) Nyatakan objek yang tidak mempunyai imej. (b) Cari nilai p.",
    },
    options: [
      { id: "a", text: { en: "(a) x = 6, (b) p = 12", ms: "(a) x = 6, (b) p = 12" }, correct: true },
      { id: "b", text: { en: "(a) x = 0, (b) p = 12", ms: "(a) x = 0, (b) p = 12" }, correct: false },
      { id: "c", text: { en: "(a) x = 6, (b) p = 4", ms: "(a) x = 6, (b) p = 4" }, correct: false },
      { id: "d", text: { en: "(a) x = −6, (b) p = 36", ms: "(a) x = −6, (b) p = 36" }, correct: false },
    ],
    explanation: {
      en: "(a) Denominator 6 − x = 0 → x = 6 has no image. (b) 3p/(6 − 2) = 9 → 3p/4 = 9 → p = 12.",
      ms: "(a) 6 − x = 0 → x = 6 tiada imej. (b) 3p/4 = 9 → p = 12.",
    },
  },
  {
    id: "addm-2022-k1-2",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q2 [4m]",
    question: {
      en: "(a) Express p in terms of k for (i) x^(2k+p) = 1 and (ii) a^p = (ᵏ√a)⁶. (b) Given 3 + 3^y / 3^(2(x+1)) = 84, express y in terms of x.",
      ms: "(a) Ungkapkan p dalam sebutan k bagi (i) x^(2k+p) = 1 dan (ii) a^p = (ᵏ√a)⁶. (b) Diberi 3 + 3^y / 3^(2(x+1)) = 84, ungkapkan y dalam sebutan x.",
    },
    options: [
      { id: "a", text: { en: "p = 2k; p = 6/k; y = 2x + 4", ms: "p = 2k; p = 6/k; y = 2x + 4" }, correct: false },
      { id: "b", text: { en: "p = −2k; p = 6/k; y = 2x + 6", ms: "p = −2k; p = 6/k; y = 2x + 6" }, correct: true },
      { id: "c", text: { en: "p = −2k; p = k/6; y = 2x + 6", ms: "p = −2k; p = k/6; y = 2x + 6" }, correct: false },
      { id: "d", text: { en: "p = −2k; p = 6k; y = 2x + 5", ms: "p = −2k; p = 6k; y = 2x + 5" }, correct: false },
    ],
    explanation: {
      en: "(a)(i) 2k + p = 0 → p = −2k. (ii) a^p = a^(6/k) → p = 6/k. (b) 3^(y − 2x − 2) = 81 = 3⁴ → y − 2x − 2 = 4 → y = 2x + 6.",
      ms: "(a) 2k + p = 0 → p = −2k; p = 6/k. (b) 3^(y − 2x − 2) = 3⁴ → y = 2x + 6.",
    },
  },
  {
    id: "addm-2022-k1-3",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q3 [6m]",
    question: {
      en: "Derive logₐ mn = logₐ m + logₐ n. Hence, find the value of u if log_u(u + 3) + log_u(u − 1) = 2.",
      ms: "Terbitkan logₐ mn = logₐ m + logₐ n. Seterusnya, cari nilai u jika log_u(u + 3) + log_u(u − 1) = 2.",
    },
    options: [
      { id: "a", text: { en: "u = 3/2", ms: "u = 3/2" }, correct: true },
      { id: "b", text: { en: "u = 2/3", ms: "u = 2/3" }, correct: false },
      { id: "c", text: { en: "u = 3", ms: "u = 3" }, correct: false },
      { id: "d", text: { en: "u = 1/2", ms: "u = 1/2" }, correct: false },
    ],
    explanation: {
      en: "Let x = logₐ m, y = logₐ n → mn = aˣ⁺ʸ → logₐ mn = x + y. Next, log_u[(u+3)(u−1)] = 2 → u² + 2u − 3 = u² → 2u = 3 → u = 3/2 (> 1, valid).",
      ms: "log_u[(u+3)(u−1)] = 2 → u² + 2u − 3 = u² → 2u = 3 → u = 3/2.",
    },
  },
  {
    id: "addm-2022-k1-4",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q4 [6m]",
    question: {
      en: "(a) An ice cube melts at 5.5 cm³ per minute. Determine the rate of change of side length (in cm s⁻¹) when side length is 15 cm. (b) Given d/dx [5/(1 − x²)] = g(x), find ∫ [2g(x) + 3] dx.",
      ms: "(a) Blok ais berbentuk kubus mencair pada kadar 5.5 cm³ seminit. Tentukan kadar perubahan panjang sisi (dalam cm s⁻¹) apabila sisi 15 cm. (b) Diberi d/dx [5/(1 − x²)] = g(x), cari ∫ [2g(x) + 3] dx.",
    },
    options: [
      { id: "a", text: { en: "−0.00815 cm s⁻¹; 10/(1 − x²) + 3x + c", ms: "−0.00815 cm s⁻¹; 10/(1 − x²) + 3x + c" }, correct: false },
      { id: "b", text: { en: "−11/81000 (−1.358×10⁻⁴) cm s⁻¹; 10/(1 − x²) + 3x + c", ms: "−11/81000 (−1.358×10⁻⁴) cm s⁻¹; 10/(1 − x²) + 3x + c" }, correct: true },
      { id: "c", text: { en: "−11/81000 cm s⁻¹; 5/(1 − x²) + 3x + c", ms: "−11/81000 cm s⁻¹; 5/(1 − x²) + 3x + c" }, correct: false },
      { id: "d", text: { en: "−1.358×10⁻⁴ cm s⁻¹; 10/(1 − x²) + c", ms: "−1.358×10⁻⁴ cm s⁻¹; 10/(1 − x²) + c" }, correct: false },
    ],
    explanation: {
      en: "(a) dV/dt = −5.5/60 = −11/120 cm³ s⁻¹; dV/dx = 3x² = 675 at x = 15 → dx/dt = (−11/120)/675 = −11/81000 ≈ −1.358×10⁻⁴ cm s⁻¹. (b) 2[5/(1 − x²)] + 3x + c = 10/(1 − x²) + 3x + c.",
      ms: "(a) dV/dt = −5.5/60 cm³ s⁻¹; dx/dt = (−11/120)/(3×15²) = −11/81000 cm s⁻¹. (b) 10/(1 − x²) + 3x + c.",
    },
  },
  {
    id: "addm-2022-k1-5",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q5 [4m]",
    question: {
      en: "The coordinates of points P and Q are (2, 3) and (q, 2q) respectively. Given that PQ is a unit vector, find the possible values of q.",
      ms: "Koordinat P dan Q masing-masing ialah (2, 3) dan (q, 2q). Diberi PQ ialah vektor unit, cari nilai-nilai yang mungkin bagi q.",
    },
    options: [
      { id: "a", text: { en: "q = 6/5 or q = 2", ms: "q = 6/5 atau q = 2" }, correct: true },
      { id: "b", text: { en: "q = −6/5 or q = −2", ms: "q = −6/5 atau q = −2" }, correct: false },
      { id: "c", text: { en: "q = 5/6 or q = 2", ms: "q = 5/6 atau q = 2" }, correct: false },
      { id: "d", text: { en: "q = 1 or q = 2", ms: "q = 1 atau q = 2" }, correct: false },
    ],
    explanation: {
      en: "PQ = OQ − OP = (q − 2)i + (2q − 3)j. |PQ|² = (q − 2)² + (2q − 3)² = 1 → 5q² − 16q + 12 = 0 → (5q − 6)(q − 2) = 0 → q = 6/5 or q = 2.",
      ms: "(q − 2)² + (2q − 3)² = 1 → 5q² − 16q + 12 = 0 → (5q − 6)(q − 2) = 0 → q = 6/5 atau q = 2.",
    },
  },
  {
    id: "addm-2022-k1-6",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q6 [4m]",
    question: {
      en: "The variables x and y satisfy y = px/(qx − 1). The curve passes through (1/2, −6), while a straight line of gradient 1/8 is obtained when 1/y is drawn against 1/x. Find p and q.",
      ms: "Pemboleh ubah x dan y dihubungkan oleh y = px/(qx − 1). Lengkungnya melalui (1/2, −6) manakala graf garis lurus 1/y melawan 1/x berkecerunan 1/8. Cari nilai p dan q.",
    },
    options: [
      { id: "a", text: { en: "p = 8, q = 10/3", ms: "p = 8, q = 10/3" }, correct: false },
      { id: "b", text: { en: "p = −8, q = 2/3", ms: "p = −8, q = 2/3" }, correct: false },
      { id: "c", text: { en: "p = −8, q = 10/3", ms: "p = −8, q = 10/3" }, correct: true },
      { id: "d", text: { en: "p = −1/8, q = 10/3", ms: "p = −1/8, q = 10/3" }, correct: false },
    ],
    explanation: {
      en: "1/y = (−1/p)(1/x) + q/p. Gradient −1/p = 1/8 → p = −8. Sub (1/2, −6): −6 = −4/(q/2 − 1) → q/2 − 1 = 2/3 → q = 10/3.",
      ms: "1/y = (−1/p)(1/x) + q/p → −1/p = 1/8 → p = −8. Ganti (1/2, −6) → q = 10/3.",
    },
  },
  {
    id: "addm-2022-k1-7",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q7 [7m]",
    question: {
      en: "Diagram 2 shows sector AOB (radius h cm, reflex angle 240°) and sector COD (radius k cm) where arc CP = arc PD. Perimeter of minor sector AOB is 15.235 cm and shaded area is 8.376 cm². [π = 3.142] State ∠COD in terms of π, and find h and k to the nearest integer.",
      ms: "Rajah 2 menunjukkan sektor AOB (jejari h cm, sudut refleks 240°) dan sektor COD (jejari k cm) dengan lengkok CP = lengkok PD. Perimeter sektor minor AOB ialah 15.235 cm dan luas berlorek 8.376 cm². Nyatakan ∠COD dalam sebutan π, dan cari h serta k kepada integer terhampir.",
    },
    options: [
      { id: "a", text: { en: "∠COD = π/3, h = 4, k = 3", ms: "∠COD = π/3, h = 4, k = 3" }, correct: true },
      { id: "b", text: { en: "∠COD = 2π/3, h = 4, k = 2", ms: "∠COD = 2π/3, h = 4, k = 2" }, correct: false },
      { id: "c", text: { en: "∠COD = π/3, h = 5, k = 3", ms: "∠COD = π/3, h = 5, k = 3" }, correct: false },
      { id: "d", text: { en: "∠COD = π/6, h = 4, k = 3", ms: "∠COD = π/6, h = 4, k = 3" }, correct: false },
    ],
    explanation: {
      en: "Minor ∠AOB = 120° = 2π/3 rad; equal arcs CP = PD → ∠COD = π/3. Perimeter: 2h + h(2π/3) = 15.235 → h = 3.72 ≈ 4. Area: ½h²(2π/3) − ½k²(π/3) = 8.376 → k ≈ 3.42 (or 2.83 using h=4) → k = 3.",
      ms: "Sudut minor AOB = 2π/3 → ∠COD = π/3. Perimeter: h(2 + 2π/3) = 15.235 → h ≈ 4. Luas berlorek = 8.376 → k ≈ 3.",
    },
  },
  {
    id: "addm-2022-k1-8",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q8 [3m]",
    question: {
      en: "Diagram 4 shows the standard normal distribution graph divided into three equal parts: left tail A (z < −k), middle B (−k < z < k), and right tail C (z > k). State (i) the value of k, and (ii) the mode for part A.",
      ms: "Rajah 4 menunjukkan graf taburan normal piawai dibahagikan kepada tiga bahagian sama luas: kiri A (z < −k), tengah B (−k < z < k) dan kanan C (z > k). Nyatakan (i) nilai k dan (ii) mod bagi bahagian A.",
    },
    options: [
      { id: "a", text: { en: "k = 0.431, mode = 0", ms: "k = 0.431, mod = 0" }, correct: false },
      { id: "b", text: { en: "k = 0.431, mode = −0.431", ms: "k = 0.431, mod = −0.431" }, correct: true },
      { id: "c", text: { en: "k = 0.967, mode = −0.967", ms: "k = 0.967, mod = −0.967" }, correct: false },
      { id: "d", text: { en: "k = 0.674, mode = −0.674", ms: "k = 0.674, mod = −0.674" }, correct: false },
    ],
    explanation: {
      en: "Three equal parts → P(Z > k) = 1/3 ≈ 0.3333 → k = 0.431. On interval (−∞, −k], f(z) reaches its highest density at the right boundary z = −k = −0.431.",
      ms: "P(Z > k) = 1/3 = 0.3333 → k = 0.431. Mod bagi bahagian A (nilai f(z) tertinggi dalam A) ialah pada z = −0.431.",
    },
  },
  {
    id: "addm-2022-k1-9",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q9 [5m]",
    question: {
      en: "(a) Nash says classmates' shoe sizes are a discrete random variable; is this true? (b) Dev fires n shots (success p, failure q). Chance of hitting at most once is 11 times chance of 0 hits. Find p and q if the mean is 6.",
      ms: "(a) Nash menyatakan saiz kasut rakan sekelas ialah pemboleh ubah rawak diskret; benarkah? (b) Dev melepaskan n tembakan (peluang kena p, gagal q). Peluang kena selebih-lebihnya sekali ialah 11 kali peluang tidak kena. Cari p dan q jika min ialah 6.",
    },
    options: [
      { id: "a", text: { en: "True (countable values); p = 0.4, q = 0.6", ms: "Benar (nilai boleh bilang); p = 0.4, q = 0.6" }, correct: true },
      { id: "b", text: { en: "False (continuous); p = 0.4, q = 0.6", ms: "Palsu (selanjar); p = 0.4, q = 0.6" }, correct: false },
      { id: "c", text: { en: "True (countable values); p = 0.6, q = 0.4", ms: "Benar (nilai boleh bilang); p = 0.6, q = 0.4" }, correct: false },
      { id: "d", text: { en: "True (countable values); p = 0.5, q = 0.5", ms: "Benar (nilai boleh bilang); p = 0.5, q = 0.5" }, correct: false },
    ],
    explanation: {
      en: "(a) True, shoe sizes take discrete countable values. (b) P(X ≤ 1) = 11 P(X = 0) → qⁿ + npqⁿ⁻¹ = 11qⁿ → q + np = 11q → np = 10q. Since mean np = 6, 10q = 6 → q = 0.6, p = 0.4.",
      ms: "(a) Benar kerana saiz kasut mempunyai nilai diskret tertentu. (b) qⁿ + npqⁿ⁻¹ = 11qⁿ → np = 10q. Min np = 6 → q = 0.6, p = 0.4.",
    },
  },
  {
    id: "addm-2022-k1-10",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q10 [8m]",
    question: {
      en: "(a) Anvi spends RM24 on 8 different pens (RM2) and 10 different notebooks (RM4): find ways if (i) notebooks only, (ii) notebooks ≤ pens. (b) 5-char password (26 upper, 26 lower, 10 digits): find ways if (i) starts with A8a without repetition, (ii) starts with non-vowel capital followed by ≥ 2 adjacent prime digits.",
      ms: "(a) Anvi belanja RM24 untuk 8 pen (RM2) dan 10 buku catatan (RM4): cara jika (i) buku sahaja, (ii) bilangan buku ≤ pen. (b) Kata laluan 5 aksara (huruf besar/kecil & digit): cara jika (i) bermula A8a tanpa ulangan, (ii) aksara pertama konsonan besar diikuti ≥ 2 nombor perdana bersebelahan.",
    },
    options: [
      { id: "a", text: { en: "(a) 210, 18105; (b) 3422, 1291584", ms: "(a) 210, 18105; (b) 3422, 1291584" }, correct: true },
      { id: "b", text: { en: "(a) 210, 14700; (b) 3481, 1291584", ms: "(a) 210, 14700; (b) 3481, 1291584" }, correct: false },
      { id: "c", text: { en: "(a) 120, 18105; (b) 3422, 862344", ms: "(a) 120, 18105; (b) 3422, 862344" }, correct: false },
      { id: "d", text: { en: "(a) 210, 18060; (b) 3422, 1130304", ms: "(a) 210, 18060; (b) 3422, 1130304" }, correct: false },
    ],
    explanation: {
      en: "(a)(i) ¹⁰C₆ = 210. (ii) (n,p) ∈ {(2,8),(3,6),(4,4)}: ¹⁰C₂⁸C₈ + ¹⁰C₃⁸C₆ + ¹⁰C₄⁸C₄ = 45 + 3360 + 14700 = 18105. (b)(i) 59 × 58 = 3422. (ii) 21 × 4 × 4 × 62 × 62 = 1,291,584 (primes 2,3,5,7 right after first letter).",
      ms: "(a)(i) ¹⁰C₆ = 210. (ii) 45 + 3360 + 14700 = 18105. (b)(i) 59 × 58 = 3422. (ii) 21 × 4² × 62² = 1,291,584.",
    },
  },
  {
    id: "addm-2022-k1-11",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q11 [5m]",
    question: {
      en: "Diagram 7 shows ΔABC with straight line ABD (CD ⊥ AD), AB = √x cm, BC = (2 + x) cm, CD = (2 − x) cm, and AD² = 1 + √2. Which step correctly proves x = (1 + 5√2)/49?",
      ms: "Rajah 7 menunjukkan ΔABC dengan garis lurus ABD (CD ⊥ AD), AB = √x cm, BC = (2 + x) cm, CD = (2 − x) cm, dan AD² = 1 + √2. Langkah manakah membuktikan x = (1 + 5√2)/49?",
    },
    options: [
      { id: "a", text: { en: "BD = 2√x → AD = 3√x → 9x = 1 + √2", ms: "BD = 2√x → AD = 3√x → 9x = 1 + √2" }, correct: false },
      { id: "b", text: { en: "BD = √(8x) = 2√(2x) → AD = √x(1 + 2√2) → x(9 + 4√2) = 1 + √2", ms: "BD = √(8x) = 2√(2x) → AD = √x(1 + 2√2) → x(9 + 4√2) = 1 + √2" }, correct: true },
      { id: "c", text: { en: "BD = √(4x) = 2√x → x(9 + 4√2) = 1 + √2", ms: "BD = √(4x) = 2√x → x(9 + 4√2) = 1 + √2" }, correct: false },
      { id: "d", text: { en: "BD = √(8x) → x(9 − 4√2) = 1 + √2", ms: "BD = √(8x) → x(9 − 4√2) = 1 + √2" }, correct: false },
    ],
    explanation: {
      en: "BD² = (2+x)² − (2−x)² = 8x → BD = 2√2 √x. Thus AD = √x(1 + 2√2) → AD² = x(9 + 4√2) = 1 + √2 → x = (1+√2)(9−4√2)/(81−32) = (1 + 5√2)/49.",
      ms: "BD² = (2+x)² − (2−x)² = 8x → AD = √x(1 + 2√2) → x = (1+√2)/(9+4√2) = (1 + 5√2)/49.",
    },
  },
  {
    id: "addm-2022-k1-12",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q12 [9m]",
    question: {
      en: "A rectangular roll of paper (width 12 cm) has 31 right-angled purple triangles whose bases form an AP (first base a = 30d, common difference d, 31st area = 72 cm²). Find d, and find the max number of rolls Zul can send with RM15 (courier: RM9 for 0–2.5 kg + RM1.20 per 500 g; paper mass = 4 × 10⁻⁵ kg/cm²).",
      ms: "Bentangan segi empat tepat (lebar 12 cm) mempunyai 31 segi tiga ungu dengan tapak membentuk JA (a = 30d, beza sepunya d, luas ke-31 = 72 cm²). Cari d, dan bilangan maksimum gulungan yang boleh dikirim dengan RM15 (RM9 untuk 0–2.5 kg + RM1.20 setiap 500 g berikutnya; jisim 4 × 10⁻⁵ kg/cm²).",
    },
    options: [
      { id: "a", text: { en: "d = 0.4 cm; 18 rolls", ms: "d = 0.4 cm; 18 gulungan" }, correct: false },
      { id: "b", text: { en: "d = 0.2 cm; 38 rolls", ms: "d = 0.2 cm; 38 gulungan" }, correct: false },
      { id: "c", text: { en: "d = 0.2 cm; 37 rolls", ms: "d = 0.2 cm; 37 gulungan" }, correct: true },
      { id: "d", text: { en: "d = 0.1 cm; 74 rolls", ms: "d = 0.1 cm; 74 gulungan" }, correct: false },
    ],
    explanation: {
      en: "½(12)T₃₁ = 72 → T₃₁ = 12 = 30d + 30d → d = 0.2 cm, a = 6 cm. Length S₃₁ = (31/2)(6 + 12) = 279 cm → area = 279 × 12 = 3348 cm² → mass/roll = 0.13392 kg. RM15 buys 2.5 + 5(0.5) = 5.0 kg → 5 / 0.13392 = 37.34 → max 37 rolls.",
      ms: "T₃₁ = 12 = 60d → d = 0.2 cm, a = 6 cm. Luas segulung = 279 × 12 = 3348 cm² (0.13392 kg). RM15 menampung 5.0 kg → 5 / 0.13392 = 37.34 → 37 gulungan.",
    },
  },
  {
    id: "addm-2022-k1-13",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q13 [8m]",
    question: {
      en: "(a) Point (p, q) in Quadrant I makes angle θ with +x-axis; state tan(−θ). (b) Solve 2 cos x = √3 cot x for 0° ≤ x ≤ 360°. (c) Given tan m = p (m reflex, Q3), express cos(π/3 − m) in terms of p.",
      ms: "(a) Titik (p, q) di sukuan I bersudut θ; nyatakan tan(−θ). (b) Selesaikan 2 kos x = √3 kot x bagi 0° ≤ x ≤ 360°. (c) Diberi tan m = p (m sudut refleks sukuan III), ungkapkan kos(π/3 − m) dalam sebutan p.",
    },
    options: [
      { id: "a", text: { en: "−q/p; 60°, 90°, 120°, 270°; (−1 − √3 p)/(2√(1 + p²))", ms: "−q/p; 60°, 90°, 120°, 270°; (−1 − √3 p)/(2√(1 + p²))" }, correct: true },
      { id: "b", text: { en: "−p/q; 60°, 120°; (1 − √3 p)/(2√(1 + p²))", ms: "−p/q; 60°, 120°; (1 − √3 p)/(2√(1 + p²))" }, correct: false },
      { id: "c", text: { en: "q/p; 30°, 90°, 150°, 270°; (−1 + √3 p)/(2√(1 + p²))", ms: "q/p; 30°, 90°, 150°, 270°; (−1 + √3 p)/(2√(1 + p²))" }, correct: false },
      { id: "d", text: { en: "−q/p; 60°, 90°, 240°, 270°; (−√3 − p)/(2√(1 + p²))", ms: "−q/p; 60°, 90°, 240°, 270°; (−√3 − p)/(2√(1 + p²))" }, correct: false },
    ],
    explanation: {
      en: "(a) tan(−θ) = −tan θ = −q/p. (b) cos x (2 sin x − √3) = 0 → cos x = 0 (90°, 270°) or sin x = √3/2 (60°, 120°). (c) In Q3, cos m = −1/√(1+p²), sin m = −p/√(1+p²); cos(π/3 − m) = ½ cos m + (√3/2) sin m = (−1 − √3 p)/(2√(1+p²)).",
      ms: "(a) tan(−θ) = −q/p. (b) kos x (2 sin x − √3) = 0 → x = 60°, 90°, 120°, 270°. (c) Sukuan III memberi kos(π/3 − m) = (−1 − √3 p)/(2√(1+p²)).",
    },
  },
  {
    id: "addm-2022-k1-14",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q14 [8m]",
    question: {
      en: "Diagram 10 shows f(x) = 2x² + hx − 2k + 5 with x-intercept −2 and axis of symmetry x = −1/4. Find (a) range of x where f(x) > 0, and (c) minimum value of f(x) in terms of k.",
      ms: "Rajah 10 menunjukkan f(x) = 2x² + hx − 2k + 5 dengan pintasan-x = −2 dan paksi simetri x = −1/4. Cari (a) julat x bagi f(x) > 0, dan (c) nilai minimum f(x) dalam sebutan k.",
    },
    options: [
      { id: "a", text: { en: "−2 < x < 3/2; 39/8 − 2k", ms: "−2 < x < 3/2; 39/8 − 2k" }, correct: false },
      { id: "b", text: { en: "x < −2 or x > 3/2; 39/8 − 2k", ms: "x < −2 atau x > 3/2; 39/8 − 2k" }, correct: true },
      { id: "c", text: { en: "x < −2 or x > 1/2; 41/8 − 2k", ms: "x < −2 atau x > 1/2; 41/8 − 2k" }, correct: false },
      { id: "d", text: { en: "x < −2 or x > 3/2; 5 − 2k", ms: "x < −2 atau x > 3/2; 5 − 2k" }, correct: false },
    ],
    explanation: {
      en: "(a) By symmetry about x = −1/4, the other root is 2(−1/4) − (−2) = 3/2, so f(x) > 0 for x < −2 or x > 3/2. (c) −h/4 = −1/4 → h = 1; completing square gives 2(x + 1/4)² + 39/8 − 2k → min value = 39/8 − 2k.",
      ms: "(a) Punca kedua = 3/2 → x < −2 atau x > 3/2. (c) h = 1 → f(x) = 2(x + 1/4)² + 39/8 − 2k → nilai minimum = 39/8 − 2k.",
    },
  },
  {
    id: "addm-2022-k1-15",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q15 [8m]",
    question: {
      en: "(b) P(x, y) moves so its distance from R(3/2, −1/2) is 2.5 times its distance from the y-axis; find locus P. (c) W(x, y) is equidistant from P(0, p) and R, passing through Q(2, 12) and S(8, 9). If Area(PQRS) = 60, find the y-intercept of PQ.",
      ms: "(b) Jarak P(x, y) dari R(3/2, −1/2) ialah 2.5 kali jaraknya dari paksi-y; cari lokus P. (c) W(x, y) sama jarak dari P(0, p) dan R, melalui Q(2, 12) dan S(8, 9). Jika luas PQRS = 60, cari pintasan-y bagi PQ.",
    },
    options: [
      { id: "a", text: { en: "21x² − 4y² + 12x − 4y − 10 = 0; y-intercept = 3", ms: "21x² − 4y² + 12x − 4y − 10 = 0; pintasan-y = 3" }, correct: true },
      { id: "b", text: { en: "21x² + 4y² + 12x − 4y − 10 = 0; y-intercept = 3", ms: "21x² + 4y² + 12x − 4y − 10 = 0; pintasan-y = 3" }, correct: false },
      { id: "c", text: { en: "21x² − 4y² − 12x + 4y − 10 = 0; y-intercept = 5", ms: "21x² − 4y² − 12x + 4y − 10 = 0; pintasan-y = 5" }, correct: false },
      { id: "d", text: { en: "21x² − 4y² + 12x − 4y − 10 = 0; y-intercept = 23", ms: "21x² − 4y² + 12x − 4y − 10 = 0; pintasan-y = 23" }, correct: false },
    ],
    explanation: {
      en: "(b) (x − 3/2)² + (y + 1/2)² = (25/4)x² → 21x² − 4y² + 12x − 4y − 10 = 0. (c) QS is perpendicular bisector of PR, so Area(ΔPQS) = ½(60) = 30. Shoelace on P(0, p), Q(2, 12), S(8, 9) gives |3p − 39| = 30 → p = 3 (since P is below Q).",
      ms: "(b) (x − 3/2)² + (y + 1/2)² = 6.25x² → 21x² − 4y² + 12x − 4y − 10 = 0. (c) Luas ΔPQS = 30 → |3p − 39| = 30 → p = 3.",
    },
  },
];

export const ADDMATHS_2022_K2_SECTIONS: Paper2SectionQuestion[] = [
  {
    id: "addm-2022-k2-q1",
    section: "A",
    questionNumber: 1,
    totalMarks: 7,
    stem: {
      en: "Functions f and g are defined as f: x ↦ 1 − 2x and g: x ↦ x² − 3 respectively.",
      ms: "Fungsi f dan g masing-masing ditakrifkan oleh f: x ↦ 1 − 2x dan g: x ↦ x² − 3.",
    },
    parts: [
      {
        label: "1(a)",
        prompt: { en: "Determine whether g⁻¹(x) is a function or not. Give a reason.", ms: "Tentukan sama ada g⁻¹(x) ialah fungsi atau tidak dan berikan sebab." },
        answer: {
          en: "No, because g(x) = x² − 3 is a many-to-one function (e.g. g(2) = g(−2) = 1), so g⁻¹ is one-to-many.",
          ms: "Tidak, kerana g(x) = x² − 3 ialah hubungan banyak kepada satu, maka g⁻¹ ialah satu kepada banyak.",
        },
        marks: 2,
      },
      {
        label: "1(b)(i)-(ii)",
        prompt: { en: "Find (i) h(x) if f⁻¹h(x) = g(x), and (ii) values of x if gf⁻¹(x) = 1.", ms: "Cari (i) h(x) jika f⁻¹h(x) = g(x), dan (ii) nilai-nilai x jika gf⁻¹(x) = 1." },
        answer: {
          en: "(i) h(x) = fg(x) = 1 − 2(x² − 3) = 7 − 2x². (ii) f⁻¹(x) = (1 − x)/2; [(1 − x)/2]² − 3 = 1 → (1 − x)² = 16 → 1 − x = ±4 → x = −3 or x = 5.",
          ms: "(i) h(x) = 7 − 2x². (ii) [(1 − x)/2]² − 3 = 1 → x = −3 atau x = 5.",
        },
        marks: 5,
      },
    ],
  },
  {
    id: "addm-2022-k2-q2",
    section: "A",
    questionNumber: 2,
    totalMarks: 7,
    stem: {
      en: "Diagram 1 shows P(−8, −2) with PQ perpendicular to straight line RS: y + 2x + 3 = 0 at point Q.",
      ms: "Rajah 1 menunjukkan P(−8, −2) dengan PQ berserenjang garis lurus RS: y + 2x + 3 = 0 pada titik Q.",
    },
    parts: [
      {
        label: "2(a)(i)-(ii)",
        prompt: { en: "Find the equation of PQ and coordinates of Q.", ms: "Cari persamaan garis lurus PQ dan koordinat Q." },
        answer: {
          en: "m_RS = −2 → m_PQ = 1/2 → y + 2 = ½(x + 8) → y = ½x + 2. Intersect with y = −2x − 3: ½x + 2 = −2x − 3 → x = −2, y = 1 → Q(−2, 1).",
          ms: "PQ: y = ½x + 2; Q(−2, 1).",
        },
        marks: 5,
      },
      {
        label: "2(b)",
        prompt: { en: "PQ is extended to T such that PQ : QT = 3 : 2. Find coordinates of T.", ms: "Garis PQ dipanjangkan ke T dengan PQ : QT = 3 : 2. Cari koordinat T." },
        answer: { en: "Q = (2P + 3T)/5 → 3T = 5(−2, 1) − 2(−8, −2) = (6, 9) → T(2, 3).", ms: "T(2, 3)." },
        marks: 2,
      },
    ],
  },
  {
    id: "addm-2022-k2-q3",
    section: "A",
    questionNumber: 3,
    totalMarks: 6,
    stem: {
      en: "A quadratic function is f(x) = 2x² − 5x + p.",
      ms: "Suatu fungsi kuadratik diberi oleh f(x) = 2x² − 5x + p.",
    },
    parts: [
      {
        label: "3(a)",
        prompt: {
          en: "The roots of f(x) = 0 are α and β. Form a quadratic equation with roots 2α − 1 and 2β − 1 in terms of p.",
          ms: "Punca f(x) = 0 ialah α dan β. Bentukkan persamaan kuadratik berpunca 2α − 1 dan 2β − 1 dalam sebutan p.",
        },
        answer: {
          en: "α + β = 5/2, αβ = p/2. New SOR = 2(5/2) − 2 = 3; New POR = 4(p/2) − 2(5/2) + 1 = 2p − 4 → x² − 3x + 2p − 4 = 0.",
          ms: "x² − 3x + 2p − 4 = 0.",
        },
        marks: 3,
      },
      {
        label: "3(b)",
        prompt: { en: "Given y = x + 1 touches y = f(x), find p.", ms: "Diberi garis lurus y = x + 1 menyentuh lengkung y = f(x), cari nilai p." },
        answer: { en: "2x² − 6x + (p − 1) = 0 → (−6)² − 4(2)(p − 1) = 0 → p = 11/2.", ms: "36 − 8(p − 1) = 0 → p = 11/2." },
        marks: 3,
      },
    ],
  },
  {
    id: "addm-2022-k2-q4",
    section: "A",
    questionNumber: 4,
    totalMarks: 7,
    stem: {
      en: "In a GP, the sum of the first four terms is 16 times the sum of the next four terms.",
      ms: "Dalam suatu janjang geometri, hasil tambah 4 sebutan pertama ialah 16 kali hasil tambah 4 sebutan berikutnya.",
    },
    parts: [
      {
        label: "4(a)",
        prompt: { en: "Show that the common ratio r is 1/2.", ms: "Tunjukkan nisbah sepunya r ialah 1/2." },
        answer: { en: "S₄ = 16(S₈ − S₄) → a(1 − r⁴)/(1−r) = 16 a r⁴(1 − r⁴)/(1−r) → r⁴ = 1/16 → r = 1/2 (positive GP).", ms: "S₄ = 16 r⁴ S₄ → r⁴ = 1/16 → r = 1/2." },
        marks: 3,
      },
      {
        label: "4(b)(i)-(ii)",
        prompt: { en: "Given T₄ − T₈ = 120, find the first term and the sum to infinity.", ms: "Diberi T₄ − T₈ = 120, cari sebutan pertama dan hasil tambah hingga ketakterhinggaan." },
        answer: {
          en: "a(1/8 − 1/256) = 120 → a(31/256) = 120 → a = 30720/31 ≈ 990.97; S∞ = a/(1 − 1/2) = 61440/31 ≈ 1981.94.",
          ms: "a = 30720/31 ≈ 990.97; S∞ = 61440/31 ≈ 1981.94.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "addm-2022-k2-q5",
    section: "A",
    questionNumber: 5,
    totalMarks: 7,
    stem: {
      en: "Diagram 2 shows rectangular garden ABCD (AB = y m, BC = 6x m) with a quadrant pond PDQ (centre D, P midpoint of AD). Grass covers the remaining area (90x + 27)π m², and AB = 2 × arc PQ.",
      ms: "Rajah 2 menunjukkan taman segi empat tepat ABCD (AB = y m, BC = 6x m) dengan kolam sukuan PDQ (pusat D, P titik tengah AD). Baki luas ditanam rumput ialah (90x + 27)π m² dan AB = 2 × lengkok PQ.",
    },
    parts: [
      {
        label: "5",
        prompt: { en: "Find the value of x and of y.", ms: "Cari nilai x dan nilai y." },
        answer: {
          en: "Radius = 3x → arc PQ = (3x)(π/2) → y = 3πx. Remaining area: 6x(3πx) − ¼π(3x)² = (90x + 27)π → 15.75x² − 90x − 27 = 0 → 7x² − 40x − 12 = 0 → (7x + 2)(x − 6) = 0 → x = 6, y = 18π (≈ 56.55).",
          ms: "y = 3πx; (63/4)x² − 90x − 27 = 0 → (7x + 2)(x − 6) = 0 → x = 6, y = 18π.",
        },
        marks: 7,
      },
    ],
  },
  {
    id: "addm-2022-k2-q6",
    section: "A",
    questionNumber: 6,
    totalMarks: 6,
    stem: {
      en: "Trigonometric proof and modulus cot/tan sketch.",
      ms: "Pembuktian trigonometri dan lakaran graf.",
    },
    parts: [
      {
        label: "6(a)",
        prompt: { en: "Prove that cot(x/2) − tan(x/2) = 2 cot x.", ms: "Buktikan bahawa kot(x/2) − tan(x/2) = 2 kot x." },
        answer: {
          en: "LHS = cos(x/2)/sin(x/2) − sin(x/2)/cos(x/2) = [cos²(x/2) − sin²(x/2)] / [sin(x/2)cos(x/2)] = cos x / (½ sin x) = 2 cot x.",
          ms: "LHS = [kos²(x/2) − sin²(x/2)] / [sin(x/2)kos(x/2)] = kos x / (½ sin x) = 2 kot x.",
        },
        marks: 2,
      },
      {
        label: "6(b)(i)-(ii)",
        prompt: {
          en: "Sketch y = |cot(x/2) − 2 cot x| − 1 for 0° ≤ x ≤ 360°, and state the range of m if y = m has no solution.",
          ms: "Lakar graf y = |kot(x/2) − 2 kot x| − 1 bagi 0° ≤ x ≤ 360°, dan nyatakan julat m jika y = m tiada penyelesaian.",
        },
        answer: {
          en: "From (a), expression simplifies to y = |tan(x/2)| − 1: two V-like branches rising from (0°, −1) and (360°, −1) toward vertical asymptote x = 180°, crossing x-axis at 90° and 270°. No solution when m < −1.",
          ms: "Permudahan memberi y = |tan(x/2)| − 1 dengan asimptot x = 180° dan minimum y = −1. Tiada penyelesaian bagi m < −1.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "addm-2022-k2-q7",
    section: "A",
    questionNumber: 7,
    totalMarks: 10,
    stem: {
      en: "A parabolic steel frame (gradient function 6 − 2x, E at origin) hangs a rectangular banner ABCD of width GH = 2p m at height 1 m above ground EF.",
      ms: "Kerangka keluli parabola (fungsi kecerunan 6 − 2x) menggantung sepanduk ABCD berlebar GH = 2p m pada ketinggian 1 m dari aras tanah EF.",
    },
    parts: [
      {
        label: "7(a)(i)-(ii)",
        prompt: { en: "Show that EH = (3 + p) m, and express banner area L in terms of p.", ms: "Tunjukkan EH = (3 + p) m dan ungkapkan luas sepanduk L dalam sebutan p." },
        answer: {
          en: "y = 6x − x² (axis of symmetry x = 3). Since GH = 2p is symmetric about x = 3, H is at x = 3 + p → EH = 3 + p. Height = y(3+p) − 1 = (9 − p²) − 1 = 8 − p² → L = 2p(8 − p²) = 16p − 2p³.",
          ms: "y = 6x − x² (paksi simetri x = 3) → EH = 3 + p. L = 2p(8 − p²) = 16p − 2p³.",
        },
        marks: 6,
      },
      {
        label: "7(b)",
        prompt: { en: "If the banner costs RM40/m², calculate the total cost to the nearest RM for maximum area.", ms: "Jika kos ialah RM40/m², hitung jumlah kos kepada RM terdekat bagi luas maksimum." },
        answer: {
          en: "dL/dp = 16 − 6p² = 0 → p = √(8/3) = 1.633 m → L_max = 2(1.633)(8 − 8/3) = 17.419 m² → Cost = 40 × 17.419 = RM697.",
          ms: "p = √(8/3) → L_maks = 17.419 m² → Kos = RM697.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "addm-2022-k2-q8",
    section: "B",
    questionNumber: 8,
    totalMarks: 10,
    stem: {
      en: "Diagram 4 shows ΔOBQ and straight line OAC with OA = a, OB = b, AP = (1/3)AB, OQ = k OP, and OC = 3 OA.",
      ms: "Rajah 4 menunjukkan ΔOBQ dan garis lurus OAC dengan OA = a, OB = b, AP = (1/3)AB, OQ = k OP, dan OC = 3 OA.",
    },
    parts: [
      {
        label: "8(a)(i)-(ii)",
        prompt: { en: "Express OP in terms of a and b, and express OQ (printed OB) in terms of k, a and b.", ms: "Ungkapkan OP dalam sebutan a dan b, dan OQ dalam sebutan k, a dan b." },
        answer: { en: "OP = a + (1/3)(b − a) = (2/3)a + (1/3)b. OQ = k OP = (2k/3)a + (k/3)b.", ms: "OP = (2/3)a + (1/3)b; OQ = (2k/3)a + (k/3)b." },
        marks: 4,
      },
      {
        label: "8(b)-(c)",
        prompt: { en: "Find h and k if BQ = h BC, and state BQ : QC.", ms: "Cari nilai h dan k jika BQ = h BC, dan nyatakan nisbah BQ : QC." },
        answer: {
          en: "BQ = (2k/3)a + (k/3 − 1)b = h(3a − b) → 2k/3 = 3h and 1 − k/3 = h → k = 9/5 (1.8), h = 2/5 (0.4). BQ : QC = 2 : 3.",
          ms: "k = 9/5, h = 2/5; BQ : QC = 2 : 3.",
        },
        marks: 6,
      },
    ],
  },
  {
    id: "addm-2022-k2-q9",
    section: "B",
    questionNumber: 9,
    totalMarks: 10,
    stem: {
      en: "Mass of police cadets is normally distributed with mean 60 kg, and P(mass < 61 kg) = 0.9772.",
      ms: "Jisim ahli kadet polis bertabur secara normal dengan min 60 kg dan P(jisim < 61 kg) = 0.9772.",
    },
    parts: [
      {
        label: "9(a)(i)-(ii)",
        prompt: { en: "If 8 cadets are chosen, find P(all 8 < 61 kg) and P(at most 6 < 61 kg).", ms: "Jika 8 kadet dipilih, cari P(semua 8 < 61 kg) dan P(selebih-lebihnya 6 < 61 kg)." },
        answer: {
          en: "(i) (0.9772)⁸ = 0.8315. (ii) 1 − P(X=7) − P(X=8) = 1 − 8(0.9772)⁷(0.0228) − 0.8315 = 0.0133.",
          ms: "(i) 0.8315. (ii) 0.0133.",
        },
        marks: 5,
      },
      {
        label: "9(b)",
        prompt: { en: "Find the probability that a random cadet has mass less than 60.5 kg.", ms: "Cari kebarangkalian jisim seorang kadet kurang daripada 60.5 kg." },
        answer: {
          en: "P(Z > (61−60)/σ) = 0.0228 → 1/σ = 2.00 → σ = 0.5 kg. P(X < 60.5) = P(Z < 1.0) = 1 − 0.1587 = 0.8413.",
          ms: "σ = 0.5 kg → P(X < 60.5) = P(Z < 1) = 0.8413.",
        },
        marks: 5,
      },
    ],
  },
  {
    id: "addm-2022-k2-q10",
    section: "B",
    questionNumber: 10,
    totalMarks: 10,
    stem: {
      en: "Diagram 5 shows straight line AB (B(0, 3/2)) intersecting curve y² = x + 9 at A(−5, h).",
      ms: "Rajah 5 menunjukkan garis lurus AB (B(0, 3/2)) menyilang lengkung y² = x + 9 pada A(−5, h).",
    },
    parts: [
      {
        label: "10(a)",
        prompt: { en: "Find the gradient of the tangent to the curve at A.", ms: "Cari kecerunan tangen kepada lengkung pada titik A." },
        answer: { en: "h² = −5 + 9 = 4 → h = 2 (above x-axis). y = √(x + 9) → dy/dx = 1/(2√(x + 9)) = 1/4.", ms: "h = 2; dy/dx = 1/(2√4) = 1/4." },
        marks: 2,
      },
      {
        label: "10(b)",
        prompt: { en: "Find the area of the shaded region (under curve from −9 to −5 and under AB from −5 to 0).", ms: "Cari luas rantau berlorek." },
        answer: { en: "∫₋₉⁻⁵ √(x + 9) dx + ½(2 + 3/2)(5) = 16/3 + 35/4 = 169/12 (14 1/12) units².", ms: "16/3 + 35/4 = 169/12 unit²." },
        marks: 5,
      },
      {
        label: "10(c)",
        prompt: { en: "Find the volume generated (in terms of π) when the region bounded by curve, y = h, y-axis, and x-axis is revolved 360° about the y-axis.", ms: "Cari isi padu janaan apabila rantau dibatasi lengkung, y = h, paksi-y dan paksi-x dikisarkan 360° pada paksi-y." },
        answer: { en: "V = π ∫₀² (y² − 9)² dy = π [y⁵/5 − 6y³ + 81y]₀² = (602/5)π (120.4π) units³.", ms: "V = π ∫₀² (y⁴ − 18y² + 81) dy = (602/5)π unit³." },
        marks: 3,
      },
    ],
  },
  {
    id: "addm-2022-k2-q11",
    section: "B",
    questionNumber: 11,
    totalMarks: 10,
    stem: {
      en: "Table 1 gives x = 1.0, 2.0, 3.5, 4.5, 6.0, 7.0 and y = −4.70, −0.79, 1.29, 2.64, 3.51, 4.61, related by ay = b√x + 1/√x.",
      ms: "Jadual 1 memberi x = 1.0..7.0 dan y = −4.70..4.61, dihubungkan oleh ay = b√x + 1/√x.",
    },
    parts: [
      {
        label: "11(a)",
        prompt: { en: "Plot y√x against x and draw the line of best fit.", ms: "Plot y√x melawan x dan lukis garis lurus penyuaian terbaik." },
        answer: { en: "y√x values: −4.70, −1.12, 2.41, 5.60, 8.60, 12.20. Straight line with gradient ≈ 2.71 and vertical intercept ≈ −7.00.", ms: "y√x: −4.70, −1.12, 2.41, 5.60, 8.60, 12.20." },
        marks: 4,
      },
      {
        label: "11(b)(i)-(ii)",
        prompt: { en: "From the graph, find y when x = 5.7, and find constants a and b.", ms: "Daripada graf, cari nilai y apabila x = 5.7, dan cari nilai a serta b." },
        answer: {
          en: "At x = 5.7, y√x ≈ 8.43 → y ≈ 3.53. Linear form: y√x = (b/a)x + 1/a. Intercept 1/a ≈ −7.0 → a ≈ −0.143 (−1/7); b/a ≈ 2.71 → b ≈ −0.387.",
          ms: "y ≈ 3.53. Bentuk linear: y√x = (b/a)x + 1/a → a ≈ −0.143, b ≈ −0.387.",
        },
        marks: 6,
      },
    ],
  },
  {
    id: "addm-2022-k2-q12",
    section: "C",
    questionNumber: 12,
    totalMarks: 10,
    stem: {
      en: "Diagram 6 shows quadrilateral JKMN (area L cm²): JN = 10 cm, JK = 12 cm, ∠NJK = 60°, KN = √p cm, ∠KNM = 30°, ∠KMN = 110°.",
      ms: "Rajah 6 menunjukkan sisi empat JKMN (luas L cm²): JN = 10 cm, JK = 12 cm, ∠NJK = 60°, KN = √p cm, ∠KNM = 30°, ∠KMN = 110°.",
    },
    parts: [
      {
        label: "12(a)(i)-(ii)",
        prompt: { en: "Find the value of p and the value of L.", ms: "Cari nilai p dan nilai L." },
        answer: {
          en: "(i) p = 10² + 12² − 2(10)(12)cos 60° = 124. (ii) Area ΔJNK = ½(10)(12)sin 60° = 51.96 cm². In ΔKMN, ∠MKN = 40°, KM = √124 sin 30° / sin 110° = 5.925 cm → Area ΔKMN = 21.21 cm² → L = 73.17 cm².",
          ms: "(i) p = 124. (ii) Luas ΔJNK = 51.96 cm², luas ΔKMN = 21.21 cm² → L = 73.17 cm².",
        },
        marks: 8,
      },
      {
        label: "12(b)",
        prompt: { en: "Sketch ΔK'M'N' of different shape (K'M'=KM, K'N'=KN, ∠K'N'M'=∠KNM) and state ∠M'K'N'.", ms: "Lakar ΔK'M'N' bentuk berbeza dan nyatakan nilai ∠M'K'N'." },
        answer: { en: "∠K'M'N' = 180° − 110° = 70° → ∠M'K'N' = 180° − 30° − 70° = 80°.", ms: "∠K'M'N' = 70° → ∠M'K'N' = 80°." },
        marks: 2,
      },
    ],
  },
  {
    id: "addm-2022-k2-q13",
    section: "C",
    questionNumber: 13,
    totalMarks: 10,
    stem: {
      en: "A factory produces x packs of guava juice and y packs of watermelon juice daily: max total 180, y − x < 60, y ≥ ½x.",
      ms: "Sebuah kilang menghasilkan x pek jus jambu batu dan y pek jus tembikai sehari: jumlah ≤ 180, y − x < 60, y ≥ ½x.",
    },
    parts: [
      {
        label: "13(a)-(b)",
        prompt: { en: "Write three inequalities and shade region R.", ms: "Tulis tiga ketaksamaan dan lorek rantau R." },
        answer: { en: "x + y ≤ 180 (solid), y − x < 60 (dashed), y ≥ ½x (solid).", ms: "x + y ≤ 180, y − x < 60 (sempang), y ≥ ½x." },
        marks: 6,
      },
      {
        label: "13(c)(i)-(ii)",
        prompt: {
          en: "State max guava packs. If each guava pack loses RM5.50 and watermelon profits RM40, find max profit when y = 80.",
          ms: "Nyatakan bilangan maksimum pek jus jambu batu, dan hitung keuntungan maksimum jika y = 80 (rugi RM5.50/pek jambu, untung RM40/pek tembikai).",
        },
        answer: {
          en: "(i) Max x at (120, 60) → 120 packs. (ii) At y = 80, feasible x satisfies 20 < x ≤ 100 → min integer x = 21 → Max profit = −5.50(21) + 40(80) = RM3,084.50.",
          ms: "(i) 120 pek. (ii) Pada y = 80, x minimum = 21 → Untung maksimum = −5.50(21) + 40(80) = RM3,084.50.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "addm-2022-k2-q14",
    section: "C",
    questionNumber: 14,
    totalMarks: 10,
    stem: {
      en: "Table 2 (2021 based on 2019): P(15 → z, w=5), Q(x → y, w=p), R(7.50 → 12.00, w=q), S(8.00 → 8.80, w=3).",
      ms: "Jadual 2 (2021 berasaskan 2019): P(15 → z, w=5), Q(x → y, w=p), R(7.50 → 12.00, w=q), S(8.00 → 8.80, w=3).",
    },
    parts: [
      {
        label: "14(a)(i)-(ii)",
        prompt: { en: "I_P = 130 (find z). I_Q = 140 and y − x = 6 (find x and y).", ms: "Indeks P = 130 (cari z). Indeks Q = 140 dan y − x = 6 (cari x, y)." },
        answer: { en: "z = 15 × 1.3 = RM19.50; 1.4x − x = 6 → x = RM15.00, y = RM21.00.", ms: "z = RM19.50; x = RM15.00, y = RM21.00." },
        marks: 4,
      },
      {
        label: "14(b)",
        prompt: { en: "Composite index is 132; express p in terms of q.", ms: "Indeks gubahan ialah 132; ungkapkan p dalam sebutan q." },
        answer: { en: "I_R = 160, I_S = 110 → (650 + 140p + 160q + 330)/(8 + p + q) = 132 → 8p + 28q = 76 → p = (19 − 7q)/2.", ms: "8p + 28q = 76 → p = (19 − 7q)/2." },
        marks: 3,
      },
      {
        label: "14(c)",
        prompt: { en: "2019 biscuit price is RM40; prices rise 20% from 2021 to 2022. Find 2022 selling price for 15% profit.", ms: "Harga 2019 ialah RM40; harga meningkat 20% dari 2021 ke 2022. Cari harga jualan 2022 bagi keuntungan 15%." },
        answer: { en: "Cost 2021 = 40 × 1.32 = RM52.80 → Cost 2022 = 52.80 × 1.2 = RM63.36 → Selling = 63.36 × 1.15 = RM72.86.", ms: "Kos 2022 = 40 × 1.32 × 1.2 = RM63.36 → Harga jualan = RM72.86." },
        marks: 3,
      },
    ],
  },
  {
    id: "addm-2022-k2-q15",
    section: "C",
    questionNumber: 15,
    totalMarks: 10,
    stem: {
      en: "At t = 0, particles A and B leave M and N respectively with displacements from M: s_A = t³ + 4t² + 5t and s_B = t³ − t² + 4t + 18.",
      ms: "Pada t = 0, zarah A dan B meninggalkan M dan N dengan sesaran dari M: s_A = t³ + 4t² + 5t dan s_B = t³ − t² + 4t + 18.",
    },
    parts: [
      {
        label: "15(a)",
        prompt: { en: "Find the initial velocity of A and B.", ms: "Cari halaju awal zarah A dan B." },
        answer: { en: "v_A = 3t² + 8t + 5 → v_A(0) = 5 m s⁻¹; v_B = 3t² − 2t + 4 → v_B(0) = 4 m s⁻¹.", ms: "v_A(0) = 5 m s⁻¹; v_B(0) = 4 m s⁻¹." },
        marks: 3,
      },
      {
        label: "15(b)-(c)",
        prompt: { en: "Find distance travelled by A and B when they collide, and their accelerations just before collision.", ms: "Cari jarak dilalui A dan B semasa berlanggar, dan pecutan masing-masing sejurus sebelum perlanggaran." },
        answer: {
          en: "Collide: s_A = s_B → 5t² + t − 18 = 0 → (5t − 9)(t + 2) = 0 → t = 1.8 s. Distance A = 27.792 m; Distance B = 27.792 − 18 = 9.792 m. a_A(1.8) = 6(1.8) + 8 = 18.8 m s⁻²; a_B(1.8) = 6(1.8) − 2 = 8.8 m s⁻².",
          ms: "Berlanggar pada t = 1.8 s. Jarak A = 27.792 m, jarak B = 9.792 m. a_A = 18.8 m s⁻², a_B = 8.8 m s⁻².",
        },
        marks: 7,
      },
    ],
  },
];

export function getAddmaths2022K2QuizItems(): QuizItem[] {
  return [
    {
      id: "addm-2022-draw-norm-k1",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2022 K1 • Q8(a) Drawing [1m]",
      question: {
        en: "Paper 1 Shading Task (Q8a): On the standard normal curve N(0, 1) with markers −a, 0, and a, shade the region(s) representing P(|Z| ≥ a).",
        ms: "Tugas Melorek Kertas 1 (S8a): Pada lengkung taburan normal piawai N(0, 1) dengan tanda −a, 0 dan a, lorekkan rantau yang mewakili P(|Z| ≥ a).",
      },
      options: [{ id: "draw-ok", text: { en: "Drawn & checked", ms: "Dilukis & disemak" }, correct: true }],
      drawingChecklist: [
        { en: "Both tails shaded: z ≤ −a (left tail) and z ≥ a (right tail)", ms: "Kedua-dua hujung dilorek: z ≤ −a dan z ≥ a" },
      ],
      sampleAnswer: {
        en: "Shade the two outer tails under the bell curve to the left of −a and to the right of +a.",
        ms: "Lorek dua kawasan hujung di sebelah kiri −a dan di sebelah kanan +a.",
      },
      explanation: {
        en: "|Z| ≥ a means Z ≤ −a or Z ≥ a (two-tailed region).",
        ms: "|Z| ≥ a bermaksud Z ≤ −a atau Z ≥ a.",
      },
    },
    {
      id: "addm-2022-draw-trig-k2",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2022 K2 • Q6(b)(i) Drawing [3m]",
      question: {
        en: "Paper 2 Sketching Task (Q6b)(i): Sketch y = |cot(x/2) − 2 cot x| − 1 = |tan(x/2)| − 1 for 0° ≤ x ≤ 360°.",
        ms: "Tugas Melakar Kertas 2 (S6b)(i): Lakar graf y = |kot(x/2) − 2 kot x| − 1 = |tan(x/2)| − 1 bagi 0° ≤ x ≤ 360°.",
      },
      options: [{ id: "draw-ok", text: { en: "Drawn & checked", ms: "Dilukis & disemak" }, correct: true }],
      drawingChecklist: [
        { en: "Vertical asymptote at x = 180° clearly indicated", ms: "Garis asimptot menegak pada x = 180° dilukis jelas" },
        { en: "Starts at (0°, −1), passes (90°, 0) → +∞; returns from +∞ through (270°, 0) to (360°, −1)", ms: "Bermula di (0°, −1) melalui (90°, 0), dan dari ∞ melalui (270°, 0) ke (360°, −1)" },
      ],
      sampleAnswer: {
        en: "Draw vertical asymptote at x = 180°. Left branch curves up from (0°, −1) through (90°, 0) to +∞; right branch mirrors down from +∞ through (270°, 0) to (360°, −1).",
        ms: "Lukis asimptot di x = 180°; lengkung kiri naik dari (0°, −1) ke +∞ melalui (90°, 0) dan lengkung kanan turun simetri ke (360°, −1).",
      },
      explanation: {
        en: "Since |tan(x/2)| ≥ 0, minimum y is −1 at x = 0°, 360°.",
        ms: "Nilai minimum y ialah −1 pada x = 0° dan 360°.",
      },
    },
    {
      id: "addm-2022-draw-ambig-k2",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2022 K2 • Q12(b) Drawing [1m]",
      question: {
        en: "Paper 2 Sketching Task (Q12b): Sketch ΔK'M'N' of a different shape from ΔKMN (∠KMN = 110°) such that K'M' = KM, K'N' = KN, and ∠K'N'M' = ∠KNM = 30°.",
        ms: "Tugas Melakar Kertas 2 (S12b): Lakar ΔK'M'N' bentuk berbeza daripada ΔKMN (∠KMN = 110°) dengan K'M' = KM, K'N' = KN dan ∠K'N'M' = 30°.",
      },
      options: [{ id: "draw-ok", text: { en: "Drawn & checked", ms: "Dilukis & disemak" }, correct: true }],
      drawingChecklist: [
        { en: "Base N'M' extended further so M' lies to the right, making ∠K'M'N' acute (70°)", ms: "Tapak N'M' dipanjangkan supaya ∠K'M'N' menjadi sudut tirus (70°)" },
        { en: "∠K'N'M' = 30° and K'M' = KM preserved", ms: "Sudut 30° pada N' dan panjang K'M' = KM dikekalkan" },
      ],
      sampleAnswer: {
        en: "Keep K'N' fixed and 30° at N'; swing K'M' outward to form acute ∠K'M'N' = 70° and ∠M'K'N' = 80°.",
        ms: "Kekalkan K'N' dan sudut 30°, ayunkan K'M' ke luar supaya ∠K'M'N' = 70° dan ∠M'K'N' = 80°.",
      },
      explanation: {
        en: "Ambiguous triangle flips obtuse 110° into acute 70°.",
        ms: "Kes berambiguiti menukar sudut cakah 110° kepada tirus 70°.",
      },
    },
    {
      id: "addm-2022-draw-lp-k2",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2022 K2 • Q13(b) Drawing [3m]",
      question: {
        en: "Paper 2 Graphing Task (Q13b): Construct and shade the region R satisfying x + y ≤ 180 (solid), y − x < 60 (dashed), and y ≥ ½x (solid).",
        ms: "Tugas Graf Kertas 2 (S13b): Lukis dan lorek rantau R yang memenuhi x + y ≤ 180 (garis penuh), y − x < 60 (sempang), dan y ≥ ½x (penuh).",
      },
      options: [{ id: "draw-ok", text: { en: "Drawn & checked", ms: "Dilukis & disemak" }, correct: true }],
      drawingChecklist: [
        { en: "Solid lines for x + y = 180 and y = ½x", ms: "Garis penuh untuk x + y = 180 dan y = ½x" },
        { en: "Dashed line for y − x = 60", ms: "Garis sempang untuk y − x = 60" },
        { en: "Bounded quadrilateral shaded and labelled R", ms: "Rantau terkurung dilorek dan dilabel R" },
      ],
      sampleAnswer: {
        en: "Solid line (0,180)–(180,0) shaded below; dashed line y = x + 60 shaded below; solid line y = 0.5x through (0,0) and (120,60) shaded above; label enclosed region R.",
        ms: "Garis penuh (0,180)–(180,0), garis sempang y = x + 60, garis penuh y = 0.5x; lorek rantau terkurung dan label R.",
      },
      explanation: {
        en: "Vertices are (0,0), (0,60), (60,120), and (120,60).",
        ms: "Bucu rantau ialah (0,0), (0,60), (60,120) dan (120,60).",
      },
    },
    {
      id: "addm-2022-typed-k2-q1-q5",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2022 K2 • Q1, Q2, Q3 & Q5 [27m]",
      question: {
        en: "Paper 2 Working (Q1–Q3, Q5): State h(x) for f⁻¹h(x)=g(x) (f:1−2x, g:x²−3) and x for gf⁻¹(x)=1; find Q and T (P(−8,−2), RS: y+2x+3=0, PQ:QT=3:2); find p if y=x+1 touches 2x²−5x+p; and find x, y for garden ABCD.",
        ms: "Kerja Kiraan Kertas 2 (S1–S3, S5): Cari h(x) dan x; koordinat Q dan T; nilai p; serta nilai x dan y bagi taman ABCD.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["7 - 2x", "-3", "-2, 1", "2, 3", "11/2", "x = 6"],
      sampleAnswer: {
        en: "Q1: h(x) = 7 − 2x², x = −3 or 5. Q2: Q(−2, 1), T(2, 3). Q3: p = 11/2. Q5: x = 6, y = 18π.",
        ms: "S1: h(x) = 7 − 2x², x = −3, 5. S2: Q(−2, 1), T(2, 3). S3: p = 11/2. S5: x = 6, y = 18π.",
      },
      explanation: {
        en: "Q1: 7−2x², −3, 5; Q2: (−2,1), (2,3); Q3: 11/2; Q5: x=6, y=18π.",
        ms: "S1: 7−2x², −3, 5; S2: (−2,1), (2,3); S3: 11/2; S5: x=6, y=18π.",
      },
    },
    {
      id: "addm-2022-typed-k2-q7-q10",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2022 K2 • Q7, Q8, Q9 & Q10 [40m]",
      question: {
        en: "Paper 2 Working (Q7–Q10): Find max banner cost (nearest RM); find k, h and BQ:QC; find P(X < 60.5) for cadets N(60, σ²); and find shaded area and 360° y-axis revolution volume for y² = x + 9.",
        ms: "Kerja Kiraan Kertas 2 (S7–S10): Kos maksimum sepanduk; nilai k, h dan BQ:QC; P(X < 60.5); serta luas berlorek dan isi padu kisaran bagi y² = x + 9.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["697", "9/5", "2/5", "0.8413", "169/12", "602/5"],
      sampleAnswer: {
        en: "Q7: RM697. Q8: k = 9/5, h = 2/5, BQ:QC = 2:3. Q9: P(X < 60.5) = 0.8413. Q10: Area = 169/12 (14.08), Volume = (602/5)π (120.4π).",
        ms: "S7: RM697. S8: k = 9/5, h = 2/5, 2:3. S9: 0.8413. S10: Luas = 169/12, Isi padu = (602/5)π.",
      },
      explanation: {
        en: "Q7: RM697; Q8: k=1.8, h=0.4, 2:3; Q9: 0.8413; Q10: 169/12, 120.4π.",
        ms: "S7: RM697; S8: k=1.8, h=0.4, 2:3; S9: 0.8413; S10: 169/12, 120.4π.",
      },
    },
    {
      id: "addm-2022-typed-k2-q13-q15",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2022 K2 • Q13, Q14 & Q15 [30m]",
      question: {
        en: "Paper 2 Working (Q13–Q15): State max profit at y = 80 (juice LP); find 2022 biscuit selling price (RM40 in 2019, I=132, +20%, +15% profit); and find distance travelled by A and B at collision.",
        ms: "Kerja Kiraan Kertas 2 (S13–S15): Untung maksimum pada y = 80; harga jualan biskut 2022; dan jarak dilalui zarah A serta B ketika berlanggar.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["3084.50", "72.86", "27.792", "9.792"],
      sampleAnswer: {
        en: "Q13: x = 21 → RM3,084.50. Q14: RM72.86. Q15: t = 1.8 s → d_A = 27.792 m, d_B = 9.792 m, a_A = 18.8 m/s², a_B = 8.8 m/s².",
        ms: "S13: RM3,084.50. S14: RM72.86. S15: t = 1.8 s → d_A = 27.792 m, d_B = 9.792 m.",
      },
      explanation: {
        en: "Key values: RM3,084.50; RM72.86; 27.792 m and 9.792 m.",
        ms: "Nilai utama: RM3,084.50; RM72.86; 27.792 m dan 9.792 m.",
      },
    },
  ];
}
