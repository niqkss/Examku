import type { QuizItem } from "@/components/spm-quiz-runner";

import type { SpmQuestion } from "./spm-data";
import type { Paper2SectionQuestion } from "./spm-physics-2024";

export const ADDMATHS_2021_K1_QUESTIONS: SpmQuestion[] = [
  {
    id: "addm-2021-k1-1",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q1 [2m]",
    question: {
      en: "Diagram 1 shows an arc AB which subtends an angle of π/3 rad at the centre of circle O. The radius of the circle is 2 cm. Find the area, in cm², of major sector OAB in terms of π.",
      ms: "Rajah 1 menunjukkan lengkok AB yang mencangkum sudut π/3 rad pada pusat bulatan O. Jejari bulatan itu ialah 2 cm. Cari luas, dalam cm², sektor major OAB dalam sebutan π.",
    },
    options: [
      { id: "a", text: { en: "2π / 3", ms: "2π / 3" }, correct: false },
      { id: "b", text: { en: "10π / 3", ms: "10π / 3" }, correct: true },
      { id: "c", text: { en: "5π / 3", ms: "5π / 3" }, correct: false },
      { id: "d", text: { en: "4π / 3", ms: "4π / 3" }, correct: false },
    ],
    explanation: {
      en: "Major angle = 2π − π/3 = 5π/3 rad. Area = ½ r² θ = ½ (2)² (5π/3) = 10π/3 cm².",
      ms: "Sudut sektor major = 2π − π/3 = 5π/3 rad. Luas = ½ j² θ = ½ (2)² (5π/3) = 10π/3 cm².",
    },
  },
  {
    id: "addm-2021-k1-2",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q2 [4m]",
    question: {
      en: "Diagram 2 shows a straight line graph of ln y against ln x passing through points (2, 1) and (5, 7). Express y in terms of x.",
      ms: "Rajah 2 menunjukkan graf garis lurus ln y melawan ln x yang melalui titik (2, 1) dan (5, 7). Ungkapkan y dalam sebutan x.",
    },
    options: [
      { id: "a", text: { en: "y = e⁻³ x²", ms: "y = e⁻³ x²" }, correct: true },
      { id: "b", text: { en: "y = e³ x²", ms: "y = e³ x²" }, correct: false },
      { id: "c", text: { en: "y = 2x − 3", ms: "y = 2x − 3" }, correct: false },
      { id: "d", text: { en: "y = e⁻² x³", ms: "y = e⁻² x³" }, correct: false },
    ],
    explanation: {
      en: "Gradient m = (7 − 1)/(5 − 2) = 2. Using (2, 1): 1 = 2(2) + c → c = −3. Thus ln y = 2 ln x − 3 = ln(x²) + ln(e⁻³) → y = e⁻³ x².",
      ms: "Kecerunan m = (7 − 1)/(5 − 2) = 2. Pintasan c = 1 − 2(2) = −3. Maka ln y = 2 ln x − 3 → y = e⁻³ x².",
    },
  },
  {
    id: "addm-2021-k1-3",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q3 [5m]",
    question: {
      en: "In a geometric progression, the first term is 217 and the common ratio is 2/3. Find (a) the maximum value of n such that Sₙ < 650, and (b) the difference between the 5th term and the sum to infinity.",
      ms: "Dalam suatu janjang geometri, sebutan pertama ialah 217 dan nisbah sepunya ialah 2/3. Cari (a) nilai maksimum bagi n dengan keadaan Sₙ < 650, dan (b) beza antara sebutan ke-5 dan hasil tambah semua sebutan janjang itu.",
    },
    options: [
      { id: "a", text: { en: "(a) n = 16, (b) 608 11/81", ms: "(a) n = 16, (b) 608 11/81" }, correct: false },
      { id: "b", text: { en: "(a) n = 15, (b) 651", ms: "(a) n = 15, (b) 651" }, correct: false },
      { id: "c", text: { en: "(a) n = 15, (b) 49259/81 (608.14)", ms: "(a) n = 15, (b) 49259/81 (608.14)" }, correct: true },
      { id: "d", text: { en: "(a) n = 14, (b) 42.86", ms: "(a) n = 14, (b) 42.86" }, correct: false },
    ],
    explanation: {
      en: "(a) 217[1 − (2/3)ⁿ]/(1/3) < 650 → 651[1 − (2/3)ⁿ] < 650 → (2/3)ⁿ > 1/651 → n < 15.98 → max n = 15. (b) T₅ = 217(2/3)⁴ = 3472/81; S∞ = 217/(1/3) = 651. Difference = 651 − 3472/81 = 49259/81 ≈ 608.14.",
      ms: "(a) (2/3)ⁿ > 1/651 → n < 15.98 → n maksimum = 15. (b) T₅ = 3472/81, S∞ = 651. Beza = 651 − 3472/81 = 49259/81 ≈ 608.14.",
    },
  },
  {
    id: "addm-2021-k1-4",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q4 [4m]",
    question: {
      en: "The equation of a curve is y = x + 2x⁻². (a) Find the gradient function dy/dx. (b) A tangent line at point P is perpendicular to y + 2x = 0. Find the coordinates of P.",
      ms: "Persamaan suatu lengkung ialah y = x + 2x⁻². (a) Cari fungsi kecerunan dy/dx. (b) Satu garis lurus menyentuh lengkung pada P dan berserenjang dengan y + 2x = 0. Cari koordinat P.",
    },
    options: [
      { id: "a", text: { en: "dy/dx = 1 − 4x⁻³, P(2, 5/2)", ms: "dy/dx = 1 − 4x⁻³, P(2, 5/2)" }, correct: true },
      { id: "b", text: { en: "dy/dx = 1 − 2x⁻³, P(2, 3)", ms: "dy/dx = 1 − 2x⁻³, P(2, 3)" }, correct: false },
      { id: "c", text: { en: "dy/dx = 1 + 4x⁻³, P(−2, −3/2)", ms: "dy/dx = 1 + 4x⁻³, P(−2, −3/2)" }, correct: false },
      { id: "d", text: { en: "dy/dx = 1 − 4x⁻³, P(1, 3)", ms: "dy/dx = 1 − 4x⁻³, P(1, 3)" }, correct: false },
    ],
    explanation: {
      en: "(a) dy/dx = 1 − 4x⁻³. (b) Gradient of y = −2x is −2 → tangent gradient = 1/2. Solving 1 − 4/x³ = 1/2 gives x³ = 8 → x = 2, y = 2 + 2/4 = 5/2 → P(2, 5/2).",
      ms: "(a) dy/dx = 1 − 4x⁻³. (b) Kecerunan tangen = 1/2 → 1 − 4/x³ = 1/2 → x = 2, y = 5/2 → P(2, 5/2).",
    },
  },
  {
    id: "addm-2021-k1-5",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q5 [7m]",
    question: {
      en: "Given f(x) = x² + 3x − 4: (a) find the range of x such that f(x) > 0; (b) px + q − f(x) = 0 has roots α and β, and x² + rx + r = 10 has roots 2/α and 2/β. Express p in terms of q.",
      ms: "Diberi f(x) = x² + 3x − 4: (a) cari julat x dengan f(x) > 0; (b) px + q − f(x) = 0 berpunca α, β dan x² + rx + r = 10 berpunca 2/α, 2/β. Ungkapkan p dalam sebutan q.",
    },
    options: [
      { id: "a", text: { en: "−4 < x < 1; p = 21 − 5q", ms: "−4 < x < 1; p = 21 − 5q" }, correct: false },
      { id: "b", text: { en: "x < −4 or x > 1; p = 21 + 5q", ms: "x < −4 atau x > 1; p = 21 + 5q" }, correct: true },
      { id: "c", text: { en: "x < −4 or x > 1; p = 5q − 21", ms: "x < −4 atau x > 1; p = 5q − 21" }, correct: false },
      { id: "d", text: { en: "x < −1 or x > 4; p = 19 + 5q", ms: "x < −1 atau x > 4; p = 19 + 5q" }, correct: false },
    ],
    explanation: {
      en: "(a) (x + 4)(x − 1) > 0 → x < −4 or x > 1. (b) x² + (3 − p)x − (4 + q) = 0 → α + β = p − 3, αβ = −(4 + q). From x² + rx + (r − 10) = 0: 2(α+β)/(αβ) = −r → r = 2(p−3)/(4+q), and 4/(αβ) = r − 10 → r = 10 − 4/(4+q). Equating gives 2p − 6 = 10(4 + q) − 4 → p = 21 + 5q.",
      ms: "(a) (x + 4)(x − 1) > 0 → x < −4 atau x > 1. (b) r = 2(p−3)/(4+q) = 10 − 4/(4+q) → 2p − 6 = 36 + 10q → p = 21 + 5q.",
    },
  },
  {
    id: "addm-2021-k1-6",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q6 [6m]",
    question: {
      en: "Diagram 3 shows trapezium FECA (right angle at C). Sector ABHG is a quadrant with centre A and AHD is an arc with centre B. Given G is midpoint of AF, BC = CE = 8 cm, CD = 3DE, and π = 3.142, find ∠CBD (4 d.p.) and the perimeter of the shaded region (between FG, FE, ED, and arcs DH, HG).",
      ms: "Rajah 3 menunjukkan trapezium FECA (sudut tegak di C). Sektor ABHG ialah sukuan berpusat A dan lengkok AHD berpusat B. Diberi G titik tengah AF, BC = CE = 8 cm, CD = 3DE, π = 3.142. Cari ∠CBD (4 t.p.) dan perimeter kawasan berlorek.",
    },
    options: [
      { id: "a", text: { en: "∠CBD = 0.6435 rad, Perimeter = 53.38 cm", ms: "∠CBD = 0.6435 rad, Perimeter = 53.38 cm" }, correct: true },
      { id: "b", text: { en: "∠CBD = 0.9273 rad, Perimeter = 48.14 cm", ms: "∠CBD = 0.9273 rad, Perimeter = 48.14 cm" }, correct: false },
      { id: "c", text: { en: "∠CBD = 0.6435 rad, Perimeter = 43.38 cm", ms: "∠CBD = 0.6435 rad, Perimeter = 43.38 cm" }, correct: false },
      { id: "d", text: { en: "∠CBD = 0.7854 rad, Perimeter = 55.62 cm", ms: "∠CBD = 0.7854 rad, Perimeter = 55.62 cm" }, correct: false },
    ],
    explanation: {
      en: "CD = 6, DE = 2 → tan(∠CBD) = 6/8 = 0.75 → ∠CBD = 0.6435 rad. Radius BD = AB = √(8²+6²) = 10 cm → AG = GF = 10 cm. ΔABH is equilateral (r=10) so ∠HAB = ∠HBA = π/3. Arc GH = 10(π/6) = 5.2367 cm; ∠HBD = π − π/3 − 0.6435 = 1.4512 rad → Arc HD = 14.512 cm; FE = √(18² + 12²) = 21.633 cm. Total perimeter = 10 + 21.633 + 2 + 14.512 + 5.237 = 53.38 cm.",
      ms: "CD = 6, DE = 2 → ∠CBD = tan⁻¹(6/8) = 0.6435 rad. Jejari AB = BD = 10 cm. ΔABH sama sisi → lengkok GH = 10(π/6) = 5.237 cm, lengkok HD = 10(2π/3 − 0.6435) = 14.512 cm, FE = √(18²+12²) = 21.633 cm. Perimeter = 53.38 cm.",
    },
  },
  {
    id: "addm-2021-k1-7",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q7 [6m]",
    question: {
      en: "Parallelogram BCDE has E(1, 1) and B(5, 11). ED is parallel to the x-axis with displacement 11 m. (a) State |ED + DB + BE|. (b) Find resultant vector EC. (c) A boy runs from E to cone K(5, p) at constant velocity (3i + 4j) m s⁻¹ in t seconds; find t and p.",
      ms: "Segi empat selari BCDE mempunyai E(1, 1) dan B(5, 11), dengan ED selari paksi-x (11 m). Cari (a) |ED + DB + BE|, (b) vektor paduan EC, dan (c) nilai t dan p jika budak berlari dari E ke K(5, p) dengan halaju (3i + 4j) m s⁻¹ selama t saat.",
    },
    options: [
      { id: "a", text: { en: "(a) 0, (b) 15i + 10j, (c) t = 4/3, p = 19/3", ms: "(a) 0, (b) 15i + 10j, (c) t = 4/3, p = 19/3" }, correct: true },
      { id: "b", text: { en: "(a) 11, (b) 11i + 10j, (c) t = 4/3, p = 16/3", ms: "(a) 11, (b) 11i + 10j, (c) t = 4/3, p = 16/3" }, correct: false },
      { id: "c", text: { en: "(a) 0, (b) 15i + 11j, (c) t = 3/4, p = 4", ms: "(a) 0, (b) 15i + 11j, (c) t = 3/4, p = 4" }, correct: false },
      { id: "d", text: { en: "(a) 0, (b) 7i + 10j, (c) t = 5/3, p = 23/3", ms: "(a) 0, (b) 7i + 10j, (c) t = 5/3, p = 23/3" }, correct: false },
    ],
    explanation: {
      en: "(a) Closed loop vector sum = 0. (b) EB = 4i + 10j and BC = ED = 11i → EC = 15i + 10j. (c) EK = 4i + (p−1)j = t(3i + 4j) → 3t = 4 → t = 4/3 s; p − 1 = 4(4/3) → p = 19/3.",
      ms: "(a) Litar tertutup memberi magnitud 0. (b) EC = EB + ED = 15i + 10j. (c) 4 = 3t → t = 4/3; p − 1 = 16/3 → p = 19/3.",
    },
  },
  {
    id: "addm-2021-k1-8",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q8 [6m]",
    question: {
      en: "Point B(x, y) divides line segment AC in ratio m : n where A(3, 2), B(6, 0), and C(r, s). (i) State the range of values of r and s if m ≤ n. (ii) Find p if the line x/6 + y/p = 1 is parallel to AB.",
      ms: "Titik B membahagi tembereng AC dalam nisbah m : n dengan A(3, 2), B(6, 0) dan C(r, s). (i) Nyatakan julat nilai r dan s jika m ≤ n. (ii) Cari nilai p jika x/6 + y/p = 1 selari dengan AB.",
    },
    options: [
      { id: "a", text: { en: "r ≥ 9, s ≤ −2; p = −4", ms: "r ≥ 9, s ≤ −2; p = −4" }, correct: false },
      { id: "b", text: { en: "r ≤ 9, s ≥ −2; p = 4", ms: "r ≤ 9, s ≥ −2; p = 4" }, correct: false },
      { id: "c", text: { en: "r ≥ 9, s ≤ −2; p = 4", ms: "r ≥ 9, s ≤ −2; p = 4" }, correct: true },
      { id: "d", text: { en: "r ≥ 6, s ≤ 0; p = 9", ms: "r ≥ 6, s ≤ 0; p = 9" }, correct: false },
    ],
    explanation: {
      en: "6 = (3n + mr)/(m + n) → r = 6 + 3(n/m) ≥ 9 (since n/m ≥ 1); 0 = (2n + ms)/(m + n) → s = −2(n/m) ≤ −2. Gradient AB = (0−2)/(6−3) = −2/3; gradient of x/6 + y/p = 1 is −p/6 = −2/3 → p = 4.",
      ms: "r = 6 + 3(n/m) ≥ 9 dan s = −2(n/m) ≤ −2 kerana n/m ≥ 1. Kecerunan AB = −2/3 = −p/6 → p = 4.",
    },
  },
  {
    id: "addm-2021-k1-9",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q9 [5m]",
    question: {
      en: "Diagram 6 shows the shaded region bounded by y = x³ − 6x² + 12x − 6, y = g(x), and x = 2, intersecting at A(1, 1). Given the area under y = g(x) from x = 1 to 2 is [−x³ + 4x² − 4x]₁², find (a) g(x) and (b) the area of the shaded region.",
      ms: "Rajah 6 menunjukkan rantau berlorek dibatasi y = x³ − 6x² + 12x − 6, y = g(x) dan x = 2, bersilang pada A(1, 1). Diberi luas bawah y = g(x) ialah [−x³ + 4x² − 4x]₁². Cari (a) g(x) dan (b) luas rantau berlorek.",
    },
    options: [
      { id: "a", text: { en: "g(x) = −3x² + 8x − 4, Area = 3/4", ms: "g(x) = −3x² + 8x − 4, Luas = 3/4" }, correct: true },
      { id: "b", text: { en: "g(x) = −3x² + 8x − 4, Area = 5/4", ms: "g(x) = −3x² + 8x − 4, Luas = 5/4" }, correct: false },
      { id: "c", text: { en: "g(x) = −x³ + 4x² − 4x, Area = 1/4", ms: "g(x) = −x³ + 4x² − 4x, Luas = 1/4" }, correct: false },
      { id: "d", text: { en: "g(x) = −3x² + 4x − 4, Area = 3/2", ms: "g(x) = −3x² + 4x − 4, Luas = 3/2" }, correct: false },
    ],
    explanation: {
      en: "(a) Differentiating gives g(x) = −3x² + 8x − 4. (b) ∫₁²(x³ − 6x² + 12x − 6)dx = [x⁴/4 − 2x³ + 6x² − 6x]₁² = 0 − (−7/4) = 7/4. Area under g(x) = [−x³+4x²−4x]₁² = 0 − (−1) = 1. Shaded area = 7/4 − 1 = 3/4.",
      ms: "(a) g(x) = d/dx(−x³ + 4x² − 4x) = −3x² + 8x − 4. (b) Luas = 7/4 − 1 = 3/4 unit².",
    },
  },
  {
    id: "addm-2021-k1-10",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q10 [8m]",
    question: {
      en: "A 55,440 mm aluminium roll (width 500 mm) is cut into 72 AP sections (first sheet x mm, +20 mm each). Atan completed 2/3 of his task (48 sheets). Find the total length of the last 18 sheets cut, and which cylinder formed from the 72nd sheet gives maximum volume.",
      ms: "Gulungan aluminium 55,440 mm (lebar 500 mm) dipotong kepada 72 bahagian JA (pertama x mm, beza +20 mm). Atan menyiapkan 2/3 tugasnya. Hitung jumlah panjang 18 kepingan terakhir yang dipotong, dan silinder terbuka manakah daripada kepingan terakhir memberi isi padu maksimum.",
    },
    options: [
      { id: "a", text: { en: "14,940 mm; circumference 500 mm, height 1,480 mm", ms: "14,940 mm; lilitan 500 mm, tinggi 1,480 mm" }, correct: false },
      { id: "b", text: { en: "14,940 mm; circumference 1,480 mm, height 500 mm", ms: "14,940 mm; lilitan 1,480 mm, tinggi 500 mm" }, correct: true },
      { id: "c", text: { en: "18,360 mm; circumference 1,480 mm, height 500 mm", ms: "18,360 mm; lilitan 1,480 mm, tinggi 500 mm" }, correct: false },
      { id: "d", text: { en: "13,500 mm; circumference 1,480 mm, height 500 mm", ms: "13,500 mm; lilitan 1,480 mm, tinggi 500 mm" }, correct: false },
    ],
    explanation: {
      en: "S₇₂ = 36(2x + 71×20) = 55440 → x = 60 mm. Last 18 of 48 cut sheets = S₄₈ − S₃₀ = 24(120 + 47×20) − 15(120 + 29×20) = 25440 − 10500 = 14940 mm. Last sheet is 1480 mm × 500 mm; V = C²h/(4π) is largest when larger side 1480 mm forms circumference (height 500 mm).",
      ms: "S₇₂ = 55440 → x = 60 mm. 18 kepingan terakhir daripada 48 kepingan = S₄₈ − S₃₀ = 14940 mm. Isi padu silinder maksimum apabila panjang 1480 mm dijadikan lilitan dan tinggi 500 mm.",
    },
  },
  {
    id: "addm-2021-k1-11",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q11 [7m]",
    question: {
      en: "(a) Six numbered cards [1][2][5][6][7][9]: (i) ways to arrange all in a row; (ii) 4 cards arranged as a 2-digit/2-digit proper fraction with even cards side by side. (b) Minimum n in ᵐCₙ, and find p if ᵖC₃ = 26(p − 2).",
      ms: "(a) Enam kad [1][2][5][6][7][9]: (i) susunan semua kad dalam satu baris; (ii) 4 kad membentuk pecahan wajar dengan kad genap bersebelahan. (b) Nilai minimum n bagi ᵐCₙ, dan nilai p jika ᵖC₃ = 26(p − 2).",
    },
    options: [
      { id: "a", text: { en: "720; 24; min n = 0; p = 13", ms: "720; 24; min n = 0; p = 13" }, correct: true },
      { id: "b", text: { en: "720; 18; min n = 1; p = 13", ms: "720; 18; min n = 1; p = 13" }, correct: false },
      { id: "c", text: { en: "120; 24; min n = 0; p = 12", ms: "120; 24; min n = 0; p = 12" }, correct: false },
      { id: "d", text: { en: "720; 48; min n = 1; p = 14", ms: "720; 48; min n = 1; p = 14" }, correct: false },
    ],
    explanation: {
      en: "(a)(i) 6! = 720. (ii) Even pair (26 or 62) in numerator gives 9 + 6 = 15 proper fractions; in denominator gives 3 + 6 = 9 proper fractions → 24 total. (b)(i) min n = 0. (ii) p(p−1)(p−2)/6 = 26(p−2) → p(p−1) = 156 → p = 13.",
      ms: "(a)(i) 6! = 720. (ii) Pengangka {26, 62} memberi 15 pecahan wajar dan penyebut {26, 62} memberi 9 → jumlah 24. (b) min n = 0; p(p−1) = 156 → p = 13.",
    },
  },
  {
    id: "addm-2021-k1-12",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q12 [4m]",
    question: {
      en: "X ~ B(5, p) with q = 1 − p. Table 1 shows P(X = 0) + P(X = 1) = 81/128 and P(X = 4) + P(X = 5) = 1/64. State P(X = 2) + P(X = 3) as a fraction, and deduce which identity proves p = 3/(16q).",
      ms: "X ~ B(5, p) dengan q = 1 − p. Jadual 1 memberi P(X = 0) + P(X = 1) = 81/128 dan P(X = 4) + P(X = 5) = 1/64. Nyatakan P(X = 2) + P(X = 3) dan langkah yang membuktikan p = 3/(16q).",
    },
    options: [
      { id: "a", text: { en: "47/128; 5p²q² = 45/128", ms: "47/128; 5p²q² = 45/128" }, correct: false },
      { id: "b", text: { en: "45/128; 10p²q²(p + q) = 45/128 → pq = 3/16", ms: "45/128; 10p²q²(p + q) = 45/128 → pq = 3/16" }, correct: true },
      { id: "c", text: { en: "45/128; 10pq = 45/128 → p = 3/(16q)", ms: "45/128; 10pq = 45/128 → p = 3/(16q)" }, correct: false },
      { id: "d", text: { en: "23/64; 5p⁴q = 1/64 → p = 3/(16q)", ms: "23/64; 5p⁴q = 1/64 → p = 3/(16q)" }, correct: false },
    ],
    explanation: {
      en: "(a) P(X=2) + P(X=3) = 1 − 81/128 − 1/64 = 45/128. (b) ⁵C₂ p²q³ + ⁵C₃ p³q² = 10p²q²(q + p) = 10p²q² = 45/128 → p²q² = 9/256 → pq = 3/16 → p = 3/(16q).",
      ms: "(a) 1 − 81/128 − 2/128 = 45/128. (b) 10p²q²(p + q) = 45/128 → pq = 3/16 → p = 3/(16q).",
    },
  },
  {
    id: "addm-2021-k1-13",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q13 [8m]",
    question: {
      en: "Given f(x) = 3/(4x − 1), x ≠ 1/4 and fg(x) = 3/(4x² + 3). Find: (a) the object of f(x) if image is 1/3; (b) m in terms of p if f(m + 1) = 3fg(p); (c) g(x) and whether g⁻¹(x) exists.",
      ms: "Diberi f(x) = 3/(4x − 1) dan fg(x) = 3/(4x² + 3). Cari: (a) objek bagi imej 1/3; (b) m dalam sebutan p jika f(m + 1) = 3fg(p); (c) g(x) dan sama ada g⁻¹(x) wujud.",
    },
    options: [
      { id: "a", text: { en: "x = 5/2; m = (2p² − 3)/6; g(x) = x² + 1 (g⁻¹ does not exist)", ms: "x = 5/2; m = (2p² − 3)/6; g(x) = x² + 1 (g⁻¹ tidak wujud)" }, correct: true },
      { id: "b", text: { en: "x = 5/2; m = (4p² − 3)/12; g(x) = x² + 1 (g⁻¹ exists)", ms: "x = 5/2; m = (4p² − 3)/12; g(x) = x² + 1 (g⁻¹ wujud)" }, correct: false },
      { id: "c", text: { en: "x = 3; m = (2p² + 3)/6; g(x) = x² + 4 (g⁻¹ does not exist)", ms: "x = 3; m = (2p² + 3)/6; g(x) = x² + 4 (g⁻¹ tidak wujud)" }, correct: false },
      { id: "d", text: { en: "x = 5/2; m = (p² − 1)/3; g(x) = 4x² + 4 (g⁻¹ does not exist)", ms: "x = 5/2; m = (p² − 1)/3; g(x) = 4x² + 4 (g⁻¹ tidak wujud)" }, correct: false },
    ],
    explanation: {
      en: "(a) 3/(4x−1) = 1/3 → 4x − 1 = 9 → x = 5/2. (b) 3/(4m+3) = 9/(4p²+3) → 12m + 9 = 4p² + 3 → m = (2p² − 3)/6. (c) 4g(x) − 1 = 4x² + 3 → g(x) = x² + 1; since g is many-to-one, g⁻¹ does not exist.",
      ms: "(a) 4x − 1 = 9 → x = 5/2. (b) 3(4m+3) = 4p²+3 → m = (2p² − 3)/6. (c) g(x) = x² + 1 (hubungan banyak kepada satu → g⁻¹ tidak wujud).",
    },
  },
  {
    id: "addm-2021-k1-14",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q14 [8m]",
    question: {
      en: "(a) Diagram 9 shows a right-angled triangle with legs (2ˣ⁺¹) cm, √(2ˣ) cm and hypotenuse 3√2 cm. Find x. (b) Diagram 10 shows a trapezium with parallel sides √7 cm and 5 cm, height t cm, and area 9(√7 − 1) cm². Express t as p + q√7.",
      ms: "(a) Rajah 9 menunjukkan segi tiga bersudut tegak dengan sisi (2ˣ⁺¹) cm, √(2ˣ) cm dan hipotenus 3√2 cm. Cari x. (b) Trapezium sisi selari √7 cm dan 5 cm, tinggi t cm, luas 9(√7 − 1) cm². Ungkapkan t dalam bentuk p + q√7.",
    },
    options: [
      { id: "a", text: { en: "x = 2; t = 12 − 6√7", ms: "x = 2; t = 12 − 6√7" }, correct: false },
      { id: "b", text: { en: "x = 1; t = −6 + 12√7", ms: "x = 1; t = −6 + 12√7" }, correct: false },
      { id: "c", text: { en: "x = 1; t = −12 + 6√7", ms: "x = 1; t = −12 + 6√7" }, correct: true },
      { id: "d", text: { en: "x = 1/2; t = −12 + 6√7", ms: "x = 1/2; t = −12 + 6√7" }, correct: false },
    ],
    explanation: {
      en: "(a) (2ˣ⁺¹)² + 2ˣ = 18 → 4(2ˣ)² + 2ˣ − 18 = 0 → (4·2ˣ + 9)(2ˣ − 2) = 0 → 2ˣ = 2 → x = 1. (b) ½(5 + √7)t = 9(√7 − 1) → t = 18(√7 − 1)(5 − √7)/18 = 6√7 − 12 = −12 + 6√7.",
      ms: "(a) 4(2ˣ)² + 2ˣ − 18 = 0 → 2ˣ = 2 → x = 1. (b) t = 18(√7 − 1)/(5 + √7) = −12 + 6√7.",
    },
  },
  {
    id: "addm-2021-k1-15",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q15 [8m]",
    question: {
      en: "(a) Given sin x = t (acute x), express sin 2x in terms of t. (b) Given cos θ = k for 270° < θ < 360°, express cos(½θ) in terms of k. (c) Find tan 22.50° in surd form.",
      ms: "(a) Diberi sin x = t (sudut tirus), ungkapkan sin 2x dalam sebutan t. (b) Diberi kos θ = k untuk 270° < θ < 360°, ungkapkan kos(½θ) dalam sebutan k. (c) Cari nilai tan 22.50° dalam bentuk surd.",
    },
    options: [
      { id: "a", text: { en: "2t√(1 − t²); +√((1 + k)/2); √2 + 1", ms: "2t√(1 − t²); +√((1 + k)/2); √2 + 1" }, correct: false },
      { id: "b", text: { en: "2t√(1 − t²); −√((1 + k)/2); √2 − 1", ms: "2t√(1 − t²); −√((1 + k)/2); √2 − 1" }, correct: true },
      { id: "c", text: { en: "2t(1 − t²); −√((1 − k)/2); √2 − 1", ms: "2t(1 − t²); −√((1 − k)/2); √2 − 1" }, correct: false },
      { id: "d", text: { en: "t√(1 − t²); −√((1 + k)/2); 1 − √2", ms: "t√(1 − t²); −√((1 + k)/2); 1 − √2" }, correct: false },
    ],
    explanation: {
      en: "(a) cos x = √(1 − t²), so sin 2x = 2 sin x cos x = 2t√(1 − t²). (b) 135° < θ/2 < 180° (Quadrant II → cosine is negative), so cos(θ/2) = −√((1 + k)/2). (c) tan 45° = 2t/(1 − t²) = 1 → t² + 2t − 1 = 0 → t = √2 − 1 (> 0).",
      ms: "(a) sin 2x = 2t√(1 − t²). (b) θ/2 di sukuan II → negatif: −√((1 + k)/2). (c) 2t/(1 − t²) = 1 → tan 22.5° = √2 − 1.",
    },
  },
];

