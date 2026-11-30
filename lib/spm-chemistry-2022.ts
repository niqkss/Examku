import type { QuizItem } from "@/components/spm-quiz-runner";

import type { SpmQuestion } from "./spm-data";
import type { Paper2SectionQuestion } from "./spm-physics-2024";

export const CHEMISTRY_2022_K1_QUESTIONS: SpmQuestion[] = [
  {
    id: "chem-2022-k1-1",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q1",
    question: {
      en: "Diagram 1 shows the heating curve for solid X, where the temperature stays constant at Y from Q to R. What is the physical state of X and point Y from Q to R?",
      ms: "Rajah 1 menunjukkan lengkung pemanasan bagi pepejal X, di mana suhu kekal malar pada Y dari Q ke R. Apakah keadaan fizik X dan takat Y dari Q ke R?",
    },
    options: [
      { id: "a", text: { en: "Physical state: Solid | Point Y: Melting", ms: "Keadaan fizik: Pepejal | Takat Y: Lebur" }, correct: false },
      { id: "b", text: { en: "Physical state: Liquid | Point Y: Freezing", ms: "Keadaan fizik: Cecair | Takat Y: Beku" }, correct: false },
      { id: "c", text: { en: "Physical state: Solid and liquid | Point Y: Melting", ms: "Keadaan fizik: Pepejal dan cecair | Takat Y: Lebur" }, correct: true },
      { id: "d", text: { en: "Physical state: Solid and liquid | Point Y: Freezing", ms: "Keadaan fizik: Pepejal dan cecair | Takat Y: Beku" }, correct: false },
    ],
    explanation: {
      en: "During melting (Q to R), heat energy absorbed is used to overcome forces of attraction between particles, so temperature remains constant at the melting point Y while both solid and liquid coexist.",
      ms: "Dari Q ke R, peleburan berlaku pada suhu malar (takat lebur Y) di mana pepejal dan cecair wujud bersama.",
    },
  },
  {
    id: "chem-2022-k1-2",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q2",
    question: {
      en: "Which is the correct match of substance and its type of particles for Paracetamol, Detergent, and Weather balloon gas?",
      ms: "Padanan manakah yang betul bagi jenis zarah untuk Parasetamol, Detergen, dan Gas belon kaji cuaca?",
    },
    options: [
      { id: "a", text: { en: "Paracetamol: Molecule | Detergent: Ion | Weather balloon gas: Atom", ms: "Parasetamol: Molekul | Detergen: Ion | Gas belon: Atom" }, correct: true },
      { id: "b", text: { en: "Paracetamol: Atom | Detergent: Molecule | Weather balloon gas: Ion", ms: "Parasetamol: Atom | Detergen: Molekul | Gas belon: Ion" }, correct: false },
      { id: "c", text: { en: "Paracetamol: Ion | Detergent: Atom | Weather balloon gas: Molecule", ms: "Parasetamol: Ion | Detergen: Atom | Gas belon: Molekul" }, correct: false },
      { id: "d", text: { en: "Paracetamol: Ion | Detergent: Molecule | Weather balloon gas: Atom", ms: "Parasetamol: Ion | Detergen: Molekul | Gas belon: Atom" }, correct: false },
    ],
    explanation: {
      en: "Paracetamol is a covalent molecular compound (molecules); detergent is a sodium salt (ions); helium in weather balloons is a monoatomic noble gas (atoms).",
      ms: "Parasetamol ialah sebatian kovalen (molekul); detergen ialah garam natrium (ion); gas helium belon kaji cuaca ialah gas monoatom (atom).",
    },
  },
  {
    id: "chem-2022-k1-3",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q3",
    question: {
      en: "Diagram 2 shows a pencil lead made of substance X (carbon/graphite). Which statement is correct about X?",
      ms: "Rajah 2 menunjukkan mata pensel yang diperbuat daripada bahan X (karbon/grafit). Pernyataan manakah yang betul tentang X?",
    },
    options: [
      { id: "a", text: { en: "Cannot conduct electricity", ms: "Tidak boleh mengkonduksikan arus elektrik" }, correct: false },
      { id: "b", text: { en: "Has low melting point and boiling point", ms: "Mempunyai takat lebur dan takat didih yang rendah" }, correct: false },
      { id: "c", text: { en: "Isotope for X can be used to detect leakage in underground pipes", ms: "Isotop bagi X boleh digunakan untuk mengesan kebocoran paip dalam tanah" }, correct: false },
      { id: "d", text: { en: "Used as a standard atom to determine the relative atomic mass of an element", ms: "Digunakan sebagai atom piawai dalam menentukan jisim atom relatif suatu unsur" }, correct: true },
    ],
    explanation: {
      en: "Carbon-12 is used as the international standard atom to determine the relative atomic mass of elements (graphite conducts electricity and has a very high melting point).",
      ms: "Karbon-12 digunakan sebagai atom piawai bagi menentukan jisim atom relatif unsur.",
    },
  },
  {
    id: "chem-2022-k1-4",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q4",
    question: {
      en: "Ahmad adds potassium iodide solution to lead(II) nitrate solution, forming a yellow precipitate and a colourless solution. Which statement correctly describes the stoichiometry?",
      ms: "Ahmad menambahkan larutan kalium iodida kepada larutan plumbum(II) nitrat menghasilkan mendakan kuning dan larutan tidak berwarna. Pernyataan manakah betul?",
    },
    options: [
      { id: "a", text: { en: "1 mol KI reacts with 1 mol Pb(NO₃)₂ to produce 1 mol PbI₂ and 1 mol KNO₃", ms: "1 mol KI bertindak balas dengan 1 mol Pb(NO₃)₂ menghasilkan 1 mol PbI₂ dan 1 mol KNO₃" }, correct: false },
      { id: "b", text: { en: "1 mol KI reacts with 2 mol Pb(NO₃)₂ to produce 2 mol PbI₂ and 1 mol KNO₃", ms: "1 mol KI bertindak balas dengan 2 mol Pb(NO₃)₂ menghasilkan 2 mol PbI₂ dan 1 mol KNO₃" }, correct: false },
      { id: "c", text: { en: "2 mol KI react with 1 mol Pb(NO₃)₂ to produce 1 mol PbI₂ and 2 mol KNO₃", ms: "2 mol KI bertindak balas dengan 1 mol Pb(NO₃)₂ menghasilkan 1 mol PbI₂ dan 2 mol KNO₃" }, correct: true },
      { id: "d", text: { en: "2 mol KI react with 1 mol Pb(NO₃)₂ to produce 2 mol PbI₂ and 2 mol KNO₃", ms: "2 mol KI bertindak balas dengan 1 mol Pb(NO₃)₂ menghasilkan 2 mol PbI₂ dan 2 mol KNO₃" }, correct: false },
    ],
    explanation: {
      en: "Balanced equation: 2KI(aq) + Pb(NO₃)₂(aq) → PbI₂(s) + 2KNO₃(aq).",
      ms: "Persamaan seimbang: 2KI + Pb(NO₃)₂ → PbI₂ + 2KNO₃.",
    },
  },
  {
    id: "chem-2022-k1-5",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q5",
    question: {
      en: "Which Group 18 noble gas is correctly matched with its use in the KSSM Chemistry syllabus?",
      ms: "Pasangan unsur Kumpulan 18 dan kegunaan manakah yang dipadankan dengan betul?",
    },
    options: [
      { id: "a", text: { en: "Argon — Used in lasers to treat eye retina", ms: "Argon — Digunakan dalam laser untuk merawat retina mata" }, correct: false },
      { id: "b", text: { en: "Krypton — Used in anaesthetics", ms: "Kripton — Digunakan dalam ubat bius" }, correct: false },
      { id: "c", text: { en: "Xenon — Used in flashlight of camera", ms: "Xenon — Digunakan dalam lampu denyar kilat pada kamera" }, correct: false },
      { id: "d", text: { en: "Radon — Used to treat cancer", ms: "Radon — Digunakan untuk merawat kanser" }, correct: true },
    ],
    explanation: {
      en: "In KSSM Form 4 Chemistry (Ch. 4.3): Krypton is used in camera flashes and eye retina lasers; Xenon is used in lighthouse lamps and anaesthetics; Radon is used in radiotherapy to treat cancer.",
      ms: "Dalam Kimia Tingkatan 4 KSSM: Kripton digunakan dalam lampu denyar kamera dan laser retina; Xenon dalam ubat bius dan rumah api; Radon untuk merawat kanser.",
    },
  },
  {
    id: "chem-2022-k1-6",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q6",
    question: {
      en: "Table 1 shows two Group 17 elements at room temperature: X (Gas) and Y (Solid). Which statement is correct about X and Y?",
      ms: "Jadual 1 menunjukkan dua unsur Kumpulan 17 pada suhu bilik: X (Gas) dan Y (Pepejal). Pernyataan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "Y can conduct electricity in molten state while X cannot", ms: "Y boleh mengkonduksikan elektrik dalam leburan manakala X tidak" }, correct: false },
      { id: "b", text: { en: "Y dissolves in water while X does not", ms: "Y larut dalam air manakala X tidak larut" }, correct: false },
      { id: "c", text: { en: "Atomic size of Y is smaller than X", ms: "Saiz atom Y lebih kecil daripada X" }, correct: false },
      { id: "d", text: { en: "Colour of Y is darker than X", ms: "Warna Y lebih gelap daripada X" }, correct: true },
    ],
    explanation: {
      en: "Going down Group 17 from gas (F₂/Cl₂) to solid (I₂), the colour of halogens becomes progressively darker (pale yellow/greenish yellow → purplish-black).",
      ms: "Menuruni Kumpulan 17 daripada gas kepada pepejal, warna halogen menjadi semakin gelap.",
    },
  },
  {
    id: "chem-2022-k1-7",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q7",
    question: {
      en: "Diagram 3 shows the formulae of Period 3 oxides: Na₂O, MgO, Al₂O₃, XO₂, P₄O₁₀, SO₂, Cl₂O₇. What is the use of element X?",
      ms: "Rajah 3 menunjukkan formula oksida unsur Kala 3: Na₂O, MgO, Al₂O₃, XO₂, P₄O₁₀, SO₂, Cl₂O₇. Apakah kegunaan unsur X?",
    },
    options: [
      { id: "a", text: { en: "As a substance in fireworks", ms: "Sebagai bahan dalam bunga api" }, correct: false },
      { id: "b", text: { en: "As a semiconductor substance", ms: "Sebagai bahan semikonduktor" }, correct: true },
      { id: "c", text: { en: "As a substance in fungicide", ms: "Sebagai bahan dalam racun kulat" }, correct: false },
      { id: "d", text: { en: "As a substance in making cans", ms: "Sebagai bahan dalam pembuatan tin" }, correct: false },
    ],
    explanation: {
      en: "Element X forming XO₂ in Period 3 is Silicon (Si, metalloid), widely used as a semiconductor in electronic microchips.",
      ms: "Unsur X ialah Silikon (Si) yang membentuk SiO₂ dan digunakan sebagai bahan semikonduktor.",
    },
  },
  {
    id: "chem-2022-k1-8",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q8",
    question: {
      en: "Which illustration correctly shows the formation of a hydrogen bond between molecules?",
      ms: "Antara berikut, ilustrasi manakah yang menunjukkan pembentukan ikatan hidrogen antara molekul dengan betul?",
    },
    options: [
      { id: "a", text: { en: "Dashed attraction between Cl of HCl and H of another HCl", ms: "Garis putus-putus antara Cl dalam HCl dengan H molekul HCl lain" }, correct: false },
      { id: "b", text: { en: "Dashed attraction between H of one H₂O molecule and O of another H₂O molecule", ms: "Garis putus-putus antara atom H satu molekul air dengan atom O molekul air lain" }, correct: true },
      { id: "c", text: { en: "Dashed attraction between H and H of two CH₄ molecules", ms: "Garis putus-putus antara atom H dan H dua molekul CH₄" }, correct: false },
      { id: "d", text: { en: "Dashed attraction between H and H of two ethanol molecules", ms: "Garis putus-putus antara atom H dan H dua molekul etanol" }, correct: false },
    ],
    explanation: {
      en: "A hydrogen bond forms between a hydrogen atom covalently bonded to N, O, or F and an N, O, or F atom of another molecule (such as H of H₂O to O of another H₂O).",
      ms: "Ikatan hidrogen terbentuk antara atom H (yang terikat pada N, O atau F) dengan atom O, N atau F molekul lain seperti dalam air (H₂O).",
    },
  },
  {
    id: "chem-2022-k1-9",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q9",
    question: {
      en: "Which of the following particles are formed from a dative bond?\nI. H₃O⁺\nII. NH₄⁺\nIII. NO₃⁻\nIV. CH₃COO⁻",
      ms: "Antara yang berikut, zarah manakah yang terbentuk daripada ikatan datif?\nI. H₃O⁺\nII. NH₄⁺\nIII. NO₃⁻\nIV. CH₃COO⁻",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: true },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Hydroxonium ion (H₃O⁺) and ammonium ion (NH₄⁺) both form via dative covalent bonds when H₂O or NH₃ donates a lone pair of electrons to an H⁺ ion.",
      ms: "Ion hidroksonium (H₃O⁺) dan ion ammonium (NH₄⁺) terbentuk melalui ikatan datif apabila pasangan elektron bebas dikongsi dengan ion H⁺.",
    },
  },
  {
    id: "chem-2022-k1-10",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q10",
    question: {
      en: "Diagram 4 shows Salt J heated to give a solid that is yellow when hot and white when cold, plus a colourless gas that turns moist blue litmus paper red and does not rekindle a glowing wooden splinter. Which equation printed in the paper represents this?",
      ms: "Rajah 4 menunjukkan Garam J dipanaskan menghasilkan pepejal kuning semasa panas dan putih semasa sejuk, serta gas tak berwarna yang menukarkan litmus biru lembap kepada merah tanpa menyalakan kayu uji berbara.",
    },
    options: [
      { id: "a", text: { en: "ZnSO₄ → ZnO + SO₃", ms: "ZnSO₄ → ZnO + SO₃" }, correct: true },
      { id: "b", text: { en: "PbCO₃ → PbO + CO₂", ms: "PbCO₃ → PbO + CO₂" }, correct: false },
      { id: "c", text: { en: "NH₄Cl → NH₃ + HCl", ms: "NH₄Cl → NH₃ + HCl" }, correct: false },
    ],
    explanation: {
      en: "ZnO is yellow when hot and white when cold (PbO is brown when hot, yellow when cold). Among the three printed choices (option D omitted in booklet), ZnSO₄ → ZnO + SO₃ yields ZnO and acidic SO₃ gas (which does not rekindle a glowing splinter).",
      ms: "ZnO berwarna kuning semasa panas dan putih semasa sejuk; gas berasid SO₃ menukarkan litmus biru ke merah tanpa menyalakan kayu uji berbara.",
    },
  },
  {
    id: "chem-2022-k1-11",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q11",
    question: {
      en: "Diagram 5 shows lead(II) nitrate solution added to sodium chloride solution. What is the most suitable change to measure to determine the rate of reaction?",
      ms: "Rajah 5 menunjukkan larutan plumbum(II) nitrat ditambah kepada larutan natrium klorida. Apakah perubahan paling sesuai diukur untuk menentukan kadar tindak balas?",
    },
    options: [
      { id: "a", text: { en: "Increase of the volume of sodium nitrate solution", ms: "Penambahan isi padu larutan natrium nitrat" }, correct: false },
      { id: "b", text: { en: "Formation of lead(II) chloride", ms: "Pembentukan plumbum(II) klorida" }, correct: true },
      { id: "c", text: { en: "Change in colour of the mixture", ms: "Perubahan warna pada campuran" }, correct: false },
      { id: "d", text: { en: "Decrease of the concentration of sodium chloride solution", ms: "Pengurangan kepekatan larutan natrium klorida" }, correct: false },
    ],
    explanation: {
      en: "Pb(NO₃)₂ + 2NaCl → PbCl₂(s) + 2NaNO₃ forms a white precipitate of PbCl₂, which can be observed/timed directly.",
      ms: "Tindak balas menghasilkan mendakan putih plumbum(II) klorida (PbCl₂) yang mudah diukur/diperhatikan.",
    },
  },
  {
    id: "chem-2022-k1-12",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q12",
    question: {
      en: "Substance L is used for cutting discs, brake discs, and tungsten carbide rings. Which characteristics make L suitable?\nI. Low compression strength\nII. Low electrical conductivity\nIII. Higher abrasion (wear resistance)\nIV. Chemically inert",
      ms: "Bahan L digunakan dalam cakera pemotong, cakera brek, dan cincin tungsten karbida. Ciri manakah menjadikan L sesuai?\nI. Kekuatan mampatan rendah\nII. Kekonduksian elektrik rendah\nIII. Lelasan lebih tinggi (rintangan haus)\nIV. Lengai secara kimia",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: false },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: true },
    ],
    explanation: {
      en: "Advanced ceramics (silicon carbide, tungsten carbide) have high heat & abrasion resistance (III) and are more chemically inert (IV) than traditional ceramics.",
      ms: "Seramik termaju mempunyai rintangan haba dan lelasan yang tinggi (III) serta lebih lengai secara kimia (IV).",
    },
  },
  {
    id: "chem-2022-k1-13",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q13",
    question: {
      en: "In the redox reaction 2NH₃ + 3CuO → N₂ + 3Cu + 3H₂O, which pair of reactants is correctly matched?",
      ms: "Dalam tindak balas redoks 2NH₃ + 3CuO → N₂ + 3Cu + 3H₂O, padanan bahan tindak balas manakah betul?",
    },
    options: [
      { id: "a", text: { en: "NH₃: Undergoes oxidation | CuO: Undergoes reduction", ms: "NH₃: Mengalami pengoksidaan | CuO: Mengalami penurunan" }, correct: true },
      { id: "b", text: { en: "NH₃: Acts as oxidising agent | CuO: Acts as reducing agent", ms: "NH₃: Agen pengoksidaan | CuO: Agen penurunan" }, correct: false },
      { id: "c", text: { en: "NH₃: Undergoes reduction | CuO: Acts as oxidising agent", ms: "NH₃: Mengalami penurunan | CuO: Agen pengoksidaan" }, correct: false },
      { id: "d", text: { en: "NH₃: Acts as reducing agent | CuO: Undergoes oxidation", ms: "NH₃: Agen penurunan | CuO: Mengalami pengoksidaan" }, correct: false },
    ],
    explanation: {
      en: "N in NH₃ goes from −3 to 0 in N₂ (undergoes oxidation, reducing agent). Cu in CuO goes from +2 to 0 in Cu (undergoes reduction, oxidising agent).",
      ms: "NH₃ mengalami pengoksidaan (nombor pengoksidaan N −3 → 0) manakala CuO mengalami penurunan (Cu +2 → 0).",
    },
  },
  {
    id: "chem-2022-k1-14",
    type: "KBAT",
    yearTag: "SPM 2022 K1 • Q14",
    question: {
      en: "Diagram 6 shows electroplating of an iron key (connected to + terminal) using metal X (connected to − terminal) in X nitrate solution, with no change after 10 minutes. [E⁰: Fe²⁺/Fe = −0.44 V, X²⁺/X = +0.34 V] What step should be taken?",
      ms: "Rajah 6 menunjukkan penyaduran kunci besi (disambung ke terminal +) dengan logam X (disambung ke terminal −) dalam larutan X nitrat, tiada perubahan selepas 10 minit. Langkah apakah perlu diambil?",
    },
    options: [
      { id: "a", text: { en: "Add water into X nitrate", ms: "Menambahkan air ke dalam X nitrat" }, correct: false },
      { id: "b", text: { en: "Rub the iron key with sandpaper", ms: "Menggosok kunci besi dengan kertas pasir" }, correct: false },
      { id: "c", text: { en: "Change iron key as cathode while metal X as anode", ms: "Menukarkan kunci besi sebagai katod manakala logam X sebagai anod" }, correct: true },
      { id: "d", text: { en: "Replace metal X with a metal that has a more negative E⁰ value", ms: "Menggantikan logam X dengan logam bernilai E⁰ lebih negatif" }, correct: false },
    ],
    explanation: {
      en: "In electroplating, the object to be electroplated (iron key) must be connected as the cathode (− terminal) and the plating metal (X) as the anode (+ terminal).",
      ms: "Dalam penyaduran elektrik, objek yang hendak disadur (kunci besi) mesti dijadikan katod dan logam penyadur (X) sebagai anod.",
    },
  },
  {
    id: "chem-2022-k1-15",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q15",
    question: {
      en: "Electrolysis of two solutions M of different concentrations produces different products at the anode. What is solution M?",
      ms: "Elektrolisis bagi dua larutan M yang berbeza kepekatan menghasilkan hasil tindak balas berbeza di anod. Apakah larutan M?",
    },
    options: [
      { id: "a", text: { en: "Sulphuric acid", ms: "Asid sulfurik" }, correct: false },
      { id: "b", text: { en: "Hydrochloric acid", ms: "Asid hidroklorik" }, correct: true },
      { id: "c", text: { en: "Carbonic acid", ms: "Asid karbonik" }, correct: false },
      { id: "d", text: { en: "Nitric acid", ms: "Asid nitrik" }, correct: false },
    ],
    explanation: {
      en: "Concentrated HCl discharges Cl⁻ at the anode to form Cl₂ gas, whereas dilute HCl discharges OH⁻ to form O₂ gas.",
      ms: "Asid hidroklorik pekat menghasilkan gas klorin di anod manakala asid hidroklorik cair menghasilkan gas oksigen di anod.",
    },
  },
  {
    id: "chem-2022-k1-16",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q16",
    question: {
      en: "Table 2 shows electroplating Set P (copper plate anode, iron spoon cathode, solution X) and Set Q (silver plate anode, iron key cathode, solution Y). Which solutions and cathode observations are correct?",
      ms: "Jadual 2 menunjukkan penyaduran Set P (anod kuprum, katod sudu besi, larutan X) dan Set Q (anod argentum, katod kunci besi, larutan Y). Padanan manakah betul?",
    },
    options: [
      { id: "a", text: { en: "X: Silver nitrate, Y: CuSO₄ | P: Grey solid, Q: Brown solid", ms: "X: AgNO₃, Y: CuSO₄ | P: Pepejal kelabu, Q: Pepejal perang" }, correct: false },
      { id: "b", text: { en: "X: Copper(II) sulphate, Y: Silver nitrate | P: Brown solid, Q: Grey solid", ms: "X: CuSO₄, Y: AgNO₃ | P: Pepejal perang, Q: Pepejal kelabu" }, correct: true },
      { id: "c", text: { en: "X: Copper(II) sulphate, Y: Iron(II) nitrate | P: Grey solid, Q: Brown solid", ms: "X: CuSO₄, Y: Fe(NO₃)₂ | P: Pepejal kelabu, Q: Pepejal perang" }, correct: false },
      { id: "d", text: { en: "X: Iron(II) nitrate, Y: Silver nitrate | P: Brown solid, Q: Grey solid", ms: "X: Fe(NO₃)₂, Y: AgNO₃ | P: Pepejal perang, Q: Pepejal kelabu" }, correct: false },
    ],
    explanation: {
      en: "Set P uses copper(II) sulphate to plate brown copper onto the spoon; Set Q uses silver nitrate to plate shiny grey silver onto the key.",
      ms: "Set P menggunakan kuprum(II) sulfat menghasilkan enapan kuprum perang; Set Q menggunakan argentum nitrat menghasilkan enapan argentum kelabu.",
    },
  },
  {
    id: "chem-2022-k1-17",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q17",
    question: {
      en: "Diagram 8 shows the structural formula of butanoic acid (CH₃CH₂CH₂COOH). What product is formed when it reacts with an alcohol that has 3 carbon atoms per molecule?",
      ms: "Rajah 8 menunjukkan formula struktur asid butanoik (CH₃CH₂CH₂COOH). Apakah hasil apabila ia bertindak balas dengan alkohol yang mempunyai 3 atom karbon per molekul?",
    },
    options: [
      { id: "a", text: { en: "Propanol", ms: "Propanol" }, correct: false },
      { id: "b", text: { en: "Butanoic acid", ms: "Asid butanoik" }, correct: false },
      { id: "c", text: { en: "Propyl butanoate", ms: "Propil butanoat" }, correct: true },
      { id: "d", text: { en: "Butyl propanoate", ms: "Butil propanoat" }, correct: false },
    ],
    explanation: {
      en: "Propanol (3 carbons) + Butanoic acid (4 carbons) → Propyl butanoate + water.",
      ms: "Propanol (3 karbon) + Asid butanoik (4 karbon) menghasilkan ester propil butanoat.",
    },
  },
  {
    id: "chem-2022-k1-18",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q18",
    question: {
      en: "Diagram 9 shows hydrocarbon Q: H–C≡C–CH(CH₃)–CH₃. What is the IUPAC name of Q?",
      ms: "Rajah 9 menunjukkan formula struktur hidrokarbon Q: H–C≡C–CH(CH₃)–CH₃. Apakah nama IUPAC bagi Q?",
    },
    options: [
      { id: "a", text: { en: "2-methylbut-3-yne", ms: "2-metilbut-3-una" }, correct: false },
      { id: "b", text: { en: "3-methylbut-1-yne", ms: "3-metilbut-1-una" }, correct: true },
      { id: "c", text: { en: "1,1-dimethylprop-2-yne", ms: "1,1-dimetilprop-2-una" }, correct: false },
      { id: "d", text: { en: "3,3-dimethylprop-1-yne", ms: "3,3-dimetilprop-1-una" }, correct: false },
    ],
    explanation: {
      en: "Number the 4-carbon chain from the end nearest the C≡C triple bond (C1≡C2–C3(CH₃)–C4). Thus the triple bond is at C1 and the methyl branch is at C3: 3-methylbut-1-yne.",
      ms: "Rantai terpanjang mempunyai 4 karbon; penomboran bermula dari hujung terdekat ikatan ganda tiga (C1), maka cabang metil berada pada C3: 3-metilbut-1-una.",
    },
  },
  {
    id: "chem-2022-k1-19",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q19",
    question: {
      en: "Cracking of heptane: C₇H₁₆ —(Al₂O₃/SiO₂)→ C₂H₄ + J. What is the structural formula of J?",
      ms: "Peretakan heptana: C₇H₁₆ —(Al₂O₃/SiO₂)→ C₂H₄ + J. Apakah formula struktur bagi J?",
    },
    options: [
      { id: "a", text: { en: "Pent-2-yne (5 carbons with C≡C triple bond)", ms: "Pent-2-una (5 karbon dengan ikatan ganda tiga)" }, correct: false },
      { id: "b", text: { en: "Pent-1-ene (5 carbons with C=C double bond)", ms: "Pent-1-ena (5 karbon dengan ikatan ganda dua)" }, correct: false },
      { id: "c", text: { en: "Pentane (5 carbons with all C–C single bonds, C₅H₁₂)", ms: "Pentana (5 karbon dengan semua ikatan tunggal, C₅H₁₂)" }, correct: true },
      { id: "d", text: { en: "2,2-dimethylbutane (6 carbons)", ms: "2,2-dimetilbutana (6 karbon)" }, correct: false },
    ],
    explanation: {
      en: "Balancing atoms: C₇H₁₆ − C₂H₄ = C₅H₁₂ (pentane, saturated alkane with 5 carbons and 12 hydrogens).",
      ms: "Mengimbangi persamaan: C₇H₁₆ → C₂H₄ + C₅H₁₂ (pentana, alkana 5 karbon).",
    },
  },
  {
    id: "chem-2022-k1-20",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q20",
    question: {
      en: "Which pair is correct for the molecular formula and type of bond of an alkyne?",
      ms: "Pasangan manakah yang betul bagi formula molekul dan jenis ikatan bagi alkuna?",
    },
    options: [
      { id: "a", text: { en: "C₃H₆ | Double bond", ms: "C₃H₆ | Ikatan ganda dua" }, correct: false },
      { id: "b", text: { en: "C₄H₆ | Double bond", ms: "C₄H₆ | Ikatan ganda dua" }, correct: false },
      { id: "c", text: { en: "C₅H₈ | Triple bond", ms: "C₅H₈ | Ikatan ganda tiga" }, correct: true },
      { id: "d", text: { en: "C₆H₁₂ | Triple bond", ms: "C₆H₁₂ | Ikatan ganda tiga" }, correct: false },
    ],
    explanation: {
      en: "Alkynes have general formula CₙH₂ₙ₋₂ and contain a carbon-carbon triple bond. For n = 5, C₅H₈ with a triple bond.",
      ms: "Alkuna mempunyai formula am CₙH₂ₙ₋₂ (C₅H₈) dan ikatan ganda tiga antara atom karbon.",
    },
  },
  {
    id: "chem-2022-k1-21",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q21",
    question: {
      en: "Which conditions are used in the hydration process of ethene?",
      ms: "Keadaan manakah yang digunakan dalam proses penghidratan etena?",
    },
    options: [
      { id: "a", text: { en: "Concentrated sulphuric acid | 27°C", ms: "Asid sulfurik pekat | 27°C" }, correct: false },
      { id: "b", text: { en: "Phosphoric acid | 300°C", ms: "Asid fosforik | 300°C" }, correct: true },
      { id: "c", text: { en: "Nickel | 180°C", ms: "Nikel | 180°C" }, correct: false },
      { id: "d", text: { en: "Iron | 450°C", ms: "Ferum | 450°C" }, correct: false },
    ],
    explanation: {
      en: "Hydration of ethene uses phosphoric acid (H₃PO₄) catalyst at 300°C and 60 atm.",
      ms: "Penghidratan etena menggunakan mangkin asid fosforik pada suhu 300°C.",
    },
  },
  {
    id: "chem-2022-k1-22",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q22",
    question: {
      en: "Diagram 10 shows an energy level diagram where products (2XY) are higher in energy than reactants (X₂ + Y₂), with ΔH = +z kJ mol⁻¹. Which statement explains the reaction?",
      ms: "Rajah 10 menunjukkan rajah aras tenaga di mana aras hasil (2XY) lebih tinggi daripada bahan (X₂ + Y₂) dengan ΔH = +z kJ mol⁻¹. Pernyataan manakah betul?",
    },
    options: [
      { id: "a", text: { en: "Reaction between X₂ and Y₂ to form XY is an exothermic reaction", ms: "Tindak balas X₂ dan Y₂ ialah tindak balas eksotermik" }, correct: false },
      { id: "b", text: { en: "When 1 mol X₂ and 1 mol Y₂ react to form 2 mol XY, z kJ of heat energy is released", ms: "Sebanyak z kJ tenaga haba dibebaskan apabila 2 mol XY terbentuk" }, correct: false },
      { id: "c", text: { en: "Total energy content for X₂ and Y₂ is higher than total energy content for XY", ms: "Jumlah kandungan tenaga X₂ dan Y₂ lebih tinggi daripada XY" }, correct: false },
      { id: "d", text: { en: "When X₂ and Y₂ react, the temperature of mixture decreases", ms: "Semasa X₂ dan Y₂ bertindak balas, suhu campuran menurun" }, correct: true },
    ],
    explanation: {
      en: "ΔH = +z kJ mol⁻¹ indicates an endothermic reaction that absorbs heat from the surroundings, causing the temperature of the mixture to decrease.",
      ms: "ΔH bertanda positif menunjukkan tindak balas endotermik yang menyerap haba daripada persekitaran, menyebabkan suhu campuran menurun.",
    },
  },
  {
    id: "chem-2022-k1-23",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q23",
    question: {
      en: "Diagram 11 shows displacement experiments with XSO₄ solution: Set I (Metal M + XSO₄ → brown solid deposited) and Set II (Metal N + XSO₄; note reprinted booklet duplicated brown solid label). Based on the exam options, which statement is correct?",
      ms: "Rajah 11 menunjukkan eksperimen penyesaran menggunakan larutan XSO₄: Set I (Logam M → enapan perang) dan Set II (Logam N; nota: cetakan ulang mengulang label Set I). Pernyataan manakah betul?",
    },
    options: [
      { id: "a", text: { en: "M is more electropositive than N", ms: "M lebih elektropositif daripada N" }, correct: false },
      { id: "b", text: { en: "N is the most electropositive", ms: "N paling elektropositif" }, correct: false },
      { id: "c", text: { en: "X is more electropositive than M and N", ms: "X lebih elektropositif daripada M dan N" }, correct: false },
      { id: "d", text: { en: "X is more electropositive than N but less electropositive than M", ms: "X lebih elektropositif daripada N tetapi kurang elektropositif daripada M" }, correct: true },
    ],
    explanation: {
      en: "In the original SPM 2022 item, M displaces X from XSO₄ (M > X) while N cannot displace X (X > N), giving the electropositivity order M > X > N.",
      ms: "M dapat menyesarkan X daripada larutan garamnya (M > X) manakala N tidak dapat menyesarkan X (X > N), maka M > X > N.",
    },
  },
  {
    id: "chem-2022-k1-24",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q24",
    question: {
      en: "Reaction between acid X and NaOH releases 114 kJ of heat, whereas acid Z and NaOH releases 57 kJ of heat. Which row correctly matches X, Z (printed Y), and basicity of acid Z?",
      ms: "Tindak balas asid X + NaOH membebaskan 114 kJ haba manakala asid Z + NaOH membebaskan 57 kJ haba. Padanan manakah betul?",
    },
    options: [
      { id: "a", text: { en: "X: Hydrochloric acid | Z: Sulphuric acid | Basicity of Z: Diprotic", ms: "X: Asid hidroklorik | Z: Asid sulfurik | Kebesan Z: Diprotik" }, correct: false },
      { id: "b", text: { en: "X: Ethanoic acid | Z: Hydrochloric acid | Basicity of Z: Monoprotic", ms: "X: Asid etanoik | Z: Asid hidroklorik | Kebesan Z: Monoprotik" }, correct: false },
      { id: "c", text: { en: "X: Sulphuric acid | Z: Hydrochloric acid | Basicity of Z: Monoprotic", ms: "X: Asid sulfurik | Z: Asid hidroklorik | Kebesan Z: Monoprotik" }, correct: true },
      { id: "d", text: { en: "X: Ethanoic acid | Z: Sulphuric acid | Basicity of Z: Diprotic", ms: "X: Asid etanoik | Z: Asid sulfurik | Kebesan Z: Diprotik" }, correct: false },
    ],
    explanation: {
      en: "114 kJ = 2 × 57 kJ → strong diprotic acid (sulphuric acid, H₂SO₄). 57 kJ → strong monoprotic acid (hydrochloric acid, HCl).",
      ms: "114 kJ (2 × 57 kJ) ialah asid sulfurik (dwiprotik kuat); 57 kJ ialah asid hidroklorik (monoprotik kuat).",
    },
  },
  {
    id: "chem-2022-k1-25",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q25",
    question: {
      en: "Diagram 12 tests elasticity of rubber P and rubber Q with a 50 g weight. Q remained elongated after the weight was removed while P returned to its original length. What is Q?",
      ms: "Rajah 12 menguji kekenyalan getah P dan getah Q dengan pemberat 50 g. Q kekal memanjang selepas pemberat dikeluarkan manakala P kembali ke panjang asal. Apakah Q?",
    },
    options: [
      { id: "a", text: { en: "Polyisoprene", ms: "Poliisoprena" }, correct: true },
      { id: "b", text: { en: "Polychloroprene", ms: "Polikloroprena" }, correct: false },
      { id: "c", text: { en: "Silicone rubber", ms: "Getah silikon" }, correct: false },
      { id: "d", text: { en: "Nitrile rubber", ms: "Getah nitril" }, correct: false },
    ],
    explanation: {
      en: "Unvulcanised natural rubber (polyisoprene) is less elastic because its polymer chains slide past each other without sulphur cross-links and fail to return fully to their original shape.",
      ms: "Getah asli tak tervulkan (poliisoprena) kurang kenyal kerana rantai polimernya mudah menggelongsor tanpa rangkai silang sulfur.",
    },
  },
  {
    id: "chem-2022-k1-26",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q26",
    question: {
      en: "Diagram 13 shows Chef Karim saying 'This food is lack of taste' and Chef Osman replying 'Maybe I forgot to put in an ingredient just now'. Which food additive did Chef Osman forget?",
      ms: "Rajah 13 menunjukkan Cef Karim berkata makanan kekurangan rasa dan Cef Osman terlupa memasukkan sesuatu bahan. Bahan manakah dimaksudkan?",
    },
    options: [
      { id: "a", text: { en: "Aspartame", ms: "Aspartam" }, correct: true },
      { id: "b", text: { en: "Pectin", ms: "Pektin" }, correct: false },
      { id: "c", text: { en: "Lecithin", ms: "Lesitin" }, correct: false },
      { id: "d", text: { en: "Benzoic acid", ms: "Asid benzoik" }, correct: false },
    ],
    explanation: {
      en: "Aspartame is a sweetener (flavouring additive) that enhances taste. Pectin is a thickener, lecithin is an emulsifier, and benzoic acid is a preservative.",
      ms: "Aspartam ialah pemanis yang menambah rasa makanan (pektin: pemekat; lesitin: pengemulsi; asid benzoik: pengawet).",
    },
  },
  {
    id: "chem-2022-k1-27",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q27",
    question: {
      en: "Diagram 14 shows cucumber slices turning brownish after being left overnight. If Suraya uses the fruit to produce a cosmetic product, what basic ingredient should be added to overcome this spoilage problem?",
      ms: "Rajah 14 menunjukkan hirisan timun menjadi keperangan semalaman. Jika Suraya menghasilkan produk kosmetik menggunakan buah itu, bahan asas apakah perlu ditambah?",
    },
    options: [
      { id: "a", text: { en: "Emulsifier", ms: "Pengemulsi" }, correct: false },
      { id: "b", text: { en: "Thickener", ms: "Pemekat" }, correct: false },
      { id: "c", text: { en: "Preservative", ms: "Pengawet" }, correct: true },
      { id: "d", text: { en: "Moisturiser", ms: "Pelembap" }, correct: false },
    ],
    explanation: {
      en: "Preservatives are basic cosmetic ingredients added to prevent microbial growth and spoilage, extending the product's shelf life.",
      ms: "Pengawet ditambah ke dalam produk kosmetik untuk mencegah kerosakan dan memanjangkan jangka hayat produk.",
    },
  },
  {
    id: "chem-2022-k1-28",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q28",
    question: {
      en: "Diagram 15 shows a shirt (textile product) from a factory. How does nanotechnology enhance the quality of this textile product?",
      ms: "Rajah 15 menunjukkan sehelai baju daripada sebuah kilang. Bagaimanakah aplikasi teknologi nano meningkatkan kualiti produk tersebut?",
    },
    options: [
      { id: "a", text: { en: "Make a product with anti-wrinkles property", ms: "Menjadikan produk bersifat anti kedut" }, correct: true },
      { id: "b", text: { en: "Ensure a product that is easily stretchable", ms: "Memastikan produk mudah meregang" }, correct: false },
      { id: "c", text: { en: "Manufacture a product that has more neat stitching", ms: "Menghasilkan produk dengan jahitan lebih kemas" }, correct: false },
      { id: "d", text: { en: "Produce a product with variety of more attractive colours", ms: "Mengeluarkan produk dengan pelbagai warna menarik" }, correct: false },
    ],
    explanation: {
      en: "In the textile industry (KSSM F5 Ch. 5.5), nanoparticles embedded in fabrics produce anti-wrinkle, water-repellent, and stain-resistant clothing.",
      ms: "Dalam industri tekstil, zarah nano menghasilkan fabrik bersifat anti kedut, kalis air dan kalis kotoran.",
    },
  },
  {
    id: "chem-2022-k1-29",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q29",
    question: {
      en: "Substance Q has very low electrical resistance, burns at a lower temperature, and is the most reactive carbon allotrope. What is Q?",
      ms: "Bahan Q mempunyai rintangan elektrik sangat rendah, terbakar pada suhu lebih rendah, dan merupakan alotrop karbon paling reaktif. Apakah Q?",
    },
    options: [
      { id: "a", text: { en: "Diamond", ms: "Berlian" }, correct: false },
      { id: "b", text: { en: "Graphene", ms: "Grafen" }, correct: true },
      { id: "c", text: { en: "Graphite", ms: "Grafit" }, correct: false },
      { id: "d", text: { en: "Carbon", ms: "Karbon" }, correct: false },
    ],
    explanation: {
      en: "Graphene is a single-layer 2D carbon allotrope known for ultra-low electrical resistance, lower burning temperature, and being the most reactive carbon allotrope.",
      ms: "Grafen ialah alotrop karbon paling reaktif dengan rintangan elektrik yang sangat rendah.",
    },
  },
  {
    id: "chem-2022-k1-30",
    type: "KBAT",
    yearTag: "SPM 2022 K1 • Q30",
    question: {
      en: "What is the number of magnesium ions found in 8.88 g of magnesium nitrate, Mg(NO₃)₂? [N = 14, O = 16, Mg = 24; Nₐ = 6.02 × 10²³ mol⁻¹]",
      ms: "Berapakah bilangan ion magnesium dalam 8.88 g magnesium nitrat, Mg(NO₃)₂? [N = 14, O = 16, Mg = 24; Nₐ = 6.02 × 10²³ mol⁻¹]",
    },
    options: [
      { id: "a", text: { en: "9.90 × 10²²", ms: "9.90 × 10²²" }, correct: false },
      { id: "b", text: { en: "6.22 × 10²²", ms: "6.22 × 10²²" }, correct: false },
      { id: "c", text: { en: "4.05 × 10²²", ms: "4.05 × 10²²" }, correct: false },
      { id: "d", text: { en: "3.61 × 10²²", ms: "3.61 × 10²²" }, correct: true },
    ],
    explanation: {
      en: "RFM of Mg(NO₃)₂ = 24 + 2(14 + 48) = 148. n = 8.88 / 148 = 0.06 mol. Number of Mg²⁺ ions = 0.06 × 6.02 × 10²³ = 3.612 × 10²² ≈ 3.61 × 10²².",
      ms: "JMR Mg(NO₃)₂ = 148. Bil mol = 8.88 / 148 = 0.06 mol. Bilangan ion Mg²⁺ = 0.06 × 6.02 × 10²³ = 3.61 × 10²².",
    },
  },
  {
    id: "chem-2022-k1-31",
    type: "KBAT",
    yearTag: "SPM 2022 K1 • Q31",
    question: {
      en: "When 1.50 g of element X is burnt completely, 3.2 g of oxide of X is formed. What is the empirical formula of the oxide? [Relative atomic mass: X = 31, O = 16]",
      ms: "Apabila 1.50 g unsur X terbakar lengkap, 3.2 g oksida X terbentuk. Apakah formula empirik bagi oksida tersebut? [X = 31, O = 16]",
    },
    options: [
      { id: "a", text: { en: "XO₂", ms: "XO₂" }, correct: true },
      { id: "b", text: { en: "X₂O", ms: "X₂O" }, correct: false },
      { id: "c", text: { en: "X₂O₄", ms: "X₂O₄" }, correct: false },
      { id: "d", text: { en: "X₄O₂", ms: "X₄O₂" }, correct: false },
    ],
    explanation: {
      en: "Mass of O = 3.2 − 1.50 = 1.70 g. n(X) = 1.50 / 31 ≈ 0.0484 mol; n(O) = 1.70 / 16 = 0.106 mol. Ratio X:O ≈ 1:2, giving empirical formula XO₂ (X₂O₄ simplifies to XO₂).",
      ms: "Jisim O = 1.70 g. Mol X = 1.50/31 ≈ 0.0484; mol O = 1.70/16 = 0.106. Nisbah teringkas ≈ 1:2 → XO₂.",
    },
  },
  {
    id: "chem-2022-k1-32",
    type: "KBAT",
    yearTag: "SPM 2022 K1 • Q32",
    question: {
      en: "Fertiliser R (26.17% N, 7.48% H, 66.35% X by mass) is produced from HX acid and ammonia gas. What mass of NH₃ is needed to produce 17.665 g of fertiliser R? [H = 1, N = 14, X = 35.5]",
      ms: "Baja R (26.17% N, 7.48% H, 66.35% X) dihasilkan daripada asid HX dan gas ammonia. Berapakah jisim gas ammonia diperlukan untuk menghasilkan 17.665 g baja R? [H=1, N=14, X=35.5]",
    },
    options: [
      { id: "a", text: { en: "1.51 g", ms: "1.51 g" }, correct: false },
      { id: "b", text: { en: "1.60 g", ms: "1.60 g" }, correct: false },
      { id: "c", text: { en: "5.61 g", ms: "5.61 g" }, correct: true },
      { id: "d", text: { en: "5.96 g", ms: "5.96 g" }, correct: false },
    ],
    explanation: {
      en: "Mole ratio N:H:X = (26.17/14):(7.48/1):(66.35/35.5) = 1.87:7.48:1.87 = 1:4:1 → NH₄X (RFM = 14 + 4 + 35.5 = 53.5). n(R) = 17.665 / 53.5 = 0.33 mol → m(NH₃) = 0.33 × 17 = 5.61 g.",
      ms: "Formula empirik R ialah NH₄X (JMR = 53.5). Mol R = 17.665 / 53.5 = 0.33 mol → jisim NH₃ = 0.33 × 17 = 5.61 g.",
    },
  },
  {
    id: "chem-2022-k1-33",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q33",
    question: {
      en: "Diagram 17 shows 100 cm³ of 0.1 mol dm⁻³ nitric acid in a volumetric flask. What is the pH value of the solution?",
      ms: "Rajah 17 menunjukkan 100 cm³ asid nitrik 0.1 mol dm⁻³. Berapakah nilai pH larutan itu?",
    },
    options: [
      { id: "a", text: { en: "1", ms: "1" }, correct: true },
      { id: "b", text: { en: "2", ms: "2" }, correct: false },
      { id: "c", text: { en: "12", ms: "12" }, correct: false },
      { id: "d", text: { en: "13", ms: "13" }, correct: false },
    ],
    explanation: {
      en: "HNO₃ is a strong monoprotic acid, so [H⁺] = 0.1 mol dm⁻³ and pH = −log₁₀(0.1) = 1.",
      ms: "HNO₃ ialah asid monoprotik kuat, maka [H⁺] = 0.1 mol dm⁻³ dan pH = −log(0.1) = 1.",
    },
  },
  {
    id: "chem-2022-k1-34",
    type: "KBAT",
    yearTag: "SPM 2022 K1 • Q34",
    question: {
      en: "Lithium reacts with oxygen (Reaction I) to give 3.75 g of solid Z (Li₂O). What mass of solid Y (LiCl) is formed when the same mass of lithium reacts with chlorine (Reaction II)? [Li = 7, O = 16, Cl = 35.5]",
      ms: "Litium bertindak balas dengan oksigen menghasilkan 3.75 g pepejal Z (Li₂O). Berapakah jisim pepejal Y (LiCl) apabila jisim litium yang sama bertindak balas dengan klorin?",
    },
    options: [
      { id: "a", text: { en: "5.312 g", ms: "5.312 g" }, correct: false },
      { id: "b", text: { en: "10.625 g", ms: "10.625 g" }, correct: true },
      { id: "c", text: { en: "21.250 g", ms: "21.250 g" }, correct: false },
      { id: "d", text: { en: "47.600 g", ms: "47.600 g" }, correct: false },
    ],
    explanation: {
      en: "n(Li₂O) = 3.75 / (14 + 16) = 0.125 mol → n(Li) = 2 × 0.125 = 0.25 mol. In 2Li + Cl₂ → 2LiCl, n(LiCl) = 0.25 mol → Mass = 0.25 × (7 + 35.5) = 10.625 g.",
      ms: "Mol Li₂O = 3.75 / 30 = 0.125 mol → mol Li = 0.25 mol → mol LiCl = 0.25 mol → jisim = 0.25 × 42.5 = 10.625 g.",
    },
  },
  {
    id: "chem-2022-k1-35",
    type: "KBAT",
    yearTag: "SPM 2022 K1 • Q35",
    question: {
      en: "The ionic equation represents a redox reaction: 2XO₄⁻ + 16H⁺ + 10Br⁻ → 2X²⁺ + 8H₂O + 5Br₂. What is the change of oxidation number of X?",
      ms: "Persamaan ion: 2XO₄⁻ + 16H⁺ + 10Br⁻ → 2X²⁺ + 8H₂O + 5Br₂. Apakah perubahan nombor pengoksidaan bagi X?",
    },
    options: [
      { id: "a", text: { en: "+7 to +4", ms: "+7 kepada +4" }, correct: false },
      { id: "b", text: { en: "+7 to +2", ms: "+7 kepada +2" }, correct: true },
      { id: "c", text: { en: "+6 to +4", ms: "+6 kepada +4" }, correct: false },
      { id: "d", text: { en: "+6 to +2", ms: "+6 kepada +2" }, correct: false },
    ],
    explanation: {
      en: "In XO₄⁻: x + 4(−2) = −1 → x = +7. In X²⁺, oxidation number is +2. Thus X changes from +7 to +2.",
      ms: "Dalam XO₄⁻, nombor pengoksidaan X ialah +7 dan dalam X²⁺ ialah +2. Maka perubahan ialah +7 kepada +2.",
    },
  },
  {
    id: "chem-2022-k1-36",
    type: "KBAT",
    yearTag: "SPM 2022 K1 • Q36",
    question: {
      en: "Diagram 19 & Table 3 show bond energies for X₂ + Y₂ → 2XY: X–X = 160 kJ mol⁻¹, X–Y = 201 kJ mol⁻¹, Y–Y = 204 kJ mol⁻¹. What is the enthalpy change Z?",
      ms: "Rajah 19 & Jadual 3 menunjukkan tenaga ikatan bagi X₂ + Y₂ → 2XY: X–X = 160, X–Y = 201, Y–Y = 204 kJ mol⁻¹. Apakah nilai Z?",
    },
    options: [
      { id: "a", text: { en: "−38 kJ mol⁻¹", ms: "−38 kJ mol⁻¹" }, correct: true },
      { id: "b", text: { en: "+38 kJ mol⁻¹", ms: "+38 kJ mol⁻¹" }, correct: false },
      { id: "c", text: { en: "−163 kJ mol⁻¹", ms: "−163 kJ mol⁻¹" }, correct: false },
      { id: "d", text: { en: "+163 kJ mol⁻¹", ms: "+163 kJ mol⁻¹" }, correct: false },
    ],
    explanation: {
      en: "Bonds broken = 160 + 204 = 364 kJ mol⁻¹. Bonds formed = 2 × 201 = 402 kJ mol⁻¹. ΔH = 364 − 402 = −38 kJ mol⁻¹.",
      ms: "Tenaga pemecahan ikatan = 160 + 204 = 364 kJ; pembentukan ikatan = 2(201) = 402 kJ. ΔH = 364 − 402 = −38 kJ mol⁻¹.",
    },
  },
  {
    id: "chem-2022-k1-37",
    type: "KBAT",
    yearTag: "SPM 2022 K1 • Q37",
    question: {
      en: "Given that the heat of combustion for butan-1-ol (C₄H₉OH) is −2675 kJ mol⁻¹ [H = 1, C = 12, O = 16], what is the fuel value for butan-1-ol?",
      ms: "Diberi haba pembakaran butan-1-ol ialah −2675 kJ mol⁻¹ [H = 1, C = 12, O = 16]. Apakah nilai bahan api bagi butan-1-ol?",
    },
    options: [
      { id: "a", text: { en: "55.73 kJ g⁻¹", ms: "55.73 kJ g⁻¹" }, correct: false },
      { id: "b", text: { en: "46.93 kJ g⁻¹", ms: "46.93 kJ g⁻¹" }, correct: false },
      { id: "c", text: { en: "41.15 kJ g⁻¹", ms: "41.15 kJ g⁻¹" }, correct: false },
      { id: "d", text: { en: "36.15 kJ g⁻¹", ms: "36.15 kJ g⁻¹" }, correct: true },
    ],
    explanation: {
      en: "Molar mass of C₄H₉OH = 4(12) + 10(1) + 16 = 74 g mol⁻¹. Fuel value = 2675 / 74 = 36.15 kJ g⁻¹.",
      ms: "Jisim molar C₄H₉OH = 74 g mol⁻¹. Nilai bahan api = 2675 / 74 = 36.15 kJ g⁻¹.",
    },
  },
  {
    id: "chem-2022-k1-38",
    type: "KBAT",
    yearTag: "SPM 2022 K1 • Q38",
    question: {
      en: "Ba(NO₃)₂ + Na₂SO₄ → BaSO₄ + 2NaNO₃ (ΔH = −42 kJ mol⁻¹). When 100 cm³ of each solution is mixed, temperature rises by 3°C. What mass of BaSO₄ precipitate is formed? [c = 4.2 J g⁻¹ °C⁻¹, ρ = 1 g cm⁻³; Ba=137, S=32, O=16]",
      ms: "Ba(NO₃)₂ + Na₂SO₄ → BaSO₄ + 2NaNO₃ (ΔH = −42 kJ mol⁻¹). Apabila 100 cm³ setiap larutan dicampurkan, suhu meningkat 3°C. Berapakah jisim mendakan BaSO₄ terbentuk?",
    },
    options: [
      { id: "a", text: { en: "2.55 g", ms: "2.55 g" }, correct: false },
      { id: "b", text: { en: "6.99 g", ms: "6.99 g" }, correct: false },
      { id: "c", text: { en: "10.20 g", ms: "10.20 g" }, correct: false },
      { id: "d", text: { en: "13.98 g", ms: "13.98 g" }, correct: true },
    ],
    explanation: {
      en: "Total volume = 200 cm³ (200 g). Q = 200 × 4.2 × 3 = 2520 J = 2.52 kJ. n(BaSO₄) = 2.52 / 42 = 0.06 mol. Mass = 0.06 × (137 + 32 + 64) = 0.06 × 233 = 13.98 g.",
      ms: "Q = 200 × 4.2 × 3 = 2.52 kJ. Mol BaSO₄ = 2.52 / 42 = 0.06 mol. Jisim = 0.06 × 233 = 13.98 g.",
    },
  },
  {
    id: "chem-2022-k1-39",
    type: "KBAT",
    yearTag: "SPM 2022 K1 • Q39",
    question: {
      en: "Diagram 20 compares Exp I (solid Q + X mol dm⁻³ HCl at 30°C) and Exp II (solid Q + Y mol dm⁻³ HCl at 30°C). Exp III repeats Exp I using crushed solid Q and double the temperature. Which graph of gas volume vs time represents I, II, and III?",
      ms: "Rajah 20 membandingkan Eksperimen I (pepejal Q + HCl X M, 30°C) dan II (Q + HCl Y M, 30°C). Eksperimen III mengulang I dengan Q dihancurkan dan suhu digandakan. Graf manakah betul?",
    },
    options: [
      { id: "a", text: { en: "III steepest, then II, then I; all three reach the same maximum volume", ms: "III paling curam, diikuti II, kemudian I; semua mencapai isi padu maksimum sama" }, correct: false },
      { id: "b", text: { en: "III steepest, I slower (both reach the same higher volume); II slowest with half the maximum volume", ms: "III paling curam, I lebih perlahan (isi padu sama tinggi); II paling perlahan dengan isi padu separuh" }, correct: true },
      { id: "c", text: { en: "III highest volume, I middle volume, II lowest volume", ms: "III isi padu tertinggi, I sederhana, II terendah" }, correct: false },
      { id: "d", text: { en: "I highest volume, III middle volume, II lowest volume", ms: "I isi padu tertinggi, III sederhana, II terendah" }, correct: false },
    ],
    explanation: {
      en: "Exp III uses the same HCl concentration (X) and volume as Exp I, so it reaches the same final volume as I, but faster (crushed Q + higher temperature → steepest gradient). Exp II uses lower acid concentration Y, giving a slower rate and lower final volume.",
      ms: "Eksperimen III menggunakan kepekatan asid sama dengan I maka isi padu akhir sama dengan I tetapi kadar lebih tinggi (kecerunan paling curam). Eksperimen II berkepekatan lebih rendah mempunyai kadar dan isi padu lebih rendah.",
    },
  },
  {
    id: "chem-2022-k1-40",
    type: "SELECT",
    yearTag: "SPM 2022 K1 • Q40",
    question: {
      en: "Diagram 21 shows white solid XCl₂ and white solid XI₂ heated in water to form colourless solutions; after cooling for 5 minutes, Set 1 gives a white solid and Set 2 gives a yellow solid. What is metal X?",
      ms: "Rajah 21 menunjukkan pepejal putih XCl₂ dan XI₂ dipanaskan dalam air menjadi larutan tidak berwarna; selepas 5 minit, Set 1 membentuk pepejal putih dan Set 2 membentuk pepejal kuning. Apakah logam X?",
    },
    options: [
      { id: "a", text: { en: "Barium", ms: "Barium" }, correct: false },
      { id: "b", text: { en: "Magnesium", ms: "Magnesium" }, correct: false },
      { id: "c", text: { en: "Lead", ms: "Plumbum" }, correct: true },
      { id: "d", text: { en: "Zinc", ms: "Zink" }, correct: false },
    ],
    explanation: {
      en: "Lead(II) chloride (PbCl₂, white) and lead(II) iodide (PbI₂, yellow) are insoluble in cold water, dissolve when heated, and recrystallise upon cooling.",
      ms: "Plumbum(II) klorida (putih) dan plumbum(II) iodida (kuning) tidak larut dalam air sejuk tetapi larut dalam air panas dan terenap semula apabila menyejuk.",
    },
  },
];

