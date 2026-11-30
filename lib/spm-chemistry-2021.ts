import type { QuizItem } from "@/components/spm-quiz-runner";

import type { SpmQuestion } from "./spm-data";
import type { Paper2SectionQuestion } from "./spm-physics-2024";

export const CHEMISTRY_2021_K1_QUESTIONS: SpmQuestion[] = [
  {
    id: "chem-2021-k1-1",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q1",
    question: {
      en: "Diagram 1 shows the standard representation of atom Z as ¹¹₅Z. Which atomic structure is correct for atom Z?",
      ms: "Rajah 1 menunjukkan perwakilan piawai bagi atom Z iaitu ¹¹₅Z. Antara berikut, rajah manakah yang menunjukkan struktur atom yang betul bagi atom itu?",
    },
    options: [
      { id: "a", text: { en: "Nucleus labelled Z; 2 inner electrons, 3 outer electrons", ms: "Nukleus berlabel Z; 2 elektron dalam, 3 elektron luar" }, correct: false },
      { id: "b", text: { en: "Nucleus labelled Z; 2 inner electrons, 4 outer electrons", ms: "Nukleus berlabel Z; 2 elektron dalam, 4 elektron luar" }, correct: false },
      { id: "c", text: { en: "Nucleus with 5p 6n; 2 inner electrons, 3 outer electrons", ms: "Nukleus mengandungi 5p 6n; 2 elektron dalam, 3 elektron luar" }, correct: true },
      { id: "d", text: { en: "Nucleus with 5p 6n; 2 inner electrons, 4 outer electrons", ms: "Nukleus mengandungi 5p 6n; 2 elektron dalam, 4 elektron luar" }, correct: false },
    ],
    explanation: {
      en: "Proton number = 5 (5 protons, 5 electrons arranged 2.3). Number of neutrons = 11 − 5 = 6. Thus the nucleus has 5p 6n with shells 2.3.",
      ms: "Nombor proton = 5 (5 proton, 5 elektron bersusunan 2.3). Bilangan neutron = 11 − 5 = 6. Maka nukleus mempunyai 5p 6n dengan petala 2.3.",
    },
  },
  {
    id: "chem-2021-k1-2",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q2",
    question: {
      en: "Which of the following atomic models was presented by Rutherford?",
      ms: "Antara yang berikut, model atom yang manakah dikemukakan oleh Rutherford?",
    },
    options: [
      { id: "a", text: { en: "Positively charged sphere with electrons embedded inside (no nucleus)", ms: "Sfera bercas positif dengan elektron bertaburan di dalamnya (tiada nukleus)" }, correct: false },
      { id: "b", text: { en: "Small dense central nucleus containing protons, with electrons moving outside in empty space", ms: "Nukleus kecil di tengah mengandungi proton, dengan elektron bergerak di ruang luar nukleus" }, correct: true },
      { id: "c", text: { en: "Central proton nucleus with electrons orbiting in fixed circular shells", ms: "Nukleus proton di tengah dengan elektron mengorbit dalam petala bulat tetap" }, correct: false },
      { id: "d", text: { en: "Central nucleus containing protons and neutrons with electrons orbiting in fixed shells", ms: "Nukleus mengandungi proton dan neutron dengan elektron mengorbit dalam petala tetap" }, correct: false },
    ],
    explanation: {
      en: "Rutherford's model discovered the positively charged nucleus (protons) at the centre with electrons moving around it; Bohr later introduced fixed shells and Chadwick discovered neutrons.",
      ms: "Model Rutherford mempunyai nukleus bercas positif (proton) di tengah dan elektron bergerak di luar nukleus; Bohr memperkenalkan petala dan Chadwick menemui neutron.",
    },
  },
  {
    id: "chem-2021-k1-3",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q3",
    question: {
      en: "A Water Department officer found an underground water pipe leakage using a detector. What radioactive substance is in the detector?",
      ms: "Pegawai Jabatan Air mendapati terdapat kebocoran paip air bawah tanah menggunakan alat pengesan. Apakah bahan dalam alat pengesan itu?",
    },
    options: [
      { id: "a", text: { en: "Carbon-14", ms: "Karbon-14" }, correct: false },
      { id: "b", text: { en: "Cobalt-60", ms: "Kobalt-60" }, correct: false },
      { id: "c", text: { en: "Phosphorus-32", ms: "Fosforus-32" }, correct: false },
      { id: "d", text: { en: "Sodium-24", ms: "Natrium-24" }, correct: true },
    ],
    explanation: {
      en: "Sodium-24 (Na-24) emits gamma rays with a short half-life and is used as a tracer to detect leaks in underground pipes.",
      ms: "Natrium-24 memancarkan sinar gama dengan separuh hayat yang pendek dan digunakan untuk mengesan kebocoran paip bawah tanah.",
    },
  },
  {
    id: "chem-2021-k1-4",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q4",
    question: {
      en: "Which of the following substances equal 1 mol? [Nₐ = 6.02 × 10²³ mol⁻¹; Na = 23, Cl = 35.5; Molar volume at room conditions = 24 dm³ mol⁻¹]\nI. Zinc chloride has 6.02 × 10²⁴ formula units\nII. Sodium chloride has mass of 58.5 g\nIII. Volume of carbon dioxide gas at room conditions is 2400 cm³\nIV. Iron has 6.02 × 10²³ atoms",
      ms: "Antara yang berikut, bahan manakah yang bersamaan dengan 1 mol?\nI. Zink klorida mengandungi 6.02 × 10²⁴ formula unit\nII. Natrium klorida mempunyai jisim 58.5 g\nIII. Isi padu gas karbon dioksida pada keadaan bilik ialah 2400 cm³\nIV. Ferum mengandungi 6.02 × 10²³ atom",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and III", ms: "I dan III" }, correct: false },
      { id: "c", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
      { id: "d", text: { en: "II and IV", ms: "II dan IV" }, correct: true },
    ],
    explanation: {
      en: "II: n(NaCl) = 58.5 / (23 + 35.5) = 1 mol. IV: 6.02 × 10²³ atoms = 1 mol. (I is 10 mol; III is 2.4 / 24 = 0.1 mol).",
      ms: "II: mol NaCl = 58.5 / 58.5 = 1 mol. IV: 6.02 × 10²³ atom = 1 mol. (I ialah 10 mol; III ialah 0.1 mol).",
    },
  },
  {
    id: "chem-2021-k1-5",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q5",
    question: {
      en: "Diagram 2 shows magnesium heated in a crucible to determine its empirical formula. Which metal uses the same method to determine its empirical formula?",
      ms: "Rajah 2 menunjukkan magnesium dipanaskan di dalam mangkuk pijar untuk menentukan formula empirik. Logam manakah menggunakan kaedah yang sama?",
    },
    options: [
      { id: "a", text: { en: "Tin", ms: "Stanum" }, correct: false },
      { id: "b", text: { en: "Iron", ms: "Ferum" }, correct: false },
      { id: "c", text: { en: "Zinc", ms: "Zink" }, correct: true },
      { id: "d", text: { en: "Copper", ms: "Kuprum" }, correct: false },
    ],
    explanation: {
      en: "The crucible combustion method is used for reactive metals above hydrogen (such as Mg, Al, Zn). Less reactive metals (Cu, Pb, Fe, Sn) use reduction of their oxides by hydrogen gas.",
      ms: "Kaedah pemanasan dalam mangkuk pijar sesuai untuk logam reaktif seperti magnesium, aluminium dan zink.",
    },
  },
  {
    id: "chem-2021-k1-6",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q6",
    question: {
      en: "Table 1 shows two elements in Group 18: X (proton number 2) and Y (proton number 18). Which statement is correct about X and Y?",
      ms: "Jadual 1 menunjukkan dua unsur Kumpulan 18: X (nombor proton 2) dan Y (nombor proton 18). Pernyataan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "Atomic size of Y is smaller than X", ms: "Saiz atom Y lebih kecil daripada X" }, correct: false },
      { id: "b", text: { en: "Melting point of Y is higher than X", ms: "Takat lebur Y lebih tinggi daripada X" }, correct: true },
      { id: "c", text: { en: "Forces of attraction between atoms X are stronger than Y", ms: "Daya tarikan antara atom X lebih kuat daripada Y" }, correct: false },
      { id: "d", text: { en: "Number of shells filled with electrons of X is more than Y", ms: "Bilangan petala berisi elektron bagi X lebih banyak daripada Y" }, correct: false },
    ],
    explanation: {
      en: "Going down Group 18 from X (He, 2) to Y (Ar, 18), atomic size increases and van der Waals attraction forces become stronger, so Y has a higher melting point.",
      ms: "Menuruni Kumpulan 18 dari X ke Y, saiz atom dan daya tarikan antara atom bertambah, menyebabkan takat lebur Y lebih tinggi.",
    },
  },
  {
    id: "chem-2021-k1-7",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q7",
    question: {
      en: "Diagram 3 shows the formulae of two complex ions of element Y: [Y(CN)₆]³⁻ and [Y(CN)₆]⁴⁻. Which metal is element Y?",
      ms: "Rajah 3 menunjukkan formula dua ion bagi unsur Y: [Y(CN)₆]³⁻ dan [Y(CN)₆]⁴⁻. Antara berikut, logam manakah ialah unsur Y?",
    },
    options: [
      { id: "a", text: { en: "Iron", ms: "Ferum" }, correct: true },
      { id: "b", text: { en: "Zinc", ms: "Zink" }, correct: false },
      { id: "c", text: { en: "Calcium", ms: "Kalsium" }, correct: false },
      { id: "d", text: { en: "Aluminium", ms: "Aluminium" }, correct: false },
    ],
    explanation: {
      en: "Y exhibits variable oxidation numbers (+3 and +2) and forms complex ions — special characteristics of a transition element such as iron (Fe).",
      ms: "Y menunjukkan nombor pengoksidaan berbeza (+3 dan +2) serta membentuk ion kompleks — ciri istimewa unsur peralihan iaitu ferum (Fe).",
    },
  },
  {
    id: "chem-2021-k1-8",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q8",
    question: {
      en: "Atom P is in Group 14 and atom Q is in Group 17 of the Periodic Table. What type of chemical bond will be formed between P and Q?",
      ms: "Atom P berada dalam Kumpulan 14 dan atom Q dalam Kumpulan 17 Jadual Berkala Unsur. Apakah jenis ikatan kimia antara atom P dan atom Q?",
    },
    options: [
      { id: "a", text: { en: "Ionic", ms: "Ion" }, correct: false },
      { id: "b", text: { en: "Metallic", ms: "Logam" }, correct: false },
      { id: "c", text: { en: "Dative", ms: "Datif" }, correct: false },
      { id: "d", text: { en: "Covalent", ms: "Kovalen" }, correct: true },
    ],
    explanation: {
      en: "Both Group 14 and Group 17 elements (e.g. C and Cl) are non-metals that share valence electrons to form covalent bonds.",
      ms: "Kedua-dua unsur Kumpulan 14 dan 17 ialah bukan logam yang berkongsi elektron valens untuk membentuk ikatan kovalen.",
    },
  },
  {
    id: "chem-2021-k1-9",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q9",
    question: {
      en: "Magnesium oxide cannot conduct electricity in solid state but conducts in molten state. Magnesium conducts electricity in solid and molten states. Which explanation is correct?",
      ms: "Magnesium oksida tidak mengalirkan arus elektrik dalam keadaan pepejal tetapi mengalirkan arus dalam keadaan leburan. Magnesium mengalirkan arus dalam kedua-dua keadaan. Penerangan manakah betul?",
    },
    options: [
      { id: "a", text: { en: "Magnesium: Made of atoms | MgO: Made of ions", ms: "Magnesium: Terdiri daripada atom | MgO: Terdiri daripada ion" }, correct: false },
      { id: "b", text: { en: "Magnesium: Contains delocalised electrons in solid state | MgO: Contains freely moving ions in molten state", ms: "Magnesium: Mengandungi elektron dinyahsetempat dalam pepejal | MgO: Mengandungi ion bebas bergerak dalam leburan" }, correct: true },
      { id: "c", text: { en: "Magnesium: Held by strong metallic bond | MgO: Held by strong electrostatic force", ms: "Magnesium: Ikatan logam kuat | MgO: Daya elektrostatik kuat" }, correct: false },
      { id: "d", text: { en: "Magnesium: Has strong lattice structure | MgO: Has weak lattice structure", ms: "Magnesium: Kekisi kuat | MgO: Kekisi lemah" }, correct: false },
    ],
    explanation: {
      en: "Electrical conductivity requires mobile charge carriers: delocalised electrons in solid/molten metals (Mg), and freely moving ions in molten ionic compounds (MgO).",
      ms: "Kekonduksian elektrik memerlukan pembawa cas bebas: elektron dinyahsetempat bagi magnesium dan ion bebas bergerak dalam leburan magnesium oksida.",
    },
  },
  {
    id: "chem-2021-k1-10",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q10",
    question: {
      en: "Diagram 6 shows the formation of a bond between NH₃ and BF₃ (nitrogen donates a lone pair to boron). Which statement is correct about the bond?",
      ms: "Rajah 6 menunjukkan pembentukan ikatan antara NH₃ dan BF₃ (N menyumbang pasangan elektron bebas kepada B). Pernyataan manakah yang betul tentang ikatan itu?",
    },
    options: [
      { id: "a", text: { en: "Transfer of electrons between metal and non-metal atoms", ms: "Pemindahan elektron antara atom logam dengan bukan logam" }, correct: false },
      { id: "b", text: { en: "Sharing of electrons between non-metal atoms that come from one atom only", ms: "Perkongsian elektron antara atom-atom bukan logam yang berasal daripada satu atom sahaja" }, correct: true },
      { id: "c", text: { en: "Force of attraction between hydrogen and an electronegative atom in another molecule", ms: "Daya tarikan antara atom hidrogen dengan atom lebih elektronegatif dalam molekul lain" }, correct: false },
      { id: "d", text: { en: "Electrostatic force between sea of electrons and positive metal ions", ms: "Daya elektrostatik antara lautan elektron dan ion logam positif" }, correct: false },
    ],
    explanation: {
      en: "The bond formed between NH₃ and BF₃ is a dative (coordinate) covalent bond where both shared electrons originate from the nitrogen atom.",
      ms: "Ikatan antara NH₃ dan BF₃ ialah ikatan datif di mana sepasang elektron dikongsi berasal daripada satu atom sahaja (atom N).",
    },
  },
  {
    id: "chem-2021-k1-11",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q11",
    question: {
      en: "Diagram 7 shows the ionisation of ammonia (NH₃) in water, showing mostly un-ionised NH₃ molecules alongside a few NH₄⁺ and OH⁻ ions. Which statement is correct about the substance?",
      ms: "Rajah 7 menunjukkan pengionan ammonia (NH₃) dalam air yang mengandungi molekul NH₃ serta sedikit ion NH₄⁺ dan OH⁻. Pernyataan manakah betul?",
    },
    options: [
      { id: "a", text: { en: "pH value is less than 7", ms: "Nilai pH kurang daripada 7" }, correct: false },
      { id: "b", text: { en: "Complete ionisation in water", ms: "Pengionan lengkap dalam air" }, correct: false },
      { id: "c", text: { en: "Low concentration of hydroxide ions", ms: "Kepekatan ion hidroksida yang rendah" }, correct: true },
      { id: "d", text: { en: "High number of moles of hydrogen ions", ms: "Bilangan mol ion hidrogen yang tinggi" }, correct: false },
    ],
    explanation: {
      en: "Ammonia is a weak alkali that partially ionises in water, resulting in a low concentration of OH⁻ ions.",
      ms: "Ammonia ialah alkali lemah yang mengion separa dalam air, menghasilkan kepekatan ion OH⁻ yang rendah.",
    },
  },
  {
    id: "chem-2021-k1-12",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q12",
    question: {
      en: "Diagram 8 shows substance X dissolving in nitric acid to form a colourless solution, but remaining undissolved in sodium hydroxide solution. What is substance X?",
      ms: "Rajah 8 menunjukkan bahan X larut dalam asid nitrik membentuk larutan tidak berwarna, tetapi tidak larut dalam larutan natrium hidroksida. Apakah bahan X?",
    },
    options: [
      { id: "a", text: { en: "MgO", ms: "MgO" }, correct: true },
      { id: "b", text: { en: "Al₂O₃", ms: "Al₂O₃" }, correct: false },
      { id: "c", text: { en: "Cl₂O₇", ms: "Cl₂O₇" }, correct: false },
      { id: "d", text: { en: "P₄O₁₀", ms: "P₄O₁₀" }, correct: false },
    ],
    explanation: {
      en: "Substance X reacts only with acid and not with alkali, so it is a basic oxide (MgO). Al₂O₃ is amphoteric (reacts with both); Cl₂O₇ and P₄O₁₀ are acidic.",
      ms: "Bahan X hanya bertindak balas dengan asid dan tidak dengan alkali, maka ia oksida bes iaitu MgO.",
    },
  },
  {
    id: "chem-2021-k1-13",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q13",
    question: {
      en: "Diagram 9 shows Pb(NO₃)₂ solution added to ZnSO₄ solution to produce insoluble salt R. Which salt solution can replace Pb(NO₃)₂ to produce a salt with the same solubility as R?",
      ms: "Rajah 9 menunjukkan larutan Pb(NO₃)₂ ditambah kepada larutan ZnSO₄ menghasilkan garam tak terlarutkan R. Larutan garam manakah boleh menggantikan Pb(NO₃)₂?",
    },
    options: [
      { id: "a", text: { en: "Cu(NO₃)₂", ms: "Cu(NO₃)₂" }, correct: false },
      { id: "b", text: { en: "Ca(NO₃)₂", ms: "Ca(NO₃)₂" }, correct: true },
      { id: "c", text: { en: "Fe(NO₃)₂", ms: "Fe(NO₃)₂" }, correct: false },
      { id: "d", text: { en: "Mg(NO₃)₂", ms: "Mg(NO₃)₂" }, correct: false },
    ],
    explanation: {
      en: "Salt R is PbSO₄ (an insoluble sulphate). The three insoluble sulphates are PbSO₄, BaSO₄, and CaSO₄. Thus Ca(NO₃)₂ forms insoluble CaSO₄.",
      ms: "Garam R ialah PbSO₄ (garam sulfat tak terlarutkan). Antara garam sulfat tak terlarutkan ialah PbSO₄, BaSO₄ dan CaSO₄, maka guna Ca(NO₃)₂.",
    },
  },
  {
    id: "chem-2021-k1-14",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q14",
    question: {
      en: "Diagram 10 shows 5 g solid CaCO₃ + 50 cm³ of 1.0 mol dm⁻³ HNO₃ in Set P (large lumps, smaller balloon) and Set Q (small pieces, bigger balloon) after a few minutes. Which statement explains the observation?",
      ms: "Rajah 10 menunjukkan belon dalam set Q lebih besar berbanding set P apabila 5 g CaCO₃ bertindak balas dengan 50 cm³ HNO₃ 1.0 mol dm⁻³. Mengapa?",
    },
    options: [
      { id: "a", text: { en: "Reacting particles in set P move faster", ms: "Zarah bahan tindak balas dalam set P bergerak lebih cepat" }, correct: false },
      { id: "b", text: { en: "More particles of calcium carbonate are present in set Q", ms: "Lebih banyak zarah kalsium karbonat hadir dalam set Q" }, correct: false },
      { id: "c", text: { en: "Total surface area of calcium carbonate in set Q is larger", ms: "Jumlah luas permukaan kalsium karbonat dalam set Q adalah lebih besar" }, correct: true },
      { id: "d", text: { en: "More reacting particles achieve low activation energy in set P", ms: "Lebih banyak zarah mencapai tenaga pengaktifan rendah dalam set P" }, correct: false },
    ],
    explanation: {
      en: "Smaller pieces of CaCO₃ in set Q provide a larger total surface area exposed to acid, increasing collision frequency and producing CO₂ faster.",
      ms: "Ketulan kecil CaCO₃ dalam set Q mempunyai jumlah luas permukaan yang lebih besar, meningkatkan kadar tindak balas.",
    },
  },
  {
    id: "chem-2021-k1-15",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q15",
    question: {
      en: "Diagram 11 shows two graphs from the reaction between sulphuric acid and magnesium ribbon: Graph M increases from zero and plateaus over time, while Graph N decreases over time. What are M and N?",
      ms: "Rajah 11 menunjukkan dua graf bagi tindak balas antara asid sulfurik dengan pita magnesium: M meningkat lalu malar, manakala N menurun. Apakah M dan N?",
    },
    options: [
      { id: "a", text: { en: "M: Mass of Mg ribbon | N: Concentration of H₂SO₄", ms: "M: Jisim pita Mg | N: Kepekatan H₂SO₄" }, correct: false },
      { id: "b", text: { en: "M: Concentration of H₂SO₄ | N: Volume of H₂ gas", ms: "M: Kepekatan H₂SO₄ | N: Isi padu gas H₂" }, correct: false },
      { id: "c", text: { en: "M: Concentration of H₂SO₄ | N: Mass of Mg ribbon", ms: "M: Kepekatan H₂SO₄ | N: Jisim pita Mg" }, correct: false },
      { id: "d", text: { en: "M: Volume of H₂ gas | N: Concentration of H₂SO₄", ms: "M: Isi padu gas H₂ | N: Kepekatan H₂SO₄" }, correct: true },
    ],
    explanation: {
      en: "Products (volume of H₂ gas) increase over time until the reaction stops (M). Reactants (concentration of H₂SO₄) are consumed and decrease over time (N).",
      ms: "Hasil tindak balas (isi padu gas hidrogen, M) bertambah manakala bahan tindak balas (kepekatan asid sulfurik, N) berkurang dengan masa.",
    },
  },
  {
    id: "chem-2021-k1-16",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q16",
    question: {
      en: "Pewter is a mixture of R, copper and antimony. What is R?",
      ms: "Piuter ialah campuran antara R, kuprum dan antimoni. Apakah R?",
    },
    options: [
      { id: "a", text: { en: "Lead", ms: "Plumbum" }, correct: false },
      { id: "b", text: { en: "Tin", ms: "Stanum" }, correct: true },
      { id: "c", text: { en: "Silver", ms: "Argentum" }, correct: false },
      { id: "d", text: { en: "Carbon", ms: "Karbon" }, correct: false },
    ],
    explanation: {
      en: "Pewter is an alloy composed mainly of ~96% tin (stanum), ~3% copper, and ~1% antimony.",
      ms: "Piuter ialah aloi yang terdiri daripada stanum (timah), kuprum dan antimoni.",
    },
  },
  {
    id: "chem-2021-k1-17",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q17",
    question: {
      en: "Diagram 12 shows dent diameters in a hardness test: P is medium, Q is smallest, and R is largest. What are P, Q, R and the ascending order of hardness?",
      ms: "Rajah 12 menunjukkan diameter lekuk: P sederhana, Q paling kecil, R paling besar. Apakah P, Q, R serta susunan kekerasan tertib menaik yang betul?",
    },
    options: [
      { id: "a", text: { en: "P: Steel, Q: Copper, R: Brass | R, P, Q", ms: "P: Keluli, Q: Kuprum, R: Loyang | R, P, Q" }, correct: false },
      { id: "b", text: { en: "P: Brass, Q: Steel, R: Copper | R, P, Q", ms: "P: Loyang, Q: Keluli, R: Kuprum | R, P, Q" }, correct: true },
      { id: "c", text: { en: "P: Steel, Q: Brass, R: Copper | Q, P, R", ms: "P: Keluli, Q: Loyang, R: Kuprum | Q, P, R" }, correct: false },
      { id: "d", text: { en: "P: Brass, Q: Copper, R: Steel | Q, P, R", ms: "P: Loyang, Q: Kuprum, R: Keluli | Q, P, R" }, correct: false },
    ],
    explanation: {
      en: "Smaller dent = harder substance. Hardness ascending order: Copper (R, largest dent) < Brass (P) < Steel (Q, smallest dent) → R, P, Q.",
      ms: "Diameter lekuk lebih kecil bermakna bahan lebih keras. Tertib menaik: Kuprum (R) < Loyang (P) < Keluli (Q) → R, P, Q.",
    },
  },
  {
    id: "chem-2021-k1-18",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q18",
    question: {
      en: "Diagram 13 shows a chemical cell where electrode X is the negative terminal (−) and electrode Y is the positive terminal (+). Which processes occur at X and Y?",
      ms: "Rajah 13 menunjukkan suatu sel kimia dengan X sebagai terminal negatif (−) dan Y sebagai terminal positif (+). Proses manakah berlaku di X dan Y?",
    },
    options: [
      { id: "a", text: { en: "X: Loss of oxygen | Y: Gain of oxygen", ms: "X: Kehilangan oksigen | Y: Menerima oksigen" }, correct: false },
      { id: "b", text: { en: "X: Increase in oxidation number | Y: Decrease in oxidation number", ms: "X: Pertambahan nombor pengoksidaan | Y: Pengurangan nombor pengoksidaan" }, correct: true },
      { id: "c", text: { en: "X: Gain of electrons | Y: Loss of electrons", ms: "X: Menerima elektron | Y: Kehilangan elektron" }, correct: false },
      { id: "d", text: { en: "X: Gain of hydrogen | Y: Loss of hydrogen", ms: "X: Menerima hidrogen | Y: Kehilangan hidrogen" }, correct: false },
    ],
    explanation: {
      en: "In a chemical cell, the negative terminal (X, anode) undergoes oxidation (loss of electrons / increase in oxidation number), while the positive terminal (Y, cathode) undergoes reduction (decrease in oxidation number).",
      ms: "Di terminal negatif (X, anod) berlaku pengoksidaan (pertambahan nombor pengoksidaan), manakala di terminal positif (Y, katod) berlaku penurunan (pengurangan nombor pengoksidaan).",
    },
  },
  {
    id: "chem-2021-k1-19",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q19",
    question: {
      en: "Metal M reacts with hydrochloric acid to produce salt and hydrogen gas. What reaction occurs on metal M?",
      ms: "Logam M bertindak balas dengan asid hidroklorik untuk menghasilkan garam dan gas hidrogen. Apakah tindak balas yang berlaku pada logam M?",
    },
    options: [
      { id: "a", text: { en: "Reduction", ms: "Penurunan" }, correct: false },
      { id: "b", text: { en: "Oxidation", ms: "Pengoksidaan" }, correct: true },
      { id: "c", text: { en: "Precipitation", ms: "Pemendakan" }, correct: false },
      { id: "d", text: { en: "Neutralisation", ms: "Peneutralan" }, correct: false },
    ],
    explanation: {
      en: "Metal M loses electrons to form positive metal ions (M → Mⁿ⁺ + ne⁻), so metal M undergoes oxidation.",
      ms: "Logam M kehilangan elektron untuk membentuk ion positif, maka logam M mengalami pengoksidaan.",
    },
  },
  {
    id: "chem-2021-k1-20",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q20",
    question: {
      en: "Methane and chlorine react in sunlight: CH₄ + Cl₂ → CH₃Cl + HCl. Which substance is reduced in this reaction?",
      ms: "Campuran metana dan klorin bertindak balas di bawah cahaya matahari: CH₄ + Cl₂ → CH₃Cl + HCl. Bahan manakah yang diturunkan?",
    },
    options: [
      { id: "a", text: { en: "CH₄", ms: "CH₄" }, correct: false },
      { id: "b", text: { en: "Cl₂", ms: "Cl₂" }, correct: true },
      { id: "c", text: { en: "CH₃Cl", ms: "CH₃Cl" }, correct: false },
      { id: "d", text: { en: "HCl", ms: "HCl" }, correct: false },
    ],
    explanation: {
      en: "The oxidation number of Cl decreases from 0 in Cl₂ to −1 in CH₃Cl and HCl, so Cl₂ is reduced.",
      ms: "Nombor pengoksidaan klorin berkurang daripada 0 dalam Cl₂ kepada −1 dalam CH₃Cl dan HCl, maka Cl₂ diturunkan.",
    },
  },
  {
    id: "chem-2021-k1-21",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q21",
    question: {
      en: "Which of the following are isomers of C₄H₉OH?\nI. Propan-2-ol\nII. Butan-1-ol\nIII. 2-methylpropan-2-ol\nIV. 2-methylbutan-2-ol",
      ms: "Antara yang berikut, yang manakah isomer bagi C₄H₉OH?\nI. Propan-2-ol\nII. Butan-1-ol\nIII. 2-metilpropan-2-ol\nIV. 2-metilbutan-2-ol",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: true },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "C₄H₉OH has 4 carbon atoms. Butan-1-ol (4C) and 2-methylpropan-2-ol (1+3 = 4C) share the molecular formula C₄H₁₀O.",
      ms: "C₄H₉OH mempunyai 4 atom karbon. Butan-1-ol dan 2-metilpropan-2-ol masing-masing mempunyai 4 atom karbon (formula molekul C₄H₁₀O).",
    },
  },
  {
    id: "chem-2021-k1-22",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q22",
    question: {
      en: "Industrial hydration of ethene: CH₂=CH₂ + H₂O —(Catalyst X, Y°C, 60 atm)→ C₂H₅OH. What are X and Y?",
      ms: "Penghidratan etena secara industri: CH₂=CH₂ + H₂O —(Mangkin X, Y°C, 60 atm)→ C₂H₅OH. Apakah X dan Y?",
    },
    options: [
      { id: "a", text: { en: "X: Nickel | Y: 180", ms: "X: Nikel | Y: 180" }, correct: false },
      { id: "b", text: { en: "X: Iron | Y: 450", ms: "X: Ferum | Y: 450" }, correct: false },
      { id: "c", text: { en: "X: Phosphoric acid | Y: 300", ms: "X: Asid fosforik | Y: 300" }, correct: true },
      { id: "d", text: { en: "X: Concentrated sulphuric acid | Y: 180", ms: "X: Asid sulfurik pekat | Y: 180" }, correct: false },
    ],
    explanation: {
      en: "Hydration of ethene with steam uses phosphoric acid (H₃PO₄) as catalyst at 300°C and 60 atm.",
      ms: "Penghidratan etena menggunakan mangkin asid fosforik pada suhu 300°C dan tekanan 60 atm.",
    },
  },
  {
    id: "chem-2021-k1-23",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q23",
    question: {
      en: "Compound Q cannot conduct electricity, is insoluble in water, and decolourises acidified potassium manganate(VII) solution. What is compound Q?",
      ms: "Sebatian Q tidak mengkonduksi elektrik, tidak larut dalam air, dan menyahwarnakan larutan kalium manganat(VII) berasid. Apakah sebatian Q?",
    },
    options: [
      { id: "a", text: { en: "Ethanoic acid", ms: "Asid etanoik" }, correct: false },
      { id: "b", text: { en: "Ethanol", ms: "Etanol" }, correct: false },
      { id: "c", text: { en: "Ethene", ms: "Etena" }, correct: true },
      { id: "d", text: { en: "Ethane", ms: "Etana" }, correct: false },
    ],
    explanation: {
      en: "Ethene is an unsaturated hydrocarbon (alkene) that is insoluble in water, non-conductive, and decolourises purple acidified KMnO₄.",
      ms: "Etena ialah hidrokarbon tak tepu (alkena) yang tidak larut dalam air dan menyahwarnakan larutan KMnO₄ berasid.",
    },
  },
  {
    id: "chem-2021-k1-24",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q24",
    question: {
      en: "Ester C₂H₅COOC₃H₇ is formed from the reaction between compound X and compound Y. What are X and Y?",
      ms: "Ester C₂H₅COOC₃H₇ terbentuk daripada tindak balas antara sebatian X dan sebatian Y. Apakah X dan Y?",
    },
    options: [
      { id: "a", text: { en: "X: CH₃CH₂COOH | Y: CH₃CH₂OH", ms: "X: CH₃CH₂COOH | Y: CH₃CH₂OH" }, correct: false },
      { id: "b", text: { en: "X: CH₃CH₂COOH | Y: CH₃CH₂CH₂OH", ms: "X: CH₃CH₂COOH | Y: CH₃CH₂CH₂OH" }, correct: true },
      { id: "c", text: { en: "X: CH₃CH₂CH₂COOH | Y: CH₃CH₂OH", ms: "X: CH₃CH₂CH₂COOH | Y: CH₃CH₂OH" }, correct: false },
      { id: "d", text: { en: "X: CH₃CH₂CH₂CH₂COOH | Y: CH₃CH₂CH₂OH", ms: "X: CH₃CH₂CH₂CH₂COOH | Y: CH₃CH₂CH₂OH" }, correct: false },
    ],
    explanation: {
      en: "Propyl propanoate (C₂H₅COOC₃H₇) is formed from propanoic acid (CH₃CH₂COOH) and propan-1-ol (CH₃CH₂CH₂OH).",
      ms: "Propil propanoat (C₂H₅COOC₃H₇) terhasil daripada asid propanoik (CH₃CH₂COOH) dan propanol (CH₃CH₂CH₂OH).",
    },
  },
  {
    id: "chem-2021-k1-25",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q25",
    question: {
      en: "When 1 mol of CaCO₃ decomposes (CaCO₃ → CaO + CO₂), 540 kJ of heat is absorbed. Which energy level diagram feature is correct?",
      ms: "Haba yang diserap apabila 1 mol CaCO₃ terurai (CaCO₃ → CaO + CO₂) ialah 540 kJ mol⁻¹. Gambar rajah aras tenaga manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "Products (CaO + CO₂) higher than CaCO₃; ΔH = −540 kJ mol⁻¹", ms: "Hasil (CaO + CO₂) lebih tinggi daripada CaCO₃; ΔH = −540 kJ mol⁻¹" }, correct: false },
      { id: "b", text: { en: "Products (CaO + CO₂) higher than CaCO₃; ΔH = +540 kJ mol⁻¹", ms: "Hasil (CaO + CO₂) lebih tinggi daripada CaCO₃; ΔH = +540 kJ mol⁻¹" }, correct: true },
      { id: "c", text: { en: "Reactant (CaCO₃) higher than products; ΔH = −540 kJ mol⁻¹", ms: "Bahan (CaCO₃) lebih tinggi daripada hasil; ΔH = −540 kJ mol⁻¹" }, correct: false },
      { id: "d", text: { en: "Reactant (CaCO₃) higher than products; ΔH = +540 kJ mol⁻¹", ms: "Bahan (CaCO₃) lebih tinggi daripada hasil; ΔH = +540 kJ mol⁻¹" }, correct: false },
    ],
    explanation: {
      en: "Thermal decomposition absorbs heat (endothermic): ΔH is positive (+540 kJ mol⁻¹) and products are at a higher energy level than reactants.",
      ms: "Tindak balas endotermik menyerap haba, maka ΔH bertanda positif (+540 kJ mol⁻¹) dan aras tenaga hasil lebih tinggi daripada bahan.",
    },
  },
  {
    id: "chem-2021-k1-26",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q26",
    question: {
      en: "Which chemical equation represents the neutralisation reaction that produces the highest heat?",
      ms: "Persamaan kimia yang manakah mewakili tindak balas yang menghasilkan haba paling tinggi?",
    },
    options: [
      { id: "a", text: { en: "HCl + NaOH → NaCl + H₂O", ms: "HCl + NaOH → NaCl + H₂O" }, correct: false },
      { id: "b", text: { en: "HCl + NH₄OH → NH₄Cl + H₂O", ms: "HCl + NH₄OH → NH₄Cl + H₂O" }, correct: false },
      { id: "c", text: { en: "H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O", ms: "H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O" }, correct: true },
      { id: "d", text: { en: "H₂SO₄ + 2NH₄OH → (NH₄)₂SO₄ + 2H₂O", ms: "H₂SO₄ + 2NH₄OH → (NH₄)₂SO₄ + 2H₂O" }, correct: false },
    ],
    explanation: {
      en: "H₂SO₄ (strong diprotic acid) + 2NaOH (strong alkali) forms 2 mol of H₂O, releasing ~114.6 kJ of heat (double that of A, while weak alkali NH₄OH releases less).",
      ms: "H₂SO₄ (asid kuat) + 2NaOH (alkali kuat) menghasilkan 2 mol air, membebaskan haba ~114.6 kJ yang paling tinggi.",
    },
  },
  {
    id: "chem-2021-k1-27",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q27",
    question: {
      en: "Diagram 14 shows the structural formula of chloroethene monomer (CH₂=CHCl). What is the similarity between this monomer and its polymer (PVC)?",
      ms: "Rajah 14 menunjukkan formula struktur monomer kloroetena (CH₂=CHCl). Apakah persamaan antara monomer tersebut dengan polimernya?",
    },
    options: [
      { id: "a", text: { en: "Molecular formula is C₂H₃Cl", ms: "Formula molekul ialah C₂H₃Cl" }, correct: false },
      { id: "b", text: { en: "Have double bond between carbon atoms", ms: "Mempunyai ikatan ganda dua antara atom-atom karbon" }, correct: false },
      { id: "c", text: { en: "Contain carbon atom, hydrogen atom and chlorine atom", ms: "Mempunyai atom karbon, atom hidrogen dan atom klorin" }, correct: true },
      { id: "d", text: { en: "Number of carbon atoms in the molecule", ms: "Bilangan atom karbon dalam molekul" }, correct: false },
    ],
    explanation: {
      en: "Both chloroethene and polyvinyl chloride (PVC) contain the same elements: C, H, and Cl. During addition polymerisation, C=C double bonds break into C–C single bonds.",
      ms: "Kedua-dua monomer dan polimer PVC mengandungi atom karbon, hidrogen dan klorin.",
    },
  },
  {
    id: "chem-2021-k1-28",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q28",
    question: {
      en: "Which substance speeds up the coagulation of latex?",
      ms: "Bahan manakah mempercepatkan penggumpalan lateks?",
    },
    options: [
      { id: "a", text: { en: "Water", ms: "Air" }, correct: false },
      { id: "b", text: { en: "Methanol", ms: "Metanol" }, correct: false },
      { id: "c", text: { en: "Ammonia solution", ms: "Larutan ammonia" }, correct: false },
      { id: "d", text: { en: "Methanoic acid", ms: "Asid metanoik" }, correct: true },
    ],
    explanation: {
      en: "Acids such as methanoic (formic) acid supply H⁺ ions that neutralise the negative charges on rubber particle membranes, causing rapid coagulation.",
      ms: "Asid metanoik membekalkan ion H⁺ yang meneutralkan cas negatif membran protein zarah getah, mempercepatkan penggumpalan.",
    },
  },
  {
    id: "chem-2021-k1-29",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q29",
    question: {
      en: "Which food additive is matched correctly with its example?",
      ms: "Bahan tambah makanan manakah dipadankan dengan betul dengan contohnya?",
    },
    options: [
      { id: "a", text: { en: "Antioxidants — Ascorbic acid", ms: "Pengantioksida — Asid askorbik" }, correct: true },
      { id: "b", text: { en: "Colouring — Aspartame", ms: "Pewarna — Aspartam" }, correct: false },
      { id: "c", text: { en: "Preservatives — Monosodium glutamate", ms: "Pengawet — Mononatrium glutamat" }, correct: false },
      { id: "d", text: { en: "Thickeners — Azo compound", ms: "Pemekat — Sebatian azo" }, correct: false },
    ],
    explanation: {
      en: "Ascorbic acid (vitamin C) is an antioxidant. Aspartame is a sweetener, MSG is a flavouring agent, and azo compounds are colourings.",
      ms: "Asid askorbik ialah pengantioksida. Aspartam ialah pemanis, MSG ialah perisa, dan sebatian azo ialah pewarna.",
    },
  },
  {
    id: "chem-2021-k1-30",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q30",
    question: {
      en: "Diagram 15 shows detergent preparation: Long chain alcohol —(X, H₂SO₄)→ Alkyl hydrogen sulphate —(Y, NaOH)→ Sodium alkyl sulphate. What are reactions X and Y?",
      ms: "Rajah 15 menunjukkan penyediaan detergen: Alkohol rantai panjang —(X, H₂SO₄)→ Alkil hidrogen sulfat —(Y, NaOH)→ Natrium alkil sulfat. Apakah X dan Y?",
    },
    options: [
      { id: "a", text: { en: "X: Dehydration | Y: Sulphation", ms: "X: Pendehidratan | Y: Pensulfatan" }, correct: false },
      { id: "b", text: { en: "X: Sulphation | Y: Neutralisation", ms: "X: Pensulfatan | Y: Peneutralan" }, correct: true },
      { id: "c", text: { en: "X: Neutralisation | Y: Saponification", ms: "X: Peneutralan | Y: Saponifikasi" }, correct: false },
      { id: "d", text: { en: "X: Saponification | Y: Dehydration", ms: "X: Saponifikasi | Y: Pendehidratan" }, correct: false },
    ],
    explanation: {
      en: "Step X with concentrated H₂SO₄ is sulphation; step Y with NaOH alkali is neutralisation.",
      ms: "Tindak balas X dengan H₂SO₄ ialah pensulfatan dan tindak balas Y dengan NaOH ialah peneutralan.",
    },
  },
  {
    id: "chem-2021-k1-31",
    type: "KBAT",
    yearTag: "SPM 2021 K1 • Q31",
    question: {
      en: "Ahmad is advised to buy a fertiliser with the highest percentage of nitrogen by mass for better growth of his rambutan tree. [H=1, C=12, N=14, O=16, P=31, S=32] Which fertiliser should he choose?",
      ms: "Ahmad dinasihati membeli baja dengan peratus nitrogen tertinggi untuk tumbesaran pokok rambutan yang lebih baik. Baja manakah pilihannya?",
    },
    options: [
      { id: "a", text: { en: "Urea, CO(NH₂)₂", ms: "Urea, CO(NH₂)₂" }, correct: true },
      { id: "b", text: { en: "Ammonium nitrate, NH₄NO₃", ms: "Ammonium nitrat, NH₄NO₃" }, correct: false },
      { id: "c", text: { en: "Ammonium sulphate, (NH₄)₂SO₄", ms: "Ammonium sulfat, (NH₄)₂SO₄" }, correct: false },
      { id: "d", text: { en: "Ammonium phosphate, (NH₄)₃PO₄", ms: "Ammonium fosfat, (NH₄)₃PO₄" }, correct: false },
    ],
    explanation: {
      en: "%N: Urea = 28/60 = 46.7%; NH₄NO₃ = 28/80 = 35.0%; (NH₄)₂SO₄ = 28/132 = 21.2%; (NH₄)₃PO₄ = 42/149 = 28.2%. Urea has the highest nitrogen content.",
      ms: "Peratus N: Urea = 46.7%, NH₄NO₃ = 35.0%, (NH₄)₂SO₄ = 21.2%, (NH₄)₃PO₄ = 28.2%. Maka urea paling tinggi.",
    },
  },
  {
    id: "chem-2021-k1-32",
    type: "KBAT",
    yearTag: "SPM 2021 K1 • Q32",
    question: {
      en: "A student adds 50 cm³ of distilled water into a volumetric flask containing 200 cm³ of 0.5 mol dm⁻³ hydrochloric acid. What is the final pH value?",
      ms: "Seorang murid menambahkan 50 cm³ air suling ke dalam kelalang volumetrik yang mengandungi 200 cm³ asid hidroklorik 0.5 mol dm⁻³. Apakah nilai pH akhir?",
    },
    options: [
      { id: "a", text: { en: "0.20", ms: "0.20" }, correct: false },
      { id: "b", text: { en: "0.30", ms: "0.30" }, correct: false },
      { id: "c", text: { en: "0.40", ms: "0.40" }, correct: true },
      { id: "d", text: { en: "0.50", ms: "0.50" }, correct: false },
    ],
    explanation: {
      en: "M₁V₁ = M₂V₂ → (0.5)(200) = M₂(250) → M₂ = 0.40 mol dm⁻³. Since HCl is a strong acid, [H⁺] = 0.40 M, so pH = −log₁₀(0.40) ≈ 0.40.",
      ms: "M₂ = (0.5 × 200) / 250 = 0.40 mol dm⁻³. pH = −log(0.40) = 0.40.",
    },
  },
  {
    id: "chem-2021-k1-33",
    type: "KBAT",
    yearTag: "SPM 2021 K1 • Q33",
    question: {
      en: "Diagram 18 shows the mass of zinc decreasing from 5.0 g to a constant 1.5 g at 50 s (flat up to 60 s) in copper(II) sulphate solution. What is the average rate of reaction?",
      ms: "Rajah 18 menunjukkan jisim zink berkurang daripada 5.0 g kepada 1.5 g dan kekal malar bermula pada 50 s (hingga 60 s). Apakah kadar tindak balas purata?",
    },
    options: [
      { id: "a", text: { en: "0.025 g s⁻¹", ms: "0.025 g s⁻¹" }, correct: false },
      { id: "b", text: { en: "0.030 g s⁻¹", ms: "0.030 g s⁻¹" }, correct: false },
      { id: "c", text: { en: "0.058 g s⁻¹", ms: "0.058 g s⁻¹" }, correct: false },
      { id: "d", text: { en: "0.070 g s⁻¹", ms: "0.070 g s⁻¹" }, correct: true },
    ],
    explanation: {
      en: "Mass of zinc reacted = 5.0 − 1.5 = 3.5 g in 50 s (when curve flattens). Average rate = 3.5 g / 50 s = 0.070 g s⁻¹.",
      ms: "Jisim zink bertindak balas = 5.0 − 1.5 = 3.5 g dalam masa 50 s. Kadar purata = 3.5 / 50 = 0.070 g s⁻¹.",
    },
  },
  {
    id: "chem-2021-k1-34",
    type: "KBAT",
    yearTag: "SPM 2021 K1 • Q34",
    question: {
      en: "1 tonne (1000 kg) of aluminium oxide is electrolysed: 2Al₂O₃ → 4Al + 3O₂. What is the mass of aluminium extracted? [O = 16, Al = 27]",
      ms: "1 tan (1000 kg) aluminium oksida dielektrolisis: 2Al₂O₃ → 4Al + 3O₂. Apakah jisim aluminium yang diekstrak? [O = 16, Al = 27]",
    },
    options: [
      { id: "a", text: { en: "1058 kg", ms: "1058 kg" }, correct: false },
      { id: "b", text: { en: "529 kg", ms: "529 kg" }, correct: true },
      { id: "c", text: { en: "264 kg", ms: "264 kg" }, correct: false },
      { id: "d", text: { en: "235 kg", ms: "235 kg" }, correct: false },
    ],
    explanation: {
      en: "Molar mass of Al₂O₃ = 2(27) + 3(16) = 102 g mol⁻¹. Mass of Al = (54 / 102) × 1000 kg = 529.4 kg ≈ 529 kg.",
      ms: "Jisim molar Al₂O₃ = 102 g mol⁻¹. Jisim Al = (54 / 102) × 1000 kg = 529 kg.",
    },
  },
  {
    id: "chem-2021-k1-35",
    type: "KBAT",
    yearTag: "SPM 2021 K1 • Q35",
    question: {
      en: "Reduction of iron(III) oxide by magnesium: 3Mg + Fe₂O₃ → 3MgO + 2Fe. What mass of magnesium is needed to reduce 16.0 g of Fe₂O₃? [Fe = 56, Mg = 24, O = 16]",
      ms: "Penurunan ferum(III) oksida oleh magnesium: 3Mg + Fe₂O₃ → 3MgO + 2Fe. Berapakah jisim magnesium diperlukan untuk menurunkan 16.0 g Fe₂O₃?",
    },
    options: [
      { id: "a", text: { en: "2.4 g", ms: "2.4 g" }, correct: false },
      { id: "b", text: { en: "5.6 g", ms: "5.6 g" }, correct: false },
      { id: "c", text: { en: "7.2 g", ms: "7.2 g" }, correct: true },
      { id: "d", text: { en: "16.0 g", ms: "16.0 g" }, correct: false },
    ],
    explanation: {
      en: "M(Fe₂O₃) = 2(56) + 3(16) = 160. n(Fe₂O₃) = 16.0 / 160 = 0.1 mol → n(Mg) = 0.3 mol → mass = 0.3 × 24 = 7.2 g.",
      ms: "Bil mol Fe₂O₃ = 16.0 / 160 = 0.1 mol → mol Mg = 0.3 mol → jisim = 0.3 × 24 = 7.2 g.",
    },
  },
  {
    id: "chem-2021-k1-36",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q36",
    question: {
      en: "The empirical formula of a hydrocarbon is CH₂ and its molar mass is 56 g mol⁻¹. What is its molecular formula? [C = 12, H = 1]",
      ms: "Formula empirik suatu hidrokarbon ialah CH₂ dan jisim molarnya ialah 56 g mol⁻¹. Apakah formula molekul hidrokarbon itu?",
    },
    options: [
      { id: "a", text: { en: "C₄H₈", ms: "C₄H₈" }, correct: true },
      { id: "b", text: { en: "C₄H₁₀", ms: "C₄H₁₀" }, correct: false },
      { id: "c", text: { en: "C₂H₄", ms: "C₂H₄" }, correct: false },
      { id: "d", text: { en: "C₂H₆", ms: "C₂H₆" }, correct: false },
    ],
    explanation: {
      en: "n × (12 + 2) = 56 → n = 56 / 14 = 4. Molecular formula = (CH₂)₄ = C₄H₈.",
      ms: "n × 14 = 56 → n = 4. Maka formula molekul ialah C₄H₈.",
    },
  },
  {
    id: "chem-2021-k1-37",
    type: "KBAT",
    yearTag: "SPM 2021 K1 • Q37",
    question: {
      en: "18.0 g of fuel X (molar mass = 180 g mol⁻¹) is burnt to heat 250.0 cm³ of water, raising its temperature by 16.0°C. [c = 4.2 J g⁻¹ °C⁻¹, ρ = 1.0 g cm⁻³] What is the heat of combustion of fuel X?",
      ms: "18.0 g bahan api X (jisim molar 180 g mol⁻¹) dibakar untuk memanaskan 250.0 cm³ air dengan peningkatan suhu 16.0°C. Berapakah haba pembakaran bahan api X?",
    },
    options: [
      { id: "a", text: { en: "−1.68 kJ mol⁻¹", ms: "−1.68 kJ mol⁻¹" }, correct: false },
      { id: "b", text: { en: "−18.00 kJ mol⁻¹", ms: "−18.00 kJ mol⁻¹" }, correct: false },
      { id: "c", text: { en: "−168.00 kJ mol⁻¹", ms: "−168.00 kJ mol⁻¹" }, correct: true },
      { id: "d", text: { en: "−180.00 kJ mol⁻¹", ms: "−180.00 kJ mol⁻¹" }, correct: false },
    ],
    explanation: {
      en: "Q = 250 × 4.2 × 16.0 = 16,800 J = 16.8 kJ. n(X) = 18.0 / 180 = 0.1 mol. ΔH = −16.8 / 0.1 = −168.00 kJ mol⁻¹.",
      ms: "Q = 250 × 4.2 × 16.0 = 16.8 kJ; mol X = 0.1 mol; ΔH = −16.8 / 0.1 = −168.00 kJ mol⁻¹.",
    },
  },
  {
    id: "chem-2021-k1-38",
    type: "KBAT",
    yearTag: "SPM 2021 K1 • Q38",
    question: {
      en: "Decomposition of zinc nitrate: 2Zn(NO₃)₂ → 2ZnO + 4NO₂ + O₂. What is the maximum volume of NO₂ gas released at STP when 18.9 g of Zn(NO₃)₂ is heated? [RFM = 189; Vₘ at STP = 22.4 dm³ mol⁻¹]",
      ms: "Penguraian zink nitrat: 2Zn(NO₃)₂ → 2ZnO + 4NO₂ + O₂. Berapakah isi padu maksimum gas NO₂ pada STP apabila 18.9 g Zn(NO₃)₂ dipanaskan?",
    },
    options: [
      { id: "a", text: { en: "1.12 dm³", ms: "1.12 dm³" }, correct: false },
      { id: "b", text: { en: "2.24 dm³", ms: "2.24 dm³" }, correct: false },
      { id: "c", text: { en: "3.36 dm³", ms: "3.36 dm³" }, correct: false },
      { id: "d", text: { en: "4.48 dm³", ms: "4.48 dm³" }, correct: true },
    ],
    explanation: {
      en: "n(Zn(NO₃)₂) = 18.9 / 189 = 0.1 mol. Ratio Zn(NO₃)₂ : NO₂ = 2 : 4 = 1 : 2 → n(NO₂) = 0.2 mol. Volume = 0.2 × 22.4 = 4.48 dm³.",
      ms: "Mol Zn(NO₃)₂ = 0.1 mol → mol NO₂ = 0.2 mol. Isi padu = 0.2 × 22.4 = 4.48 dm³.",
    },
  },
  {
    id: "chem-2021-k1-39",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q39",
    question: {
      en: "Diagram 20 shows energy profiles for Zn + 2HCl → ZnCl₂ + H₂ where products are lower than reactants, Set I has a higher activation energy peak, and Set II has a lower peak. Which statement is correct?",
      ms: "Rajah 20 menunjukkan profil tenaga Zn + 2HCl → ZnCl₂ + H₂ (aras hasil lebih rendah daripada bahan; puncak Set I lebih tinggi daripada Set II). Pernyataan manakah betul?",
    },
    options: [
      { id: "a", text: { en: "Set I: Releases heat without catalyst | Set II: Releases heat with catalyst", ms: "Set I: Membebaskan haba tanpa mangkin | Set II: Membebaskan haba dengan mangkin" }, correct: true },
      { id: "b", text: { en: "Set I: Releases heat with catalyst | Set II: Releases heat without catalyst", ms: "Set I: Membebaskan haba dengan mangkin | Set II: Membebaskan haba tanpa mangkin" }, correct: false },
      { id: "c", text: { en: "Set I: Absorbs heat with catalyst | Set II: Absorbs heat without catalyst", ms: "Set I: Menyerap haba dengan mangkin | Set II: Menyerap haba tanpa mangkin" }, correct: false },
      { id: "d", text: { en: "Set I: Absorbs heat without catalyst | Set II: Absorbs heat with catalyst", ms: "Set I: Menyerap haba tanpa mangkin | Set II: Menyerap haba dengan mangkin" }, correct: false },
    ],
    explanation: {
      en: "Products are lower than reactants → exothermic (releases heat). A catalyst provides an alternative pathway with lower activation energy → Set II has catalyst, Set I has no catalyst.",
      ms: "Hasil lebih rendah daripada bahan (eksotermik, membebaskan haba). Mangkin merendahkan tenaga pengaktifan (Set II).",
    },
  },
  {
    id: "chem-2021-k1-40",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q40",
    question: {
      en: "Salt R solution forms a white precipitate that dissolves in excess NaOH solution, and forms a white precipitate that does NOT dissolve in excess NH₃ solution. Which cation is present?",
      ms: "Larutan garam R membentuk mendakan putih larut dalam NaOH berlebihan, dan mendakan putih tidak larut dalam NH₃ berlebihan. Kation manakah hadir?",
    },
    options: [
      { id: "a", text: { en: "Al³⁺", ms: "Al³⁺" }, correct: true },
      { id: "b", text: { en: "Ca²⁺", ms: "Ca²⁺" }, correct: false },
      { id: "c", text: { en: "Mg²⁺", ms: "Mg²⁺" }, correct: false },
      { id: "d", text: { en: "Zn²⁺", ms: "Zn²⁺" }, correct: false },
    ],
    explanation: {
      en: "Al³⁺ and Pb²⁺ form white precipitates soluble in excess NaOH and insoluble in excess NH₃ (whereas Zn²⁺ dissolves in excess NH₃; Mg²⁺ and Ca²⁺ do not dissolve in excess NaOH).",
      ms: "Ion Al³⁺ (dan Pb²⁺) membentuk mendakan putih yang larut dalam NaOH berlebihan tetapi tidak larut dalam larutan ammonia berlebihan.",
    },
  },
];

