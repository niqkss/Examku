import type { QuizItem } from "@/components/spm-quiz-runner";

import type { SpmQuestion } from "./spm-data";
import type { Paper2SectionQuestion } from "./spm-physics-2024";

// Note: SPM 2025 Chemistry PDF contains Paper 2 (4541/2) only (matching the 11-question Paper 2 set); K1 items below are derived from those Paper 2 topics for Paper 1 practice.
export const CHEMISTRY_2025_K1_QUESTIONS: SpmQuestion[] = [
  {
    id: "chem-2025-k1-1",
    type: "SELECT",
    yearTag: "SPM 2025 K1 Practice • Q1",
    question: {
      en: "Isotopes ³⁵₁₇Cl and ³⁷₁₇Cl have natural abundances of 75% and 25% respectively. Which statement is true about both isotopes?",
      ms: "Isotop ³⁵₁₇Cl dan ³⁷₁₇Cl mempunyai kelimpahan semula jadi masing-masing 75% dan 25%. Pernyataan manakah benar tentang kedua-dua isotop itu?",
    },
    options: [
      { id: "a", text: { en: "They are located in Group 17 and have 17 protons", ms: "Kedua-duanya berada dalam Kumpulan 17 dan mempunyai 17 proton" }, correct: true },
      { id: "b", text: { en: "They have different chemical properties because their nucleon numbers differ", ms: "Sifat kimianya berbeza kerana nombor nukleon berbeza" }, correct: false },
      { id: "c", text: { en: "They exist as liquids at room conditions", ms: "Kedua-duanya wujud sebagai cecair pada keadaan bilik" }, correct: false },
      { id: "d", text: { en: "They have the same number of neutrons in the nucleus", ms: "Mempunyai bilangan neutron yang sama dalam nukleus" }, correct: false },
    ],
    explanation: {
      en: "Both isotopes have proton number 17 (electron arrangement 2.8.7 → Group 17) and exist as gas at room conditions, with identical chemical properties.",
      ms: "Kedua-dua isotop mempunyai 17 proton (Kumpulan 17), sifat kimia sama, dan wujud sebagai gas pada keadaan bilik.",
    },
  },
  {
    id: "chem-2025-k1-2",
    type: "SELECT",
    yearTag: "SPM 2025 K1 Practice • Q2",
    question: {
      en: "In soap preparation: CH₃(CH₂)₁₀COOH + NaOH → Y + H₂O. What is the chemical formula of soap Y, and what alkali can replace NaOH?",
      ms: "Dalam penghasilan sabun: CH₃(CH₂)₁₀COOH + NaOH → Y + H₂O. Apakah formula kimia Y dan alkali yang boleh menggantikan NaOH?",
    },
    options: [
      { id: "a", text: { en: "Y: CH₃(CH₂)₁₀COONa | Replacement: KOH", ms: "Y: CH₃(CH₂)₁₀COONa | Pengganti: KOH" }, correct: true },
      { id: "b", text: { en: "Y: CH₃(CH₂)₁₀CH₂OSO₃Na | Replacement: NH₃", ms: "Y: CH₃(CH₂)₁₀CH₂OSO₃Na | Pengganti: NH₃" }, correct: false },
      { id: "c", text: { en: "Y: CH₃(CH₂)₁₀COONa | Replacement: Ca(OH)₂", ms: "Y: CH₃(CH₂)₁₀COONa | Pengganti: Ca(OH)₂" }, correct: false },
      { id: "d", text: { en: "Y: CH₃(CH₂)₁₀OH | Replacement: KOH", ms: "Y: CH₃(CH₂)₁₀OH | Pengganti: KOH" }, correct: false },
    ],
    explanation: {
      en: "Fatty acid CH₃(CH₂)₁₀COOH neutralises NaOH to form sodium salt Y = CH₃(CH₂)₁₀COONa + H₂O. KOH can replace NaOH to produce soft potassium soap.",
      ms: "Asid lemak bertindak balas dengan NaOH membentuk garam sabun CH₃(CH₂)₁₀COONa, dan NaOH boleh digantikan oleh KOH.",
    },
  },
  {
    id: "chem-2025-k1-3",
    type: "SELECT",
    yearTag: "SPM 2025 K1 Practice • Q3",
    question: {
      en: "Why does ordinary window glass (soda-lime glass) fail to disperse white light into a distinct spectrum compared to lead crystal glass?",
      ms: "Mengapakah kaca tingkap (kaca soda kapur) tidak berkesan menyerakkan cahaya putih kepada spektrum warna berbanding kaca plumbum?",
    },
    options: [
      { id: "a", text: { en: "Window glass is opaque to visible light", ms: "Kaca tingkap legap kepada cahaya tampak" }, correct: false },
      { id: "b", text: { en: "Window glass lacks PbO and has a lower refractive index", ms: "Kaca tingkap tidak mengandungi PbO dan mempunyai indeks biasan lebih rendah" }, correct: true },
      { id: "c", text: { en: "Window glass contains boron oxide which absorbs light", ms: "Kaca tingkap mengandungi boron oksida yang menyerap cahaya" }, correct: false },
      { id: "d", text: { en: "Window glass conducts electricity", ms: "Kaca tingkap mengkonduksikan elektrik" }, correct: false },
    ],
    explanation: {
      en: "Lead(II) oxide (PbO) in lead crystal glass gives it a high refractive index, enabling strong refraction and dispersion of white light into a spectrum.",
      ms: "Plumbum(II) oksida (PbO) dalam kaca plumbum memberikan indeks biasan yang tinggi untuk menyerakkan cahaya putih.",
    },
  },
  {
    id: "chem-2025-k1-4",
    type: "KBAT",
    yearTag: "SPM 2025 K1 Practice • Q4",
    question: {
      en: "In a hydrogen reduction experiment: Glass tube = 4.128 g; Tube + copper oxide = 4.318 g; Tube + copper = 4.280 g. What is the empirical formula of the copper oxide? [Cu = 64, O = 16]",
      ms: "Dalam eksperimen penurunan hidrogen: Salur kaca = 4.128 g; Salur + oksida kuprum = 4.318 g; Salur + kuprum = 4.280 g. Apakah formula empirik oksida kuprum? [Cu = 64, O = 16]",
    },
    options: [
      { id: "a", text: { en: "Cu₂O", ms: "Cu₂O" }, correct: false },
      { id: "b", text: { en: "CuO", ms: "CuO" }, correct: true },
      { id: "c", text: { en: "CuO₂", ms: "CuO₂" }, correct: false },
      { id: "d", text: { en: "Cu₂O₃", ms: "Cu₂O₃" }, correct: false },
    ],
    explanation: {
      en: "Mass of Cu = 4.280 − 4.128 = 0.152 g (n = 0.152/64 = 0.002375 mol). Mass of O = 4.318 − 4.280 = 0.038 g (n = 0.038/16 = 0.002375 mol). Ratio 1:1 → CuO.",
      ms: "Jisim Cu = 0.152 g (0.002375 mol); jisim O = 0.038 g (0.002375 mol). Nisbah 1:1 → CuO.",
    },
  },
  {
    id: "chem-2025-k1-5",
    type: "SELECT",
    yearTag: "SPM 2025 K1 Practice • Q5",
    question: {
      en: "When propan-2-ol (C₃H₈O) undergoes dehydration, what organic product and by-product are formed?",
      ms: "Apabila propan-2-ol (C₃H₈O) mengalami tindak balas pendehidratan, apakah hasil organik dan hasil sampingan yang terbentuk?",
    },
    options: [
      { id: "a", text: { en: "Propane and hydrogen", ms: "Propana dan hidrogen" }, correct: false },
      { id: "b", text: { en: "Propene and water", ms: "Propena dan air" }, correct: true },
      { id: "c", text: { en: "Propanoic acid and water", ms: "Asid propanoik dan air" }, correct: false },
      { id: "d", text: { en: "Propyl propanoate and water", ms: "Propil propanoat dan air" }, correct: false },
    ],
    explanation: {
      en: "Dehydration of propan-2-ol removes a water molecule to form propene: C₃H₇OH → C₃H₆ + H₂O.",
      ms: "Pendehidratan propan-2-ol menyingkirkan molekul air untuk menghasilkan propena: C₃H₇OH → C₃H₆ + H₂O.",
    },
  },
  {
    id: "chem-2025-k1-6",
    type: "SELECT",
    yearTag: "SPM 2025 K1 Practice • Q6",
    question: {
      en: "Which property is shared by both the covalent N–H bond in ammonia (NH₃) and the dative bond in ammonium ion (NH₄⁺)?",
      ms: "Sifat manakah dikongsi oleh ikatan kovalen N–H dalam molekul ammonia (NH₃) dan ikatan datif dalam ion ammonium (NH₄⁺)?",
    },
    options: [
      { id: "a", text: { en: "Both involve transfer of electrons from H to N", ms: "Kedua-duanya melibatkan pemindahan elektron dari H ke N" }, correct: false },
      { id: "b", text: { en: "Both involve sharing a pair of electrons between N and H", ms: "Kedua-duanya melibatkan perkongsian sepasang elektron antara atom N dan H" }, correct: true },
      { id: "c", text: { en: "Both require an external voltage to form", ms: "Kedua-duanya memerlukan voltan luar untuk terbentuk" }, correct: false },
      { id: "d", text: { en: "Both are weak intermolecular forces", ms: "Kedua-duanya merupakan daya antara molekul yang lemah" }, correct: false },
    ],
    explanation: {
      en: "Both normal covalent bonds and dative covalent bonds involve sharing a pair of electrons between two non-metal atoms.",
      ms: "Kedua-dua ikatan kovalen biasa dan ikatan datif melibatkan perkongsian sepasang elektron antara atom.",
    },
  },
  {
    id: "chem-2025-k1-7",
    type: "SELECT",
    yearTag: "SPM 2025 K1 Practice • Q7",
    question: {
      en: "On a CO₂ volume-time graph for HCl + CaCO₃, point W is at 10 s (steepest slope), Y at 30 s (moderate slope), and Z at 110 s (flat plateau). Which point represents the highest rate of reaction?",
      ms: "Pada graf isi padu CO₂ melawan masa bagi HCl + CaCO₃, titik W pada 10 s (paling curam), Y pada 30 s, dan Z pada 110 s (mendatar). Titik manakah mempunyai kadar tindak balas tertinggi?",
    },
    options: [
      { id: "a", text: { en: "W", ms: "W" }, correct: true },
      { id: "b", text: { en: "Y", ms: "Y" }, correct: false },
      { id: "c", text: { en: "Z", ms: "Z" }, correct: false },
      { id: "d", text: { en: "All points have the same rate", ms: "Semua titik mempunyai kadar sama" }, correct: false },
    ],
    explanation: {
      en: "The gradient of the tangent to the volume-time curve equals the instantaneous rate of reaction; W has the steepest gradient.",
      ms: "Kecerunan tangen graf menunjukkan kadar tindak balas; titik W mempunyai kecerunan paling curam.",
    },
  },
  {
    id: "chem-2025-k1-8",
    type: "SELECT",
    yearTag: "SPM 2025 K1 Practice • Q8",
    question: {
      en: "Why does increasing the temperature of hydrochloric acid allow CO₂ gas to be collected faster when reacting with limestone?",
      ms: "Mengapakah peningkatan suhu asid hidroklorik membolehkan gas CO₂ dikumpul lebih cepat semasa bertindak balas dengan batu kapur?",
    },
    options: [
      { id: "a", text: { en: "It lowers the activation energy of the reaction", ms: "Ia merendahkan tenaga pengaktifan tindak balas" }, correct: false },
      { id: "b", text: { en: "Particles gain kinetic energy, collide more frequently, and more exceed activation energy", ms: "Zarah memperoleh tenaga kinetik lebih tinggi dan lebih banyak zarah mencapai tenaga pengaktifan" }, correct: true },
      { id: "c", text: { en: "It increases the number of limestone lumps", ms: "Ia menambah bilangan ketulan batu kapur" }, correct: false },
      { id: "d", text: { en: "It increases the total volume of CO₂ gas produced", ms: "Ia menambah isi padu maksimum gas CO₂ yang terhasil" }, correct: false },
    ],
    explanation: {
      en: "Higher temperature increases particle kinetic energy so more reacting particles achieve activation energy Eₐ and collide effectively more frequently (temperature does not lower Eₐ).",
      ms: "Suhu tinggi meningkatkan tenaga kinetik zarah supaya lebih banyak zarah melepasi tenaga pengaktifan dan frekuensi perlanggaran berkesan bertambah.",
    },
  },
  {
    id: "chem-2025-k1-9",
    type: "SELECT",
    yearTag: "SPM 2025 K1 Practice • Q9",
    question: {
      en: "When a copper strip is immersed in NaCl + NaOH solution, a blue precipitate forms. What is the blue precipitate and why is NaCl added?",
      ms: "Apabila jalur kuprum direndam dalam larutan NaCl + NaOH, mendakan biru terbentuk. Apakah mendakan biru itu dan mengapa NaCl ditambah?",
    },
    options: [
      { id: "a", text: { en: "Cu(OH)₂ | NaCl acts as an electrolyte", ms: "Cu(OH)₂ | NaCl bertindak sebagai elektrolit" }, correct: true },
      { id: "b", text: { en: "Fe(OH)₂ | NaCl acts as a catalyst", ms: "Fe(OH)₂ | NaCl bertindak sebagai mangkin" }, correct: false },
      { id: "c", text: { en: "CuCl₂ | NaCl supplies Cu²⁺ ions", ms: "CuCl₂ | NaCl membekalkan ion Cu²⁺" }, correct: false },
      { id: "d", text: { en: "NaOH | NaCl prevents corrosion", ms: "NaOH | NaCl menghalang kakisan" }, correct: false },
    ],
    explanation: {
      en: "Copper oxidises to Cu²⁺ ions which react with OH⁻ ions to form blue copper(II) hydroxide, Cu(OH)₂. NaCl acts as an electrolyte to increase conductivity.",
      ms: "Kuprum teroksida kepada ion Cu²⁺ membentuk mendakan biru Cu(OH)₂ bersama OH⁻; NaCl bertindak sebagai elektrolit.",
    },
  },
  {
    id: "chem-2025-k1-10",
    type: "SELECT",
    yearTag: "SPM 2025 K1 Practice • Q10",
    question: {
      en: "In a chemical cell with Metal P (in 1.0M P⁺) and a Standard Hydrogen Electrode, shiny grey deposit forms on Metal P and no gas bubbles appear at Pt. Which half-reaction occurs at the Pt electrode?",
      ms: "Dalam sel kimia Logam P (1.0M P⁺) dan Elektrod Hidrogen Piawai, enapan kelabu terbentuk pada P dan tiada gelembung gas pada Pt. Setengah persamaan manakah berlaku di elektrod Pt?",
    },
    options: [
      { id: "a", text: { en: "2H⁺ + 2e⁻ → H₂", ms: "2H⁺ + 2e⁻ → H₂" }, correct: false },
      { id: "b", text: { en: "H₂ → 2H⁺ + 2e⁻", ms: "H₂ → 2H⁺ + 2e⁻" }, correct: true },
      { id: "c", text: { en: "P⁺ + e⁻ → P", ms: "P⁺ + e⁻ → P" }, correct: false },
      { id: "d", text: { en: "P → P⁺ + e⁻", ms: "P → P⁺ + e⁻" }, correct: false },
    ],
    explanation: {
      en: "Because P⁺ is reduced at the cathode (P⁺ + e⁻ → P), hydrogen gas is oxidised at the SHE anode: H₂ → 2H⁺ + 2e⁻ (hence no H₂ bubbles evolve).",
      ms: "Ion P⁺ diturunkan di katod P, manakala gas H₂ dioksidakan di anod Pt: H₂ → 2H⁺ + 2e⁻.",
    },
  },
  {
    id: "chem-2025-k1-11",
    type: "SELECT",
    yearTag: "SPM 2025 K1 Practice • Q11",
    question: {
      en: "Calcium carbonate from egg shells reacts with Acid B to form X nitrate salt, which reacts with Al₂(SO₄)₃ to produce Al(NO₃)₃ and insoluble salt Y. What are Acid B and insoluble salt Y?",
      ms: "Kalsium karbonat dalam kulit telur bertindak balas dengan Asid B menghasilkan garam nitrat X, lalu bertindak balas dengan Al₂(SO₄)₃ membentuk Al(NO₃)₃ dan garam tak terlarutkan Y. Apakah Asid B dan garam Y?",
    },
    options: [
      { id: "a", text: { en: "Acid B: HNO₃ | Salt Y: CaSO₄", ms: "Asid B: HNO₃ | Garam Y: CaSO₄" }, correct: true },
      { id: "b", text: { en: "Acid B: H₂SO₄ | Salt Y: Ca(NO₃)₂", ms: "Asid B: H₂SO₄ | Garam Y: Ca(NO₃)₂" }, correct: false },
      { id: "c", text: { en: "Acid B: HNO₃ | Salt Y: CaCO₃", ms: "Asid B: HNO₃ | Garam Y: CaCO₃" }, correct: false },
      { id: "d", text: { en: "Acid B: HCl | Salt Y: CaCl₂", ms: "Asid B: HCl | Garam Y: CaCl₂" }, correct: false },
    ],
    explanation: {
      en: "CaCO₃ + 2HNO₃ → Ca(NO₃)₂ + CO₂ + H₂O. Then Al₂(SO₄)₃ + 3Ca(NO₃)₂ → 3CaSO₄(s) + 2Al(NO₃)₃ (CaSO₄ is an insoluble sulphate).",
      ms: "CaCO₃ bertindak balas dengan asid nitrik (HNO₃) menghasilkan Ca(NO₃)₂, yang bertindak balas dengan Al₂(SO₄)₃ menghasilkan mendakan CaSO₄.",
    },
  },
  {
    id: "chem-2025-k1-12",
    type: "SELECT",
    yearTag: "SPM 2025 K1 Practice • Q12",
    question: {
      en: "Which reagent distinguishes between Pb²⁺ and Al³⁺ ions in aqueous solution after both give a white precipitate soluble in excess NaOH and insoluble in excess NH₃?",
      ms: "Reagen manakah membezakan ion Pb²⁺ dan Al³⁺ selepas kedua-duanya memberi mendakan putih larut dalam NaOH berlebihan dan tak larut dalam NH₃ berlebihan?",
    },
    options: [
      { id: "a", text: { en: "Potassium iodide (KI) solution", ms: "Larutan kalium iodida (KI)" }, correct: true },
      { id: "b", text: { en: "Sodium nitrate (NaNO₃) solution", ms: "Larutan natrium nitrat (NaNO₃)" }, correct: false },
      { id: "c", text: { en: "Litmus paper", ms: "Kertas litmus" }, correct: false },
      { id: "d", text: { en: "Distilled water", ms: "Air suling" }, correct: false },
    ],
    explanation: {
      en: "Adding KI solution forms a bright yellow precipitate of PbI₂ if Pb²⁺ is present, whereas Al³⁺ gives no yellow precipitate.",
      ms: "Larutan KI membentuk mendakan kuning PbI₂ dengan ion Pb²⁺ tetapi tiada mendakan kuning dengan ion Al³⁺.",
    },
  },
  {
    id: "chem-2025-k1-13",
    type: "SELECT",
    yearTag: "SPM 2025 K1 Practice • Q13",
    question: {
      en: "Ethene reacts with steam to form ethanol, and also polymerises to form polyethene. What is the reaction with steam called, and what is the functional group of ethene?",
      ms: "Etena bertindak balas dengan stim menghasilkan etanol dan mempolimer menjadi polietena. Apakah nama tindak balas dengan stim dan kumpulan berfungsi etena?",
    },
    options: [
      { id: "a", text: { en: "Hydration | Carbon-carbon double bond (C=C)", ms: "Penghidratan | Ikatan ganda dua karbon-karbon (C=C)" }, correct: true },
      { id: "b", text: { en: "Hydrogenation | Hydroxyl group (–OH)", ms: "Penghidrogenan | Kumpulan hidroksil (–OH)" }, correct: false },
      { id: "c", text: { en: "Dehydration | Carbon-carbon double bond (C=C)", ms: "Pendehidratan | Ikatan ganda dua (C=C)" }, correct: false },
      { id: "d", text: { en: "Esterification | Carboxyl group (–COOH)", ms: "Pengesteran | Kumpulan karboksil (–COOH)" }, correct: false },
    ],
    explanation: {
      en: "Ethene + steam → ethanol is hydration, and the functional group of alkenes (ethene) is the C=C double bond.",
      ms: "Etena + stim → etanol ialah penghidratan, dan kumpulan berfungsi etena ialah ikatan ganda dua C=C.",
    },
  },
  {
    id: "chem-2025-k1-14",
    type: "SELECT",
    yearTag: "SPM 2025 K1 Practice • Q14",
    question: {
      en: "Which structural difference correctly contrasts ethene (C₂H₄) and ethanol (C₂H₅OH)?",
      ms: "Perbezaan struktur manakah membezakan etena (C₂H₄) dan etanol (C₂H₅OH) dengan betul?",
    },
    options: [
      { id: "a", text: { en: "Ethene has a C=C double bond and no oxygen atom; ethanol has single C–C bonds and an –OH group", ms: "Etena mempunyai ikatan ganda dua C=C tanpa oksigen; etanol mempunyai ikatan tunggal C–C dan kumpulan –OH" }, correct: true },
      { id: "b", text: { en: "Ethene has 3 carbon atoms; ethanol has 2 carbon atoms", ms: "Etena mempunyai 3 atom karbon; etanol mempunyai 2 atom karbon" }, correct: false },
      { id: "c", text: { en: "Ethene is a non-hydrocarbon; ethanol is an unsaturated hydrocarbon", ms: "Etena ialah bukan hidrokarbon; etanol ialah hidrokarbon tak tepu" }, correct: false },
      { id: "d", text: { en: "Both contain the –COOH functional group", ms: "Kedua-duanya mengandungi kumpulan berfungsi –COOH" }, correct: false },
    ],
    explanation: {
      en: "Both have 2 carbons, but ethene is an unsaturated hydrocarbon (C=C double bond, 4 H), whereas ethanol is an alcohol with only C–C single bonds and an –OH group.",
      ms: "Etena mempunyai ikatan C=C dan merupakan hidrokarbon; etanol mempunyai ikatan tunggal C–C dan kumpulan hidroksil –OH.",
    },
  },
  {
    id: "chem-2025-k1-15",
    type: "KBAT",
    yearTag: "SPM 2025 K1 Practice • Q15",
    question: {
      en: "In a titration of 20 cm³ of 1.0 mol dm⁻³ KOH with HCl, the temperature reaches its maximum at 20 cm³ of HCl added. Using MₐVₐ / M_bV_b = a/b, what is the concentration of HCl?",
      ms: "Dalam pentitratan 20 cm³ KOH 1.0 mol dm⁻³ dengan HCl, suhu maksimum dicapai pada 20 cm³ HCl. Menggunakan MₐVₐ / M_bV_b = a/b, apakah kepekatan HCl?",
    },
    options: [
      { id: "a", text: { en: "0.5 mol dm⁻³", ms: "0.5 mol dm⁻³" }, correct: false },
      { id: "b", text: { en: "1.0 mol dm⁻³", ms: "1.0 mol dm⁻³" }, correct: true },
      { id: "c", text: { en: "1.5 mol dm⁻³", ms: "1.5 mol dm⁻³" }, correct: false },
      { id: "d", text: { en: "2.0 mol dm⁻³", ms: "2.0 mol dm⁻³" }, correct: false },
    ],
    explanation: {
      en: "HCl + KOH → KCl + H₂O (a/b = 1/1). (Mₐ × 20) / (1.0 × 20) = 1/1 → Mₐ = 1.0 mol dm⁻³.",
      ms: "(Mₐ × 20) / (1.0 × 20) = 1/1 → Mₐ = 1.0 mol dm⁻³.",
    },
  },
  {
    id: "chem-2025-k1-16",
    type: "SELECT",
    yearTag: "SPM 2025 K1 Practice • Q16",
    question: {
      en: "For the neutralisation graph of HCl + KOH peaking at 34°C from an initial 28°C, what can be deduced about the reaction?",
      ms: "Bagi graf peneutralan HCl + KOH yang memuncak pada 34°C daripada suhu awal 28°C, apakah yang dapat disimpulkan?",
    },
    options: [
      { id: "a", text: { en: "Endothermic; reactants have higher energy than products", ms: "Endotermik; bahan tindak balas berjumlah tenaga lebih tinggi daripada hasil" }, correct: false },
      { id: "b", text: { en: "Exothermic; total energy content of reactants is higher than products", ms: "Eksotermik; jumlah kandungan tenaga bahan tindak balas lebih tinggi daripada hasil" }, correct: true },
      { id: "c", text: { en: "Exothermic; total energy content of products is higher than reactants", ms: "Eksotermik; jumlah kandungan tenaga hasil lebih tinggi daripada bahan" }, correct: false },
      { id: "d", text: { en: "Endothermic; temperature of surroundings increases", ms: "Endotermik; suhu persekitaran meningkat" }, correct: false },
    ],
    explanation: {
      en: "Temperature rises (28°C → 34°C), meaning heat is released (exothermic) and the total energy content of reactants is higher than that of products.",
      ms: "Kenaikan suhu menunjukkan tindak balas eksotermik di mana jumlah kandungan tenaga bahan lebih tinggi daripada hasil tindak balas.",
    },
  },
  {
    id: "chem-2025-k1-17",
    type: "SELECT",
    yearTag: "SPM 2025 K1 Practice • Q17",
    question: {
      en: "In an experiment studying the relationship between hydroxide ion concentration [OH⁻] and pH of aqueous NaOH, what is the expected relationship?",
      ms: "Dalam eksperimen mengkaji hubungan antara kepekatan ion hidroksida [OH⁻] dan nilai pH larutan NaOH, apakah hubungan yang dijangkakan?",
    },
    options: [
      { id: "a", text: { en: "As [OH⁻] increases, pH decreases", ms: "Apabila [OH⁻] bertambah, nilai pH berkurang" }, correct: false },
      { id: "b", text: { en: "As [OH⁻] increases, pH increases", ms: "Apabila [OH⁻] bertambah, nilai pH bertambah" }, correct: true },
      { id: "c", text: { en: "pH remains constant at 7 regardless of [OH⁻]", ms: "Nilai pH kekal 7 tanpa mengira [OH⁻]" }, correct: false },
      { id: "d", text: { en: "pH is always equal to pOH", ms: "pH sentiasa sama dengan pOH" }, correct: false },
    ],
    explanation: {
      en: "Higher [OH⁻] makes the solution more alkaline, lowering pOH and increasing pH (pH = 14 − pOH).",
      ms: "Kepekatan ion OH⁻ yang lebih tinggi menjadikan larutan lebih beralkali, maka nilai pH semakin meningkat.",
    },
  },
  {
    id: "chem-2025-k1-18",
    type: "SELECT",
    yearTag: "SPM 2025 K1 Practice • Q18",
    question: {
      en: "Why are polymer chains in vulcanised rubber more elastic after being stretched than those in unvulcanised rubber?",
      ms: "Mengapakah getah tervulkan lebih kenyal selepas diregangkan berbanding getah tak tervulkan?",
    },
    options: [
      { id: "a", text: { en: "Sulphur cross-links prevent chains from sliding permanently and pull them back into original position", ms: "Rangkai silang sulfur menghalang rantai tergelincir dan menariknya kembali ke kedudukan asal" }, correct: true },
      { id: "b", text: { en: "Vulcanised rubber has longer carbon chains with no cross-links", ms: "Getah tervulkan mempunyai rantai karbon lebih panjang tanpa rangkai silang" }, correct: false },
      { id: "c", text: { en: "Unvulcanised rubber has stronger covalent cross-links", ms: "Getah tak tervulkan mempunyai rangkai silang kovalen lebih kuat" }, correct: false },
      { id: "d", text: { en: "Sulphur evaporates when stretched", ms: "Sulfur tersejat apabila diregangkan" }, correct: false },
    ],
    explanation: {
      en: "Sulphur cross-links (–S–S–) anchor the polyisoprene chains together so they return to their original arrangement once the stretching force is removed.",
      ms: "Rangkai silang sulfur mengikat rantai polimer supaya kembali ke susunan asal apabila daya regangan dilepaskan.",
    },
  },
];

