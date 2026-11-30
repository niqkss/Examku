import type { QuizItem } from "@/components/spm-quiz-runner";

import type { SpmQuestion } from "./spm-data";
import type { Paper2SectionQuestion } from "./spm-physics-2024";

export const MATEMATIK_2021_K1_QUESTIONS: SpmQuestion[] = [
  {
    id: "math-2021-k1-1",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q1",
    question: {
      en: "Which of the following is correct?",
      ms: "Antara berikut, yang manakah betul?",
    },
    options: [
      { id: "a", text: { en: "1050 km = 1.05 × 10⁻³ km", ms: "1050 kilometer = 1.05 × 10⁻³ kilometer" }, correct: false },
      { id: "b", text: { en: "0.75 teralitre = 7.5 × 10¹ teralitre", ms: "0.75 teraliter = 7.5 × 10¹ teraliter" }, correct: false },
      { id: "c", text: { en: "0.089 femtometre = 8.9 × 10⁻¹ femtometre", ms: "0.089 femtometer = 8.9 × 10⁻¹ femtometer" }, correct: false },
      { id: "d", text: { en: "2160 gigabyte = 2.16 × 10³ gigabyte", ms: "2160 gigabait = 2.16 × 10³ gigabait" }, correct: true },
    ],
    explanation: {
      en: "2160 = 2.16 × 10³ in standard form.",
      ms: "2160 = 2.16 × 10³ dalam bentuk piawai.",
    },
  },
  {
    id: "math-2021-k1-2",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q2",
    question: {
      en: "What is the weakness of using a credit card?",
      ms: "Apakah kelemahan penggunaan kad kredit?",
    },
    options: [
      { id: "a", text: { en: "No need to carry large cash", ms: "Tidak perlu membawa wang tunai yang banyak" }, correct: false },
      { id: "b", text: { en: "Convenient for online buying", ms: "Memudahkan pembelian secara dalam talian" }, correct: false },
      { id: "c", text: { en: "Overspending", ms: "Berbelanja lebih daripada sepatutnya" }, correct: true },
      { id: "d", text: { en: "Easy to make payment", ms: "Memudahkan untuk membuat pembayaran" }, correct: false },
    ],
    explanation: {
      en: "Credit cards can encourage overspending beyond one's budget.",
      ms: "Penggunaan kad kredit boleh menyebabkan berbelanja lebih daripada sepatutnya.",
    },
  },
  {
    id: "math-2021-k1-3",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q3",
    question: {
      en: "Puan Sarina saves RM3000 at 5% p.a. compounded twice a year. What is her total savings at the end of the 5th year?",
      ms: "Jumlah wang simpanan Puan Sarina pada awal tahun ialah RM3000. Kadar faedah 5% setahun dikompaunkan 2 kali setahun. Berapakah jumlah simpanannya pada akhir tahun kelima?",
    },
    options: [
      { id: "a", text: { en: "RM3 394.22", ms: "RM3 394.22" }, correct: false },
      { id: "b", text: { en: "RM3 566.06", ms: "RM3 566.06" }, correct: false },
      { id: "c", text: { en: "RM3 828.85", ms: "RM3 828.85" }, correct: false },
      { id: "d", text: { en: "RM3 840.25", ms: "RM3 840.25" }, correct: true },
    ],
    explanation: {
      en: "MV = 3000(1 + 0.05/2)^(2×5) = 3000(1.025)^10 = RM3 840.25.",
      ms: "MV = 3000(1 + 0.05/2)^(2×5) = 3000(1.025)^10 = RM3 840.25.",
    },
  },
  {
    id: "math-2021-k1-4",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q4",
    question: {
      en: "Which pair is a correct example of Asset and Liability?",
      ms: "Antara berikut, yang manakah contoh yang betul bagi aset dan liabiliti?",
    },
    options: [
      { id: "a", text: { en: "Asset: Property | Liability: Investment", ms: "Aset: Harta | Liabiliti: Pelaburan" }, correct: false },
      { id: "b", text: { en: "Asset: Tax | Liability: Real estate", ms: "Aset: Cukai | Liabiliti: Hartanah" }, correct: false },
      { id: "c", text: { en: "Asset: Debt | Liability: Instalment balance", ms: "Aset: Hutang | Liabiliti: Baki ansuran" }, correct: false },
      { id: "d", text: { en: "Asset: Saving | Liability: Loan", ms: "Aset: Simpanan | Liabiliti: Pinjaman" }, correct: true },
    ],
    explanation: {
      en: "Savings are an asset (what you own), while a loan is a liability (what you owe).",
      ms: "Simpanan ialah aset manakala pinjaman ialah liabiliti.",
    },
  },
  {
    id: "math-2021-k1-5",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q5",
    question: {
      en: "Jelita has lunch at a fast food restaurant. What type of tax is imposed on her?",
      ms: "Jelita makan tengah hari di sebuah restoran makanan segera. Apakah jenis cukai yang akan dikenakan ke atasnya?",
    },
    options: [
      { id: "a", text: { en: "Road tax", ms: "Cukai jalan" }, correct: false },
      { id: "b", text: { en: "Property assessment rate", ms: "Cukai pintu" }, correct: false },
      { id: "c", text: { en: "Income tax", ms: "Cukai pendapatan" }, correct: false },
      { id: "d", text: { en: "Sales and service tax", ms: "Cukai jualan dan perkhidmatan" }, correct: true },
    ],
    explanation: {
      en: "Restaurant meals are subject to Sales and Service Tax (SST).",
      ms: "Makanan di restoran dikenakan cukai jualan dan perkhidmatan (SST).",
    },
  },
  {
    id: "math-2021-k1-6",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q6",
    question: {
      en: "Table 1 shows Daud's journey from school to house: t(min) = 0,1,2,6,8,10; Distance(km) = 3.2, 2.4, 1.6, 1.6, 0.8, 0. Which graph shape represents this?",
      ms: "Jadual 1 menunjukkan perjalanan Daud: Masa(min) = 0,1,2,6,8,10; Jarak(km) = 3.2, 2.4, 1.6, 1.6, 0.8, 0. Graf manakah mewakili maklumat itu?",
    },
    options: [
      { id: "a", text: { en: "Starts at 3.2, drops to 0, then stays flat", ms: "Bermula di 3.2, turun ke 0, kemudian mendatar" }, correct: false },
      { id: "b", text: { en: "Starts at 3.2, drops to 1.6, stays flat (2–6 min), then drops to 0", ms: "Bermula di 3.2, turun ke 1.6, mendatar (2–6 min), kemudian turun ke 0" }, correct: true },
      { id: "c", text: { en: "Starts at 1.6, rises, stays flat, drops to 0", ms: "Bermula di 1.6, menaik, mendatar, turun ke 0" }, correct: false },
      { id: "d", text: { en: "Starts at 0, rises to 3.2", ms: "Bermula di 0, menaik ke 3.2" }, correct: false },
    ],
    explanation: {
      en: "Distance decreases from 3.2 to 1.6 (0–2 min), remains constant at 1.6 (2–6 min), then decreases to 0 (6–10 min).",
      ms: "Jarak menurun dari 3.2 ke 1.6, mendatar pada 1.6 (2–6 minit), dan menurun ke 0 pada minit ke-10.",
    },
  },
  {
    id: "math-2021-k1-7",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q7",
    question: {
      en: "Speed-time graph: 0–2s rises linearly from 10 to u m/s, 2–8s constant at u m/s. Given distance in first 8s is 220 m, find u.",
      ms: "Graf laju-masa: 0–2s meningkat dari 10 ke u m/s, 2–8s malar pada u m/s. Diberi jarak 8 saat pertama ialah 220 m, hitung nilai u.",
    },
    options: [
      { id: "a", text: { en: "21.25", ms: "21.25" }, correct: false },
      { id: "b", text: { en: "25", ms: "25" }, correct: false },
      { id: "c", text: { en: "30", ms: "30" }, correct: true },
      { id: "d", text: { en: "31.43", ms: "31.43" }, correct: false },
    ],
    explanation: {
      en: "½(10 + u)(2) + 6u = 220 ⇒ 10 + 7u = 220 ⇒ u = 30.",
      ms: "½(10 + u)(2) + 6u = 220 ⇒ 10 + 7u = 220 ⇒ u = 30.",
    },
  },
  {
    id: "math-2021-k1-8",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q8",
    question: {
      en: "The quadratic graph f(x) = x² − 7x − 8 intersects the x-axis at points R and S. Find coordinates of R and S.",
      ms: "Graf fungsi kuadratik f(x) = x² − 7x − 8 menyilang paksi-x di titik R dan S. Cari koordinat R dan S.",
    },
    options: [
      { id: "a", text: { en: "R(−8, 0), S(1, 0)", ms: "R(−8, 0), S(1, 0)" }, correct: false },
      { id: "b", text: { en: "R(−1, 0), S(8, 0)", ms: "R(−1, 0), S(8, 0)" }, correct: true },
      { id: "c", text: { en: "R(0, −8), S(0, 1)", ms: "R(0, −8), S(0, 1)" }, correct: false },
      { id: "d", text: { en: "R(0, −1), S(0, 8)", ms: "R(0, −1), S(0, 8)" }, correct: false },
    ],
    explanation: {
      en: "x² − 7x − 8 = (x − 8)(x + 1) = 0 ⇒ x = −1, 8. Thus R(−1, 0) and S(8, 0).",
      ms: "(x − 8)(x + 1) = 0 ⇒ x = −1, 8. Maka R(−1, 0) dan S(8, 0).",
    },
  },
  {
    id: "math-2021-k1-9",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q9",
    question: {
      en: "It is given that p varies inversely as √q and p = 4 when q = 25. Express p in terms of q.",
      ms: "Diberi p berubah secara songsang dengan √q dan p = 4 apabila q = 25. Ungkapkan p dalam sebutan q.",
    },
    options: [
      { id: "a", text: { en: "p = (4/5)√q", ms: "p = (4/5)√q" }, correct: false },
      { id: "b", text: { en: "p = 20 / √q", ms: "p = 20 / √q" }, correct: true },
      { id: "c", text: { en: "p = 4 / (5√q)", ms: "p = 4 / (5√q)" }, correct: false },
      { id: "d", text: { en: "p = 20√q", ms: "p = 20√q" }, correct: false },
    ],
    explanation: {
      en: "p = k/√q ⇒ 4 = k/5 ⇒ k = 20 ⇒ p = 20/√q.",
      ms: "p = k/√q ⇒ 4 = k/√25 ⇒ k = 20 ⇒ p = 20/√q.",
    },
  },
  {
    id: "math-2021-k1-10",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q10",
    question: {
      en: "Determine the gradient of straight line PQ passing through P(−6, 0) and Q(0, 3).",
      ms: "Tentukan kecerunan garis lurus PQ yang melalui P(−6, 0) dan Q(0, 3).",
    },
    options: [
      { id: "a", text: { en: "2", ms: "2" }, correct: false },
      { id: "b", text: { en: "1/2", ms: "1/2" }, correct: true },
      { id: "c", text: { en: "−1/2", ms: "−1/2" }, correct: false },
      { id: "d", text: { en: "−2", ms: "−2" }, correct: false },
    ],
    explanation: {
      en: "m = (3 − 0) / (0 − (−6)) = 3 / 6 = 1/2.",
      ms: "m = (3 − 0) / (0 − (−6)) = 3 / 6 = 1/2.",
    },
  },
  {
    id: "math-2021-k1-11",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q11",
    question: {
      en: "Quadrilateral PQRS (width 12 units) is the image of TUVW (width 4 units, same orientation) under an enlargement. State the scale factor.",
      ms: "Sisi empat PQRS (lebar 12 unit) ialah imej bagi sisi empat TUVW (lebar 4 unit, orientasi sama) di bawah pembesaran. Nyatakan faktor skala.",
    },
    options: [
      { id: "a", text: { en: "−3", ms: "−3" }, correct: false },
      { id: "b", text: { en: "−1/3", ms: "−1/3" }, correct: false },
      { id: "c", text: { en: "1/3", ms: "1/3" }, correct: false },
      { id: "d", text: { en: "3", ms: "3" }, correct: true },
    ],
    explanation: {
      en: "Scale factor k = image length / object length = 12 / 4 = 3.",
      ms: "Faktor skala k = panjang imej / panjang objek = 12 / 4 = 3.",
    },
  },
  {
    id: "math-2021-k1-12",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q12",
    question: {
      en: "Which graph represents y = sin 2x for 90° ≤ x ≤ 270°?",
      ms: "Graf yang manakah mewakili y = sin 2x bagi 90° ≤ x ≤ 270°?",
    },
    options: [
      { id: "a", text: { en: "Single positive arch from 90° to 270°", ms: "Satu lengkungan positif dari 90° ke 270°" }, correct: false },
      { id: "b", text: { en: "Single negative arch from 90° to 270°", ms: "Satu lengkungan negatif dari 90° ke 270°" }, correct: false },
      { id: "c", text: { en: "Trough (−1 at 135°) then crest (+1 at 225°)", ms: "Lembah (−1 pada 135°) kemudian puncak (+1 pada 225°)" }, correct: true },
      { id: "d", text: { en: "Crest (+1 at 135°) then trough (−1 at 225°)", ms: "Puncak (+1 pada 135°) kemudian lembah (−1 pada 225°)" }, correct: false },
    ],
    explanation: {
      en: "At x = 135°, y = sin 270° = −1; at x = 225°, y = sin 450° = +1.",
      ms: "Pada x = 135°, y = sin 270° = −1; pada x = 225°, y = sin 450° = +1.",
    },
  },
  {
    id: "math-2021-k1-13",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q13",
    question: {
      en: "Square PQRS has side 6 cm with quadrants centred at P and R. Locus X moves 6 cm from R; Locus Y is equidistant from PQ and SR. Which point (A, B, C, or D) is their intersection?",
      ms: "Segi empat sama PQRS bersisi 6 cm. Lokus X bergerak 6 cm dari titik R; Lokus Y sama jarak dari PQ dan SR. Titik persilangan ialah",
    },
    options: [
      { id: "a", text: { en: "A", ms: "A" }, correct: false },
      { id: "b", text: { en: "B", ms: "B" }, correct: true },
      { id: "c", text: { en: "C", ms: "C" }, correct: false },
      { id: "d", text: { en: "D", ms: "D" }, correct: false },
    ],
    explanation: {
      en: "The horizontal midline (Locus Y) intersects the 6 cm arc centred at R (Locus X) at point B.",
      ms: "Garis tengah mendatar (Lokus Y) bersilang dengan lengkok berpusat R (Lokus X) pada titik B.",
    },
  },
  {
    id: "math-2021-k1-14",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q14",
    question: {
      en: "QRUV is a square, PQR is a straight line (PQ = QR), and △STU is an image of △RVU (area ratio 1:4). Given area of △VPQ = 18 cm², find total area.",
      ms: "QRUV ialah segi empat sama, PQ = QR dan △STU imej △RVU (nisbah luas 1:4). Diberi luas △VPQ = 18 cm², hitung luas keseluruhan.",
    },
    options: [
      { id: "a", text: { en: "40.5", ms: "40.5" }, correct: false },
      { id: "b", text: { en: "56.0", ms: "56.0" }, correct: false },
      { id: "c", text: { en: "58.5", ms: "58.5" }, correct: true },
      { id: "d", text: { en: "63.0", ms: "63.0" }, correct: false },
    ],
    explanation: {
      en: "Area(VPQ) = 18 ⇒ square QRUV = 36, △STU = 18 ÷ 4 = 4.5. Total = 18 + 36 + 4.5 = 58.5 cm².",
      ms: "Luas = 18 + 36 + 4.5 = 58.5 cm².",
    },
  },
  {
    id: "math-2021-k1-15",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q15",
    question: {
      en: "In the directed weighted network graph, PS = 100 and RQ = 150. Calculate total vehicles moving along PS and RQ.",
      ms: "Dalam graf terarah dan berpemberat, PS = 100 dan RQ = 150. Hitung jumlah kenderaan di laluan PS dan RQ.",
    },
    options: [
      { id: "a", text: { en: "230", ms: "230" }, correct: false },
      { id: "b", text: { en: "250", ms: "250" }, correct: true },
      { id: "c", text: { en: "300", ms: "300" }, correct: false },
      { id: "d", text: { en: "350", ms: "350" }, correct: false },
    ],
    explanation: {
      en: "100 + 150 = 250.",
      ms: "100 + 150 = 250.",
    },
  },
  {
    id: "math-2021-k1-16",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q16",
    question: {
      en: "Given ξ = {10,11,12,13,14,15,16,17,18,19,20}, P = {12,14,16,18}, Q = {14,15,16,17}. Find (P ∪ Q)'.",
      ms: "Diberi ξ = {10..20}, P = {12,14,16,18}, Q = {14,15,16,17}. Tentukan unsur bagi (P ∪ Q)'.",
    },
    options: [
      { id: "a", text: { en: "{11, 13, 19}", ms: "{11, 13, 19}" }, correct: false },
      { id: "b", text: { en: "{10, 11, 13, 19, 20}", ms: "{10, 11, 13, 19, 20}" }, correct: true },
      { id: "c", text: { en: "{12, 14, 15, 16, 17, 18}", ms: "{12, 14, 15, 16, 17, 18}" }, correct: false },
      { id: "d", text: { en: "{10, 11, 12, 13, 15, 17, 18, 19, 20}", ms: "{10, 11, 12, 13, 15, 17, 18, 19, 20}" }, correct: false },
    ],
    explanation: {
      en: "P ∪ Q = {12, 14, 15, 16, 17, 18}, so its complement in ξ is {10, 11, 13, 19, 20}.",
      ms: "P ∪ Q = {12, 14, 15, 16, 17, 18}, maka (P ∪ Q)' = {10, 11, 13, 19, 20}.",
    },
  },
  {
    id: "math-2021-k1-17",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q17",
    question: {
      en: "Premise 1: If m ÷ 8 = −2, then m = −16. Premise 2: m = 16. What is the conclusion?",
      ms: "Premis 1: Jika m ÷ 8 = −2, maka m = −16. Premis 2: m = 16. Apakah kesimpulannya?",
    },
    options: [
      { id: "a", text: { en: "m ÷ 8 = −2", ms: "m ÷ 8 = −2" }, correct: false },
      { id: "b", text: { en: "m ÷ 8 ≠ −2", ms: "m ÷ 8 ≠ −2" }, correct: true },
      { id: "c", text: { en: "If m = −6, then m ÷ 8 = −2", ms: "Jika m = −6, maka m ÷ 8 = −2" }, correct: false },
      { id: "d", text: { en: "If m ≠ −6, then m ÷ 8 = −2", ms: "Jika m ≠ −6, maka m ÷ 8 = −2" }, correct: false },
    ],
    explanation: {
      en: "By Modus Tollens (Form III): since m = 16 ≠ −16 (not q), therefore not p: m ÷ 8 ≠ −2.",
      ms: "Mengikut hujah deduktif Bentuk III (bukan q, maka bukan p): m ÷ 8 ≠ −2.",
    },
  },
  {
    id: "math-2021-k1-18",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q18",
    question: {
      en: "Stem-and-leaf plot of worker ages: 2|3,4,5,7,7; 3|0,1,3,4,6,8; 4|1,2,4,4,4,5,6,9; 5|0,1,2,3,5. Find the age range that appears most frequently.",
      ms: "Plot batang-dan-daun umur pekerja: 2|3..7 (5 org); 3|0..8 (6 org); 4|1..9 (8 org); 5|0..5 (5 org). Julat umur paling kerap muncul ialah",
    },
    options: [
      { id: "a", text: { en: "23 to 27", ms: "23 hingga 27" }, correct: false },
      { id: "b", text: { en: "30 to 38", ms: "30 hingga 38" }, correct: false },
      { id: "c", text: { en: "41 to 49", ms: "41 hingga 49" }, correct: true },
      { id: "d", text: { en: "50 to 55", ms: "50 hingga 55" }, correct: false },
    ],
    explanation: {
      en: "Stem 4 (41 to 49) has 8 workers, the highest frequency.",
      ms: "Batang 4 (41 hingga 49) mempunyai 8 orang pekerja (paling kerap).",
    },
  },
  {
    id: "math-2021-k1-19",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q19",
    question: {
      en: "Marks of 30 students: 1–20 (2), 21–40 (7), 41–60 (5), 61–80 (11), 81–100 (5). Find the mean mark.",
      ms: "Jadual markah 30 murid: 1–20 (2), 21–40 (7), 41–60 (5), 61–80 (11), 81–100 (5). Cari min markah.",
    },
    options: [
      { id: "a", text: { en: "56.67", ms: "56.67" }, correct: false },
      { id: "b", text: { en: "57.17", ms: "57.17" }, correct: true },
      { id: "c", text: { en: "66.67", ms: "66.67" }, correct: false },
      { id: "d", text: { en: "67.17", ms: "67.17" }, correct: false },
    ],
    explanation: {
      en: "Using midpoints 10.5, 30.5, 50.5, 70.5, 90.5: (21 + 213.5 + 252.5 + 775.5 + 452.5) / 30 = 1715 / 30 = 57.17.",
      ms: "Gunakan titik tengah 10.5, 30.5, 50.5, 70.5, 90.5: 1715 ÷ 30 = 57.17.",
    },
  },
  {
    id: "math-2021-k1-20",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q20",
    question: {
      en: "Probability Ben passes Chemistry is 0.4 and Mathematics is 0.7. Calculate the probability that Ben will not fail in both subjects.",
      ms: "Kebarangkalian Ben lulus Kimia ialah 0.4 dan Matematik ialah 0.7. Hitung kebarangkalian Ben tidak akan gagal kedua-dua mata pelajaran.",
    },
    options: [
      { id: "a", text: { en: "0.18", ms: "0.18" }, correct: false },
      { id: "b", text: { en: "0.28", ms: "0.28" }, correct: false },
      { id: "c", text: { en: "0.72", ms: "0.72" }, correct: false },
      { id: "d", text: { en: "0.82", ms: "0.82" }, correct: true },
    ],
    explanation: {
      en: "P(not fail both) = 1 − P(fail both) = 1 − (0.6 × 0.3) = 1 − 0.18 = 0.82.",
      ms: "1 − (0.6 × 0.3) = 1 − 0.18 = 0.82.",
    },
  },
  {
    id: "math-2021-k1-21",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q21",
    question: {
      en: "Simplify: √(p⁻⁴ × q⁴) / (p × p × q × q)",
      ms: "Permudahkan: √(p⁻⁴ × q⁴) / (p × p × q × q)",
    },
    options: [
      { id: "a", text: { en: "p⁻⁴", ms: "p⁻⁴" }, correct: true },
      { id: "b", text: { en: "p⁻⁸", ms: "p⁻⁸" }, correct: false },
      { id: "c", text: { en: "p⁻⁶ q⁶", ms: "p⁻⁶ q⁶" }, correct: false },
      { id: "d", text: { en: "p⁻¹⁰ q⁶", ms: "p⁻¹⁰ q⁶" }, correct: false },
    ],
    explanation: {
      en: "√(p⁻⁴q⁴) / (p²q²) = (p⁻²q²) / (p²q²) = p⁻⁴.",
      ms: "(p⁻²q²) / (p²q²) = p⁻⁴.",
    },
  },
  {
    id: "math-2021-k1-22",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q22",
    question: {
      en: "Right-angled triangle PQR (right angle at Q) has hypotenuse PR = 3.36 × 10³ cm and QR = 3.24 × 10³ cm. Calculate the area of PQR in cm².",
      ms: "Segi tiga bersudut tegak PQR dengan hipotenus PR = 3.36 × 10³ cm dan QR = 3.24 × 10³ cm. Hitung luas PQR dalam cm².",
    },
    options: [
      { id: "a", text: { en: "1.44 × 10⁶", ms: "1.44 × 10⁶" }, correct: true },
      { id: "b", text: { en: "1.50 × 10⁶", ms: "1.50 × 10⁶" }, correct: false },
      { id: "c", text: { en: "5.35 × 10⁶", ms: "5.35 × 10⁶" }, correct: false },
      { id: "d", text: { en: "5.54 × 10⁶", ms: "5.54 × 10⁶" }, correct: false },
    ],
    explanation: {
      en: "PQ = √(3360² − 3240²) = 889.94 cm. Area = ½ × 3240 × 889.94 = 1.44 × 10⁶ cm².",
      ms: "PQ = √(3360² − 3240²) = 889.94 cm. Luas = ½ × 3240 × 889.94 = 1.44 × 10⁶ cm².",
    },
  },
  {
    id: "math-2021-k1-23",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q23",
    question: {
      en: "PQ and RS are parallel ropes supporting a flagpole QT. Gradient of PQ is 4/3, horizontal distance PT = 4.8 m, vertical height ST = 2.1 m. Calculate distance PR in m.",
      ms: "PQ dan RS selari menyokong tiang bendera QT. Kecerunan PQ ialah 4/3, jarak mengufuk PT = 4.8 m dan tinggi tegak ST = 2.1 m. Hitung jarak PR.",
    },
    options: [
      { id: "a", text: { en: "1.6", ms: "1.6" }, correct: false },
      { id: "b", text: { en: "2.0", ms: "2.0" }, correct: false },
      { id: "c", text: { en: "2.8", ms: "2.8" }, correct: false },
      { id: "d", text: { en: "3.2", ms: "3.2" }, correct: true },
    ],
    explanation: {
      en: "Gradient RS = 4/3 = 2.1 / RT ⇒ RT = 1.575 m, so PR = 4.8 − 1.575 ≈ 3.2 m.",
      ms: "Kecerunan RS = 4/3 = 2.1 / RT ⇒ RT = 1.575 m, maka PR = 4.8 − 1.575 ≈ 3.2 m.",
    },
  },
  {
    id: "math-2021-k1-24",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q24",
    question: {
      en: "Find the roots of the quadratic equation x² − 4x = (4/3)(2 − x/2).",
      ms: "Cari punca-punca bagi persamaan kuadratik x² − 4x = (4/3)(2 − x/2).",
    },
    options: [
      { id: "a", text: { en: "x = −2, x = 4/3", ms: "x = −2, x = 4/3" }, correct: false },
      { id: "b", text: { en: "x = 2, x = −4/3", ms: "x = 2, x = −4/3" }, correct: false },
      { id: "c", text: { en: "x = 4, x = −2/3", ms: "x = 4, x = −2/3" }, correct: true },
      { id: "d", text: { en: "x = 4, x = 2/3", ms: "x = 4, x = 2/3" }, correct: false },
    ],
    explanation: {
      en: "3x² − 12x = 8 − 2x ⇒ 3x² − 10x − 8 = 0 ⇒ (3x + 2)(x − 4) = 0 ⇒ x = 4 or x = −2/3.",
      ms: "3x² − 10x − 8 = 0 ⇒ (3x + 2)(x − 4) = 0 ⇒ x = 4, x = −2/3.",
    },
  },
  {
    id: "math-2021-k1-25",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q25",
    question: {
      en: "PQ is a solid straight line through P(−3, −1) and Q(3, 8), with the region above PQ shaded. Determine the inequality.",
      ms: "PQ ialah garis padu melalui P(−3, −1) dan Q(3, 8) dengan rantau di atasnya berlorek. Tentukan ketaksamaan itu.",
    },
    options: [
      { id: "a", text: { en: "2y < 3x + 7", ms: "2y < 3x + 7" }, correct: false },
      { id: "b", text: { en: "2y ≥ 3x + 7", ms: "2y ≥ 3x + 7" }, correct: true },
      { id: "c", text: { en: "3y < 2x + 18", ms: "3y < 2x + 18" }, correct: false },
      { id: "d", text: { en: "3y ≥ 2x + 18", ms: "3y ≥ 2x + 18" }, correct: false },
    ],
    explanation: {
      en: "Gradient m = 9/6 = 3/2; y = (3/2)x + 7/2 ⇒ 2y = 3x + 7. Shaded above solid line ⇒ 2y ≥ 3x + 7.",
      ms: "Kecerunan 3/2 dan pintasan-y = 7/2 ⇒ 2y = 3x + 7. Kawasan di atas garis padu ⇒ 2y ≥ 3x + 7.",
    },
  },
  {
    id: "math-2021-k1-26",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q26",
    question: {
      en: "Given pq + 1 = q² + p, express p in terms of q.",
      ms: "Diberi pq + 1 = q² + p. Ungkapkan p dalam sebutan q.",
    },
    options: [
      { id: "a", text: { en: "p = (q² + 1) / (q + 1)", ms: "p = (q² + 1) / (q + 1)" }, correct: false },
      { id: "b", text: { en: "p = (q² + 1) / (q − 1)", ms: "p = (q² + 1) / (q − 1)" }, correct: false },
      { id: "c", text: { en: "p = q + 1", ms: "p = q + 1" }, correct: true },
      { id: "d", text: { en: "p = q − 1", ms: "p = q − 1" }, correct: false },
    ],
    explanation: {
      en: "p(q − 1) = q² − 1 = (q − 1)(q + 1) ⇒ p = q + 1.",
      ms: "p(q − 1) = (q − 1)(q + 1) ⇒ p = q + 1.",
    },
  },
  {
    id: "math-2021-k1-27",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q27",
    question: {
      en: "The water level h in a tank varies inversely as time t. After 40 minutes, h = 1250 cm. Calculate h after 5/3 hours.",
      ms: "Paras air h berubah secara songsang dengan masa t. Selepas 40 minit, h = 1250 cm. Hitung paras air selepas 5/3 jam.",
    },
    options: [
      { id: "a", text: { en: "312.5", ms: "312.5" }, correct: false },
      { id: "b", text: { en: "500", ms: "500" }, correct: true },
      { id: "c", text: { en: "750", ms: "750" }, correct: false },
      { id: "d", text: { en: "833.3", ms: "833.3" }, correct: false },
    ],
    explanation: {
      en: "ht = 1250 × 40 = 50000. 5/3 hours = 100 min ⇒ h = 50000 / 100 = 500 cm.",
      ms: "5/3 jam = 100 minit. h = (1250 × 40) / 100 = 500 cm.",
    },
  },
  {
    id: "math-2021-k1-28",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q28",
    question: {
      en: "Given [[3, 2], [−5, 4]] [[1], [−x]] = [[−x], [−17]], calculate x.",
      ms: "Diberi [[3, 2], [−5, 4]] [[1], [−x]] = [[−x], [−17]]. Hitung nilai x.",
    },
    options: [
      { id: "a", text: { en: "−3", ms: "−3" }, correct: false },
      { id: "b", text: { en: "−1", ms: "−1" }, correct: false },
      { id: "c", text: { en: "1", ms: "1" }, correct: false },
      { id: "d", text: { en: "3", ms: "3" }, correct: true },
    ],
    explanation: {
      en: "3(1) + 2(−x) = −x ⇒ 3 − 2x = −x ⇒ x = 3 (check: −5 − 4(3) = −17).",
      ms: "3 − 2x = −x ⇒ x = 3.",
    },
  },
  {
    id: "math-2021-k1-29",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q29",
    question: {
      en: "Two tangents from K touch circle O at J and L with ∠JKL = 70° and alternate-segment angle 65°. Find x and y.",
      ms: "Dua tangen dari K menyentuh bulatan berpusat O di J dan L dengan ∠JKL = 70° dan sudut tangen-perentas 65°. Cari nilai x dan y.",
    },
    options: [
      { id: "a", text: { en: "x = 70°, y = 45°", ms: "x = 70°, y = 45°" }, correct: false },
      { id: "b", text: { en: "x = 65°, y = 50°", ms: "x = 65°, y = 50°" }, correct: false },
      { id: "c", text: { en: "x = 60°, y = 55°", ms: "x = 60°, y = 55°" }, correct: false },
      { id: "d", text: { en: "x = 55°, y = 60°", ms: "x = 55°, y = 60°" }, correct: true },
    ],
    explanation: {
      en: "△KJL is isosceles with ∠K = 70° ⇒ x = (180° − 70°)/2 = 55°; y = 60°.",
      ms: "△KJL sama kaki ⇒ x = (180° − 70°)/2 = 55°, dan y = 60°.",
    },
  },
  {
    id: "math-2021-k1-30",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q30",
    question: {
      en: "Circles P and Q are drawn with scale 1 : m. Given areas of P and Q are 1386 cm² and 154 cm² respectively, calculate m.",
      ms: "Bulatan P dan Q dilukis dengan skala 1 : m. Diberi luas P = 1386 cm² dan luas Q = 154 cm². Hitung nilai m.",
    },
    options: [
      { id: "a", text: { en: "1/9", ms: "1/9" }, correct: false },
      { id: "b", text: { en: "1/3", ms: "1/3" }, correct: false },
      { id: "c", text: { en: "3", ms: "3" }, correct: true },
      { id: "d", text: { en: "9", ms: "9" }, correct: false },
    ],
    explanation: {
      en: "Area ratio = 1386 / 154 = 9 ⇒ linear scale factor m = √9 = 3.",
      ms: "Nisbah luas = 1386 / 154 = 9 ⇒ skala panjang m = √9 = 3.",
    },
  },
  {
    id: "math-2021-k1-31",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q31",
    question: {
      en: "Diagram 15.1 shows an orthogonal projection (columns of height 1, 2, 3 from left to right) of the composite cube in Diagram 15.2. Which view (A, B, C, or D) shows it?",
      ms: "Rajah 15.1 menunjukkan unjuran ortogon (tinggi 1, 2, 3 dari kiri ke kanan) bagi gabungan kubus. Pandangan sisi manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "A", ms: "A" }, correct: false },
      { id: "b", text: { en: "B", ms: "B" }, correct: true },
      { id: "c", text: { en: "C", ms: "C" }, correct: false },
      { id: "d", text: { en: "D", ms: "D" }, correct: false },
    ],
    explanation: {
      en: "Viewing from direction B shows three columns rising 1, 2, 3 units from left to right.",
      ms: "Dongakan dari arah B menunjukkan tiga lajur setinggi 1, 2 dan 3 unit dari kiri ke kanan.",
    },
  },
  {
    id: "math-2021-k1-32",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q32",
    question: {
      en: "Survey of 50 students: Badminton 24, Hockey 26, B&H only 7, B&S only 3, S&H only 9, all three 5, none 2. Calculate students who like swimming only.",
      ms: "Tinjauan 50 murid: Badminton 24, Hoki 26, B&H sahaja 7, B&R sahaja 3, R&H sahaja 9, ketiga-tiga 5, tiada respons 2. Hitung murid minat renang sahaja.",
    },
    options: [
      { id: "a", text: { en: "27", ms: "27" }, correct: false },
      { id: "b", text: { en: "21", ms: "21" }, correct: false },
      { id: "c", text: { en: "12", ms: "12" }, correct: false },
      { id: "d", text: { en: "10", ms: "10" }, correct: true },
    ],
    explanation: {
      en: "Badminton only = 9, Hockey only = 5. Swimming only = 50 − (9 + 5 + 7 + 3 + 9 + 5 + 2) = 10.",
      ms: "Badminton sahaja = 9, Hoki sahaja = 5. Renang sahaja = 50 − 40 = 10.",
    },
  },
  {
    id: "math-2021-k1-33",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q33",
    question: {
      en: "60 students attended a workshop: Science 8 (RM3), Physics 11 (RM5), Biology 10 (RM5), Chemistry 10 (RM5), and Math (RM4) : Addmath (RM6) = 2 : 1. Calculate total fees.",
      ms: "60 murid menyertai bengkel: Sains 8 (RM3), Fizik 11 (RM5), Biologi 10 (RM5), Kimia 10 (RM5), nisbah Matematik (RM4) : Mat Tambahan (RM6) = 2 : 1. Hitung jumlah yuran.",
    },
    options: [
      { id: "a", text: { en: "RM277", ms: "RM277" }, correct: true },
      { id: "b", text: { en: "RM284", ms: "RM284" }, correct: false },
      { id: "c", text: { en: "RM291", ms: "RM291" }, correct: false },
      { id: "d", text: { en: "RM389", ms: "RM389" }, correct: false },
    ],
    explanation: {
      en: "Math + Addmath = 60 − 39 = 21 ⇒ Math = 14, Addmath = 7. Total = 14(4)+7(6)+8(3)+11(5)+10(5)+10(5) = RM277.",
      ms: "Matematik = 14, Mat Tambahan = 7. Jumlah = 56 + 42 + 24 + 55 + 50 + 50 = RM277.",
    },
  },
  {
    id: "math-2021-k1-34",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q34",
    question: {
      en: "A box contains three cards labelled G, E, and T. Two cards are chosen one by one without replacement. Which is the correct sample space?",
      ms: "Kotak mengandungi kad G, E dan T. Dua kad dipilih satu demi satu tanpa pemulangan. Ruang sampel yang betul ialah",
    },
    options: [
      { id: "a", text: { en: "{GE, GT, ET}", ms: "{GE, GT, ET}" }, correct: false },
      { id: "b", text: { en: "{GG, GE, GT, EE, ET, TT}", ms: "{GG, GE, GT, EE, ET, TT}" }, correct: false },
      { id: "c", text: { en: "{GE, GT, EG, ET, TG, TE}", ms: "{GE, GT, EG, ET, TG, TE}" }, correct: true },
      { id: "d", text: { en: "{GG, GE, GT, EE, EG, ET, TT, TG, TE}", ms: "{GG, GE, GT, EE, EG, ET, TT, TG, TE}" }, correct: false },
    ],
    explanation: {
      en: "Without replacement, pairs cannot repeat the same card (no GG, EE, TT), and order matters (GE ≠ EG).",
      ms: "Tanpa pemulangan bermaksud tiada pasangan sama (tiada GG, EE, TT) dan susunan diambil kira.",
    },
  },
  {
    id: "math-2021-k1-35",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q35",
    question: {
      en: "Samer plans to buy a RM550 000 house in 5 years and must save a 10% deposit monthly. Monthly income is RM7200, expenses RM4000. What is his monthly balance?",
      ms: "Samer merancang membeli rumah RM550 000 dalam 5 tahun (deposit 10% disimpan bulanan). Pendapatan RM7200, perbelanjaan RM4000. Berapakah baki bulanan?",
    },
    options: [
      { id: "a", text: { en: "RM2 283.33", ms: "RM2 283.33" }, correct: true },
      { id: "b", text: { en: "RM2 480", ms: "RM2 480" }, correct: false },
      { id: "c", text: { en: "RM2 880", ms: "RM2 880" }, correct: false },
      { id: "d", text: { en: "RM3 108.33", ms: "RM3 108.33" }, correct: false },
    ],
    explanation: {
      en: "Deposit = RM55 000 ÷ 60 months = RM916.67/mo. Balance = 7200 − 4000 − 916.67 = RM2 283.33.",
      ms: "Deposit = RM55 000 ÷ 60 = RM916.67/bln. Baki = 7200 − 4000 − 916.67 = RM2 283.33.",
    },
  },
  {
    id: "math-2021-k1-36",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q36",
    question: {
      en: "A house wall drawing (scale 1:100) is 17 cm × 4 cm with two 2×2 cm windows and one 1×3 cm door. One can of paint covers 28 000 cm². How many cans are needed?",
      ms: "Lukisan dinding (skala 1:100) berukuran 17 cm × 4 cm dengan dua tingkap 2×2 cm dan satu pintu 1×3 cm. Satu tin cat meliputi 28 000 cm². Berapa tin diperlukan?",
    },
    options: [
      { id: "a", text: { en: "4", ms: "4" }, correct: false },
      { id: "b", text: { en: "5", ms: "5" }, correct: false },
      { id: "c", text: { en: "41", ms: "41" }, correct: true },
      { id: "d", text: { en: "44", ms: "44" }, correct: false },
    ],
    explanation: {
      en: "Painted area on drawing = 68 − 8 − 3 = 57 cm² (570 000 cm² actual; 2 sides = 1 140 000 cm² ÷ 28 000 ≈ 40.7 → 41 cans).",
      ms: "Luas cat pada lukisan = 57 cm² (570 000 cm² sebenar; dua permukaan ÷ 28 000 ≈ 41 tin).",
    },
  },
  {
    id: "math-2021-k1-37",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q37",
    question: {
      en: "Given [[5, −2], [−7, 3]] [[2], [3]] = (1 / 2x) [[16], [−20]], calculate x.",
      ms: "Diberi [[5, −2], [−7, 3]] [[2], [3]] = (1 / 2x) [[16], [−20]]. Hitung nilai x.",
    },
    options: [
      { id: "a", text: { en: "8", ms: "8" }, correct: false },
      { id: "b", text: { en: "2", ms: "2" }, correct: true },
      { id: "c", text: { en: "1/2", ms: "1/2" }, correct: false },
      { id: "d", text: { en: "4/3", ms: "4/3" }, correct: false },
    ],
    explanation: {
      en: "5(2) − 2(3) = 4 = 16 / (2x) ⇒ 8x = 16 ⇒ x = 2.",
      ms: "5(2) − 2(3) = 4 = 16 / (2x) ⇒ x = 2.",
    },
  },
  {
    id: "math-2021-k1-38",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q38",
    question: {
      en: "From the ogive of turtle lengths, 25% of turtles are ≤ 24.5 cm (cumulative frequency = 15). Find the median length in cm.",
      ms: "Daripada ogif panjang penyu, 25% daripada penyu ialah 24.5 cm (kekerapan longgokan = 15). Cari median panjang dalam cm.",
    },
    options: [
      { id: "a", text: { en: "22.5", ms: "22.5" }, correct: false },
      { id: "b", text: { en: "27.0", ms: "27.0" }, correct: false },
      { id: "c", text: { en: "29.5", ms: "29.5" }, correct: true },
      { id: "d", text: { en: "30.0", ms: "30.0" }, correct: false },
    ],
    explanation: {
      en: "25% = 15 ⇒ total N = 60. Median is at 50% = 30, which reads 29.5 cm on the ogive.",
      ms: "25% = 15 ⇒ jumlah = 60. Median pada kekerapan longgokan 30 ialah 29.5 cm.",
    },
  },
  {
    id: "math-2021-k1-39",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q39",
    question: {
      en: "Visitors to a STEM carnival: Mon 100110₂, Tue 55₁₀, Wed 2201₃, Thu 124₈. Calculate the mean number of visitors.",
      ms: "Pengunjung karnival STEM: Isnin 100110₂, Selasa 55₁₀, Rabu 2201₃, Khamis 124₈. Hitung purata pengunjung.",
    },
    options: [
      { id: "a", text: { en: "50.8", ms: "50.8" }, correct: false },
      { id: "b", text: { en: "52.0", ms: "52.0" }, correct: false },
      { id: "c", text: { en: "61.5", ms: "61.5" }, correct: false },
      { id: "d", text: { en: "62.5", ms: "62.5" }, correct: true },
    ],
    explanation: {
      en: "Mon=38, Tue=55, Wed=73, Thu=84. Mean = (38 + 55 + 73 + 84) / 4 = 250 / 4 = 62.5.",
      ms: "38 + 55 + 73 + 84 = 250; purata = 250 ÷ 4 = 62.5.",
    },
  },
  {
    id: "math-2021-k1-40",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q40",
    question: {
      en: "Which are benefits of using a credit card? (I: Cash rebate & points, II: Spend more than ability, III: Annual/finance fees, IV: Convenience for online purchases)",
      ms: "Kelebihan menggunakan kad kredit ialah (I: Rebat tunai & penebusan mata, II: Berbelanja lebih, III: Yuran tahunan & lewat, IV: Kemudahan pembelian dalam talian)",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: true },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Cash rebates/reward points and online shopping convenience are benefits of credit cards.",
      ms: "Rebat tunai/mata ganjaran (I) dan kemudahan pembelian dalam talian (IV) ialah kelebihan kad kredit.",
    },
  },
];

