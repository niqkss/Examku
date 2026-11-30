import type { QuizItem } from "@/components/spm-quiz-runner";

import type { SpmQuestion } from "./spm-data";
import type { Paper2SectionQuestion } from "./spm-physics-2024";

export const ADDMATHS_2024_K1_QUESTIONS: SpmQuestion[] = [
  {
    id: "addm-2024-k1-1",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q1 [2m]",
    question: {
      en: "Diagram 1 shows a straight line graph (Y-intercept 4, negative gradient) obtained when y = 4x² − 5 is reduced to linear form Y = mX + C. Express X and Y in terms of x and/or y.",
      ms: "Rajah 1 menunjukkan graf garis lurus (pintasan-Y = 4, kecerunan negatif) apabila y = 4x² − 5 ditukarkan kepada bentuk linear Y = mX + C. Ungkapkan X dan Y dalam sebutan x dan/atau y.",
    },
    options: [
      { id: "a", text: { en: "Y = y/x², X = 1/x²", ms: "Y = y/x², X = 1/x²" }, correct: true },
      { id: "b", text: { en: "Y = y, X = x²", ms: "Y = y, X = x²" }, correct: false },
      { id: "c", text: { en: "Y = x²/y, X = 1/x", ms: "Y = x²/y, X = 1/x" }, correct: false },
      { id: "d", text: { en: "Y = y/x, X = x", ms: "Y = y/x, X = x" }, correct: false },
    ],
    explanation: {
      en: "Divide y = 4x² − 5 by x²: y/x² = −5(1/x²) + 4. Since vertical intercept C = +4 and gradient m = −5 < 0, Y = y/x² and X = 1/x².",
      ms: "Bahagikan y = 4x² − 5 dengan x²: y/x² = −5(1/x²) + 4. Maka Y = y/x² dan X = 1/x².",
    },
  },
  {
    id: "addm-2024-k1-2",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q2 [3m]",
    question: {
      en: "In Diagram 2, set A = {−1, 2, 3, 5} maps to {−5, 10, 15, 25} inside set B = {−5, 10, 15, 20, 25}. Given g(x) = 3 − x as ordered pairs {(−2, 5), (4, p − 10), (p, −6)}, state the range of Diagram 2 and find p.",
      ms: "Dalam Rajah 2, set A = {−1, 2, 3, 5} memeta kepada {−5, 10, 15, 25} dalam set B. Diberi g(x) = 3 − x sebagai {(−2, 5), (4, p − 10), (p, −6)}, nyatakan julat dan cari nilai p.",
    },
    options: [
      { id: "a", text: { en: "Range = {−5, 10, 15, 25}, p = 9", ms: "Julat = {−5, 10, 15, 25}, p = 9" }, correct: true },
      { id: "b", text: { en: "Range = {−5, 10, 15, 20, 25}, p = 9", ms: "Julat = {−5, 10, 15, 20, 25}, p = 9" }, correct: false },
      { id: "c", text: { en: "Range = {−5, 10, 15, 25}, p = −9", ms: "Julat = {−5, 10, 15, 25}, p = −9" }, correct: false },
      { id: "d", text: { en: "Range = {−1, 2, 3, 5}, p = 11", ms: "Julat = {−1, 2, 3, 5}, p = 11" }, correct: false },
    ],
    explanation: {
      en: "Range is the set of mapped images {−5, 10, 15, 25} (excluding 20). Using g(4) = 3 − 4 = −1 = p − 10 → p = 9 (also 3 − p = −6 → p = 9).",
      ms: "Julat ialah {−5, 10, 15, 25}. Menggunakan g(4) = 3 − 4 = −1 = p − 10 → p = 9.",
    },
  },
  {
    id: "addm-2024-k1-3",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q3 [7m]",
    question: {
      en: "On a square grid, vector a moves (2 right, 2 up) and CD moves (5 right, 5 up). Also C divides AB (from A(5,8) to B(−1,−1)) in ratio AC : CB = 2 : 1, and P(4,5), Q(2,1). Express CD in terms of a, find C, and find the perpendicular line to PQ through P.",
      ms: "Pada grid, vektor a bergerak (2 kanan, 2 atas) dan CD (5 kanan, 5 atas). Titik C membahagi AB (A(5,8), B(−1,−1)) dengan nisbah AC : CB = 2 : 1, serta P(4,5), Q(2,1). Cari CD dalam sebutan a, koordinat C, dan garis berserenjang PQ melalui P.",
    },
    options: [
      { id: "a", text: { en: "CD = (5/2)a, C(1, 2), y = −½x + 7", ms: "CD = (5/2)a, C(1, 2), y = −½x + 7" }, correct: true },
      { id: "b", text: { en: "CD = 2a, C(3, 5), y = 2x − 3", ms: "CD = 2a, C(3, 5), y = 2x − 3" }, correct: false },
      { id: "c", text: { en: "CD = (5/2)a, C(2, 1), y = −½x + 6", ms: "CD = (5/2)a, C(2, 1), y = −½x + 6" }, correct: false },
      { id: "d", text: { en: "CD = 3a, C(1, 2), y = −2x + 13", ms: "CD = 3a, C(1, 2), y = −2x + 13" }, correct: false },
    ],
    explanation: {
      en: "CD = a + a + ½a = (5/2)a. Section formula: C = ((2(−1)+5)/3, (2(−1)+8)/3) = (1, 2). m_PQ = (5−1)/(4−2) = 2 → m⊥ = −½ → y − 5 = −½(x − 4) → y = −½x + 7.",
      ms: "CD = 5/2 a. C = ((2(−1)+5)/3, (2(−1)+8)/3) = (1, 2). m_PQ = 2 → kecerunan serenjang = −½ → y = −½x + 7.",
    },
  },
  {
    id: "addm-2024-k1-4",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q4 [2m]",
    question: {
      en: "Diagram 5 shows a circle of centre O and radius r (j in BM) with arc AB subtending θ radians. Which step correctly derives s = rθ?",
      ms: "Rajah 5 menunjukkan bulatan berjejari j dan lengkok AB mencangkum sudut θ rad di pusat O. Langkah manakah menerbitkan s = jθ dengan betul?",
    },
    options: [
      { id: "a", text: { en: "s / (2πr) = θ / (2π) ⇒ s = (θ / 2π) × 2πr = rθ", ms: "s / (2πj) = θ / (2π) ⇒ s = (θ / 2π) × 2πj = jθ" }, correct: true },
      { id: "b", text: { en: "s / (πr²) = θ / 360 ⇒ s = rθ", ms: "s / (πj²) = θ / 360 ⇒ s = jθ" }, correct: false },
      { id: "c", text: { en: "2πr / s = θ / π ⇒ s = 2rθ", ms: "2πj / s = θ / π ⇒ s = 2jθ" }, correct: false },
      { id: "d", text: { en: "s / r = π / θ ⇒ s = rθ", ms: "s / j = π / θ ⇒ s = jθ" }, correct: false },
    ],
    explanation: {
      en: "Ratio of arc length to circumference equals angle ratio: s / (2πr) = θ / (2π), giving s = rθ.",
      ms: "Nisbah panjang lengkok kepada lilitan = sudut dicangkum kepada 2π rad: s / (2πj) = θ / (2π) ⇒ s = jθ.",
    },
  },
  {
    id: "addm-2024-k1-5",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q5 [3m]",
    question: {
      en: "Given log_m p = x and log_n p = y, express log_(m/n) p in terms of x and y.",
      ms: "Diberi bahawa log_m p = x dan log_n p = y, ungkapkan log_(m/n) p dalam sebutan x dan y.",
    },
    options: [
      { id: "a", text: { en: "x / y", ms: "x / y" }, correct: false },
      { id: "b", text: { en: "(x + y) / xy", ms: "(x + y) / xy" }, correct: false },
      { id: "c", text: { en: "xy / (y − x)", ms: "xy / (y − x)" }, correct: true },
      { id: "d", text: { en: "xy / (x − y)", ms: "xy / (x − y)" }, correct: false },
    ],
    explanation: {
      en: "log_(m/n) p = 1 / log_p(m/n) = 1 / (log_p m − log_p n) = 1 / (1/x − 1/y) = 1 / ((y−x)/xy) = xy / (y − x).",
      ms: "log_(m/n) p = 1 / (log_p m − log_p n) = 1 / (1/x − 1/y) = xy / (y − x).",
    },
  },
  {
    id: "addm-2024-k1-6",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q6 [5m]",
    question: {
      en: "Solve the simultaneous equations:\n2x + 3y − 2z = −6\n−3x + y + 4z = −7\n−4x − 5y − 6z = 4",
      ms: "Selesaikan persamaan serentak:\n2x + 3y − 2z = −6\n−3x + y + 4z = −7\n−4x − 5y − 6z = 4",
    },
    options: [
      { id: "a", text: { en: "x = 2, y = −3, z = ½", ms: "x = 2, y = −3, z = ½" }, correct: true },
      { id: "b", text: { en: "x = −2, y = 3, z = ½", ms: "x = −2, y = 3, z = ½" }, correct: false },
      { id: "c", text: { en: "x = 2, y = 3, z = −½", ms: "x = 2, y = 3, z = −½" }, correct: false },
      { id: "d", text: { en: "x = 1, y = −3, z = 2", ms: "x = 1, y = −3, z = 2" }, correct: false },
    ],
    explanation: {
      en: "Eliminating z between Eq(1)×2 + Eq(2) gives x + 7y = −19; Eq(1)×3 − Eq(3) gives 5x + 7y = −11. Solving gives x = 2, y = −3, z = 1/2.",
      ms: "Penghapusan z menghasilkan x + 7y = −19 dan 5x + 7y = −11. Seterusnya x = 2, y = −3, z = 1/2.",
    },
  },
  {
    id: "addm-2024-k1-7",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q7 [8m]",
    question: {
      en: "(a) For sequence 4, 8, 16, find Tₙ. (b) In an AP, T₂ = 5p − 10 and T₁₀ = 7a; express a in terms of p. (c) An n-sided polygon has interior angles forming an AP where largest = 5a (smallest = a); express a in terms of n.",
      ms: "(a) Bagi jujukan 4, 8, 16, cari Tₙ. (b) Dalam JA, T₂ = 5p − 10 dan T₁₀ = 7a; ungkapkan a dalam sebutan p. (c) Sudut pedalaman poligon n sisi membentuk JA dengan sudut terbesar 5a dan terkecil a; ungkapkan a dalam sebutan n.",
    },
    options: [
      { id: "a", text: { en: "Tₙ = 2ⁿ⁺¹, a = −6 + 3p, a = (n − 2) × 60° / n", ms: "Tₙ = 2ⁿ⁺¹, a = −6 + 3p, a = (n − 2) × 60° / n" }, correct: true },
      { id: "b", text: { en: "Tₙ = 4ⁿ, a = 6 − 3p, a = (n − 2) × 180° / n", ms: "Tₙ = 4ⁿ, a = 6 − 3p, a = (n − 2) × 180° / n" }, correct: false },
      { id: "c", text: { en: "Tₙ = 2ⁿ, a = 3p − 2, a = (n − 2) × 30° / n", ms: "Tₙ = 2ⁿ, a = 3p − 2, a = (n − 2) × 30° / n" }, correct: false },
      { id: "d", text: { en: "Tₙ = 2ⁿ⁺¹, a = 5p − 10, a = 60° / n", ms: "Tₙ = 2ⁿ⁺¹, a = 5p − 10, a = 60° / n" }, correct: false },
    ],
    explanation: {
      en: "(a) GP r = 2 → Tₙ = 4(2)ⁿ⁻¹ = 2ⁿ⁺¹. (b) d = 5p−10−a; a+9d = 7a → a = −6+3p. (c) (n/2)(a+5a) = (n−2)180° → 3an = (n−2)180° → a = (n−2)×60°/n.",
      ms: "(a) JG r = 2 → Tₙ = 2ⁿ⁺¹. (b) a + 9(5p−10−a) = 7a → a = −6 + 3p. (c) 3an = (n−2)×180° → a = (n−2)×60°/n.",
    },
  },
  {
    id: "addm-2024-k1-8",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q8 [5m]",
    question: {
      en: "Given sin A = p/2 and sin(A + B) − sin(A − B) = 2p, where A and B are acute angles, express cos A and sin B in terms of p.",
      ms: "Diberi bahawa sin A = p/2 dan sin(A + B) − sin(A − B) = 2p, dengan keadaan A dan B sudut tirus. Ungkapkan kos A dan sin B dalam sebutan p.",
    },
    options: [
      { id: "a", text: { en: "cos A = √(4 − p²) / 2, sin B = 2p / √(4 − p²)", ms: "kos A = √(4 − p²) / 2, sin B = 2p / √(4 − p²)" }, correct: true },
      { id: "b", text: { en: "cos A = √(4 + p²) / 2, sin B = p / √(4 − p²)", ms: "kos A = √(4 + p²) / 2, sin B = p / √(4 − p²)" }, correct: false },
      { id: "c", text: { en: "cos A = √(2 − p²) / 2, sin B = 2p / √(2 − p²)", ms: "kos A = √(2 − p²) / 2, sin B = 2p / √(2 − p²)" }, correct: false },
      { id: "d", text: { en: "cos A = 2 / √(4 − p²), sin B = √(4 − p²) / 2p", ms: "kos A = 2 / √(4 − p²), sin B = √(4 − p²) / 2p" }, correct: false },
    ],
    explanation: {
      en: "By Pythagoras: cos A = √(4 − p²)/2. Expanding sin(A+B) − sin(A−B) = 2 cos A sin B = 2p → √(4−p²) sin B = 2p → sin B = 2p / √(4 − p²).",
      ms: "Teorem Pythagoras: kos A = √(4 − p²)/2. Kembangan memberi 2 kos A sin B = 2p → sin B = 2p / √(4 − p²).",
    },
  },
  {
    id: "addm-2024-k1-9",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q9 [9m]",
    question: {
      en: "(a) Rectangle ABCD has length (5x − 1) cm and width 2x cm; x increases from 3 to (3 + p). Find δA. (b) Rectangle P has perimeter 54 m (sides x, x−1) and trapezium Q has parallel sides 3y, 5y and height (38 − 8y). Find y for max Q, and which lot takes more grass?",
      ms: "(a) Luas segiempat tepat ABCD (5x − 1) oleh 2x apabila x berubah daripada 3 ke (3 + p). Cari δA. (b) Lot P berperimeter 54 m; Lot Q (trapezium sisi 3y, 5y, tinggi 38 − 8y). Cari y bagi luas Q maksimum dan tentukan lot dengan rumput terbanyak.",
    },
    options: [
      { id: "a", text: { en: "δA = 58p, y = 2.375 m, Lot P (182 m² > 180.5 m²)", ms: "δA = 58p, y = 2.375 m, Lot P (182 m² > 180.5 m²)" }, correct: true },
      { id: "b", text: { en: "δA = 56p, y = 2.5 m, Lot Q (190 m² > 182 m²)", ms: "δA = 56p, y = 2.5 m, Lot Q (190 m² > 182 m²)" }, correct: false },
      { id: "c", text: { en: "δA = 58p, y = 4.75 m, Lot P (182 m² > 180 m²)", ms: "δA = 58p, y = 4.75 m, Lot P (182 m² > 180 m²)" }, correct: false },
      { id: "d", text: { en: "δA = 28p, y = 2.375 m, Lot Q (185 m² > 182 m²)", ms: "δA = 28p, y = 2.375 m, Lot Q (185 m² > 182 m²)" }, correct: false },
    ],
    explanation: {
      en: "(a) A = 10x² − 2x, dA/dx = 20x − 2; at x = 3, δA ≈ 58p. (b) Area Q = 152y − 32y² → dA/dy = 152 − 64y = 0 → y = 2.375 m → Area Q = 180.5 m². Lot P: 2(2x−1)=54 → x=14 → Area P = 13×14 = 182 m² (1.5 m² more than Q).",
      ms: "(a) dA/dx = 20(3)−2 = 58 → δA = 58p. (b) Luas Q maksimum pada y = 2.375 m ialah 180.5 m². Luas Lot P (x=14) ialah 182 m² → Lot P paling banyak.",
    },
  },
  {
    id: "addm-2024-k1-10",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q10 [6m]",
    question: {
      en: "(a) Given d/dx [1/(x² + 1)] = g(x), find ∫ [3g(x) + 1] dx. (b) For graph x = f(y), total shaded area (from y = 0 to h, h to k below axis, k to m) is 9/2 and ∫₀ʰ f(y)dy = ∫ₖᵐ f(y)dy = 3/2. Find ∫₀ᵏ f(y)dy and ∫ₕᵏ x dy + ∫ₖᵐ (5/4)f(y) dy.",
      ms: "(a) Diberi d/dx [1/(x² + 1)] = g(x), cari ∫ [3g(x) + 1] dx. (b) Diberi luas berlorek 9/2 dan ∫₀ʰ f(y)dy = ∫ₖᵐ f(y)dy = 3/2. Cari ∫₀ᵏ f(y)dy dan ∫ₕᵏ x dy + ∫ₖᵐ (5/4)f(y) dy.",
    },
    options: [
      { id: "a", text: { en: "3/(x² + 1) + x + c; 0; 3/8", ms: "3/(x² + 1) + x + c; 0; 3/8" }, correct: true },
      { id: "b", text: { en: "3/(x² + 1) + x + c; 3; 15/8", ms: "3/(x² + 1) + x + c; 3; 15/8" }, correct: false },
      { id: "c", text: { en: "1/(x² + 1) + 3x + c; 0; 27/8", ms: "1/(x² + 1) + 3x + c; 0; 27/8" }, correct: false },
      { id: "d", text: { en: "3/(x² + 1) + c; −3/2; 3/4", ms: "3/(x² + 1) + c; −3/2; 3/4" }, correct: false },
    ],
    explanation: {
      en: "(a) 3/(x²+1) + x + c. (b) |∫ₕᵏ f(y)dy| = 9/2 − 3/2 − 3/2 = 3/2, and since it lies on the negative x side, ∫ₕᵏ f(y)dy = −3/2. Thus ∫₀ᵏ = 3/2 − 3/2 = 0; second integral = −3/2 + (5/4)(3/2) = 3/8.",
      ms: "(a) 3/(x²+1) + x + c. (b) ∫ₕᵏ f(y)dy = −3/2 (sebelah kiri paksi-y). Maka ∫₀ᵏ = 0, dan −3/2 + 15/8 = 3/8.",
    },
  },
  {
    id: "addm-2024-k1-11",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q11 [8m]",
    question: {
      en: "(a) Connecting (n + 1) points on a circle gives 4n straight lines; find the total number of polygons possible on the (n) points? (b) 10 boys are placed in 5 bunk beds (5 top, 5 bottom); A and B are twins. Find arrangements with: (i) no restriction, (ii) boys > 50 kg (B, E, G, H) on bottom beds AND twins A, B sharing the same bunk bed.",
      ms: "(a) (n + 1) titik pada lilitan bulatan disambungkan membentuk 4n garis lurus. Cari jumlah bilangan poligon (mengikut Skema ⁿC₃+...+ⁿCₙ). (b) 10 murid di 5 katil dua tingkat (A & B kembar). Cari susunan jika: (i) tiada syarat, (ii) berat > 50 kg di katil bawah dan kembar di katil dua tingkat sama.",
    },
    options: [
      { id: "a", text: { en: "99 polygons (n = 7); (i) 3,628,800; (ii) 2,880", ms: "99 poligon (n = 7); (i) 3,628,800; (ii) 2,880" }, correct: true },
      { id: "b", text: { en: "219 polygons (n = 8); (i) 3,628,800; (ii) 5,760", ms: "219 poligon (n = 8); (i) 3,628,800; (ii) 5,760" }, correct: false },
      { id: "c", text: { en: "99 polygons (n = 7); (i) 120; (ii) 720", ms: "99 poligon (n = 7); (i) 120; (ii) 720" }, correct: false },
      { id: "d", text: { en: "35 polygons (n = 7); (i) 3,628,800; (ii) 1,440", ms: "35 poligon (n = 7); (i) 3,628,800; (ii) 1,440" }, correct: false },
    ],
    explanation: {
      en: "(a) ⁿ⁺¹C₂ = 4n → n(n+1)/2 = 4n → n = 7; ⁷C₃+⁷C₄+⁷C₅+⁷C₆+⁷C₇ = 35+35+21+7+1 = 99 (per Skema). (b)(i) 10! = 3,628,800. (ii) Twin B (>50 kg) takes bottom bed & Twin A takes top bed of the same bunk: 1×1 × ⁴P₃ × ⁵P₅ = 24 × 120 = 2,880.",
      ms: "(a) ⁿ⁺¹C₂ = 4n → n = 7; jumlah = 99. (b)(i) 10! = 3,628,800. (ii) ¹P₁ × ¹P₁ × ⁴P₃ × ⁵P₅ = 2,880.",
    },
  },
  {
    id: "addm-2024-k1-12",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q12 [6m]",
    question: {
      en: "Six letter cards [C][E][R][D][I][K] are drawn with replacement. (a) Find the expected number of consonant cards in 120 trials. (b) Find the probability that consonants outnumber vowels in 5 trials.",
      ms: "Enam kad huruf [C][E][R][D][I][K] dipilih dengan pengembalian. (a) Cari nilai jangkaan kad huruf konsonan dalam 120 percubaan. (b) Cari kebarangkalian bilangan konsonan melebihi vokal dalam 5 percubaan.",
    },
    options: [
      { id: "a", text: { en: "(a) 80, (b) 0.7901", ms: "(a) 80, (b) 0.7901" }, correct: true },
      { id: "b", text: { en: "(a) 40, (b) 0.2099", ms: "(a) 40, (b) 0.2099" }, correct: false },
      { id: "c", text: { en: "(a) 80, (b) 0.3292", ms: "(a) 80, (b) 0.3292" }, correct: false },
      { id: "d", text: { en: "(a) 60, (b) 0.6584", ms: "(a) 60, (b) 0.6584" }, correct: false },
    ],
    explanation: {
      en: "Consonants (C,R,D,K) = 4/6 = 2/3. (a) E(X) = 120 × (2/3) = 80. (b) P(X > 2) = P(X=3) + P(X=4) + P(X=5) = 0.3292 + 0.3292 + 0.1317 = 0.7901.",
      ms: "p = 4/6 = 2/3. (a) Jangkaan = 120(2/3) = 80. (b) P(X > 2) = P(3) + P(4) + P(5) = 0.7901.",
    },
  },
  {
    id: "addm-2024-k1-13",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q13 [8m]",
    question: {
      en: "Diagram 10 shows P(4h, 2h), Q(0, −h), and R(−8, −31/5). Given PQ is a unit vector, find vector PQ in terms of h, the value of h, and the collinearity relation between PQ and QR.",
      ms: "Rajah 10 menunjukkan P(4h, 2h), Q(0, −h), dan R(−8, −31/5). Diberi PQ ialah vektor unit, cari vektor PQ dalam sebutan h, nilai h, dan hubungan segaris antara PQ dan QR.",
    },
    options: [
      { id: "a", text: { en: "PQ = −4hi − 3hj, h = 1/5, PQ = (1/10)QR", ms: "PQ = −4hi − 3hj, h = 1/5, PQ = (1/10)QR" }, correct: true },
      { id: "b", text: { en: "PQ = 4hi + hj, h = 1/5, PQ = (1/5)QR", ms: "PQ = 4hi + hj, h = 1/5, PQ = (1/5)QR" }, correct: false },
      { id: "c", text: { en: "PQ = −4hi − 3hj, h = 5, PQ = 10 QR", ms: "PQ = −4hi − 3hj, h = 5, PQ = 10 QR" }, correct: false },
      { id: "d", text: { en: "PQ = −4hi − hj, h = 1/5, PQ = (1/8)QR", ms: "PQ = −4hi − hj, h = 1/5, PQ = (1/8)QR" }, correct: false },
    ],
    explanation: {
      en: "PQ = −OP + OQ = −4hi − 3hj. |PQ| = √(16h² + 9h²) = 5h = 1 → h = 1/5 (first quadrant P). QR = −8i − 6j, while PQ = −4/5 i − 3/5 j = (1/10)QR with common point Q.",
      ms: "PQ = −4hi − 3hj. Magnitud 5h = 1 → h = 1/5. QR = −8i − 6j dan PQ = (1/10)QR (titik sepunya Q).",
    },
  },
  {
    id: "addm-2024-k1-14",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q14 [8m]",
    question: {
      en: "In Diagram 11.1, f maps x ↦ x − 2 and gf maps x ↦ x² + 1. State gf(x), determine f⁻¹(x), find g(x), and hence state f⁷⁵(x).",
      ms: "Dalam Rajah 11.1, f memetakan x ↦ x − 2 dan gf memetakan x ↦ x² + 1. Nyatakan gf(x), f⁻¹(x), g(x), dan seterusnya f⁷⁵(x).",
    },
    options: [
      { id: "a", text: { en: "gf(x) = x² + 1, f⁻¹(x) = x + 2, g(x) = x² + 4x + 5, f⁷⁵(x) = x − 150", ms: "gf(x) = x² + 1, f⁻¹(x) = x + 2, g(x) = x² + 4x + 5, f⁷⁵(x) = x − 150" }, correct: true },
      { id: "b", text: { en: "gf(x) = x² + 1, f⁻¹(x) = x + 2, g(x) = x² − 4x + 5, f⁷⁵(x) = x + 150", ms: "gf(x) = x² + 1, f⁻¹(x) = x + 2, g(x) = x² − 4x + 5, f⁷⁵(x) = x + 150" }, correct: false },
      { id: "c", text: { en: "gf(x) = (x − 2)², f⁻¹(x) = x + 2, g(x) = x² + 1, f⁷⁵(x) = x − 75", ms: "gf(x) = (x − 2)², f⁻¹(x) = x + 2, g(x) = x² + 1, f⁷⁵(x) = x − 75" }, correct: false },
      { id: "d", text: { en: "gf(x) = x² + 1, f⁻¹(x) = 2 − x, g(x) = x² + 5, f⁷⁵(x) = x − 150", ms: "gf(x) = x² + 1, f⁻¹(x) = 2 − x, g(x) = x² + 5, f⁷⁵(x) = x − 150" }, correct: false },
    ],
    explanation: {
      en: "gf(x) = x²+1; f⁻¹(x) = x+2; g(x) = gf(f⁻¹(x)) = (x+2)² + 1 = x² + 4x + 5. Since fⁿ(x) = x − 2n, f⁷⁵(x) = x − 150.",
      ms: "f⁻¹(x) = x+2, maka g(x) = (x+2)² + 1 = x² + 4x + 5. Pola fⁿ(x) = x − 2n memberi f⁷⁵(x) = x − 150.",
    },
  },
  {
    id: "addm-2024-k1-15",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q15 [8m]",
    question: {
      en: "(a) Sum of areas of square (side x) and rectangle (x by 2x+10) exceeds 8 m²; find range of x. (b) x² + 3x = −4p has imaginary roots (find range of p), and if its roots are α, β, form the quadratic equation with roots α−β+1 and β−α+1.",
      ms: "(a) Hasil tambah luas segi empat sama (sisi x) dan tepat (x oleh 2x+10) melebihi 8 m²; cari julat x. (b) x² + 3x = −4p mempunyai punca khayalan (cari julat p), dan bentukkan persamaan kuadratik dengan punca α−β+1 dan β−α+1.",
    },
    options: [
      { id: "a", text: { en: "x > 2/3 or x < −4; p > 9/16; x² − 2x + 16p − 8 = 0", ms: "x > 2/3 atau x < −4; p > 9/16; x² − 2x + 16p − 8 = 0" }, correct: true },
      { id: "b", text: { en: "−4 < x < 2/3; p < 9/16; x² + 2x − 16p + 8 = 0", ms: "−4 < x < 2/3; p < 9/16; x² + 2x − 16p + 8 = 0" }, correct: false },
      { id: "c", text: { en: "x > 2/3 or x < −4; p > 16/9; x² − 2x + 8p − 8 = 0", ms: "x > 2/3 atau x < −4; p > 16/9; x² − 2x + 8p − 8 = 0" }, correct: false },
      { id: "d", text: { en: "x > 4 or x < −2/3; p < −9/16; x² − 2x + 16p + 8 = 0", ms: "x > 4 atau x < −2/3; p < −9/16; x² − 2x + 16p + 8 = 0" }, correct: false },
    ],
    explanation: {
      en: "(a) 3x² + 10x − 8 > 0 → (3x−2)(x+4) > 0 → x > 2/3 or x < −4 (per Skema table). (b)(i) 3² − 4(1)(4p) < 0 → p > 9/16. (ii) New SOR = 2, New POR = −(α+β)² + 4αβ + 1 = −9 + 16p + 1 = 16p − 8 → x² − 2x + 16p − 8 = 0.",
      ms: "(a) (3x−2)(x+4) > 0 → x > 2/3, x < −4. (b) b²−4ac < 0 → p > 9/16; HTP baru = 2, HDP baru = 16p − 8 → x² − 2x + 16p − 8 = 0.",
    },
  },
];