export const CHEMISTRY_2021_K2_SECTIONS: Paper2SectionQuestion[] = [
  {
    id: "chem-2021-k2-q1",
    section: "A",
    questionNumber: 1,
    totalMarks: 5,
    stem: {
      en: "Table 1 shows Atom X (proton number 8, nucleon number 16) and Atom Y (proton number 6, nucleon number 12). Compound YX₂ undergoes sublimation at −78°C.",
      ms: "Jadual 1 menunjukkan Atom X (nombor proton 8, nombor nukleon 16) dan Atom Y (nombor proton 6, nombor nukleon 12). Sebatian YX₂ mengalami pemejalwapan pada −78°C.",
    },
    parts: [
      { label: "1(a)", prompt: { en: "What is meant by nucleon number?", ms: "Apakah yang dimaksudkan dengan nombor nukleon?" }, answer: { en: "Total number of protons and neutrons in the nucleus of an atom.", ms: "Jumlah bilangan proton dan neutron dalam nukleus sesuatu atom." }, marks: 1 },
      { label: "1(b)", prompt: { en: "State the number of protons in atom X.", ms: "Nyatakan bilangan proton dalam atom X." }, answer: { en: "8.", ms: "8." }, marks: 1 },
      { label: "1(c)", prompt: { en: "Write the standard representation for atom Y in the form ᴬ_Z Y.", ms: "Tulis perwakilan piawai bagi atom Y dalam bentuk ᴬ_Z Y." }, answer: { en: "¹²₆Y", ms: "¹²₆Y" }, marks: 1 },
      { label: "1(d)(i)", prompt: { en: "Show the change in physical state of compound YX₂ during sublimation.", ms: "Tunjukkan perubahan keadaan fizik YX₂ ketika pemejalwapan." }, answer: { en: "Solid → Gas", ms: "Pepejal → Gas" }, marks: 1 },
      { label: "1(d)(ii)", prompt: { en: "State the movement of particles in YX₂ at room temperature.", ms: "Nyatakan pergerakan zarah dalam YX₂ pada suhu bilik." }, answer: { en: "Particles move freely and randomly.", ms: "Zarah bergerak secara bebas dan rawak." }, marks: 1 },
    ],
  },
  {
    id: "chem-2021-k2-q2",
    section: "A",
    questionNumber: 2,
    totalMarks: 5,
    stem: {
      en: "Diagram 1.1 & Table 2 show gas collected (0.0, 11.2, 15.8, 18.0, 18.0, 18.0 cm³ at 0–5 min) from 10 cm³ of 0.1 mol dm⁻³ HCl + excess zinc granules + 1 cm³ of 0.1 mol dm⁻³ CuSO₄.",
      ms: "Rajah 1.1 & Jadual 2 menunjukkan isi padu gas (0.0, 11.2, 15.8, 18.0, 18.0, 18.0 cm³) daripada 10 cm³ HCl 0.1 M + ketulan zink berlebihan + 1 cm³ CuSO₄ 0.1 M.",
    },
    parts: [
      { label: "2(a)", prompt: { en: "What is the function of copper(II) sulphate in this experiment?", ms: "Apakah fungsi kuprum(II) sulfat dalam eksperimen ini?" }, answer: { en: "Acts as a catalyst (increases the rate of reaction).", ms: "Bertindak sebagai mangkin (meningkatkan kadar tindak balas)." }, marks: 1 },
      { label: "2(b)", prompt: { en: "State the volume of gas collected when 0.1 mol dm⁻³ CuSO₄ is replaced by 0.5 mol dm⁻³ CuSO₄.", ms: "Nyatakan isi padu gas terkumpul apabila CuSO₄ 0.1 M digantikan dengan 0.5 M." }, answer: { en: "18.0 cm³.", ms: "18.0 cm³." }, marks: 1 },
      { label: "2(c)", prompt: { en: "Describe how the energy profile curve changes when copper(II) sulphate is not added.", ms: "Huraikan lengkungan profil tenaga apabila kuprum(II) sulfat tidak ditambah." }, answer: { en: "Same reactant and product energy levels, but with a higher activation energy (higher peak).", ms: "Aras tenaga bahan dan hasil sama, tetapi puncak tenaga pengaktifan lebih tinggi." }, marks: 1 },
      { label: "2(d)", prompt: { en: "State two conditions needed for an effective collision to occur.", ms: "Nyatakan dua keadaan yang diperlukan untuk perlanggaran berkesan berlaku." }, answer: { en: "1. Particles collide with energy equal to or higher than activation energy (Eₐ).\n2. Particles collide in the correct orientation.", ms: "1. Zarah berlanggar dengan tenaga sama atau melebihi tenaga pengaktifan (Eₐ).\n2. Zarah berlanggar pada orientasi yang betul." }, marks: 2 },
    ],
  },
  {
    id: "chem-2021-k2-q3",
    section: "A",
    questionNumber: 3,
    totalMarks: 6,
    stem: {
      en: "Diagram 2 shows Group 1 element Y reacting with oxygen (Reaction I) to form Oxide Y, which reacts with H₂O (Reaction II) to form YOH solution.",
      ms: "Rajah 2 menunjukkan unsur Kumpulan 1 Y bertindak balas dengan oksigen (Tindak balas I) membentuk Oksida Y, lalu bertindak balas dengan H₂O membentuk larutan YOH.",
    },
    parts: [
      { label: "3(a)", prompt: { en: "State the number of valence electrons of Group 1 elements.", ms: "Nyatakan bilangan elektron valens bagi unsur Kumpulan 1." }, answer: { en: "1.", ms: "1." }, marks: 1 },
      { label: "3(b)", prompt: { en: "Write the chemical equation for Reaction I.", ms: "Tulis persamaan kimia bagi Tindak balas I." }, answer: { en: "4Y + O₂ → 2Y₂O", ms: "4Y + O₂ → 2Y₂O" }, marks: 2 },
      { label: "3(c)", prompt: { en: "0.5 mol of Y is burnt in oxygen. Calculate the mass of Y oxide formed. [Molar mass of Y oxide = 62 g mol⁻¹]", ms: "0.5 mol Y terbakar dalam oksigen. Hitung jisim oksida Y yang terbentuk. [Jisim molar = 62 g mol⁻¹]" }, answer: { en: "n(Y₂O) = 0.5 / 2 = 0.25 mol; Mass = 0.25 × 62 = 15.5 g.", ms: "Bil mol Y₂O = 0.25 mol; Jisim = 0.25 × 62 = 15.5 g." }, marks: 2 },
      { label: "3(d)", prompt: { en: "Predict the pH value of YOH solution formed.", ms: "Ramalkan nilai pH bagi larutan YOH yang terbentuk." }, answer: { en: "13 or 14 (strong alkali, pH 12–14).", ms: "13 atau 14 (alkali kuat, pH 12–14)." }, marks: 1 },
    ],
  },
  {
    id: "chem-2021-k2-q4",
    section: "A",
    questionNumber: 4,
    totalMarks: 7,
    stem: {
      en: "Diagram 3 shows standard representations ²³₁₁Na and ³⁵₁₇Cl. Sodium reacts with chlorine to form compound Q.",
      ms: "Rajah 3 menunjukkan perwakilan piawai ²³₁₁Na dan ³⁵₁₇Cl. Natrium bertindak balas dengan klorin membentuk sebatian Q.",
    },
    parts: [
      { label: "4(a)", prompt: { en: "Write the chemical formula for a chlorine molecule.", ms: "Tulis formula kimia bagi molekul klorin." }, answer: { en: "Cl₂", ms: "Cl₂" }, marks: 1 },
      { label: "4(b)(i)", prompt: { en: "State the type of bond in compound Q.", ms: "Nyatakan jenis ikatan bagi sebatian Q." }, answer: { en: "Ionic bond.", ms: "Ikatan ion." }, marks: 1 },
      { label: "4(b)(ii)", prompt: { en: "State how the bond in 4(b)(i) is formed.", ms: "Nyatakan bagaimana ikatan di 4(b)(i) terbentuk." }, answer: { en: "Transfer of valence electron from sodium atom to chlorine atom (forming Na⁺ and Cl⁻ ions attracted by electrostatic force).", ms: "Pemindahan elektron daripada atom natrium kepada atom klorin (membentuk ion Na⁺ dan Cl⁻)." }, marks: 1 },
      { label: "4(b)(iii)", prompt: { en: "Write the chemical equation for the formation of compound Q.", ms: "Tulis persamaan kimia bagi pembentukan sebatian Q." }, answer: { en: "2Na + Cl₂ → 2NaCl", ms: "2Na + Cl₂ → 2NaCl" }, marks: 2 },
      { label: "4(b)(iv)", prompt: { en: "2.3 g of sodium reacts with excess chlorine. Calculate the mass of compound Q produced.", ms: "2.3 g natrium bertindak balas dengan klorin berlebihan. Hitung jisim sebatian Q terhasil." }, answer: { en: "n(Na) = 2.3 / 23 = 0.1 mol → n(NaCl) = 0.1 mol → Mass = 0.1 × (23 + 35) = 5.8 g (or 5.85 g using Cl = 35.5).", ms: "Bil mol Na = 0.1 mol → mol NaCl = 0.1 mol → Jisim = 0.1 × 58 = 5.8 g (atau 5.85 g)." }, marks: 2 },
    ],
  },
  {
    id: "chem-2021-k2-q5",
    section: "A",
    questionNumber: 5,
    totalMarks: 8,
    stem: {
      en: "Diagram 4.1 shows titration of 25 cm³ of 0.5 mol dm⁻³ KOH + phenolphthalein with 0.5 mol dm⁻³ HCl. Diagram 4.2 compares oxalic acid + water (blue litmus turns red) vs oxalic acid + propanone (no change).",
      ms: "Rajah 4.1 menunjukkan pentitratan 25 cm³ KOH 0.5 M dengan HCl 0.5 M. Rajah 4.2 membandingkan asid oksalik dalam air (litmus biru ke merah) dan dalam propanon (tiada perubahan).",
    },
    parts: [
      { label: "5(a)(i)", prompt: { en: "State the meaning of acid.", ms: "Nyatakan maksud asid." }, answer: { en: "A chemical substance that ionises in water to produce hydrogen ions, H⁺.", ms: "Bahan kimia yang mengion dalam air untuk menghasilkan ion hidrogen, H⁺." }, marks: 1 },
      { label: "5(a)(ii)", prompt: { en: "Write the chemical equation for the reaction.", ms: "Tuliskan persamaan kimia bagi tindak balas itu." }, answer: { en: "HCl + KOH → KCl + H₂O", ms: "HCl + KOH → KCl + H₂O" }, marks: 2 },
      { label: "5(a)(iii)", prompt: { en: "Calculate the volume of acid needed to neutralise the KOH solution.", ms: "Hitung isi padu asid yang diperlukan untuk meneutralkan larutan KOH." }, answer: { en: "(0.5 × Vₐ) / (0.5 × 25) = 1/1 → Vₐ = 25 cm³.", ms: "(0.5 × Vₐ) / (0.5 × 25) = 1/1 → Vₐ = 25 cm³." }, marks: 2 },
      { label: "5(a)(iv)", prompt: { en: "HCl is replaced with Acid P of same concentration and half the volume is needed. Identify Acid P.", ms: "HCl digantikan dengan Asid P dan isi padu diperlukan adalah separuh. Kenal pasti Asid P." }, answer: { en: "Sulphuric acid (H₂SO₄).", ms: "Asid sulfurik (H₂SO₄)." }, marks: 1 },
      { label: "5(b)", prompt: { en: "Explain the difference in observation between Experiment I (water) and Experiment II (propanone).", ms: "Terangkan perbezaan pemerhatian antara Eksperimen I (air) dengan Eksperimen II (propanon)." }, answer: { en: "In water (Exp I), oxalic acid ionises to produce freely moving H⁺ ions which show acidic properties. In propanone (Exp II), oxalic acid remains as neutral molecules without H⁺ ions.", ms: "Dalam air, asid oksalik mengion menghasilkan ion H⁺ yang menyebabkan sifat asid. Dalam propanon, ia wujud sebagai molekul neutral tanpa ion H⁺." }, marks: 2 },
    ],
  },
  {
    id: "chem-2021-k2-q6",
    section: "A",
    questionNumber: 6,
    totalMarks: 9,
    stem: {
      en: "Table 3 shows Method I (X + Oxygen → X Oxide) and Method II (Hydrogen + Y Oxide → Y + Water) to determine empirical formulae.",
      ms: "Jadual 3 menunjukkan Kaedah I (X + Oksigen → Oksida X) dan Kaedah II (Hidrogen + Oksida Y → Y + Air) untuk menentukan formula empirik.",
    },
    parts: [
      { label: "6(a)", prompt: { en: "What is meant by empirical formula?", ms: "Apakah yang dimaksudkan dengan formula empirik?" }, answer: { en: "Chemical formula that shows the simplest whole number ratio of atoms of each element in a compound.", ms: "Formula kimia yang menunjukkan nisbah nombor bulat paling ringkas bagi atom setiap unsur dalam suatu sebatian." }, marks: 1 },
      { label: "6(b)", prompt: { en: "Suggest metal X and metal Y and explain your choices.", ms: "Cadangkan logam X dan logam Y serta terangkan mengapa anda memilih logam tersebut." }, answer: { en: "Metal X: Magnesium (or Zinc / Aluminium) — more reactive than hydrogen (reacts vigorously with oxygen).\nMetal Y: Copper (or Lead) — less reactive than hydrogen (its oxide can be reduced by hydrogen).", ms: "Logam X: Magnesium (atau Zink / Aluminium) — lebih reaktif daripada hidrogen.\nLogam Y: Kuprum (atau Plumbum) — kurang reaktif daripada hidrogen." }, marks: 4 },
      { label: "6(c)(i)", prompt: { en: "1.08 g of X reacts with 0.96 g of oxygen. Find the empirical formula of X oxide. [X=27, O=16]", ms: "1.08 g X bertindak balas dengan 0.96 g oksigen. Tentukan formula empirik oksida X. [X=27, O=16]" }, answer: { en: "n(X) = 1.08/27 = 0.04 mol; n(O) = 0.96/16 = 0.06 mol. Simplest ratio X:O = 2:3 → X₂O₃.", ms: "Mol X = 0.04; mol O = 0.06. Nisbah ringkas X:O = 2:3 → X₂O₃." }, marks: 3 },
      { label: "6(c)(ii)", prompt: { en: "Which method is suitable to determine the empirical formula for lead oxide?", ms: "Kaedah manakah lebih sesuai untuk menentukan formula empirik bagi oksida plumbum?" }, answer: { en: "Method II.", ms: "Kaedah II." }, marks: 1 },
    ],
  },
  {
    id: "chem-2021-k2-q7",
    section: "A",
    questionNumber: 7,
    totalMarks: 10,
    stem: {
      en: "Table 4 shows preparation of Cleaning agent A (detergent) and Cleaning agent B (soap) using substance Q. Part (b) covers modern medicine for thought disorder and cough remedies.",
      ms: "Jadual 4 menunjukkan penyediaan Agen pencuci A (detergen) dan Agen pencuci B (sabun) menggunakan bahan Q. Bahagian (b) melibatkan ubat gangguan pemikiran dan ubat batuk.",
    },
    parts: [
      { label: "7(a)(i)-(ii)", prompt: { en: "State the meaning of soap and name substance Q.", ms: "Nyatakan maksud sabun dan nama bahan Q." }, answer: { en: "Soap: Sodium or potassium salts of fatty acids. Substance Q: Sodium hydroxide (NaOH).", ms: "Sabun: Garam natrium atau kalium bagi asid lemak. Bahan Q: Natrium hidroksida (NaOH)." }, marks: 2 },
      { label: "7(a)(iii)", prompt: { en: "Ahmad washed his muddy shirt at Tanjung Bidara beach. Suggest agent A or B to remove the stain and give reasons.", ms: "Ahmad mencuci baju berlumpur di pantai. Cadangkan agen pencuci A atau B yang lebih sesuai dan beri alasan." }, answer: { en: "Cleaning agent A (detergent). Seawater/hard water contains Ca²⁺ and Mg²⁺ ions; detergent forms soluble salts with them and does not form scum (unlike soap B).", ms: "Agen pencuci A (detergen). Air laut/air liat mengandungi ion Ca²⁺ dan Mg²⁺; detergen tidak membentuk kekat." }, marks: 3 },
      { label: "7(b)(i)", prompt: { en: "Suggest a modern medicine with an example to treat Mr. M's thought disorder (hearing voices/hallucinations) and explain how it helps.", ms: "Cadangkan satu ubat moden berserta contoh untuk merawat gangguan pemikiran En. M dan terangkan bagaimana ia berfungsi." }, answer: { en: "Antipsychotic medicine (e.g. Chlorpromazine / Haloperidol / Clozapine); restores neurotransmitter balance (dopamine) in the brain to calm the patient and reduce hallucinations.", ms: "Ubat antipsikotik (contoh: Klorpromazin / Haloperidol); menyeimbangkan neurotransmiter dalam otak untuk menenangkan pesakit dan mengurangkan halusinasi." }, marks: 3 },
      { label: "7(b)(ii)", prompt: { en: "Justify the uses of tamarind juice and codeine to reduce cough.", ms: "Wajarkan penggunaan jus asam jawa dan kodeina untuk mengurangkan batuk." }, answer: { en: "Tamarind juice: natural traditional remedy with minimal side effects. Codeine: fast and effective for severe cough when taken in prescribed dosage (excess causes drowsiness/addiction).", ms: "Jus asam jawa: bahan semula jadi dan selamat; Kodeina: berkesan dengan cepat bagi batuk teruk mengikut dos doktor." }, marks: 2 },
    ],
  },
  {
    id: "chem-2021-k2-q8",
    section: "A",
    questionNumber: 8,
    totalMarks: 10,
    stem: {
      en: "Diagram 5 compares pure iron (Substance A) and iron alloyed with X (Substance B). Table 5 compares Glass P (silica + Na₂CO₃ + CaCO₃) and Glass Q (silica + AgCl + CaCO₃).",
      ms: "Rajah 5 membandingkan ferum tulen (Bahan A) dengan aloi (Bahan B). Jadual 5 membandingkan Kaca P (silika + Na₂CO₃ + CaCO₃) dan Kaca Q (silika + AgCl + CaCO₃).",
    },
    parts: [
      { label: "8(a)(i)-(ii)", prompt: { en: "Identify substance X and explain why substance B is used more in high-rise buildings.", ms: "Nyatakan bahan X dan sebab bahan B lebih banyak digunakan dalam bangunan tinggi." }, answer: { en: "Substance X: Carbon. Substance B (steel) is harder and stronger because foreign carbon atoms disrupt the orderly iron layers and prevent them from sliding easily.", ms: "Bahan X: Karbon. Bahan B (keluli) lebih keras dan kuat kerana atom karbon menghalang lapisan atom ferum daripada tergelincir." }, marks: 2 },
      { label: "8(a)(iii)", prompt: { en: "Choose one substance from Diagram 5 and explain what should be done to strengthen a broken jetty pillar.", ms: "Pilih satu bahan dalam Rajah 5 dan terangkan cara menggunakannya untuk memperkukuhkan tiang jeti." }, answer: { en: "Choose Substance B (steel); embed steel bars inside concrete to make reinforced concrete, combining high tensile strength of steel with high compressive strength of concrete.", ms: "Pilih Bahan B (keluli); masukkan batang keluli ke dalam konkrit untuk menghasilkan konkrit diperkukuh yang kuat menahan beban dan hentaman." }, marks: 3 },
      { label: "8(b)(i)", prompt: { en: "State two similarities in properties of glass P and glass Q.", ms: "Nyatakan dua persamaan sifat bagi kaca P dan kaca Q." }, answer: { en: "Transparent, hard/brittle, chemically inert, electrical/heat insulator (any two).", ms: "Lut sinar, keras dan rapuh, lengai secara kimia, penebat haba dan elektrik." }, marks: 2 },
      { label: "8(b)(ii)-(iii)", prompt: { en: "Choose the glass that blocks UV rays for house windows, give a reason, and state one other use of it.", ms: "Pilih kaca yang menghalang sinar UV untuk tingkap rumah, beri alasan dan nyatakan satu kegunaan lain." }, answer: { en: "Glass Q (photochromic glass); contains AgCl which darkens upon UV exposure to block UV rays. Other use: photochromic spectacle lenses / sunglasses / car windshields.", ms: "Kaca Q (kaca fotokromik); mengandungi AgCl yang menjadi gelap apabila terdedah kepada sinar UV. Kegunaan lain: kanta cermin mata fotokromik." }, marks: 3 },
    ],
  },
  {
    id: "chem-2021-k2-q9",
    section: "B",
    questionNumber: 9,
    totalMarks: 20,
    stem: {
      en: "Diagram 6 converts Ethanol: via Reaction I (hot porcelain chips) → Compound P —(Reaction II, +H₂, Pt, 180°C)→ Compound Q; and via Reaction III (acidified K₂Cr₂O₇) → Compound R.",
      ms: "Rajah 6 menunjukkan penukaran Etanol melalui Tindak balas I (serpihan porselin panas) → Sebatian P —(Tindak balas II, +H₂, Pt, 180°C)→ Sebatian Q; dan Tindak balas III (K₂Cr₂O₇ berasid) → Sebatian R.",
    },
    parts: [
      { label: "9(a)", prompt: { en: "What is meant by hydrocarbon?", ms: "Apakah yang dimaksudkan dengan hidrokarbon?" }, answer: { en: "Organic compound containing carbon and hydrogen elements only.", ms: "Sebatian organik yang mengandungi unsur karbon dan hidrogen sahaja." }, marks: 1 },
      { label: "9(b)", prompt: { en: "Identify P, Q, R, state their homologous series, and draw their structural formulae.", ms: "Kenal pasti P, Q, R, nyatakan siri homolog dan lukiskan formula strukturnya." }, answer: { en: "P: Ethene (Alkene, CH₂=CH₂);\nQ: Ethane (Alkane, CH₃–CH₃);\nR: Ethanoic acid (Carboxylic acid, CH₃–COOH).", ms: "P: Etena (Alkena, CH₂=CH₂);\nQ: Etana (Alkana, CH₃–CH₃);\nR: Asid etanoik (Asid karboksilik, CH₃–COOH)." }, marks: 9 },
      { label: "9(c)", prompt: { en: "Write the equation for Reaction II and calculate the volume of Q produced from 480 cm³ of P (Vₘ = 24 dm³ mol⁻¹).", ms: "Tulis persamaan kimia Tindak balas II dan hitung isi padu Q daripada 480 cm³ P (Vₘ = 24 dm³ mol⁻¹)." }, answer: { en: "C₂H₄ + H₂ → C₂H₆. n(C₂H₄) = 0.48 / 24 = 0.02 mol → n(C₂H₆) = 0.02 mol → Volume Q = 0.02 × 24 = 0.48 dm³ (480 cm³).", ms: "C₂H₄ + H₂ → C₂H₆. Mol C₂H₄ = 0.02 mol → isi padu Q = 0.48 dm³ (480 cm³)." }, marks: 5 },
      { label: "9(d)", prompt: { en: "State Reaction III type, method, colour change of acidified K₂Cr₂O₇, and draw apparatus set-up for Reaction I.", ms: "Nyatakan jenis dan kaedah Tindak balas III, perubahan warna K₂Cr₂O₇ berasid, serta lukis radas Tindak balas I." }, answer: { en: "Oxidation; reflux/heating; orange solution turns green. Apparatus for Reaction I: horizontal boiling tube with glass wool soaked in ethanol + porcelain chips heated strongly, delivery tube collecting gas over water.", ms: "Pengoksidaan; pemanasan/refluks; jingga bertukar hijau. Radas Tindak balas I: tabung didih mengufuk berisi kapas kaca berendam etanol + serpihan porselin dipanaskan, gas dikumpul melalui sesaran air." }, marks: 5 },
    ],
  },
  {
    id: "chem-2021-k2-q10",
    section: "B",
    questionNumber: 10,
    totalMarks: 20,
    stem: {
      en: "Diagram 7: Set I mixes 100 cm³ 0.1M CuSO₄ + 100 cm³ 0.1M X carbonate (29°C → 33°C, CuCO₃ formed). Set II mixes 100 cm³ 0.1M Na₂CO₃ + 100 cm³ 0.1M Mg(NO₃)₂ (29°C → 26°C, Substance Y formed). Table 6 compares heat of neutralisation of acid P (−57.5) and acid Q (−54.5 kJ mol⁻¹) with NaOH.",
      ms: "Rajah 7: Set I (100 cm³ CuSO₄ 0.1M + 100 cm³ X karbonat 0.1M, 29°C → 33°C); Set II (100 cm³ Na₂CO₃ 0.1M + 100 cm³ Mg(NO₃)₂ 0.1M, 29°C → 26°C). Jadual 6 membandingkan haba peneutralan asid P (−57.5) dan Q (−54.5 kJ mol⁻¹).",
    },
    parts: [
      { label: "10(a)(i)-(ii)", prompt: { en: "Define heat of precipitation, state colour of CuCO₃, and suggest X carbonate solution and substance Y.", ms: "Nyatakan definisi haba pemendakan, warna CuCO₃, serta cadangkan larutan X karbonat dan bahan Y." }, answer: { en: "Heat change when 1 mol of precipitate forms from its ions in aqueous solution; Green; X carbonate = Sodium/potassium carbonate (Na₂CO₃/K₂CO₃); Substance Y = Magnesium carbonate (MgCO₃).", ms: "Perubahan haba apabila 1 mol mendakan terbentuk daripada ion-ionnya; Hijau; X karbonat = Natrium/kalium karbonat; Bahan Y = Magnesium karbonat." }, marks: 4 },
      { label: "10(a)(iii)", prompt: { en: "Calculate heat of precipitation in Set I and Set II [c = 4.2 J g⁻¹ °C⁻¹, ρ = 1 g cm⁻³].", ms: "Hitung haba pemendakan dalam Set I dan Set II." }, answer: { en: "Set I: Q = 200×4.2×4 = 3360 J, n = 0.01 mol → ΔH = −336 kJ mol⁻¹.\nSet II: Q = 200×4.2×3 = 2520 J, n = 0.01 mol → ΔH = +252 kJ mol⁻¹.", ms: "Set I: Q = 3360 J, n = 0.01 mol → ΔH = −336 kJ mol⁻¹.\nSet II: Q = 2520 J, n = 0.01 mol → ΔH = +252 kJ mol⁻¹." }, marks: 6 },
      { label: "10(a)(iv)", prompt: { en: "Compare Set I and Set II (reaction type, temp change, energy content, bond breaking/formation) and draw energy level diagram for Set I or Set II.", ms: "Bandingkan Set I dan Set II dari segi jenis tindak balas, suhu, kandungan tenaga, pemecahan/pembentukan ikatan, dan lukis rajah aras tenaga." }, answer: { en: "Set I: Exothermic (temp rises; reactants > products energy; energy released forming bonds > absorbed breaking bonds).\nSet II: Endothermic (temp drops; products > reactants energy; energy absorbed breaking bonds > released forming bonds).", ms: "Set I: Eksotermik (suhu naik, tenaga bahan > hasil, haba pembentukan ikatan > pemecahan ikatan).\nSet II: Endotermik (suhu turun, tenaga hasil > bahan, haba pemecahan ikatan > pembentukan ikatan)." }, marks: 7 },
      { label: "10(b)", prompt: { en: "Explain the difference in heat of neutralisation between acid P (−57.5) and acid Q (−54.5 kJ mol⁻¹).", ms: "Terangkan perbezaan haba peneutralan antara Set I (asid P) dan Set II (asid Q)." }, answer: { en: "Acid P is a strong acid (completely ionised in water), whereas Acid Q is a weak acid (partially ionised); part of the heat released is absorbed to completely ionise the remaining Acid Q molecules.", ms: "Asid P ialah asid kuat (mengion lengkap) manakala Asid Q ialah asid lemah (mengion separa); sebahagian haba diserap untuk mengionkan molekul Asid Q yang belum mengion." }, marks: 3 },
    ],
  },
  {
    id: "chem-2021-k2-q11",
    section: "C",
    questionNumber: 11,
    totalMarks: 20,
    stem: {
      en: "Diagram 8.1 shows metal X + colourless YNO₃ → grey solid + blue X(NO₃)₂. Diagram 8.2 shows halogens X₂, Y₂, Z₂ added to KBr/halide + 1,1,1-trichloroethane (Exp I: brown layer; Exp II & III: purple layer). Diagrams 8.3 & 8.4 cover ship hull protection and rusty bicycle chain.",
      ms: "Rajah 8.1 menunjukkan logam X + YNO₃ → pepejal kelabu + larutan biru X(NO₃)₂. Rajah 8.2 menunjukkan tindak balas penyesaran halogen X₂, Y₂, Z₂. Rajah 8.3 & 8.4 melibatkan perlindungan kapal dan rantai basikal berkarat.",
    },
    parts: [
      { label: "11(a)(i)-(ii)", prompt: { en: "Define redox reaction, identify metal X and YNO₃ solution, and write the chemical equation.", ms: "Nyatakan maksud redoks, kenal pasti logam X dan larutan YNO₃, serta tulis persamaan kimia." }, answer: { en: "Redox: oxidation and reduction occur simultaneously. Metal X = Copper (Cu); YNO₃ = Silver nitrate (AgNO₃). Equation: Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag.", ms: "Redoks: pengoksidaan dan penurunan serentak. X = Kuprum; YNO₃ = Argentum nitrat. Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag." }, marks: 5 },
      { label: "11(b)", prompt: { en: "Identify halogens X, Y, Z, choose two experiments where redox reaction occurs, and write oxidation and reduction half-equations for one chosen experiment.", ms: "Kenal pasti halogen X, Y, Z, pilih dua eksperimen redoks dan tulis setengah persamaan pengoksidaan dan penurunan." }, answer: { en: "X = Chlorine (Cl₂), Y = Bromine (Br₂), Z = Iodine (I₂). Redox occurs in Exp I (Cl₂ + KBr → brown Br₂) and Exp II (Br₂ + KI → purple I₂; note booklet repeated KBr label). For Exp I: Oxidation 2Br⁻ → Br₂ + 2e⁻; Reduction Cl₂ + 2e⁻ → 2Cl⁻.", ms: "X = Klorin, Y = Bromin, Z = Iodin. Redoks berlaku dalam Eksperimen I dan II. Eksperimen I: Pengoksidaan 2Br⁻ → Br₂ + 2e⁻; Penurunan Cl₂ + 2e⁻ → 2Cl⁻." }, marks: 7 },
      { label: "11(c)", prompt: { en: "Choose Method 1 (paint) or Method 2 (zinc block) to protect a ship's hull and justify.", ms: "Pilih Kaedah 1 (cat) atau Kaedah 2 (blok zink) untuk melindungi badan kapal dan wajarkan." }, answer: { en: "Method 2 (zinc block). Zinc is more electropositive than iron and acts as a sacrificial metal, corroding/oxidising in place of iron; paint scratches easily.", ms: "Kaedah 2 (blok zink). Zink lebih elektropositif daripada ferum dan teroksida menggantikan besi (perlindungan korban); cat mudah tercalar." }, marks: 2 },
      { label: "11(d)", prompt: { en: "Suggest and explain how to overcome the rusty bicycle chain problem so the bicycle can be used again.", ms: "Cadang dan terangkan cara mengatasi masalah rantai basikal berkarat supaya dapat digunakan semula." }, answer: { en: "Clean off rust using sandpaper or weak acid (vinegar), then apply grease or lubricating oil (or replace with stainless steel alloy chain) to prevent contact with water and oxygen and reduce friction.", ms: "Gosok karat dengan kertas pasir atau asid lemah (cuka), kemudian sapu minyak pelincir/gris untuk menghalang sentuhan air dan oksigen serta mengurangkan geseran." }, marks: 6 },
    ],
  },
];