export const MATEMATIK_2021_K2_SECTIONS: Paper2SectionQuestion[] = [
  {
    id: "math-2021-k2-q1",
    section: "A",
    questionNumber: 1,
    totalMarks: 2,
    stem: { en: "Perimeter of a square is 4x + 4. Express its area in terms of x.", ms: "Perimeter segi empat sama ialah 4x + 4. Ungkapkan luasnya dalam sebutan x." },
    parts: [{ label: "1 [2m]", prompt: { en: "Express area in terms of x.", ms: "Ungkapkan luas dalam sebutan x." }, answer: { en: "Side = (4x + 4)/4 = x + 1. Area = (x + 1)² = x² + 2x + 1.", ms: "Sisi = x + 1. Luas = (x + 1)² = x² + 2x + 1." }, marks: 2 }],
  },
  {
    id: "math-2021-k2-q2",
    section: "A",
    questionNumber: 2,
    totalMarks: 3,
    stem: { en: "Number sequence: 1/3, J, 5/3, K, 3.", ms: "Jujukan nombor: 1/3, J, 5/3, K, 3." },
    parts: [{ label: "2(a)-(b) [3m]", prompt: { en: "Find J, K, and the sequence pattern.", ms: "Cari J, K dan pola jujukan." }, answer: { en: "J = 1, K = 7/3. Pattern: Add 2/3 to the previous number.", ms: "J = 1, K = 7/3. Pola: Menambah 2/3 kepada nombor sebelumnya." }, marks: 3 }],
  },
  {
    id: "math-2021-k2-q3",
    section: "A",
    questionNumber: 3,
    totalMarks: 4,
    stem: { en: "Staircase cross-section with vertical height 1.5 m and gradient 0.25.", ms: "Keratan rentas tangga dengan tinggi tegak 1.5 m dan kecerunan 0.25." },
    parts: [{ label: "3(a)-(b) [4m]", prompt: { en: "Find angle with floor and length of handrail.", ms: "Hitung sudut dengan lantai dan panjang pemegang tangan." }, answer: { en: "(a) tan θ = 0.25 ⇒ θ = 14.04° (14°2'). (b) Floor = 1.5/0.25 = 6 m; Handrail = √(1.5² + 6²) = 6.18 m.", ms: "(a) 14.04° (14°2'). (b) Panjang = √(1.5² + 6²) = 6.18 m." }, marks: 4 }],
  },
  {
    id: "math-2021-k2-q4",
    section: "A",
    questionNumber: 4,
    totalMarks: 3,
    stem: { en: "Sofa M costs RM 547₉ and Sofa N costs RM 2441₆. Determine the cheaper sofa.", ms: "Sofa M berharga RM 547₉ dan Sofa N berharga RM 2441₆. Tentukan sofa lebih murah." },
    parts: [{ label: "4 [3m]", prompt: { en: "Convert to base 10 and compare.", ms: "Tukar kepada asas 10 dan bandingkan." }, answer: { en: "Sofa M = 5(81)+4(9)+7 = RM448; Sofa N = 2(216)+4(36)+4(6)+1 = RM601. Sofa M is cheaper.", ms: "Sofa M = RM448, Sofa N = RM601. Sofa M lebih murah." }, marks: 3 }],
  },
  {
    id: "math-2021-k2-q5",
    section: "A",
    questionNumber: 5,
    totalMarks: 4,
    stem: { en: "Headscarfs sold N varies directly as budget D and inversely as price P. When D = 5000, P = 80, N = 480.", ms: "Bilangan tudung N berubah secara langsung dengan bajet D dan songsang dengan harga P." },
    parts: [{ label: "5(a)-(b) [4m]", prompt: { en: "Express N in terms of D and P, then find N when D = 75 000, P = 80.", ms: "Ungkapkan N dalam sebutan D dan P, dan cari N apabila D = 75 000." }, answer: { en: "(a) N = 7.68D / P. (b) N = 7.68(75000)/80 = 7200.", ms: "(a) N = 7.68D / P. (b) N = 7200 helai." }, marks: 4 }],
  },
  {
    id: "math-2021-k2-q6",
    section: "A",
    questionNumber: 6,
    totalMarks: 5,
    stem: { en: "Kamil's salary RM56 000, donation RM200, reliefs: Individual RM9000, Life/EPF RM1800, Medical RM3120 (max RM3000). Athar's 90/10 co-insurance with RM2000 deductible on RM27 000 bill.", ms: "Pendapatan bercukai Kamil dan kos insurans perubatan ditanggung Athar." },
    parts: [{ label: "6(a)-(b) [5m]", prompt: { en: "Calculate Kamil's chargeable income and Athar's cost.", ms: "Hitung pendapatan bercukai Kamil dan kos ditanggung Athar." }, answer: { en: "(a) 56000 − 200 − (9000 + 1800 + 3000) = RM42 000. (b) 2000 + 0.10(27000 − 2000) = RM4 500.", ms: "(a) RM42 000. (b) RM4 500." }, marks: 5 }],
  },
  {
    id: "math-2021-k2-q7",
    section: "A",
    questionNumber: 7,
    totalMarks: 5,
    stem: { en: "Liza(h, 3), Nina(2, 3), Recreational Park(2, 8). Distance Liza to Park is 13 km.", ms: "Rumah Liza(h, 3), Rumah Nina(2, 3), Taman Rekreasi(2, 8), jarak 13 km." },
    parts: [{ label: "7(a)-(b) [5m]", prompt: { en: "Find line Liza–Nina, value of h, and parallel line from Nina to school.", ms: "Cari persamaan Liza–Nina, nilai h, dan persamaan selari dari rumah Nina." }, answer: { en: "(a) y = 3. (b)(i) (2 − h)² + 25 = 169 ⇒ h = −10. (ii) y = (5/12)x + 13/6.", ms: "(a) y = 3. (b)(i) h = −10. (ii) y = (5/12)x + 13/6." }, marks: 5 }],
  },
  {
    id: "math-2021-k2-q8",
    section: "A",
    questionNumber: 8,
    totalMarks: 4,
    stem: { en: "5 Yakin test: Boys passed x, failed 7; Girls passed y, failed 5. P(failed) = 1/3, y = 2x.", ms: "Ujian 5 Yakin: Lelaki lulus x, gagal 7; Perempuan lulus y, gagal 5. P(gagal) = 1/3, y = 2x." },
    parts: [{ label: "8 [4m]", prompt: { en: "Find x and y.", ms: "Cari nilai x dan y." }, answer: { en: "12 / (x + y + 12) = 1/3 ⇒ x + y = 24. With y = 2x ⇒ x = 8, y = 16.", ms: "x + y = 24, y = 2x ⇒ x = 8, y = 16." }, marks: 4 }],
  },
  {
    id: "math-2021-k2-q9",
    section: "A",
    questionNumber: 9,
    totalMarks: 4,
    stem: { en: "Muaz: income RM3200, expense RM1950, goal RM14 400 in 1 year. Jozef: main income RM4000, expenses RM3200, positive cash flow RM1850.", ms: "Matlamat kewangan Muaz dan pendapatan sambilan Jozef." },
    parts: [{ label: "9(a)-(b) [4m]", prompt: { en: "Will Muaz achieve his goal? Find Jozef's part-time income.", ms: "Adakah Muaz capai matlamat? Hitung pendapatan sambilan Jozef." }, answer: { en: "(a) 12 × (3200 − 1950) = RM15 000 > RM14 400 ⇒ Yes. (b) 1850 + 3200 − 4000 = RM1 050.", ms: "(a) Ya, RM15 000 > RM14 400. (b) RM1 050." }, marks: 4 }],
  },
  {
    id: "math-2021-k2-q10",
    section: "A",
    questionNumber: 10,
    totalMarks: 6,
    stem: { en: "Marks frequency table: 40–44(3), 45–49(6), 50–54(m), 55–59(16), 60–64(10), 65–69(4). Mean = 55.6.", ms: "Taburan kekerapan markah dengan min 55.6." },
    parts: [{ label: "10(a)-(b) [6m]", prompt: { en: "Find m and the variance.", ms: "Cari nilai m dan varians." }, answer: { en: "(a) (2208 + 52m)/(39 + m) = 55.6 ⇒ m = 11. (b) σ² = 156780/50 − 55.6² = 44.24.", ms: "(a) m = 11. (b) Varians = 44.24." }, marks: 6 }],
  },
  {
    id: "math-2021-k2-q11",
    section: "B",
    questionNumber: 11,
    totalMarks: 9,
    stem: { en: "Transformations on Cartesian plane: congruent polygons, 90° clockwise rotation about D, and combined transformation PQ.", ms: "Penjelmaan pada satah Cartes: kongruen, putaran 90° ikut jam pada D dan gabungan PQ." },
    parts: [{ label: "11(a)-(c) [9m]", prompt: { en: "List 2 congruent pairs, rotate CDG, and describe PQ.", ms: "Senaraikan 2 pasangan kongruen, putar CDG dan huraikan PQ." }, answer: { en: "(a) △EFJ ≅ △GFJ and △EDJ ≅ △GDJ. (c) Q: Enlargement scale factor 2 at centre J; P: Translation/Reflection.", ms: "(a) △EFJ ≅ △GFJ dan △EDJ ≅ △GDJ. (c) Q: Pembesaran faktor skala 2 pada pusat J." }, marks: 9 }],
  },
  {
    id: "math-2021-k2-q12",
    section: "B",
    questionNumber: 12,
    totalMarks: 9,
    stem: { en: "Plans and elevations of composite right prisms with semi-cylinder removed.", ms: "Pelan dan dongakan gabungan prisma tegak dengan semi silinder dikeluarkan." },
    parts: [{ label: "12(a)-(b) [9m]", prompt: { en: "Draw full-scale elevations from X and Y.", ms: "Lukis dongakan penuh dari arah X dan Y." }, answer: { en: "From X: shows stepped prism + semi-circular cut-out of diameter 3 cm. From Y: vertical rectangles with dashed hidden semi-cylinder edge.", ms: "Dari X: bentuk prisma bertingkat dengan lengkok semi bulatan diameter 3 cm. Dari Y: segi empat tepat dengan garis putus-putus." }, marks: 9 }],
  },
  {
    id: "math-2021-k2-q13",
    section: "B",
    questionNumber: 13,
    totalMarks: 8,
    stem: { en: "Sets: Joe (primes < 10), Karl (multiples of 2 < 9), Liam (factors of 15).", ms: "Set: Joe (nombor perdana < 10), Karl (gandaan 2 < 9), Liam (faktor bagi 15)." },
    parts: [{ label: "13(a)-(b) [8m]", prompt: { en: "List sets J, K, L, draw Venn diagram, and represent disjoint regions.", ms: "Senaraikan set J, K, L, lukis gambar rajah Venn dan wakilkan kawasan nombor berbeza." }, answer: { en: "J = {2,3,5,7}, K = {2,4,6,8}, L = {1,3,5,15}. (b)(ii) (J ∪ K ∪ L) ∩ (J ∩ K)' ∩ (J ∩ L)' (or symmetric difference).", ms: "J = {2,3,5,7}, K = {2,4,6,8}, L = {1,3,5,15}." }, marks: 8 }],
  },
  {
    id: "math-2021-k2-q14",
    section: "B",
    questionNumber: 14,
    totalMarks: 9,
    stem: { en: "3 pizzas + 6 cupcakes = RM45; 7 pizzas − 1 cupcake = RM45. Total 3 vouchers = RM125.", ms: "3 piza + 6 kek cawan = RM45; 7 piza − 1 kek cawan = RM45. Jumlah 3 baucar = RM125." },
    parts: [{ label: "14(a)-(b) [9m]", prompt: { en: "Use matrix method to find prices and check if 3rd voucher (RM35) covers 4 pizzas + 2 cupcakes.", ms: "Gunakan kaedah matriks untuk cari harga dan semak kecukupan baucar ketiga." }, answer: { en: "(a) Pizza = RM7, Cupcake = RM4. (b) [4  2][7; 4] = [36]. RM36 > RM35 ⇒ Not sufficient.", ms: "(a) Piza = RM7, Kek cawan = RM4. (b) Kos RM36 > RM35 ⇒ Tidak mencukupi." }, marks: 9 }],
  },
  {
    id: "math-2021-k2-q15",
    section: "B",
    questionNumber: 15,
    totalMarks: 10,
    stem: { en: "Roller coaster: 12 rows × 3 seats (max 36). Child (x) must be accompanied by at least one adult (y).", ms: "Roller coaster: 12 baris × 3 tempat duduk (maks 36). Seorang kanak-kanak (x) ditemani sekurang-kurangnya seorang dewasa (y)." },
    parts: [{ label: "15(a)-(d) [10m]", prompt: { en: "Write inequalities, check (14, 10), and update for 4 broken rows.", ms: "Tulis ketaksamaan, semak (14, 10) dan kemas kini untuk 4 baris rosak." }, answer: { en: "(a) x + y ≤ 36, y ≥ x. (c) No, because 14 > 10 (adults fewer than children). (d)(i) x + y ≤ 24.", ms: "(a) x + y ≤ 36, y ≥ x. (c) Tidak, kerana 14 > 10. (d)(i) x + y ≤ 24." }, marks: 10 }],
  },
  {
    id: "math-2021-k2-q16",
    section: "C",
    questionNumber: 16,
    totalMarks: 15,
    stem: { en: "Reza's 10 km run (rest 18–23 min, total 45 min), 3000 kcal diet pie chart, smash depression angle, and racquet S vs T consistency.", ms: "Larian 10 km Reza, carta pai diet 3000 kalori, sudut tunduk smesy dan pilihan raket S vs T." },
    parts: [{ label: "16(a)-(d) [15m]", prompt: { en: "Find rest duration, average speed, calcium sector angle, and best racquet.", ms: "Cari tempoh rehat, laju purata, sudut sektor kalsium dan raket terbaik." }, answer: { en: "(a) Rest 5 min; Avg speed = 10/45 = 2/9 km/min. (b) Protein = 30°, Remaining = 110°, Calcium = (110 − 36)/2 = 37°. (d) Both mean 254.8 km/h; Racquet T has smaller std dev ⇒ choose T.", ms: "(a) Rehat 5 min; Laju purata = 2/9 km/min. (b) Kalsium = 37°. (d) Pilih raket T (lebih konsisten)." }, marks: 15 }],
  },
  {
    id: "math-2021-k2-q17",
    section: "C",
    questionNumber: 17,
    totalMarks: 15,
    stem: { en: "School trip: 5 teachers, 35 students (F4: 11B/8G, F5: 7B/9G). Fees RM3000 (teacher +RM40). Bus speed-time & KL attraction graph.", ms: "Lawatan sekolah: 5 guru, 35 murid. Jumlah yuran RM3000. Graf bas dan destinasi KL." },
    parts: [{ label: "17(a)-(d) [15m]", prompt: { en: "Find ratio, probability, fees, bus distance, and best next destination.", ms: "Cari nisbah, kebarangkalian, yuran, jarak bas dan destinasi seterusnya." }, answer: { en: "(a) 1:7; P = 7/35 = 1/5. (b) Student RM70, Teacher RM110. (c) Total distance = 51 + 158 = 209 km. (d) Cikgu Kumar (P→Q is 13 min < P→T 15 min).", ms: "(a) 1:7; 1/5. (b) Murid RM70, Guru RM110. (c) 209 km. (d) Cikgu Kumar (13 minit)." }, marks: 15 }],
  },
];