export const ADDMATHS_2024_K2_SECTIONS: Paper2SectionQuestion[] = [
  {
    id: "addm-2024-k2-q1",
    section: "A",
    questionNumber: 1,
    totalMarks: 7,
    stem: {
      en: "Sector BAC (centre A, angle 2.8 rad, area 113.4 cm²) and sector COD (centre O). OA = ½ AC and CP = 7.74 cm perpendicular to OD. [π = 3.142]",
      ms: "Sektor BAC (pusat A, sudut 2.8 rad, luas 113.4 cm²) dan sektor COD (pusat O). OA = ½ AC dan CP = 7.74 cm berserenjang OD.",
    },
    parts: [
      { label: "1(a)(i)", prompt: { en: "Find the length of AC in cm.", ms: "Cari panjang AC dalam cm." }, answer: { en: "½ (AC)²(2.8) = 113.4 → (AC)² = 81 → AC = 9 cm.", ms: "½ (AC)²(2.8) = 113.4 → AC = 9 cm." }, marks: 2 },
      { label: "1(a)(ii)", prompt: { en: "Show that θ = 0.611 rad (3 s.f.).", ms: "Tunjukkan bahawa θ = 0.611 rad (3 angka bererti)." }, answer: { en: "OC = 4.5 + 9 = 13.5 cm; sin θ = 7.74 / 13.5 → θ = 34.98° = 0.6106 rad ≈ 0.611 rad.", ms: "OC = 13.5 cm; sin θ = 7.74/13.5 → θ = 0.611 rad." }, marks: 2 },
      { label: "1(b)", prompt: { en: "Find the perimeter of the whole diagram in cm.", ms: "Cari perimeter bagi seluruh rajah dalam cm." }, answer: { en: "S_CD = 13.5(0.611) = 8.2485 cm; S_BC = 9(2.8) = 25.2 cm; Perimeter = 9 + 25.2 + 8.2485 + 13.5 + 4.5 = 60.4485 cm.", ms: "Perimeter = 9 + 25.2 + 8.2485 + 13.5 + 4.5 = 60.4485 cm." }, marks: 3 },
    ],
  },
  {
    id: "addm-2024-k2-q2",
    section: "A",
    questionNumber: 2,
    totalMarks: 6,
    stem: {
      en: "The quadratic function f(x) = 3x² + 3px + p has a minimum value of −1.",
      ms: "Fungsi kuadratik f(x) = 3x² + 3px + p mempunyai nilai minimum −1.",
    },
    parts: [
      { label: "2(a)", prompt: { en: "Using completing the square, find the values of p.", ms: "Menggunakan penyempurnaan kuasa dua, cari nilai-nilai p." }, answer: { en: "f(x) = 3(x + p/2)² − 3p²/4 + p → −3p²/4 + p = −1 → 3p² − 4p − 4 = 0 → (3p + 2)(p − 2) = 0 → p = −2/3 or p = 2.", ms: "f(x) = 3(x + p/2)² − 3p²/4 + p → p = −2/3, 2." }, marks: 4 },
      { label: "2(b)", prompt: { en: "Sketch the graph of f(x) using the largest value of p (p = 2).", ms: "Lakar graf f(x) menggunakan nilai p terbesar (p = 2)." }, answer: { en: "f(x) = 3(x + 1)² − 1: U-shaped parabola, vertex/min at (−1, −1), y-intercept at (0, 2), x-intercepts at −1 ± √(1/3).", ms: "Graf bentuk-U dengan titik minimum (−1, −1), pintasan-y pada (0, 2), paksi simetri x = −1." }, marks: 2 },
    ],
  },
  {
    id: "addm-2024-k2-q3",
    section: "A",
    questionNumber: 3,
    totalMarks: 6,
    stem: {
      en: "Indices and surds proof/rationalisation.",
      ms: "Pembuktian indeks dan peniskalaan surd.",
    },
    parts: [
      { label: "3(a)", prompt: { en: "Given p^(x−2) · q^(x+2) = (pq)^(2x), show that (q/p)² = (pq)^x.", ms: "Diberi p^(x−2) · q^(x+2) = (pq)^(2x), tunjukkan (q/p)² = (pq)^x." }, answer: { en: "(pq)^x · (q/p)² = (pq)^(2x) ⇒ (q/p)² = (pq)^(2x−x) = (pq)^x (Shown).", ms: "(pq)^x (q/p)² = (pq)^(2x) ⇒ (q/p)² = (pq)^x (Ditunjukkan)." }, marks: 3 },
      { label: "3(b)", prompt: { en: "Express k / (4 − √7) + √28 in the form p + q√7 in terms of k.", ms: "Ungkapkan k / (4 − √7) + √28 dalam bentuk p + q√7 dalam sebutan k." }, answer: { en: "Multiply by (4 + √7)/(4 + √7) and simplify √28 = 2√7: p = 4k/9, q = (18 + k)/9.", ms: "p = 4k/9, q = (18 + k)/9." }, marks: 3 },
    ],
  },
  {
    id: "addm-2024-k2-q4",
    section: "A",
    questionNumber: 4,
    totalMarks: 8,
    stem: {
      en: "Triangle ABC with CB = 6u, CA = 5v, AR = (2/5)AB, AR ∥ PQ, and u = 5i, v = i + 4j.",
      ms: "Segi tiga ABC dengan CB = 6u, CA = 5v, AR = (2/5)AB, AR ∥ PQ, u = 5i, v = i + 4j.",
    },
    parts: [
      { label: "4(a)", prompt: { en: "Express AB and CR in terms of u and v.", ms: "Ungkapkan AB dan CR dalam sebutan u dan v." }, answer: { en: "AB = −5v + 6u; CR = 3v + (12/5)u.", ms: "AB = −5v + 6u; CR = 3v + 12/5 u." }, marks: 3 },
      { label: "4(b)(i)-(ii)", prompt: { en: "Find |CR|, and find the shortest distance from A to CR if Area ΔCPQ = 40/3 and CQ:QR = 1:2.", ms: "Cari |CR| dan jarak terdekat dari A ke garis CR jika luas ΔCPQ = 40/3 dan CQ:QR = 1:2." }, answer: { en: "CR = 15i + 12j → |CR| = 3√41. Area ΔCAR = 3×(40/3) = 40 = ½(3√41)h → h = 80/(3√41) = 4.1646 units.", ms: "|CR| = 3√41. Jarak terdekat = 80√41 / 123 = 4.1646 unit." }, marks: 5 },
    ],
  },
  {
    id: "addm-2024-k2-q5",
    section: "A",
    questionNumber: 5,
    totalMarks: 7,
    stem: {
      en: "A curve has gradient function dy/dx = 4x − 6 and passes through P(1, 4).",
      ms: "Suatu lengkung mempunyai fungsi kecerunan dy/dx = 4x − 6 dan melalui P(1, 4).",
    },
    parts: [
      { label: "5(a)", prompt: { en: "Find the equation of the curve.", ms: "Cari persamaan lengkung itu." }, answer: { en: "y = 2x² − 6x + c; at (1, 4), c = 8 → y = 2x² − 6x + 8.", ms: "y = 2x² − 6x + 8." }, marks: 3 },
      { label: "5(b)", prompt: { en: "The normal at P intersects the curve again at Q. Find the coordinates of Q.", ms: "Normal di P menyilang lengkung lagi pada Q. Cari koordinat Q." }, answer: { en: "m_tan(1) = −2 → m_norm = ½ → y = ½x + 7/2. Equate to curve: 4x² − 13x + 9 = 0 → Q(9/4, 37/8).", ms: "Persamaan normal y = ½x + 7/2 → Q(9/4, 37/8)." }, marks: 4 },
    ],
  },
  {
    id: "addm-2024-k2-q6",
    section: "A",
    questionNumber: 6,
    totalMarks: 6,
    stem: {
      en: "Worker BMI is normally distributed: 44% have x < 25, 12% are obese (x ≥ 30), and 1 out of n workers are underweight (x < 18.5). Find n.",
      ms: "Indeks jisim tubuh pekerja bertabur secara normal: 44% kurang daripada 25, 12% obes (≥ 30), dan 1 daripada n pekerja kurang berat (< 18.5). Cari nilai n.",
    },
    parts: [
      { label: "6", prompt: { en: "Solve for μ, σ, and n.", ms: "Cari nilai μ, σ, dan n." }, answer: { en: "(25−μ)/σ = −0.151 and (30−μ)/σ = 1.175 → σ = 3.7707, μ = 25.5694. P(X < 18.5) = P(Z < −1.875) = 0.0303 = 1/n → n = 33.", ms: "σ = 3.7707, μ = 25.5694, P(Z < −1.875) = 0.0303 → n = 33." }, marks: 6 },
    ],
  },
  {
    id: "addm-2024-k2-q7",
    section: "A",
    questionNumber: 7,
    totalMarks: 10,
    stem: {
      en: "A marble swings back and forth in a symmetrical tube with distances forming a GP: A→C + C→D = 629/4 cm, and D→E = 4913/80 cm. It stops at O in 1 minute (60 s).",
      ms: "Sebiji guli bergerak ulang-alik dalam tiub simetri mengikut janjang geometri: T₁ + T₂ = 629/4 cm dan T₃ = 4913/80 cm, berhenti di O selepas 1 minit.",
    },
    parts: [
      { label: "7", prompt: { en: "Determine whether the marble's average speed exceeds 10 cm s⁻¹.", ms: "Tentukan sama ada laju purata guli melebihi 10 cm s⁻¹ atau tidak." }, answer: { en: "r²/(1+r) = 289/740 → r = 17/20, a = 85 cm. S_∞ = 85/(1 − 17/20) = 566⅔ cm. Avg speed = 566⅔ / 60 = 9.44 cm s⁻¹ < 10 cm s⁻¹ (does not exceed).", ms: "r = 17/20, a = 85, S_∞ = 566⅔ cm, Laju purata = 9.44 cm s⁻¹ < 10 cm s⁻¹ (tidak melebihi)." }, marks: 10 },
    ],
  },
  {
    id: "addm-2024-k2-q8",
    section: "B",
    questionNumber: 8,
    totalMarks: 10,
    stem: {
      en: "Trigonometric double-angle identity, equation solving, and modulus graph.",
      ms: "Pembuktian sudut berganda trigonometri, penyelesaian persamaan dan graf modulus.",
    },
    parts: [
      { label: "8(a)(i)-(ii)", prompt: { en: "Prove cos 2θ = cos²θ − sin²θ and solve 3 cos²θ = 2 + 3 sin²θ for 180° ≤ θ ≤ 360°.", ms: "Buktikan kos 2θ = kos²θ − sin²θ dan selesaikan 3 kos²θ = 2 + 3 sin²θ untuk 180° ≤ θ ≤ 360°." }, answer: { en: "cos 2θ = cos(θ+θ) = cos²θ − sin²θ. Next, 3 cos 2θ = 2 → cos 2θ = 2/3 → θ = 204.10°, 335.91°.", ms: "kos 2θ = 2/3 → θ = 204.10°, 335.91°." }, marks: 5 },
      { label: "8(b)(i)-(ii)", prompt: { en: "Sketch y = −|cos²θ − sin²θ| + 4/5 (0 ≤ θ ≤ 2π) and state the range of h for 8 solutions of y = h.", ms: "Lakar graf y = −|kos 2θ| + 4/5 (0 ≤ θ ≤ 2π) dan nyatakan julat h untuk 8 penyelesaian.", }, answer: { en: "Inverted M-like arches peaking at 4/5 (at π/4, 3π/4, 5π/4, 7π/4) and dipping to −1/5. 8 solutions when −1/5 < h < 4/5.", ms: "Graf y = −|kos 2θ| + 4/5 bersentuhan maksimum 4/5 dan minimum −1/5. 8 penyelesaian apabila −1/5 < h < 4/5." }, marks: 5 },
    ],
  },
  {
    id: "addm-2024-k2-q9",
    section: "B",
    questionNumber: 9,
    totalMarks: 10,
    stem: {
      en: "Experimental values: x = 1, 2, 3, 4, 5, 6 and y = 0.28, 0.32, 0.39, 0.49, 0.61, 1, related by y = a / (b − x).",
      ms: "Jadual eksperimen x = 1..6 dan y = 0.28, 0.32, 0.39, 0.49, 0.61, 1 dengan persamaan y = a / (b − x).",
    },
    parts: [
      { label: "9(a)-(b)", prompt: { en: "Compute 1/y and plot 1/y against x with line of best fit.", ms: "Lengkapkan nilai 1/y dan plot 1/y melawan x dengan garis lurus penyuaian terbaik." }, answer: { en: "1/y values: 3.57, 3.13, 2.56, 2.04, 1.64, 1.00. Line slopes downward with Y-intercept ≈ 4.10.", ms: "1/y: 3.57, 3.13, 2.56, 2.04, 1.64, 1.00." }, marks: 4 },
      { label: "9(c)(i)-(ii)", prompt: { en: "From the graph, find y when x = 4.5, and find constants a and b.", ms: "Daripada graf, cari y apabila x = 4.5, serta nilai a dan b." }, answer: { en: "At x = 4.5, 1/y ≈ 1.825 → y = 0.5479. Linear form: 1/y = (−1/a)x + b/a → gradient m = −½ → a = 2; b/a = 4.10 → b = 8.20.", ms: "y = 0.5479; m = −½ → a = 2; pintasan 4.10 → b = 8.20." }, marks: 6 },
    ],
  },
  {
    id: "addm-2024-k2-q10",
    section: "B",
    questionNumber: 10,
    totalMarks: 10,
    stem: {
      en: "Curve y = px³ has a tangent at A(1, p) intersecting the y-axis at B(0, −4).",
      ms: "Lengkung y = px³ mempunyai tangen di A(1, p) yang menyilang paksi-y pada B(0, −4).",
    },
    parts: [
      { label: "10(a)", prompt: { en: "Calculate the value of p.", ms: "Hitung nilai p." }, answer: { en: "3p(1)² = (−4 − p)/(0 − 1) → 3p = 4 + p → 2p = 4 → p = 2.", ms: "3p = 4 + p → p = 2." }, marks: 4 },
      { label: "10(b)-(c)", prompt: { en: "Find the shaded area between curve, tangent AB, and y-axis, and the 90° revolution volume about x-axis from x = 0 to 1.", ms: "Hitung luas kawasan berlorek dan isi padu janaan kisaran 90° pada paksi-x dari x = 0 hingga 1." }, answer: { en: "Tangent: y = 6x − 4 (x-int 2/3). Shaded area = ∫₀¹ 2x³dx − 1/3 + 4/3 = 3/2. Volume = ¼π ∫₀¹ (2x³)²dx = ¼π(4/7) = (1/7)π units³.", ms: "Luas berlorek = 3/2 unit²; Isi padu (¼ kisaran) = 1/7 π unit³." }, marks: 6 },
    ],
  },
  {
    id: "addm-2024-k2-q11",
    section: "B",
    questionNumber: 11,
    totalMarks: 10,
    stem: {
      en: "Triangle P(1, 1), Q(−1, 4), and R with gradients PQ = −3m, QR = m, PR = 3m.",
      ms: "Segi tiga P(1, 1), Q(−1, 4) dan R dengan kecerunan PQ = −3m, QR = m, PR = 3m.",
    },
    parts: [
      { label: "11(a)-(b)", prompt: { en: "Show that m = ½ and find the coordinates of R.", ms: "Tunjukkan m = ½ dan cari koordinat R." }, answer: { en: "(4−1)/(−1−1) = −3/2 = −3m → m = ½. Solving QR (2y = 9+x) and PR (3x−1 = 2y) gives R(5, 7).", ms: "m = ½; R(5, 7)." }, marks: 5 },
      { label: "11(c)(i)-(ii)", prompt: { en: "Find area of ΔPQR and locus of U where RU = (5/2)QU.", ms: "Cari luas ΔPQR dan persamaan lokus U jika RU = (5/2)QU." }, answer: { en: "Area = ½|2 − 26| = 12 units². Squaring RU² = (25/4)QU² simplifies to 7x² + 7y² + 30x − 48y + 43 = 0.", ms: "Luas = 12 unit²; Lokus U: 7x² + 7y² + 30x − 48y + 43 = 0." }, marks: 5 },
    ],
  },
  {
    id: "addm-2024-k2-q12",
    section: "C",
    questionNumber: 12,
    totalMarks: 10,
    stem: {
      en: "Triangular cardboard ΔMFH placed inside cuboid (12 cm × 9 cm × 5 cm) with M midpoint of AB.",
      ms: "Kadbod segi tiga MFH diletakkan dalam kuboid (12 cm × 9 cm × 5 cm) dengan M titik tengah AB.",
    },
    parts: [
      { label: "12(a)", prompt: { en: "Derive the cosine rule for side MH (f).", ms: "Terbitkan petua kosinus bagi sisi MH (f)." }, answer: { en: "f² = t² + (m−x)² and h² = t² + x², x = h cos∠F → f² = h² + m² − 2mh cos∠F.", ms: "f² = h² + m² − 2mh kos∠F." }, marks: 3 },
      { label: "12(b)(i)-(ii)", prompt: { en: "Find ∠MFH; then for ambiguous triangle ΔM'F'H', sketch it, find ∠F'M'H', and calculate its area.", ms: "Cari ∠MFH; bagi ΔM'F'H' kes berambiguiti, lakar, cari ∠F'M'H' dan hitungkan luasnya." }, answer: { en: "FM = 7.8102, FH = 15, HM = √142 = 11.9164 → ∠MFH = 52.08°. Obtuse ∠F' = 180° − 52.08° = 127.92°, ∠H = 31.13°, ∠F'M'H' = 20.95°, Area = 16.6386 cm².", ms: "∠MFH = 52.08°; ∠F' = 127.92°, ∠F'M'H' = 20.95°, Luas = 16.6386 cm²." }, marks: 7 },
    ],
  },
  {
    id: "addm-2024-k2-q13",
    section: "C",
    questionNumber: 13,
    totalMarks: 10,
    stem: {
      en: "Mus sells x packets of crisp P (cost RM4, sell RM10) and y packets of crisp Q (cost RM2.50, sell RM7), budget RM125, graph line y ≥ 20 − x, and x < (3/2)y.",
      ms: "Mus menjual x bungkus P (kos RM4, jual RM10) dan y bungkus Q (kos RM2.50, jual RM7) dengan modal RM125, y ≥ 20 − x, dan x < (3/2)y.",
    },
    parts: [
      { label: "13(a)-(c)", prompt: { en: "Write all three inequalities and label region R.", ms: "Tulis ketiga-tiga ketaksamaan dan label rantau R." }, answer: { en: "4x + 2.5y ≤ 125; y ≥ 20 − x; y > (2/3)x (dashed boundary).", ms: "4x + 2.5y ≤ 125; y ≥ 20 − x; y > 2/3 x." }, marks: 5 },
      { label: "13(d)(i)-(ii)", prompt: { en: "Find max P if y = 12; maximize P = 6x + 4.5y and check if 50% saving minus RM40 wage shows selling prices are suitable.", ms: "Cari maks P jika y = 12; tentukan sama ada baki selepas simpanan 50% dan upah RM40 menjadikan harga jualan sesuai.", }, answer: { en: "17 packets. Optimal point (0, 50) → Max Profit = RM225 → 50% savings = RM112.50 → balance = RM72.50 remaining → Yes, suitable.", ms: "17 bungkus. Untung maks (0, 50) = RM225; Baki = RM112.50 − RM40 = RM72.50 → Ya, sesuai." }, marks: 5 },
    ],
  },
  {
    id: "addm-2024-k2-q14",
    section: "C",
    questionNumber: 14,
    totalMarks: 10,
    stem: {
      en: "Particle P has velocity v = 3t² + 4t − 15 (passing fixed point A towards B), and particle Q has v = 2t² − 7t + 6.",
      ms: "Zarah P bergerak dengan v = 3t² + 4t − 15 (melalui A ke arah B) dan zarah Q dengan v = 2t² − 7t + 6.",
    },
    parts: [
      { label: "14(a)-(b)", prompt: { en: "State whether A is left or right of B, and find acceleration at t = 1.3 s.", ms: "Tentukan kedudukan A relatif kepada B, dan cari pecutan pada t = 1.3 s." }, answer: { en: "At t = 0, v = −15 m/s (moving left towards B → A is to the right of B). a = 6t + 4 → a(1.3) = 11.8 m s⁻².", ms: "A di kanan B (v(0) = −15). a = 11.8 m s⁻²." }, marks: 3 },
      { label: "14(c)-(d)", prompt: { en: "Will P reach B (15 m away)? And find time interval when both move left.", ms: "Adakah P akan melalui titik B (jarak 15 m)? Dan cari julat masa kedua-dua zarah bergerak ke kiri." }, answer: { en: "Max displacement at t = 5/3: s = −14 22/27 m (less than 15 m → does NOT pass B). Both move left (v < 0): 3/2 < t < 5/3.", ms: "s_maks = −14 22/27 m (< 15 m, tidak melalui B). Julat masa: 3/2 < t < 5/3." }, marks: 7 },
    ],
  },
  {
    id: "addm-2024-k2-q15",
    section: "C",
    questionNumber: 15,
    totalMarks: 10,
    stem: {
      en: "Biscuit ingredients Table 4 (2023 based on 2022): A(x → 2.10, I=130, weight n), B(2.00 → 2.40, I=y, weight m+n), C(0.90 → 1.44, I=160, weight m/3), D(1.20 → z, I=150, weight 2n).",
      ms: "Jadual 4 bahan biskut (2023 berasaskan 2022) bagi A, B, C, D.",
    },
    parts: [
      { label: "15(a)", prompt: { en: "Find x, y, and z.", ms: "Cari nilai x, y dan z." }, answer: { en: "x = (2.10×100)/130 = RM1.62; y = (2.40/2.00)×100 = 120; z = (150×1.20)/100 = RM1.80.", ms: "x = 1.62, y = 120, z = 1.80." }, marks: 3 },
      { label: "15(b)(i)-(ii)", prompt: { en: "Given composite index = 135, find ratio A:B. Then check if RM45 covers 200 biscuits in 2025 (2022 cost RM25, +20.25% from 2023 to 2025, plus RM1.50 per 40-biscuit box).", ms: "Dengan indeks gubahan 135, cari nisbah A:B. Tentukan sama ada peruntukan RM45 mencukupi pada tahun 2025." }, answer: { en: "m:n = 3:2 → A:B = 2:5. P_2023 = RM33.75; P_2025 = 1.2025×33.75 = RM40.58 + 5 boxes(RM7.50) = RM48.08 > RM45 → Not enough.", ms: "A:B = 2:5. Jumlah kos 2025 = RM40.58 + RM7.50 = RM48.08 > RM45 (tidak mencukupi)." }, marks: 7 },
    ],
  },
];

