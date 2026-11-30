import type { QuizItem } from "@/components/spm-quiz-runner";

import type { SpmQuestion } from "./spm-data";
import type { Paper2SectionQuestion } from "./spm-physics-2024";

// Note: SPM 2023 Chemistry PDF contains Paper 2 (4541/2) only; K1 items below are derived from the 2023 Paper 2 topics for Paper 1 practice.
export const CHEMISTRY_2023_K1_QUESTIONS: SpmQuestion[] = [
  {
    id: "chem-2023-k1-1",
    type: "KBAT",
    yearTag: "SPM 2023 K1 Practice • Q1",
    question: {
      en: "Chlorine exists as two isotopes: ³⁵₁₇Cl (75%) and ³⁷₁₇Cl (25%). What is the relative atomic mass of chlorine?",
      ms: "Klorin wujud sebagai dua isotop: ³⁵₁₇Cl (75%) dan ³⁷₁₇Cl (25%). Apakah jisim atom relatif klorin?",
    },
    options: [
      { id: "a", text: { en: "35.0", ms: "35.0" }, correct: false },
      { id: "b", text: { en: "35.5", ms: "35.5" }, correct: true },
      { id: "c", text: { en: "36.0", ms: "36.0" }, correct: false },
      { id: "d", text: { en: "36.5", ms: "36.5" }, correct: false },
    ],
    explanation: {
      en: "RAM = [(75 × 35) + (25 × 37)] / 100 = (2625 + 925) / 100 = 35.5.",
      ms: "JAR = [(75 × 35) + (25 × 37)] / 100 = 35.5.",
    },
  },
  {
    id: "chem-2023-k1-2",
    type: "SELECT",
    yearTag: "SPM 2023 K1 Practice • Q2",
    question: {
      en: "Soap is produced via CH₃(CH₂)₁₀COOH + NaOH → Y + H₂O, and detergent via CH₃(CH₂)₁₀CH₂OSO₃H + NaOH → CH₃(CH₂)₁₀CH₂OSO₃Na + H₂O. What is the anion formula of the detergent?",
      ms: "Sabun terhasil melalui CH₃(CH₂)₁₀COOH + NaOH → Y + H₂O dan detergen melalui CH₃(CH₂)₁₀CH₂OSO₃H + NaOH. Apakah formula anion detergen itu?",
    },
    options: [
      { id: "a", text: { en: "CH₃(CH₂)₁₀COO⁻", ms: "CH₃(CH₂)₁₀COO⁻" }, correct: false },
      { id: "b", text: { en: "CH₃(CH₂)₁₀CH₂OSO₃⁻", ms: "CH₃(CH₂)₁₀CH₂OSO₃⁻" }, correct: true },
      { id: "c", text: { en: "CH₃(CH₂)₁₀CH₂OSO₃Na", ms: "CH₃(CH₂)₁₀CH₂OSO₃Na" }, correct: false },
      { id: "d", text: { en: "OH⁻", ms: "OH⁻" }, correct: false },
    ],
    explanation: {
      en: "Removing the Na⁺ cation from sodium alkyl sulphate (CH₃(CH₂)₁₀CH₂OSO₃Na) leaves the alkyl sulphate anion CH₃(CH₂)₁₀CH₂OSO₃⁻.",
      ms: "Menyingkirkan ion Na⁺ daripada natrium alkil sulfat menghasilkan anion CH₃(CH₂)₁₀CH₂OSO₃⁻.",
    },
  },
  {
    id: "chem-2023-k1-3",
    type: "SELECT",
    yearTag: "SPM 2023 K1 Practice • Q3",
    question: {
      en: "Which type of glass contains lead(II) oxide (PbO) to give a high refractive index suitable for dispersing white light into a spectrum?",
      ms: "Jenis kaca manakah mengandungi plumbum(II) oksida (PbO) yang memberikan indeks biasan tinggi untuk menyerakkan cahaya putih?",
    },
    options: [
      { id: "a", text: { en: "Soda-lime glass", ms: "Kaca soda kapur" }, correct: false },
      { id: "b", text: { en: "Borosilicate glass", ms: "Kaca borosilikat" }, correct: false },
      { id: "c", text: { en: "Lead crystal glass", ms: "Kaca plumbum" }, correct: true },
      { id: "d", text: { en: "Fused silica glass", ms: "Kaca silika terlakur" }, correct: false },
    ],
    explanation: {
      en: "Lead crystal glass contains silica, sodium carbonate, and lead(II) oxide (PbO), giving it high density and high refractive index for prisms and optical lenses.",
      ms: "Kaca plumbum mengandungi plumbum(II) oksida yang memberikan indeks biasan tinggi sesuai untuk prisma dan kanta optik.",
    },
  },
  {
    id: "chem-2023-k1-4",
    type: "KBAT",
    yearTag: "SPM 2023 K1 Practice • Q4",
    question: {
      en: "Hydrogen gas reduces heated copper(II) oxide: CuO + H₂ → Cu + H₂O. What mass of solid copper is formed if 12.0 g of CuO reacts completely? [Cu = 64, O = 16]",
      ms: "Gas hidrogen menurunkan kuprum(II) oksida terpanas: CuO + H₂ → Cu + H₂O. Berapakah jisim pepejal kuprum terbentuk jika 12.0 g CuO bertindak balas lengkap? [Cu = 64, O = 16]",
    },
    options: [
      { id: "a", text: { en: "6.4 g", ms: "6.4 g" }, correct: false },
      { id: "b", text: { en: "8.0 g", ms: "8.0 g" }, correct: false },
      { id: "c", text: { en: "9.6 g", ms: "9.6 g" }, correct: true },
      { id: "d", text: { en: "10.8 g", ms: "10.8 g" }, correct: false },
    ],
    explanation: {
      en: "n(CuO) = 12.0 / (64 + 16) = 0.15 mol → n(Cu) = 0.15 mol → mass of Cu = 0.15 × 64 = 9.6 g.",
      ms: "Mol CuO = 12.0 / 80 = 0.15 mol → mol Cu = 0.15 mol → jisim Cu = 0.15 × 64 = 9.6 g.",
    },
  },
  {
    id: "chem-2023-k1-5",
    type: "KBAT",
    yearTag: "SPM 2023 K1 Practice • Q5",
    question: {
      en: "What is the percentage of carbon by mass in propan-2-ol, C₃H₈O? [C = 12, H = 1, O = 16]",
      ms: "Berapakah peratus karbon mengikut jisim bagi propan-2-ol, C₃H₈O? [C = 12, H = 1, O = 16]",
    },
    options: [
      { id: "a", text: { en: "40%", ms: "40%" }, correct: false },
      { id: "b", text: { en: "52%", ms: "52%" }, correct: false },
      { id: "c", text: { en: "60%", ms: "60%" }, correct: true },
      { id: "d", text: { en: "75%", ms: "75%" }, correct: false },
    ],
    explanation: {
      en: "RMM of C₃H₈O = 3(12) + 8(1) + 16 = 60. %C = (36 / 60) × 100% = 60%.",
      ms: "JMR C₃H₈O = 60. Peratus karbon = (36 / 60) × 100% = 60%.",
    },
  },
  {
    id: "chem-2023-k1-6",
    type: "SELECT",
    yearTag: "SPM 2023 K1 Practice • Q6",
    question: {
      en: "Why does the boiling point of alcohols increase from ethanol (78°C) to propanol (92°C) to butanol (118°C)?",
      ms: "Mengapakah takat didih alkohol meningkat daripada etanol (78°C) ke propanol (92°C) dan butanol (118°C)?",
    },
    options: [
      { id: "a", text: { en: "The covalent bonds inside each molecule become stronger", ms: "Ikatan kovalen dalam molekul menjadi lebih kuat" }, correct: false },
      { id: "b", text: { en: "Molecular size increases, strengthening van der Waals forces between molecules", ms: "Saiz molekul bertambah lalu menguatkan daya tarikan van der Waals antara molekul" }, correct: true },
      { id: "c", text: { en: "Alcohols become ionic compounds with more carbon atoms", ms: "Alkohol menjadi sebatian ion apabila atom karbon bertambah" }, correct: false },
      { id: "d", text: { en: "The number of hydroxyl groups increases per molecule", ms: "Bilangan kumpulan hidroksil bertambah per molekul" }, correct: false },
    ],
    explanation: {
      en: "As the number of carbon atoms increases, molecular size and mass increase, strengthening intermolecular van der Waals forces so more heat energy is needed to overcome them.",
      ms: "Pertambahan bilangan atom karbon meningkatkan saiz molekul dan daya tarikan van der Waals antara molekul, memerlukan lebih banyak tenaga haba.",
    },
  },
  {
    id: "chem-2023-k1-7",
    type: "SELECT",
    yearTag: "SPM 2023 K1 Practice • Q7",
    question: {
      en: "Which statement accurately distinguishes the N–H bond in NH₃ from the dative bond in NH₄⁺?",
      ms: "Pernyataan manakah membezakan ikatan kovalen dalam NH₃ daripada ikatan datif dalam NH₄⁺?",
    },
    options: [
      { id: "a", text: { en: "In NH₃ both electrons come from N only; in the dative bond N and H each contribute one electron", ms: "Dalam NH₃ kedua-dua elektron daripada N sahaja; dalam ikatan datif N dan H masing-masing menyumbang satu" }, correct: false },
      { id: "b", text: { en: "In NH₃ N and H each contribute one electron; in the dative bond both shared electrons come from N's lone pair", ms: "Dalam NH₃ N dan H masing-masing menyumbang satu elektron; dalam ikatan datif kedua-dua elektron datang daripada pasangan elektron bebas N" }, correct: true },
      { id: "c", text: { en: "The dative bond is an ionic bond formed by electron transfer", ms: "Ikatan datif ialah ikatan ion melalui pemindahan elektron" }, correct: false },
      { id: "d", text: { en: "NH₄⁺ has double covalent bonds", ms: "NH₄⁺ mempunyai ikatan kovalen ganda dua" }, correct: false },
    ],
    explanation: {
      en: "Normal N–H covalent bonds share one electron from N and one from H; the dative bond in NH₄⁺ shares a lone pair donated solely by the N atom to an H⁺ ion.",
      ms: "Dalam ikatan kovalen biasa, N dan H masing-masing menyumbang satu elektron; dalam ikatan datif, kedua-dua elektron disumbangkan oleh atom N kepada ion H⁺.",
    },
  },
  {
    id: "chem-2023-k1-8",
    type: "SELECT",
    yearTag: "SPM 2023 K1 Practice • Q8",
    question: {
      en: "Why does wetting fingertips help separate new RM10 paper notes that are stuck together?",
      ms: "Mengapakah membasahkan hujung jari memudahkan pemisahan wang kertas RM10 baharu yang melekat?",
    },
    options: [
      { id: "a", text: { en: "Water dissolves the cellulose in paper notes", ms: "Air melarutkan selulosa dalam wang kertas" }, correct: false },
      { id: "b", text: { en: "Water molecules form hydrogen bonds with cellulose in the paper", ms: "Molekul air membentuk ikatan hidrogen dengan selulosa dalam wang kertas" }, correct: true },
      { id: "c", text: { en: "Water forms ionic bonds with paper fibres", ms: "Air membentuk ikatan ion dengan gentian kertas" }, correct: false },
      { id: "d", text: { en: "Water reacts chemically to release CO₂ between notes", ms: "Air bertindak balas menghasilkan gas CO₂ antara wang kertas" }, correct: false },
    ],
    explanation: {
      en: "Water molecules form hydrogen bonds with cellulose in the paper, pulling the top note away from the stack.",
      ms: "Molekul air membentuk ikatan hidrogen dengan selulosa pada kertas, memudahkan helaian dipisahkan.",
    },
  },
  {
    id: "chem-2023-k1-9",
    type: "KBAT",
    yearTag: "SPM 2023 K1 Practice • Q9",
    question: {
      en: "In a limestone + HCl experiment, 58 cm³ of CO₂ gas is collected in the first 60 s. What is the average rate of reaction for the first 60 s?",
      ms: "Dalam eksperimen batu kapur + HCl, 58 cm³ gas CO₂ dikumpul dalam 60 s yang pertama. Apakah kadar tindak balas purata bagi 60 s yang pertama?",
    },
    options: [
      { id: "a", text: { en: "0.62 cm³ s⁻¹", ms: "0.62 cm³ s⁻¹" }, correct: false },
      { id: "b", text: { en: "0.97 cm³ s⁻¹", ms: "0.97 cm³ s⁻¹" }, correct: true },
      { id: "c", text: { en: "1.03 cm³ s⁻¹", ms: "1.03 cm³ s⁻¹" }, correct: false },
      { id: "d", text: { en: "1.80 cm³ s⁻¹", ms: "1.80 cm³ s⁻¹" }, correct: false },
    ],
    explanation: {
      en: "Average rate = 58 cm³ / 60 s = 0.967 cm³ s⁻¹ ≈ 0.97 cm³ s⁻¹.",
      ms: "Kadar purata = 58 cm³ / 60 s = 0.97 cm³ s⁻¹.",
    },
  },
  {
    id: "chem-2023-k1-10",
    type: "SELECT",
    yearTag: "SPM 2023 K1 Practice • Q10",
    question: {
      en: "An iron strip immersed in NaCl + NaOH solution forms a green precipitate. Which modification prevents the green precipitate from forming?",
      ms: "Jalur besi yang direndam dalam larutan NaCl + NaOH membentuk mendakan hijau. Modifikasi manakah mengelakkan pembentukan mendakan hijau itu?",
    },
    options: [
      { id: "a", text: { en: "Wrap the iron strip with a copper strip", ms: "Lilitkan jalur besi dengan jalur kuprum" }, correct: false },
      { id: "b", text: { en: "Wrap the iron strip with a magnesium ribbon", ms: "Lilitkan jalur besi dengan pita magnesium" }, correct: true },
      { id: "c", text: { en: "Add more sodium chloride solution", ms: "Tambahkan lebih banyak larutan natrium klorida" }, correct: false },
      { id: "d", text: { en: "Heat the electrolyte to 50°C", ms: "Panaskan elektrolit kepada 50°C" }, correct: false },
    ],
    explanation: {
      en: "Magnesium is more electropositive than iron, so magnesium oxidises sacrificially (Mg → Mg²⁺ + 2e⁻) and protects iron from oxidising into Fe²⁺ (no green Fe(OH)₂ forms).",
      ms: "Magnesium lebih elektropositif daripada ferum, maka magnesium teroksida menggantikan ferum (tiada ion Fe²⁺ atau mendakan hijau terbentuk).",
    },
  },
  {
    id: "chem-2023-k1-11",
    type: "KBAT",
    yearTag: "SPM 2023 K1 Practice • Q11",
    question: {
      en: "A chemical cell pairs Metal P (in 1.0M P⁺ ions, where a shiny grey deposit forms) with a Standard Hydrogen Electrode (E⁰ = 0.00 V, no gas bubbles). The voltmeter reads 0.80 V. What is E⁰ of P⁺/P?",
      ms: "Sel kimia menggabungkan Logam P (dalam ion P⁺ 1.0M, enapan kelabu berkilat terbentuk) dengan Elektrod Hidrogen Piawai (E⁰ = 0.00 V) dan bacaan voltmeter 0.80 V. Apakah nilai E⁰ bagi P⁺/P?",
    },
    options: [
      { id: "a", text: { en: "−0.80 V", ms: "−0.80 V" }, correct: false },
      { id: "b", text: { en: "+0.40 V", ms: "+0.40 V" }, correct: false },
      { id: "c", text: { en: "+0.80 V", ms: "+0.80 V" }, correct: true },
      { id: "d", text: { en: "+1.60 V", ms: "+1.60 V" }, correct: false },
    ],
    explanation: {
      en: "Metal P receives deposition (reduction, cathode), so E⁰cell = E⁰cathode − E⁰anode → 0.80 = E⁰P − 0.00 → E⁰P = +0.80 V.",
      ms: "Enapan pada logam P menunjukkan penurunan berlaku di katod P: 0.80 = E⁰P − 0.00 → E⁰P = +0.80 V.",
    },
  },
  {
    id: "chem-2023-k1-12",
    type: "SELECT",
    yearTag: "SPM 2023 K1 Practice • Q12",
    question: {
      en: "An amphoteric Period 3 oxide reacts with Acid A to form sulphate salt W, which reacts with Ca(NO₃)₂ to form Al(NO₃)₃ and insoluble salt Y. What are the amphoteric oxide and Acid A?",
      ms: "Oksida amfoterik unsur Kala 3 bertindak balas dengan Asid A membentuk garam sulfat W, lalu bertindak balas dengan Ca(NO₃)₂ menghasilkan Al(NO₃)₃ dan garam tak terlarutkan Y. Apakah oksida amfoterik dan Asid A?",
    },
    options: [
      { id: "a", text: { en: "Al₂O₃ and H₂SO₄", ms: "Al₂O₃ dan H₂SO₄" }, correct: true },
      { id: "b", text: { en: "MgO and H₂SO₄", ms: "MgO dan H₂SO₄" }, correct: false },
      { id: "c", text: { en: "SiO₂ and HNO₃", ms: "SiO₂ dan HNO₃" }, correct: false },
      { id: "d", text: { en: "Al₂O₃ and HCl", ms: "Al₂O₃ dan HCl" }, correct: false },
    ],
    explanation: {
      en: "Aluminium oxide (Al₂O₃) is the amphoteric oxide of Period 3; reacting with sulphuric acid (H₂SO₄) forms aluminium sulphate, Al₂(SO₄)₃.",
      ms: "Aluminium oksida (Al₂O₃) ialah oksida amfoterik Kala 3; ia bertindak balas dengan asid sulfurik (H₂SO₄) membentuk Al₂(SO₄)₃.",
    },
  },
  {
    id: "chem-2023-k1-13",
    type: "SELECT",
    yearTag: "SPM 2023 K1 Practice • Q13",
    question: {
      en: "Salt solution W forms a white precipitate soluble in excess NaOH, a white precipitate insoluble in excess NH₃, and no yellow precipitate when KI solution is added. Which cation is in W?",
      ms: "Larutan garam W membentuk mendakan putih larut dalam NaOH berlebihan, mendakan putih tidak larut dalam NH₃ berlebihan, dan tiada mendakan kuning dengan larutan KI. Kation manakah hadir?",
    },
    options: [
      { id: "a", text: { en: "Pb²⁺", ms: "Pb²⁺" }, correct: false },
      { id: "b", text: { en: "Al³⁺", ms: "Al³⁺" }, correct: true },
      { id: "c", text: { en: "Zn²⁺", ms: "Zn²⁺" }, correct: false },
      { id: "d", text: { en: "Ca²⁺", ms: "Ca²⁺" }, correct: false },
    ],
    explanation: {
      en: "Both Al³⁺ and Pb²⁺ dissolve in excess NaOH and stay insoluble in excess NH₃; adding KI rules out Pb²⁺ (no yellow PbI₂ formed), confirming Al³⁺.",
      ms: "Kedua-dua Al³⁺ dan Pb²⁺ larut dalam NaOH berlebihan dan tak larut dalam NH₃ berlebihan; ujian KI tanpa mendakan kuning mengesahkan Al³⁺.",
    },
  },
  {
    id: "chem-2023-k1-14",
    type: "KBAT",
    yearTag: "SPM 2023 K1 Practice • Q14",
    question: {
      en: "11.2 g of ethene (C₂H₄) is completely burnt in air: C₂H₄ + 3O₂ → 2CO₂ + 2H₂O. What is the maximum volume of CO₂ gas released at room conditions? [H = 1, C = 12; Vₘ = 24.0 dm³ mol⁻¹]",
      ms: "11.2 g etena (C₂H₄) terbakar lengkap dalam udara. Berapakah isi padu maksimum gas CO₂ terbebas pada keadaan bilik? [H=1, C=12; Vₘ = 24.0 dm³ mol⁻¹]",
    },
    options: [
      { id: "a", text: { en: "4.8 dm³", ms: "4.8 dm³" }, correct: false },
      { id: "b", text: { en: "9.6 dm³", ms: "9.6 dm³" }, correct: false },
      { id: "c", text: { en: "19.2 dm³", ms: "19.2 dm³" }, correct: true },
      { id: "d", text: { en: "24.0 dm³", ms: "24.0 dm³" }, correct: false },
    ],
    explanation: {
      en: "n(C₂H₄) = 11.2 / 28 = 0.4 mol → n(CO₂) = 2 × 0.4 = 0.8 mol → Volume = 0.8 × 24.0 = 19.2 dm³.",
      ms: "Mol C₂H₄ = 11.2 / 28 = 0.4 mol → mol CO₂ = 0.8 mol → Isi padu = 0.8 × 24.0 = 19.2 dm³.",
    },
  },
  {
    id: "chem-2023-k1-15",
    type: "SELECT",
    yearTag: "SPM 2023 K1 Practice • Q15",
    question: {
      en: "Why is vulcanised rubber less easily oxidised and more elastic than unvulcanised rubber?",
      ms: "Mengapakah getah tervulkan tidak mudah dioksidakan dan lebih kenyal berbanding getah tak tervulkan?",
    },
    options: [
      { id: "a", text: { en: "It has more C=C double bonds and no cross-links", ms: "Ia mempunyai lebih banyak ikatan ganda dua C=C dan tiada rangkai silang" }, correct: false },
      { id: "b", text: { en: "Sulphur cross-links reduce C=C double bonds and pull polymer chains back after stretching", ms: "Rangkai silang sulfur mengurangkan ikatan C=C dan menarik semula rantai polimer selepas diregangkan" }, correct: true },
      { id: "c", text: { en: "It contains ionic bonds between rubber molecules", ms: "Ia mengandungi ikatan ion antara molekul getah" }, correct: false },
      { id: "d", text: { en: "Sulphur dissolves the protein membranes in latex", ms: "Sulfur melarutkan membran protein dalam lateks" }, correct: false },
    ],
    explanation: {
      en: "Vulcanisation forms disulphide (–S–S–) cross-links across C=C double bonds, reducing oxidation sites and preventing polymer chains from sliding permanently.",
      ms: "Pemvulkanan membentuk rangkai silang sulfur pada ikatan C=C, mengurangkan pengoksidaan serta membolehkan rantai kembali ke kedudukan asal.",
    },
  },
  {
    id: "chem-2023-k1-16",
    type: "KBAT",
    yearTag: "SPM 2023 K1 Practice • Q16",
    question: {
      en: "20 cm³ of 1.0 mol dm⁻³ KOH (initial 28°C) is completely neutralised by 20 cm³ of HCl at peak temperature 34°C. What is the heat released at the end point? [c = 4.2 J g⁻¹ °C⁻¹, ρ = 1 g cm⁻³]",
      ms: "20 cm³ KOH 1.0 mol dm⁻³ (suhu awal 28°C) dineutralkan lengkap oleh 20 cm³ HCl pada suhu puncak 34°C. Hitung haba yang terbebas pada takat akhir.",
    },
    options: [
      { id: "a", text: { en: "504 J", ms: "504 J" }, correct: false },
      { id: "b", text: { en: "1008 J", ms: "1008 J" }, correct: true },
      { id: "c", text: { en: "1512 J", ms: "1512 J" }, correct: false },
      { id: "d", text: { en: "2016 J", ms: "2016 J" }, correct: false },
    ],
    explanation: {
      en: "Total volume = 20 + 20 = 40 cm³ (40 g); ΔT = 34 − 28 = 6°C. Q = 40 × 4.2 × 6 = 1008 J.",
      ms: "Isi padu jumlah = 40 cm³ (40 g); ΔT = 6°C. Q = 40 × 4.2 × 6 = 1008 J.",
    },
  },
  {
    id: "chem-2023-k1-17",
    type: "KBAT",
    yearTag: "SPM 2023 K1 Practice • Q17",
    question: {
      en: "When 20 cm³ of 1.0 mol dm⁻³ KOH is neutralised by 1.0 mol dm⁻³ H₂SO₄ instead of HCl, only 10 cm³ of H₂SO₄ is needed and the temperature rises by 9°C (instead of 6°C). Why is the temperature rise higher?",
      ms: "Apabila 20 cm³ KOH 1.0M dineutralkan oleh H₂SO₄ 1.0M berbanding HCl 1.0M, hanya 10 cm³ H₂SO₄ diperlukan dan kenaikan suhu ialah 9°C (berbanding 6°C). Mengapa?",
    },
    options: [
      { id: "a", text: { en: "H₂SO₄ releases twice the heat energy per mole of water formed", ms: "H₂SO₄ membebaskan dua kali ganda haba per mol air terbentuk" }, correct: false },
      { id: "b", text: { en: "Same heat is released into a smaller total volume of solution (30 cm³ vs 40 cm³)", ms: "Kuantiti haba yang sama diserap oleh isi padu jumlah larutan yang lebih kecil (30 cm³ berbanding 40 cm³)" }, correct: true },
      { id: "c", text: { en: "H₂SO₄ is a weaker acid than HCl", ms: "H₂SO₄ ialah asid lebih lemah daripada HCl" }, correct: false },
      { id: "d", text: { en: "KOH reacts endothermically with HCl", ms: "KOH bertindak balas secara endotermik dengan HCl" }, correct: false },
    ],
    explanation: {
      en: "Both reactions form 0.02 mol of H₂O and release the same heat (~1.14 kJ), but with H₂SO₄ the total solution volume is smaller (30 cm³ vs 40 cm³), giving a larger temperature rise.",
      ms: "Kedua-dua tindak balas membebaskan jumlah haba sama (0.02 mol H₂O), tetapi isi padu jumlah larutan lebih kecil (30 cm³ berbanding 40 cm³), maka kenaikan suhu lebih tinggi.",
    },
  },
  {
    id: "chem-2023-k1-18",
    type: "SELECT",
    yearTag: "SPM 2023 K1 Practice • Q18",
    question: {
      en: "Which formula converts the pH value of an aqueous alkali solution to its pOH value at 25°C?",
      ms: "Rumus manakah yang menukarkan nilai pH suatu larutan alkali kepada nilai pOH pada 25°C?",
    },
    options: [
      { id: "a", text: { en: "pOH = 14 + pH", ms: "pOH = 14 + pH" }, correct: false },
      { id: "b", text: { en: "pOH = 14 − pH", ms: "pOH = 14 − pH" }, correct: true },
      { id: "c", text: { en: "pOH = 7 − pH", ms: "pOH = 7 − pH" }, correct: false },
      { id: "d", text: { en: "pOH = −log₁₀(pH)", ms: "pOH = −log₁₀(pH)" }, correct: false },
    ],
    explanation: {
      en: "Since pH + pOH = 14 in aqueous solutions at 25°C, pOH = 14 − pH.",
      ms: "Oleh sebab pH + pOH = 14 pada suhu bilik, maka pOH = 14 − pH.",
    },
  },
];