export function getMatematik2021K2QuizItems(): QuizItem[] {
  return [
    {
      id: "math-2021-k2-typed-q1-q5",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2021 K2 • Q1–Q5 [16m]",
      question: {
        en: "Paper 2 Section A (Q1–Q5): Find (a) area of square with perimeter 4x + 4, (b) J and K in 1/3, J, 5/3, K, 3, (c) staircase handrail length (height 1.5 m, gradient 0.25), (d) cheaper sofa (547₉ vs 2441₆), and (e) N when D = 75 000, P = 80.",
        ms: "Kertas 2 Bahagian A (S1–S5): Cari (a) luas segi empat sama perimeter 4x + 4, (b) J dan K, (c) panjang pemegang tangan tangga, (d) sofa lebih murah (547₉ vs 2441₆), dan (e) bilangan tudung N.",
      },
      options: [],
      correctKeywords: ["x+1", "7/3", "6.18", "448", "7200"],
      sampleAnswer: {
        en: "Q1: (x+1)²; Q2: J=1, K=7/3; Q3: 14.04°, 6.18 m; Q4: Sofa M (RM448 < RM601); Q5: N = 7200.",
        ms: "S1: (x+1)²; S2: J=1, K=7/3; S3: 6.18 m; S4: Sofa M (RM448); S5: N = 7200.",
      },
      explanation: {
        en: "Skema Q1–Q5: (x+1)²; J=1, K=7/3; 6.18 m; Sofa M = RM448; N = 7.68D/P = 7200.",
        ms: "Skema S1–S5: (x+1)²; J=1, K=7/3; 6.18 m; Sofa M = RM448; N = 7200.",
      },
    },
    {
      id: "math-2021-k2-typed-q6-q10",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2021 K2 • Q6–Q10 [24m]",
      question: {
        en: "Paper 2 Section A (Q6–Q10): Find (a) Kamil's chargeable income & Athar's medical cost, (b) h when distance from (h,3) to (2,8) is 13, (c) x & y in 5 Yakin test, (d) Jozef's part-time income, and (e) m & variance for mean 55.6.",
        ms: "Kertas 2 Bahagian A (S6–S10): Cari (a) pendapatan bercukai Kamil & kos Athar, (b) nilai h, (c) x & y, (d) pendapatan sambilan Jozef, dan (e) m & varians.",
      },
      options: [],
      correctKeywords: ["42000", "4500", "-10", "1050", "44.24"],
      sampleAnswer: {
        en: "Q6: RM42 000 & RM4 500; Q7: h = −10; Q8: x = 8, y = 16; Q9: RM1 050; Q10: m = 11, variance = 44.24.",
        ms: "S6: RM42 000 & RM4 500; S7: h = −10; S8: x = 8, y = 16; S9: RM1 050; S10: m = 11, varians = 44.24.",
      },
      explanation: {
        en: "Skema Q6–Q10: RM42 000, RM4 500; h = −10; x=8, y=16; RM1 050; m=11, σ²=44.24.",
        ms: "Skema S6–S10: RM42 000, RM4 500; h = −10; x=8, y=16; RM1 050; m=11, σ²=44.24.",
      },
    },
    {
      id: "math-2021-k2-draw-lp",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2021 K2 • Q15 Drawing [4m]",
      question: {
        en: "Paper 2 Graphing Task (Q15): Draw first-quadrant axes and shade the feasible region satisfying x + y ≤ 36 and y ≥ x.",
        ms: "Tugas Graf Kertas 2 (S15): Lukis paksi sukuan pertama dan lorek rantau tersaur yang memenuhi x + y ≤ 36 dan y ≥ x.",
      },
      options: [],
      drawingChecklist: [
        { en: "First-quadrant x and y axes drawn", ms: "Paksi-x dan paksi-y sukuan pertama dilukis" },
        { en: "Boundary lines x + y = 36 and y = x with shaded region", ms: "Garis sempadan x + y = 36 dan y = x dengan rantau berlorek" },
      ],
      sampleAnswer: {
        en: "Solid lines x + y = 36 and y = x intersecting at (18, 18), shaded above y = x and below x + y = 36.",
        ms: "Garis padu x + y = 36 dan y = x bersilang di (18, 18), dilorek di atas y = x dan di bawah x + y = 36.",
      },
      explanation: {
        en: "Skema Q15(b): Draw x + y = 36 (intercepts 36, 36) and y = x, then shade the triangle bounded by y-axis, y = x, and x + y = 36.",
        ms: "Skema S15(b): Lukis x + y = 36 dan y = x, lorek kawasan antara paksi-y, y = x dan x + y = 36.",
      },
    },
    {
      id: "math-2021-k2-typed-q16-q17",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2021 K2 • Q16 & Q17 [30m]",
      question: {
        en: "Paper 2 Section C (Q16–Q17): State (a) Reza's calcium sector angle & better racquet (S vs T), and (b) student/teacher trip fees & whether Cikgu Linda or Cikgu Kumar is faster.",
        ms: "Bahagian C (S16–S17): Nyatakan (a) sudut sektor kalsium & raket terbaik (S vs T), serta (b) yuran murid/guru & pendapat Cikgu Linda vs Cikgu Kumar.",
      },
      options: [],
      correctKeywords: ["37", "t", "70", "110", "kumar"],
      sampleAnswer: {
        en: "Q16: Calcium = 37°, Racquet T (smaller std dev). Q17: Student RM70, Teacher RM110; Cikgu Kumar (13 min < 15 min).",
        ms: "S16: Kalsium = 37°, Raket T. S17: Murid RM70, Guru RM110; Cikgu Kumar (13 minit).",
      },
      explanation: {
        en: "Skema Q16–Q17: 37°; Racquet T; RM70 & RM110; Cikgu Kumar.",
        ms: "Skema S16–S17: 37°; Raket T; RM70 & RM110; Cikgu Kumar.",
      },
    },
  ];
}