export const CHEMISTRY_2022_K2_SECTIONS: Paper2SectionQuestion[] = [
  {
    id: "chem-2022-k2-q1",
    section: "A",
    questionNumber: 1,
    totalMarks: 5,
    stem: {
      en: "Diagram 1 shows part of the Periodic Table of Elements containing Li, Ca, Fe, N, F, and Cl.",
      ms: "Rajah 1 menunjukkan sebahagian daripada Jadual Berkala Unsur yang mengandungi Li, Ca, Fe, N, F dan Cl.",
    },
    parts: [
      { label: "1(a)", prompt: { en: "What is the basic principle used in arrangement of elements in the Periodic Table?", ms: "Apakah prinsip asas yang digunakan dalam penyusunan unsur-unsur dalam Jadual Berkala Unsur?" }, answer: { en: "Increasing order of proton number.", ms: "Susunan mengikut tertib menaik nombor proton." }, marks: 1 },
      { label: "1(b)", prompt: { en: "State the name of the element represented by the symbol Ca.", ms: "Nyatakan nama bagi unsur yang diwakili oleh simbol Ca." }, answer: { en: "Calcium.", ms: "Kalsium." }, marks: 1 },
      { label: "1(c)", prompt: { en: "Arrange the elements of Li, N and F according to atomic size in ascending order.", ms: "Susun unsur Li, N, dan F mengikut saiz atom dalam tertib menaik." }, answer: { en: "F, N, Li.", ms: "F, N, Li." }, marks: 1 },
      { label: "1(d)", prompt: { en: "Write the electron arrangement for atom Cl.", ms: "Tuliskan susunan elektron bagi atom Cl." }, answer: { en: "2.8.7", ms: "2.8.7" }, marks: 1 },
      { label: "1(e)", prompt: { en: "Fe is a transition metal. State one special characteristic of transition metal.", ms: "Fe adalah logam peralihan. Nyatakan satu sifat istimewa bagi logam peralihan." }, answer: { en: "Forms coloured ions/compounds // Acts as a catalyst // Exhibits variable oxidation numbers // Forms complex ions.", ms: "Membentuk ion berwarna // Bertindak sebagai mangkin // Mempunyai lebih daripada satu nombor pengoksidaan // Membentuk ion kompleks." }, marks: 1 },
    ],
  },
  {
    id: "chem-2022-k2-q2",
    section: "A",
    questionNumber: 2,
    totalMarks: 5,
    stem: {
      en: "Diagram 2 shows Reaction I (Pb(NO₃)₂ + ZnSO₄ → Solid X) and Reaction II (CuCl₂ + Na₂CO₃ → Solution Y + precipitate).",
      ms: "Rajah 2 menunjukkan Tindak balas I (Pb(NO₃)₂ + ZnSO₄ → Pepejal X) dan Tindak balas II (CuCl₂ + Na₂CO₃ → Larutan Y + mendakan).",
    },
    parts: [
      { label: "2(a)", prompt: { en: "State the name of reaction to prepare the insoluble salt.", ms: "Nyatakan nama tindak balas bagi menyediakan garam tak terlarutkan itu." }, answer: { en: "Double decomposition reaction (precipitation reaction).", ms: "Tindak balas penguraian ganda dua (pemendakan)." }, marks: 1 },
      { label: "2(b)", prompt: { en: "Write the formula of the cation and anion in lead(II) nitrate, Pb(NO₃)₂.", ms: "Tulis formula bagi kation dan anion dalam plumbum(II) nitrat, Pb(NO₃)₂." }, answer: { en: "Cation: Pb²⁺; Anion: NO₃⁻.", ms: "Kation: Pb²⁺; Anion: NO₃⁻." }, marks: 2 },
      { label: "2(c)(i)-(ii)", prompt: { en: "Identify Solid X and Solution Y.", ms: "Kenal pasti Pepejal X dan Larutan Y." }, answer: { en: "Solid X: Lead(II) sulphate (PbSO₄); Solution Y: Sodium chloride (NaCl).", ms: "Pepejal X: Plumbum(II) sulfat (PbSO₄); Larutan Y: Natrium klorida (NaCl)." }, marks: 2 },
    ],
  },
  {
    id: "chem-2022-k2-q3",
    section: "A",
    questionNumber: 3,
    totalMarks: 6,
    stem: {
      en: "Diagram 3 shows soap preparation from palm oil and NaOH via saponification, followed by a housewife struggling to wash clothes with soap in hard water.",
      ms: "Rajah 3 menunjukkan penyediaan sabun daripada minyak sawit dan NaOH melalui saponifikasi, serta masalah mencuci pakaian dengan sabun dalam air liat.",
    },
    parts: [
      { label: "3(a)(i)", prompt: { en: "What is meant by soap?", ms: "Apakah yang dimaksudkan dengan sabun?" }, answer: { en: "Sodium or potassium salts of fatty acids.", ms: "Garam natrium atau kalium bagi asid lemak." }, marks: 1 },
      { label: "3(a)(ii)", prompt: { en: "Write the chemical equation for neutralisation of palmitic acid, CH₃(CH₂)₁₄COOH with NaOH.", ms: "Tulis persamaan kimia bagi peneutralan asid palmitik, CH₃(CH₂)₁₄COOH dengan NaOH." }, answer: { en: "CH₃(CH₂)₁₄COOH + NaOH → CH₃(CH₂)₁₄COONa + H₂O", ms: "CH₃(CH₂)₁₄COOH + NaOH → CH₃(CH₂)₁₄COONa + H₂O" }, marks: 1 },
      { label: "3(a)(iii)", prompt: { en: "State the name of the soap formed if NaOH is replaced with KOH.", ms: "Nyatakan nama bagi sabun yang terhasil jika NaOH digantikan dengan KOH." }, answer: { en: "Potassium palmitate.", ms: "Kalium palmitat." }, marks: 1 },
      { label: "3(b)", prompt: { en: "How can you help the housewife overcome using a very large quantity of soap in hard water? Explain.", ms: "Bagaimanakah anda membantu suri rumah mengatasi masalah menggunakan sabun yang banyak dalam air liat? Terangkan." }, answer: { en: "Use detergent instead of soap. Hard water contains Ca²⁺ and Mg²⁺ ions which react with soap to form insoluble scum, wasting soap. Detergent reacts with Ca²⁺/Mg²⁺ to form soluble salts (no scum formed).", ms: "Gunakan detergen. Air liat mengandungi ion Ca²⁺ dan Mg²⁺ yang membentuk kekat dengan sabun. Detergen membentuk garam terlarut dan tidak membentuk kekat." }, marks: 3 },
    ],
  },
  {
    id: "chem-2022-k2-q4",
    section: "A",
    questionNumber: 4,
    totalMarks: 7,
    stem: {
      en: "Table 1 shows particles L (6p, 6e, 6n), M (6p, 6e, 8n), Q (8p, 10e, 8n), and R (12p, 10e, 12n).",
      ms: "Jadual 1 menunjukkan zarah L (6p, 6e, 6n), M (6p, 6e, 8n), Q (8p, 10e, 8n), dan R (12p, 10e, 12n).",
    },
    parts: [
      { label: "4(a)-(b)", prompt: { en: "State the meaning of isotope and choose two particles which are isotopes.", ms: "Nyatakan maksud isotop dan pilih dua zarah yang merupakan isotop." }, answer: { en: "Atoms of the same element with the same proton number (number of protons) but different nucleon numbers (numbers of neutrons). Isotopes: L and M.", ms: "Atom unsur sama dengan bilangan proton sama tetapi bilangan neutron berbeza. Isotop: L dan M." }, marks: 2 },
      { label: "4(c)", prompt: { en: "Write the standard representation for particle M in the form ᴬ_Z X.", ms: "Tulis perwakilan piawai bagi zarah M dalam bentuk ᴬ_Z X." }, answer: { en: "¹⁴₆M", ms: "¹⁴₆M" }, marks: 1 },
      { label: "4(d)", prompt: { en: "Calculate the relative atomic mass of R (²⁴₁₂R: 79.0%, ²⁵₁₂R: 10.0%, ²⁶₁₂R: 11.0%).", ms: "Hitung jisim atom relatif bagi R (²⁴₁₂R: 79.0%, ²⁵₁₂R: 10.0%, ²⁶₁₂R: 11.0%)." }, answer: { en: "RAM = [(79.0×24) + (10.0×25) + (11.0×26)] / 100 = (1896 + 250 + 286) / 100 = 24.32.", ms: "JAR = [(79.0×24) + (10.0×25) + (11.0×26)] / 100 = 24.32." }, marks: 2 },
      { label: "4(e)", prompt: { en: "Draw the electron arrangement of particle Q (8p, 10e).", ms: "Lukis susunan elektron bagi zarah Q (8p, 10e)." }, answer: { en: "Two concentric shells around nucleus with 2 inner electrons and 8 valence electrons (2.8), enclosed in square brackets [ ... ]²⁻.", ms: "Dua petala mengelilingi nukleus (susunan 2.8) di dalam kurungan siku [ ... ]²⁻." }, marks: 2 },
    ],
  },
  {
    id: "chem-2022-k2-q5",
    section: "A",
    questionNumber: 5,
    totalMarks: 8,
    stem: {
      en: "Combustion of butane: C₄H₁₀ + 13/2 O₂ → 4CO₂ + 5H₂O, ΔH = −2880 kJ mol⁻¹. Table 2 lists fuel values: Hydrogen 143, Ethanol 30, Petrol 34 kJ g⁻¹.",
      ms: "Pembakaran gas butana: C₄H₁₀ + 13/2 O₂ → 4CO₂ + 5H₂O, ΔH = −2880 kJ mol⁻¹. Jadual 2 menunjukkan nilai bahan api: Hidrogen 143, Etanol 30, Petrol 34 kJ g⁻¹.",
    },
    parts: [
      { label: "5(a)", prompt: { en: "State the type of reaction for the combustion of butane gas.", ms: "Nyatakan jenis tindak balas bagi pembakaran gas butana." }, answer: { en: "Exothermic reaction.", ms: "Tindak balas eksotermik." }, marks: 1 },
      { label: "5(b)(i)-(ii)", prompt: { en: "Describe the energy level diagram and state one information deduced from it.", ms: "Huraikan rajah aras tenaga dan nyatakan satu maklumat yang dapat dideduksikan daripadanya." }, answer: { en: "Reactants (C₄H₁₀ + 13/2 O₂) higher than products (4CO₂ + 5H₂O) with ΔH = −2880 kJ mol⁻¹. Deduction: 2880 kJ of heat is released when 1 mol of butane burns completely (or total energy of reactants > products).", ms: "Aras tenaga bahan (C₄H₁₀ + 13/2 O₂) lebih tinggi daripada hasil (4CO₂ + 5H₂O), ΔH = −2880 kJ mol⁻¹. Maklumat: 2880 kJ haba dibebaskan apabila 1 mol butana terbakar lengkap." }, marks: 3 },
      { label: "5(b)(iii)", prompt: { en: "48,000 cm³ of butane gas is burned completely at room conditions (Vₘ = 24 dm³ mol⁻¹). Calculate the heat change.", ms: "48 000 cm³ gas butana terbakar lengkap pada keadaan bilik. Hitung perubahan haba." }, answer: { en: "n(C₄H₁₀) = 48.0 / 24 = 2.0 mol. Heat released = 2.0 × 2880 = 5760 kJ (ΔH = −5760 kJ).", ms: "Bil mol butana = 48 / 24 = 2 mol. Haba dibebaskan = 2 × 2880 = 5760 kJ (ΔH = −5760 kJ)." }, marks: 2 },
      { label: "5(c)", prompt: { en: "Based on Table 2, which fuel is better than petrol? Give one reason.", ms: "Berdasarkan Jadual 2, bahan api manakah lebih baik daripada petrol? Berikan satu sebab." }, answer: { en: "Hydrogen; it has a much higher fuel value (143 kJ g⁻¹ vs 34 kJ g⁻¹) and produces only water on combustion (clean fuel).", ms: "Hidrogen; mempunyai nilai bahan api lebih tinggi (143 kJ g⁻¹) dan pembakarannya tidak mencemarkan alam sekitar." }, marks: 2 },
    ],
  },
  {
    id: "chem-2022-k2-q6",
    section: "A",
    questionNumber: 6,
    totalMarks: 9,
    stem: {
      en: "Diagram 4 shows Set I (chlorine water + green FeSO₄ → brown solution) and Set II (Substance X + brown solution → green solution).",
      ms: "Rajah 4 menunjukkan Set I (air klorin + larutan hijau FeSO₄ → larutan perang) dan Set II (Bahan X + larutan perang → larutan hijau).",
    },
    parts: [
      { label: "6(a)", prompt: { en: "What is the meaning of redox reaction?", ms: "Apakah maksud tindak balas redoks?" }, answer: { en: "A chemical reaction in which oxidation and reduction occur simultaneously.", ms: "Tindak balas kimia di mana pengoksidaan dan penurunan berlaku secara serentak." }, marks: 1 },
      { label: "6(b)(i)-(ii)", prompt: { en: "In Set I, state which substance undergoes oxidation and write its oxidation half-equation.", ms: "Dalam Set I, nyatakan bahan yang mengalami pengoksidaan dan tulis setengah persamaan pengoksidaannya." }, answer: { en: "Iron(II) sulphate (Fe²⁺ ion). Half equation: Fe²⁺ → Fe³⁺ + e⁻.", ms: "Ferum(II) sulfat (ion Fe²⁺). Setengah persamaan: Fe²⁺ → Fe³⁺ + e⁻." }, marks: 2 },
      { label: "6(b)(iii)", prompt: { en: "Calculate the oxidation number of sulphur in iron(II) sulphate, FeSO₄.", ms: "Hitung nombor pengoksidaan bagi sulfur dalam larutan ferum(II) sulfat." }, answer: { en: "(+2) + S + 4(−2) = 0 → S = +6.", ms: "(+2) + S + 4(−2) = 0 → S = +6." }, marks: 2 },
      { label: "6(c)(i)-(ii)", prompt: { en: "Suggest substance X, state the role of the green solution in Set I and brown solution in Set II, and write the half-equation for substance X.", ms: "Cadangkan bahan X, nyatakan peranan larutan hijau (Set I) dan larutan perang (Set II), serta tulis setengah persamaan bagi bahan X." }, answer: { en: "Substance X: Zinc powder (or Magnesium / Iron). Green solution (Fe²⁺) in Set I = Reducing agent. Brown solution (Fe³⁺) in Set II = Oxidising agent. Half equation: Zn → Zn²⁺ + 2e⁻.", ms: "Bahan X: Serbuk zink (atau Mg / Fe). Larutan hijau dalam Set I: Agen penurunan. Larutan perang dalam Set II: Agen pengoksidaan. Setengah persamaan: Zn → Zn²⁺ + 2e⁻." }, marks: 4 },
    ],
  },
  {
    id: "chem-2022-k2-q7",
    section: "A",
    questionNumber: 7,
    totalMarks: 10,
    stem: {
      en: "Table 3 lists Polymer Y (plastic bag), Polypropene (carpet), and Polyisoprene (surgical gloves). Diagram 5 compares Latex + Solution L (coagulates) vs Latex + Solution M (does not coagulate). Part (c) discusses plastic straws.",
      ms: "Jadual 3 menyenaraikan Polimer Y (beg plastik), Polipropena (karpet) dan Poliisoprena (sarung tangan). Rajah 5 membandingkan Lateks + Larutan L (menggumpal) dan Larutan M (tidak menggumpal).",
    },
    parts: [
      { label: "7(a)(i)-(ii)", prompt: { en: "State the meaning of polymer and identify polymer Y.", ms: "Nyatakan maksud polimer dan kenal pasti polimer Y." }, answer: { en: "Polymer: Long-chain molecule made up of many repeating small units called monomers. Polymer Y: Polyethene (polythene).", ms: "Polimer: Molekul berantai panjang yang terbina daripada gabungan banyak unit kecil berulang (monomer). Polimer Y: Polietena." }, marks: 2 },
      { label: "7(a)(iii)-(iv)", prompt: { en: "Show how polypropene is produced from its monomer and choose the elastomer polymer.", ms: "Tunjukkan bagaimana polipropena dihasilkan daripada monomernya dan pilih polimer elastomer." }, answer: { en: "n CH₂=CH(CH₃) → –[CH₂–CH(CH₃)]ₙ–. Elastomer: Polyisoprene.", ms: "n CH₂=CH(CH₃) → –[CH₂–CH(CH₃)]ₙ–. Elastomer: Poliisoprena." }, marks: 3 },
      { label: "7(b)", prompt: { en: "Suggest solution L and solution M and explain the difference in observation after 30 minutes.", ms: "Cadangkan larutan L dan larutan M serta terangkan perbezaan pemerhatian selepas 30 minit." }, answer: { en: "L: Ethanoic/methanoic acid — H⁺ ions neutralise negative charges on rubber protein membranes so particles collide, break, and coagulate.\nM: Ammonia solution — OH⁻ ions neutralise acids formed by bacteria, keeping negative charges so rubber particles repel and stay liquid.", ms: "L: Asid etanoik/metanoik — ion H⁺ meneutralkan cas negatif membran protein zarah getah menyebabkan getah menggumpal.\nM: Larutan ammonia — ion OH⁻ meneutralkan asid daripada bakteria supaya zarah kekal bercas negatif dan menolak antara satu sama lain." }, marks: 3 },
      { label: "7(c)", prompt: { en: "Justify the usage of plastic straws and give one reason.", ms: "Wajarkan penggunaan penyedut minuman plastik dan berikan satu sebab." }, answer: { en: "Not justified (avoid using): non-biodegradable and pollutes land/oceans, harming marine life. (Or justified if recycled/reused: lightweight, durable, hygienic).", ms: "Tidak wajar: tidak terbiodegradasikan dan mencemarkan alam sekitar/hidupan marin (atau wajar jika dikitar semula: ringan dan tahan lasak)." }, marks: 2 },
    ],
  },
  {
    id: "chem-2022-k2-q8",
    section: "A",
    questionNumber: 8,
    totalMarks: 10,
    stem: {
      en: "Table 4 compares excess Zn powder + 50 cm³ of 0.1 mol dm⁻³ HCl at 40°C (Set I) and 50°C (Set II). Diagram 6.1 shows Curves I & II (plateau at 2V) and Curve III (steepest, plateau at V). Diagram 6.2 shows antacid tablets.",
      ms: "Jadual 4 membandingkan serbuk zink berlebihan + 50 cm³ HCl 0.1 M pada 40°C (Set I) dan 50°C (Set II). Rajah 6.1 menunjukkan Lengkung I, II (maksimum 2V) dan III (maksimum V). Rajah 6.2 menunjukkan tablet antasid.",
    },
    parts: [
      { label: "8(a)(i)", prompt: { en: "Identify the factor that affects the rate of reaction in Table 4.", ms: "Kenal pasti faktor yang mempengaruhi kadar tindak balas dalam Jadual 4." }, answer: { en: "Temperature of reaction (temperature of hydrochloric acid).", ms: "Suhu tindak balas." }, marks: 1 },
      { label: "8(a)(ii)-(iii)", prompt: { en: "Calculate max volume of H₂ in Set I (Zn + 2HCl → ZnCl₂ + H₂; Vₘ = 24 dm³ mol⁻¹) and state the lighted wooden splinter observation.", ms: "Hitung isi padu maksimum H₂ dalam Set I dan nyatakan pemerhatian ujian kayu uji bernyala." }, answer: { en: "n(HCl) = 0.1×0.05 = 0.005 mol → n(H₂) = 0.0025 mol → V = 0.0025 × 24 = 0.06 dm³ (60 cm³). Observation: 'Pop' sound is heard.", ms: "Mol HCl = 0.005 mol → mol H₂ = 0.0025 mol → V = 0.06 dm³ (60 cm³). Pemerhatian: Bunyi 'pop' terhasil." }, marks: 4 },
      { label: "8(b)", prompt: { en: "Explain how Curve III (faster initial rate, half maximum volume V) is obtained without changing the reactants.", ms: "Terangkan bagaimana Lengkung III (kadar awal lebih tinggi, isi padu maksimum V) diperoleh tanpa mengubah bahan tindak balas." }, answer: { en: "Halve the volume (or concentration) of HCl (e.g. 25 cm³ of 0.1M HCl) so the maximum H₂ volume halves to V, and increase the temperature (>50°C) or add CuSO₄ catalyst so the initial rate is faster.", ms: "Kurangkan isi padu/kepekatan HCl kepada separuh supaya isi padu gas menjadi V, dan tingkatkan suhu melebihi 50°C (atau tambah mangkin) supaya kadar awal lebih cepat." }, marks: 2 },
      { label: "8(c)", prompt: { en: "Should antacid tablets be swallowed or chewed? Justify using rate of reaction.", ms: "Adakah tablet antasid perlu ditelan atau dikunyah? Wajarkan jawapan anda." }, answer: { en: "Chewed. Chewing breaks the tablet into smaller pieces, increasing total surface area exposed to stomach acid, increasing effective collision frequency and neutralisation rate.", ms: "Dikunyah. Mengunyah memecahkan tablet menjadi saiz lebih kecil, meningkatkan jumlah luas permukaan dan frekuensi perlanggaran berkesan dengan asid perut." }, marks: 3 },
    ],
  },
  {
    id: "chem-2022-k2-q9",
    section: "B",
    questionNumber: 9,
    totalMarks: 20,
    stem: {
      en: "Table 6 shows Reaction I (isoprene → polyisoprene) and Reaction II (diol + dicarboxylic acid → polyester + n H₂O). Diagram 8.1 shows vulcanisation with sulphur; Diagram 8.2 compares latex + formic acid (I), latex + ammonia (II), and latex alone (III).",
      ms: "Jadual 6 menunjukkan Tindak balas pempolimeran I dan II. Rajah 8.1 menunjukkan pemvulkanan getah; Rajah 8.2 membandingkan lateks + asid formik (I), ammonia (II), dan lateks sahaja (III).",
    },
    parts: [
      { label: "9(a)", prompt: { en: "State the type of polymerisation in I and II, and compare the two reactions.", ms: "Nyatakan jenis pempolimeran I dan II serta bandingkan kedua-dua tindak balas." }, answer: { en: "I: Addition polymerisation; II: Condensation polymerisation. I uses one monomer type with C=C double bonds and forms no by-product; II uses two different monomer types with two functional groups each and eliminates small molecules (H₂O).", ms: "I: Pempolimeran penambahan; II: Pempolimeran kondensasi. I menggunakan monomer berikatan C=C tanpa hasil sampingan; II melibatkan dua jenis monomer dan menyingkirkan molekul kecil (H₂O)." }, marks: 4 },
      { label: "9(b)(i)-(ii)", prompt: { en: "State two sustainable disposal methods for used tyres and explain them; draw the vulcanised rubber polymer X formed with sulphur.", ms: "Nyatakan dua kaedah pengurusan tayar terpakai dan terangkan; lukis struktur polimer getah tervulkan X." }, answer: { en: "Methods: Recycling/retreading tyres or shredding for road asphalt/playground tiles, and pyrolysis to fuel/carbon black (reduces landfill waste & mosquito breeding). Polymer X: two polyisoprene chains cross-linked via –S–S– disulphide bridges.", ms: "Kaedah: Kitar semula/celup tayar atau pirolisis (mengurangkan pembiakan nyamuk dan pencemaran). Polimer X: dua rantai poliisoprena dirangkai silang oleh atom sulfur (–S–S–)." }, marks: 6 },
      { label: "9(c)", prompt: { en: "Explain differences in observation between Exp I & II, and Exp I & III in Diagram 8.2.", ms: "Terangkan perbezaan pemerhatian antara Eksperimen I & II serta I & III." }, answer: { en: "I vs II: Formic acid gives H⁺ ions that neutralise negative charges on protein membranes → particles collide/break and coagulate in 10 min; Ammonia provides OH⁻ ions that neutralise bacterial acids → negative charges preserved, particles repel, stays liquid after 1 day.\nI vs III: Formic acid gives immediate high [H⁺] (10 min), whereas in III bacteria slowly produce lactic acid over 1 day before coagulating.", ms: "I vs II: Asid formik membekalkan ion H⁺ yang meneutralkan cas negatif membran protein (menggumpal dalam 10 minit); ammonia membekalkan ion OH⁻ untuk menghalang penggumpalan.\nI vs III: Asid formik membekalkan ion H⁺ serta-merta manakala dalam III bakteria mengambil masa 1 hari menghasilkan asid laktik." }, marks: 10 },
    ],
  },
  {
    id: "chem-2022-k2-q10",
    section: "B",
    questionNumber: 10,
    totalMarks: 20,
    stem: {
      en: "Diagram 8 shows Compound A (non-conductor) and Compound B (conductor). Table 5 lists X (Period 2, Group 14), Y (Period 3, Group 2), and Z (Period 3, Group 17). Part (b) tests hydrogen bonding in H₂O and dative bonding in H₃O⁺.",
      ms: "Rajah 8 menunjukkan Sebatian A (tidak mengkonduksi) dan Sebatian B (mengkonduksi). Jadual 5 menyenaraikan X (Kala 2, Kump 14), Y (Kala 3, Kump 2), Z (Kala 3, Kump 17). Bahagian (b) melibatkan ikatan hidrogen dan datif.",
    },
    parts: [
      { label: "10(a)(i)", prompt: { en: "Choose elements forming A and B, state bond types, explain bond formation in B, and write formula of B.", ms: "Pilih unsur membentuk A dan B, nyatakan jenis ikatan, terangkan pembentukan ikatan dalam B dan tulis formulanya." }, answer: { en: "A: X and Z (covalent bond). B: Y and Z (ionic bond). Atom Y (2.8.2) donates 2 valence electrons to form Y²⁺ (2.8); two Z atoms (2.8.7) each accept 1 electron to form two Z⁻ ions (2.8.8); oppositely charged ions attract via strong electrostatic forces. Formula: YZ₂.", ms: "A: X dan Z (ikatan kovalen). B: Y dan Z (ikatan ion). Atom Y (2.8.2) menderma 2 elektron membentuk Y²⁺; dua atom Z (2.8.7) menerima 1 elektron setiap satu membentuk Z⁻. Formula: YZ₂." }, marks: 10 },
      { label: "10(a)(ii)", prompt: { en: "Element Y reacts with 120 cm³ of O₂ to form compound T. Write the equation and calculate mass of T formed. [O=16, Y=24; Vₘ=24 dm³]", ms: "Unsur Y bertindak balas dengan 120 cm³ gas O₂ membentuk sebatian T. Tulis persamaan dan hitung jisim T." }, answer: { en: "2Y + O₂ → 2YO. n(O₂) = 0.12 / 24 = 0.005 mol → n(YO) = 0.01 mol → Mass = 0.01 × (24 + 16) = 0.40 g.", ms: "2Y + O₂ → 2YO. Mol O₂ = 0.005 mol → mol YO = 0.01 mol → Jisim = 0.01 × 40 = 0.40 g." }, marks: 6 },
      { label: "10(b)", prompt: { en: "Define hydrogen bond and dative bond, and describe/draw them for H₂O and H₃O⁺.", ms: "Nyatakan maksud ikatan hidrogen dan ikatan datif, serta lukis bagi H₂O dan H₃O⁺." }, answer: { en: "Hydrogen bond: attraction between H (bonded to N/O/F) and N/O/F of another molecule. Dative bond: covalent bond where both shared electrons come from one atom only. Draw dashed line from H of H₂O to O of another H₂O; draw [H₂O → H]⁺ Lewis structure.", ms: "Ikatan hidrogen: daya tarikan antara H (terikat pada N/O/F) dengan N/O/F molekul lain. Ikatan datif: pasangan elektron dikongsi daripada satu atom sahaja." }, marks: 4 },
    ],
  },
  {
    id: "chem-2022-k2-q11",
    section: "C",
    questionNumber: 11,
    totalMarks: 20,
    stem: {
      en: "Diagram 9.1: C₃H₆ ←(Reaction Q)— C₃H₇OH —(+ Substance R)→ C₃H₆O₂. Diagram 9.2 shows ester molecular models I (propyl ethanoate) and II (ethyl propanoate). Table 6 compares preparing ethanol by fermentation (I) and hydration of alkene X (II).",
      ms: "Rajah 9.1: C₃H₆ ←(Tindak balas Q)— C₃H₇OH —(+ Bahan R)→ C₃H₆O₂. Rajah 9.2 menunjukkan model molekul ester I dan II. Jadual 6 membandingkan penyediaan etanol secara penapaian (I) dan penghidratan (II).",
    },
    parts: [
      { label: "11(a)", prompt: { en: "State homologous series of C₃H₇OH, name Reaction Q and Substance R, and write the equation for forming C₃H₆O₂.", ms: "Nyatakan siri homolog C₃H₇OH, nama tindak balas Q dan bahan R, serta tulis persamaan pembentukan C₃H₆O₂." }, answer: { en: "Homologous series: Alcohol. Reaction Q: Dehydration. Substance R: Acidified potassium manganate(VII) / potassium dichromate(VI). Equation: C₃H₇OH + 2[O] → C₂H₅COOH + H₂O.", ms: "Siri homolog: Alkohol. Tindak balas Q: Pendehidratan. Bahan R: Larutan kalium manganat(VII) / kalium dikromat(VI) berasid. C₃H₇OH + 2[O] → C₂H₅COOH + H₂O." }, marks: 5 },
      { label: "11(b)", prompt: { en: "Identify the functional group of organic compounds I and II and name the reactants used to produce each.", ms: "Kenal pasti kumpulan berfungsi sebatian I dan II serta namakan bahan tindak balas bagi menghasilkannya." }, answer: { en: "Functional group: Carboxylate / Ester group (–COO–). Compound I (propyl ethanoate): Ethanoic acid and propan-1-ol. Compound II (ethyl propanoate): Propanoic acid and ethanol.", ms: "Kumpulan berfungsi: Karboksilat / Ester (–COO–). Sebatian I: Asid etanoik dan propan-1-ol. Sebatian II: Asid propanoik dan etanol." }, marks: 5 },
      { label: "11(c)(i)", prompt: { en: "Suggest alkene X, draw structural formula of ethanol, and choose the more suitable method to prepare ethanol with reasons.", ms: "Cadangkan alkena X, lukis formula struktur etanol, serta pilih kaedah lebih sesuai dan beri sebab." }, answer: { en: "Alkene X: Ethene. Structural formula: CH₃–CH₂–OH. Method II (hydration) is faster, continuous, and gives pure ethanol (~99%), whereas Method I (fermentation) uses renewable glucose at low temperature/pressure.", ms: "Alkena X: Etena. Formula struktur: CH₃–CH₂–OH. Kaedah II lebih cepat, berterusan dan tulen (atau Kaedah I menggunakan sumber boleh diperbaharui)." }, marks: 4 },
      { label: "11(c)(ii)", prompt: { en: "Suggest one natural substance other than glucose solution and briefly describe laboratory preparation of ethanol.", ms: "Cadangkan satu bahan semula jadi selain glukosa dan huraikan langkah penyediaan etanol di makmal." }, answer: { en: "Pineapple juice / mashed ripe banana / sugarcane juice. Mix fruit juice with yeast in a conical flask fitted with a delivery tube into limewater; ferment 3–7 days at ~30°C until effervescence stops; filter and perform fractional distillation at 78°C.", ms: "Jus nanas / pisang / tebu. Campurkan dengan yis dalam kelalang kon bersambung ke air kapur selama 3–7 hari pada 30°C, kemudian jalankan penyulingan berperingkat pada 78°C." }, marks: 6 },
    ],
  },
];

