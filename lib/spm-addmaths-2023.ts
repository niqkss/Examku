import type { QuizItem } from "@/components/spm-quiz-runner";

import type { SpmQuestion } from "./spm-data";
import type { Paper2SectionQuestion } from "./spm-physics-2024";

export const ADDMATHS_2023_K1_QUESTIONS: SpmQuestion[] = [
  {
    id: "addm-2023-k1-1",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q1 [2m]",
    question: {
      en: "It is given that four consecutive terms of a sequence are 50, 45, x, and y. State the value of (a) y − x if it is an arithmetic progression, and (b) y/x if it is a geometric progression.",
      ms: "Diberi empat sebutan berturutan suatu jujukan ialah 50, 45, x dan y. Nyatakan nilai (a) y − x jika ia janjang aritmetik, dan (b) y/x jika ia janjang geometri.",
    },
    options: [
      { id: "a", text: { en: "(a) 5, (b) 9/10", ms: "(a) 5, (b) 9/10" }, correct: false },
      { id: "b", text: { en: "(a) −5, (b) 9/10", ms: "(a) −5, (b) 9/10" }, correct: true },
      { id: "c", text: { en: "(a) −5, (b) 10/9", ms: "(a) −5, (b) 10/9" }, correct: false },
      { id: "d", text: { en: "(a) −10, (b) 4/5", ms: "(a) −10, (b) 4/5" }, correct: false },
    ],
    explanation: {
      en: "(a) Common difference d = y − x = 45 − 50 = −5. (b) Common ratio r = y/x = 45/50 = 9/10.",
      ms: "(a) Beza sepunya d = y − x = 45 − 50 = −5. (b) Nisbah sepunya r = y/x = 45/50 = 9/10.",
    },
  },
  {
    id: "addm-2023-k1-2",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q2 [3m]",
    question: {
      en: "Diagram 1 shows two perpendicular straight lines: y = qx and x/6 + y/p = 1, where x/6 + y/p = 1 passes through (0, 2). Find the value of q.",
      ms: "Rajah 1 menunjukkan dua garis lurus yang berserenjang: y = qx dan x/6 + y/p = 1 yang melalui (0, 2). Cari nilai q.",
    },
    options: [
      { id: "a", text: { en: "q = 3", ms: "q = 3" }, correct: true },
      { id: "b", text: { en: "q = −1/3", ms: "q = −1/3" }, correct: false },
      { id: "c", text: { en: "q = −3", ms: "q = −3" }, correct: false },
      { id: "d", text: { en: "q = 1/3", ms: "q = 1/3" }, correct: false },
    ],
    explanation: {
      en: "y-intercept p = 2, so x/6 + y/2 = 1 has gradient −2/6 = −1/3. Perpendicular gradient q = −1/(−1/3) = 3.",
      ms: "Pintasan-y ialah p = 2, maka kecerunan = −2/6 = −1/3. Garis serenjang memberi q = 3.",
    },
  },
  {
    id: "addm-2023-k1-3",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q3 [4m]",
    question: {
      en: "Diagram 2 shows lines L₁ and L₂ on a plane 1/y against x² (5 plotted points, with (2, 4) slightly below L₁ and (6, 7) on both). L₁ balances points equally above/below, while L₂ passes above the first 3 points. Given (10, 9) lies on the line of best fit, identify the best-fit line and express y in terms of x.",
      ms: "Rajah 2 menunjukkan garis L₁ dan L₂ pada satah 1/y melawan x² (5 titik diplot; (6, 7) pada kedua-dua garis). Diberi (10, 9) terletak pada garis penyuaian terbaik, tentukan garis yang sesuai dan ungkapkan y dalam sebutan x.",
    },
    options: [
      { id: "a", text: { en: "L₂; y = 2/(x² + 8)", ms: "L₂; y = 2/(x² + 8)" }, correct: false },
      { id: "b", text: { en: "L₁; y = 4/(3x² + 10)", ms: "L₁; y = 4/(3x² + 10)" }, correct: false },
      { id: "c", text: { en: "L₁; y = 2/(x² + 8)", ms: "L₁; y = 2/(x² + 8)" }, correct: true },
      { id: "d", text: { en: "L₁; y = (x² + 8)/2", ms: "L₁; y = (x² + 8)/2" }, correct: false },
    ],
    explanation: {
      en: "L₁ is the line of best fit (passes through most points and balances remaining points evenly). Using (6, 7) and (10, 9) on L₁: m = (9−7)/(10−6) = 1/2, c = 7 − ½(6) = 4 → 1/y = ½x² + 4 → y = 2/(x² + 8).",
      ms: "L₁ ialah garis penyuaian terbaik. Menggunakan (6, 7) dan (10, 9): m = 1/2, c = 4 → 1/y = ½x² + 4 → y = 2/(x² + 8).",
    },
  },
  {
    id: "addm-2023-k1-4",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q4 [3m]",
    question: {
      en: "Diagram 3 shows point A(−p, q) in Quadrant II on the circumference of a unit circle, where β° is the angle between OA and the positive y-axis. Express (a) tan β and (b) cot(180° + β) in terms of p and/or q.",
      ms: "Rajah 3 menunjukkan titik A(−p, q) di sukuan II pada lilitan bulatan unit, dengan β° ialah sudut antara OA dan paksi-y positif. Ungkapkan (a) tan β dan (b) kot(180° + β) dalam sebutan p dan/atau q.",
    },
    options: [
      { id: "a", text: { en: "tan β = p/q, cot(180° + β) = q/p", ms: "tan β = p/q, kot(180° + β) = q/p" }, correct: true },
      { id: "b", text: { en: "tan β = q/p, cot(180° + β) = p/q", ms: "tan β = q/p, kot(180° + β) = p/q" }, correct: false },
      { id: "c", text: { en: "tan β = −p/q, cot(180° + β) = −q/p", ms: "tan β = −p/q, kot(180° + β) = −q/p" }, correct: false },
      { id: "d", text: { en: "tan β = p/q, cot(180° + β) = −q/p", ms: "tan β = p/q, kot(180° + β) = −q/p" }, correct: false },
    ],
    explanation: {
      en: "In the right triangle with the +y-axis, opposite = p and adjacent = q (both positive lengths). Thus tan β = p/q, and cot(180° + β) = cot β = q/p.",
      ms: "Dalam segi tiga bersudut tegak bersama paksi-y positif, sisi bertentangan = p dan bersebelahan = q. Maka tan β = p/q dan kot(180° + β) = kot β = q/p.",
    },
  },
  {
    id: "addm-2023-k1-5",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q5 [5m]",
    question: {
      en: "Given P(−1, 5) and S(1, 2): (a) state SP; (b) given PQ = 5i + mj and SP + 3PQ = 13i + 15j, find m and the unit vector in the direction of PQ.",
      ms: "Diberi P(−1, 5) dan S(1, 2): (a) nyatakan SP; (b) diberi PQ = 5i + mj dan SP + 3PQ = 13i + 15j, cari m dan vektor unit dalam arah PQ.",
    },
    options: [
      { id: "a", text: { en: "SP = 2i − 3j; m = 4; (5i + 4j)/√41", ms: "SP = 2i − 3j; m = 4; (5i + 4j)/√41" }, correct: false },
      { id: "b", text: { en: "SP = −2i + 3j; m = 4; (5i + 4j)/√41", ms: "SP = −2i + 3j; m = 4; (5i + 4j)/√41" }, correct: true },
      { id: "c", text: { en: "SP = −2i + 3j; m = 6; (5i + 6j)/√61", ms: "SP = −2i + 3j; m = 6; (5i + 6j)/√61" }, correct: false },
      { id: "d", text: { en: "SP = −2i + 3j; m = 4; (5i + 4j)/41", ms: "SP = −2i + 3j; m = 4; (5i + 4j)/41" }, correct: false },
    ],
    explanation: {
      en: "SP = OP − OS = (−1 − 1)i + (5 − 2)j = −2i + 3j. (−2i + 3j) + 3(5i + mj) = 13i + (3 + 3m)j = 13i + 15j → m = 4. Unit vector = (5i + 4j)/√(5² + 4²) = (5i + 4j)/√41.",
      ms: "SP = −2i + 3j. 3 + 3m = 15 → m = 4. Vektor unit = (5i + 4j)/√41.",
    },
  },
  {
    id: "addm-2023-k1-6",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q6 [6m]",
    question: {
      en: "(a) Diagram 5 shows f(x) = |x − 3| + 1 for −2 ≤ x ≤ 7, with y-intercept h. Find the other object of h. (b) Given f(x) = 4x − 1 and g(x) = 2x + 3, find p if f⁻¹(p) = 2 and x if fg(x) = 5f(2).",
      ms: "(a) Rajah 5 menunjukkan f(x) = |x − 3| + 1 bagi −2 ≤ x ≤ 7, dengan pintasan-y = h. Cari objek satu lagi bagi h. (b) Diberi f(x) = 4x − 1 dan g(x) = 2x + 3, cari p jika f⁻¹(p) = 2 dan x jika fg(x) = 5f(2).",
    },
    options: [
      { id: "a", text: { en: "x = 6; p = 7; x = 3", ms: "x = 6; p = 7; x = 3" }, correct: true },
      { id: "b", text: { en: "x = 7; p = 7; x = 3", ms: "x = 7; p = 7; x = 3" }, correct: false },
      { id: "c", text: { en: "x = 6; p = 3/4; x = 5", ms: "x = 6; p = 3/4; x = 5" }, correct: false },
      { id: "d", text: { en: "x = 5; p = 7; x = 2", ms: "x = 5; p = 7; x = 2" }, correct: false },
    ],
    explanation: {
      en: "(a) h = f(0) = |−3| + 1 = 4; |x − 3| + 1 = 4 → x = 0 or x = 6. (b)(i) p = f(2) = 7. (ii) 4(2x + 3) − 1 = 5(7) → 8x + 11 = 35 → x = 3.",
      ms: "(a) h = f(0) = 4 → objek lain x = 6. (b) p = f(2) = 7; 8x + 11 = 35 → x = 3.",
    },
  },
  {
    id: "addm-2023-k1-7",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q7 [7m]",
    question: {
      en: "(a) Tangent y = −x + c touches curve y = −2x² + 3x + p; express p in terms of c. (b) Solve (x + 1)(−3x − 3) < x − 1. (c) p and 2p are roots of 2x² + 6x + 4p² = 0; find the quadratic equation with roots (p − 1) and (p + 1).",
      ms: "(a) Tangen y = −x + c menyentuh y = −2x² + 3x + p; ungkapkan p dalam sebutan c. (b) Selesaikan (x + 1)(−3x − 3) < x − 1. (c) p dan 2p punca 2x² + 6x + 4p² = 0; cari persamaan kuadratik berpunca (p − 1) dan (p + 1).",
    },
    options: [
      { id: "a", text: { en: "p = c + 2; −2 < x < −1/3; x² − 2x = 0", ms: "p = c + 2; −2 < x < −1/3; x² − 2x = 0" }, correct: false },
      { id: "b", text: { en: "p = c − 2; x < −2 or x > −1/3; x² + 2x = 0", ms: "p = c − 2; x < −2 atau x > −1/3; x² + 2x = 0" }, correct: true },
      { id: "c", text: { en: "p = c − 2; x < −1/3 or x > 2; x² + 2x − 1 = 0", ms: "p = c − 2; x < −1/3 atau x > 2; x² + 2x − 1 = 0" }, correct: false },
      { id: "d", text: { en: "p = 2 − c; x < −2 or x > −1/3; x² + 2x = 0", ms: "p = 2 − c; x < −2 atau x > −1/3; x² + 2x = 0" }, correct: false },
    ],
    explanation: {
      en: "(a) 2x² − 4x + (c − p) = 0 with Δ = 16 − 8(c − p) = 0 → p = c − 2. (b) 3x² + 7x + 2 > 0 → (3x + 1)(x + 2) > 0 → x < −2 or x > −1/3. (c) p + 2p = −3 → p = −1 → roots −2 and 0 → x² + 2x = 0.",
      ms: "(a) 16 − 8(c − p) = 0 → p = c − 2. (b) (3x + 1)(x + 2) > 0 → x < −2 atau x > −1/3. (c) 3p = −3 → p = −1 → punca −2, 0 → x² + 2x = 0.",
    },
  },
  {
    id: "addm-2023-k1-8",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q8 [5m]",
    question: {
      en: "A cylindrical wooden block is cut into n sectors whose angles increase by a constant amount. The 4th sector angle is 3 times the smallest sector angle, and the sum of the first 4 sector angles is 72°. Find (a) the smallest sector angle, and (b) n.",
      ms: "Bongkah kayu silinder dipotong kepada n sektor dengan sudut meningkat secara malar. Sudut ke-4 ialah 3 kali sudut terkecil dan hasil tambah 4 sudut pertama ialah 72°. Cari (a) sudut terkecil dan (b) nilai n.",
    },
    options: [
      { id: "a", text: { en: "9°, n = 10", ms: "9°, n = 10" }, correct: true },
      { id: "b", text: { en: "6°, n = 12", ms: "6°, n = 12" }, correct: false },
      { id: "c", text: { en: "9°, n = 12", ms: "9°, n = 12" }, correct: false },
      { id: "d", text: { en: "12°, n = 8", ms: "12°, n = 8" }, correct: false },
    ],
    explanation: {
      en: "a + 3d = 3a → 3d = 2a. S₄ = 2(2a + 3d) = 72 → 4a = 36 → a = 9°, d = 6°. Total circle 360° = (n/2)[18 + 6(n − 1)] → n² + 2n − 120 = 0 → n = 10.",
      ms: "3d = 2a; S₄ = 2(2a + 2a) = 72 → a = 9°, d = 6°. Sₙ = 360° → n² + 2n − 120 = 0 → n = 10.",
    },
  },
  {
    id: "addm-2023-k1-9",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q9 [6m]",
    question: {
      en: "(a) Given 2ˣ = 8ʸ = √(2³ᶻ), find x : y : z. (b) Given 9^(2pq+1) + 3^(4pq−3) = 732, express p in terms of q. (c) Find 1/logₐ(ab) + 1/log_b(ab).",
      ms: "(a) Diberi 2ˣ = 8ʸ = √(2³ᶻ), cari x : y : z. (b) Diberi 9^(2pq+1) + 3^(4pq−3) = 732, ungkapkan p dalam sebutan q. (c) Cari nilai 1/logₐ(ab) + 1/log_b(ab).",
    },
    options: [
      { id: "a", text: { en: "3 : 1 : 2; p = 1/q; 2", ms: "3 : 1 : 2; p = 1/q; 2" }, correct: false },
      { id: "b", text: { en: "1 : 3 : 2; p = 1/q; 1", ms: "1 : 3 : 2; p = 1/q; 1" }, correct: false },
      { id: "c", text: { en: "3 : 1 : 2; p = 1/q; 1", ms: "3 : 1 : 2; p = 1/q; 1" }, correct: true },
      { id: "d", text: { en: "6 : 2 : 3; p = 3/(4q); 1", ms: "6 : 2 : 3; p = 3/(4q); 1" }, correct: false },
    ],
    explanation: {
      en: "(a) x = 3y = (3/2)z → x : y : z = 3 : 1 : 2. (b) 3^(4pq−3)(3⁵ + 1) = 732 → 3^(4pq−3)(244) = 732 → 3^(4pq−3) = 3¹ → 4pq = 4 → p = 1/q. (c) log_(ab) a + log_(ab) b = log_(ab)(ab) = 1.",
      ms: "(a) x = 3y = 1.5z → 3 : 1 : 2. (b) 3^(4pq−3)(244) = 732 → 4pq − 3 = 1 → p = 1/q. (c) log_(ab)(ab) = 1.",
    },
  },
  {
    id: "addm-2023-k1-10",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q10 [7m]",
    question: {
      en: "(a) Spherical balls (radius 5 cm) shrink uniformly in volume by 20π cm³. Using calculus, find the max number arranged in a line on a 2.5 m rack. (b) Determine turning point nature of h(x) = 3x² + 7x − 8. (c) Curve with dy/dx = (2x + 1)³ passes (1/2, 5); find its equation.",
      ms: "(a) Bola sfera (j = 5 cm) menyusut isi padu sebanyak 20π cm³. Guna kalkulus, cari bilangan maksimum bola di atas rak 2.5 m. (b) Tentukan sifat titik pusingan h(x) = 3x² + 7x − 8. (c) Lengkung dy/dx = (2x + 1)³ melalui (1/2, 5).",
    },
    options: [
      { id: "a", text: { en: "26 balls; minimum; y = ⅛(2x + 1)⁴ + 3", ms: "26 biji; minimum; y = ⅛(2x + 1)⁴ + 3" }, correct: true },
      { id: "b", text: { en: "25 balls; minimum; y = ¼(2x + 1)⁴ + 1", ms: "25 biji; minimum; y = ¼(2x + 1)⁴ + 1" }, correct: false },
      { id: "c", text: { en: "26 balls; maximum; y = ⅛(2x + 1)⁴ + 3", ms: "26 biji; maksimum; y = ⅛(2x + 1)⁴ + 3" }, correct: false },
      { id: "d", text: { en: "27 balls; minimum; y = ⅛(2x + 1)⁴ + 5", ms: "27 biji; minimum; y = ⅛(2x + 1)⁴ + 5" }, correct: false },
    ],
    explanation: {
      en: "(a) dV/dr = 4πr² = 100π → δr ≈ −20π/(100π) = −0.2 cm → r = 4.8 cm, d = 9.6 cm → 250/9.6 = 26.04 → 26 balls. (b) h''(x) = 6 > 0 → minimum. (c) y = (2x+1)⁴/8 + c; at (1/2, 5), 2 + c = 5 → c = 3.",
      ms: "(a) δr ≈ −20π/(100π) = −0.2 → d = 9.6 cm → 250/9.6 ≈ 26 biji. (b) h''(x) = 6 > 0 → minimum. (c) y = ⅛(2x + 1)⁴ + 3.",
    },
  },
  {
    id: "addm-2023-k1-11",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q11 [7m]",
    question: {
      en: "(a) Probability a product is sold is 19/20; find mean and SD out of 820 units. (b) In a class of 25 students: (i) ways to choose r equals ways to choose (r + 13), find r; (ii) arrange 4 boys and 4 girls in a row so boys are never next to each other.",
      ms: "(a) Kebarangkalian produk dijual ialah 19/20; cari min dan sisihan piawai daripada 820 unit. (b) Dalam kelas 25 murid: (i) ²⁵C_r = ²⁵C_(r+13), cari r; (ii) susun 4 lelaki dan 4 perempuan sebaris supaya lelaki tidak bersebelahan.",
    },
    options: [
      { id: "a", text: { en: "mean = 779, SD = 6.241; r = 6; 1,440", ms: "min = 779, SP = 6.241; r = 6; 1,440" }, correct: false },
      { id: "b", text: { en: "mean = 779, SD = 6.241; r = 6; 2,880", ms: "min = 779, SP = 6.241; r = 6; 2,880" }, correct: true },
      { id: "c", text: { en: "mean = 779, SD = 38.95; r = 12; 2,880", ms: "min = 779, SP = 38.95; r = 12; 2,880" }, correct: false },
      { id: "d", text: { en: "mean = 41, SD = 6.241; r = 6; 576", ms: "min = 41, SP = 6.241; r = 6; 576" }, correct: false },
    ],
    explanation: {
      en: "(a) μ = 820(19/20) = 779; σ = √(779 × 1/20) = √38.95 = 6.241. (b)(i) r + (r + 13) = 25 → r = 6. (ii) Arrange 4 girls (4!) and place 4 boys in 5 gaps (⁵P₄): 24 × 120 = 2,880.",
      ms: "(a) Min = 779, SP = √38.95 = 6.241. (b)(i) 2r + 13 = 25 → r = 6. (ii) 4! × ⁵P₄ = 2,880.",
    },
  },
  {
    id: "addm-2023-k1-12",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q12 [5m]",
    question: {
      en: "Strawberry masses follow X ~ N(20, (0.5)²). (a) State mean and variance. (b) Shaded region between (−α + 40) g and α g represents P(|Z| < k): express m = −k in terms of α, and find α when P(|Z| < k) = 0.2662.",
      ms: "Jisim strawberi X ~ N(20, (0.5)²). (a) Nyatakan min dan varians. (b) Rantau antara (−α + 40) dan α mewakili P(|Z| < k): ungkapkan m = −k dalam sebutan α, dan cari α apabila P(|Z| < k) = 0.2662.",
    },
    options: [
      { id: "a", text: { en: "μ = 20, σ² = 0.25; m = 40 − 2α; α = 20.17", ms: "μ = 20, σ² = 0.25; m = 40 − 2α; α = 20.17" }, correct: true },
      { id: "b", text: { en: "μ = 20, σ² = 0.5; m = 2α − 40; α = 20.17", ms: "μ = 20, σ² = 0.5; m = 2α − 40; α = 20.17" }, correct: false },
      { id: "c", text: { en: "μ = 20, σ² = 0.25; m = 40 − 2α; α = 20.34", ms: "μ = 20, σ² = 0.25; m = 40 − 2α; α = 20.34" }, correct: false },
      { id: "d", text: { en: "μ = 20, σ² = 0.25; m = 20 − α; α = 19.83", ms: "μ = 20, σ² = 0.25; m = 20 − α; α = 19.83" }, correct: false },
    ],
    explanation: {
      en: "(a) μ = 20, σ² = 0.25. (b)(i) m = [(−α + 40) − 20]/0.5 = 40 − 2α. (ii) P(Z > k) = (1 − 0.2662)/2 = 0.3669 → k = 0.34 → (α − 20)/0.5 = 0.34 → α = 20.17.",
      ms: "(a) μ = 20, σ² = 0.25. (b) m = 40 − 2α; P(Z > k) = 0.3669 → k = 0.34 → α = 20.17.",
    },
  },
  {
    id: "addm-2023-k1-13",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q13 [8m]",
    question: {
      en: "(a) Express y in terms of x and/or e for (i) 6 ln y = √5 ln x and (ii) ln(x + y²) − 3 = 0. (b) Semicircle ABCD has diameter AD = (x + 2√2) cm and chord BC = (x√2 − 1) cm, with radius : chord = 6 : 1. Find x in the form a + b√2.",
      ms: "(a) Ungkapkan y dalam sebutan x dan/atau e bagi (i) 6 ln y = √5 ln x dan (ii) ln(x + y²) − 3 = 0. (b) Semi bulatan diameter AD = (x + 2√2) cm, perentas BC = (x√2 − 1) cm, nisbah jejari : perentas = 6 : 1. Cari x dalam bentuk a + b√2.",
    },
    options: [
      { id: "a", text: { en: "y = x^(√5/6); y = ±√(e³ − x); x = (60 + 146√2)/287", ms: "y = x^(√5/6); y = ±√(e³ − x); x = (60 + 146√2)/287" }, correct: true },
      { id: "b", text: { en: "y = x^(6/√5); y = √(e³ + x); x = (60 + 146√2)/287", ms: "y = x^(6/√5); y = √(e³ + x); x = (60 + 146√2)/287" }, correct: false },
      { id: "c", text: { en: "y = x^(√5/6); y = ±√(e³ − x); x = (12 + 24√2)/287", ms: "y = x^(√5/6); y = ±√(e³ − x); x = (12 + 24√2)/287" }, correct: false },
      { id: "d", text: { en: "y = x^(√5/6); y = ±√(3 − x); x = (60 − 146√2)/287", ms: "y = x^(√5/6); y = ±√(3 − x); x = (60 − 146√2)/287" }, correct: false },
    ],
    explanation: {
      en: "(a) y = x^(√5/6); x + y² = e³ → y = ±√(e³ − x). (b) Diameter : chord = 12 : 1 → (x + 2√2)/(x√2 − 1) = 12 → x(12√2 − 1) = 12 + 2√2 → rationalise to (60 + 146√2)/287.",
      ms: "(a) y = x^(√5/6); y = ±√(e³ − x). (b) (x + 2√2)/(x√2 − 1) = 12 → x = 60/287 + (146/287)√2.",
    },
  },
  {
    id: "addm-2023-k1-14",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q14 [8m]",
    question: {
      en: "Given f(x) = 2x − 5 and gf(x) = 4/(2x − 5), x ≠ h. Find (a) h, (b) x when f(x) maps onto itself, (c)(i) g(x), and (c)(ii) g^(4n−3)(x).",
      ms: "Diberi f(x) = 2x − 5 dan gf(x) = 4/(2x − 5), x ≠ h. Cari (a) h, (b) x apabila f(x) memeta kepada diri sendiri, (c)(i) g(x), dan (c)(ii) g^(4n−3)(x).",
    },
    options: [
      { id: "a", text: { en: "h = 5/2; x = 5; g(x) = 4/x; g^(4n−3)(x) = x", ms: "h = 5/2; x = 5; g(x) = 4/x; g^(4n−3)(x) = x" }, correct: false },
      { id: "b", text: { en: "h = 2/5; x = 5; g(x) = 4/x; g^(4n−3)(x) = 4/x", ms: "h = 2/5; x = 5; g(x) = 4/x; g^(4n−3)(x) = 4/x" }, correct: false },
      { id: "c", text: { en: "h = 5/2; x = 5; g(x) = 4/x; g^(4n−3)(x) = 4/x", ms: "h = 5/2; x = 5; g(x) = 4/x; g^(4n−3)(x) = 4/x" }, correct: true },
      { id: "d", text: { en: "h = 5/2; x = −5; g(x) = 4/(x+5); g^(4n−3)(x) = 4/(x+5)", ms: "h = 5/2; x = −5; g(x) = 4/(x+5); g^(4n−3)(x) = 4/(x+5)" }, correct: false },
    ],
    explanation: {
      en: "(a) 2x − 5 = 0 → h = 5/2. (b) 2x − 5 = x → x = 5. (c)(i) g(2x−5) = 4/(2x−5) → g(x) = 4/x. (ii) g²(x) = x, g³(x) = 4/x; since 4n − 3 is odd for all positive integers n, g^(4n−3)(x) = 4/x.",
      ms: "(a) h = 5/2. (b) 2x − 5 = x → x = 5. (c) g(x) = 4/x; kerana 4n − 3 sentiasa ganjil, g^(4n−3)(x) = 4/x.",
    },
  },
  {
    id: "addm-2023-k1-15",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q15 [8m]",
    question: {
      en: "After drawing y + 3 sin(3x/2) = 1 for 0 ≤ x ≤ 2π, state the suitable straight line equation to solve 3 sin(3x/2) = 4x/π − 2 and the approximate solution in terms of π.",
      ms: "Setelah melukis y + 3 sin(3x/2) = 1 bagi 0 ≤ x ≤ 2π, nyatakan persamaan garis lurus yang sesuai untuk menyelesaikan 3 sin(3x/2) = 4x/π − 2 dan nilai x dalam sebutan π.",
    },
    options: [
      { id: "a", text: { en: "y = 3 − 4x/π; x ≈ 0.63π", ms: "y = 3 − 4x/π; x ≈ 0.63π" }, correct: true },
      { id: "b", text: { en: "y = 4x/π − 1; x ≈ 0.63π", ms: "y = 4x/π − 1; x ≈ 0.63π" }, correct: false },
      { id: "c", text: { en: "y = 3 − 4x/π; x ≈ 1.33π", ms: "y = 3 − 4x/π; x ≈ 1.33π" }, correct: false },
      { id: "d", text: { en: "y = 1 − 4x/π; x ≈ 0.33π", ms: "y = 1 − 4x/π; x ≈ 0.33π" }, correct: false },
    ],
    explanation: {
      en: "From y = 1 − 3 sin(3x/2) and 3 sin(3x/2) = 4x/π − 2, we get 1 − y = 4x/π − 2 → y = 3 − 4x/π. Intersection in [0, 2π] occurs at x ≈ 0.63π.",
      ms: "1 − y = 4x/π − 2 → y = 3 − 4x/π. Persilangan berlaku pada x ≈ 0.63π.",
    },
  },
];