export function getChemistry2021K2QuizItems(): QuizItem[] {
  return [
    {
      id: "chem-2021-k2-draw-energy",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2021 K2 • Q10(a)(iv) Drawing [2m]",
      question: {
        en: "Paper 2 Drawing Task (Q10a)(iv): Draw a labelled energy level diagram for Set I (Cu²⁺ + CO₃²⁻ → CuCO₃, ΔH = −336 kJ mol⁻¹) OR Set II (Mg²⁺ + CO₃²⁻ → MgCO₃, ΔH = +252 kJ mol⁻¹).",
        ms: "Tugas Melukis Kertas 2 (S10a)(iv): Lukiskan gambar rajah aras tenaga berlabel bagi Set I (ΔH = −336 kJ mol⁻¹) ATAU Set II (ΔH = +252 kJ mol⁻¹).",
      },
      options: [
        { id: "draw-ok", text: { en: "Drawn & checked against Skema", ms: "Dilukis & disemak dengan Skema" }, correct: true },
      ],
      drawingChecklist: [
        { en: "Vertical Energy / Tenaga axis with upward arrow", ms: "Paksi menegak Tenaga dengan anak panah ke atas" },
        { en: "Correct relative levels: Set I reactants above products (or Set II products above reactants)", ms: "Aras tenaga betul: Set I bahan di atas hasil (atau Set II hasil di atas bahan)" },
        { en: "Reactant and product ionic/chemical formulae written on horizontal lines", ms: "Formula bahan dan hasil tindak balas ditulis pada garis mengufuk" },
        { en: "Vertical arrow showing ΔH = −336 kJ mol⁻¹ (down) or +252 kJ mol⁻¹ (up)", ms: "Anak panah menegak dengan nilai ΔH = −336 kJ mol⁻¹ atau +252 kJ mol⁻¹" },
      ],
      sampleAnswer: {
        en: "For Set I: Vertical Energy axis; upper horizontal line labelled Cu²⁺ + CO₃²⁻ (or CuSO₄ + Na₂CO₃); lower horizontal line labelled CuCO₃ (or CuCO₃ + Na₂SO₄); downward arrow labelled ΔH = −336 kJ mol⁻¹.",
        ms: "Bagi Set I: Paksi Tenaga menegak; garis atas Cu²⁺ + CO₃²⁻; garis bawah CuCO₃; anak panah ke bawah dilabel ΔH = −336 kJ mol⁻¹.",
      },
      explanation: {
        en: "Skema Q10(a)(iv): 1m energy axis + correct relative levels; 1m complete formulae and ΔH value with sign.",
        ms: "Skema S10(a)(iv): 1m paksi tenaga + kedudukan aras betul; 1m formula lengkap berserta nilai dan tanda ΔH.",
      },
    },
    {
      id: "chem-2021-k2-draw-dehydration",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2021 K2 • Q9(d) Drawing [3m]",
      question: {
        en: "Paper 2 Drawing Task (Q9d): Draw a labelled apparatus set-up for converting ethanol to ethene (Reaction I) using hot porcelain chips and collecting ethene gas.",
        ms: "Tugas Melukis Kertas 2 (S9d): Lukiskan gambar rajah susunan radas berlabel bagi penukaran etanol kepada etena (Tindak balas I) menggunakan serpihan porselin panas.",
      },
      options: [
        { id: "draw-ok", text: { en: "Drawn & checked against Skema", ms: "Dilukis & disemak dengan Skema" }, correct: true },
      ],
      drawingChecklist: [
        { en: "Horizontal boiling tube clamped with glass wool soaked in ethanol at closed end", ms: "Tabung didih mengufuk dengan kapas kaca direndam etanol di hujung tertutup" },
        { en: "Porcelain chips placed in the middle of the boiling tube and heated strongly (Heat arrow)", ms: "Serpihan porselin di bahagian tengah tabung didih dan dipanaskan dengan kuat" },
        { en: "Stopper with delivery tube leading into a water trough", ms: "Penyumbat dengan salur penghantar menuju ke besen air" },
        { en: "Inverted test tube filled with water to collect ethene gas by water displacement", ms: "Tabung uji telangkup berisi air untuk mengumpul gas etena secara sesaran air" },
      ],
      sampleAnswer: {
        en: "Horizontal boiling tube containing glass wool soaked in ethanol + porcelain chips heated in the middle; delivery tube passes into a basin of water under an inverted test tube collecting ethene gas.",
        ms: "Tabung didih mengufuk mengandungi kapas kaca berendam etanol + serpihan porselin dipanaskan; salur penghantar masuk ke besen air di bawah tabung uji telangkup.",
      },
      explanation: {
        en: "Skema Q9(d): Functional apparatus (ethanol on glass wool, heated porcelain chips, water displacement collection) + complete labels.",
        ms: "Skema S9(d): Radas berfungsi (kapas kaca beretanol, serpihan porselin dipanaskan, sesaran air) dan label lengkap.",
      },
    },
    {
      id: "chem-2021-k2-typed-q1-q3",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2021 K2 • Q1–Q3 [16m]",
      question: {
        en: "Paper 2 Typed Answer (Q1–Q3): Define nucleon number, state the function of CuSO₄ in Zn + HCl, list two conditions for an effective collision, and calculate the mass of oxide Y₂O formed when 0.5 mol of Y burns in O₂ (M = 62 g mol⁻¹).",
        ms: "Jawapan Bertulis Kertas 2 (S1–S3): Nyatakan maksud nombor nukleon, fungsi CuSO₄ dalam Zn + HCl, dua syarat perlanggaran berkesan, serta hitung jisim Y₂O daripada 0.5 mol Y (M = 62 g mol⁻¹).",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["proton", "neutron", "catalyst", "mangkin", "activation energy", "tenaga pengaktifan", "orientation", "orientasi", "15.5"],
      sampleAnswer: {
        en: "Nucleon number is total protons and neutrons in the nucleus. CuSO₄ acts as a catalyst. Effective collisions require energy >= activation energy and correct orientation. 4Y + O₂ → 2Y₂O → 0.25 mol × 62 = 15.5 g.",
        ms: "Nombor nukleon ialah jumlah bilangan proton dan neutron. CuSO₄ ialah mangkin. Perlanggaran berkesan memerlukan tenaga >= Eₐ dan orientasi betul. Jisim Y₂O = 0.25 × 62 = 15.5 g.",
      },
      explanation: {
        en: "Skema Q1–Q3: Total p+n; catalyst; Eₐ + orientation; 0.25 mol × 62 = 15.5 g.",
        ms: "Skema S1–S3: Jumlah p+n; mangkin; Eₐ + orientasi; 15.5 g.",
      },
    },
    {
      id: "chem-2021-k2-typed-q4-q5",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2021 K2 • Q4 & Q5 [15m]",
      question: {
        en: "Paper 2 Typed Answer (Q4–Q5): State the bond type in NaCl, calculate NaCl mass from 2.3 g Na, calculate HCl volume (0.5M) needed to neutralise 25 cm³ of 0.5M KOH, identify diprotic Acid P, and explain why oxalic acid turns litmus red in water but not in propanone.",
        ms: "Jawapan Bertulis Kertas 2 (S4–S5): Nyatakan jenis ikatan NaCl, hitung jisim NaCl daripada 2.3 g Na, isi padu HCl 0.5M untuk 25 cm³ KOH 0.5M, kenal pasti Asid P, dan terangkan perbezaan asid oksalik dalam air vs propanon.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["ionic", "ion", "5.8", "25", "sulphuric", "sulfurik", "h+", "ionise", "mengion"],
      sampleAnswer: {
        en: "Ionic bond; 0.1 mol NaCl = 5.8 g (or 5.85 g). Volume HCl = 25 cm³. Acid P is sulphuric acid (H₂SO₄). In water oxalic acid ionises to produce H⁺ ions; in propanone it stays as molecules without H⁺ ions.",
        ms: "Ikatan ion; jisim = 5.8 g. Isi padu HCl = 25 cm³. Asid P ialah asid sulfurik. Dalam air ia mengion menghasilkan ion H⁺; dalam propanon kekal sebagai molekul.",
      },
      explanation: {
        en: "Skema Q4–Q5: Ionic bond, 5.8/5.85 g, 25 cm³, H₂SO₄, H⁺ ionisation in water vs molecular in propanone.",
        ms: "Skema S4–S5: Ikatan ion, 5.8 g, 25 cm³, H₂SO₄, pengionan ion H⁺ dalam air.",
      },
    },
    {
      id: "chem-2021-k2-typed-q6-q7",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2021 K2 • Q6 & Q7 [19m]",
      question: {
        en: "Paper 2 Typed Answer (Q6–Q7): Calculate empirical formula when 1.08 g X reacts with 0.96 g O [X=27, O=16], identify which cleaning agent (A detergent or B soap) works better in seawater and why, and name an antipsychotic medicine example.",
        ms: "Jawapan Bertulis Kertas 2 (S6–S7): Hitung formula empirik bagi 1.08 g X + 0.96 g O, pilih agen pencuci sesuai dalam air laut serta sebabnya, dan berikan contoh ubat antipsikotik.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["x2o3", "agent a", "pencuci a", "detergent", "detergen", "scum", "kekat", "chlorpromazine", "haloperidol"],
      sampleAnswer: {
        en: "n(X) = 0.04, n(O) = 0.06 → X₂O₃. Choose Cleaning agent A (detergent) because it does not form scum with Ca²⁺/Mg²⁺ ions in seawater. Antipsychotic example: Chlorpromazine or Haloperidol.",
        ms: "n(X)=0.04, n(O)=0.06 → X₂O₃. Pilih Agen pencuci A (detergen) kerana tidak membentuk kekat dengan ion Ca²⁺/Mg²⁺. Contoh antipsikotik: Klorpromazin atau Haloperidol.",
      },
      explanation: {
        en: "Skema Q6–Q7: X₂O₃ + detergent avoids scum in hard/seawater + antipsychotic (Chlorpromazine/Haloperidol).",
        ms: "Skema S6–S7: X₂O₃ + detergen tiada kekat + klorpromazin/haloperidol.",
      },
    },
    {
      id: "chem-2021-k2-typed-q8-q9",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2021 K2 • Q8 & Q9 [30m]",
      question: {
        en: "Paper 2 Typed Answer (Q8–Q9): Name Substance X in steel, choose photochromic glass Q to block UV rays, calculate volume of ethane Q formed from 480 cm³ of ethene P + H₂, and state the colour change of acidified K₂Cr₂O₇ in ethanol oxidation.",
        ms: "Jawapan Bertulis Kertas 2 (S8–S9): Namakan Bahan X dalam keluli, pilih kaca Q menghalang sinar UV, hitung isi padu etana Q daripada 480 cm³ etena P, dan nyatakan perubahan warna K₂Cr₂O₇ berasid.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["carbon", "karbon", "photochromic", "fotokromik", "480", "0.48", "orange", "jingga", "green", "hijau"],
      sampleAnswer: {
        en: "Substance X is carbon. Glass Q (photochromic glass) contains AgCl that darkens to block UV rays. Volume of ethane Q = 0.48 dm³ (480 cm³). Acidified K₂Cr₂O₇ changes from orange to green.",
        ms: "Bahan X ialah karbon. Kaca Q (fotokromik) mengandungi AgCl untuk menghalang UV. Isi padu etana Q = 480 cm³ (0.48 dm³). K₂Cr₂O₇ bertukar daripada jingga kepada hijau.",
      },
      explanation: {
        en: "Skema Q8–Q9: Carbon + photochromic glass Q + 480 cm³ / 0.48 dm³ + orange to green.",
        ms: "Skema S8–S9: Karbon + kaca fotokromik Q + 480 cm³ + jingga kepada hijau.",
      },
    },
    {
      id: "chem-2021-k2-typed-q10-q11",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2021 K2 • Q10 & Q11 [40m]",
      question: {
        en: "Paper 2 Typed Answer (Q10–Q11): Calculate ΔH for Set I (200 cm³, ΔT = +4°C, 0.01 mol), identify X and YNO₃ in Cu + AgNO₃, write Exp I halogen displacement half-equations (Cl₂ + 2Br⁻), and justify zinc blocks (Method 2) for ship hulls.",
        ms: "Jawapan Bertulis Kertas 2 (S10–S11): Hitung ΔH Set I (200 cm³, ΔT = +4°C, 0.01 mol), kenal pasti Cu dan AgNO₃, tulis setengah persamaan Cl₂ + 2Br⁻, dan wajarkan blok zink pada badan kapal.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["336", "copper", "kuprum", "silver nitrate", "argentum nitrat", "electropositive", "elektropositif", "zinc", "zink"],
      sampleAnswer: {
        en: "Set I: Q = 3360 J → ΔH = −336 kJ mol⁻¹. Metal X = Copper, YNO₃ = Silver nitrate (Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag). Exp I: 2Br⁻ → Br₂ + 2e⁻; Cl₂ + 2e⁻ → 2Cl⁻. Method 2 (zinc block) works because zinc is more electropositive than iron and corrodes sacrificially.",
        ms: "Set I: ΔH = −336 kJ mol⁻¹. Logam X = Kuprum, YNO₃ = Argentum nitrat. Setengah persamaan: 2Br⁻ → Br₂ + 2e⁻ dan Cl₂ + 2e⁻ → 2Cl⁻. Kaedah 2 (blok zink) kerana zink lebih elektropositif daripada besi (perlindungan korban).",
      },
      explanation: {
        en: "Skema Q10–Q11: −336 kJ mol⁻¹ + Cu/AgNO₃ + halogen redox + sacrificial zinc protection.",
        ms: "Skema S10–S11: −336 kJ mol⁻¹ + Cu/AgNO₃ + redoks halogen + perlindungan korban blok zink.",
      },
    },
  ];
}