export function getChemistry2022K2QuizItems(): QuizItem[] {
  return [
    {
      id: "chem-2022-k2-draw-energy",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2022 K2 • Q5(b)(i) Drawing [2m]",
      question: {
        en: "Paper 2 Drawing Task (Q5b)(i): Draw the energy level diagram for the combustion of butane: C₄H₁₀ + 13/2 O₂ → 4CO₂ + 5H₂O, ΔH = −2880 kJ mol⁻¹.",
        ms: "Tugas Melukis Kertas 2 (S5b)(i): Lukiskan gambar rajah aras tenaga bagi pembakaran gas butana: C₄H₁₀ + 13/2 O₂ → 4CO₂ + 5H₂O, ΔH = −2880 kJ mol⁻¹.",
      },
      options: [
        { id: "draw-ok", text: { en: "Drawn & checked against Skema", ms: "Dilukis & disemak dengan Skema" }, correct: true },
      ],
      drawingChecklist: [
        { en: "Vertical Energy / Tenaga axis with upward arrow", ms: "Paksi menegak Tenaga dengan anak panah ke atas" },
        { en: "Reactant level (C₄H₁₀ + 13/2 O₂) placed higher than product level (4CO₂ + 5H₂O)", ms: "Aras tenaga bahan (C₄H₁₀ + 13/2 O₂) lebih tinggi daripada hasil (4CO₂ + 5H₂O)" },
        { en: "Downward vertical arrow connecting levels labelled ΔH = −2880 kJ mol⁻¹", ms: "Anak panah ke bawah dilabel ΔH = −2880 kJ mol⁻¹" },
      ],
      sampleAnswer: {
        en: "Energy axis pointing up; upper line labelled C₄H₁₀ + 13/2 O₂; lower line labelled 4CO₂ + 5H₂O; downward arrow between them labelled ΔH = −2880 kJ mol⁻¹.",
        ms: "Paksi Tenaga ke atas; garis atas C₄H₁₀ + 13/2 O₂; garis bawah 4CO₂ + 5H₂O; anak panah ke bawah dilabel ΔH = −2880 kJ mol⁻¹.",
      },
      explanation: {
        en: "Skema Q5(b)(i): 1m correct relative levels on axis; 1m complete formulae and ΔH = −2880 kJ mol⁻¹.",
        ms: "Skema S5(b)(i): 1m aras tenaga betul; 1m formula dan ΔH = −2880 kJ mol⁻¹ lengkap.",
      },
    },
    {
      id: "chem-2022-k2-draw-h3o",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2022 K2 • Q10(b)(ii) Drawing [4m]",
      question: {
        en: "Paper 2 Drawing Task (Q10b)(ii): Draw and label (1) a hydrogen bond between two H₂O molecules and (2) the Lewis structure showing the dative bond in hydroxonium ion, H₃O⁺.",
        ms: "Tugas Melukis Kertas 2 (S10b)(ii): Lukis dan label (1) ikatan hidrogen antara molekul air H₂O dan (2) struktur Lewis menunjukkan ikatan datif dalam ion hidroksonium, H₃O⁺.",
      },
      options: [
        { id: "draw-ok", text: { en: "Drawn & checked against Skema", ms: "Dilukis & disemak dengan Skema" }, correct: true },
      ],
      drawingChecklist: [
        { en: "Two H₂O molecules with dashed line from H of one molecule to O of another, labelled 'Hydrogen bond'", ms: "Dua molekul H₂O dengan garis putus-putus antara H dan O molekul lain berlabel 'Ikatan hidrogen'" },
        { en: "Lewis structure of H₃O⁺ with O sharing 2 pairs with H (●×) and 1 lone pair (●●) with arrow → H", ms: "Struktur Lewis H₃O⁺ menunjukkan O berkongsi 2 pasangan (●×) dengan H dan 1 pasangan bebas (●●) beranak panah → H" },
        { en: "Arrow labelled 'Dative bond' inside square brackets [ ... ]⁺", ms: "Anak panah dilabel 'Ikatan datif' di dalam kurungan siku [ ... ]⁺" },
      ],
      sampleAnswer: {
        en: "(1) H–O–H ··· O(H)₂ with dashed line labelled Hydrogen bond. (2) [H–O(lone pair)→H]⁺ with dots/crosses, lone pair on O, arrow to 3rd H labelled Dative bond, square brackets and + charge.",
        ms: "(1) Garis putus-putus antara H dan O dua molekul air berlabel Ikatan hidrogen. (2) Struktur Lewis [H₃O]⁺ dengan anak panah daripada pasangan elektron bebas O ke H berlabel Ikatan datif.",
      },
      explanation: {
        en: "Skema Q10(b)(ii): 2m labelled hydrogen bond between H₂O; 2m labelled dative bond in [H₃O]⁺.",
        ms: "Skema S10(b)(ii): 2m ikatan hidrogen H₂O berlabel; 2m ikatan datif [H₃O]⁺ berlabel.",
      },
    },
    {
      id: "chem-2022-k2-typed-q1-q3",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2022 K2 • Q1–Q3 [16m]",
      question: {
        en: "Paper 2 Typed Answer (Q1–Q3): Arrange Li, N, F in ascending order of atomic size, identify Solid X and Solution Y in Diagram 2, name the soap formed when KOH is used with palmitic acid, and explain how detergent helps in hard water.",
        ms: "Jawapan Bertulis Kertas 2 (S1–S3): Susun Li, N, F mengikut saiz atom menaik, kenal pasti Pepejal X dan Larutan Y, namakan sabun dengan KOH, dan terangkan kelebihan detergen dalam air liat.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["f, n, li", "lead(ii) sulphate", "plumbum(ii) sulfat", "sodium chloride", "natrium klorida", "potassium palmitate", "kalium palmitat", "detergent", "detergen", "scum", "kekat"],
      sampleAnswer: {
        en: "Ascending atomic size: F, N, Li. Solid X = Lead(II) sulphate (PbSO₄), Solution Y = Sodium chloride (NaCl). Soap with KOH = Potassium palmitate. Use detergent because it does not form scum with Ca²⁺/Mg²⁺ ions in hard water.",
        ms: "Tertib saiz menaik: F, N, Li. Pepejal X = Plumbum(II) sulfat; Larutan Y = Natrium klorida. Sabun = Kalium palmitat. Guna detergen kerana tidak membentuk kekat dalam air liat.",
      },
      explanation: {
        en: "Skema Q1–Q3: F, N, Li; PbSO₄ & NaCl; potassium palmitate; detergent forms no scum.",
        ms: "Skema S1–S3: F, N, Li; PbSO₄ & NaCl; kalium palmitat; detergen tiada kekat.",
      },
    },
    {
      id: "chem-2022-k2-typed-q4-q6",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2022 K2 • Q4–Q6 [24m]",
      question: {
        en: "Paper 2 Typed Answer (Q4–Q6): Calculate the RAM of R (²⁴R: 79%, ²⁵R: 10%, ²⁶R: 11%), calculate heat released when 48,000 cm³ of butane burns (ΔH = −2880 kJ mol⁻¹), calculate oxidation number of S in FeSO₄, and state the role of brown solution in Set II.",
        ms: "Jawapan Bertulis Kertas 2 (S4–S6): Hitung JAR bagi R, hitung haba dibebaskan oleh 48 000 cm³ butana, hitung nombor pengoksidaan S dalam FeSO₄, dan nyatakan peranan larutan perang dalam Set II.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["24.32", "5760", "+6", "oxidising agent", "agen pengoksidaan"],
      sampleAnswer: {
        en: "RAM of R = 24.32. 2 mol butane releases 2 × 2880 = 5760 kJ. Oxidation number of S in FeSO₄ = +6. Brown solution (Fe³⁺) acts as an oxidising agent in Set II.",
        ms: "JAR R = 24.32. 2 mol butana membebaskan 5760 kJ. Nombor pengoksidaan S = +6. Larutan perang bertindak sebagai agen pengoksidaan dalam Set II.",
      },
      explanation: {
        en: "Skema Q4–Q6: 24.32; 5760 kJ; +6; oxidising agent.",
        ms: "Skema S4–S6: 24.32; 5760 kJ; +6; agen pengoksidaan.",
      },
    },
    {
      id: "chem-2022-k2-typed-q7-q8",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2022 K2 • Q7 & Q8 [20m]",
      question: {
        en: "Paper 2 Typed Answer (Q7–Q8): Identify polymer Y (plastic bags) and the elastomer in Table 3, suggest solutions L & M for latex coagulation, calculate H₂ volume in Set I (50 cm³ 0.1M HCl + excess Zn), and state whether antacid tablets should be chewed or swallowed.",
        ms: "Jawapan Bertulis Kertas 2 (S7–S8): Kenal pasti polimer Y dan elastomer, cadangkan larutan L & M, hitung isi padu H₂ Set I (50 cm³ HCl 0.1M), dan wajarkan sama ada tablet antasid dikunyah atau ditelan.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["polyethene", "polietena", "polyisoprene", "poliisoprena", "0.06", "60", "chewed", "dikunyah", "surface area", "luas permukaan"],
      sampleAnswer: {
        en: "Y = Polyethene (polythene); elastomer = Polyisoprene. L = Ethanoic acid, M = Ammonia solution. V(H₂) = 0.0025 × 24 = 0.06 dm³ (60 cm³). Chew antacid tablets to increase total surface area for faster neutralisation.",
        ms: "Y = Polietena; elastomer = Poliisoprena. L = Asid etanoik, M = Ammonia. V(H₂) = 0.06 dm³ (60 cm³). Tablet antasid perlu dikunyah untuk meningkatkan jumlah luas permukaan.",
      },
      explanation: {
        en: "Skema Q7–Q8: Polyethene, polyisoprene, acid/ammonia, 0.06 dm³ / 60 cm³, chewed for larger surface area.",
        ms: "Skema S7–S8: Polietena, poliisoprena, 0.06 dm³ / 60 cm³, dikunyah.",
      },
    },
    {
      id: "chem-2022-k2-typed-q9-q11",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2022 K2 • Q9–Q11 [40m]",
      question: {
        en: "Paper 2 Typed Answer (Q9–Q11): Name the two polymerisation types in Table 6, identify elements forming ionic compound B in Table 5 and calculate mass of compound T from 120 cm³ O₂ (Y=24), name Reaction Q and Substance R in Diagram 9.1, and identify reactants for esters I & II.",
        ms: "Jawapan Bertulis Kertas 2 (S9–S11): Nyatakan dua jenis pempolimeran Jadual 6, kenal pasti unsur sebatian B dalam Jadual 5 dan hitung jisim T daripada 120 cm³ O₂, namakan Tindak balas Q & Bahan R, serta bahan tindak balas ester I & II.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["addition", "penambahan", "condensation", "kondensasi", "0.4", "dehydration", "pendehidratan", "propyl ethanoate", "ethyl propanoate", "ethanoic acid", "propanoic acid"],
      sampleAnswer: {
        en: "I: Addition, II: Condensation polymerisation. Compound B forms between Y & Z (YZ₂); 2Y + O₂ → 2YO gives 0.01 mol × 40 = 0.40 g T. Reaction Q = Dehydration, R = Acidified KMnO₄/K₂Cr₂O₇. Ester I (propyl ethanoate): ethanoic acid + propan-1-ol; Ester II (ethyl propanoate): propanoic acid + ethanol.",
        ms: "I: Penambahan, II: Kondensasi. Sebatian B = YZ₂; Jisim T = 0.01 × 40 = 0.40 g. Tindak balas Q = Pendehidratan, R = KMnO₄/K₂Cr₂O₇ berasid. Ester I: asid etanoik + propan-1-ol; Ester II: asid propanoik + etanol.",
      },
      explanation: {
        en: "Skema Q9–Q11: Addition/condensation; YZ₂ & 0.40 g; dehydration & oxidising agent; ethanoic acid+propanol / propanoic acid+ethanol.",
        ms: "Skema S9–S11: Penambahan/kondensasi; YZ₂ & 0.40 g; pendehidratan; ester I & II.",
      },
    },
  ];
}