export const CHEMISTRY_2025_K2_SECTIONS: Paper2SectionQuestion[] = [
  {
    id: "chem-2025-k2-q1",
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
    id: "chem-2025-k2-q2",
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
    id: "chem-2025-k2-q3",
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
    id: "chem-2025-k2-q4",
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
    id: "chem-2025-k2-q5",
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
    id: "chem-2025-k2-q6",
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
    id: "chem-2025-k2-q7",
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
    id: "chem-2025-k2-q8",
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
    id: "chem-2025-k2-q9",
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
      { label: "9(c)", prompt: { en: "Describe observations and identify possible cations for Steps I (+NaOH), II (+NH₃), and III (+KI) in Diagram 8.2.", ms: "Huraikan pemerhatian dan kenal pasti kation bagi Langkah I (+NaOH), II (+NH₃), dan III (+KI)." }, answer: { en: "Step I: White ppt soluble in excess NaOH → Al³⁺, Zn²⁺, or Pb²⁺ present.\nStep II: White ppt insoluble in excess NH₃ → Al³⁺ or Pb²⁺ present.\nLangkah/Step III: No yellow ppt formed → confirms Al³⁺ (rules out Pb²⁺).", ms: "Langkah I: Mendakan putih larut dalam NaOH berlebihan (Al³⁺, Zn²⁺, Pb²⁺).\nLangkah II: Mendakan putih tak larut dalam NH₃ berlebihan (Al³⁺, Pb²⁺).\nLangkah III: Tiada mendakan kuning (mengesahkan ion Al³⁺)." }, marks: 8 },
    ],
  },
  {
    id: "chem-2025-k2-q10",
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
    id: "chem-2025-k2-q11",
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

export function getChemistry2025K2QuizItems(): QuizItem[] {
  return [
    {
      id: "chem-2025-k2-draw-polyethene",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2025 K2 • Q10(a)(ii) Drawing [2m]",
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
      id: "chem-2025-k2-typed-q1-q4",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2025 K2 • Q1–Q4 [23m]",
      question: {
        en: "Paper 2 Typed Answer (Q1–Q4): State chlorine's group and physical state, write soap Y formula (from CH₃(CH₂)₁₀COOH + NaOH), name the glass with PbO that disperses white light, and write the CuO + H₂ reduction equation.",
        ms: "Jawapan Bertulis Kertas 2 (S1–S4): Nyatakan kumpulan dan keadaan fizik klorin, formula sabun Y, nama kaca mengandungi PbO, serta persamaan penurunan CuO + H₂.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["17", "gas", "ch3(ch2)10coona", "lead crystal", "kaca plumbum", "cuo + h2"],
      sampleAnswer: {
        en: "Group 17, gas. Soap Y = CH₃(CH₂)₁₀COONa. Lead crystal glass (contains PbO). Reduction: CuO + H₂ → Cu + H₂O.",
        ms: "Kumpulan 17, gas. Sabun Y = CH₃(CH₂)₁₀COONa. Kaca plumbum (mengandungi PbO). Penurunan: CuO + H₂ → Cu + H₂O.",
      },
      explanation: {
        en: "Skema Q1–Q4: Group 17 / gas; CH₃(CH₂)₁₀COONa; lead crystal glass; CuO + H₂ → Cu + H₂O.",
        ms: "Skema S1–S4: Kumpulan 17 / gas; CH₃(CH₂)₁₀COONa; kaca plumbum; CuO + H₂ → Cu + H₂O.",
      },
    },
    {
      id: "chem-2025-k2-typed-q5-q7",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2025 K2 • Q5–Q7 [27m]",
      question: {
        en: "Paper 2 Typed Answer (Q5–Q7): Write the dehydration equation for propan-2-ol (C₃H₇OH), state the functional group, compare bonds Q (NH₃) and R (NH₄⁺), and write the CaCO₃ + HCl equation.",
        ms: "Jawapan Bertulis Kertas 2 (S5–S7): Tulis persamaan pendehidratan propan-2-ol, nyatakan kumpulan berfungsinya, bandingkan ikatan Q dan R, serta tulis persamaan CaCO₃ + HCl.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["hydroxyl", "hidroksil", "c3h6", "dative", "datif", "caco3 + 2hcl"],
      sampleAnswer: {
        en: "Hydroxyl group (–OH); C₃H₇OH → C₃H₆ + H₂O. Bond Q is a single covalent bond (1 electron each from N and H) while Bond R is a dative bond (lone pair from N only). CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O.",
        ms: "Kumpulan hidroksil (–OH); C₃H₇OH → C₃H₆ + H₂O. Ikatan Q ialah ikatan kovalen tunggal manakala R ialah ikatan datif. CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O.",
      },
      explanation: {
        en: "Skema Q5–Q7: –OH & propene + water; single covalent vs dative bond; CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O.",
        ms: "Skema S5–S7: –OH & propena; ikatan kovalen vs datif; CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O.",
      },
    },
    {
      id: "chem-2025-k2-typed-q8-q9",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2025 K2 • Q8 & Q9 [30m]",
      question: {
        en: "Paper 2 Typed Answer (Q8–Q9): Explain why green Fe(OH)₂ and blue Cu(OH)₂ form in Diagram 7.1, identify W sulphate salt and X nitrate salt in Diagram 8.1, and write the balanced equation for Reaction I.",
        ms: "Jawapan Bertulis Kertas 2 (S8–S9): Terangkan pembentukan mendakan hijau dan biru dalam Rajah 7.1, kenal pasti garam sulfat W dan garam nitrat X, serta tulis persamaan seimbang Tindak balas I.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["fe2+", "cu2+", "aluminium sulphate", "aluminium sulfat", "calcium nitrate", "kalsium nitrat", "caso4"],
      sampleAnswer: {
        en: "Fe oxidises to Fe²⁺ forming green Fe(OH)₂; Cu oxidises to Cu²⁺ forming blue Cu(OH)₂. W = Aluminium sulphate, Al₂(SO₄)₃; X = Calcium nitrate, Ca(NO₃)₂. Equation: Al₂(SO₄)₃ + 3Ca(NO₃)₂ → 3CaSO₄ + 2Al(NO₃)₃.",
        ms: "Fe teroksida kepada Fe²⁺ membentuk Fe(OH)₂ hijau; Cu kepada Cu²⁺ membentuk Cu(OH)₂ biru. W = Al₂(SO₄)₃; X = Ca(NO₃)₂. Persamaan: Al₂(SO₄)₃ + 3Ca(NO₃)₂ → 3CaSO₄ + 2Al(NO₃)₃.",
      },
      explanation: {
        en: "Skema Q8–Q9: Fe²⁺/Cu²⁺ hydroxides; Al₂(SO₄)₃ + 3Ca(NO₃)₂ → 3CaSO₄ + 2Al(NO₃)₃.",
        ms: "Skema S8–S9: Fe²⁺/Cu²⁺; Al₂(SO₄)₃ + 3Ca(NO₃)₂ → 3CaSO₄ + 2Al(NO₃)₃.",
      },
    },
    {
      id: "chem-2025-k2-typed-q10-q11",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2025 K2 • Q10 & Q11 [40m]",
      question: {
        en: "Paper 2 Typed Answer (Q10–Q11): Explain why vulcanised rubber is less easily oxidised and more elastic, calculate HCl concentration from 20 cm³ 1.0M KOH neutralised by 20 cm³ HCl, and state the expected relationship between [OH⁻] and pH.",
        ms: "Jawapan Bertulis Kertas 2 (S10–S11): Terangkan sifat getah tervulkan, hitung kepekatan HCl (20 cm³ HCl meneutralkan 20 cm³ KOH 1.0M), dan nyatakan hubungan antara [OH⁻] dan nilai pH.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["cross-link", "rangkai silang", "sulphur", "sulfur", "1.0", "increases", "bertambah", "meningkat"],
      sampleAnswer: {
        en: "Vulcanised rubber has sulphur cross-links across C=C double bonds (fewer C=C bonds → less easily oxidised; cross-links pull chains back → more elastic). [HCl] = 1.0 mol dm⁻³. As [OH⁻] increases, pH increases.",
        ms: "Getah tervulkan mempunyai rangkai silang sulfur pada ikatan C=C (kurang teroksida dan lebih kenyal). Kepekatan HCl = 1.0 mol dm⁻³. Apabila [OH⁻] bertambah, nilai pH bertambah.",
      },
      explanation: {
        en: "Skema Q10–Q11: Sulphur cross-links; 1.0 mol dm⁻³ HCl; higher [OH⁻] → higher pH.",
        ms: "Skema S10–S11: Rangkai silang sulfur; 1.0 mol dm⁻³ HCl; [OH⁻] bertambah → pH bertambah.",
      },
    },
  ];
}