export const ADDMATHS_2021_K2_SECTIONS: Paper2SectionQuestion[] = [
  {
    id: "addm-2021-k2-q1",
    section: "A",
    questionNumber: 1,
    totalMarks: 5,
    stem: {
      en: "Solve the following simultaneous equations:\n4x + y + 2z = 0,  −2x + 3y + z = 8,  x − y − z = −½",
      ms: "Selesaikan persamaan serentak berikut:\n4x + y + 2z = 0,  −2x + 3y + z = 8,  x − y − z = −½",
    },
    parts: [
      {
        label: "1",
        prompt: { en: "Find the values of x, y, and z.", ms: "Cari nilai x, y dan z." },
        answer: {
          en: "z = x − y + ½ → sub into Eq(1): 6x − y = −1; into Eq(2): −x + 2y = 15/2 → 11x = 11/2 → x = ½, y = 4, z = −3.",
          ms: "x = ½, y = 4, z = −3.",
        },
        marks: 5,
      },
    ],
  },
  {
    id: "addm-2021-k2-q2",
    section: "A",
    questionNumber: 2,
    totalMarks: 7,
    stem: {
      en: "Surds and logarithms.",
      ms: "Surd dan logaritma.",
    },
    parts: [
      {
        label: "2(a)",
        prompt: { en: "Is √0.25 a surd? Justify your answer.", ms: "Adakah √0.25 suatu surd? Justifikasikan jawapan anda." },
        answer: {
          en: "No, because √0.25 = 0.5 = 1/2, which is a rational number (terminating decimal / fraction of integers).",
          ms: "Tidak, kerana √0.25 = 0.5 ialah nombor nisbah (bukan nombor tak nisbah).",
        },
        marks: 1,
      },
      {
        label: "2(b)(i)-(ii)",
        prompt: {
          en: "Prove logₐ b = (log_c b)/(log_c a). Hence, express log₃ h + log₉ k as a single logarithm in base 3.",
          ms: "Buktikan logₐ b = (log_c b)/(log_c a). Seterusnya, ungkapkan log₃ h + log₉ k sebagai logaritma tunggal asas 3.",
        },
        answer: {
          en: "Let x = logₐ b → b = aˣ → log_c b = x log_c a → x = (log_c b)/(log_c a). Next, log₃ h + (log₃ k)/(log₃ 9) = log₃ h + ½ log₃ k = log₃(h√k).",
          ms: "log₃ h + log₃ k / 2 = log₃(h√k).",
        },
        marks: 6,
      },
    ],
  },
  {
    id: "addm-2021-k2-q3",
    section: "A",
    questionNumber: 3,
    totalMarks: 7,
    stem: {
      en: "Diagram 1 shows the relation of three sets: Set P (x) →f→ Set Q (x + 2) →g→ Set R (3x − 4).",
      ms: "Rajah 1 menunjukkan hubungan tiga set: Set P (x) →f→ Set Q (x + 2) →g→ Set R (3x − 4).",
    },
    parts: [
      {
        label: "3(a)",
        prompt: { en: "Find g(x).", ms: "Cari g(x)." },
        answer: {
          en: "gf(x) = 3x − 4 with f(x) = x + 2 → g(x + 2) = 3x − 4 → g(u) = 3(u − 2) − 4 = 3u − 10 → g(x) = 3x − 10.",
          ms: "g(x + 2) = 3x − 4 → g(x) = 3(x − 2) − 4 = 3x − 10.",
        },
        marks: 3,
      },
      {
        label: "3(b)(i)-(ii)",
        prompt: { en: "Find f²(x), and find fⁿ(x) in terms of n and x.", ms: "Cari f²(x) dan fungsi fⁿ(x) dalam sebutan n dan x." },
        answer: {
          en: "f²(x) = f(x + 2) = x + 4; f³(x) = x + 6; hence fⁿ(x) = x + 2n.",
          ms: "f²(x) = x + 4; fⁿ(x) = x + 2n.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "addm-2021-k2-q4",
    section: "A",
    questionNumber: 4,
    totalMarks: 7,
    stem: {
      en: "Diagram 2 shows f(x) = (x − 3)² + k (y-intercept 5) and g(x) = −3x² + (m − 4)x − 15 which intersect the x-axis at the same two points.",
      ms: "Rajah 2 menunjukkan f(x) = (x − 3)² + k (pintasan-y = 5) dan g(x) = −3x² + (m − 4)x − 15 yang menyilang paksi-x pada dua titik yang sama.",
    },
    parts: [
      {
        label: "4(a)",
        prompt: { en: "Find the value of k.", ms: "Cari nilai k." },
        answer: { en: "At (0, 5): (−3)² + k = 5 → k = −4.", ms: "(−3)² + k = 5 → k = −4." },
        marks: 2,
      },
      {
        label: "4(b)(i)-(ii)",
        prompt: {
          en: "Find m, and find the maximum point of g(x) by completing the square.",
          ms: "Cari nilai m dan koordinat titik maksimum g(x) dengan kaedah penyempurnaan kuasa dua.",
        },
        answer: {
          en: "f(x) = x² − 6x + 5 = 0 → roots 1, 5. Thus g(x) = −3(x − 1)(x − 5) = −3x² + 18x − 15 → m − 4 = 18 → m = 22. Completing square: g(x) = −3(x − 3)² + 12 → max point (3, 12).",
          ms: "m = 22; g(x) = −3(x − 3)² + 12 → titik maksimum (3, 12).",
        },
        marks: 5,
      },
    ],
  },
  {
    id: "addm-2021-k2-q5",
    section: "A",
    questionNumber: 5,
    totalMarks: 9,
    stem: {
      en: "Trigonometric identity, equation solving, and modulus graph.",
      ms: "Pembuktian trigonometri, penyelesaian persamaan dan lakaran graf.",
    },
    parts: [
      {
        label: "5(a)(i)-(ii)",
        prompt: {
          en: "Prove 2 cot² A sin² A = 1 + cos 2A. Hence solve 2 cot² A sin² A = 1/2 for 0 ≤ A ≤ 2π in terms of π.",
          ms: "Buktikan 2 kot² A sin² A = 1 + kos 2A. Seterusnya selesaikan 2 kot² A sin² A = 1/2 bagi 0 ≤ A ≤ 2π dalam sebutan π.",
        },
        answer: {
          en: "LHS = 2(cos² A / sin² A) sin² A = 2 cos² A = 1 + cos 2A. Next, 1 + cos 2A = 1/2 → cos 2A = −1/2 → 2A = 2π/3, 4π/3, 8π/3, 10π/3 → A = π/3, 2π/3, 4π/3, 5π/3.",
          ms: "2 kos² A = 1 + kos 2A. kos 2A = −1/2 → A = π/3, 2π/3, 4π/3, 5π/3.",
        },
        marks: 5,
      },
      {
        label: "5(b)",
        prompt: { en: "Sketch the graph of y = 1 + |3 cos(3A/2)| for 0 ≤ A ≤ 2π.", ms: "Lakar graf y = 1 + |3 kos(3A/2)| untuk 0 ≤ A ≤ 2π." },
        answer: {
          en: "3 arches above y = 1 spanning y ∈ [1, 4]: peaks y = 4 at A = 0, 2π/3, 4π/3, 2π; troughs y = 1 at A = π/3, π, 5π/3.",
          ms: "3 lengkungan di atas y = 1 (julat 1 ≤ y ≤ 4): puncak 4 pada 0, 2π/3, 4π/3, 2π dan minimum 1 pada π/3, π, 5π/3.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "addm-2021-k2-q6",
    section: "A",
    questionNumber: 6,
    totalMarks: 8,
    stem: {
      en: "Triangle BOA with straight lines OX and BY intersecting at P. Given OA = 4a, AX = b, 3BX = 2BA, and OY = ¾OA.",
      ms: "Segi tiga BOA dengan garis lurus OX dan BY bersilang pada P. Diberi OA = 4a, AX = b, 3BX = 2BA, dan OY = ¾OA.",
    },
    parts: [
      {
        label: "6(a)(i)-(ii)",
        prompt: { en: "Express OX and BY in terms of a and b.", ms: "Ungkapkan OX dan BY dalam sebutan a dan b." },
        answer: {
          en: "OX = OA + AX = 4a + b. Since 3BX = 2BA → XA = (1/3)BA → BA = −3b → OB = 4a + 3b. Thus BY = −OB + OY = −(4a + 3b) + 3a = −a − 3b.",
          ms: "OX = 4a + b; BY = −a − 3b.",
        },
        marks: 3,
      },
      {
        label: "6(b)",
        prompt: { en: "If OP = λOX, find the ratio BP : PY.", ms: "Jika OP = λOX, cari nisbah BP : PY." },
        answer: {
          en: "OP = 4λa + λb = OB + μBY = (4 − μ)a + (3 − 3μ)b. Comparing coefficients: 4λ = 4 − μ and λ = 3 − 3μ → 12 − 12μ = 4 − μ → μ = 8/11 → BP : PY = 8 : 3.",
          ms: "μ = 8/11 → BP : PY = 8 : 3.",
        },
        marks: 5,
      },
    ],
  },
  {
    id: "addm-2021-k2-q7",
    section: "A",
    questionNumber: 7,
    totalMarks: 7,
    stem: {
      en: "The gradient function of a curve is 2x − 2 and it passes through (−2, −7).",
      ms: "Fungsi kecerunan suatu lengkung ialah 2x − 2 dan melalui (−2, −7).",
    },
    parts: [
      {
        label: "7(a)",
        prompt: { en: "Find the equation of the curve.", ms: "Cari persamaan lengkung itu." },
        answer: { en: "y = x² − 2x + c; at (−2, −7): −7 = 4 + 4 + c → c = −15 → y = x² − 2x − 15.", ms: "y = x² − 2x − 15." },
        marks: 3,
      },
      {
        label: "7(b)",
        prompt: {
          en: "The curve is moved 1 unit to the left. Find the new equation, and hence find the volume generated (in terms of π) when the region bounded by the curve and x-axis is revolved 180° about the y-axis.",
          ms: "Lengkung digerakkan 1 unit ke kiri; cari persamaan baharu dan isi padu janaan apabila rantau antara lengkung dan paksi-x dikisarkan 180° pada paksi-y.",
        },
        answer: {
          en: "New equation: y = (x + 1)² − 2(x + 1) − 15 = x² − 16. Since symmetric about y-axis (x ∈ [−4, 4]), 180° revolution generates the full solid: V = π ∫₋₁₆⁰ (y + 16) dy = 128π units³.",
          ms: "Persamaan baharu: y = x² − 16. Isi padu = π ∫₋₁₆⁰ (y + 16) dy = 128π unit³.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "addm-2021-k2-q8",
    section: "B",
    questionNumber: 8,
    totalMarks: 10,
    stem: {
      en: "Diagram 4 shows trapezium PQRST (PT ⊥ TR, QS ∥ PT) with TR = 26 cm, QS = x cm, SR = 2x cm.",
      ms: "Rajah 4 menunjukkan trapezium PQRST (QS selari PT) dengan TR = 26 cm, QS = x cm dan SR = 2x cm.",
    },
    parts: [
      {
        label: "8(a)(i)-(ii)",
        prompt: { en: "State the area of PQST in terms of x, and hence find its maximum area.", ms: "Nyatakan luas PQST dalam sebutan x dan cari luas maksimumnya." },
        answer: { en: "Area A = x(26 − 2x) = 26x − 2x². dA/dx = 26 − 4x = 0 → x = 6.5 cm → A_max = 84.5 cm².", ms: "A = 26x − 2x²; A_maks = 84.5 cm²." },
        marks: 4,
      },
      {
        label: "8(b)",
        prompt: {
          en: "Given the rate of change of the area of PQST is 36 cm² s⁻¹ when x = √5 cm, calculate the length of QS after 3 seconds (constant dx/dt).",
          ms: "Diberi kadar perubahan luas PQST ialah 36 cm² s⁻¹ apabila x = √5 cm, hitung panjang QS selepas 3 saat.",
        },
        answer: {
          en: "dA/dt = (26 − 4x) dx/dt → dx/dt = 36 / (26 − 4√5) = 2.1107 cm s⁻¹. After 3 s: QS = √5 + 3(2.1107) = 8.568 cm.",
          ms: "dx/dt = 36/(26 − 4√5) = 2.1107 cm s⁻¹ → panjang QS = √5 + 3(2.1107) = 8.568 cm.",
        },
        marks: 4,
      },
      {
        label: "8(c)",
        prompt: { en: "Find the approximate change of the area of PQST when x changes from 2 to 1.98.", ms: "Cari perubahan hampir luas PQST apabila x berubah daripada 2 kepada 1.98." },
        answer: { en: "δA ≈ (dA/dx)|ₓ₌₂ · δx = (26 − 8)(−0.02) = −0.36 cm².", ms: "δA ≈ (26 − 8)(−0.02) = −0.36 cm²." },
        marks: 2,
      },
    ],
  },
  {
    id: "addm-2021-k2-q9",
    section: "B",
    questionNumber: 9,
    totalMarks: 10,
    stem: {
      en: "Diagram 5 shows triangles ABC and CDE where AE intersects BD at C. A(3, 2), B(−1, −8), E(7, −6). C is the midpoint of AE and BC : CD = 2 : 3.",
      ms: "Rajah 5 menunjukkan segi tiga ABC dan CDE dengan AE bersilang BD di C. A(3, 2), B(−1, −8), E(7, −6). C titik tengah AE dan BC : CD = 2 : 3.",
    },
    parts: [
      {
        label: "9(a)(i)-(ii)",
        prompt: { en: "Find the coordinates of D and the area of triangle CDE.", ms: "Cari koordinat D dan luas segi tiga CDE." },
        answer: {
          en: "C = ((3+7)/2, (2−6)/2) = (5, −2). From 5C = 3B + 2D → 2D = (25, −10) − (−3, −24) = (28, 14) → D(14, 7). Area ΔCDE = ½ |(5×7 + 14(−6) + 7(−2)) − (−2×14 + 7×7 − 6×5)| = 27 units².",
          ms: "C(5, −2) → D(14, 7). Luas ΔCDE = 27 unit².",
        },
        marks: 5,
      },
      {
        label: "9(b)(i)-(ii)",
        prompt: {
          en: "Point P moves along the circumference of a circle with diameter AB. Find the equation of the locus of P and determine whether it passes through C.",
          ms: "Titik P bergerak di sepanjang lilitan bulatan berdiameter AB. Cari persamaan lokus P dan tentukan sama ada melalui C.",
        },
        answer: {
          en: "AP ⊥ BP → (x − 3)(x + 1) + (y − 2)(y + 8) = 0 → x² + y² − 2x + 6y − 19 = 0. At C(5, −2): 25 + 4 − 10 − 12 − 19 = −12 ≠ 0 → does NOT pass through C.",
          ms: "Lokus P: x² + y² − 2x + 6y − 19 = 0. Pada C(5, −2), nilai = −12 ≠ 0 → tidak melalui C.",
        },
        marks: 5,
      },
    ],
  },
  {
    id: "addm-2021-k2-q10",
    section: "B",
    questionNumber: 10,
    totalMarks: 10,
    stem: {
      en: "Table 1 gives x = 1, 2, 3, 4, 5, 6 and y = 3.25, 1.28, 0.58, 0.25, 0.05, −0.09, related by y + √h = k²/x.",
      ms: "Jadual 1 memberi x = 1..6 dan y = 3.25, 1.28, 0.58, 0.25, 0.05, −0.09, dihubungkan oleh y + √h = k²/x.",
    },
    parts: [
      {
        label: "10(a)",
        prompt: { en: "Plot xy against x and draw the line of best fit.", ms: "Plot xy melawan x dan lukis garis lurus penyuaian terbaik." },
        answer: { en: "xy values: 3.25, 2.56, 1.74, 1.00, 0.25, −0.54. Downward straight line with gradient ≈ −0.76 and y-intercept ≈ 4.04.", ms: "Nilai xy: 3.25, 2.56, 1.74, 1.00, 0.25, −0.54." },
        marks: 4,
      },
      {
        label: "10(b)(i)-(ii)",
        prompt: { en: "From the graph, find x when y² = 4/x², and write the equation in linear form to find h and k.", ms: "Daripada graf, cari x apabila y² = 4/x², dan cari nilai h serta k." },
        answer: {
          en: "y² = 4/x² → xy = 2 → x ≈ 2.68. Linear form: xy = −(√h)x + k². Gradient m ≈ −0.76 → h = (−0.76)² ≈ 0.58; intercept c ≈ 4.04 → k = √4.04 ≈ 2.01.",
          ms: "xy = 2 → x ≈ 2.68. Bentuk linear: xy = −(√h)x + k² → h ≈ 0.58, k ≈ 2.01.",
        },
        marks: 6,
      },
    ],
  },
  {
    id: "addm-2021-k2-q11",
    section: "B",
    questionNumber: 11,
    totalMarks: 10,
    stem: {
      en: "Probability distributions (potato chips & normal distribution).",
      ms: "Taburan kebarangkalian (kerepek kentang & taburan normal).",
    },
    parts: [
      {
        label: "11(a)(i)-(iii)",
        prompt: {
          en: "Packet masses ratio (<75 : 75–80 : >80) is 1 : 97 : 2; out-of-range packets go to repacking. Find: (i) mean marketed out of 5,000 packets; (ii) P(exactly 2 out of 6 sent for repacking); (iii) P(more than 2 out of 10 from repacking unit are below range).",
          ms: "Nisbah jisim (<75 : 75–80 : >80) ialah 1 : 97 : 2. Cari: (i) min dipasarkan daripada 5,000 bungkus; (ii) P(tepat 2 daripada 6 dibungkus semula); (iii) P(>2 daripada 10 dari unit pembungkusan semula di bawah julat).",
        },
        answer: {
          en: "(i) 5000 × 0.97 = 4,850. (ii) ⁶C₂(0.03)²(0.97)⁴ = 0.0120. (iii) p(below) = 1/3; P(X > 2) = 1 − P(0) − P(1) − P(2) = 0.7009.",
          ms: "(i) 4,850. (ii) 0.0120. (iii) 0.7009.",
        },
        marks: 6,
      },
      {
        label: "11(b)",
        prompt: { en: "X ~ N(12, 25). Given P(X > k) = ¼ P(X ≤ k), find k.", ms: "X ~ N(12, 25). Diberi P(X > k) = ¼ P(X ≤ k), cari nilai k." },
        answer: { en: "P(X > k) = 1/5 = 0.2 → z = 0.842 → (k − 12)/5 = 0.842 → k = 16.21.", ms: "P(X > k) = 0.2 → z = 0.842 → k = 16.21." },
        marks: 4,
      },
    ],
  },
  {
    id: "addm-2021-k2-q12",
    section: "C",
    questionNumber: 12,
    totalMarks: 10,
    stem: {
      en: "Particles A and B pass fixed point O with velocities v_A = 24t − 4t² − 20 and v_B = 24t − 25.",
      ms: "Zarah A dan B melalui titik tetap O dengan halaju v_A = 24t − 4t² − 20 dan v_B = 24t − 25.",
    },
    parts: [
      {
        label: "12(a)",
        prompt: { en: "Calculate the maximum velocity of particle A.", ms: "Hitung halaju maksimum zarah A." },
        answer: { en: "dv_A/dt = 24 − 8t = 0 → t = 3 s → v_A(3) = 72 − 36 − 20 = 16 m s⁻¹.", ms: "t = 3 s → v_maks = 16 m s⁻¹." },
        marks: 3,
      },
      {
        label: "12(b)(i)-(ii)",
        prompt: { en: "Find the time when A and B meet, and the total distance travelled by A in the first 5 seconds.", ms: "Cari masa apabila A dan B bertemu, dan jumlah jarak dilalui A dalam 5 saat pertama." },
        answer: {
          en: "s_A = 12t² − (4/3)t³ − 20t; s_B = 12t² − 25t. Meet: −(4/3)t³ − 20t = −25t → t² = 15/4 → t = √15/2 ≈ 1.936 s. v_A = 0 at t = 1, 5. Total distance = |s_A(1)| + |s_A(5) − s_A(1)| = 28/3 + (100/3 + 28/3) = 52 m.",
          ms: "Bertemu pada t = √15/2 ≈ 1.936 s. Jumlah jarak A = 28/3 + 128/3 = 52 m.",
        },
        marks: 7,
      },
    ],
  },
  {
    id: "addm-2021-k2-q13",
    section: "C",
    questionNumber: 13,
    totalMarks: 10,
    stem: {
      en: "Table 3 (2020 based on 2018): A (RM20 → RM21.60, I=108, 60%), B (RM12.50 → RM13.00, I=104), C (y → RM2.00, I=x, 5%).",
      ms: "Jadual 3 (2020 berasaskan 2018): A (I=108, 60%), B (I=104), C (y → RM2.00, I=x, 5%).",
    },
    parts: [
      {
        label: "13(a)(i)-(ii)",
        prompt: { en: "Price of C decreased 20% from 2018 to 2020. Find x and y.", ms: "Harga C menyusut 20% dari 2018 ke 2020. Cari x dan y." },
        answer: { en: "x = 100 − 20 = 80; y = 2.00 / 0.80 = RM2.50.", ms: "x = 80; y = RM2.50." },
        marks: 3,
      },
      {
        label: "13(b)",
        prompt: { en: "Calculate the composite index for 2020 based on 2018.", ms: "Hitung indeks gubahan bagi tahun 2020 berasaskan tahun 2018." },
        answer: { en: "Weight B = 100 − 60 − 5 = 35. Ī = (108×60 + 104×35 + 80×5)/100 = 105.2.", ms: "Pemberat B = 35 → Ī = 105.2." },
        marks: 3,
      },
      {
        label: "13(c)",
        prompt: {
          en: "Cost increased 40% from 2020 to 2021. Selling price in 2021 is RM43 with profit RM5. Find cost in 2018.",
          ms: "Kos meningkat 40% dari 2020 ke 2021. Harga jualan 2021 ialah RM43 dengan untung RM5. Cari kos pada tahun 2018.",
        },
        answer: { en: "Cost 2021 = 43 − 5 = RM38. Cost 2020 = 38/1.4 = RM27.1429. Cost 2018 = 27.1429 / 1.052 = RM25.80.", ms: "Kos 2021 = RM38 → Kos 2018 = 38 / (1.4 × 1.052) = RM25.80." },
        marks: 4,
      },
    ],
  },
  {
    id: "addm-2021-k2-q14",
    section: "C",
    questionNumber: 14,
    totalMarks: 10,
    stem: {
      en: "Diagram 6 shows quadrilateral ABCD with diagonals AC and BD intersecting at E. AB = 2.8 cm, BC = 3 cm, CD = 3.6 cm, AE = 4 cm, ∠ABC = 143°, Area ΔABC = Area ΔBCD, and ∠BCD is obtuse.",
      ms: "Rajah 6 menunjukkan sisi empat ABCD dengan pepenjuru AC dan BD bersilang pada E. AB = 2.8 cm, BC = 3 cm, CD = 3.6 cm, AE = 4 cm, ∠ABC = 143°, luas ΔABC = luas ΔBCD, dan ∠BCD sudut cakah.",
    },
    parts: [
      {
        label: "14(a)(i)-(iii)",
        prompt: { en: "Calculate (i) ∠BCD, (ii) CE, and (iii) BE.", ms: "Hitung (i) ∠BCD, (ii) CE, dan (iii) BE." },
        answer: {
          en: "(i) ½(2.8)(3)sin 143° = ½(3)(3.6)sin∠BCD → sin∠BCD = 0.4681 → obtuse ∠BCD = 152.09°. (ii) AC = √(2.8² + 3² − 2(2.8)(3)cos 143°) = 5.5006 cm → CE = 5.5006 − 4 = 1.501 cm. (iii) sin∠BCA = 2.8 sin 143°/5.5006 → ∠BCA = 17.84° → BE = √(3² + 1.5006² − 2(3)(1.5006)cos 17.84°) = 1.637 cm.",
          ms: "(i) ∠BCD = 152.09°. (ii) AC = 5.5006 cm → CE = 1.501 cm. (iii) BE = 1.637 cm.",
        },
        marks: 8,
      },
      {
        label: "14(b)(i)-(ii)",
        prompt: { en: "Sketch ΔA'B'C' of different shape with A'C' = AC, B'C' = BC, ∠B'A'C' = ∠BAC, and state ∠A'B'C'.", ms: "Lakar ΔA'B'C' bentuk berbeza dan nyatakan ∠A'B'C'." },
        answer: { en: "Acute angle ∠A'B'C' = 180° − 143° = 37°.", ms: "∠A'B'C' = 180° − 143° = 37°." },
        marks: 2,
      },
    ],
  },
  {
    id: "addm-2021-k2-q15",
    section: "C",
    questionNumber: 15,
    totalMarks: 10,
    stem: {
      en: "Seminar Skor selects x students from class A and y from class B: I. max total 80; II. y − x < 10; III. min y is 15.",
      ms: "Seminar Skor memilih x murid kelas A dan y murid kelas B: I. jumlah maksimum 80; II. y melebihi x kurang daripada 10; III. minimum y ialah 15.",
    },
    parts: [
      {
        label: "15(a)-(b)",
        prompt: { en: "Write three inequalities and construct/shade region R.", ms: "Tulis tiga ketaksamaan serta bina dan lorek rantau R." },
        answer: { en: "x + y ≤ 80 (solid), y − x < 10 (dashed), y ≥ 15 (solid).", ms: "x + y ≤ 80, y − x < 10 (sempang), y ≥ 15." },
        marks: 6,
      },
      {
        label: "15(c)(i)-(ii)",
        prompt: {
          en: "Find maximum students from class B. Every student from class B paid RM4 deposit while class A pays full fee on the day; if total collection on the day is RM400 when B is maximum, find the balance each class B student must pay.",
          ms: "Cari bilangan maksimum murid kelas B, dan hitung baki bayaran setiap murid kelas B jika kutipan pada hari itu ialah RM400 semasa murid B maksimum.",
        },
        answer: {
          en: "Vertex (35, 45) lies on dashed line y − x = 10, so max integer y = 44 (at x = 36, total 80). Let full fee = F: 36F + 44(F − 4) = 400 → 80F = 576 → F = RM7.20 → balance = RM3.20.",
          ms: "y maksimum = 44 (dengan x = 36). 36F + 44(F − 4) = 400 → F = RM7.20 → baki = RM3.20.",
        },
        marks: 4,
      },
    ],
  },
];

export function getAddmaths2021K2QuizItems(): QuizItem[] {
  return [
    {
      id: "addm-2021-draw-trig-k2",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2021 K2 • Q5(b) Drawing [4m]",
      question: {
        en: "Paper 2 Sketching Task (Q5b): Sketch the graph of y = 1 + |3 cos(3A/2)| for 0 ≤ A ≤ 2π. Label the maximum value (4) and minimum value (1).",
        ms: "Tugas Melakar Kertas 2 (S5b): Lakar graf y = 1 + |3 kos(3A/2)| bagi 0 ≤ A ≤ 2π. Label nilai maksimum (4) dan minimum (1).",
      },
      options: [{ id: "draw-ok", text: { en: "Drawn & checked", ms: "Dilukis & disemak" }, correct: true }],
      drawingChecklist: [
        { en: "3 complete modulus cosine arches drawn over 0 ≤ A ≤ 2π", ms: "3 lengkungan penuh dilukis bagi 0 ≤ A ≤ 2π" },
        { en: "Peaks at y = 4 (A = 0, 2π/3, 4π/3, 2π) and cusps at y = 1 (A = π/3, π, 5π/3)", ms: "Puncak y = 4 dan bucu minimum y = 1 dilabel jelas" },
      ],
      sampleAnswer: {
        en: "Start at (0, 4), dip to cusp (π/3, 1), rise to (2π/3, 4), dip to (π, 1), rise to (4π/3, 4), dip to (5π/3, 1), end at (2π, 4).",
        ms: "Mula di (0, 4), turun ke bucu (π/3, 1), naik ke (2π/3, 4), turun ke (π, 1), naik ke (4π/3, 4), turun ke (5π/3, 1), tamat di (2π, 4).",
      },
      explanation: {
        en: "|3 cos(3A/2)| has period 2π/3 and amplitude 3, shifted up by 1 unit.",
        ms: "|3 kos(3A/2)| mempunyai tempoh 2π/3 dan amplitud 3, dianjak naik 1 unit.",
      },
    },
    {
      id: "addm-2021-draw-ambig-k2",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2021 K2 • Q14(b)(i) Drawing [1m]",
      question: {
        en: "Paper 2 Sketching Task (Q14b)(i): Sketch triangle A'B'C' which has a different shape from ΔABC (∠ABC = 143°) such that A'C' = AC, B'C' = BC, and ∠B'A'C' = ∠BAC.",
        ms: "Tugas Melakar Kertas 2 (S14b)(i): Lakar segi tiga A'B'C' yang mempunyai bentuk berbeza daripada ΔABC dengan A'C' = AC, B'C' = BC dan ∠B'A'C' = ∠BAC.",
      },
      options: [{ id: "draw-ok", text: { en: "Drawn & checked", ms: "Dilukis & disemak" }, correct: true }],
      drawingChecklist: [
        { en: "Same base/side A'C' and acute angle at A', with B' swung outward so ∠A'B'C' is acute (37°)", ms: "Sisi A'C' dan sudut di A' dikekalkan, titik B' digerakkan keluar supaya ∠A'B'C' tirus (37°)" },
        { en: "Vertices A', B', C' labelled clearly", ms: "Bucu A', B', C' dilabel jelas" },
      ],
      sampleAnswer: {
        en: "Keep A'C' fixed and angle at A' unchanged, swing B'C' to the other intersection with ray A'B so B'C' = BC and ∠A'B'C' = 180° − 143° = 37°.",
        ms: "Kekalkan A'C' dan ∠A', ayunkan B'C' supaya membentuk sudut tirus ∠A'B'C' = 37°.",
      },
      explanation: {
        en: "Ambiguous case of sine rule: supplementary angles 143° and 37° share the same sine value.",
        ms: "Kes berambiguiti petua sinus: sudut penggenap 143° dan 37° mempunyai nilai sinus sama.",
      },
    },
    {
      id: "addm-2021-draw-lp-k2",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2021 K2 • Q15(b) Drawing [3m]",
      question: {
        en: "Paper 2 Graphing Task (Q15b): Construct and shade the region R satisfying x + y ≤ 80 (solid), y − x < 10 (dashed), and y ≥ 15 (solid).",
        ms: "Tugas Graf Kertas 2 (S15b): Bina dan lorek rantau R yang memenuhi x + y ≤ 80 (garis penuh), y − x < 10 (garis sempang), dan y ≥ 15 (garis penuh).",
      },
      options: [{ id: "draw-ok", text: { en: "Drawn & checked", ms: "Dilukis & disemak" }, correct: true }],
      drawingChecklist: [
        { en: "Solid lines for x + y = 80 and y = 15", ms: "Garis penuh untuk x + y = 80 dan y = 15" },
        { en: "Dashed line for y − x = 10", ms: "Garis sempang untuk y − x = 10" },
        { en: "Enclosed region shaded and labelled R", ms: "Rantau terkurung dilorek dan dilabel R" },
      ],
      sampleAnswer: {
        en: "Draw solid line from (0,80) to (80,0) (shade below), dashed line from (0,10) through (40,50) (shade below), horizontal solid line y = 15 (shade above); label region R.",
        ms: "Garis penuh (0,80)–(80,0), garis sempang y = x + 10, garis penuh mendatar y = 15; lorek rantau terkurung dan label R.",
      },
      explanation: {
        en: "Vertices of feasible region are (5, 15), (65, 15), and open corner (35, 45).",
        ms: "Bucu rantau ialah (5, 15), (65, 15) dan bucu terbuka (35, 45).",
      },
    },
    {
      id: "addm-2021-typed-k2-q1-q4",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2021 K2 • Q1, Q3 & Q4 [19m]",
      question: {
        en: "Paper 2 Working (Q1, Q3, Q4): Solve 4x+y+2z=0, −2x+3y+z=8, x−y−z=−½; find g(x) and fⁿ(x) for x→f(x+2)→g(3x−4); and find k, m, and max point of g(x) = −3x² + (m−4)x − 15 sharing roots with f(x) = (x−3)² + k (y-int 5).",
        ms: "Kerja Kiraan Kertas 2 (S1, S3, S4): Selesaikan persamaan serentak; cari g(x) dan fⁿ(x); serta cari k, m dan titik maksimum g(x).",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["0.5", "1/2", "3x - 10", "x + 2n", "-4", "22", "3, 12"],
      sampleAnswer: {
        en: "Q1: x = 1/2, y = 4, z = −3. Q3: g(x) = 3x − 10, fⁿ(x) = x + 2n. Q4: k = −4, m = 22, max point = (3, 12).",
        ms: "S1: x = 1/2, y = 4, z = −3. S3: g(x) = 3x − 10, fⁿ(x) = x + 2n. S4: k = −4, m = 22, titik maksimum (3, 12).",
      },
      explanation: {
        en: "Q1: (1/2, 4, −3). Q3: g(x) = 3x − 10, fⁿ(x) = x + 2n. Q4: k = −4, m = 22, vertex (3, 12).",
        ms: "S1: (1/2, 4, −3). S3: g(x) = 3x − 10, fⁿ(x) = x + 2n. S4: k = −4, m = 22, titik maksimum (3, 12).",
      },
    },
    {
      id: "addm-2021-typed-k2-q6-q9",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2021 K2 • Q6, Q7 & Q9 [25m]",
      question: {
        en: "Paper 2 Working (Q6, Q7, Q9): State BP : PY for ΔBOA; find volume of 180° revolution about y-axis for shifted curve y = x² − 16; and find D(x,y) and Area ΔCDE (A(3,2), B(−1,−8), E(7,−6), BC:CD = 2:3).",
        ms: "Kerja Kiraan Kertas 2 (S6, S7, S9): Cari nisbah BP : PY; isi padu kisaran 180° pada paksi-y bagi y = x² − 16; dan koordinat D serta luas ΔCDE.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["8:3", "8 : 3", "128", "14, 7", "27"],
      sampleAnswer: {
        en: "Q6: BP : PY = 8 : 3. Q7: y = x² − 16, Volume = 128π units³. Q9: D(14, 7), Area ΔCDE = 27 units², locus P: x² + y² − 2x + 6y − 19 = 0 (does not pass C).",
        ms: "S6: BP : PY = 8 : 3. S7: y = x² − 16, Isi padu = 128π. S9: D(14, 7), Luas ΔCDE = 27 unit².",
      },
      explanation: {
        en: "Q6: μ = 8/11 → 8:3. Q7: 128π. Q9: D(14, 7), Area = 27.",
        ms: "S6: 8:3. S7: 128π. S9: D(14, 7), Luas = 27.",
      },
    },
    {
      id: "addm-2021-typed-k2-q11-q13",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2021 K2 • Q11, Q12 & Q13 [30m]",
      question: {
        en: "Paper 2 Working (Q11–Q13): Find k for X ~ N(12, 25) with P(X > k) = ¼P(X ≤ k); find total distance of particle A in first 5s (v_A = 24t − 4t² − 20); and find composite index (2020/2018) and 2018 cost for Table 3.",
        ms: "Kerja Kiraan Kertas 2 (S11–S13): Cari nilai k bagi X ~ N(12, 25); jumlah jarak zarah A dalam 5s pertama; serta indeks gubahan dan kos 2018.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["16.21", "52", "105.2", "25.80"],
      sampleAnswer: {
        en: "Q11(b): k = 16.21. Q12: v_max = 16 m/s, meet t = 1.936 s, total distance = 52 m. Q13: x = 80, y = RM2.50, Composite index = 105.2, 2018 cost = RM25.80.",
        ms: "S11(b): k = 16.21. S12: jarak = 52 m. S13: Ī = 105.2, kos 2018 = RM25.80.",
      },
      explanation: {
        en: "Key values: k = 16.21; distance = 52 m; Ī = 105.2, 2018 cost = RM25.80.",
        ms: "Nilai utama: k = 16.21; jarak = 52 m; Ī = 105.2, kos 2018 = RM25.80.",
      },
    },
  ];
}
