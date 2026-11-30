import type { QuizItem } from "@/components/spm-quiz-runner";

import type { SpmQuestion } from "./spm-data";
import type { Paper2SectionQuestion } from "./spm-physics-2024";

export const ADDMATHS_2025_K1_QUESTIONS: SpmQuestion[] = [
  {
    id: "addm-2025-k1-1",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q1 [2m]",
    question: {
      en: "The straight lines AB: 2y − 8x + 1 = 0 and CD: y = 6px + 3 are parallel, where p is a constant. Find the value of p.",
      ms: "Garis lurus AB: 2y − 8x + 1 = 0 dan CD: y = 6px + 3 adalah selari, dengan p ialah pemalar. Cari nilai p.",
    },
    options: [
      { id: "a", text: { en: "p = 4/3", ms: "p = 4/3" }, correct: false },
      { id: "b", text: { en: "p = 2/3", ms: "p = 2/3" }, correct: true },
      { id: "c", text: { en: "p = 3/2", ms: "p = 3/2" }, correct: false },
      { id: "d", text: { en: "p = −2/3", ms: "p = −2/3" }, correct: false },
    ],
    explanation: {
      en: "2y = 8x − 1 → y = 4x − ½, so m_AB = 4. Since parallel, 6p = 4 → p = 2/3.",
      ms: "y = 4x − ½ memberi m_AB = 4. Kerana selari, 6p = 4 → p = 2/3.",
    },
  },
  {
    id: "addm-2025-k1-2",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q2 [3m]",
    question: {
      en: "Diagram 2 shows the straight line Y against X passing through (−6, 0) and (0, 3), where X = x²y and Y = y/x. Find (a) the gradient of the line, and (b) y in terms of x.",
      ms: "Rajah 2 menunjukkan garis lurus Y melawan X melalui (−6, 0) dan (0, 3), dengan X = x²y dan Y = y/x. Cari (a) kecerunan garis lurus itu, dan (b) y dalam sebutan x.",
    },
    options: [
      { id: "a", text: { en: "m = 1/2; y = 6x/(2 − x³)", ms: "m = 1/2; y = 6x/(2 − x³)" }, correct: true },
      { id: "b", text: { en: "m = −1/2; y = 6x/(2 + x³)", ms: "m = −1/2; y = 6x/(2 + x³)" }, correct: false },
      { id: "c", text: { en: "m = 2; y = 3x/(1 − 2x³)", ms: "m = 2; y = 3x/(1 − 2x³)" }, correct: false },
      { id: "d", text: { en: "m = 1/2; y = 3x/(2 − x³)", ms: "m = 1/2; y = 3x/(2 − x³)" }, correct: false },
    ],
    explanation: {
      en: "(a) m = (3 − 0)/(0 − (−6)) = 1/2. (b) Y = ½X + 3 → y/x = ½x²y + 3 → 2y = x³y + 6x → y(2 − x³) = 6x → y = 6x/(2 − x³).",
      ms: "(a) m = 3/6 = 1/2. (b) y/x = ½x²y + 3 → 2y − x³y = 6x → y = 6x/(2 − x³).",
    },
  },
  {
    id: "addm-2025-k1-3",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q3 [4m]",
    question: {
      en: "Given the arithmetic progression 9, 3, −3, ..., −105, find (a) the number of terms n, and (b) the sum of all the terms.",
      ms: "Diberi jujukan 9, 3, −3, ..., −105, cari (a) bilangan sebutan dan (b) hasil tambah semua sebutan itu.",
    },
    options: [
      { id: "a", text: { en: "n = 19, S = −912", ms: "n = 19, S = −912" }, correct: false },
      { id: "b", text: { en: "n = 20, S = −1,050", ms: "n = 20, S = −1,050" }, correct: false },
      { id: "c", text: { en: "n = 20, S = −960", ms: "n = 20, S = −960" }, correct: true },
      { id: "d", text: { en: "n = 21, S = −1,008", ms: "n = 21, S = −1,008" }, correct: false },
    ],
    explanation: {
      en: "(a) a = 9, d = −6: 9 + (n − 1)(−6) = −105 → −6(n − 1) = −114 → n = 20. (b) S₂₀ = (20/2)(9 − 105) = −960.",
      ms: "(a) 9 + (n − 1)(−6) = −105 → n = 20. (b) S₂₀ = 10(9 − 105) = −960.",
    },
  },
  {
    id: "addm-2025-k1-4",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q4 [11m]",
    question: {
      en: "(a) Two parallelograms of height p and bases (3+√2) and √8 have total area (9r + 3r√2); express p in terms of r. (b) Solve log_p 3 − log_p x = (1/3)log_p(2 − y) for x. (c) Find m if (xᵐ)ⁿ/(x+y)ᵐ − x^(mn+1)/(x+y)^(m+1) = y²(xᵐ)ⁿ + y x^(mn+1).",
      ms: "(a) Dua segi empat selari tinggi p, tapak (3+√2) dan √8, jumlah luas (9r + 3r√2); ungkapkan p dalam sebutan r. (b) Ungkapkan x dalam sebutan y daripada log_p 3 − log_p x = (1/3)log_p(2 − y). (c) Cari m daripada persamaan indeks.",
    },
    options: [
      { id: "a", text: { en: "p = −r + 2r√2; x = 3/(2 − y)^(1/3); m = −2", ms: "p = −r + 2r√2; x = 3/(2 − y)^(1/3); m = −2" }, correct: true },
      { id: "b", text: { en: "p = r − 2r√2; x = 3(2 − y)^(1/3); m = −2", ms: "p = r − 2r√2; x = 3(2 − y)^(1/3); m = −2" }, correct: false },
      { id: "c", text: { en: "p = −r + 2r√2; x = 3/(2 − y)³; m = 2", ms: "p = −r + 2r√2; x = 3/(2 − y)³; m = 2" }, correct: false },
      { id: "d", text: { en: "p = 3r + r√2; x = 3/(2 − y)^(1/3); m = −1", ms: "p = 3r + r√2; x = 3/(2 − y)^(1/3); m = −1" }, correct: false },
    ],
    explanation: {
      en: "(a) p(3 + 3√2) = 3r(3 + √2) → p = r(3 + √2)/(1 + √2) = −r + 2r√2. (b) 3/x = (2 − y)^(1/3) → x = 3/(2 − y)^(1/3). (c) LHS = y xᵐⁿ(x + y)^−(m+1) = RHS = y xᵐⁿ(x + y)¹ → −(m + 1) = 1 → m = −2.",
      ms: "(a) p = r(3 + √2)/(1 + √2) = −r + 2r√2. (b) x = 3/(2 − y)^(1/3). (c) −(m + 1) = 1 → m = −2.",
    },
  },
  {
    id: "addm-2025-k1-5",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q5 [2m]",
    question: {
      en: "The quadratic function f is defined by f(x) = k(x − p)² + q, where k, p, q are constants. (a) If k = 2, state the axis of symmetry. (b) If k increases from 2 to 3, how does the minimum point change?",
      ms: "Fungsi kuadratik f(x) = k(x − p)² + q dengan k, p, q pemalar. (a) Jika k = 2, nyatakan paksi simetri. (b) Jika k bertambah dari 2 ke 3, bagaimanakah kedudukan titik minimum berubah?",
    },
    options: [
      { id: "a", text: { en: "x = −p; shifts upward", ms: "x = −p; beralih ke atas" }, correct: false },
      { id: "b", text: { en: "x = p; shifts downward", ms: "x = p; beralih ke bawah" }, correct: false },
      { id: "c", text: { en: "x = p; does not change", ms: "x = p; tidak berubah" }, correct: true },
      { id: "d", text: { en: "x = q; does not change", ms: "x = q; tidak berubah" }, correct: false },
    ],
    explanation: {
      en: "In vertex form k(x − p)² + q, the vertex is (p, q) and axis of symmetry is x = p, both independent of k > 0.",
      ms: "Dalam bentuk verteks k(x − p)² + q, paksi simetri ialah x = p dan titik minimum kekal pada (p, q).",
    },
  },
  {
    id: "addm-2025-k1-6",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q6 [3m]",
    question: {
      en: "Diagram 6 shows vectors x (1 unit right, 1 unit up) and y (2 units right, 1 unit down) on a 1-unit square grid. State the magnitude |2x − y|.",
      ms: "Rajah 6 menunjukkan vektor x (1 kanan, 1 atas) dan y (2 kanan, 1 bawah) pada grid segi empat sama bersisi 1 unit. Nyatakan magnitud |2x − y|.",
    },
    options: [
      { id: "a", text: { en: "3", ms: "3" }, correct: true },
      { id: "b", text: { en: "√5", ms: "√5" }, correct: false },
      { id: "c", text: { en: "√13", ms: "√13" }, correct: false },
      { id: "d", text: { en: "1", ms: "1" }, correct: false },
    ],
    explanation: {
      en: "2x − y = 2(1, 1) − (2, −1) = (0, 3) = 3j, so |2x − y| = √(0² + 3²) = 3.",
      ms: "2x − y = 2(i + j) − (2i − j) = 3j → |2x − y| = 3.",
    },
  },
  {
    id: "addm-2025-k1-7",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q7 [2m]",
    question: {
      en: "(a) State the complementary angle, in radians, of α in terms of π and α. (b) In which quadrant does the terminal line of −225° lie?",
      ms: "(a) Nyatakan sudut pelengkap dalam radian bagi α dalam sebutan π dan α. (b) Di sukuan manakah garis sudut −225° terletak?",
    },
    options: [
      { id: "a", text: { en: "(π − α) rad; Quadrant III", ms: "(π − α) rad; Sukuan III" }, correct: false },
      { id: "b", text: { en: "(π/2 − α) rad; Quadrant II", ms: "(π/2 − α) rad; Sukuan II" }, correct: true },
      { id: "c", text: { en: "(π/2 − α) rad; Quadrant III", ms: "(π/2 − α) rad; Sukuan III" }, correct: false },
      { id: "d", text: { en: "(2π − α) rad; Quadrant II", ms: "(2π − α) rad; Sukuan II" }, correct: false },
    ],
    explanation: {
      en: "(a) Complementary angles sum to π/2 rad, so (π/2 − α) rad. (b) −225° rotates clockwise past −180° by 45°, ending in Quadrant II (equivalent to +135°).",
      ms: "(a) Sudut pelengkap = (π/2 − α) rad. (b) −225° bersamaan +135° di Sukuan II.",
    },
  },
  {
    id: "addm-2025-k1-8",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q8 [16m]",
    question: {
      en: "(a) f(x) = 3/(1 − 2x)⁸ gives f'(x) = a/(1 − 2x)^b; find a, b. (b) Min area of sector y = x² − 4x + 10p. (c) Cone V = 16π, h = 3 (fixed); find δV when r increases by 0.5%. (d) ∫₀ᵖ f = 3, ∫₀ᵖ g = 6, ∫₀ᵖ [hf+kg] − ∫_p⁰ g = 12; find h(k). (e) d/dx[(4/3)h(x)] = (x+1)/(3x−4); find ∫ (2x²−2)/(3x²−7x+4) dx.",
      ms: "(a) f(x) = 3/(1 − 2x)⁸, f'(x) = a/(1 − 2x)^b; cari a, b. (b) Luas minimum y = x² − 4x + 10p. (c) Kon V = 16π, h = 3; cari δV bila r bertambah 0.5%. (d) Ungkapkan h dalam sebutan k. (e) Cari kamiran dalam sebutan h(x).",
    },
    options: [
      { id: "a", text: { en: "a=48, b=9; 10p−4; 0.16π; h=2−2k; (8/3)h(x)+c", ms: "a=48, b=9; 10p−4; 0.16π; h=2−2k; (8/3)h(x)+c" }, correct: true },
      { id: "b", text: { en: "a=−24, b=9; 10p+4; 0.08π; h=6−2k; (4/3)h(x)+c", ms: "a=−24, b=9; 10p+4; 0.08π; h=6−2k; (4/3)h(x)+c" }, correct: false },
      { id: "c", text: { en: "a=48, b=7; 10p−4; 0.16π; h=2−2k; (2/3)h(x)+c", ms: "a=48, b=7; 10p−4; 0.16π; h=2−2k; (2/3)h(x)+c" }, correct: false },
      { id: "d", text: { en: "a=48, b=9; 10p−2; 0.32π; h=2+2k; (8/3)h(x)+c", ms: "a=48, b=9; 10p−2; 0.32π; h=2+2k; (8/3)h(x)+c" }, correct: false },
    ],
    explanation: {
      en: "(a) f'(x) = 3(−8)(−2)(1−2x)⁻⁹ = 48/(1−2x)⁹. (b) dy/dx = 2x−4 = 0 → x = 2 → y = 10p−4. (c) V = πr² = 16π → r = 4, δr = 0.02 → δV = 2π(4)(0.02) = 0.16π. (d) 3h + 6k + 6 = 12 → h = 2 − 2k. (e) 2(x+1)(x−1)/[(x−1)(3x−4)] integrates to 2(4/3 h(x)) + c = (8/3)h(x) + c.",
      ms: "(a) a=48, b=9. (b) x=2 → 10p−4. (c) r=4, δr=0.02 → δV=0.16π. (d) 3h+6k+6=12 → h=2−2k. (e) 2∫(x+1)/(3x−4) dx = (8/3)h(x) + c.",
    },
  },
  {
    id: "addm-2025-k1-9",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q9 [5m]",
    question: {
      en: "Table 9 shows discrete probabilities for talents passed X ∈ {0, 1, 2, 3}: 17/50, 22/50, 10/50, k. Contestants passing ≥ 2 talents qualify. Find k and the estimated qualifiers out of 1,850 contestants.",
      ms: "Jadual 9 menunjukkan taburan X ∈ {0, 1, 2, 3}: 17/50, 22/50, 10/50, k. Peserta lulus ≥ 2 bakat akan layak. Cari k dan anggaran peserta layak daripada 1,850 orang.",
    },
    options: [
      { id: "a", text: { en: "k = 1/50; 370", ms: "k = 1/50; 370" }, correct: false },
      { id: "b", text: { en: "k = 1/50; 407", ms: "k = 1/50; 407" }, correct: true },
      { id: "c", text: { en: "k = 3/50; 481", ms: "k = 3/50; 481" }, correct: false },
      { id: "d", text: { en: "k = 1/25; 444", ms: "k = 1/25; 444" }, correct: false },
    ],
    explanation: {
      en: "k = 1 − (17 + 22 + 10)/50 = 1/50. P(X ≥ 2) = 10/50 + 1/50 = 11/50 → 1850 × (11/50) = 407.",
      ms: "k = 1 − 49/50 = 1/50. P(X ≥ 2) = 11/50 → 1850 × 11/50 = 407.",
    },
  },
  {
    id: "addm-2025-k1-10",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q10 [4m]",
    question: {
      en: "(a) Ways to arrange 7 letters from 'SEMPURNA' without repetition. (b) Four-digit numbers formed using digits 1, 2, 3, 4, 5, 6 where repetition of 1, 2, 3, 4, 5 is NOT allowed (6 may repeat).",
      ms: "(a) Bilangan cara menyusun 7 huruf daripada 'SEMPURNA' tanpa ulangan. (b) Nombor 4 digit daripada 1, 2, 3, 4, 5, 6 dengan ulangan 1–5 tidak dibenarkan (6 boleh berulang).",
    },
    options: [
      { id: "a", text: { en: "40,320; 360", ms: "40,320; 360" }, correct: false },
      { id: "b", text: { en: "5,040; 501", ms: "5,040; 501" }, correct: false },
      { id: "c", text: { en: "40,320; 501", ms: "40,320; 501" }, correct: true },
      { id: "d", text: { en: "40,320; 1,296", ms: "40,320; 1,296" }, correct: false },
    ],
    explanation: {
      en: "(a) ⁸P₇ = 40,320. (b) ≤1 six: ⁶P₄ = 360; two 6s: ⁵C₂(4!/2!) = 120; three 6s: ⁵C₁(4!/3!) = 20; four 6s: 1 → 360 + 120 + 20 + 1 = 501.",
      ms: "(a) ⁸P₇ = 40,320. (b) 360 + 120 + 20 + 1 = 501.",
    },
  },
  {
    id: "addm-2025-k1-11",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q11 [4m]",
    question: {
      en: "25 students attend a STEM meeting. (a) Ways to choose 4 leaders. (b) Remaining boys : girls = 4 : 3 (includes boy Zam and girl Min); find ways to choose 5 committee members with boys > girls AND including either Zam or Min.",
      ms: "25 murid hadir mesyuarat STEM. (a) Cara memilih 4 pemimpin. (b) Baki lelaki : perempuan = 4 : 3 (termasuk Zam dan Min); cara memilih 5 ahli dengan bilangan lelaki > perempuan dan mesti termasuk Zam atau Min.",
    },
    options: [
      { id: "a", text: { en: "12,650; 5,445", ms: "12,650; 5,445" }, correct: true },
      { id: "b", text: { en: "12,650; 13,167", ms: "12,650; 13,167" }, correct: false },
      { id: "c", text: { en: "303,600; 5,445", ms: "303,600; 5,445" }, correct: false },
      { id: "d", text: { en: "12,650; 7,722", ms: "12,650; 7,722" }, correct: false },
    ],
    explanation: {
      en: "(a) ²⁵C₄ = 12,650. (b) Remaining 21 = 12 boys, 9 girls. Total(B > G) = ¹²C₅⁹C₀ + ¹²C₄⁹C₁ + ¹²C₃⁹C₂ = 792 + 4455 + 7920 = 13,167. Neither Zam nor Min = ¹¹C₅⁸C₀ + ¹¹C₄⁸C₁ + ¹¹C₃⁸C₂ = 462 + 2640 + 4620 = 7,722. Valid = 13,167 − 7,722 = 5,445.",
      ms: "(a) ²⁵C₄ = 12,650. (b) Semua(L > P) = 13,167; tanpa Zam & Min = 7,722 → 13,167 − 7,722 = 5,445.",
    },
  },
  {
    id: "addm-2025-k1-12",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q12 [8m]",
    question: {
      en: "Diagram 12 shows rectangle QRST and semicircle PQBAT (centre P), SR = 1.84 m, ∠SPR = 72°. [π = 3.142] Green sectors TPA, QPB need paint (RM6/tube, 0.25 m² each); blue region perimeter needs yellow ribbon (RM10/2 m roll). Find ∠APB (rad) and total decoration cost vs RM50 allocation.",
      ms: "Rajah 12 menunjukkan segi empat tepat QRST dan semi bulatan PQBAT (pusat P), SR = 1.84 m, ∠SPR = 72°. Sektor hijau TPA, QPB dicat (RM6/tiub 0.25 m²) dan perimeter biru dilekatkan riben (RM10/gulung 2 m). Cari ∠APB dan tentukan sama ada peruntukan RM50 mencukupi.",
    },
    options: [
      { id: "a", text: { en: "1.2568 rad; RM48 (sufficient)", ms: "1.2568 rad; RM48 (mencukupi)" }, correct: false },
      { id: "b", text: { en: "1.2568 rad; RM54 (not sufficient)", ms: "1.2568 rad; RM54 (tidak mencukupi)" }, correct: true },
      { id: "c", text: { en: "0.9426 rad; RM54 (not sufficient)", ms: "0.9426 rad; RM54 (tidak mencukupi)" }, correct: false },
      { id: "d", text: { en: "1.2568 rad; RM60 (not sufficient)", ms: "1.2568 rad; RM60 (tidak mencukupi)" }, correct: false },
    ],
    explanation: {
      en: "(a) ∠APB = 72° × 3.142/180° = 1.2568 rad. (b) r = 0.92 m, PR = 0.92/sin 36° = 1.5652 m, BR = 0.6452 m, Arc AB = 1.1563 m → Blue perimeter = 1.84 + 2(0.6452) + 1.1563 = 4.287 m → 3 rolls = RM30. Green area = 2×½(0.92)²(0.9426) = 0.7978 m² → 4 tubes = RM24. Total RM54 > RM50 (not sufficient).",
      ms: "(a) ∠APB = 1.2568 rad. (b) Perimeter biru = 4.287 m (3 gulung = RM30); luas hijau = 0.7978 m² (4 tiub = RM24). Jumlah RM54 > RM50 (tidak mencukupi).",
    },
  },
  {
    id: "addm-2025-k1-13",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q13 [8m]",
    question: {
      en: "The quadratic function f(x) = kx² + 3kx + 10k² has a maximum value of 49/4. Using completing the square, find k, and state the vertex and endpoints for −6 ≤ x ≤ 3.",
      ms: "Fungsi kuadratik f(x) = kx² + 3kx + 10k² mempunyai nilai maksimum 49/4. Cari nilai k dengan penyempurnaan kuasa dua, serta bucu dan titik hujung bagi −6 ≤ x ≤ 3.",
    },
    options: [
      { id: "a", text: { en: "k = −1; vertex (−3/2, 49/4); (−6, −8), (3, −8)", ms: "k = −1; verteks (−3/2, 49/4); (−6, −8), (3, −8)" }, correct: true },
      { id: "b", text: { en: "k = 49/40; vertex (−3/2, 49/4); (−6, 10), (3, 10)", ms: "k = 49/40; verteks (−3/2, 49/4); (−6, 10), (3, 10)" }, correct: false },
      { id: "c", text: { en: "k = −1; vertex (3/2, 49/4); (−6, −8), (3, −8)", ms: "k = −1; verteks (3/2, 49/4); (−6, −8), (3, −8)" }, correct: false },
      { id: "d", text: { en: "k = −2; vertex (−3/2, 49/4); (−6, −16), (3, −16)", ms: "k = −2; verteks (−3/2, 49/4); (−6, −16), (3, −16)" }, correct: false },
    ],
    explanation: {
      en: "f(x) = k(x + 3/2)² − (9/4)k + 10k². Equating −(9/4)k + 10k² = 49/4 → (k + 1)(40k − 49) = 0 → k = −1 (since maximum requires k < 0). Thus f(x) = −x² − 3x + 10: vertex (−3/2, 49/4), f(−6) = −8, f(3) = −8.",
      ms: "−(9/4)k + 10k² = 49/4 → k = −1 (k < 0 untuk maksimum). f(x) = −x² − 3x + 10 memberi bucu (−3/2, 49/4) dan f(−6) = f(3) = −8.",
    },
  },
  {
    id: "addm-2025-k1-14",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q14 [8m]",
    question: {
      en: "(a) Is g(x) = |1 − 3x| (−2 ≤ x ≤ 2) discrete or continuous? (b) Given f: x ↦ x + 3, find fⁿ(x) and find h(x) if hf¹⁰(x) = (x − 30)(x + 30).",
      ms: "(a) Adakah g(x) = |1 − 3x| (−2 ≤ x ≤ 2) fungsi diskret atau selanjar? (b) Diberi f: x ↦ x + 3, cari fⁿ(x) dan h(x) jika hf¹⁰(x) = (x − 30)(x + 30).",
    },
    options: [
      { id: "a", text: { en: "Discrete; fⁿ(x) = x + 3n; h(x) = x² − 30x", ms: "Diskret; fⁿ(x) = x + 3n; h(x) = x² − 30x" }, correct: false },
      { id: "b", text: { en: "Continuous; fⁿ(x) = x + 3n; h(x) = x² − 60x", ms: "Selanjar; fⁿ(x) = x + 3n; h(x) = x² − 60x" }, correct: true },
      { id: "c", text: { en: "Continuous; fⁿ(x) = x + 3ⁿ; h(x) = x² − 60x", ms: "Selanjar; fⁿ(x) = x + 3ⁿ; h(x) = x² − 60x" }, correct: false },
      { id: "d", text: { en: "Continuous; fⁿ(x) = x + 3n; h(x) = x² + 60x", ms: "Selanjar; fⁿ(x) = x + 3n; h(x) = x² + 60x" }, correct: false },
    ],
    explanation: {
      en: "(a) Continuous function (defined for all x ∈ [−2, 2] with no gaps). (b)(i) fⁿ(x) = x + 3n → f¹⁰(x) = x + 30. (ii) h(x + 30) = (x − 30)(x + 30); let u = x + 30 → h(u) = (u − 60)u → h(x) = x² − 60x.",
      ms: "(a) Fungsi selanjar. (b) fⁿ(x) = x + 3n → h(x + 30) = (x − 30)(x + 30) → h(x) = (x − 60)x = x² − 60x.",
    },
  },
  {
    id: "addm-2025-k1-15",
    type: "SELECT",
    yearTag: "SPM 2025 K1 • Q15 [8m]",
    question: {
      en: "(a) Prove (sin²θ + cos θ + 1)/(2 − cos θ) = (sec θ + 1)/sec θ. (b) Solve sin 2θ = −cos θ for −180° ≤ θ ≤ 540°.",
      ms: "(a) Buktikan (sin²θ + kos θ + 1)/(2 − kos θ) = (sek θ + 1)/sek θ. (b) Selesaikan sin 2θ = −kos θ bagi −180° ≤ θ ≤ 540°.",
    },
    options: [
      { id: "a", text: { en: "−150°, −90°, −30°, 90°, 210°, 270°, 330°, 450°", ms: "−150°, −90°, −30°, 90°, 210°, 270°, 330°, 450°" }, correct: true },
      { id: "b", text: { en: "−90°, 30°, 90°, 150°, 270°, 390°, 450°, 510°", ms: "−90°, 30°, 90°, 150°, 270°, 390°, 450°, 510°" }, correct: false },
      { id: "c", text: { en: "−150°, −30°, 90°, 210°, 270°, 330°", ms: "−150°, −30°, 90°, 210°, 270°, 330°" }, correct: false },
      { id: "d", text: { en: "−120°, −90°, −60°, 90°, 240°, 270°, 300°, 450°", ms: "−120°, −90°, −60°, 90°, 240°, 270°, 300°, 450°" }, correct: false },
    ],
    explanation: {
      en: "(a) (1 − cos²θ + cos θ + 1)/(2 − cos θ) = (1 + cos θ)(2 − cos θ)/(2 − cos θ) = 1 + cos θ = (sec θ + 1)/sec θ. (b) cos θ (2 sin θ + 1) = 0 → cos θ = 0 (−90°, 90°, 270°, 450°) or sin θ = −1/2 (−150°, −30°, 210°, 330°).",
      ms: "(a) 1 + kos θ = (sek θ + 1)/sek θ. (b) kos θ (2 sin θ + 1) = 0 → −150°, −90°, −30°, 90°, 210°, 270°, 330°, 450°.",
    },
  },
];