export function getAddmaths2024K2QuizItems(): QuizItem[] {
  return [
    {
      id: "addm-2024-draw-vector-k1",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2024 K1 • Q3(a)(ii) Drawing [1m]",
      question: {
        en: "Paper 1 Drawing Task (Q3a)(ii): Vector a points 2 units right and 2 units up on a grid. Sketch vector −4a with the correct length (4× opposite diagonal) and arrowhead direction.",
        ms: "Tugas Melukis Kertas 1 (S3a)(ii): Vektor a menuju 2 unit ke kanan dan 2 unit ke atas. Lakarkan vektor −4a dengan panjang 4 kali ganda dan arah anak panah yang bertentangan.",
      },
      options: [{ id: "draw-ok", text: { en: "Drawn & checked", ms: "Dilukis & disemak" }, correct: true }],
      drawingChecklist: [
        { en: "Line length is 4× vector a (spanning 8 units horizontally & 8 units vertically on grid)", ms: "Panjang garis adalah 4× vektor a (8 petak mengufuk dan 8 petak menegak)" },
        { en: "Arrowhead points opposite to a (down-left) and is labelled −4a", ms: "Anak panah menghala bertentangan dengan a (kiri-bawah) dan dilabel −4a" },
      ],
      sampleAnswer: {
        en: "Draw a straight diagonal line spanning 8 grid squares left and 8 grid squares down with the arrowhead pointing down-left, labelled −4a.",
        ms: "Lukis garis lurus menyerong sepanjang 8 petak ke kiri dan 8 petak ke bawah dengan anak panah menghala ke kiri-bawah, dilabel −4a.",
      },
      explanation: {
        en: "Skema Q3(a)(ii): −4a has 4× the magnitude of a and opposite direction (down-left).",
        ms: "Skema S3(a)(ii): Vektor −4a berukuran 4 kali panjang vektor a ke arah bertentangan.",
      },
    },
    {
      id: "addm-2024-draw-inverse-k1",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2024 K1 • Q14(b)(ii) Drawing [1m]",
      question: {
        en: "Paper 1 Drawing Task (Q14b)(ii): Given the upward quadratic curve y = g(x) starting at (0, p), sketch the reflection line y = x and the inverse curve y = g⁻¹(x) starting from (p, 0).",
        ms: "Tugas Melukis Kertas 1 (S14b)(ii): Diberi graf y = g(x) bermula di (0, p), lakarkan garis pantulan y = x dan graf fungsi songsang y = g⁻¹(x) bermula dari (p, 0).",
      },
      options: [{ id: "draw-ok", text: { en: "Drawn & checked", ms: "Dilukis & disemak" }, correct: true }],
      drawingChecklist: [
        { en: "Dashed symmetry line y = x drawn through origin", ms: "Garis pantulan putus-putus y = x melalui asalan" },
        { en: "Inverse curve starts at (p, 0) on the x-axis (concave downward below y = x)", ms: "Lengkung y = g⁻¹(x) bermula pada (p, 0) dan melengkung ke kanan di bawah y = x" },
      ],
      sampleAnswer: {
        en: "Draw dashed diagonal y = x and reflect the curve horizontally to start at (p, 0) curving smoothly rightwards (concave down) below y = x.",
        ms: "Lakarkan garis putus-putus y = x dan pantulkan graf bermula dari (p, 0) melengkung ke kanan di bawah garis y = x.",
      },
      explanation: {
        en: "Skema Q14(b)(ii): y = g⁻¹(x) is the reflection of y = g(x) across y = x starting at (p, 0).",
        ms: "Skema S14(b)(ii): Graf y = g⁻¹(x) ialah pantulan y = g(x) pada garis y = x bermula di (p, 0).",
      },
    },
    {
      id: "addm-2024-draw-trig-k2",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2024 K2 • Q8(b)(i) Drawing [4m]",
      question: {
        en: "Paper 2 Sketching Task (Q8b)(i): Sketch the graph of y = −|cos²θ − sin²θ| + 4/5 = −|cos 2θ| + 4/5 for 0 ≤ θ ≤ 2π. Mark the maximum peaks (4/5) and minimum troughs (−1/5).",
        ms: "Tugas Melakar Kertas 2 (S8b)(i): Lakar graf y = −|kos 2θ| + 4/5 untuk 0 ≤ θ ≤ 2π. Label nilai puncak maksimum (4/5) dan minimum (−1/5).",
      },
      options: [{ id: "draw-ok", text: { en: "Drawn & checked", ms: "Dilukis & disemak" }, correct: true }],
      drawingChecklist: [
        { en: "4 inverted arch cycles drawn accurately over 0 ≤ θ ≤ 2π", ms: "4 lengkungan terbalik dilukis lengkap bagi julat 0 ≤ θ ≤ 2π" },
        { en: "Maximum peak marked y = 4/5 and minimum trough marked y = −1/5", ms: "Nilai puncak maksimum y = 4/5 dan minimum y = −1/5 dilabel jelas" },
      ],
      sampleAnswer: {
        en: "Start at (0, −1/5), rise to 4 peaks of y = 4/5 at π/4, 3π/4, 5π/4, 7π/4, and touch y = −1/5 at π/2, π, 3π/2, 2π.",
        ms: "Mula di (0, −1/5), naik ke 4 puncak y = 4/5 dan menyentuh minimum y = −1/5 pada π/2, π, 3π/2, 2π.",
      },
      explanation: {
        en: "Skema Q8(b)(i): 4 upside-down arches spanning y ∈ [−1/5, 4/5] so y = h gives 8 intersections when −1/5 < h < 4/5.",
        ms: "Skema S8(b)(i): 4 lengkungan ke atas pada y ∈ [−1/5, 4/5] menghasilkan 8 persilangan bila −1/5 < h < 4/5.",
      },
    },
    {
      id: "addm-2024-draw-lp-k2",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2024 K2 • Q13(c) Drawing [3m]",
      question: {
        en: "Paper 2 Graphing Task (Q13c): Sketch and shade the feasible region R satisfying 4x + 2.5y ≤ 125 (solid), y ≥ 20 − x (solid), y > (2/3)x (dashed), x > 0, y > 0.",
        ms: "Tugas Graf Kertas 2 (S13c): Lakar dan lorek rantau R yang memenuhi 4x + 2.5y ≤ 125 (garis penuh), y ≥ 20 − x (garis penuh), y > 2/3 x (garis sempang), x > 0, y > 0.",
      },
      options: [{ id: "draw-ok", text: { en: "Drawn & checked", ms: "Dilukis & disemak" }, correct: true }],
      drawingChecklist: [
        { en: "Solid boundary lines for 4x + 2.5y = 125 and y = 20 − x", ms: "Garis penuh bagi 4x + 2.5y = 125 dan y = 20 − x" },
        { en: "Dashed boundary line for y = (2/3)x passing through (0, 0)", ms: "Garis sempang (putus-putus) bagi y = 2/3 x melalui asalan" },
        { en: "Enclosed triangle shaded cleanly and labelled region R", ms: "Kawasan segi tiga terkurung dilorek kemas dan dilabel R" },
      ],
      sampleAnswer: {
        en: "Solid line connecting (0, 50) to (31.25, 0) shaded below; solid line (0, 20)–(20, 0) shaded above; dashed line y = (2/3)x through (0,0) and (30,20) shaded above; label enclosed triangle R.",
        ms: "Garis penuh (0,50)–(31.25,0), garis penuh (0,20)–(20,0), garis putus-putus y = 2/3 x melalui (0,0) & (30,20); lorek rantau terkurung dan label R.",
      },
      explanation: {
        en: "Skema Q13(c)-(d): Dashed boundary y = (2/3)x, solid cost & minimum-total lines; vertex (0, 50) maximises profit P = 6x + 4.5y = RM225.",
        ms: "Skema S13(c)-(d): Garis sempang bagi ketaksamaan tegas >; titik optimum (0, 50) memberi untung maksimum RM225.",
      },
    },
    {
      id: "addm-2024-typed-k2-q1-q2",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2024 K2 • Q1 & Q2 [13m]",
      question: {
        en: "Paper 2 Working (Q1 & Q2): Sector BAC (2.8 rad) has area 113.4 cm² and OA = ½AC, CP = 7.74 cm. Find AC and perimeter of diagram. Then find values of p when f(x) = 3x² + 3px + p has minimum value −1.",
        ms: "Kerja Kiraan Kertas 2 (S1 & S2): Sektor BAC (2.8 rad) berkeluasan 113.4 cm², OA = ½AC, CP = 7.74 cm. Cari AC dan perimeter. Kemudian cari nilai-nilai p bagi f(x) = 3x² + 3px + p bernilai minimum −1.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["9", "60.45", "60.4485", "-2/3", "2"],
      sampleAnswer: {
        en: "AC = 9 cm, θ = 0.611 rad, Perimeter = 60.4485 cm. Completing the square: −3p²/4 + p = −1 → p = −2/3 or p = 2.",
        ms: "AC = 9 cm, θ = 0.611 rad, Perimeter = 60.4485 cm. Nilai p = −2/3 dan p = 2.",
      },
      explanation: {
        en: "Skema Q1–Q2: AC = 9 cm, Perimeter = 60.4485 cm; p = −2/3, 2.",
        ms: "Skema S1–S2: AC = 9 cm, Perimeter = 60.4485 cm; p = −2/3, 2.",
      },
    },
    {
      id: "addm-2024-typed-k2-q5-q7",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2024 K2 • Q5 & Q7 [17m]",
      question: {
        en: "Paper 2 Working (Q5 & Q7): Find the curve y for dy/dx = 4x − 6 through P(1,4) and intersection Q with its normal. Also for the marble GP (T₁+T₂ = 629/4 cm, T₃ = 4913/80 cm in 60s), find S∞ and average speed.",
        ms: "Kerja Kiraan Kertas 2 (S5 & S7): Cari persamaan lengkung dy/dx = 4x − 6 melalui P(1,4) serta koordinat Q (persilangan normal). Cari juga S∞ dan laju purata guli (T₁+T₂ = 629/4, T₃ = 4913/80 dalam 60s).",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["2x^2", "9/4", "37/8", "566", "9.44"],
      sampleAnswer: {
        en: "Curve: y = 2x² − 6x + 8, Normal intersection Q(9/4, 37/8). GP: r = 17/20, a = 85, S∞ = 566 2/3 cm, Average speed = 9.44 cm/s (< 10 cm/s).",
        ms: "Lengkung: y = 2x² − 6x + 8, Q(9/4, 37/8). JG: r = 17/20, a = 85, S∞ = 566 2/3 cm, Laju purata = 9.44 cm/s (< 10 cm/s).",
      },
      explanation: {
        en: "Skema Q5 & Q7: y = 2x² − 6x + 8, Q(9/4, 37/8); S∞ = 566⅔ cm, 9.44 cm s⁻¹.",
        ms: "Skema S5 & S7: y = 2x² − 6x + 8, Q(9/4, 37/8); S∞ = 566⅔ cm, 9.44 cm s⁻¹.",
      },
    },
    {
      id: "addm-2024-typed-k2-q9-q11",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2024 K2 • Q9, Q10 & Q11 [30m]",
      question: {
        en: "Paper 2 Working (Q9–Q11): Find constants a and b for y = a/(b−x); calculate shaded area and 90° revolution volume for y = px³ with tangent at A(1,p) hitting B(0,−4); and state coordinates of R and Area ΔPQR.",
        ms: "Kerja Kiraan Kertas 2 (S9–S11): Cari pemalar a dan b bagi y = a/(b−x); hitung luas berlorek dan isi padu kisaran 90° bagi y = px³ dengan tangen melalui B(0,−4); serta koordinat R dan luas ΔPQR.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["a = 2", "8.20", "3/2", "1/7", "5, 7", "12"],
      sampleAnswer: {
        en: "Q9: a = 2, b = 8.20, y(4.5) = 0.5479. Q10: p = 2, Shaded area = 3/2, Volume = (1/7)π. Q11: R(5, 7), Area = 12, Locus: 7x² + 7y² + 30x − 48y + 43 = 0.",
        ms: "S9: a = 2, b = 8.20. S10: p = 2, Luas = 3/2, Isi padu = 1/7 π. S11: R(5, 7), Luas = 12, Lokus: 7x² + 7y² + 30x − 48y + 43 = 0.",
      },
      explanation: {
        en: "Skema Q9–Q11 key values: a=2, b=8.20; p=2, Area=3/2, V=(1/7)π; R(5,7), Area=12.",
        ms: "Skema S9–S11: a=2, b=8.20; p=2, Luas=3/2, Isi padu=1/7 π; R(5,7), Luas=12.",
      },
    },
    {
      id: "addm-2024-typed-k2-q14-q15",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2024 K2 • Q14 & Q15 [20m]",
      question: {
        en: "Paper 2 Working (Q14–Q15): State max distance travelled by Particle P (v = 3t²+4t−15) and time range both P and Q move left; and check if RM45 is enough in 2025 when biscuit cost rises from RM25 (2022) via I=135 (2023) and +20.25% (2025) plus five RM1.50 boxes.",
        ms: "Kerja Kiraan Kertas 2 (S14–S15): Nyatakan jarak maksimum Zarah P dan julat masa kedua-dua zarah bergerak ke kiri; serta tentukan sama ada RM45 cukup untuk 200 biskut pada 2025 (kos akhir termasuk kotak).",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["14", "3/2", "5/3", "48.08", "not enough", "tidak mencukupi"],
      sampleAnswer: {
        en: "Q14: s = −14 22/27 m (< 15 m, won't pass B); both move left for 3/2 < t < 5/3. Q15: x=1.62, y=120, z=1.80, A:B = 2:5; Total 2025 cost = RM40.58 + RM7.50 = RM48.08 > RM45 (Not enough).",
        ms: "S14: s = −14 22/27 m (tidak melalui B); 3/2 < t < 5/3. S15: A:B = 2:5; Jumlah kos = RM48.08 > RM45 (tidak mencukupi).",
      },
      explanation: {
        en: "Skema Q14–Q15: −14 22/27 m, 3/2 < t < 5/3; Total cost = RM48.08 > RM45 (not enough).",
        ms: "Skema S14–S15: −14 22/27 m, 3/2 < t < 5/3; Jumlah kos RM48.08 > RM45 (tidak mencukupi).",
      },
    },
  ];
}