export const ADDMATHS_2023_K2_SECTIONS: Paper2SectionQuestion[] = [
  {
    id: "addm-2023-k2-q1",
    section: "A",
    questionNumber: 1,
    totalMarks: 5,
    stem: {
      en: "Solve the simultaneous equations:\n2p − q − r = 6,  p + 2q − 4r = 8,  3p + q − r = 2",
      ms: "Selesaikan persamaan serentak berikut:\n2p − q − r = 6,  p + 2q − 4r = 8,  3p + q − r = 2",
    },
    parts: [
      {
        label: "1",
        prompt: { en: "Find the values of p, q, and r.", ms: "Cari nilai p, q dan r." },
        answer: {
          en: "Eq(3) − Eq(1): p + 2q = −4 → p = −4 − 2q. Eliminate r between Eq(1) & Eq(2): −7p + 6q = −16 → 28 + 20q = −16 → q = −11/5 (−2.2), p = 2/5 (0.4), r = −3.",
          ms: "p = 2/5 (0.4), q = −11/5 (−2.2), r = −3.",
        },
        marks: 5,
      },
    ],
  },
  {
    id: "addm-2023-k2-q2",
    section: "A",
    questionNumber: 2,
    totalMarks: 6,
    stem: {
      en: "Diagram 1 shows quadrilateral BCDE and right-angled triangle ABC (right angle at B). Given AB = 2x, AC = 3y, AB = (2/3)AE, and CD = (1/3)x + y.",
      ms: "Rajah 1 menunjukkan sisi empat BCDE dan segi tiga bersudut tegak ABC. Diberi AB = 2x, AC = 3y, AB = (2/3)AE, dan CD = (1/3)x + y.",
    },
    parts: [
      {
        label: "2(a)(i)-(ii)",
        prompt: { en: "Express BC and ED in terms of x and y.", ms: "Ungkapkan BC dan ED dalam sebutan x dan y." },
        answer: {
          en: "BC = −AB + AC = −2x + 3y. Since AE = (3/2)AB = 3x, EB = −x; or ED = −AE + AC + CD = −3x + 3y + (1/3)x + y = (−8/3)x + 4y.",
          ms: "BC = −2x + 3y; ED = −3x + 3y + (1/3)x + y = (−8/3)x + 4y.",
        },
        marks: 4,
      },
      {
        label: "2(b)",
        prompt: { en: "Show that ED and BC are parallel.", ms: "Tunjukkan bahawa ED dan BC adalah selari." },
        answer: { en: "ED = (4/3)(−2x + 3y) = (4/3)BC → ED is a scalar multiple of BC, hence parallel.", ms: "ED = (4/3)BC → selari." },
        marks: 2,
      },
    ],
  },
  {
    id: "addm-2023-k2-q3",
    section: "A",
    questionNumber: 3,
    totalMarks: 7,
    stem: {
      en: "A closed cylindrical tank (radius r m, height h m) holds (125/4)π m³ of water. [Use π = 3.142]",
      ms: "Sebuah tangki silinder tertutup (jejari r m, tinggi h m) boleh diisi penuh (125/4)π m³ air. [Guna π = 3.142]",
    },
    parts: [
      {
        label: "3(a)",
        prompt: { en: "Find the total surface area of the tank in terms of π and r.", ms: "Cari jumlah luas permukaan tangki itu dalam sebutan π dan r." },
        answer: { en: "πr²h = (125/4)π → h = 125/(4r²). A = 2πr² + 2πrh = 2πr² + 125π/(2r).", ms: "A = 2πr² + 125π/(2r)." },
        marks: 3,
      },
      {
        label: "3(b)",
        prompt: { en: "Material costs RM720 per m². Calculate the minimum cost of material.", ms: "Bahan berharga RM720 per m². Hitung kos minimum bahan tangki itu." },
        answer: {
          en: "dA/dr = 4πr − 125π/(2r²) = 0 → r³ = 125/8 → r = 2.5 m. A_min = 2(3.142)(6.25) + 125(3.142)/5 = 117.825 m² → Cost = 117.825 × 720 = RM84,834.",
          ms: "r = 2.5 m → A_min = 117.825 m² → Kos = RM84,834.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "addm-2023-k2-q4",
    section: "A",
    questionNumber: 4,
    totalMarks: 8,
    stem: {
      en: "Diagram 2 shows y = tan x + c for 0 ≤ x ≤ p with y-intercept −1 and endpoint (p, −2) on the third branch.",
      ms: "Rajah 2 menunjukkan graf y = tan x + c bagi 0 ≤ x ≤ p dengan pintasan-y = −1 dan titik akhir (p, −2).",
    },
    parts: [
      {
        label: "4(a)",
        prompt: { en: "State the values of c and p.", ms: "Nyatakan nilai c dan nilai p." },
        answer: { en: "c = −1; tan p − 1 = −2 → tan p = −1 in (3π/2, 2π) → p = 7π/4.", ms: "c = −1, p = 7π/4." },
        marks: 2,
      },
      {
        label: "4(b)(i)-(ii)",
        prompt: {
          en: "Solve 2 cos x = −1 for π ≤ x ≤ 3π. Sketch y = 2 cos x for 0 ≤ x ≤ 2π and draw a line to find the range of x where cos x < −1/2.",
          ms: "Selesaikan 2 kos x = −1 bagi π ≤ x ≤ 3π. Lakar y = 2 kos x (0 ≤ x ≤ 2π) dan cari julat x bagi kos x < −1/2.",
        },
        answer: {
          en: "(i) cos x = −1/2 → x = 4π/3, 8π/3. (ii) Draw y = −1 on y = 2 cos x: curve lies below y = −1 for 2π/3 < x < 4π/3.",
          ms: "(i) x = 4π/3, 8π/3. (ii) Lukis y = −1 → julat 2π/3 < x < 4π/3.",
        },
        marks: 6,
      },
    ],
  },
  {
    id: "addm-2023-k2-q5",
    section: "A",
    questionNumber: 5,
    totalMarks: 8,
    stem: {
      en: "Given (2x + 3) is a factor of f(x) = x(5 − 2x) + m.",
      ms: "Diberi (2x + 3) ialah faktor bagi f(x) = x(5 − 2x) + m.",
    },
    parts: [
      {
        label: "5(a)",
        prompt: { en: "Find the value of m.", ms: "Cari nilai m." },
        answer: { en: "f(−3/2) = (−3/2)(8) + m = 0 → −12 + m = 0 → m = 12.", ms: "m = 12." },
        marks: 2,
      },
      {
        label: "5(b)-(c)",
        prompt: {
          en: "Express f(x) as a(x − h)² + k by completing the square and sketch for 0 ≤ x ≤ 4. On the same axes, sketch g(x) = (a − 1)(x − h)² + k.",
          ms: "Ungkapkan f(x) = a(x − h)² + k dan lakar bagi 0 ≤ x ≤ 4. Pada paksi sama, lakar g(x) = (a − 1)(x − h)² + k.",
        },
        answer: {
          en: "f(x) = −2(x − 5/4)² + 121/8 (max (5/4, 15.125), y-int 12, f(4) = 0). g(x) = −3(x − 5/4)² + 121/8 shares the same vertex (5/4, 121/8) but is narrower.",
          ms: "f(x) = −2(x − 5/4)² + 121/8; g(x) = −3(x − 5/4)² + 121/8 lebih tirus dengan puncak sama.",
        },
        marks: 6,
      },
    ],
  },
  {
    id: "addm-2023-k2-q6",
    section: "A",
    questionNumber: 6,
    totalMarks: 7,
    stem: {
      en: "Two GPs A (first term 8) and B (first term 4) have the same sum to infinity. The sum of their 3rd terms is 9/4, and the 10th term of A is negative.",
      ms: "Dua JG A (a = 8) dan B (a = 4) mempunyai hasil tambah hingga ketakterhinggaan sama. T₃(A) + T₃(B) = 9/4 dan T₁₀(A) negatif.",
    },
    parts: [
      {
        label: "6",
        prompt: { en: "A student claims S₄(A) > S₄(B). Is this correct? Justify.", ms: "Seorang murid menyatakan S₄(A) > S₄(B). Adakah benar? Justifikasikan." },
        answer: {
          en: "8/(1−r_A) = 4/(1−r_B) → r_A = 2r_B − 1. 8r_A² + 4r_B² = 9/4 → 144r_B² − 128r_B + 23 = 0 → r_B = 1/4, r_A = −1/2 (since T₁₀ < 0 → r_A < 0). S₄(A) = 8(1 − 1/16)/(3/2) = 5; S₄(B) = 4(1 − 1/256)/(3/4) = 5.3125. Statement is FALSE (5 < 5.3125).",
          ms: "r_A = −1/2, r_B = 1/4 → S₄(A) = 5, S₄(B) = 5.3125. Pernyataan SALAH.",
        },
        marks: 7,
      },
    ],
  },
  {
    id: "addm-2023-k2-q7",
    section: "A",
    questionNumber: 7,
    totalMarks: 9,
    stem: {
      en: "Diagram 3 shows four sectors (BAD centre A, BCD centre C, PBQ centre B, PDQ centre D) around square ABCD (AB = 5 cm). Line PQ passing through A and C has length 23 cm. [π = 3.142]",
      ms: "Rajah 3 menunjukkan empat sektor (BAD pusat A, BCD pusat C, PBQ pusat B, PDQ pusat D) bersama segi empat sama ABCD (AB = 5 cm), panjang PQ = 23 cm. [π = 3.142]",
    },
    parts: [
      {
        label: "7(a)",
        prompt: { en: "Find ∠PBQ in radians (2 d.p.).", ms: "Cari ∠PBQ dalam radian (2 t.p.)." },
        answer: {
          en: "Midpoint M of AC: PM = 11.5 cm, BM = 5/√2 = 3.5355 cm. ∠PBQ = 2 arctan(11.5 / (5/√2)) = 2.55 rad.",
          ms: "∠PBQ = 2 tan⁻¹(11.5 / (5/√2)) = 2.55 rad.",
        },
        marks: 3,
      },
      {
        label: "7(b)(i)-(ii)",
        prompt: { en: "Find the outside perimeter and the area of the shaded region.", ms: "Cari perimeter luar dan luas kawasan berlorek." },
        answer: {
          en: "Radius PB = √(11.5² + 12.5) = 12.0312 cm. Outside perimeter = 2(12.0312)(2.549) = 61.34 cm (or 61.36 cm with 2.55). Lens area = 2[½(12.0312)²(2.549) − ½(23)(3.5355)] = 287.08 cm². Unshaded = 25 + 2(¾π(25)) = 142.83 cm² → Shaded = 144.26 cm².",
          ms: "Perimeter luar ≈ 61.36 cm; Luas berlorek = 287.08 − 142.83 = 144.25 cm².",
        },
        marks: 6,
      },
    ],
  },
  {
    id: "addm-2023-k2-q8",
    section: "B",
    questionNumber: 8,
    totalMarks: 10,
    stem: {
      en: "Diagram 4 shows curve y = x² − 9 and tangent x/5 − y/10 = 1 at A(p, y).",
      ms: "Rajah 4 menunjukkan lengkung y = x² − 9 dan tangen x/5 − y/10 = 1 pada titik A(p, y).",
    },
    parts: [
      {
        label: "8(a)",
        prompt: { en: "Find the value of p.", ms: "Cari nilai p." },
        answer: { en: "Tangent y = 2x − 10 has gradient 2. dy/dx = 2x = 2 → p = 1.", ms: "dy/dx = 2x = 2 → p = 1." },
        marks: 2,
      },
      {
        label: "8(b)-(c)",
        prompt: {
          en: "Find the area of the shaded region (between curve, tangent, and x-axis for x ≥ 1), and the volume generated (in terms of π) when it is revolved 180° about the y-axis.",
          ms: "Cari luas rantau berlorek, dan isi padu janaan apabila dikisarkan 180° pada paksi-y.",
        },
        answer: {
          en: "(b) Triangle area from x=1 to 5 is ½(4)(8) = 16; |∫₁³(x² − 9)dx| = 28/3 → Shaded area = 16 − 28/3 = 20/3 (6⅔) units². (c) V = ½π ∫₋₈⁰ [(y + 10)²/4 − (y + 9)] dy = ½π(248/3 − 40) = (64/3)π units³.",
          ms: "(b) Luas = 16 − 28/3 = 20/3 unit². (c) Isi padu = (64/3)π unit³.",
        },
        marks: 8,
      },
    ],
  },
  {
    id: "addm-2023-k2-q9",
    section: "B",
    questionNumber: 9,
    totalMarks: 10,
    stem: {
      en: "Binomial and normal distributions (bus students & pond fish).",
      ms: "Taburan binomial dan taburan normal (murid bas & ikan kolam).",
    },
    parts: [
      {
        label: "9(a)",
        prompt: { en: "75% of students go by bus. Out of 8 chosen, find P(at most 2 do NOT go by bus).", ms: "75% murid menaiki bas. Jika 8 dipilih, cari P(selebih-lebihnya 2 tidak menaiki bas)." },
        answer: { en: "p = 0.25, n = 8: P(X ≤ 2) = P(0) + P(1) + P(2) = 0.1001 + 0.2670 + 0.3115 = 0.6785.", ms: "P(X ≤ 2) = 0.6785." },
        marks: 3,
      },
      {
        label: "9(b)(i)-(ii)",
        prompt: {
          en: "Fish mass X ~ N(1.5, 0.4²): Grade A (x > 2), Grade B (k ≤ x ≤ 2), Grade C (x < k). Find P(Grade A). Given 72.84% are Grade B, sketch standard normal curve and find k.",
          ms: "Jisim ikan X ~ N(1.5, 0.4²): Gred A (x > 2), Gred B (k ≤ x ≤ 2). Cari P(Gred A), lakar graf taburan normal piawai bagi 72.84% gred B, dan cari nilai k.",
        },
        answer: {
          en: "(i) P(X > 2) = P(Z > 1.25) = 0.1056. (ii) P(X < k) = 1 − 0.7284 − 0.1056 = 0.1660 → z = −0.97 → k = 1.5 − 0.4(0.97) = 1.112 kg.",
          ms: "(i) 0.1056. (ii) P(Z < z) = 0.1660 → z = −0.97 → k = 1.112 kg.",
        },
        marks: 7,
      },
    ],
  },
  {
    id: "addm-2023-k2-q10",
    section: "B",
    questionNumber: 10,
    totalMarks: 10,
    stem: {
      en: "Diagram 5 shows A(−1, 0), B(2, 6), C(h, 2), and D where B, C, D are collinear with BC : CD = 1 : 3.",
      ms: "Rajah 5 menunjukkan A(−1, 0), B(2, 6), C(h, 2) dan D segaris dengan BC : CD = 1 : 3.",
    },
    parts: [
      {
        label: "10(a)(i)-(ii)",
        prompt: { en: "Find D in terms of h, and calculate h if Area ΔACD = 27 units².", ms: "Cari koordinat D dalam sebutan h dan hitung h jika luas ΔACD = 27 unit²." },
        answer: {
          en: "C = (3B + D)/4 → D = 4C − 3B = (4h − 6, −10). Area ΔACD = ½|−2 − (−10h) − (4h−6)(0) + ...| → ½|6h − 22| = 27 (Wait: |−1(2) + h(−10) + (4h−6)(0) − (0 + 2(4h−6) + 10)| = |−18h| = 54 → h = 3 (positive x in Diagram 5)).",
          ms: "D(4h − 6, −10). Luas ΔACD = ½|−18h| = 27 → h = 3.",
        },
        marks: 5,
      },
      {
        label: "10(b)(i)-(ii)",
        prompt: {
          en: "P(x, y) is equidistant from B and D; find locus P using distance formula. Locus P cuts y-axis at E; determine if BA and CE are parallel.",
          ms: "Lokus P sama jarak dari B dan D; cari persamaan lokus P dan tentukan sama ada garis BA dan CE selari.",
        },
        answer: {
          en: "With h = 3, D(6, −10). (x − 2)² + (y − 6)² = (x − 6)² + (y + 10)² → 8x − 32y − 96 = 0 → x − 4y − 12 = 0. E(0, −3). m_BA = 6/3 = 2; m_CE = (2 − (−3))/(3 − 0) = 5/3 ≠ 2 → NOT parallel.",
          ms: "Lokus P: x − 4y − 12 = 0 → E(0, −3). m_BA = 2 ≠ m_CE = 5/3 → tidak selari.",
        },
        marks: 5,
      },
    ],
  },
  {
    id: "addm-2023-k2-q11",
    section: "B",
    questionNumber: 11,
    totalMarks: 10,
    stem: {
      en: "Table 2 gives x = 2.40, 3.16, 3.98, 6.31, 10.00, 18.20 and y = 1.26, 1.59, 2.52, 3.98, 8.91, 19.96, related by xᵃ = by.",
      ms: "Jadual 2 memberi nilai x dan y yang dihubungkan oleh persamaan xᵃ = by.",
    },
    parts: [
      {
        label: "11(a)-(b)",
        prompt: { en: "Construct table of log₁₀x and log₁₀y, and plot log₁₀y against log₁₀x with line of best fit.", ms: "Bina jadual log₁₀x dan log₁₀y, dan plot log₁₀y melawan log₁₀x dengan garis penyuaian terbaik." },
        answer: {
          en: "log₁₀x: 0.38, 0.50, 0.60, 0.80, 1.00, 1.26; log₁₀y: 0.10, 0.20, 0.40, 0.60, 0.95, 1.30. Straight line with gradient ≈ 1.38 and vertical intercept ≈ −0.45.",
          ms: "log₁₀x: 0.38..1.26; log₁₀y: 0.10..1.30.",
        },
        marks: 6,
      },
      {
        label: "11(c)",
        prompt: { en: "Write xᵃ = by in linear form and find a and b from the graph.", ms: "Tulis xᵃ = by dalam bentuk linear dan cari nilai a dan b." },
        answer: {
          en: "log₁₀ y = a log₁₀ x − log₁₀ b. Gradient a ≈ 1.38; −log₁₀ b ≈ −0.45 → b ≈ 10⁰·⁴⁵ ≈ 2.82.",
          ms: "log₁₀ y = a log₁₀ x − log₁₀ b → a ≈ 1.38, b ≈ 2.82.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "addm-2023-k2-q12",
    section: "C",
    questionNumber: 12,
    totalMarks: 10,
    stem: {
      en: "Diagram 6 shows vertical wall ABCD (AB = 35 cm, AD = 4 cm) and horizontal parallelogram floor CDEF with ∠EFD = 30° and ∠DFC = 80°.",
      ms: "Rajah 6 menunjukkan dinding tegak ABCD (AB = 35 cm, AD = 4 cm) dan lantai selari CDEF dengan ∠EFD = 30° dan ∠DFC = 80°.",
    },
    parts: [
      {
        label: "12(a)(i)-(ii)",
        prompt: { en: "Calculate CF and the area of ΔACE.", ms: "Hitung panjang CF dan luas ΔACE." },
        answer: {
          en: "In ΔDFC: ∠FDC = 30°, CF = 35 sin 30° / sin 80° = 17.77 cm. AC = √(4² + 35²) = 35.23 cm; AE = √(4² + 17.77²) = 18.21 cm; CE = √(35² + 17.77² − 2(35)(17.77)cos 110°) = 44.34 cm. By Heron's formula, Area ΔACE = 305.38 cm².",
          ms: "CF = 17.77 cm; AC = 35.23 cm, AE = 18.21 cm, CE = 44.34 cm → Luas ΔACE = 305.38 cm².",
        },
        marks: 6,
      },
      {
        label: "12(b)",
        prompt: { en: "A 5 cm pole EG stands obliquely at E; stick AG joins G to A with ∠EAG = 15°. Find the minimum length of the stick.", ms: "Tiang EG sepanjang 5 cm di bucu E disambung oleh kayu AG ke A dengan ∠EAG = 15°. Cari panjang minimum kayu AG." },
        answer: {
          en: "sin∠AGE = (18.2146 sin 15°)/5 = 0.9429 → obtuse ∠AGE = 109.46° (gives smallest ∠AEG = 55.54°). Minimum AG = 5 sin 55.54° / sin 15° = 15.93 cm.",
          ms: "∠AGE cakah = 109.46°, ∠AEG = 55.54° → AG minimum = 15.93 cm.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "addm-2023-k2-q13",
    section: "C",
    questionNumber: 13,
    totalMarks: 10,
    stem: {
      en: "Diagram 7 shows a quadratic velocity-time graph passing through (0, 0), (5, 0), and (6, 12).",
      ms: "Rajah 7 menunjukkan graf halaju-masa kuadratik melalui (0, 0), (5, 0) dan (6, 12).",
    },
    parts: [
      {
        label: "13(a)(i)-(ii)",
        prompt: { en: "State when the particle stops instantaneously and when it moves left.", ms: "Nyatakan masa berhenti seketika dan julat masa bergerak ke kiri." },
        answer: { en: "(i) t = 0 s and t = 5 s. (ii) 0 < t < 5 s.", ms: "(i) t = 0 s, 5 s. (ii) 0 < t < 5 s." },
        marks: 2,
      },
      {
        label: "13(b)(i)-(iii)",
        prompt: {
          en: "Show v = 2t² − 10t; find acceleration at t = 2 s; and find total distance from t = p (max speed before reversal) to t = 6 s.",
          ms: "Tunjukkan v = 2t² − 10t; cari pecutan pada t = 2 s; dan jarak dilalui dari t = p (halaju maksimum sebelum tukar arah) hingga t = 6 s.",
        },
        answer: {
          en: "(i) v = kt(t − 5); at (6, 12), 6k = 12 → k = 2 → v = 2t² − 10t. (ii) a = 4t − 10 → a(2) = −2 m s⁻². (iii) p = 2.5 s. Distance = |∫₂.₅⁵ (2t² − 10t)dt| + ∫₅⁶ (2t² − 10t)dt = 20.833 + 5.667 = 26.5 m.",
          ms: "(i) v = 2t² − 10t. (ii) a(2) = −2 m s⁻². (iii) p = 2.5 s → jarak = 20.833 + 5.667 = 26.5 m.",
        },
        marks: 8,
      },
    ],
  },
  {
    id: "addm-2023-k2-q14",
    section: "C",
    questionNumber: 14,
    totalMarks: 10,
    stem: {
      en: "Julie produces x Mal dolls (cost RM16.80) and y Tod dolls (cost RM14.00): I. x + y < p; II. y > q (from graph sheet p.35, omitted in PDF); III. y ≤ 2x.",
      ms: "Julie menghasilkan x anak patung Mal (RM16.80) dan y Tod (RM14.00): I. x + y < p; II. y > q (graf hal. 35); III. y ≤ 2x.",
    },
    parts: [
      {
        label: "14(a)-(b)",
        prompt: { en: "State p and q from the exam graph sheet, write constraint III, and shade region R.", ms: "Nyatakan p dan q daripada kertas graf, tulis ketaksamaan III dan lorek rantau R." },
        answer: {
          en: "Constraint III: y ≤ 2x (solid line through (0,0), shade below). Note: p (x+y=p intercept) and q (horizontal boundary y=q) are read directly from the printed graph sheet (p.35, omitted in the source PDF).",
          ms: "Ketaksamaan III: y ≤ 2x. Nota: p dan q dibaca daripada graf pada halaman 35 kertas peperiksaan asal.",
        },
        marks: 5,
      },
      {
        label: "14(c)(i)-(ii)",
        prompt: {
          en: "Determine possible numbers of Mal dolls when Tod : Mal = 3 : 2 (y = 1.5x), and express total cost k in terms of x and y.",
          ms: "Tentukan bilangan mungkin anak patung Mal apabila nisbah Tod : Mal = 3 : 2, dan ungkapkan jumlah kos k dalam sebutan x dan y.",
        },
        answer: {
          en: "(i) Test integer points along y = 1.5x inside region R (x even, q < 1.5x and 2.5x < p). (ii) Objective function: k = 16.80x + 14.00y; evaluate at the upper-right feasible integer point inside R.",
          ms: "(i) Titik integer pada y = 1.5x dalam rantau R. (ii) Fungsi objektif: k = 16.80x + 14.00y.",
        },
        marks: 5,
      },
    ],
  },
  {
    id: "addm-2023-k2-q15",
    section: "C",
    questionNumber: 15,
    totalMarks: 10,
    stem: {
      en: "Table 4 (2023 based on 2021): A(25→27.5, I=x, w=3), B(16→18, I=112.5, w=2), C(y→22.5, I=150, w=m), D(7.5→9, I=120, w=4).",
      ms: "Jadual 4 (2023 berasaskan 2021): A(25→27.5, I=x, w=3), B(16→18, I=112.5, w=2), C(y→22.5, I=150, w=m), D(7.5→9, I=120, w=4).",
    },
    parts: [
      {
        label: "15(a)-(b)",
        prompt: { en: "Find x, y, and m (given composite index in 2023 is 127.5).", ms: "Cari nilai x, y dan m (indeks gubahan 2023 = 127.5)." },
        answer: {
          en: "x = (27.5/25)×100 = 110; y = 22.5/1.5 = RM15.00. (330 + 225 + 150m + 480)/(9 + m) = 127.5 → 22.5m = 112.5 → m = 5.",
          ms: "x = 110, y = RM15.00, m = 5.",
        },
        marks: 5,
      },
      {
        label: "15(c)(i)-(iii)",
        prompt: {
          en: "Cake price rises 20% from 2023 to 2025. Find 2025 composite index (base 2021), 2025 cake price (if RM100 in 2021), and % increase of ingredient C from 2021 to 2025 if others are unchanged from 2023.",
          ms: "Harga kek naik 20% dari 2023 ke 2025. Cari indeks gubahan 2025 (asas 2021), harga 2025 (jika RM100 pada 2021), dan peratus kenaikan C dari 2021 ke 2025.",
        },
        answer: {
          en: "(i) I₂₀₂₅ = 127.5 × 1.20 = 153. (ii) Price = RM153. (iii) (1035 + 5 I_C)/14 = 153 → 5 I_C = 1107 → I_C = 221.4 → 121.4% increase.",
          ms: "(i) 153. (ii) RM153. (iii) I_C = 221.4 → kenaikan 121.4%.",
        },
        marks: 5,
      },
    ],
  },
];

export function getAddmaths2023K2QuizItems(): QuizItem[] {
  return [
    {
      id: "addm-2023-draw-trig-k1",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2023 K1 • Q15(b)-(c) Drawing [4m]",
      question: {
        en: "Paper 1 Graphing Task (Q15b)-(c): Draw y + 3 sin(3x/2) = 1 (i.e. y = 1 − 3 sin(3x/2)) for 0 ≤ x ≤ 2π, and add the straight line y = 3 − 4x/π to locate the intersection at x ≈ 0.63π.",
        ms: "Tugas Graf Kertas 1 (S15b)-(c): Lukis graf y = 1 − 3 sin(3x/2) bagi 0 ≤ x ≤ 2π dan garis lurus y = 3 − 4x/π untuk mencari persilangan x ≈ 0.63π.",
      },
      options: [{ id: "draw-ok", text: { en: "Drawn & checked", ms: "Dilukis & disemak" }, correct: true }],
      drawingChecklist: [
        { en: "Smooth inverted sine wave starting at (0, 1), dipping to (π/3, −2), peaking at (π, 4), dipping to (5π/3, −2), ending at (2π, 1)", ms: "Gelombang sinus melalui (0,1), minimum (π/3,−2), puncak (π,4), minimum (5π/3,−2) dan (2π,1)" },
        { en: "Straight line y = 3 − 4x/π drawn from (0, 3) through (3π/4, 0) intersecting curve once near x ≈ 0.63π", ms: "Garis lurus y = 3 − 4x/π melalui (0, 3) dan (3π/4, 0) bersilang dekat x ≈ 0.63π" },
      ],
      sampleAnswer: {
        en: "Plot key points for y = 1 − 3 sin(3x/2) at intervals of π/6, draw smooth curve, and draw straight line from (0, 3) to (π, −1) to read x ≈ 0.63π.",
        ms: "Plot titik y = 1 − 3 sin(3x/2) setiap π/6, lukis lengkung licin dan garis lurus dari (0, 3) ke (π, −1) pada x ≈ 0.63π.",
      },
      explanation: {
        en: "1.5 cycles over [0, 2π] oscillating between −2 and 4 around midline y = 1.",
        ms: "1.5 kitaran pada [0, 2π] antara y = −2 dan 4.",
      },
    },
    {
      id: "addm-2023-draw-trig-k2",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2023 K2 • Q4(b)(ii) Drawing [3m]",
      question: {
        en: "Paper 2 Sketching Task (Q4b)(ii): Sketch y = 2 cos x for 0 ≤ x ≤ 2π and draw the line y = −1 to indicate the region where cos x < −1/2.",
        ms: "Tugas Melakar Kertas 2 (S4b)(ii): Lakar y = 2 kos x bagi 0 ≤ x ≤ 2π dan lukis garis lurus y = −1 untuk mencari julat x bagi kos x < −1/2.",
      },
      options: [{ id: "draw-ok", text: { en: "Drawn & checked", ms: "Dilukis & disemak" }, correct: true }],
      drawingChecklist: [
        { en: "Cosine curve from (0, 2) through (π/2, 0), (π, −2), (3π/2, 0) to (2π, 2)", ms: "Lengkung kosinus melalui (0, 2), (π/2, 0), (π, −2), (3π/2, 0) dan (2π, 2)" },
        { en: "Horizontal line y = −1 cutting curve at 2π/3 and 4π/3", ms: "Garis mengufuk y = −1 menyilang pada 2π/3 dan 4π/3" },
      ],
      sampleAnswer: {
        en: "Sketch 1 cycle of y = 2 cos x spanning [−2, 2], draw horizontal line y = −1, and mark 2π/3 < x < 4π/3.",
        ms: "Lakar satu kitaran y = 2 kos x dan garis y = −1; tandakan julat 2π/3 < x < 4π/3.",
      },
      explanation: {
        en: "2 cos x < −1 corresponds to the trough below y = −1.",
        ms: "2 kos x < −1 sepadan dengan bahagian lengkung di bawah y = −1.",
      },
    },
    {
      id: "addm-2023-draw-quad-k2",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2023 K2 • Q5(b)-(c) Drawing [3m]",
      question: {
        en: "Paper 2 Sketching Task (Q5b)-(c): Sketch f(x) = −2(x − 5/4)² + 121/8 for 0 ≤ x ≤ 4, and on the same axes sketch & label g(x) = −3(x − 5/4)² + 121/8.",
        ms: "Tugas Melakar Kertas 2 (S5b)-(c): Lakar f(x) = −2(x − 5/4)² + 121/8 bagi 0 ≤ x ≤ 4, dan pada paksi sama lakar & label g(x) = −3(x − 5/4)² + 121/8.",
      },
      options: [{ id: "draw-ok", text: { en: "Drawn & checked", ms: "Dilukis & disemak" }, correct: true }],
      drawingChecklist: [
        { en: "Both inverted parabolas share maximum vertex (5/4, 121/8)", ms: "Kedua-dua parabola terbalik berkongsi titik maksimum (5/4, 121/8)" },
        { en: "f(x) starts at (0, 12) and ends at (4, 0); g(x) is narrower with lower y-intercept (0, 83/8) and steeper drop", ms: "f(x) melalui (0, 12) dan (4, 0); g(x) lebih tirus di dalam f(x)" },
      ],
      sampleAnswer: {
        en: "Draw f(x) from (0, 12) up to max (1.25, 15.125) down to (4, 0); draw narrower g(x) sharing vertex (1.25, 15.125) inside f(x).",
        ms: "Lakar f(x) dari (0, 12) ke puncak (1.25, 15.125) hingga (4, 0); lakar g(x) lebih sempit berkongsi puncak sama.",
      },
      explanation: {
        en: "|−3| > |−2| makes g(x) narrower than f(x) around the same vertex.",
        ms: "|−3| > |−2| menjadikan graf g(x) lebih tirus daripada f(x).",
      },
    },
    {
      id: "addm-2023-draw-norm-k2",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2023 K2 • Q9(b)(ii) Drawing [2m]",
      question: {
        en: "Paper 2 Sketching Task (Q9b)(ii): Sketch the standard normal distribution graph representing 72.84% of Grade B fish (k ≤ X ≤ 2, where mean = 1.5, SD = 0.4), and state the shaded region in probability notation.",
        ms: "Tugas Melakar Kertas 2 (S9b)(ii): Lakar graf taburan normal piawai bagi 72.84% ikan gred B (k ≤ X ≤ 2) dan nyatakan dalam tatatanda kebarangkalian.",
      },
      options: [{ id: "draw-ok", text: { en: "Drawn & checked", ms: "Dilukis & disemak" }, correct: true }],
      drawingChecklist: [
        { en: "Standard normal bell curve centred at 0 with negative z₁ (= −0.97) and positive 1.25", ms: "Lengkung normal piawai berpusat 0 dengan z₁ negatif (−0.97) dan 1.25 positif" },
        { en: "Central region shaded and labelled P(−0.97 ≤ Z ≤ 1.25) = 0.7284", ms: "Rantau tengah dilorek dan ditulis P(z₁ ≤ Z ≤ 1.25) = 0.7284" },
      ],
      sampleAnswer: {
        en: "Draw bell curve around z = 0, shade between z = −0.97 and z = 1.25, and write P((k − 1.5)/0.4 ≤ Z ≤ 1.25) = 0.7284.",
        ms: "Lakar lengkung normal piawai, lorek antara z = −0.97 hingga 1.25, tulis P(−0.97 ≤ Z ≤ 1.25) = 0.7284.",
      },
      explanation: {
        en: "Standardising X = 2 gives z = 1.25; remaining left tail 0.1660 gives z = −0.97.",
        ms: "Penyeragaman X = 2 memberi z = 1.25 dan hujung kiri 0.1660 memberi z = −0.97.",
      },
    },
    {
      id: "addm-2023-typed-k2-q1-q5",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2023 K2 • Q1, Q3 & Q5 [20m]",
      question: {
        en: "Paper 2 Working (Q1, Q3, Q5): Solve 2p−q−r=6, p+2q−4r=8, 3p+q−r=2; find minimum cost of closed cylindrical tank (V = 125π/4, RM720/m²); and find m if (2x+3) divides x(5−2x)+m.",
        ms: "Kerja Kiraan Kertas 2 (S1, S3, S5): Selesaikan persamaan serentak; cari kos minimum tangki silinder; dan cari m jika (2x+3) faktor bagi x(5−2x)+m.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["0.4", "2/5", "-2.2", "-3", "84834", "12"],
      sampleAnswer: {
        en: "Q1: p = 0.4 (2/5), q = −2.2 (−11/5), r = −3. Q3: r = 2.5 m, A_min = 117.825 m², Min Cost = RM84,834. Q5: m = 12.",
        ms: "S1: p = 2/5, q = −11/5, r = −3. S3: Kos minimum = RM84,834. S5: m = 12.",
      },
      explanation: {
        en: "Q1: (0.4, −2.2, −3); Q3: RM84,834; Q5: m = 12.",
        ms: "S1: (0.4, −2.2, −3); S3: RM84,834; S5: m = 12.",
      },
    },
    {
      id: "addm-2023-typed-k2-q6-q10",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2023 K2 • Q6, Q8 & Q10 [27m]",
      question: {
        en: "Paper 2 Working (Q6, Q8, Q10): State S₄(A) and S₄(B) for the two GPs; find p, shaded area and 180° y-axis volume for y=x²−9 with tangent x/5−y/10=1; and find h, locus P, and whether BA ∥ CE.",
        ms: "Kerja Kiraan Kertas 2 (S6, S8, S10): Cari S₄(A) dan S₄(B); nilai p, luas dan isi padu kisaran 180° pada paksi-y; serta nilai h dan lokus P.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["5.3125", "20/3", "64/3", "h = 3", "not parallel", "tidak selari"],
      sampleAnswer: {
        en: "Q6: S₄(A) = 5, S₄(B) = 5.3125 (False). Q8: p = 1, Area = 20/3, Volume = (64/3)π. Q10: h = 3, Locus: x − 4y − 12 = 0, E(0, −3), BA and CE are not parallel.",
        ms: "S6: S₄(A) = 5, S₄(B) = 5.3125 (Salah). S8: p = 1, Luas = 20/3, Isi padu = (64/3)π. S10: h = 3, tidak selari.",
      },
      explanation: {
        en: "Q6: 5 vs 5.3125; Q8: p=1, 20/3, (64/3)π; Q10: h=3, not parallel.",
        ms: "S6: 5 vs 5.3125; S8: p=1, 20/3, (64/3)π; S10: h=3, tidak selari.",
      },
    },
    {
      id: "addm-2023-typed-k2-q12-q15",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2023 K2 • Q12, Q13 & Q15 [30m]",
      question: {
        en: "Paper 2 Working (Q12, Q13, Q15): Find Area ΔACE & min stick AG; find distance travelled by particle from t = p to t = 6 (v = 2t² − 10t); and find m, 2025 index & % increase of C for Table 4.",
        ms: "Kerja Kiraan Kertas 2 (S12, S13, S15): Luas ΔACE & AG minimum; jarak zarah dari t = p hingga 6s; serta nilai m, indeks 2025 dan % kenaikan C.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["305.38", "15.93", "26.5", "m = 5", "153", "121.4"],
      sampleAnswer: {
        en: "Q12: CF = 17.77 cm, Area ΔACE = 305.38 cm², min AG = 15.93 cm. Q13: p = 2.5 s, distance = 26.5 m. Q15: x = 110, y = RM15, m = 5, I₂₀₂₅ = 153 (RM153), % increase C = 121.4%.",
        ms: "S12: Luas = 305.38 cm², AG min = 15.93 cm. S13: jarak = 26.5 m. S15: m = 5, I = 153, kenaikan C = 121.4%.",
      },
      explanation: {
        en: "Key values: 305.38 cm², 15.93 cm; 26.5 m; m = 5, 153, 121.4%.",
        ms: "Nilai utama: 305.38 cm², 15.93 cm; 26.5 m; m = 5, 153, 121.4%.",
      },
    },
  ];
}