export const ADDMATHS_2025_K2_SECTIONS: Paper2SectionQuestion[] = [
  {
    id: "addm-2025-k2-q1",
    section: "A",
    questionNumber: 1,
    totalMarks: 7,
    stem: {
      en: "The graph of f(x) = x² − 2x + 6 − m intersects the x-axis at A(h, 0) and B(k, 0).",
      ms: "Graf fungsi kuadratik f(x) = x² − 2x + 6 − m menyilang paksi-x pada A(h, 0) dan B(k, 0).",
    },
    parts: [
      {
        label: "1(a)",
        prompt: { en: "Find the range of values of m.", ms: "Cari julat nilai m." },
        answer: { en: "Two distinct x-intercepts → b² − 4ac > 0 → (−2)² − 4(1)(6 − m) > 0 → 4 − 24 + 4m > 0 → m > 5.", ms: "4 − 4(6 − m) > 0 → m > 5." },
        marks: 2,
      },
      {
        label: "1(b)(i)-(ii)",
        prompt: {
          en: "If m = 6, find the range of x for f(x) > 8 using the number line method. Also form a quadratic equation in terms of m with roots (h + k + 1) and (hk − 1).",
          ms: "Jika m = 6, cari julat x bagi f(x) > 8 dengan kaedah garis nombor; dan bentukkan persamaan kuadratik dalam sebutan m berpunca (h + k + 1) dan (hk − 1).",
        },
        answer: {
          en: "(i) x² − 2x − 8 > 0 → (x − 4)(x + 2) > 0 → x < −2 or x > 4. (ii) h + k = 2, hk = 6 − m → new roots 3 and (5 − m) → SOR = 8 − m, POR = 15 − 3m → x² − (8 − m)x + (15 − 3m) = 0.",
          ms: "(i) x < −2 atau x > 4. (ii) x² − (8 − m)x + (15 − 3m) = 0.",
        },
        marks: 5,
      },
    ],
  },
  {
    id: "addm-2025-k2-q2",
    section: "A",
    questionNumber: 2,
    totalMarks: 7,
    stem: {
      en: "Trigonometric double angle and sketching.",
      ms: "Sudut berganda trigonometri dan lakaran graf.",
    },
    parts: [
      {
        label: "2(a)",
        prompt: { en: "Given tan θ = p (0° ≤ θ ≤ 90°), find cos 2θ in terms of p.", ms: "Diberi tan θ = p (0° ≤ θ ≤ 90°), cari kos 2θ dalam sebutan p." },
        answer: {
          en: "cos θ = 1/√(1 + p²), sin θ = p/√(1 + p²) → cos 2θ = cos²θ − sin²θ = (1 − p²)/(1 + p²).",
          ms: "kos 2θ = (1 − p²)/(1 + p²).",
        },
        marks: 2,
      },
      {
        label: "2(b)(i)-(ii)",
        prompt: {
          en: "Sketch y = −sin 2x for 0 ≤ x ≤ 3π/2. Sketch a suitable straight line on the same axes to find the number of solutions for −π/4 = sin x cos x.",
          ms: "Lakar graf y = −sin 2x bagi 0 ≤ x ≤ 3π/2 dan garis lurus yang sesuai untuk mencari bilangan penyelesaian bagi −π/4 = sin x kos x.",
        },
        answer: {
          en: "−π/4 = ½ sin 2x → −sin 2x = π/2 ≈ 1.571. Line y = π/2 lies above the maximum y = 1 of y = −sin 2x, so there are 0 solutions.",
          ms: "−sin 2x = π/2 ≈ 1.571 > 1 → garis y = π/2 tidak menyilang graf → 0 penyelesaian.",
        },
        marks: 5,
      },
    ],
  },
  {
    id: "addm-2025-k2-q3",
    section: "A",
    questionNumber: 3,
    totalMarks: 7,
    stem: {
      en: "Diagram 3 shows three sets: Set A (3x − 5) →g→ Set B (x) →gf→ Set C (4 − 6x).",
      ms: "Rajah 3 menunjukkan hubungan tiga set: Set A (3x − 5) →g→ Set B (x) →gf→ Set C (4 − 6x).",
    },
    parts: [
      {
        label: "3(a)-(b)",
        prompt: { en: "Determine gf(2), and without finding g⁻¹(x), determine f(x).", ms: "Tentukan gf(2), dan tanpa mencari g⁻¹(x), tentukan f(x)." },
        answer: {
          en: "(a) gf(2) = 4 − 6(2) = −8. (b) g(3x − 5) = x → g(u) = (u + 5)/3. Since g(f(x)) = 4 − 6x, (f(x) + 5)/3 = 4 − 6x → f(x) = 7 − 18x.",
          ms: "(a) gf(2) = −8. (b) g(x) = (x + 5)/3 → (f(x) + 5)/3 = 4 − 6x → f(x) = 7 − 18x.",
        },
        marks: 4,
      },
      {
        label: "3(c)(i)-(ii)",
        prompt: { en: "Find f⁻¹(x), and determine x if f⁻¹g(x) = 4gf(2).", ms: "Cari f⁻¹(x) dan tentukan x jika f⁻¹g(x) = 4gf(2)." },
        answer: {
          en: "f⁻¹(x) = (7 − x)/18. f⁻¹g(x) = [7 − (x + 5)/3]/18 = 4(−8) = −32 → 7 − (x + 5)/3 = −576 → (x + 5)/3 = 583 → x = 1,744.",
          ms: "f⁻¹(x) = (7 − x)/18; [7 − (x + 5)/3]/18 = −32 → x = 1,744.",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "addm-2025-k2-q4",
    section: "A",
    questionNumber: 4,
    totalMarks: 7,
    stem: {
      en: "Diagram 4 shows alternating blue and yellow semicircles whose diameters form a GP with common ratio 4/5 and sum to infinity 38 cm.",
      ms: "Rajah 4 menunjukkan semi bulatan biru dan kuning berselang-seli dengan diameter membentuk JG bernisbah sepunya 4/5 dan hasil tambah hingga ketakterhinggaan 38 cm.",
    },
    parts: [
      {
        label: "4(a)(i)-(ii)",
        prompt: { en: "Find the diameter of the first semicircle, and the arc length of the 8th semicircle in terms of π.", ms: "Cari diameter semi bulatan pertama dan panjang lengkok semi bulatan ke-8 dalam sebutan π." },
        answer: {
          en: "(i) d₁/(1 − 4/5) = 38 → d₁ = 7.6 cm. (ii) d₈ = 7.6(4/5)⁷ = 1.59384 cm → arc length = ½ π d₈ = 0.7969π cm (or 3125/3906.25 ≈ 0.797π).",
          ms: "(i) d₁ = 7.6 cm. (ii) Panjang lengkok ke-8 = ½π(7.6)(4/5)⁷ = 0.7969π cm.",
        },
        marks: 4,
      },
      {
        label: "4(b)",
        prompt: { en: "Given the sum of the areas of the first n blue semicircles is less than 12π cm², find n.", ms: "Diberi hasil tambah luas n semi bulatan biru pertama kurang daripada 12π cm², cari nilai n." },
        answer: {
          en: "Blue semicircles (1st, 3rd, ...): a_A = ½π(3.8)² = 7.22π, r_A = (4/5)⁴ = 0.4096. 7.22(1 − 0.4096ⁿ)/(1 − 0.4096) < 12 → 0.4096ⁿ > 0.01872 → n ≤ 4 (max n = 4; S₄ = 11.88π < 12π).",
          ms: "a = 7.22π, r = 0.4096 → 7.22(1 − 0.4096ⁿ)/0.5904 < 12 → n = 4 (maksimum).",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "addm-2025-k2-q5",
    section: "A",
    questionNumber: 5,
    totalMarks: 6,
    stem: {
      en: "Diagram 5 shows A(6, −11) and B(−4, 13) on a Cartesian plane.",
      ms: "Rajah 5 menunjukkan A(6, −11) dan B(−4, 13) pada satah Cartes.",
    },
    parts: [
      {
        label: "5(a)",
        prompt: { en: "Determine AB.", ms: "Tentukan vektor AB." },
        answer: { en: "AB = OB − OA = (−4 − 6)i + (13 − (−11))j = −10i + 24j.", ms: "AB = −10i + 24j." },
        marks: 2,
      },
      {
        label: "5(b)(i)-(ii)",
        prompt: { en: "Given OC = (m + 2)i + 12j is parallel to AB, find m and the unit vector of OC as a column vector.", ms: "Diberi OC = (m + 2)i + 12j selari dengan AB, cari m dan vektor unit dalam arah OC dalam bentuk vektor lajur." },
        answer: {
          en: "(i) (m + 2)/(−10) = 12/24 = 1/2 → m + 2 = −5 → m = −7. (ii) OC = (−5, 12), |OC| = 13 → unit vector = (−5/13, 12/13)ᵀ.",
          ms: "(i) m = −7. (ii) Vektor unit = (−5/13, 12/13)ᵀ.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "addm-2025-k2-q6",
    section: "A",
    questionNumber: 6,
    totalMarks: 8,
    stem: {
      en: "Wan arranges ten identical rectangular cards (each of area 17.5 cm²) as shown in Diagram 6 with total outer perimeter 81 cm.",
      ms: "Wan menyusun sepuluh keping kad segi empat tepat serupa (luas 17.5 cm² setiap satu) seperti Rajah 6 dengan perimeter susunan 81 cm.",
    },
    parts: [
      {
        label: "6(a)",
        prompt: { en: "Find the length and width of one card.", ms: "Cari panjang dan lebar sekeping kad." },
        answer: {
          en: "LW = 17.5 and 8L + 10W = 81 → 8L + 175/L = 81 → (L − 7)(8L − 25) = 0 → L = 7 cm, W = 2.5 cm (since L > W).",
          ms: "LW = 17.5 dan 8L + 10W = 81 → L = 7 cm, W = 2.5 cm.",
        },
        marks: 5,
      },
      {
        label: "6(b)",
        prompt: { en: "Can Wan cut exactly 10 cards from a 17 cm × 11 cm cardboard? Justify.", ms: "Adakah Wan boleh memotong tepat 10 kad daripada kadbod 17 cm × 11 cm? Justifikasikan." },
        answer: {
          en: "No. Although cardboard area (187 cm²) > 10 × 17.5 (175 cm²), a 17 × 11 cm sheet fits at most 2 × 4 = 8 horizontal cards (14 × 10 cm) plus 1 vertical card in the 3 × 11 cm strip = 9 cards (< 10).",
          ms: "Tidak. Walaupun luas kadbod 187 cm² > 175 cm², hanya maksimum 9 keping kad (8 melintang + 1 menegak) boleh dipotong.",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "addm-2025-k2-q7",
    section: "A",
    questionNumber: 7,
    totalMarks: 8,
    stem: {
      en: "Diagram 7.1 shows tangent PA to y = 8/x at P(h, 8/h) passing through A(3, 2), and straight line AQR meeting curve at Q(4h, y) and x-axis at R.",
      ms: "Rajah 7.1 menunjukkan tangen PA kepada y = 8/x pada P(h, 8/h) melalui A(3, 2), dan garis lurus AQR melalui Q(4h, y) dan paksi-x pada R.",
    },
    parts: [
      {
        label: "7(a)(i)-(ii)",
        prompt: { en: "Find the value of h and the coordinates of Q.", ms: "Cari nilai h dan koordinat Q." },
        answer: {
          en: "dy/dx = −8/x² → −8/h² = (8/h − 2)/(h − 3) → 2h² − 16h + 24 = 0 → h = 2 (since h < 3). At Q, x = 4h = 8 → y = 8/8 = 1 → Q(8, 1).",
          ms: "h = 2; Q(8, 1).",
        },
        marks: 5,
      },
      {
        label: "7(b)",
        prompt: { en: "Curve y = g(x) has gradient function (x − 13)²(x − 4) and stationary point at R on the x-axis. Determine the nature of R.", ms: "Lengkung y = g(x) mempunyai fungsi kecerunan (x − 13)²(x − 4) dan titik pegun pada R di paksi-x. Tentukan sifat titik pegun di R." },
        answer: {
          en: "Line AQ passes (3, 2) and (8, 1), hitting x-axis at R(13, 0). Around x = 13, g'(12.9) > 0 and g'(13.1) > 0 (no sign change), so R is a point of inflection.",
          ms: "Garis AQ memotong paksi-x di R(13, 0). Kerana g'(x) > 0 sebelum dan selepas x = 13, R ialah titik lengkok balas.",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "addm-2025-k2-q8",
    section: "B",
    questionNumber: 8,
    totalMarks: 10,
    stem: {
      en: "Diagram 8 shows curve y = f(x) (gradient function x/2) intersecting straight line y = −2x + 14 at A(4, 6).",
      ms: "Rajah 8 menunjukkan lengkung y = f(x) (fungsi kecerunan x/2) bersilang garis y = −2x + 14 pada A(4, 6).",
    },
    parts: [
      {
        label: "8(a)",
        prompt: { en: "Find the equation of the curve.", ms: "Cari persamaan lengkung itu." },
        answer: { en: "y = x²/4 + c; at (4, 6): 6 = 4 + c → c = 2 → y = x²/4 + 2.", ms: "y = x²/4 + 2." },
        marks: 2,
      },
      {
        label: "8(b)-(c)",
        prompt: {
          en: "Find the area bounded by the curve, x = 4, x-axis, and y-axis; and find the volume (in terms of π) when the shaded region (above curve, below y = −2x + 14, x ≥ 0) is revolved 360° about the y-axis.",
          ms: "Cari luas dibatasi lengkung, x = 4, paksi-x dan paksi-y; serta isi padu janaan apabila rantau berlorek dikisarkan 360° pada paksi-y.",
        },
        answer: {
          en: "(b) ∫₀⁴ (x²/4 + 2) dx = [x³/12 + 2x]₀⁴ = 16/3 + 8 = 40/3 (13⅓) units². (c) V = π ∫₂⁶ 4(y − 2) dy + ⅓π(4)²(14 − 6) = 32π + (128/3)π = (224/3)π (74⅔π) units³.",
          ms: "(b) Luas = 40/3 unit². (c) Isi padu = 32π + (128/3)π = (224/3)π unit³.",
        },
        marks: 8,
      },
    ],
  },
  {
    id: "addm-2025-k2-q9",
    section: "B",
    questionNumber: 9,
    totalMarks: 10,
    stem: {
      en: "Test time X ~ N(32, 36) and a 6-question MCQ quiz (3 choices per question, pass > 70%).",
      ms: "Masa ujian X ~ N(32, 36) dan kuiz 6 soalan aneka pilihan (3 pilihan setiap soalan, hadiah jika skor > 70%).",
    },
    parts: [
      {
        label: "9(a)(i)-(ii)",
        prompt: { en: "Shade P(X ≤ 35) and find its probability; find t if 12% take less than t minutes.", ms: "Lorek P(X ≤ 35) dan cari kebarangkaliannya; cari t jika 12% mengambil masa kurang daripada t minit." },
        answer: {
          en: "(i) P(Z ≤ 0.5) = 1 − 0.3085 = 0.6915. (ii) P(Z < z) = 0.12 → z = −1.175 → t = 32 − 6(1.175) = 24.95 min.",
          ms: "(i) 0.6915. (ii) z = −1.175 → t = 24.95 minit.",
        },
        marks: 6,
      },
      {
        label: "9(b)",
        prompt: { en: "A student guesses all 6 MCQs randomly; find the probability of NOT getting a prize.", ms: "Seorang murid meneka kesemua 6 soalan secara rawak; cari kebarangkalian tidak mendapat hadiah." },
        answer: { en: "Need > 4.2 (i.e. 5 or 6 correct) for prize, p = 1/3. P(not prize) = 1 − P(5) − P(6) = 1 − 13/729 = 716/729 = 0.9822.", ms: "1 − P(X=5) − P(X=6) = 716/729 = 0.9822." },
        marks: 4,
      },
    ],
  },
  {
    id: "addm-2025-k2-q10",
    section: "B",
    questionNumber: 10,
    totalMarks: 10,
    stem: {
      en: "Table 10.1 gives x = 2, 2.45, 3.16, 4, 5, 5.7 and y = 17.6, 34.3, 71.1, 99.2, 180.25, 250.8, related by y = (2/a)x³ + bx.",
      ms: "Jadual 10.1 memberi x = 2..5.7 dan y = 17.6..250.8 yang dihubungkan oleh y = (2/a)x³ + bx.",
    },
    parts: [
      {
        label: "10(a)-(b)",
        prompt: { en: "Compute x² and y/x, then plot y/x against x² with line of best fit.", ms: "Isi nilai x² dan y/x, kemudian plot y/x melawan x² dan lukis garis lurus penyuaian terbaik." },
        answer: {
          en: "x²: 4.00, 6.00, 9.99, 16.00, 25.00, 32.49; y/x: 8.80, 14.00, 22.50 (outlier), 24.80, 36.05, 44.00.",
          ms: "x²: 4.00..32.49; y/x: 8.80, 14.00, 22.50 (terpencil), 24.80, 36.05, 44.00.",
        },
        marks: 5,
      },
      {
        label: "10(c)(i)-(ii)",
        prompt: { en: "Reduce to linear form, find a and b from the graph, and find the corrected value of the misrecorded y.", ms: "Tukarkan kepada bentuk linear, cari a dan b daripada graf, serta nilai y yang betul bagi data tersalah catat." },
        answer: {
          en: "y/x = (2/a)x² + b. Best-fit line excluding x=3.16 gives gradient 2/a ≈ 1.20 → a ≈ 1.67, intercept b ≈ 5.44. At x² = 9.99, y/x ≈ 17.45 → corrected y ≈ 3.16 × 17.45 ≈ 55.1 (in place of 71.1).",
          ms: "y/x = (2/a)x² + b → a ≈ 1.67, b ≈ 5.44; nilai y betul bagi x = 3.16 ialah ≈ 55.1.",
        },
        marks: 5,
      },
    ],
  },
  {
    id: "addm-2025-k2-q11",
    section: "B",
    questionNumber: 11,
    totalMarks: 10,
    stem: {
      en: "Diagram 11 shows straight lines AEC and DB with D(−3, 11), B(p, 5), E(−4, −2), C(6, 0), and AE : EC = 1 : 2.",
      ms: "Rajah 11 menunjukkan garis lurus AEC dan DB dengan D(−3, 11), B(p, 5), E(−4, −2), C(6, 0), dan AE : EC = 1 : 2.",
    },
    parts: [
      {
        label: "11(a)(i)-(ii)",
        prompt: { en: "Find the coordinates of A, and find p if Area ΔABC = 48 units².", ms: "Cari koordinat A, dan nilai p jika luas ΔABC = 48 unit²." },
        answer: {
          en: "(i) E = (2A + C)/3 → A = (−9, −3). (ii) ½|−63 − (30 − 3p)| = 48 → |3p − 93| = 96 → p = −1 (since B is in Quadrant II).",
          ms: "(i) A(−9, −3). (ii) p = −1.",
        },
        marks: 4,
      },
      {
        label: "11(b)-(c)",
        prompt: {
          en: "DF is perpendicular to DB at D; find DF in intercept form. Point F is the y-intercept of DF; find locus M such that MF = (2/3)MC.",
          ms: "DF berserenjang DB di D; cari persamaan DF dalam bentuk pintasan. Titik F ialah pintasan-y bagi DF; cari lokus M dengan MF = (2/3)MC.",
        },
        answer: {
          en: "(b) m_DB = −3 → m_DF = 1/3 → y − 11 = (1/3)(x + 3) → x/(−36) + y/12 = 1. (c) F(0, 12), C(6, 0): 9[x² + (y − 12)²] = 4[(x − 6)² + y²] → 5x² + 5y² + 48x − 216y + 1152 = 0.",
          ms: "(b) x/(−36) + y/12 = 1. (c) 5x² + 5y² + 48x − 216y + 1152 = 0.",
        },
        marks: 6,
      },
    ],
  },
  {
    id: "addm-2025-k2-q12",
    section: "C",
    questionNumber: 12,
    totalMarks: 10,
    stem: {
      en: "Particles P and Q pass fixed point O with velocities v_P = t − 2t² + 10 and v_Q = 2 + 8t − t².",
      ms: "Zarah P dan Q melalui titik tetap O dengan halaju v_P = t − 2t² + 10 dan v_Q = 2 + 8t − t².",
    },
    parts: [
      {
        label: "12(a)-(b)",
        prompt: { en: "State initial velocity of Q, and determine if P and Q move in the same direction when P is at maximum velocity.", ms: "Nyatakan halaju awal Q, dan tentukan sama ada P dan Q bergerak dalam arah sama ketika P berhalaju maksimum." },
        answer: {
          en: "(a) v_Q(0) = 2 m s⁻¹. (b) dv_P/dt = 1 − 4t = 0 → t = 0.25 s. v_P(0.25) = 10.125 > 0 and v_Q(0.25) = 3.9375 > 0 → same direction.",
          ms: "(a) 2 m s⁻¹. (b) t = 0.25 s → v_P > 0 dan v_Q > 0 → arah yang sama.",
        },
        marks: 5,
      },
      {
        label: "12(c)",
        prompt: { en: "Find the total distance travelled by particle P in the first 3 seconds.", ms: "Cari jumlah jarak dilalui zarah P dalam 3 saat pertama." },
        answer: {
          en: "v_P = −(2t − 5)(t + 2) = 0 → t = 2.5 s. s_P(t) = ½t² − (2/3)t³ + 10t → Distance = s_P(2.5) + |s_P(3) − s_P(2.5)| = 17.7083 + 1.2083 = 18.92 m (18 11/12 m).",
          ms: "v_P = 0 pada t = 2.5 s → Jumlah jarak = 17.7083 + 1.2083 = 18.92 m.",
        },
        marks: 5,
      },
    ],
  },
  {
    id: "addm-2025-k2-q13",
    section: "C",
    questionNumber: 13,
    totalMarks: 10,
    stem: {
      en: "Diagram 13 shows a transparent glass block with horizontal base ABCD and coloured plane AFB. Isosceles ΔABE (AB = AE) has area 9√2 cm² and ∠BAE = 45°.",
      ms: "Rajah 13 menunjukkan blok kaca lutsinar dengan tapak ABCD dan satah berwarna AFB. ΔABE sama kaki (AB = AE) berkeluasan 9√2 cm² dan ∠BAE = 45°.",
    },
    parts: [
      {
        label: "13(a)",
        prompt: { en: "Show that AB = 6 cm.", ms: "Tunjukkan bahawa AB = 6 cm." },
        answer: { en: "½(AB)² sin 45° = 9√2 → ½(AB)²(√2/2) = 9√2 → AB² = 36 → AB = 6 cm.", ms: "½(AB)²(√2/2) = 9√2 → AB = 6 cm." },
        marks: 2,
      },
      {
        label: "13(b)(i)-(ii)",
        prompt: { en: "Given BC = 12 cm, AF = 10 cm, CF = 7 cm, ∠FCB = 90°, calculate ∠AFB and the area of ΔAFB using Heron's formula.", ms: "Diberi BC = 12, AF = 10, CF = 7, ∠FCB = 90°, hitung ∠AFB dan luas ΔAFB menggunakan rumus Heron." },
        answer: {
          en: "BF = √(12² + 7²) = √193 = 13.8924 cm. cos∠AFB = (10² + 193 − 6²)/(20√193) → ∠AFB = 22.34°. s = (6 + 10 + 13.8924)/2 = 14.9462 → Area = √[s(s−6)(s−10)(s−13.8924)] = 26.40 cm².",
          ms: "BF = √193 cm → ∠AFB = 22.34°; Luas = 26.40 cm².",
        },
        marks: 5,
      },
      {
        label: "13(c)(i)-(ii)",
        prompt: { en: "Sketch ΔA'B'F' of different shape with A'B' = AB, A'F' = AF, ∠A'F'B' = ∠AFB, and calculate ∠A'B'F'.", ms: "Lakar ΔA'B'F' bentuk berbeza daripada ΔABF dan hitung ∠A'B'F'." },
        answer: { en: "sin∠ABF = 10 sin 22.34° / 6 = 0.6335 → acute ∠ABF = 39.30° → obtuse ∠A'B'F' = 180° − 39.30° = 140.70°.", ms: "∠ABF tirus = 39.30° → ∠A'B'F' = 140.70°." },
        marks: 3,
      },
    ],
  },
  {
    id: "addm-2025-k2-q14",
    section: "C",
    questionNumber: 14,
    totalMarks: 10,
    stem: {
      en: "Table 14 shows price indices in 2024 (base 2022): P = 130, Q = 120, R = x.",
      ms: "Jadual 14 menunjukkan indeks harga tahun 2024 (asas 2022): P = 130, Q = 120, R = x.",
    },
    parts: [
      {
        label: "14(a)(i)-(ii)",
        prompt: { en: "Price of R fell 7% from 2022 to 2024. Find x, and find R's 2022 price if its 2024 price is RM18.60.", ms: "Harga R menyusut 7% dari 2022 ke 2024. Cari x, dan harga R pada 2022 jika harga 2024 ialah RM18.60." },
        answer: { en: "x = 93; 2022 price = 18.60 / 0.93 = RM20.00.", ms: "x = 93; harga 2022 = RM20.00." },
        marks: 3,
      },
      {
        label: "14(b)(i)-(ii)",
        prompt: {
          en: "Cost ratio P : Q = 2 : 5 and Q : R = 3 : 4; find and interpret the 2024 composite index. Costs rise 15% from 2024 to 2026; if 2022 cost is RM40, find the 2026 selling price range for at least 50% profit.",
          ms: "Nisbah kos P : Q = 2 : 5 dan Q : R = 3 : 4; hitung dan tafsirkan indeks gubahan 2024. Kos naik 15% dari 2024 ke 2026; jika kos 2022 RM40, tentukan julat harga jualan 2026 untuk untung ≥ 50%.",
        },
        answer: {
          en: "(i) P : Q : R = 6 : 15 : 20 (sum 41). Ī = (130×6 + 120×15 + 93×20)/41 = 4440/41 = 108.29 (8.29% cost increase from 2022 to 2024). (ii) 2026 cost = 40 × (4440/4100) × 1.15 = RM49.81 → Selling price ≥ 1.50 × 49.8146 = RM74.72.",
          ms: "(i) P:Q:R = 6:15:20 → Ī = 108.29 (kenaikan kos 8.29%). (ii) Kos 2026 = RM49.81 → Harga jualan ≥ RM74.72.",
        },
        marks: 7,
      },
    ],
  },
  {
    id: "addm-2025-k2-q15",
    section: "C",
    questionNumber: 15,
    totalMarks: 10,
    stem: {
      en: "Sam transports x boxes of fruit A (10 kg) and y boxes of fruit B (5 kg): max load 70 boxes, max mass 500 kg. Third constraint (page 36 graph) shades below dashed line y = 3x.",
      ms: "Sam mengangkut x kotak buah A (10 kg) dan y kotak buah B (5 kg): muatan maksimum 70 kotak, jisim ≤ 500 kg. Kekangan ketiga (halaman 36) berlorek di bawah garis sempang y = 3x.",
    },
    parts: [
      {
        label: "15(a)-(c)",
        prompt: { en: "Write the two inequalities, state the third constraint in words, and construct/label region R.", ms: "Tulis dua ketaksamaan, nyatakan kekangan ketiga dalam perkataan, serta bina dan label rantau R." },
        answer: {
          en: "(a) x + y ≤ 70, 10x + 5y ≤ 500 (2x + y ≤ 100). (b) Number of boxes of fruit B is less than 3 times the number of boxes of fruit A (y < 3x). (c) Shade enclosed region R.",
          ms: "(a) x + y ≤ 70, 2x + y ≤ 100. (b) Bilangan kotak buah B kurang daripada 3 kali bilangan kotak buah A (y < 3x).",
        },
        marks: 5,
      },
      {
        label: "15(d)(i)-(ii)",
        prompt: {
          en: "Find the range of x if y = 20. Wages are RM1.50/box A and RM1.75/box B; Sam works ≤ 8 h/day with each round-trip taking 3.5 h. Find his maximum total daily wages.",
          ms: "Cari julat x jika y = 20. Upah ialah RM1.50/kotak A dan RM1.75/kotak B; Sam bekerja ≤ 8 jam/hari dan satu penghantaran mengambil masa 3.5 jam. Cari jumlah upah harian maksimum.",
        },
        answer: {
          en: "(i) 7 ≤ x ≤ 40 (since x > 20/3 and 2x + 20 ≤ 100). (ii) Max 2 trips/day (7 h ≤ 8 h). Optimal integer point in R (below dashed y = 3x) is (18, 52): per trip = 1.50(18) + 1.75(52) = RM118.00 → Max daily wages = 2 × RM118.00 = RM236.00.",
          ms: "(i) 7 ≤ x ≤ 40. (ii) Maksimum 2 perjalanan/hari; titik optimum (18, 52) memberi RM118/perjalanan → Upah harian maksimum = RM236.00.",
        },
        marks: 5,
      },
    ],
  },
];

export function getAddmaths2025K2QuizItems(): QuizItem[] {
  return [
    {
      id: "addm-2025-draw-vec-k1",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2025 K1 • Q6(a) Drawing [2m]",
      question: {
        en: "Paper 1 Drawing Task (Q6a): Given x = (1, 1) and y = (2, −1) on a 1-unit square grid, draw and label vector 2x − y.",
        ms: "Tugas Melukis Kertas 1 (S6a): Diberi x = (1, 1) dan y = (2, −1) pada grid 1 unit, lukis dan label vektor 2x − y.",
      },
      options: [{ id: "draw-ok", text: { en: "Drawn & checked", ms: "Dilukis & disemak" }, correct: true }],
      drawingChecklist: [
        { en: "Vertical arrow spanning exactly 3 grid units straight upward", ms: "Anak panah menegak sepanjang 3 petak ke atas" },
        { en: "Arrowhead pointing upward and labelled 2x − y", ms: "Anak panah menghala ke atas dan dilabel 2x − y" },
      ],
      sampleAnswer: {
        en: "Draw two copies of x (up-right) followed by −y (2 left, 1 up), then draw the resultant straight vertical arrow 3 units upward labelled 2x − y.",
        ms: "Lukis 2x diikuti −y, kemudian lukis vektor paduan tegak ke atas sepanjang 3 unit berlabel 2x − y.",
      },
      explanation: {
        en: "2x − y = (2, 2) − (2, −1) = (0, 3).",
        ms: "2x − y = (0, 3).",
      },
    },
    {
      id: "addm-2025-draw-quad-k1",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2025 K1 • Q13(b) Drawing [3m]",
      question: {
        en: "Paper 1 Sketching Task (Q13b): Sketch f(x) = −x² − 3x + 10 for −6 ≤ x ≤ 3. Mark vertex (−3/2, 49/4), intercepts (−5, 0), (2, 0), (0, 10), and endpoints (−6, −8), (3, −8).",
        ms: "Tugas Melakar Kertas 1 (S13b): Lakar graf f(x) = −x² − 3x + 10 bagi −6 ≤ x ≤ 3 dengan label verteks (−3/2, 49/4), pintasan dan titik hujung.",
      },
      options: [{ id: "draw-ok", text: { en: "Drawn & checked", ms: "Dilukis & disemak" }, correct: true }],
      drawingChecklist: [
        { en: "Inverted parabola with max vertex at (−1.5, 12.25)", ms: "Parabola terbalik dengan titik maksimum (−1.5, 12.25)" },
        { en: "x-intercepts (−5, 0), (2, 0), y-intercept (0, 10), and endpoints (−6, −8), (3, −8)", ms: "Pintasan (−5,0), (2,0), (0,10) dan titik hujung (−6,−8), (3,−8) ditanda" },
      ],
      sampleAnswer: {
        en: "Plot endpoints (−6, −8) and (3, −8), x-intercepts −5 and 2, y-intercept 10, and vertex (−1.5, 12.25), joining with a smooth inverted U-curve.",
        ms: "Plot titik hujung (−6, −8) dan (3, −8), pintasan −5, 2, 10 dan puncak (−1.5, 12.25) dengan lengkung licin.",
      },
      explanation: {
        en: "Symmetric about x = −1.5 over [−6, 3].",
        ms: "Simetri pada paksi x = −1.5 dalam julat [−6, 3].",
      },
    },
    {
      id: "addm-2025-draw-mod-k1",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2025 K1 • Q14(a)(ii) Drawing [2m]",
      question: {
        en: "Paper 1 Sketching Task (Q14a)(ii): Sketch g(x) = |1 − 3x| for −2 ≤ x ≤ 2.",
        ms: "Tugas Melakar Kertas 1 (S14a)(ii): Lakar graf g(x) = |1 − 3x| bagi −2 ≤ x ≤ 2.",
      },
      options: [{ id: "draw-ok", text: { en: "Drawn & checked", ms: "Dilukis & disemak" }, correct: true }],
      drawingChecklist: [
        { en: "V-shaped straight lines touching x-axis at (1/3, 0) and crossing y-axis at (0, 1)", ms: "Graf bentuk-V menyentuh paksi-x di (1/3, 0) dan memotong paksi-y di (0, 1)" },
        { en: "Endpoints marked at (−2, 7) and (2, 5)", ms: "Titik hujung (−2, 7) dan (2, 5) dilabel jelas" },
      ],
      sampleAnswer: {
        en: "Draw straight segment from (−2, 7) through (0, 1) to vertex (1/3, 0), then straight segment up to (2, 5).",
        ms: "Lukis garis lurus dari (−2, 7) melalui (0, 1) ke bucu (1/3, 0), kemudian naik ke (2, 5).",
      },
      explanation: {
        en: "Modulus of a linear function forms a V-shape reflected at y = 0.",
        ms: "Fungsi modulus linear menghasilkan bentuk-V yang terpantul pada paksi-x.",
      },
    },
    {
      id: "addm-2025-draw-trig-k2",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2025 K2 • Q2(b) Drawing [3m]",
      question: {
        en: "Paper 2 Sketching Task (Q2b): Sketch y = −sin 2x for 0 ≤ x ≤ 3π/2, and draw the straight line y = π/2 to verify there are 0 solutions.",
        ms: "Tugas Melakar Kertas 2 (S2b): Lakar y = −sin 2x bagi 0 ≤ x ≤ 3π/2 dan garis lurus y = π/2 untuk menunjukkan 0 penyelesaian.",
      },
      options: [{ id: "draw-ok", text: { en: "Drawn & checked", ms: "Dilukis & disemak" }, correct: true }],
      drawingChecklist: [
        { en: "1.5 inverted sine cycles: trough (π/4, −1), peak (3π/4, 1), trough (5π/4, −1), ending at (3π/2, 0)", ms: "1.5 kitaran songsang: minimum (π/4, −1), puncak (3π/4, 1), minimum (5π/4, −1), tamat (3π/2, 0)" },
        { en: "Horizontal line y = π/2 (≈ 1.57) drawn above max y = 1 with no intersection", ms: "Garis mengufuk y = π/2 (≈ 1.57) di atas puncak y = 1 tanpa persilangan" },
      ],
      sampleAnswer: {
        en: "Sketch y = −sin 2x oscillating in [−1, 1] over [0, 3π/2] and draw horizontal line y = π/2 above y = 1 (0 intersections).",
        ms: "Lakar y = −sin 2x antara −1 dan 1, kemudian lukis garis y = π/2 di atas y = 1 (tiada persilangan).",
      },
      explanation: {
        en: "−π/4 = ½ sin 2x → −sin 2x = π/2 ≈ 1.57 > 1 → 0 solutions.",
        ms: "−sin 2x = π/2 ≈ 1.57 > 1 → 0 penyelesaian.",
      },
    },
    {
      id: "addm-2025-draw-lp-k2",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2025 K2 • Q15(c) Drawing [2m]",
      question: {
        en: "Paper 2 Graphing Task (Q15c): On the grid with dashed y = 3x already drawn, construct and label region R satisfying x + y ≤ 70, 2x + y ≤ 100, and y < 3x.",
        ms: "Tugas Graf Kertas 2 (S15c): Dengan garis sempang y = 3x sedia ada, bina dan label rantau R yang memenuhi x + y ≤ 70, 2x + y ≤ 100 dan y < 3x.",
      },
      options: [{ id: "draw-ok", text: { en: "Drawn & checked", ms: "Dilukis & disemak" }, correct: true }],
      drawingChecklist: [
        { en: "Solid line x + y = 70 through (0, 70) and (70, 0)", ms: "Garis penuh x + y = 70 melalui (0, 70) dan (70, 0)" },
        { en: "Solid line 2x + y = 100 through (0, 100) and (50, 0)", ms: "Garis penuh 2x + y = 100 melalui (0, 100) dan (50, 0)" },
        { en: "Region below all three lines (above x-axis) shaded and labelled R", ms: "Rantau di bawah ketiga-tiga garis dilorek dan dilabel R" },
      ],
      sampleAnswer: {
        en: "Draw solid lines (0,70)–(70,0) and (0,100)–(50,0); shade and label enclosed region R with vertices (0,0), (50,0), (30,40), and open vertex (17.5, 52.5).",
        ms: "Lukis garis penuh (0,70)–(70,0) dan (0,100)–(50,0); lorek dan label R.",
      },
      explanation: {
        en: "Feasible polygon bounded by y = 0, y = 3x (dashed), x + y = 70, and 2x + y = 100.",
        ms: "Poligon tersaur dibatasi y = 0, y = 3x (sempang), x + y = 70 dan 2x + y = 100.",
      },
    },
    {
      id: "addm-2025-typed-k2-q1-q6",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2025 K2 • Q1, Q4, Q5 & Q6 [28m]",
      question: {
        en: "Paper 2 Working (Q1, Q4–Q6): State m range for x²−2x+6−m cutting x-axis and quadratic eq with roots h+k+1, hk−1; find d₁ and max n for blue semicircles (< 12π); find m & unit vector OC; and find card dimensions L, W.",
        ms: "Kerja Kiraan Kertas 2 (S1, S4–S6): Julat m & persamaan kuadratik baharu; d₁ dan n maksimum semi bulatan biru; nilai m & vektor unit OC; serta panjang L dan lebar W kad.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["m > 5", "7.6", "n = 4", "-7", "L = 7", "2.5"],
      sampleAnswer: {
        en: "Q1: m > 5; x² − (8−m)x + (15−3m) = 0. Q4: d₁ = 7.6 cm, max n = 4. Q5: m = −7, unit = (−5/13, 12/13). Q6: L = 7 cm, W = 2.5 cm (No, max 9 cards fit in 17×11).",
        ms: "S1: m > 5; x² − (8−m)x + (15−3m) = 0. S4: d₁ = 7.6 cm, n = 4. S5: m = −7, (−5/13, 12/13). S6: L = 7, W = 2.5 (Tidak, maks 9 kad).",
      },
      explanation: {
        en: "Q1: m > 5; Q4: 7.6, n=4; Q5: m=−7; Q6: 7 cm × 2.5 cm.",
        ms: "S1: m > 5; S4: 7.6, n=4; S5: m=−7; S6: 7 cm × 2.5 cm.",
      },
    },
    {
      id: "addm-2025-typed-k2-q7-q11",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2025 K2 • Q7, Q8, Q9 & Q11 [40m]",
      question: {
        en: "Paper 2 Working (Q7–Q9, Q11): Find h, Q and nature of R; find area and y-axis volume for y=x²/4+2 & y=−2x+14; find t (12% < t) & P(no prize); and find A, p, and locus M.",
        ms: "Kerja Kiraan Kertas 2 (S7–S9, S11): Cari h, Q dan sifat R; luas dan isi padu kisaran; nilai t & P(tiada hadiah); serta A, p dan lokus M.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["h = 2", "8, 1", "40/3", "224/3", "24.95", "0.9822", "-9, -3", "p = -1"],
      sampleAnswer: {
        en: "Q7: h=2, Q(8,1), R(13,0) inflection. Q8: Area = 40/3, Volume = (224/3)π. Q9: t = 24.95 min, P(no prize) = 0.9822. Q11: A(−9,−3), p = −1, locus: 5x²+5y²+48x−216y+1152=0.",
        ms: "S7: h=2, Q(8,1), R titik lengkok balas. S8: Luas=40/3, V=(224/3)π. S9: t=24.95, P=0.9822. S11: A(−9,−3), p=−1.",
      },
      explanation: {
        en: "Q7: h=2, Q(8,1); Q8: 40/3, (224/3)π; Q9: 24.95, 0.9822; Q11: A(−9,−3), p=−1.",
        ms: "S7: h=2, Q(8,1); S8: 40/3, (224/3)π; S9: 24.95, 0.9822; S11: A(−9,−3), p=−1.",
      },
    },
    {
      id: "addm-2025-typed-k2-q12-q15",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2025 K2 • Q12–Q15 [40m]",
      question: {
        en: "Paper 2 Working (Q12–Q15): Total distance of P in 3s; ∠AFB, Area ΔAFB & ∠A'B'F'; 2024 composite index & 2026 min selling price; and Sam's max daily wages.",
        ms: "Kerja Kiraan Kertas 2 (S12–S15): Jarak P dalam 3s; ∠AFB, luas ΔAFB & ∠A'B'F'; indeks gubahan 2024 & harga jualan min 2026; serta upah harian maksimum Sam.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["18.92", "22.34", "26.40", "140.70", "108.29", "74.72", "236"],
      sampleAnswer: {
        en: "Q12: 18.92 m. Q13: ∠AFB = 22.34°, Area = 26.40 cm², ∠A'B'F' = 140.70°. Q14: Ī = 108.29, Selling ≥ RM74.72. Q15: Max daily wages = RM236.00 (2 trips × RM118).",
        ms: "S12: 18.92 m. S13: ∠AFB = 22.34°, Luas = 26.40 cm², ∠A'B'F' = 140.70°. S14: Ī = 108.29, harga ≥ RM74.72. S15: Upah maks = RM236.00.",
      },
      explanation: {
        en: "Key values: 18.92 m; 22.34°, 26.40 cm², 140.70°; 108.29, RM74.72; RM236.",
        ms: "Nilai utama: 18.92 m; 22.34°, 26.40 cm², 140.70°; 108.29, RM74.72; RM236.",
      },
    },
  ];
}