export const CHEMISTRY_2023_K2_SECTIONS: Paper2SectionQuestion[] = [
  {
    id: "chem-2023-k2-q1",
    section: "A",
    questionNumber: 1,
    totalMarks: 5,
    stem: {
      en: "Diagram 1 shows the natural abundance of chlorine isotopes: ³⁵₁₇Cl (75%) and ³⁷₁₇Cl (25%).",
      ms: "Rajah 1 menunjukkan kelimpahan semula jadi bagi isotop ³⁵₁₇Cl (75%) dan ³⁷₁₇Cl (25%).",
    },
    parts: [
      { label: "1(a)(i)", prompt: { en: "State the group in the Periodic Table which contains chlorine.", ms: "Nyatakan kumpulan dalam Jadual Berkala yang mengandungi unsur klorin." }, answer: { en: "Group 17.", ms: "Kumpulan 17." }, marks: 1 },
      { label: "1(a)(ii)", prompt: { en: "State the proton number of chlorine.", ms: "Nyatakan nombor proton bagi klorin." }, answer: { en: "17.", ms: "17." }, marks: 1 },
      { label: "1(b)", prompt: { en: "What is the physical state of chlorine at room conditions?", ms: "Apakah keadaan fizik bagi klorin pada keadaan bilik?" }, answer: { en: "Gas.", ms: "Gas." }, marks: 1 },
      { label: "1(c)", prompt: { en: "Determine the relative atomic mass of chlorine using the abundance formula.", ms: "Tentukan jisim atom relatif klorin menggunakan rumus kelimpahan." }, answer: { en: "RAM = [(75 × 35) + (25 × 37)] / 100 = (2625 + 925) / 100 = 35.5.", ms: "JAR = [(75 × 35) + (25 × 37)] / 100 = 35.5." }, marks: 2 },
    ],
  },
  {
    id: "chem-2023-k2-q2",
    section: "A",
    questionNumber: 2,
    totalMarks: 5,
    stem: {
      en: "Table 1 shows equations for soap: CH₃(CH₂)₁₀COOH + NaOH → Y + H₂O, and detergent: CH₃(CH₂)₁₀CH₂OSO₃H + NaOH → CH₃(CH₂)₁₀CH₂OSO₃Na + H₂O.",
      ms: "Jadual 1 menunjukkan persamaan bagi sabun: CH₃(CH₂)₁₀COOH + NaOH → Y + H₂O, dan detergen: CH₃(CH₂)₁₀CH₂OSO₃H + NaOH → CH₃(CH₂)₁₀CH₂OSO₃Na + H₂O.",
    },
    parts: [
      { label: "2(a)", prompt: { en: "State the name of the reaction for the production of soap.", ms: "Nyatakan nama tindak balas bagi penghasilan sabun." }, answer: { en: "Neutralisation (or Saponification).", ms: "Peneutralan (atau Saponifikasi)." }, marks: 1 },
      { label: "2(b)", prompt: { en: "State one example of an additive found in detergent.", ms: "Nyatakan satu contoh bahan tambah yang terdapat dalam detergen." }, answer: { en: "Biological enzyme // Whitening agent // Fragrance // Builder // Suspension agent.", ms: "Enzim biologi // Agen pemutih // Pewangi // Bahan penambah." }, marks: 1 },
      { label: "2(c)", prompt: { en: "State one chemical substance that can replace NaOH in the production of soap.", ms: "Nyatakan satu bahan kimia yang boleh menggantikan NaOH dalam penghasilan sabun." }, answer: { en: "Potassium hydroxide (KOH).", ms: "Kalium hidroksida (KOH)." }, marks: 1 },
      { label: "2(d)(i)-(ii)", prompt: { en: "Write the anion formula of the detergent and the chemical formula for Y.", ms: "Tuliskan formula anion bagi detergen itu dan formula kimia bagi Y." }, answer: { en: "Detergent anion: CH₃(CH₂)₁₀CH₂OSO₃⁻; Y: CH₃(CH₂)₁₀COONa.", ms: "Anion detergen: CH₃(CH₂)₁₀CH₂OSO₃⁻; Y: CH₃(CH₂)₁₀COONa." }, marks: 2 },
    ],
  },
  {
    id: "chem-2023-k2-q3",
    section: "A",
    questionNumber: 3,
    totalMarks: 6,
    stem: {
      en: "Diagram 2 shows a telescope using a glass lens. Part (b) describes a student failing to disperse white light into a seven-colour spectrum using window glass.",
      ms: "Rajah 2 menunjukkan teleskop berkanta kaca. Bahagian (b) menceritakan murid yang gagal menyerakkan cahaya putih kepada tujuh spektrum warna menggunakan kaca tingkap.",
    },
    parts: [
      { label: "3(a)(i)-(ii)", prompt: { en: "State one basic property of glass and the type of glass used in the optical device.", ms: "Nyatakan satu sifat asas kaca dan jenis kaca yang digunakan dalam alatan optik itu." }, answer: { en: "Transparent / hard / brittle / chemically inert / heat & electrical insulator. Type of glass: Lead crystal glass (or borosilicate/fused silica glass).", ms: "Lut sinar / keras / rapuh / lengai secara kimia. Jenis kaca: Kaca plumbum (atau borosilikat)." }, marks: 2 },
      { label: "3(b)(i)-(ii)", prompt: { en: "Suggest one type of glass to disperse white light and relate the chemical substance in it to this characteristic.", ms: "Cadangkan satu jenis kaca untuk mengatasi masalah tersebut dan hubungkaitkan bahan kimia di dalamnya dengan sifatnya." }, answer: { en: "Lead crystal glass. Contains lead(II) oxide (PbO), which gives the glass a high refractive index (and high density) so white light refracts strongly and disperses into a spectrum.", ms: "Kaca plumbum. Mengandungi plumbum(II) oksida (PbO) yang memberikan indeks biasan yang tinggi untuk membiaskan dan menyerakkan cahaya putih." }, marks: 4 },
    ],
  },
  {
    id: "chem-2023-k2-q4",
    section: "A",
    questionNumber: 4,
    totalMarks: 7,
    stem: {
      en: "Diagram 3 shows H₂ gas (from Zn + 1.0M HCl) passed over heated copper(II) oxide powder. Table 2 records glass tube (4.128 g), tube + CuO (4.318 g), and tube + Cu (4.280 g).",
      ms: "Rajah 3 menunjukkan gas H₂ (daripada Zn + HCl 1.0M) dialirkan ke atas serbuk CuO panas. Jadual 2 mencatat jisim salur kaca (4.128 g), salur + CuO (4.318 g), dan salur + Cu (4.280 g).",
    },
    parts: [
      { label: "4(a)", prompt: { en: "State the name of the gas produced when zinc granules react with hydrochloric acid.", ms: "Nyatakan nama gas yang terhasil apabila ketulan zink bertindak balas dengan asid hidroklorik." }, answer: { en: "Hydrogen gas.", ms: "Gas hidrogen." }, marks: 1 },
      { label: "4(b)(i)-(ii)", prompt: { en: "State the colour change of CuO powder when reacted completely and what should be done so H₂ is produced continuously.", ms: "Nyatakan perubahan warna serbuk CuO setelah bertindak balas lengkap dan cara memastikan gas H₂ terhasil berterusan." }, answer: { en: "Black solid turns brown. Add more hydrochloric acid (and ensure excess zinc granules).", ms: "Pepejal hitam bertukar perang. Tambahkan asid hidroklorik secara berterusan (dengan zink berlebihan)." }, marks: 2 },
      { label: "4(b)(iii)", prompt: { en: "Write the chemical equation for the reduction reaction of copper(II) oxide.", ms: "Tulis persamaan kimia bagi tindak balas penurunan kuprum(II) oksida." }, answer: { en: "CuO + H₂ → Cu + H₂O", ms: "CuO + H₂ → Cu + H₂O" }, marks: 2 },
      { label: "4(b)(iv)", prompt: { en: "Calculate the mass of solid formed if 12 g of copper(II) oxide reacts completely. [Cu=64, O=16]", ms: "Hitung jisim pepejal terbentuk jika 12 g kuprum(II) oksida bertindak balas lengkap. [Cu=64, O=16]" }, answer: { en: "n(CuO) = 12 / 80 = 0.15 mol → n(Cu) = 0.15 mol → Mass of Cu = 0.15 × 64 = 9.6 g.", ms: "Mol CuO = 12 / 80 = 0.15 mol → mol Cu = 0.15 mol → Jisim Cu = 0.15 × 64 = 9.6 g." }, marks: 2 },
    ],
  },
  {
    id: "chem-2023-k2-q5",
    section: "A",
    questionNumber: 5,
    totalMarks: 8,
    stem: {
      en: "Diagram 4.1 shows an alcohol swab containing propan-2-ol (C₃H₈O). Diagram 4.2 shows boiling points of alcohols with 2, 3, and 4 carbon atoms (78°C, 92°C, 118°C).",
      ms: "Rajah 4.1 menunjukkan swab alkohol mengandungi propan-2-ol (C₃H₈O). Rajah 4.2 menunjukkan graf takat didih melawan bilangan atom karbon (2→78°C, 3→92°C, 4→118°C).",
    },
    parts: [
      { label: "5(a)", prompt: { en: "State the name of alcohol with two carbon atoms.", ms: "Nyatakan nama bagi alkohol dengan dua atom karbon." }, answer: { en: "Ethanol.", ms: "Etanol." }, marks: 1 },
      { label: "5(b)(i)-(ii)", prompt: { en: "State the functional group of propan-2-ol and write the chemical equation for its dehydration reaction.", ms: "Nyatakan kumpulan berfungsi dan tulis persamaan kimia bagi tindak balas pendehidratannya." }, answer: { en: "Hydroxyl group (–OH). Equation: C₃H₇OH → C₃H₆ + H₂O (or C₃H₈O → C₃H₆ + H₂O).", ms: "Kumpulan hidroksil (–OH). Persamaan: C₃H₇OH → C₃H₆ + H₂O." }, marks: 3 },
      { label: "5(b)(iii)", prompt: { en: "Calculate the percentage of carbon per molecule for C₃H₈O. [C=12, H=1, O=16]", ms: "Hitung peratus karbon per molekul bagi C₃H₈O. [C=12, H=1, O=16]" }, answer: { en: "RMM = 3(12) + 8(1) + 16 = 60. %C = (36 / 60) × 100% = 60%.", ms: "JMR = 60. Peratus karbon = (36 / 60) × 100% = 60%." }, marks: 2 },
      { label: "5(c)", prompt: { en: "Explain the change of boiling point for the three alcohols in Diagram 4.2.", ms: "Terangkan perubahan takat didih bagi ketiga-tiga alkohol dalam Rajah 4.2." }, answer: { en: "Boiling point increases as number of carbon atoms increases because molecular size/mass increases, strengthening intermolecular van der Waals forces so more heat energy is needed to overcome them.", ms: "Takat didih meningkat apabila bilangan atom karbon bertambah kerana saiz molekul membesar, daya tarikan van der Waals semakin kuat dan memerlukan lebih banyak haba." }, marks: 2 },
    ],
  },
  {
    id: "chem-2023-k2-q6",
    section: "A",
    questionNumber: 6,
    totalMarks: 9,
    stem: {
      en: "Diagram 5 shows Bond Q in ammonia (NH₃) and Bond R in ammonium ion (NH₄⁺). Part (b) asks how to separate stuck new RM10 paper notes using hydrogen bonding.",
      ms: "Rajah 5 menunjukkan Ikatan Q dalam molekul ammonia dan Ikatan R dalam ion ammonium. Bahagian (b) melibatkan pemisahan wang kertas RM10 baharu yang melekat.",
    },
    parts: [
      { label: "6(a)(i)-(ii)", prompt: { en: "State the type of covalent bond in NH₃ and name bond R.", ms: "Nyatakan jenis ikatan kovalen dalam molekul ammonia dan nama ikatan R." }, answer: { en: "Single covalent bond; Bond R is a dative bond (coordinate bond).", ms: "Ikatan kovalen tunggal; Ikatan R ialah ikatan datif." }, marks: 2 },
      { label: "6(a)(iii)", prompt: { en: "Compare and contrast how bonds Q and R are formed.", ms: "Banding beza bagaimana ikatan Q dan ikatan R terbentuk." }, answer: { en: "Similarity: Both involve sharing a pair of electrons between N and H atoms.\nDifference: In Q, N and H each contribute one electron; in R, both shared electrons come solely from the lone pair of nitrogen atom (shared with H⁺).", ms: "Persamaan: Kedua-duanya melibatkan perkongsian sepasang elektron antara N dan H.\nPerbezaan: Dalam Q, N dan H masing-masing menyumbang satu elektron; dalam R, pasangan elektron dikongsi berasal daripada atom N sahaja." }, marks: 3 },
      { label: "6(b)(i)-(ii)", prompt: { en: "Using hydrogen bonding, suggest one way to separate stuck RM10 paper notes and explain.", ms: "Dengan konsep ikatan hidrogen, cadangkan satu cara memisahkan wang kertas RM10 yang melekat dan terangkan." }, answer: { en: "Wet fingertips with water. Water molecules on the wet fingers form hydrogen bonds with the cellulose in the paper notes, creating stronger attraction to lift and separate the notes.", ms: "Basahkan jari dengan air. Molekul air membentuk ikatan hidrogen dengan selulosa pada wang kertas supaya kertas mudah dipisahkan." }, marks: 4 },
    ],
  },
  {
    id: "chem-2023-k2-q7",
    section: "A",
    questionNumber: 7,
    totalMarks: 10,
    stem: {
      en: "Diagram 6 shows CO₂ volume vs time for HCl + limestone (Set I: 58 cm³ at 60 s; points W at 10s, Y at 30s, Z at 110s; Set II steeper).",
      ms: "Rajah 6 menunjukkan isi padu CO₂ melawan masa bagi HCl + batu kapur (Set I: 58 cm³ pada 60 s; titik W pada 10s, Y pada 30s, Z pada 110s; Set II lebih curam).",
    },
    parts: [
      { label: "7(a)", prompt: { en: "State one example of a fast reaction in daily life.", ms: "Nyatakan satu contoh tindak balas cepat dalam kehidupan harian." }, answer: { en: "Combustion of gas / firework explosion / lighting a match / neutralisation.", ms: "Pembakaran gas memasak / letupan bunga api / menyalakan mancis." }, marks: 1 },
      { label: "7(b)(i)-(ii)", prompt: { en: "Which point W, Y, or Z shows the highest rate in Set I, and calculate the average rate for the first 60 s.", ms: "Antara titik W, Y dan Z, manakah kadar paling tinggi dan hitungkan kadar purata bagi 60 s pertama." }, answer: { en: "Point W (steepest tangent). Average rate (0–60 s) = 58 / 60 = 0.97 cm³ s⁻¹ (0.967 cm³ s⁻¹).", ms: "Titik W. Kadar purata = 58 / 60 = 0.97 cm³ s⁻¹." }, marks: 3 },
      { label: "7(c)(i)-(ii)", prompt: { en: "Write the chemical equation for HCl + limestone and compare Set I vs Set II using collision theory.", ms: "Tulis persamaan kimia dan bandingkan kadar Set I dan Set II berdasarkan teori perlanggaran." }, answer: { en: "CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O. Set II has a higher rate than Set I because smaller limestone size gives larger total surface area, increasing frequency of collisions and effective collisions.", ms: "CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O. Kadar Set II lebih tinggi kerana saiz batu kapur lebih kecil (luas permukaan lebih besar), meningkatkan frekuensi perlanggaran berkesan." }, marks: 4 },
      { label: "7(d)", prompt: { en: "Justify why CO₂ gas can be collected faster when the temperature of acid increases.", ms: "Wajarkan mengapa gas CO₂ dikumpul lebih cepat apabila suhu asid bertambah." }, answer: { en: "Higher temperature increases kinetic energy of particles, so particles move faster and more achieve activation energy Eₐ, increasing frequency of effective collisions.", ms: "Suhu lebih tinggi meningkatkan tenaga kinetik zarah; zarah bergerak lebih laju dan lebih banyak zarah mencapai tenaga pengaktifan, meningkatkan frekuensi perlanggaran berkesan." }, marks: 2 },
    ],
  },
  {
    id: "chem-2023-k2-q8",
    section: "A",
    questionNumber: 8,
    totalMarks: 10,
    stem: {
      en: "Diagram 7.1: NaCl + NaOH with Iron strip (Set I: green ppt) vs Copper strip (Set II: blue ppt). Diagram 7.2: Metal P in 1.0M P⁺ (shiny grey deposit) coupled to SHE (E⁰ = 0.00 V, no gas bubbles), voltmeter = 0.80 V.",
      ms: "Rajah 7.1: NaCl + NaOH dengan jalur besi (Set I: mendakan hijau) dan kuprum (Set II: mendakan biru). Rajah 7.2: Sel kimia Logam P dan Elektrod Hidrogen Piawai (0.80 V).",
    },
    parts: [
      { label: "8(a)(i)-(ii)", prompt: { en: "Name the corrosion process of iron and explain why NaCl solution is added.", ms: "Nyatakan nama proses kakisan besi dan sebab NaCl ditambah." }, answer: { en: "Rusting. NaCl acts as an electrolyte to conduct electricity / increase conductivity.", ms: "Pengaratan. NaCl bertindak sebagai elektrolit untuk meningkatkan kekonduksian elektrik." }, marks: 2 },
      { label: "8(a)(iii)-(iv)", prompt: { en: "Explain the difference in precipitate colour and suggest a modification to prevent green precipitate in Set I.", ms: "Terangkan perbezaan warna mendakan dan cadangkan modifikasi supaya tiada mendakan hijau terbentuk dalam Set I." }, answer: { en: "In Set I, iron oxidises to Fe²⁺ forming green Fe(OH)₂; in Set II, copper oxidises to Cu²⁺ forming blue Cu(OH)₂. Modification: wrap iron strip with magnesium/zinc ribbon (more electropositive metal oxidises sacrificially instead of iron).", ms: "Set I: Fe teroksida kepada Fe²⁺ membentuk mendakan hijau Fe(OH)₂; Set II: Cu kepada Cu²⁺ membentuk mendakan biru Cu(OH)₂. Modifikasi: lilit jalur besi dengan pita Mg/Zn (perlindungan korban)." }, marks: 5 },
      { label: "8(b)", prompt: { en: "Can the student determine E⁰P using E⁰cell = E⁰cathode − E⁰anode? Prove your answer.", ms: "Bolehkah murid menentukan nilai E⁰P menggunakan E⁰sel = E⁰katod − E⁰anod? Buktikan jawapan anda." }, answer: { en: "Yes. Shiny grey deposit on Metal P shows P⁺ is reduced at the cathode (P⁺ + e⁻ → P), while H₂ is oxidised at SHE anode (no H₂ bubbles). E⁰cell = E⁰P − 0.00 → E⁰P = +0.80 V.", ms: "Ya. Enapan kelabu pada P menunjukkan P ialah katod (penurunan) dan SHE ialah anod. 0.80 = E⁰P − 0.00 → E⁰P = +0.80 V." }, marks: 3 },
    ],
  },
  {
    id: "chem-2023-k2-q9",
    section: "B",
    questionNumber: 9,
    totalMarks: 20,
    stem: {
      en: "Diagram 8.1: Amphoteric oxide of Period 3 + Acid A → W sulphate salt; Carbonate in egg shells + Acid B → X nitrate salt; W sulphate + X nitrate → Insoluble salt Y + Al(NO₃)₃. Diagram 8.2: Cation tests on W sulphate (NaOH, NH₃, KI).",
      ms: "Rajah 8.1: Oksida amfoterik Kala 3 + Asid A → garam sulfat W; Karbonat kulit telur + Asid B → garam nitrat X; menghasilkan garam tak terlarutkan Y + Al(NO₃)₃. Rajah 8.2: Ujian pengesahan kation ke atas W.",
    },
    parts: [
      { label: "9(a)", prompt: { en: "State the meaning of salt and the name of reaction to produce an insoluble salt.", ms: "Nyatakan maksud garam dan nama tindak balas menghasilkan garam tak terlarutkan." }, answer: { en: "Salt: Ionic compound formed when H⁺ ion of an acid is replaced by a metal ion or NH₄⁺ ion. Reaction: Double decomposition (precipitation).", ms: "Garam: Sebatian ion terbentuk apabila ion H⁺ asid digantikan oleh ion logam atau ion NH₄⁺. Tindak balas: Penguraian ganda dua." }, marks: 2 },
      { label: "9(b)(i)-(ii)", prompt: { en: "Identify the amphoteric oxide, carbonate salt, Acid A, Acid B, W sulphate salt, and X nitrate salt.", ms: "Kenal pasti oksida amfoterik, garam karbonat, Asid A, Asid B, garam sulfat W dan garam nitrat X." }, answer: { en: "Amphoteric oxide: Aluminium oxide (Al₂O₃); Carbonate salt: Calcium carbonate (CaCO₃); Acid A: Sulphuric acid (H₂SO₄); Acid B: Nitric acid (HNO₃); W: Aluminium sulphate (Al₂(SO₄)₃); X: Calcium nitrate (Ca(NO₃)₂).", ms: "Oksida amfoterik: Al₂O₃; Garam karbonat: CaCO₃; Asid A: H₂SO₄; Asid B: HNO₃; W: Al₂(SO₄)₃; X: Ca(NO₃)₂." }, marks: 6 },
      { label: "9(b)(iii)", prompt: { en: "Write the equation for Reaction I and calculate the mass of salt Y when 50 cm³ of 1.0M W sulphate reacts with 50 cm³ of 1.0M X nitrate. [Given molar mass of Y = 213 g mol⁻¹]", ms: "Tulis persamaan kimia Tindak balas I dan hitung jisim garam Y daripada 50 cm³ W 1.0M + 50 cm³ X 1.0M. [Diberi jisim molar Y = 213 g mol⁻¹]" }, answer: { en: "Al₂(SO₄)₃ + 3Ca(NO₃)₂ → 3CaSO₄ + 2Al(NO₃)₃. n(Ca(NO₃)₂) = 0.05 mol (limiting) → n(CaSO₄) = 0.05 mol. Using paper's given M = 213 g mol⁻¹: 0.05 × 213 = 10.65 g (using true CaSO₄ M=136 gives 6.80 g).", ms: "Al₂(SO₄)₃ + 3Ca(NO₃)₂ → 3CaSO₄ + 2Al(NO₃)₃. Mol had Ca(NO₃)₂ = 0.05 mol → dengan M diberi 213 g mol⁻¹: 0.05 × 213 = 10.65 g (nilai sebenar CaSO₄: 6.80 g)." }, marks: 4 },
      { label: "9(c)", prompt: { en: "Describe observations and identify possible cations for Steps I (+NaOH), II (+NH₃), and III (+KI) in Diagram 8.2.", ms: "Huraikan pemerhatian dan kenal pasti kation bagi Langkah I (+NaOH), II (+NH₃), dan III (+KI)." }, answer: { en: "Step I: White ppt soluble in excess NaOH → Al³⁺, Zn²⁺, or Pb²⁺ present.\nStep II: White ppt insoluble in excess NH₃ → Al³⁺ or Pb²⁺ present.\nStep III: No yellow ppt formed → confirms Al³⁺ (rules out Pb²⁺).", ms: "Langkah I: Mendakan putih larut dalam NaOH berlebihan (Al³⁺, Zn²⁺, Pb²⁺).\nLangkah II: Mendakan putih tak larut dalam NH₃ berlebihan (Al³⁺, Pb²⁺).\nLangkah III: Tiada mendakan kuning (mengesahkan ion Al³⁺)." }, marks: 8 },
    ],
  },
  {
    id: "chem-2023-k2-q10",
    section: "B",
    questionNumber: 10,
    totalMarks: 20,
    stem: {
      en: "Diagram 9.1: Ethene → Polymer X; Ethene + Steam (Reaction I) → Ethanol; Ethene + Air → Gas W + Water. Diagram 9.2 compares unvulcanised and vulcanised rubber.",
      ms: "Rajah 9.1: Etena → Polimer X; Etena + Stim (Tindak balas I) → Etanol; Etena + Udara → Gas W + Air. Rajah 9.2 membandingkan getah tak tervulkan dan getah tervulkan.",
    },
    parts: [
      { label: "10(a)(i)-(ii)", prompt: { en: "Define unsaturated hydrocarbon, state ethene's functional group, draw Polymer X, and name Reaction I.", ms: "Nyatakan maksud hidrokarbon tak tepu, kumpulan berfungsi etena, lukis Polimer X dan namakan Tindak balas I." }, answer: { en: "Unsaturated hydrocarbon: hydrocarbon with at least one C=C double or C≡C triple bond. Functional group: C=C double bond. Polymer X: –[CH₂–CH₂]ₙ– (polyethene). Reaction I: Hydration.", ms: "Hidrokarbon tak tepu: mempunyai sekurang-kurangnya satu ikatan ganda dua atau ganda tiga antara atom karbon. Kumpulan berfungsi: ikatan ganda dua C=C. Polimer X: –[CH₂–CH₂]ₙ–. Tindak balas I: Penghidratan." }, marks: 4 },
      { label: "10(a)(iii)", prompt: { en: "11.2 g of ethene burns completely in air. Write the equation and calculate maximum volume of gas W released. [H=1, C=12; Vₘ=24.0 dm³]", ms: "11.2 g etena terbakar lengkap. Tulis persamaan dan hitung isi padu maksimum gas W terbebas." }, answer: { en: "C₂H₄ + 3O₂ → 2CO₂ + 2H₂O. n(C₂H₄) = 11.2 / 28 = 0.4 mol → n(CO₂) = 0.8 mol → V = 0.8 × 24.0 = 19.2 dm³.", ms: "C₂H₄ + 3O₂ → 2CO₂ + 2H₂O. Mol C₂H₄ = 0.4 mol → mol CO₂ = 0.8 mol → V = 19.2 dm³." }, marks: 4 },
      { label: "10(a)(iv)", prompt: { en: "Compare and contrast the structural formula of ethene and ethanol.", ms: "Banding beza formula struktur etena dan etanol." }, answer: { en: "Similarity: Both contain 2 carbon atoms per molecule. Differences: Ethene has a C=C double bond and 4 H atoms (hydrocarbon, no O); ethanol has single C–C bonds, 6 H atoms, and an –OH hydroxyl group (non-hydrocarbon).", ms: "Persamaan: Mempunyai 2 atom karbon per molekul. Perbezaan: Etena ada C=C dan tiada oksigen; etanol ada ikatan tunggal C–C dan kumpulan berfungsi –OH." }, marks: 4 },
      { label: "10(b)", prompt: { en: "Explain why vulcanised rubber is less easily oxidised and more elastic than unvulcanised rubber based on their structures.", ms: "Terangkan perbezaan sifat getah tak tervulkan dan getah tervulkan berdasarkan struktur molekulnya." }, answer: { en: "Oxidation: Unvulcanised rubber has many C=C double bonds easily oxidised by air; vulcanisation converts C=C bonds into sulphur cross-links, leaving fewer double bonds.\nElasticity: Sulphur cross-links (–S–S–) bind polymer chains together so they snap back to original positions after stretching.", ms: "Pengoksidaan: Getah tervulkan mempunyai lebih sedikit ikatan C=C selepas pembentukan rangkai silang sulfur.\nKekenyalan: Rangkai silang sulfur menarik rantai polimer kembali ke kedudukan asal selepas diregangkan." }, marks: 8 },
    ],
  },
  {
    id: "chem-2023-k2-q11",
    section: "C",
    questionNumber: 11,
    totalMarks: 20,
    stem: {
      en: "Diagram 10.1: HCl added to 20 cm³ of 1.0M KOH (end point at 20 cm³ HCl, temp rises 28°C → 34°C). Diagram 10.2: H₂SO₄ of same concentration peaks at 10 cm³ (28°C → 37°C). Part (c) asks to design an experiment relating [OH⁻] and pH.",
      ms: "Rajah 10.1: HCl ditambah kepada 20 cm³ KOH 1.0M (takat akhir 20 cm³, 28°C → 34°C). Rajah 10.2: H₂SO₄ kepekatan sama memuncak pada 10 cm³ (28°C → 37°C). Bahagian (c): eksperimen hubungan [OH⁻] dengan pH.",
    },
    parts: [
      { label: "11(a)(i)-(ii)", prompt: { en: "State the basicity of HCl, identify the reaction type, and compare total energy content of reactants and products.", ms: "Nyatakan kebesan HCl, jenis tindak balas dan bandingkan kandungan tenaga bahan dan hasil." }, answer: { en: "Monoprotic (1). Exothermic reaction; total energy content of reactants is higher than that of products.", ms: "Monoprotik (1). Tindak balas eksotermik; jumlah kandungan tenaga bahan tindak balas lebih tinggi daripada hasil." }, marks: 3 },
      { label: "11(a)(iii)", prompt: { en: "Calculate the concentration of HCl and the heat released at the end point [c=4.2, ρ=1].", ms: "Hitung kepekatan asid hidroklorik dan haba terbebas apabila takat akhir tercapai." }, answer: { en: "(Mₐ × 20)/(1.0 × 20) = 1/1 → Mₐ = 1.0 mol dm⁻³. Total V = 40 cm³; Q = 40 × 4.2 × (34 − 28) = 1008 J (1.008 kJ).", ms: "Mₐ = 1.0 mol dm⁻³. Jumlah isi padu = 40 cm³; Q = 40 × 4.2 × 6 = 1008 J (1.008 kJ)." }, marks: 4 },
      { label: "11(b)", prompt: { en: "Explain the difference in temperature rise between HCl (6°C) and H₂SO₄ (9°C).", ms: "Terangkan mengapa terdapat perbezaan kenaikan suhu apabila H₂SO₄ digunakan berbanding HCl." }, answer: { en: "H₂SO₄ is a strong diprotic acid (twice the [H⁺] of monoprotic HCl), so only half the volume (10 cm³ vs 20 cm³) is needed to neutralise 20 cm³ KOH. Both form 0.02 mol H₂O releasing the same heat, but the total mixture volume is smaller (30 cm³ vs 40 cm³), giving a higher temperature rise (9°C vs 6°C).", ms: "H₂SO₄ ialah asid dwiprotik (separuh isi padu 10 cm³ sahaja diperlukan). Haba dibebaskan sama (0.02 mol H₂O), tetapi isi padu campuran lebih kecil (30 cm³ berbanding 40 cm³), menyebabkan kenaikan suhu lebih tinggi." }, marks: 5 },
      { label: "11(c)", prompt: { en: "Suggest a suitable alkali and describe an experiment studying [OH⁻] vs pH (procedure, data table, expected relationship, pH→pOH formula).", ms: "Cadangkan satu alkali dan huraikan eksperimen mengkaji hubungan kepekatan OH⁻ dengan nilai pH (prosedur, jadual, jangkaan, rumus pOH)." }, answer: { en: "Alkali: Sodium hydroxide (NaOH). Procedure: Prepare 5 concentrations (0.1, 0.05, 0.01, 0.005, 0.001 mol dm⁻³) in separate beakers and measure pH using a pH meter. Tabulate Concentration of NaOH / [OH⁻] vs pH. Relationship: Higher [OH⁻] gives higher pH. Formula: pOH = 14 − pH.", ms: "Alkali: Natrium hidroksida (NaOH). Prosedur: Sediakan larutan NaOH berbeza kepekatan (0.1 hingga 0.001 mol dm⁻³) dan ukur pH dengan meter pH. Hubungan: Kepekatan ion OH⁻ meningkat, nilai pH meningkat. Rumus: pOH = 14 − pH." }, marks: 8 },
    ],
  },
];

export function getChemistry2023K2QuizItems(): QuizItem[] {
  return [
    {
      id: "chem-2023-k2-draw-polyethene",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2023 K2 • Q10(a)(ii) Drawing [2m]",
      question: {
        en: "Paper 2 Drawing Task (Q10a)(ii): Draw the structural formula of Polymer X (polyethene) formed from ethene monomer (CH₂=CH₂) with open bonds, square brackets, and subscript n.",
        ms: "Tugas Melukis Kertas 2 (S10a)(ii): Lukiskan formula struktur bagi Polimer X (polietena) yang terbentuk daripada etena lengkap dengan ikatan terbuka, kurungan siku dan subskrip n.",
      },
      options: [
        { id: "draw-ok", text: { en: "Drawn & checked against Skema", ms: "Dilukis & disemak dengan Skema" }, correct: true },
      ],
      drawingChecklist: [
        { en: "Two C atoms joined by a single C–C bond, each bonded to two H atoms", ms: "Dua atom C terikat dengan ikatan tunggal C–C, setiap C terikat kepada dua H" },
        { en: "Open single bonds extending outward through square brackets [ ... ]", ms: "Ikatan tunggal terbuka merentasi kurungan siku [ ... ]" },
        { en: "Subscript n placed outside the bottom right of the square bracket", ms: "Subskrip n di bahagian bawah kanan luar kurungan siku" },
      ],
      sampleAnswer: {
        en: "–[CH₂–CH₂]ₙ– (show full C–H bonds on each carbon and open C–C bonds passing through the square brackets with subscript n).",
        ms: "–[CH₂–CH₂]ₙ– (tunjukkan semua ikatan C–H serta ikatan tunggal terbuka melalui kurungan siku dengan subskrip n).",
      },
      explanation: {
        en: "Skema Q10(a)(ii): 1m single C–C repeating unit with 4 H atoms; 1m open bonds + square brackets + n.",
        ms: "Skema S10(a)(ii): 1m unit ulangan C–C lengkap; 1m ikatan terbuka + kurungan [ ]ₙ.",
      },
    },
    {
      id: "chem-2023-k2-typed-q1-q4",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2023 K2 • Q1–Q4 [23m]",
      question: {
        en: "Paper 2 Typed Answer (Q1–Q4): Calculate RAM of chlorine (³⁵Cl 75%, ³⁷Cl 25%), write the detergent anion formula from CH₃(CH₂)₁₀CH₂OSO₃Na, name the glass that disperses white light (and its oxide), and calculate Cu mass from 12 g CuO + H₂.",
        ms: "Jawapan Bertulis Kertas 2 (S1–S4): Hitung JAR klorin, tulis formula anion detergen, namakan kaca untuk menyerakkan cahaya putih (serta oksidanya), dan hitung jisim Cu daripada 12 g CuO + H₂.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["35.5", "ch3(ch2)10ch2oso3-", "lead crystal", "kaca plumbum", "pbo", "9.6"],
      sampleAnswer: {
        en: "RAM Cl = 35.5. Detergent anion: CH₃(CH₂)₁₀CH₂OSO₃⁻. Lead crystal glass contains PbO giving a high refractive index. Mass of Cu = 0.15 × 64 = 9.6 g.",
        ms: "JAR Cl = 35.5. Anion detergen: CH₃(CH₂)₁₀CH₂OSO₃⁻. Kaca plumbum mengandungi PbO (indeks biasan tinggi). Jisim Cu = 9.6 g.",
      },
      explanation: {
        en: "Skema Q1–Q4: 35.5; CH₃(CH₂)₁₀CH₂OSO₃⁻; lead crystal glass (PbO); 9.6 g.",
        ms: "Skema S1–S4: 35.5; CH₃(CH₂)₁₀CH₂OSO₃⁻; kaca plumbum (PbO); 9.6 g.",
      },
    },
    {
      id: "chem-2023-k2-typed-q5-q7",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2023 K2 • Q5–Q7 [27m]",
      question: {
        en: "Paper 2 Typed Answer (Q5–Q7): Calculate % carbon in C₃H₈O, name Bond R in NH₄⁺, explain how wetting fingers separates stuck RM10 notes, and calculate average CO₂ rate in the first 60 s (58 cm³).",
        ms: "Jawapan Bertulis Kertas 2 (S5–S7): Hitung % karbon C₃H₈O, namakan Ikatan R dalam NH₄⁺, terangkan cara memisahkan wang kertas RM10 dengan konsep ikatan hidrogen, dan hitung kadar purata 60 s pertama (58 cm³).",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["60", "dative", "datif", "hydrogen bond", "ikatan hidrogen", "cellulose", "selulosa", "0.97", "0.967"],
      sampleAnswer: {
        en: "%C = (36/60)×100% = 60%. Bond R is a dative bond. Wet fingers so water forms hydrogen bonds with cellulose in the paper notes. Average rate = 58 / 60 = 0.967 cm³ s⁻¹ (0.97 cm³ s⁻¹).",
        ms: "%C = 60%. Ikatan R ialah ikatan datif. Basahkan jari supaya molekul air membentuk ikatan hidrogen dengan selulosa kertas. Kadar purata = 58 / 60 = 0.97 cm³ s⁻¹.",
      },
      explanation: {
        en: "Skema Q5–Q7: 60%; dative bond; hydrogen bonding with cellulose; 0.967 / 0.97 cm³ s⁻¹.",
        ms: "Skema S5–S7: 60%; ikatan datif; ikatan hidrogen dengan selulosa; 0.97 cm³ s⁻¹.",
      },
    },
    {
      id: "chem-2023-k2-typed-q8-q9",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2023 K2 • Q8 & Q9 [30m]",
      question: {
        en: "Paper 2 Typed Answer (Q8–Q9): Calculate E⁰P when Metal P (cathode) + SHE gives 0.80 V, suggest how to prevent green Fe(OH)₂ in Set I, identify Period 3 amphoteric oxide & Acid A in Diagram 8.1, and identify the cation confirmed by Steps I–III.",
        ms: "Jawapan Bertulis Kertas 2 (S8–S9): Hitung E⁰P bagi sel Logam P + SHE (0.80 V), cadangkan modifikasi mengelakkan mendakan hijau Set I, kenal pasti oksida amfoterik & Asid A, serta kation yang disahkan oleh Langkah I–III.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["+0.80", "0.80", "magnesium", "al2o3", "aluminium oxide", "h2so4", "sulphuric", "al3+"],
      sampleAnswer: {
        en: "E⁰P = +0.80 V. Wrap iron strip with magnesium/zinc (sacrificial protection). Amphoteric oxide = Al₂O₃, Acid A = H₂SO₄. Confirmed cation = Al³⁺ (no yellow ppt with KI).",
        ms: "E⁰P = +0.80 V. Lilit jalur besi dengan pita magnesium/zink. Oksida amfoterik = Al₂O₃, Asid A = H₂SO₄. Kation disahkan = Al³⁺.",
      },
      explanation: {
        en: "Skema Q8–Q9: +0.80 V; sacrificial Mg/Zn; Al₂O₃ & H₂SO₄; Al³⁺.",
        ms: "Skema S8–S9: +0.80 V; Mg/Zn; Al₂O₃ & H₂SO₄; Al³⁺.",
      },
    },
    {
      id: "chem-2023-k2-typed-q10-q11",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2023 K2 • Q10 & Q11 [40m]",
      question: {
        en: "Paper 2 Typed Answer (Q10–Q11): Calculate CO₂ volume from burning 11.2 g ethene (Vₘ=24 dm³), calculate heat released when 20 cm³ 1.0M KOH + 20 cm³ 1.0M HCl rises 6°C, explain why H₂SO₄ gives a 9°C rise, and write the pH→pOH formula.",
        ms: "Jawapan Bertulis Kertas 2 (S10–S11): Hitung isi padu CO₂ daripada pembakaran 11.2 g etena, hitung haba terbebas bagi 20 cm³ KOH + 20 cm³ HCl (ΔT = 6°C), terangkan mengapa H₂SO₄ memberi kenaikan 9°C, dan tulis rumus pOH.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["19.2", "1008", "smaller", "lebih kecil", "30", "14 - ph", "poh = 14 - ph"],
      sampleAnswer: {
        en: "V(CO₂) = 0.8 × 24 = 19.2 dm³. Q = 40 × 4.2 × 6 = 1008 J. H₂SO₄ is diprotic so only 10 cm³ is needed; same heat is absorbed by a smaller total volume (30 cm³ vs 40 cm³), giving higher ΔT (9°C). Formula: pOH = 14 − pH.",
        ms: "V(CO₂) = 19.2 dm³. Q = 1008 J. H₂SO₄ ialah asid dwiprotik (10 cm³ sahaja), maka haba sama diserap oleh isi padu campuran lebih kecil (30 cm³). Rumus: pOH = 14 − pH.",
      },
      explanation: {
        en: "Skema Q10–Q11: 19.2 dm³; 1008 J; smaller total volume 30 cm³; pOH = 14 − pH.",
        ms: "Skema S10–S11: 19.2 dm³; 1008 J; isi padu jumlah lebih kecil; pOH = 14 − pH.",
      },
    },
  ];
}
