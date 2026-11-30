import type { QuizItem } from "@/components/spm-quiz-runner";

import type { SpmQuestion } from "./spm-data";
import type { Paper2SectionQuestion } from "./spm-physics-2024";

export const CHEMISTRY_2024_K1_QUESTIONS: SpmQuestion[] = [
  {
    id: "chem-2024-k1-1",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q1",
    question: {
      en: "Table 1 gives the melting and boiling points (°C) of four substances:\n• P: −101.0 to −35.0\n• Q: −94.0 to 65.0\n• R: 17.8 to 290.0\n• S: 97.8 to 883.0\nWhat is the physical state of P, Q, R, and S at 30°C?",
      ms: "Jadual 1 menunjukkan takat lebur dan takat didih (°C) bagi empat bahan:\n• P: −101.0 hingga −35.0\n• Q: −94.0 hingga 65.0\n• R: 17.8 hingga 290.0\n• S: 97.8 hingga 883.0\nApakah keadaan fizik bagi setiap bahan itu pada suhu 30°C?",
    },
    options: [
      { id: "a", text: { en: "P: Solid, Q: Liquid, R: Liquid, S: Gas", ms: "P: Pepejal, Q: Cecair, R: Cecair, S: Gas" }, correct: false },
      { id: "b", text: { en: "P: Solid, Q: Solid, R: Gas, S: Gas", ms: "P: Pepejal, Q: Pepejal, R: Gas, S: Gas" }, correct: false },
      { id: "c", text: { en: "P: Gas, Q: Gas, R: Solid, S: Solid", ms: "P: Gas, Q: Gas, R: Pepejal, S: Pepejal" }, correct: false },
      { id: "d", text: { en: "P: Gas, Q: Liquid, R: Liquid, S: Solid", ms: "P: Gas, Q: Cecair, R: Cecair, S: Pepejal" }, correct: true },
    ],
    explanation: {
      en: "At 30.0°C: P is above its boiling point (−35°C → Gas); Q and R lie between melting and boiling points (Liquid); S is below its melting point (97.8°C → Solid).",
      ms: "Pada 30.0°C: P > takat didih (Gas); takat lebur < 30.0°C < takat didih bagi Q dan R (Cecair); S < takat lebur 97.8°C (Pepejal).",
    },
  },
  {
    id: "chem-2024-k1-2",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q2",
    question: {
      en: "Atom X has nucleon number 11 and proton number 5 (¹¹₅X). Which atomic structure represents ion X?",
      ms: "Perwakilan piawai bagi atom unsur X ialah ¹¹₅X. Antara berikut, struktur atom manakah yang mewakili ion X?",
    },
    options: [
      { id: "a", text: { en: "Nucleus: 5p 6n; 1 shell with 2 electrons; charge 3+", ms: "Nukleus: 5p 6n; 1 petala dengan 2 elektron; cas 3+" }, correct: true },
      { id: "b", text: { en: "Nucleus: 5p 6n; 1 shell with 2 electrons; charge 3−", ms: "Nukleus: 5p 6n; 1 petala dengan 2 elektron; cas 3−" }, correct: false },
      { id: "c", text: { en: "Nucleus: 11p 5n; 1 shell with 2 electrons; charge +", ms: "Nukleus: 11p 5n; 1 petala dengan 2 elektron; cas +" }, correct: false },
      { id: "d", text: { en: "Nucleus: 16p 6n; shells 2.8.8; charge 2−", ms: "Nukleus: 16p 6n; petala 2.8.8; cas 2−" }, correct: false },
    ],
    explanation: {
      en: "Proton number = 5, neutrons = 11 − 5 = 6. Atom X has 2.3 electrons; it donates 3 valence electrons to achieve duplet arrangement (2) as ion X³⁺.",
      ms: "Nombor proton = 5, neutron = 11 − 5 = 6. Susunan elektron atom 2.3 melepaskan 3 elektron membentuk ion X³⁺ dengan susunan elektron 2.",
    },
  },
  {
    id: "chem-2024-k1-3",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q3",
    question: {
      en: "Diagram 2 shows the structural formula of an ester (pentyl pentanoate) containing 10 C atoms, 20 H atoms, and 2 O atoms. What is its empirical formula?",
      ms: "Rajah 2 menunjukkan formula struktur bagi suatu ester yang mempunyai 10 atom C, 20 atom H dan 2 atom O. Apakah formula empirik bagi ester itu?",
    },
    options: [
      { id: "a", text: { en: "C₁₀H₂₀O₂", ms: "C₁₀H₂₀O₂" }, correct: false },
      { id: "b", text: { en: "C₅H₁₀O₂", ms: "C₅H₁₀O₂" }, correct: false },
      { id: "c", text: { en: "C₅H₁₀O", ms: "C₅H₁₀O" }, correct: true },
      { id: "d", text: { en: "CHO", ms: "CHO" }, correct: false },
    ],
    explanation: {
      en: "Molecular formula is C₁₀H₂₀O₂. Dividing all subscripts by the HCF (2) gives empirical formula C₅H₁₀O.",
      ms: "Formula molekul ialah C₁₀H₂₀O₂. Bahagi dengan faktor sepunya terbesar (2) menghasilkan formula empirik C₅H₁₀O.",
    },
  },
  {
    id: "chem-2024-k1-4",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q4",
    question: {
      en: "When hydrogen gas is flowed over heated powder Y, copper metal and water are produced. Which statement is correct about this reaction?",
      ms: "Apabila gas hidrogen dialirkan kepada serbuk Y dan dipanaskan, logam kuprum dan air terhasil. Antara berikut, yang manakah betul tentang tindak balas itu?",
    },
    options: [
      { id: "a", text: { en: "Powder Y is green", ms: "Serbuk Y berwarna hijau" }, correct: false },
      { id: "b", text: { en: "1 mol of Y produces 2 mol of copper", ms: "1 mol Y menghasilkan 2 mol kuprum" }, correct: false },
      { id: "c", text: { en: "The reactants are hydrogen and copper(II) oxide", ms: "Bahan tindak balas ialah hidrogen dan kuprum(II) oksida" }, correct: true },
    ],
    explanation: {
      en: "Reaction: H₂ + CuO → Cu + H₂O. Powder Y is black copper(II) oxide (CuO), and 1 mol CuO yields 1 mol Cu.",
      ms: "Persamaan: H₂ + CuO → Cu + H₂O. Bahan tindak balas ialah hidrogen dan kuprum(II) oksida (serbuk hitam).",
    },
  },
  {
    id: "chem-2024-k1-5",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q5",
    question: {
      en: "J is a Group 1 element that reacts with element M (proton number = 16) to form a compound. Which chemical formula is correct?",
      ms: "J ialah unsur Kumpulan 1 yang bertindak balas dengan unsur M (nombor proton = 16) untuk membentuk suatu sebatian. Formula kimia manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "JM", ms: "JM" }, correct: false },
      { id: "b", text: { en: "JM₂", ms: "JM₂" }, correct: false },
      { id: "c", text: { en: "J₂M", ms: "J₂M" }, correct: true },
      { id: "d", text: { en: "J₂M₃", ms: "J₂M₃" }, correct: false },
    ],
    explanation: {
      en: "Group 1 element J forms ion J⁺. Atom M (2.8.6) gains 2 electrons to form ion M²⁻. Balancing charges gives J₂M.",
      ms: "J (Kumpulan 1) membentuk ion J⁺. M (2.8.6) menerima 2 elektron membentuk ion M²⁻. Maka formula ialah J₂M.",
    },
  },
  {
    id: "chem-2024-k1-6",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q6",
    question: {
      en: "Diagram 3 shows a graph of Property X against proton number (11 to 17) across Period 3, sloping upwards linearly. What is Property X?",
      ms: "Rajah 3 menunjukkan graf perubahan Sifat X melawan nombor proton (11 hingga 17) bagi unsur Kala 3 yang semakin meningkat. Apakah Sifat X?",
    },
    options: [
      { id: "a", text: { en: "Atomic size", ms: "Saiz atom" }, correct: false },
      { id: "b", text: { en: "Melting point", ms: "Takat lebur" }, correct: false },
      { id: "c", text: { en: "Metallic property", ms: "Kelogaman" }, correct: false },
      { id: "d", text: { en: "Electronegativity", ms: "Keelektronegatifan" }, correct: true },
    ],
    explanation: {
      en: "Across Period 3 (Na to Cl), atomic radius decreases and nuclear attraction increases, so electronegativity steadily increases (Form 4 Textbook p. 97).",
      ms: "Merentasi Kala 3, pertambahan nombor proton meningkatkan daya tarikan nukleus, maka keelektronegatifan bertambah (Buku Teks T4 m.s. 97).",
    },
  },
  {
    id: "chem-2024-k1-7",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q7",
    question: {
      en: "The electron arrangement of atom L is 2.8.3. What is the number of electrons of the element located in the same group as L?",
      ms: "Susunan elektron bagi atom L ialah 2.8.3. Berapakah bilangan elektron bagi unsur yang terletak dalam kumpulan yang sama dengan L?",
    },
    options: [
      { id: "a", text: { en: "3", ms: "3" }, correct: false },
      { id: "b", text: { en: "5", ms: "5" }, correct: true },
      { id: "c", text: { en: "8", ms: "8" }, correct: false },
      { id: "d", text: { en: "10", ms: "10" }, correct: false },
    ],
    explanation: {
      en: "L (2.8.3) has 3 valence electrons → Group 13. An element with 5 electrons has arrangement 2.3 (also 3 valence electrons, Group 13).",
      ms: "L (2.8.3) mempunyai 3 elektron valens (Kumpulan 13). Unsur dengan 5 elektron bersusunan 2.3, juga mempunyai 3 elektron valens (Kumpulan 13).",
    },
  },
  {
    id: "chem-2024-k1-8",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q8",
    question: {
      en: "Which are the special characteristics of a transition element?\nI. Acts as catalyst\nII. Has shiny surface\nIII. Forms coloured ion\nIV. Exists as solid at room temperature",
      ms: "Antara berikut, yang manakah ciri-ciri istimewa unsur peralihan?\nI. Bertindak sebagai mangkin\nII. Mempunyai permukaan berkilat\nIII. Membentuk ion berwarna\nIV. Wujud sebagai pepejal pada suhu bilik",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and III", ms: "I dan III" }, correct: true },
      { id: "c", text: { en: "II and IV", ms: "II dan IV" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Special characteristics of transition elements (F4 p.101-102): act as catalysts, form coloured ions/compounds, exhibit variable oxidation numbers, and form complex ions.",
      ms: "Ciri istimewa unsur peralihan (T4 m.s. 101-102): bertindak sebagai mangkin, membentuk ion berwarna, nombor pengoksidaan berbeza, dan membentuk ion kompleks.",
    },
  },
  {
    id: "chem-2024-k1-9",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q9",
    question: {
      en: "Hydrogen bond is the attraction between a hydrogen atom and a highly electronegative atom in another molecule. Which atom participates in hydrogen bonding?",
      ms: "Ikatan hidrogen ialah daya tarikan antara atom hidrogen dengan atom yang tinggi keelektronegatifan dalam molekul lain. Atom manakah terlibat dalam pembentukan ikatan hidrogen?",
    },
    options: [
      { id: "a", text: { en: "Chlorine", ms: "Klorin" }, correct: false },
      { id: "b", text: { en: "Sulphur", ms: "Sulfur" }, correct: false },
      { id: "c", text: { en: "Phosphorus", ms: "Fosforus" }, correct: false },
      { id: "d", text: { en: "Nitrogen", ms: "Nitrogen" }, correct: true },
    ],
    explanation: {
      en: "Hydrogen bonds form specifically when H is covalently bonded to Nitrogen (N), Oxygen (O), or Fluorine (F) (F4 p. 117).",
      ms: "Ikatan hidrogen terbentuk apabila atom hidrogen terikat secara kovalen dengan atom Nitrogen (N), Oksigen (O), atau Fluorin (F) (T4 m.s. 117).",
    },
  },
  {
    id: "chem-2024-k1-10",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q10",
    question: {
      en: "Which solution with the same volume and concentration has the highest number of hydrogen ions per unit volume?",
      ms: "Antara berikut, larutan dengan isi padu dan kepekatan yang sama manakah mempunyai bilangan ion hidrogen per unit isi padu paling tinggi?",
    },
    options: [
      { id: "a", text: { en: "Potassium hydroxide", ms: "Kalium hidroksida" }, correct: false },
      { id: "b", text: { en: "Ammonia solution", ms: "Larutan ammonia" }, correct: false },
      { id: "c", text: { en: "Hydrochloric acid", ms: "Asid hidroklorik" }, correct: false },
      { id: "d", text: { en: "Sulphuric acid", ms: "Asid sulfurik" }, correct: true },
    ],
    explanation: {
      en: "H₂SO₄ is a strong diprotic acid: 1 mol H₂SO₄ ionises completely to produce 2 mol H⁺ ions, double that of monoprotic HCl.",
      ms: "H₂SO₄ ialah asid dwiprotik kuat yang mengion lengkap menghasilkan 2 mol ion H⁺ per mol asid, dua kali ganda berbanding HCl.",
    },
  },
  {
    id: "chem-2024-k1-11",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q11",
    question: {
      en: "Compounds Q and R do not conduct electricity in any state. Q has low melting/boiling points and dissolves in water; R has high melting/boiling points and is insoluble in water. What are Q and R?",
      ms: "Sebatian Q dan R tidak mengkonduksikan elektrik dalam semua keadaan. Q mempunyai takat lebur/didih rendah dan larut dalam air; R bertakat lebur/didih tinggi dan tidak larut dalam air. Apakah Q dan R?",
    },
    options: [
      { id: "a", text: { en: "Q: Carbon dioxide, R: Silicon dioxide", ms: "Q: Karbon dioksida, R: Silikon dioksida" }, correct: true },
      { id: "b", text: { en: "Q: Aluminium chloride, R: Sodium chloride", ms: "Q: Aluminium klorida, R: Natrium klorida" }, correct: false },
      { id: "c", text: { en: "Q: Silicon dioxide, R: Aluminium chloride", ms: "Q: Silikon dioksida, R: Aluminium klorida" }, correct: false },
      { id: "d", text: { en: "Q: Sodium chloride, R: Carbon dioxide", ms: "Q: Natrium klorida, R: Karbon dioksida" }, correct: false },
    ],
    explanation: {
      en: "Q is a simple covalent molecule (CO₂), while R is a giant covalent structure (SiO₂) (F4 p. 128).",
      ms: "Q ialah sebatian kovalen ringkas (CO₂) manakala R ialah sebatian kovalen gergasi (SiO₂) (Buku Teks T4 m.s. 128).",
    },
  },
  {
    id: "chem-2024-k1-12",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q12",
    question: {
      en: "In Diagram 4, dry solid X does not change blue litmus paper in test tube I, whereas adding solvent Y to X turns blue litmus paper red in test tube II. What is the conclusion about X?",
      ms: "Dalam Rajah 4, pepejal X kering tidak menukar warna kertas litmus biru dalam tabung uji I, tetapi apabila pelarut Y ditambah (tabung uji II), kertas litmus biru bertukar merah. Apakah kesimpulan tentang X?",
    },
    options: [
      { id: "a", text: { en: "X shows its acidic property with the presence of Y", ms: "X telah menunjukkan sifat keasidannya dengan kehadiran Y" }, correct: true },
      { id: "b", text: { en: "X shows its alkaline property with the presence of Y", ms: "X telah menunjukkan sifat kealkaliannya dengan kehadiran Y" }, correct: false },
      { id: "c", text: { en: "Solution X produces pH 9 in test tube II", ms: "Larutan X menghasilkan nilai pH 9 dalam tabung uji II" }, correct: false },
      { id: "d", text: { en: "Solution X produces pH 7 in test tube II", ms: "Larutan X menghasilkan nilai pH 7 dalam tabung uji II" }, correct: false },
    ],
    explanation: {
      en: "X is a solid acid and solvent Y is water. An acid only ionises to produce H⁺ ions and show acidic properties in the presence of water.",
      ms: "Bahan X ialah asid dan pelarut Y ialah air. Asid hanya mengion menghasilkan ion H⁺ untuk menunjukkan sifat asid apabila hadirnya air.",
    },
  },
  {
    id: "chem-2024-k1-13",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q13",
    question: {
      en: "Steps to determine the average rate of reaction between zinc and acid solution:\n• J: Put a spatula of zinc powder\n• L: Pour 20 cm³ of acid solution into a conical flask\n• M: Fill a burette with water and invert it into a basin filled with water\nWhat is the correct sequence?",
      ms: "Langkah eksperimen kadar tindak balas purata antara zink dengan larutan asid:\n• J: Masukkan satu spatula serbuk zink\n• L: Tuangkan 20 cm³ larutan asid ke dalam kelalang kon\n• M: Isikan buret dengan air dan telangkupkan ke dalam besen berisi air\nUrutan langkah manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "J, L, M", ms: "J, L, M" }, correct: false },
      { id: "b", text: { en: "J, M, L", ms: "J, M, L" }, correct: false },
      { id: "c", text: { en: "M, J, L", ms: "M, J, L" }, correct: false },
      { id: "d", text: { en: "M, L, J", ms: "M, L, J" }, correct: true },
    ],
    explanation: {
      en: "Set up the water displacement burette first (M), pour the acid into the conical flask (L), then add the zinc powder last (J) and start the stopwatch (F4 p. 223).",
      ms: "Sediakan radas buret dahulu (M), tuang asid ke dalam kelalang kon (L), kemudian baru masukkan serbuk zink (J) sambil memulakan jam randik (T4 m.s. 223).",
    },
  },
  {
    id: "chem-2024-k1-14",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q14",
    question: {
      en: "A small amount of copper(II) sulphate powder is added to a mixture of zinc powder and dilute hydrochloric acid to produce hydrogen gas faster. What is the function of copper(II) sulphate?",
      ms: "Sedikit serbuk kuprum(II) sulfat ditambah kepada campuran serbuk zink dan asid hidroklorik cair untuk menghasilkan gas hidrogen dengan lebih cepat. Apakah peranan kuprum(II) sulfat?",
    },
    options: [
      { id: "a", text: { en: "Decreases the heat of reaction", ms: "Mengurangkan haba tindak balas" }, correct: false },
      { id: "b", text: { en: "Decreases activation energy of reaction", ms: "Mengurangkan tenaga pengaktifan tindak balas" }, correct: true },
      { id: "c", text: { en: "Increases the number of reactant particles", ms: "Menambah bilangan zarah bahan tindak balas" }, correct: false },
      { id: "d", text: { en: "Increases total surface area of reactant", ms: "Menambah jumlah luas permukaan bahan tindak balas" }, correct: false },
    ],
    explanation: {
      en: "Copper(II) sulphate acts as a catalyst, providing an alternative reaction pathway with a lower activation energy.",
      ms: "CuSO₄ bertindak sebagai mangkin yang menyediakan lintasan alternatif dengan tenaga pengaktifan lebih rendah.",
    },
  },
  {
    id: "chem-2024-k1-15",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q15",
    question: {
      en: "A bullet train reaches 500 km/h using substance Z, which has zero electrical resistance at a very low temperature. What is substance Z?",
      ms: "Kereta api laju mencapai 500 km/j dengan penggunaan bahan Z yang tidak mempunyai rintangan elektrik pada suhu sangat rendah. Apakah bahan Z?",
    },
    options: [
      { id: "a", text: { en: "Photochromic glass", ms: "Kaca fotokromik" }, correct: false },
      { id: "b", text: { en: "Superconductor", ms: "Superkonduktor" }, correct: true },
      { id: "c", text: { en: "Silicon carbide", ms: "Silikon karbida" }, correct: false },
      { id: "d", text: { en: "Duralumin", ms: "Duralumin" }, correct: false },
    ],
    explanation: {
      en: "A superconductor conducts electricity with zero resistance at very low temperatures and is used in Maglev bullet trains (F4 p. 259).",
      ms: "Superkonduktor tidak mempunyai rintangan elektrik pada suhu sangat rendah dan digunakan dalam kereta api Maglev (T4 m.s. 259).",
    },
  },
  {
    id: "chem-2024-k1-16",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q16",
    question: {
      en: "Ahmad tests a steel prototype brake disc and finds it has low heat resistance and cannot withstand thermal shock. Which substance should replace steel?",
      ms: "Ahmad mendapati prototaip cakera brek keluli mempunyai rintangan rendah terhadap haba dan tidak tahan kejutan terma. Bahan manakah sesuai menggantikan keluli?",
    },
    options: [
      { id: "a", text: { en: "Aluminium oxide", ms: "Aluminium oksida" }, correct: false },
      { id: "b", text: { en: "Yttrium(III) carbonate", ms: "Itrium(III) karbonat" }, correct: false },
      { id: "c", text: { en: "Lead(II) oxide", ms: "Plumbum(II) oksida" }, correct: false },
      { id: "d", text: { en: "Silicon carbide", ms: "Silikon karbida" }, correct: true },
    ],
    explanation: {
      en: "Silicon carbide (an advanced ceramic) is extremely hard, withstands thermal shocks, and has high heat resistance (F4 p. 264).",
      ms: "Silikon karbida (seramik termaju) mempunyai rintangan haba yang tinggi dan tahan kejutan terma, sesuai untuk cakera brek (T4 m.s. 264).",
    },
  },
  {
    id: "chem-2024-k1-17",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q17",
    question: {
      en: "Which statement is correct about a reduction reaction?",
      ms: "Antara berikut, yang manakah betul tentang tindak balas penurunan?",
    },
    options: [
      { id: "a", text: { en: "Gain of electrons", ms: "Penerimaan elektron" }, correct: true },
      { id: "b", text: { en: "Gain of oxygen", ms: "Penambahan oksigen" }, correct: false },
      { id: "c", text: { en: "Loss of hydrogen", ms: "Kehilangan hidrogen" }, correct: false },
      { id: "d", text: { en: "Increasing of oxidation number", ms: "Penambahan nombor pengoksidaan" }, correct: false },
    ],
    explanation: {
      en: "Reduction is gain of electrons, gain of hydrogen, loss of oxygen, or decrease in oxidation number (F5 p. 4-6, 13).",
      ms: "Penurunan ialah penerimaan elektron, penambahan hidrogen, kehilangan oksigen, dan penurunan nombor pengoksidaan (T5 m.s. 4-6, 13).",
    },
  },
  {
    id: "chem-2024-k1-18",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q18",
    question: {
      en: "Diagram 5 shows electrolysis of concentrated CuSO₄ solution using carbon electrodes with half-cell E⁰ values given. What explains the observation at the anode?",
      ms: "Rajah 5 menunjukkan elektrolisis larutan CuSO₄ pekat menggunakan elektrod karbon bersama nilai E⁰. Pernyataan manakah menerangkan faktor yang mempengaruhi pemerhatian di anod?",
    },
    options: [
      { id: "a", text: { en: "Carbon is an inert electrode", ms: "Karbon adalah elektrod lengai" }, correct: false },
      { id: "b", text: { en: "No presence of halide ions", ms: "Tiada kehadiran ion halida" }, correct: false },
      { id: "c", text: { en: "Concentrated electrolyte is used", ms: "Elektrolit yang pekat digunakan" }, correct: false },
      { id: "d", text: { en: "The E⁰ value of the selectively discharged ion is less positive", ms: "Nilai E⁰ bagi ion yang dipilih untuk dinyahcas adalah kurang positif" }, correct: true },
    ],
    explanation: {
      en: "Between OH⁻ (E⁰ = +0.40 V) and SO₄²⁻ (E⁰ = +2.01 V), OH⁻ has the less positive E⁰ value, so it is selectively oxidised at the anode (F5 p. 40).",
      ms: "Antara OH⁻ (E⁰ = +0.40 V) dan SO₄²⁻ (+2.01 V), anion dengan nilai E⁰ yang kurang positif akan dipilih untuk dinyahcas di anod (T5 m.s. 40).",
    },
  },
  {
    id: "chem-2024-k1-19",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q19",
    question: {
      en: "Diagram 6 shows the apparatus set-up to determine the standard electrode potential of zinc, with component X (inverted U-tube) bridging the two half-cells. What is the function of X?",
      ms: "Rajah 6 menunjukkan susunan radas menentukan keupayaan elektrod piawai zink, dengan bahagian X (tiub-U) menghubungkan kedua-dua sel setengah. Apakah fungsi X?",
    },
    options: [
      { id: "a", text: { en: "Allows the flow of electrons through external circuit", ms: "Membenarkan pengaliran elektron melalui litar luar" }, correct: false },
      { id: "b", text: { en: "Allows the movements of ions between two electrolytes", ms: "Membenarkan pergerakan ion antara dua elektrolit" }, correct: true },
      { id: "c", text: { en: "Connects two electrodes to flow electric current", ms: "Menyambungkan dua elektrod supaya mengalirkan arus elektrik" }, correct: false },
      { id: "d", text: { en: "Completes the circuit via connecting wires", ms: "Melengkapkan litar melalui wayar penyambung" }, correct: false },
    ],
    explanation: {
      en: "X is a salt bridge. Its function is to allow ions to move between the two electrolytes to complete the circuit (F5 p. 28).",
      ms: "X ialah titian garam. Fungsinya adalah membenarkan pergerakan ion antara dua elektrolit untuk melengkapkan litar (T5 m.s. 28).",
    },
  },
  {
    id: "chem-2024-k1-20",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q20",
    question: {
      en: "A chemical cell uses Q/Qⁿ⁺ (E⁰ = −0.76 V) and L/Lᵐ⁺ (E⁰ = +0.80 V). What is the positive terminal and the E⁰ cell value?",
      ms: "Suatu sel kimia menggunakan elektrod Q (E⁰ = −0.76 V) dan L (E⁰ = +0.80 V). Apakah terminal positif dan nilai E⁰ sel bagi sel kimia itu?",
    },
    options: [
      { id: "a", text: { en: "Positive terminal: L, E⁰ cell: +1.56 V", ms: "Terminal positif: L, E⁰ sel: +1.56 V" }, correct: true },
      { id: "b", text: { en: "Positive terminal: L, E⁰ cell: +0.76 V", ms: "Terminal positif: L, E⁰ sel: +0.76 V" }, correct: false },
      { id: "c", text: { en: "Positive terminal: Q, E⁰ cell: +0.80 V", ms: "Terminal positif: Q, E⁰ sel: +0.80 V" }, correct: false },
      { id: "d", text: { en: "Positive terminal: Q, E⁰ cell: +1.56 V", ms: "Terminal positif: Q, E⁰ sel: +1.56 V" }, correct: false },
    ],
    explanation: {
      en: "The positive terminal is the half-cell with the more positive E⁰ value (L, +0.80 V). E⁰ cell = E⁰(cathode) − E⁰(anode) = +0.80 − (−0.76) = +1.56 V.",
      ms: "Terminal positif dipilih daripada nilai E⁰ yang lebih positif iaitu L (+0.80 V). E⁰ sel = +0.80 − (−0.76) = +1.56 V.",
    },
  },
  {
    id: "chem-2024-k1-21",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q21",
    question: {
      en: "Which of the following occurs to an iron atom when iron rusts?",
      ms: "Antara berikut, yang manakah berlaku pada atom ferum apabila besi mengalami pengaratan?",
    },
    options: [
      { id: "a", text: { en: "Loss of electron", ms: "Kehilangan elektron" }, correct: true },
      { id: "b", text: { en: "Receives hydrogen", ms: "Menerima hidrogen" }, correct: false },
      { id: "c", text: { en: "Loss of oxygen", ms: "Kehilangan oksigen" }, correct: false },
      { id: "d", text: { en: "Decrease in oxidation number", ms: "Pengurangan nombor pengoksidaan" }, correct: false },
    ],
    explanation: {
      en: "During rusting, iron is oxidised at the anode by losing electrons: Fe → Fe²⁺ + 2e⁻ (F5 p. 53).",
      ms: "Semasa pengaratan, atom ferum dioksidakan dengan kehilangan elektron: Fe → Fe²⁺ + 2e⁻ (T5 m.s. 53).",
    },
  },
  {
    id: "chem-2024-k1-22",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q22",
    question: {
      en: "Banana flavour is pentyl ethanoate. Which equation represents the production of this flavour?",
      ms: "Perisa pisang ialah pentil etanoat. Persamaan manakah mewakili penghasilan perisa itu?",
    },
    options: [
      { id: "a", text: { en: "C₅H₁₁OH + CH₃COOH → CH₃COOC₅H₁₁ + H₂O", ms: "C₅H₁₁OH + CH₃COOH → CH₃COOC₅H₁₁ + H₂O" }, correct: true },
      { id: "b", text: { en: "C₂H₅OH + C₄H₉COOH → C₄H₉COOC₂H₅ + H₂O", ms: "C₂H₅OH + C₄H₉COOH → C₄H₉COOC₂H₅ + H₂O" }, correct: false },
      { id: "c", text: { en: "C₄H₉OH + C₂H₅COOH → C₂H₅COOC₄H₉ + H₂O", ms: "C₄H₉OH + C₂H₅COOH → C₂H₅COOC₄H₉ + H₂O" }, correct: false },
      { id: "d", text: { en: "C₃H₇OH + C₃H₇COOH → C₃H₇COOC₃H₇ + H₂O", ms: "C₃H₇OH + C₃H₇COOH → C₃H₇COOC₃H₇ + H₂O" }, correct: false },
    ],
    explanation: {
      en: "Pentyl ethanoate comes from pentanol (C₅H₁₁OH) reacting with ethanoic acid (CH₃COOH) via esterification.",
      ms: "Pentil etanoat dihasilkan melalui pengesteran antara pentanol (C₅H₁₁OH) dan asid etanoik (CH₃COOH).",
    },
  },
  {
    id: "chem-2024-k1-23",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q23",
    question: {
      en: "Diagram 8 shows T (C₆H₁₂) and Z (C₆H₁₄). Which statement comparing their properties is correct?",
      ms: "Rajah 8 menunjukkan formula T (C₆H₁₂) dan Z (C₆H₁₄). Sifat manakah betul bagi kedua-dua sebatian itu?",
    },
    options: [
      { id: "a", text: { en: "T does not decolourise bromine water; Z decolourises bromine water", ms: "T tidak melunturkan warna perang air bromin; Z melunturkan air bromin" }, correct: false },
      { id: "b", text: { en: "T produces carboxylic acid with steam; Z produces alcohol with steam", ms: "T hasilkan asid karboksilik dengan stim; Z hasilkan alkohol dengan stim" }, correct: false },
      { id: "c", text: { en: "T produces more soot when burnt in oxygen; Z produces less soot", ms: "T menghasilkan lebih banyak jelaga; Z menghasilkan kurang jelaga apabila dibakar" }, correct: true },
      { id: "d", text: { en: "T leaves K₂Cr₂O₇ orange; Z turns it green", ms: "T tidak mengubah K₂Cr₂O₇; Z menukar kepada hijau" }, correct: false },
    ],
    explanation: {
      en: "T is hexene (C₆H₁₂), which has a higher percentage of carbon by mass per molecule than hexane Z (C₆H₁₄), so T burns with a sootier flame.",
      ms: "T (heksena, C₆H₁₂) mempunyai peratus jisim karbon per molekul yang lebih tinggi daripada Z (heksana, C₆H₁₄), maka lebih banyak jelaga terbentuk.",
    },
  },
  {
    id: "chem-2024-k1-24",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q24",
    question: {
      en: "Which homologous series, functional group, and chemical formula are correctly matched?",
      ms: "Antara berikut, pasangan manakah yang dipadankan dengan betul?",
    },
    options: [
      { id: "a", text: { en: "Alcohol | Carboxylate | C₂H₆O", ms: "Alkohol | Karboksilat | C₂H₆O" }, correct: false },
      { id: "b", text: { en: "Alcohol | Hydroxyl | C₂H₄O₂", ms: "Alkohol | Hidroksil | C₂H₄O₂" }, correct: false },
      { id: "c", text: { en: "Carboxylic acid | Carboxylate | C₂H₆O", ms: "Asid karboksilik | Karboksilat | C₂H₆O" }, correct: false },
      { id: "d", text: { en: "Carboxylic acid | Carboxyl | C₂H₄O₂", ms: "Asid karboksilik | Karboksil | C₂H₄O₂" }, correct: true },
    ],
    explanation: {
      en: "Carboxylic acid has the carboxyl (-COOH) functional group, and ethanoic acid (CH₃COOH) has molecular formula C₂H₄O₂ (F5 p. 71).",
      ms: "Kumpulan berfungsi bagi asid karboksilik ialah karboksil (-COOH) dan formula kimia asid etanoik ialah C₂H₄O₂ (T5 m.s. 71).",
    },
  },
  {
    id: "chem-2024-k1-25",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q25",
    question: {
      en: "Diagram 9 shows an energy profile for Zn + H₂SO₄ → ZnSO₄ + H₂. Which arrow represents the activation energy (Eₐ) of the reaction?\n• W: product energy level\n• X: peak to product\n• Y: reactants to peak\n• Z: reactants level",
      ms: "Rajah 9 menunjukkan gambar rajah profil tenaga bagi tindak balas zink dan asid sulfurik:\n• W: aras hasil\n• X: puncak ke hasil\n• Y: bahan tindak balas ke puncak\n• Z: aras bahan tindak balas\nYang manakah tenaga pengaktifan (Eₐ)?",
    },
    options: [
      { id: "a", text: { en: "W", ms: "W" }, correct: false },
      { id: "b", text: { en: "X", ms: "X" }, correct: false },
      { id: "c", text: { en: "Y", ms: "Y" }, correct: true },
      { id: "d", text: { en: "Z", ms: "Z" }, correct: false },
    ],
    explanation: {
      en: "Activation energy Eₐ (Y) is the energy difference between the reactants and the highest point (transition state peak) on the energy profile (F4 p. 247).",
      ms: "Tenaga pengaktifan (Y) ialah perbezaan tenaga antara bahan tindak balas dengan puncak lengkung profil tenaga (T4 m.s. 247).",
    },
  },
  {
    id: "chem-2024-k1-26",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q26",
    question: {
      en: "Diagram 10 shows an energy level diagram for X₂ + Y₂ → 2XY with ΔH = +180 kJ mol⁻¹. Which statement is correct?",
      ms: "Rajah 10 menunjukkan gambar rajah aras tenaga bagi tindak balas dengan ΔH = +180 kJ mol⁻¹. Pernyataan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "The reaction is exothermic", ms: "Tindak balas adalah eksotermik" }, correct: false },
      { id: "b", text: { en: "Heat energy is released to the surrounding", ms: "Tenaga haba dibebaskan ke persekitaran" }, correct: false },
      { id: "c", text: { en: "Temperature of the mixture decreases during reaction", ms: "Suhu campuran menurun semasa tindak balas" }, correct: true },
      { id: "d", text: { en: "Total energy content of products is lower than reactants", ms: "Kandungan tenaga hasil lebih rendah daripada bahan" }, correct: false },
    ],
    explanation: {
      en: "Since ΔH = +180 kJ mol⁻¹ is positive, the reaction is endothermic (absorbs heat from the surroundings), so the mixture temperature decreases.",
      ms: "Nilai ΔH positif (+180 kJ mol⁻¹) menunjukkan tindak balas endotermik yang menyerap haba, menyebabkan suhu campuran menurun.",
    },
  },
  {
    id: "chem-2024-k1-27",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q27",
    question: {
      en: "For the displacement reaction X + 2AgNO₃ → X(NO₃)₂ + 2Ag, the colourless solution turns blue when X is used. Which metal can replace X to obtain the highest temperature change?",
      ms: "Dalam tindak balas X + 2AgNO₃ → X(NO₃)₂ + 2Ag, larutan tidak berwarna menjadi biru. Logam manakah boleh menggantikan X untuk mendapat perubahan suhu yang paling tinggi?",
    },
    options: [
      { id: "a", text: { en: "Al", ms: "Al" }, correct: true },
      { id: "b", text: { en: "Zn", ms: "Zn" }, correct: false },
      { id: "c", text: { en: "Sn", ms: "Sn" }, correct: false },
      { id: "d", text: { en: "Pb", ms: "Pb" }, correct: false },
    ],
    explanation: {
      en: "The greater the distance between the metal and silver in the electrochemical series, the larger the heat of displacement. Aluminium (Al) is the most electropositive among the options.",
      ms: "Logam Aluminium (Al) paling elektropositif antara pilihan, jadi jaraknya dengan argentum paling jauh dan perubahan suhu paling tinggi.",
    },
  },
  {
    id: "chem-2024-k1-28",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q28",
    question: {
      en: "Table 2 shows fuel values: Fuel L = 20 kJ g⁻¹, Fuel M = 30 kJ g⁻¹. Which statement explains the suitable choice of fuel to grill satays?",
      ms: "Jadual 2 menunjukkan nilai bahan api: L = 20 kJ g⁻¹, M = 30 kJ g⁻¹. Pernyataan manakah betul bagi pemilihan bahan api untuk membakar sate?",
    },
    options: [
      { id: "a", text: { en: "L — The fuel value is lower", ms: "L — Nilai bahan api lebih rendah" }, correct: false },
      { id: "b", text: { en: "M — Releases more heat per unit mass", ms: "M — Membebaskan haba per unit jisim yang lebih tinggi" }, correct: true },
      { id: "c", text: { en: "L — Has smaller mass than M", ms: "L — Mempunyai jisim lebih kecil daripada M" }, correct: false },
      { id: "d", text: { en: "M — Heat of combustion is lower", ms: "M — Haba pembakaran lebih rendah" }, correct: false },
    ],
    explanation: {
      en: "Fuel M has a higher fuel value (30 kJ g⁻¹), meaning 1 gram of M releases more heat energy than L.",
      ms: "Nilai bahan api M lebih tinggi (30 kJ g⁻¹) bermakna ia membebaskan lebih banyak haba per unit jisim.",
    },
  },
  {
    id: "chem-2024-k1-29",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q29",
    question: {
      en: "Diagram 11 shows a process occurring in natural rubber latex: Stage I (negatively charged particles) + Substance Z (containing ion Y) → Stage II → Stage III → Stage IV (coagulated rubber). Identify ion Y and Stage III.",
      ms: "Rajah 11 menunjukkan penggumpalan lateks: Peringkat I + Bahan Z (ion Y) → Peringkat II → Peringkat III → Peringkat IV. Apakah ion Y dan keadaan zarah di Peringkat III?",
    },
    options: [
      { id: "a", text: { en: "Y: OH⁻ | Stage III: Particles collide with each other", ms: "Y: OH⁻ | Peringkat III: Zarah berlanggar antara satu sama lain" }, correct: false },
      { id: "b", text: { en: "Y: H⁺ | Stage III: Particles repel each other", ms: "Y: H⁺ | Peringkat III: Zarah menolak antara satu sama lain" }, correct: false },
      { id: "c", text: { en: "Y: OH⁻ | Stage III: Particles combine with each other", ms: "Y: OH⁻ | Peringkat III: Zarah bergabung antara satu sama lain" }, correct: false },
      { id: "d", text: { en: "Y: H⁺ | Stage III: Particles collide with each other and break", ms: "Y: H⁺ | Peringkat III: Zarah berlanggar antara satu sama lain dan pecah" }, correct: true },
    ],
    explanation: {
      en: "Substance Z is an acid supplying H⁺ ions to neutralise negative protein membranes. In Stage III, rubber particles collide and the protein membranes break, allowing rubber polymers to clump (F5 p. 154).",
      ms: "Z ialah asid (ion H⁺). Pada peringkat III, zarah-zarah berlanggar antara satu sama lain dan membran protein pecah (Buku Teks T5 m.s. 154).",
    },
  },
  {
    id: "chem-2024-k1-30",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q30",
    question: {
      en: "A mother advises her child: \"First, put soap into the water. Then only we put in the dirty clothes.\" Which explains the reason for this action?",
      ms: "Seorang ibu berkata: \"Mula-mula masukkan sabun ke dalam air. Kemudian, baru kita masukkan pakaian kotor.\" Mengapakah ibu bertindak sedemikian?",
    },
    options: [
      { id: "a", text: { en: "To produce alkaline solution", ms: "Untuk menghasilkan larutan beralkali" }, correct: false },
      { id: "b", text: { en: "To produce more foam", ms: "Untuk menghasilkan lebih banyak buih" }, correct: false },
      { id: "c", text: { en: "To reduce the concentration of soap water", ms: "Untuk mengurangkan kepekatan air sabun" }, correct: false },
      { id: "d", text: { en: "To reduce the surface tension of water", ms: "Untuk mengurangkan ketegangan permukaan air" }, correct: true },
    ],
    explanation: {
      en: "Soap lowers the surface tension of water so water can thoroughly wet the fabric surface (F5 p. 173).",
      ms: "Penambahan sabun di dalam air mengurangkan ketegangan permukaan air supaya air dapat membasahi permukaan kain dengan lebih baik (T5 m.s. 173).",
    },
  },
  {
    id: "chem-2024-k1-31",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q31",
    question: {
      en: "Diagram 13 describes basic cosmetic ingredients:\n• P: Gives colour to be more attractive\n• Q: Prevents from spoiling\n• R: Retains moisture\n• S: Forms homogeneous mixture between water and oil\nIdentify P, Q, R, and S.",
      ms: "Rajah 13 menunjukkan maklumat bahan asas kosmetik:\n• P: Memberikan warna menarik\n• Q: Mengelakkan kerosakan\n• R: Mengekalkan kelembapan\n• S: Membentuk campuran homogen antara air dan minyak\nApakah P, Q, R dan S?",
    },
    options: [
      { id: "a", text: { en: "Lecithin | Iron(III) oxide | Paraben | Sodium lactate", ms: "Lesitin | Ferum(III) oksida | Paraben | Natrium laktat" }, correct: false },
      { id: "b", text: { en: "Iron(III) oxide | Paraben | Sodium lactate | Lecithin", ms: "Ferum(III) oksida | Paraben | Natrium laktat | Lesitin" }, correct: true },
      { id: "c", text: { en: "Sodium lactate | Lecithin | Iron(III) oxide | Paraben", ms: "Natrium laktat | Lesitin | Ferum(III) oksida | Paraben" }, correct: false },
      { id: "d", text: { en: "Paraben | Sodium lactate | Lecithin | Iron(III) oxide", ms: "Paraben | Natrium laktat | Lesitin | Ferum(III) oksida" }, correct: false },
    ],
    explanation: {
      en: "Dyes = Iron(III) oxide (P); Preservative = Paraben (Q); Moisturiser = Sodium lactate (R); Emulsifier = Lecithin (S) (F5 p. 185).",
      ms: "P (Pewarna): Ferum(III) oksida; Q (Pengawet): Paraben; R (Pelembap): Natrium laktat; S (Pengemulsi): Lesitin (T5 m.s. 185).",
    },
  },
  {
    id: "chem-2024-k1-32",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q32",
    question: {
      en: "Diagram 14 shows ion X³⁺ with 2.8 electron arrangement and 14 neutrons. What is the nucleon number of atom X?",
      ms: "Rajah 14 menunjukkan ion X³⁺ dengan susunan elektron 2.8 dan mengandungi 14 neutron. Apakah nombor nukleon bagi atom X?",
    },
    options: [
      { id: "a", text: { en: "14", ms: "14" }, correct: false },
      { id: "b", text: { en: "24", ms: "24" }, correct: false },
      { id: "c", text: { en: "27", ms: "27" }, correct: true },
      { id: "d", text: { en: "30", ms: "30" }, correct: false },
    ],
    explanation: {
      en: "Ion X³⁺ has 10 electrons, so neutral atom X had 10 + 3 = 13 electrons (arrangement 2.8.3 → 13 protons). Nucleon number = 13 + 14 = 27.",
      ms: "Ion X³⁺ mempunyai 10 elektron, maka atom X berkeadaan neutral mempunyai 13 elektron (2.8.3) = 13 proton. Nombor nukleon = 13 + 14 = 27.",
    },
  },
  {
    id: "chem-2024-k1-33",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q33",
    question: {
      en: "Equation: 2KClO₃ → 2KCl + 3O₂. What volume of oxygen gas is released at room conditions when 0.3 mol of KClO₃ decomposes? [Molar volume = 24 dm³ mol⁻¹]",
      ms: "Persamaan: 2KClO₃ → 2KCl + 3O₂. Berapakah isi padu gas oksigen terbebas pada keadaan bilik apabila 0.3 mol KClO₃ terurai? [Isi padu molar = 24 dm³ mol⁻¹]",
    },
    options: [
      { id: "a", text: { en: "4.8 dm³", ms: "4.8 dm³" }, correct: false },
      { id: "b", text: { en: "7.2 dm³", ms: "7.2 dm³" }, correct: false },
      { id: "c", text: { en: "10.8 dm³", ms: "10.8 dm³" }, correct: true },
      { id: "d", text: { en: "21.6 dm³", ms: "21.6 dm³" }, correct: false },
    ],
    explanation: {
      en: "Mole ratio KClO₃ : O₂ = 2 : 3. Thus 0.3 mol KClO₃ gives (3/2) × 0.3 = 0.45 mol O₂. Volume = 0.45 × 24 = 10.8 dm³.",
      ms: "Nisbah mol 2 KClO₃ : 3 O₂. 0.3 mol KClO₃ menghasilkan 0.45 mol O₂. Isi padu = 0.45 × 24 = 10.8 dm³.",
    },
  },
  {
    id: "chem-2024-k1-34",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q34",
    question: {
      en: "Diagram 15 shows magnesium isotopes: 79.0% of Mg-24, 10.0% of Mg-25, and 11.0% of Mg-26. What is the relative atomic mass of magnesium?",
      ms: "Rajah 15 menunjukkan kelimpahan isotop magnesium: 79.0% (24), 10.0% (25), dan 11.0% (26). Apakah jisim atom relatif magnesium?",
    },
    options: [
      { id: "a", text: { en: "24.32", ms: "24.32" }, correct: true },
      { id: "b", text: { en: "25.00", ms: "25.00" }, correct: false },
      { id: "c", text: { en: "50.68", ms: "50.68" }, correct: false },
      { id: "d", text: { en: "75.00", ms: "75.00" }, correct: false },
    ],
    explanation: {
      en: "RAM = [(79 × 24) + (10 × 25) + (11 × 26)] / 100 = (1896 + 250 + 286) / 100 = 24.32.",
      ms: "JAR Mg = [(79 × 24) + (10 × 25) + (11 × 26)] / 100 = 24.32.",
    },
  },
  {
    id: "chem-2024-k1-35",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q35",
    question: {
      en: "What is the pH value of a 0.01 mol dm⁻³ potassium hydroxide (KOH) solution?",
      ms: "Apakah nilai pH bagi larutan kalium hidroksida (KOH) 0.01 mol dm⁻³?",
    },
    options: [
      { id: "a", text: { en: "12.3", ms: "12.3" }, correct: false },
      { id: "b", text: { en: "12.0", ms: "12.0" }, correct: true },
      { id: "c", text: { en: "2.0", ms: "2.0" }, correct: false },
      { id: "d", text: { en: "1.7", ms: "1.7" }, correct: false },
    ],
    explanation: {
      en: "KOH is a strong alkali: [OH⁻] = 0.01 mol dm⁻³ → pOH = −log(0.01) = 2 → pH = 14.0 − 2.0 = 12.0.",
      ms: "pOH = −log[0.01] = 2.0; maka pH = 14.0 − 2.0 = 12.0.",
    },
  },
  {
    id: "chem-2024-k1-36",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q36",
    question: {
      en: "Diagram 16 shows synthetic rubber polymer poly(chloroprene): –[CH₂–C(Cl)=CH–CH₂]ₙ–. What is the percentage of carbon atom by mass per monomer molecule? [H=1, C=12, Cl=35.5]",
      ms: "Rajah 16 menunjukkan polimer bagi tali sawat dengan unit ulangan –[CH₂–C(Cl)=CH–CH₂]ₙ–. Berapakah peratus atom karbon per molekul bagi monomer itu? [H=1, C=12, Cl=35.5]",
    },
    options: [
      { id: "a", text: { en: "38.40 %", ms: "38.40 %" }, correct: false },
      { id: "b", text: { en: "53.04 %", ms: "53.04 %" }, correct: false },
      { id: "c", text: { en: "54.23 %", ms: "54.23 %" }, correct: true },
      { id: "d", text: { en: "85.71 %", ms: "85.71 %" }, correct: false },
    ],
    explanation: {
      en: "Monomer formula is C₄H₅Cl (RMM = 4(12) + 5(1) + 35.5 = 88.5). %C = (48 / 88.5) × 100% = 54.23%.",
      ms: "Peratus karbon = [4(12) / (4(12) + 5(1) + 35.5)] × 100% = 54.23%.",
    },
  },
  {
    id: "chem-2024-k1-37",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q37",
    question: {
      en: "KClO₄ is used to produce fireworks. What is the oxidation number of chlorine in KClO₄?",
      ms: "KClO₄ merupakan bahan menghasilkan bunga api. Apakah nombor pengoksidaan bagi klorin dalam KClO₄?",
    },
    options: [
      { id: "a", text: { en: "+1", ms: "+1" }, correct: false },
      { id: "b", text: { en: "−1", ms: "−1" }, correct: false },
      { id: "c", text: { en: "+7", ms: "+7" }, correct: true },
      { id: "d", text: { en: "−7", ms: "−7" }, correct: false },
    ],
    explanation: {
      en: "+1 + x + 4(−2) = 0 → x − 7 = 0 → x = +7.",
      ms: "Nombor pengoksidaan: (+1) + X + 4(−2) = 0 → X = +7.",
    },
  },
  {
    id: "chem-2024-k1-38",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q38",
    question: {
      en: "Diagram 17 shows wiping an arm with an alcohol swab before vaccination.\nI. Arm becomes cold\nII. Temperature of surrounding increases\nIII. The reaction absorbs heat\nIV. Exothermic reaction occurs\nWhich statements are related to this procedure?",
      ms: "Rajah 17 menunjukkan menyapu kapas alkohol pada lengan sebelum suntikan vaksin.\nI. Lengan menjadi sejuk\nII. Suhu persekitaran meningkat\nIII. Tindak balas menyerap haba\nIV. Tindak balas eksotermik berlaku\nYang manakah berkaitan dengan prosedur itu?",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and III", ms: "I dan III" }, correct: true },
      { id: "c", text: { en: "II and IV", ms: "II dan IV" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Evaporation of alcohol is an endothermic process that absorbs heat from the skin, making the arm feel cold (I and III).",
      ms: "Penyejatan alkohol ialah proses endotermik (menyerap haba daripada kulit), menjadikan lengan berasa sejuk (I dan III).",
    },
  },
  {
    id: "chem-2024-k1-39",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q39",
    question: {
      en: "Curves R, P, Q collect 60 cm³ of gas in 20 s, 60 s, and 95 s respectively. A fourth experiment S releases 60 cm³ at an average rate of 0.80 cm³ s⁻¹. Arrange P, Q, R, S in ascending order of rate of reaction.",
      ms: "Lengkung R, P, Q mengumpul 60 cm³ gas masing-masing dalam 20 s, 60 s dan 95 s. Eksperimen S membebaskan 60 cm³ dengan kadar purata 0.80 cm³ s⁻¹. Susun tertib menaik kadar tindak balas.",
    },
    options: [
      { id: "a", text: { en: "Q, S, P, R", ms: "Q, S, P, R" }, correct: true },
      { id: "b", text: { en: "R, P, S, Q", ms: "R, P, S, Q" }, correct: false },
      { id: "c", text: { en: "S, R, P, Q", ms: "S, R, P, Q" }, correct: false },
      { id: "d", text: { en: "R, P, Q, S", ms: "R, P, Q, S" }, correct: false },
    ],
    explanation: {
      en: "Time for S = 60 / 0.80 = 75 s. Rates (cm³ s⁻¹): Q (60/95 = 0.63) < S (60/75 = 0.80) < P (60/60 = 1.00) < R (60/20 = 3.00).",
      ms: "Masa S = 60 / 0.80 = 75 s. Kadar tertib menaik: Q (60/95), S (60/75), P (60/60), R (60/20).",
    },
  },
  {
    id: "chem-2024-k1-40",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q40",
    question: {
      en: "Salt J + HCl gives Solution Q + CO₂ + H₂O. Solution Q forms a white precipitate that dissolves in excess NaOH, and a white precipitate that does NOT dissolve in excess NH₃. Which cations (I: Al³⁺, II: Ca²⁺, III: Pb²⁺, IV: Zn²⁺) may be present? (Official SPM 2024 Key)",
      ms: "Garam J + HCl menghasilkan Larutan Q + CO₂ + H₂O. Larutan Q membentuk mendakan putih larut dalam NaOH berlebihan dan mendakan putih tidak larut dalam NH₃ berlebihan. Kation manakah (I: Al³⁺, II: Ca²⁺, III: Pb²⁺, IV: Zn²⁺) hadir?",
    },
    options: [
      { id: "a", text: { en: "I and II (Per Official Key: Al³⁺ / Pb²⁺ soluble NaOH, check I & III)", ms: "I dan II (Kunci Rasmi A — Al³⁺ & Pb²⁺ larut NaOH berlebihan, tidak larut NH₃ berlebihan)" }, correct: true },
      { id: "b", text: { en: "I and III (Chemically Al³⁺ and Pb²⁺)", ms: "I dan III (Secara kimia: Al³⁺ dan Pb²⁺)" }, correct: false },
      { id: "c", text: { en: "II and IV", ms: "II dan IV" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Official 2024 Jawapan key lists A (with notes: cations soluble in excess NaOH = Pb²⁺, Al³⁺, Zn²⁺; insoluble in excess NH₃ = Pb²⁺, Al³⁺). Note chemically I & III are Al³⁺ & Pb²⁺; keep the official published A key in mind!",
      ms: "Skema Jawapan Rasmi 2024 mencatat kunci A bersama nota: kation larut dalam NaOH berlebihan ialah Pb²⁺, Al³⁺, Zn²⁺; tidak larut dalam NH₃ berlebihan ialah Pb²⁺ dan Al³⁺.",
    },
  },
];

export const CHEMISTRY_2024_K2_SECTIONS: Paper2SectionQuestion[] = [
  {
    id: "chem-2024-k2-q1",
    section: "A",
    questionNumber: 1,
    totalMarks: 5,
    stem: {
      en: "Table 1 shows the atomic radius (0.186 nm to 0.094 nm) and proton number (11 to 18) of Period 3 elements (Na, Mg, Al, Si, P, S, Cl, Ar).",
      ms: "Jadual 1 menunjukkan jejari atom (0.186 nm hingga 0.094 nm) dan nombor proton (11 hingga 18) bagi unsur Kala 3 (Na hingga Ar).",
    },
    parts: [
      {
        label: "1(a)",
        prompt: { en: "State the meaning of period.", ms: "Nyatakan maksud kala." },
        answer: { en: "Horizontal row in the Periodic Table of Elements.", ms: "Baris mengufuk dalam Jadual Berkala Unsur." },
        marks: 1,
      },
      {
        label: "1(b)",
        prompt: { en: "Give one reason why these elements are located in Period 3.", ms: "Beri satu sebab mengapa unsur tersebut ditempatkan dalam Kala 3." },
        answer: { en: "Their atoms have three shells occupied with electrons.", ms: "Atom mempunyai tiga petala yang berisi elektron." },
        marks: 1,
      },
      {
        label: "1(c)(i)",
        prompt: { en: "State one use of argon, Ar in daily life.", ms: "Nyatakan satu kegunaan argon, Ar dalam kehidupan harian." },
        answer: { en: "Used in electric bulbs // Used to provide an inert atmosphere for welding at high temperature.", ms: "Digunakan dalam mentol elektrik // Membekalkan atmosfera lengai dalam kerja mengimpal pada suhu tinggi." },
        marks: 1,
      },
      {
        label: "1(c)(ii)",
        prompt: { en: "State the type of particles that exist in argon, Ar.", ms: "Nyatakan jenis zarah yang wujud dalam argon, Ar." },
        answer: { en: "Atom.", ms: "Atom." },
        marks: 1,
      },
      {
        label: "1(d)",
        prompt: { en: "State the change of the atomic radius of elements in Period 3 from sodium, Na to argon, Ar.", ms: "Nyatakan perubahan jejari atom bagi unsur Kala 3 daripada natrium ke argon." },
        answer: { en: "Decreases.", ms: "Berkurang." },
        marks: 1,
      },
    ],
  },
  {
    id: "chem-2024-k2-q2",
    section: "A",
    questionNumber: 2,
    totalMarks: 5,
    stem: {
      en: "Table 2 shows Atom X (12 protons, 12 neutrons, 12 electrons) and Ion X (12 protons, 12 neutrons, 10 electrons).",
      ms: "Jadual 2 menunjukkan Atom X (12p, 12n, 12e) dan Ion X (12p, 12n, 10e).",
    },
    parts: [
      {
        label: "2(a)(i)",
        prompt: { en: "State the meaning of proton number.", ms: "Nyatakan maksud nombor proton." },
        answer: { en: "Number of protons in the nucleus of an atom.", ms: "Bilangan proton dalam nukleus satu atom." },
        marks: 1,
      },
      {
        label: "2(a)(ii)",
        prompt: { en: "State the subatomic particles found in the nucleus of an atom.", ms: "Nyatakan zarah subatom yang terdapat dalam nukleus suatu atom." },
        answer: { en: "Proton, neutron.", ms: "Proton, neutron." },
        marks: 2,
      },
      {
        label: "2(b)(i)",
        prompt: { en: "Write the electron arrangement of atom X.", ms: "Tuliskan susunan elektron bagi atom X." },
        answer: { en: "2.8.2", ms: "2.8.2" },
        marks: 1,
      },
      {
        label: "2(b)(ii)",
        prompt: { en: "Write the formula for ion X.", ms: "Tulis formula untuk ion X." },
        answer: { en: "X²⁺", ms: "X²⁺" },
        marks: 1,
      },
    ],
  },
  {
    id: "chem-2024-k2-q3",
    section: "A",
    questionNumber: 3,
    totalMarks: 6,
    stem: {
      en: "Diagram 1 shows an MRI machine containing a superconductor, and Siti's hot glass pot cracking when cold water is poured into it.",
      ms: "Rajah 1 menunjukkan mesin MRI yang mengandungi superkonduktor, serta masalah periuk kaca panas Siti yang retak apabila dituang air sejuk.",
    },
    parts: [
      {
        label: "3(a)(i)",
        prompt: { en: "State the name of a superconductor used in the MRI machine.", ms: "Nyatakan nama superkonduktor yang digunakan dalam mesin MRI itu." },
        answer: { en: "Yttrium barium copper oxide.", ms: "Itrium barium kuprum oksida." },
        marks: 1,
      },
      {
        label: "3(a)(ii)",
        prompt: { en: "State the function of the superconductor.", ms: "Nyatakan fungsi superkonduktor tersebut." },
        answer: { en: "To make supermagnet / superconductor magnet.", ms: "Untuk membuat supermagnet / magnet superkonduktor." },
        marks: 1,
      },
      {
        label: "3(a)(iii)",
        prompt: { en: "Give one property of the superconductor.", ms: "Berikan satu sifat superkonduktor itu." },
        answer: { en: "No electrical resistance at a very low temperature.", ms: "Tiada rintangan elektrik pada suhu yang sangat rendah." },
        marks: 1,
      },
      {
        label: "3(b)",
        prompt: { en: "Suggest one suitable type of glass for the pot and explain your answer.", ms: "Cadangkan satu jenis kaca yang sesuai bagi pembuatan periuk itu dan terangkan jawapan anda." },
        answer: {
          en: "1. Borosilicate glass.\n2. Has high heat resistance.\n3. Low thermal expansion coefficient (expands and contracts very little).",
          ms: "1. Kaca borosilikat.\n2. Mempunyai rintangan haba yang tinggi.\n3. Pekali pengembangan terma yang rendah (mengembang dan mengecut sedikit sahaja).",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "chem-2024-k2-q4",
    section: "A",
    questionNumber: 4,
    totalMarks: 7,
    stem: {
      en: "Magnesium reacts with 50 cm³ of 0.2 mol dm⁻³ copper(II) sulphate solution. Temperature rises from 27.5°C to 38.0°C.",
      ms: "Magnesium bertindak balas dengan 50 cm³ larutan kuprum(II) sulfat 0.2 mol dm⁻³. Suhu meningkat daripada 27.5°C ke 38.0°C.",
    },
    parts: [
      {
        label: "4(a)(i)",
        prompt: { en: "State the colour of copper(II) sulphate solution.", ms: "Nyatakan warna larutan kuprum(II) sulfat." },
        answer: { en: "Blue.", ms: "Biru." },
        marks: 1,
      },
      {
        label: "4(a)(ii)",
        prompt: { en: "State the colour change at the end of the experiment and give one reason.", ms: "Nyatakan perubahan warna larutan di akhir eksperimen dan beri satu sebab." },
        answer: { en: "Blue solution becomes paler / colourless because concentration of copper(II) ion / Cu²⁺ decreases.", ms: "Larutan biru semakin pudar / tidak berwarna kerana kepekatan ion kuprum(II) / Cu²⁺ berkurang." },
        marks: 2,
      },
      {
        label: "4(b)",
        prompt: { en: "Calculate the heat of displacement in this experiment. [c = 4.2 J g⁻¹ °C⁻¹, ρ = 1 g cm⁻³]", ms: "Hitungkan haba penyesaran dalam eksperimen itu." },
        answer: { en: "Q = (50)(4.2)(38.0 − 27.5) = 2205 J = 2.205 kJ; n(Cu) = (0.2×50)/1000 = 0.01 mol; ΔH = −2.205 / 0.01 = −220.5 kJ mol⁻¹.", ms: "Q = 50 × 4.2 × 10.5 = 2205 J; mol Cu = 0.01 mol; Haba penyesaran = −220.5 kJ mol⁻¹." },
        marks: 3,
      },
      {
        label: "4(c)",
        prompt: { en: "Predict the temperature change when magnesium is replaced by zinc.", ms: "Ramalkan perubahan suhu apabila magnesium digantikan dengan zink." },
        answer: { en: "Decreases.", ms: "Berkurang." },
        marks: 1,
      },
    ],
  },
  {
    id: "chem-2024-k2-q5",
    section: "A",
    questionNumber: 5,
    totalMarks: 8,
    stem: {
      en: "Table 3 compares boiling points of chlorine Cl₂ (−34.0°C) and ethanol C₂H₅OH (78.0°C), followed by a biodegradable cellulose bag and ammonium ion formation.",
      ms: "Jadual 3 membandingkan takat didih klorin (−34.0°C) dan etanol (78.0°C), beg selulosa terbiodegradasi, dan pembentukan ion ammonium.",
    },
    parts: [
      {
        label: "5(a)(i)-(ii)",
        prompt: { en: "State the type of bond in a chlorine molecule and how it is formed.", ms: "Nyatakan jenis ikatan dalam molekul klorin dan bagaimana ia terbentuk." },
        answer: { en: "Covalent bond, formed by sharing electrons (two chlorine atoms share a pair of electrons).", ms: "Ikatan kovalen, terbentuk melalui perkongsian sepasang elektron antara dua atom klorin." },
        marks: 2,
      },
      {
        label: "5(a)(iii)",
        prompt: { en: "Explain the difference in boiling points between chlorine and ethanol.", ms: "Terangkan perbezaan takat didih antara klorin dan etanol." },
        answer: { en: "Ethanol has hydrogen bonds in addition to intermolecular forces, while chlorine has weak intermolecular forces only. More heat energy is needed to overcome forces in ethanol.", ms: "Etanol mempunyai ikatan hidrogen selain daya tarikan antara molekul manakala klorin hanya mempunyai daya tarikan antara molekul; lebih banyak haba diperlukan untuk etanol." },
        marks: 2,
      },
      {
        label: "5(b)",
        prompt: { en: "Suggest how a consumer can easily open a stubborn biodegradable cellulose plastic bag and give one reason.", ms: "Cadangkan bagaimana pengguna dapat membuka beg plastik selulosa yang sukar dibuka. Berikan satu sebab." },
        answer: { en: "Wet the fingers with water; water molecules on the wet fingers form hydrogen bonds with cellulose.", ms: "Basahkan jari dengan air; molekul air membentuk ikatan hidrogen dengan selulosa." },
        marks: 2,
      },
      {
        label: "5(c)",
        prompt: { en: "Draw the ammonium ion (NH₄⁺) and label the dative bond.", ms: "Lukis ion ammonium (NH₄⁺) dan labelkan ikatan datif itu." },
        answer: { en: "Draw [H₃N → H]⁺ in square brackets with N sharing 3 pairs with H and 1 lone pair (arrow →) donated to H⁺, labelled 'Dative bond'.", ms: "Lukis [H₃N → H]⁺ dalam kurungan siku dengan anak panah (→) daripada pasangan elektron bebas N ke ion H⁺ dilabel 'Ikatan datif'." },
        marks: 2,
      },
    ],
  },
  {
    id: "chem-2024-k2-q6",
    section: "A",
    questionNumber: 6,
    totalMarks: 9,
    stem: {
      en: "Diagram 4 shows conversion: Alcohol X —(Reaction I)→ Ethanoic acid, and Alcohol X + Ethanoic acid —(Reaction II)→ Compound Y.",
      ms: "Rajah 4 menunjukkan carta alir: Alkohol X —(Tindak balas I)→ Asid etanoik, dan Alkohol X + Asid etanoik —(Tindak balas II)→ Sebatian Y.",
    },
    parts: [
      { label: "6(a)-(b)", prompt: { en: "Write the general formula for alcohol and name Alcohol X.", ms: "Tulis formula am bagi alkohol dan nyatakan nama Alkohol X." }, answer: { en: "CₙH₂ₙ₊₁OH; Ethanol.", ms: "CₙH₂ₙ₊₁OH; Etanol." }, marks: 2 },
      { label: "6(c)-(d)", prompt: { en: "Name Reaction I, Reaction II, and Compound Y.", ms: "Nyatakan nama Tindak balas I, II, dan Sebatian Y." }, answer: { en: "I: Oxidation; II: Esterification; Y: Ethyl ethanoate.", ms: "I: Pengoksidaan; II: Pengesteran; Y: Etil etanoat." }, marks: 3 },
      { label: "6(e)(i)", prompt: { en: "Write the chemical equation for Reaction I.", ms: "Tulis persamaan kimia bagi pembentukan asid etanoik melalui tindak balas I." }, answer: { en: "C₂H₅OH + 2[O] → CH₃COOH + H₂O", ms: "C₂H₅OH + 2[O] → CH₃COOH + H₂O" }, marks: 2 },
      { label: "6(e)(ii)", prompt: { en: "Calculate the mass of ethanoic acid produced from 0.3 mol of alcohol X. [H=1, C=12, O=16]", ms: "Hitung jisim asid etanoik yang terhasil daripada 0.3 mol alkohol X." }, answer: { en: "0.3 mol ethanoic acid × 60 g mol⁻¹ = 18 g.", ms: "0.3 mol asid etanoik × 60 = 18 g." }, marks: 2 },
    ],
  },
  {
    id: "chem-2024-k2-q7",
    section: "A",
    questionNumber: 7,
    totalMarks: 10,
    stem: {
      en: "Diagram 5 shows styrene monomer for polystyrene food packaging, Table 4 lists jam & lipstick additives (X, Y, Thickener Z), and part (c) discusses unapproved cosmetic products.",
      ms: "Rajah 5 menunjukkan monomer stirena bagi polistirena, Jadual 4 menyenaraikan bahan tambah jem & gincu, serta isu kosmetik tidak berdaftar.",
    },
    parts: [
      { label: "7(a)(i)-(ii)", prompt: { en: "State the polymerisation type and one other use of polystyrene.", ms: "Nyatakan jenis pempolimeran dan satu kegunaan lain polistirena." }, answer: { en: "Addition polymerisation; making styrofoam / polystyrene plates.", ms: "Pempolimeran penambahan; membuat stirofoam / pinggan polistirena." }, marks: 2 },
      { label: "7(a)(iii)-(iv)", prompt: { en: "Write/draw the polymerisation equation and calculate the RMM of styrene (C₈H₈).", ms: "Tulis/lukis persamaan pempolimeran dan hitung jisim molekul relatif monomer (C₈H₈)." }, answer: { en: "n CH₂=CH(C₆H₅) → –[CH₂–CH(C₆H₅)]ₙ–; RMM = 8(12) + 8(1) = 104.", ms: "n CH₂=CH(C₆H₅) → –[CH₂–CH(C₆H₅)]ₙ–; JMR = (8×12)+(1×8) = 104." }, marks: 3 },
      { label: "7(b)(i)-(ii)", prompt: { en: "Identify additive types X and Y, and give one example of thickener Z for lipstick.", ms: "Kenal pasti jenis bahan tambah X dan Y, serta satu contoh pemekat Z." }, answer: { en: "X: Preservatives; Y: Emulsifiers; Z: Xanthan gum / Acacia gum / Glycerin.", ms: "X: Pengawet; Y: Pengemulsi; Z: Gam xantan / Gam akasia / Gliserin." }, marks: 3 },
      { label: "7(c)", prompt: { en: "Is consumer support for unapproved cosmetic products justifiable? Give a reason.", ms: "Adakah sambutan terhadap produk kosmetik tanpa kelulusan KKM wajar? Beri sebab." }, answer: { en: "No — harmful side effects / may contain banned toxic chemicals / can cause skin cancer.", ms: "Tidak — kesan sampingan berbahaya / mungkin mengandungi bahan kimia terlarang / menyebabkan kanser kulit." }, marks: 2 },
    ],
  },
  {
    id: "chem-2024-k2-q8",
    section: "A",
    questionNumber: 8,
    totalMarks: 10,
    stem: {
      en: "Table 5 compares 0.1 mol dm⁻³ HA (pH 1) and HB (pH 5). Diagram 6 compares strong alkali X and weak alkali Y. A farmer treats a bee sting.",
      ms: "Jadual 5 membandingkan asid HA (0.1M, pH 1) dan HB (0.1M, pH 5). Rajah 6 membandingkan alkali X dan Y, dan rawatan sengatan lebah.",
    },
    parts: [
      { label: "8(a)(i)-(ii)", prompt: { en: "State the meaning of pH and explain why HB has a higher pH than HA.", ms: "Nyatakan maksud pH dan terangkan mengapa asid HB mempunyai pH lebih tinggi." }, answer: { en: "Logarithmic measure of [H⁺]; HB has a lower concentration of H⁺ ions (weak acid, partially ionised).", ms: "Pengukuran logaritma ke atas kepekatan ion H⁺; HB mempunyai kepekatan ion H⁺ lebih rendah." }, marks: 2 },
      { label: "8(a)(iii)", prompt: { en: "Calculate H₂ gas volume when 50 cm³ of 0.1 mol dm⁻³ HA reacts with excess Mg: 2HA + Mg → MgA₂ + H₂.", ms: "Hitung isi padu gas H₂ daripada 50 cm³ asid HA 0.1 mol dm⁻³ dengan Mg berlebihan." }, answer: { en: "n(HA) = (0.1×50)/1000 = 0.005 mol → n(H₂) = 0.0025 mol → Volume = 0.0025 × 24 = 0.06 dm³.", ms: "Bil mol HA = 0.005 mol → 0.0025 mol H₂ → Isi padu = 0.0025 × 24 = 0.06 dm³." }, marks: 3 },
      { label: "8(b)", prompt: { en: "Explain the difference in alkali strength between solution X and Y.", ms: "Terangkan perbezaan kekuatan alkali antara larutan X dan larutan Y." }, answer: { en: "X is a strong alkali (completely ionised, high [OH⁻]); Y is a weak alkali (partially ionised, low [OH⁻]).", ms: "X ialah alkali kuat (kepekatan ion OH⁻ tinggi) manakala Y ialah alkali lemah (kepekatan ion OH⁻ rendah)." }, marks: 2 },
      { label: "8(c)", prompt: { en: "Suggest a substance to neutralise a bee sting and state the treatment steps.", ms: "Cadangkan satu bahan merawat sengatan lebah dan nyatakan langkah rawatan menggunakan konsep peneutralan." }, answer: { en: "Toothpaste / soap / calcium hydroxide; clean/wash with water (or apply ice) then apply toothpaste/soap to neutralise the acidic sting.", ms: "Ubat gigi / air sabun / kalsium hidroksida; basuh/lap kawasan sengatan kemudian sapu ubat gigi atau air sabun." }, marks: 3 },
    ],
  },
  {
    id: "chem-2024-k2-q9",
    section: "B",
    questionNumber: 9,
    totalMarks: 20,
    stem: {
      en: "Diagram 7 shows CO₂ gas collected from CaCO₃ + dilute HCl (reaching 42 cm³ at 240 s; 35 cm³ at 120 s; 40 cm³ at 180 s). Table 6 compares Exp I (0.1M HNO₃, 120s), II (0.05M HNO₃, 180s), and III (0.05M HNO₃ + CuSO₄, 80s).",
      ms: "Rajah 7 menunjukkan graf isi padu CO₂ (42 cm³ pada 240 s; 35 cm³ pada 120 s; 40 cm³ pada 180 s). Jadual 6 membandingkan Eksperimen I, II dan III bagi tindak balas zink dan asid nitrik.",
    },
    parts: [
      { label: "9(a)(i)", prompt: { en: "State the meaning of rate of reaction and write the equation for CaCO₃ + HCl.", ms: "Nyatakan maksud kadar tindak balas dan tulis persamaan kimia bagi CaCO₃ + HCl." }, answer: { en: "Change in quantity of reactant/product per unit time. CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O.", ms: "Perubahan kuantiti bahan/hasil tindak balas per unit masa. CaCO₃ + 2HCl → CaCl₂ + CO₂ + H₂O." }, marks: 3 },
      { label: "9(a)(ii)", prompt: { en: "Determine the average rate of reaction in the 3rd minute and the overall average rate.", ms: "Tentukan kadar tindak balas purata dalam minit ketiga dan kadar purata keseluruhan." }, answer: { en: "3rd min = (40−35)/(180−120) = 0.083 cm³ s⁻¹; Overall = 42/240 = 0.175 cm³ s⁻¹.", ms: "Minit ketiga = (40−35)/(180−120) = 0.083 cm³ s⁻¹; Keseluruhan = 42/240 = 0.175 cm³ s⁻¹." }, marks: 4 },
      { label: "9(b)(i)", prompt: { en: "Compare I & II and II & III using Collision Theory.", ms: "Bandingkan kadar I & II serta II & III berdasarkan Teori Perlanggaran." }, answer: { en: "I > II: higher [HNO₃] → more H⁺ ions per unit volume → higher frequency of collisions & effective collisions. III > II: CuSO₄ catalyst lowers activation energy → more particles achieve lower Eₐ → higher frequency of effective collisions.", ms: "I > II: kepekatan ion H⁺ lebih tinggi → frekuensi perlanggaran berkesan lebih tinggi. III > II: mangkin CuSO₄ merendahkan tenaga pengaktifan → lebih banyak zarah mencapai Eₐ lebih rendah → frekuensi perlanggaran berkesan lebih tinggi." }, marks: 10 },
      { label: "9(b)(ii)", prompt: { en: "Repeat Exp I with a strong diprotic acid of same concentration. State the effect, reason, and name the acid.", ms: "Ulang Eksperimen I dengan asid kuat dwiprotik kepekatan sama. Nyatakan kesan, alasan, dan nama asid." }, answer: { en: "Rate is higher because [H⁺] is doubled; Sulphuric acid.", ms: "Kadar lebih tinggi kerana kepekatan ion H⁺ dua kali ganda; Asid sulfurik." }, marks: 3 },
    ],
  },
  {
    id: "chem-2024-k2-q10",
    section: "B",
    questionNumber: 10,
    totalMarks: 20,
    stem: {
      en: "Diagram 8.1 shows Zn + Cu(NO₃)₂; Diagram 8.2 shows an Mg/Cl₂ chemical cell (E⁰: Mg = −2.38 V, Cl₂ = +1.36 V); Diagram 8.3 compares Set I, II, III electrolysis of CuCl₂.",
      ms: "Rajah 8.1 menunjukkan Zn + Cu(NO₃)₂; Rajah 8.2 sel kimia Mg/Cl₂ (E⁰: Mg = −2.38 V, Cl₂ = +1.36 V); Rajah 8.3 elektrolisis CuCl₂ Set I, II dan III.",
    },
    parts: [
      { label: "10(a)", prompt: { en: "Define redox reaction, identify oxidising & reducing agents, and state the colour of Cu(NO₃)₂ solution.", ms: "Nyatakan maksud redoks, agen pengoksidaan, agen penurunan dan warna larutan Cu(NO₃)₂." }, answer: { en: "Reaction where oxidation and reduction occur simultaneously; Oxidising agent: Cu(NO₃)₂ / Cu²⁺; Reducing agent: Zn; Colour: Blue.", ms: "Pengoksidaan dan penurunan berlaku serentak; Agen pengoksidaan: Cu(NO₃)₂ / Cu²⁺; Agen penurunan: Zink; Warna: Biru." }, marks: 4 },
      { label: "10(b)", prompt: { en: "For Mg/Cl₂ cell: identify negative & positive terminals, write overall ionic equation and cell notation.", ms: "Bagi sel Mg/Cl₂: kenal pasti terminal negatif & positif, tulis persamaan ion keseluruhan dan notasi sel." }, answer: { en: "Negative: Mg; Positive: Pt; Mg + Cl₂ → Mg²⁺ + 2Cl⁻; Cell notation: Mg(s) | Mg²⁺(aq) || Cl₂(g), Cl⁻(aq) | Pt(s).", ms: "Negatif: Magnesium; Positif: Platinum; Mg + Cl₂ → Mg²⁺ + 2Cl⁻; Mg(p)|Mg²⁺(ak)||Cl₂(g),Cl⁻(ak)|Pt(p)." }, marks: 6 },
      { label: "10(c)(i)-(iii)", prompt: { en: "List all ions in CuCl₂(aq), write anode half-equations for Set I & III, compare blue colour observations, and state anode products for Set I–III (including 1.0 mol dm⁻³ Set I).", ms: "Senaraikan ion dalam CuCl₂, tulis setengah persamaan anod Set I & III, bandingkan pemerhatian warna biru, serta hasil anod Set I–III." }, answer: { en: "Ions: Cu²⁺, H⁺, Cl⁻, OH⁻. Set I anode: 4OH⁻ → 2H₂O + O₂ + 4e⁻ (O₂ gas, blue fades); Set II & III active Cu anode: Cu → Cu²⁺ + 2e⁻ (Cu²⁺ ion, blue intensity unchanged); at 1.0M Set I anode produces Cl₂ gas.", ms: "Ion: Cl⁻, OH⁻, Cu²⁺, H⁺. Set I: 4OH⁻→2H₂O+O₂+4e⁻ (O₂, biru pudar); Set II & III: Cu→Cu²⁺+2e⁻ (ion Cu²⁺, warna biru kekal); Set I 1.0M: gas Cl₂." }, marks: 10 },
    ],
  },
  {
    id: "chem-2024-k2-q11",
    section: "C",
    questionNumber: 11,
    totalMarks: 20,
    stem: {
      en: "Diagram 9.1 shows photochromic glass windows; Table 8 shows composite materials A (bridge/building), B (helmet/bumper), C (network cable); Diagram 9.2 compares Soap A vs Detergent B in hard water; and (d) uses used cooking oil to make soap bar.",
      ms: "Rajah 9.1 menunjukkan kaca fotokromik; Jadual 8 bahan komposit A, B, C; Rajah 9.2 agen pencuci A vs B dalam air liat; dan (d) pembuatan sabun buku daripada minyak masak terpakai.",
    },
    parts: [
      { label: "11(a)", prompt: { en: "Name the substances in photochromic glass and explain how they reduce UV rays.", ms: "Namakan bahan dalam kaca fotokromik dan terangkan bagaimana ia berfungsi." }, answer: { en: "Silver chloride (AgCl) and copper(I) chloride (CuCl). Formation of silver atoms blocks light; in dim light CuCl catalyses the reverse reaction to turn transparent again.", ms: "AgCl dan CuCl. Atom argentum menghalang cahaya; apabila malap, CuCl memangkinkan tindak balas berbalik." }, marks: 3 },
      { label: "11(b)", prompt: { en: "Identify composite materials A, B, and C, and state the original components of one of them.", ms: "Nyatakan bahan komposit A, B dan C serta komponen asal bagi salah satu daripadanya." }, answer: { en: "A: Reinforced concrete (concrete + steel bars); B: Fibreglass (plastic + glass fibre); C: Optical fibre (glass/silica + glass/plastic cladding).", ms: "A: Konkrit diperkukuhkan (konkrit + tetulang keluli); B: Kaca gentian; C: Gentian optik." }, marks: 5 },
      { label: "11(c)", prompt: { en: "Choose the better cleaning agent in hard water from Diagram 9.2 and explain.", ms: "Pilih agen pencuci yang lebih berkesan dalam air liat dan terangkan." }, answer: { en: "Cleaning agent B (detergent). Anion B reacts with Ca²⁺ to form soluble calcium salt, so scum is not formed.", ms: "Agen pencuci B (detergen). Anion B bertindak balas dengan ion Ca²⁺ membentuk garam kalsium terlarut; kekat tidak terhasil." }, marks: 4 },
      { label: "11(d)", prompt: { en: "Suggest an alkali and describe the method to make soap bar from used cooking oil.", ms: "Cadangkan satu alkali dan huraikan kaedah menghasilkan sabun buku daripada minyak masak terpakai." }, answer: { en: "NaOH or KOH. Pour used cooking oil into a container, add water and solid NaOH, stir until dissolved (heat/cool), pour into moulds, and leave until soap hardens.", ms: "NaOH atau KOH. Tuang minyak masak terpakai ke dalam bekas, tambah air dan serbuk NaOH, kacau hingga larut, biarkan sejuk dan tuang ke dalam acuan sehingga keras." }, marks: 8 },
    ],
  },
];

export function getChemistry2024K2QuizItems(): QuizItem[] {
  return [
    {
      id: "chem-2024-k2-draw-ammonium",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2024 K2 • Q5(c) Drawing [2m]",
      question: {
        en: "Paper 2 Drawing Task (Q5c): Ammonium ion (NH₄⁺) is formed through a dative bond between H⁺ and N in ammonia (NH₃). Draw the Lewis structure (dot-and-cross diagram) of the ammonium ion [NH₄]⁺ and label the dative bond (arrow →).",
        ms: "Tugas Melukis Kertas 2 (S5c): Ion ammonium (NH₄⁺) terbentuk melalui ikatan datif antara ion H⁺ dengan atom N dalam molekul ammonia (NH₃). Lukis struktur Lewis (titik-silang) bagi ion ammonium [NH₄]⁺ dan labelkan ikatan datif (→).",
      },
      options: [
        { id: "draw-ok", text: { en: "Drawn & checked against Skema", ms: "Dilukis & disemak dengan Skema" }, correct: true },
      ],
      drawingChecklist: [
        {
          en: "Central N atom surrounded by 4 H atoms (3 covalent dot-and-cross bonds ●×)",
          ms: "Atom N di tengah dikelilingi 4 atom H (3 ikatan kovalen biasa titik-silang ●×)",
        },
        {
          en: "1 dative bond with arrow (→) from N's lone pair (●●) pointing toward H",
          ms: "1 ikatan datif dengan anak panah (→) daripada pasangan elektron bebas N (●●) ke arah H",
        },
        {
          en: "Explicit label 'Dative bond' / 'Ikatan datif' on the arrow",
          ms: "Label 'Ikatan datif' / 'Dative bond' pada anak panah",
        },
        {
          en: "Square brackets [ ... ] around the whole ion with + charge at top right",
          ms: "Kurungan siku [ ... ] mengelilingi struktur dengan cas + di penjuru kanan atas",
        },
      ],
      sampleAnswer: {
        en: "Show central N bonded to 3 H atoms (dot-and-cross pairs) plus an arrow (→) from N's remaining lone pair pointing to the 4th H inside square brackets with charge +1, labelled 'Dative bond'.",
        ms: "Lukis atom N di tengah berkongsi elektron dengan 3 H (titik-silang) serta anak panah (→) daripada pasangan elektron bebas N ke H keempat dalam kurungan siku bercas +, dilabel 'Ikatan datif'.",
      },
      explanation: {
        en: "Skema Q5(c): 1m correct atoms/electrons + brackets & + charge; 1m arrow pointing from N's lone pair to H labelled dative bond.",
        ms: "Skema S5(c): 1m rajah atom/elektron dengan kurungan [ ]⁺; 1m anak panah ikatan datif berlabel.",
      },
    },
    {
      id: "chem-2024-k2-draw-polystyrene",
      type: "KBAT",
      inputMode: "drawing",
      yearTag: "SPM 2024 K2 • Q7(a)(iii) Drawing [2m]",
      question: {
        en: "Paper 2 Drawing Task (Q7a)(iii): Sketch the structural polymerisation equation forming polystyrene from styrene monomers (with benzene ring, double bond breaking, square brackets, and subscript n).",
        ms: "Tugas Melukis Kertas 2 (S7a)(iii): Lakarkan persamaan struktur pempolimeran bagi pembentukan polistirena daripada n monomer stirena (bersama gelang benzena, kurungan siku dan subskrip n).",
      },
      options: [
        { id: "draw-ok", text: { en: "Drawn & checked against Skema", ms: "Dilukis & disemak dengan Skema" }, correct: true },
      ],
      drawingChecklist: [
        {
          en: "Reactant side shows n + styrene monomer with C=C double bond and benzene ring",
          ms: "Bahagian bahan menunjukkan n + monomer stirena lengkap dengan C=C dan gelang benzena",
        },
        {
          en: "Reaction arrow (→) leading to polystyrene repeating unit with C–C single bond",
          ms: "Anak panah tindak balas (→) ke unit ulangan polistirena dengan ikatan tunggal C–C",
        },
        {
          en: "Open bonds extending through square brackets [ ... ] with subscript n outside",
          ms: "Ikatan terbuka merentasi kurungan siku [ ... ] berserta subskrip n di luar",
        },
      ],
      sampleAnswer: {
        en: "n CH₂=CH(C₆H₅) → –[CH₂–CH(C₆H₅)]ₙ– (show open C–C bonds extending through the square brackets).",
        ms: "n CH₂=CH(C₆H₅) → –[CH₂–CH(C₆H₅)]ₙ– (tunjukkan ikatan tunggal C–C merentasi kurungan siku dengan subskrip n).",
      },
      explanation: {
        en: "Skema Q7(a)(iii): 1m correct styrene monomer with 'n'; 1m correct repeating unit with brackets, open bonds, and 'n'.",
        ms: "Skema S7(a)(iii): 1m struktur monomer betul dengan 'n'; 1m unit ulangan berpolimer dengan ikatan terbuka dan 'n'.",
      },
    },
    {
      id: "chem-2024-k2-typed-q1",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2024 K2 • Q1 & Q2 [10m]",
      question: {
        en: "Paper 2 Typed Answer (Q1 & Q2): Explain why Na–Ar are placed in Period 3, state the change in atomic radius across Period 3, and give the electron arrangement of atom X (12 protons) plus the formula of ion X.",
        ms: "Jawapan Bertulis Kertas 2 (S1 & S2): Terangkan mengapa Na–Ar ditempatkan dalam Kala 3, nyatakan perubahan jejari atom, serta tuliskan susunan elektron atom X (12 proton) dan formula ion X.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["three shells", "tiga petala", "decreases", "berkurang", "2.8.2", "x2+"],
      sampleAnswer: {
        en: "All Period 3 atoms have three shells occupied with electrons. Atomic radius decreases from Na to Ar. Atom X (12p) has electron arrangement 2.8.2 and forms ion X²⁺.",
        ms: "Atom mempunyai tiga petala yang berisi elektron. Jejari atom berkurang dari Na ke Ar. Susunan elektron X ialah 2.8.2 dan formula ion ialah X²⁺.",
      },
      explanation: {
        en: "Skema Q1–Q2: 3 electron shells → atomic radius decreases across period due to stronger nuclear attraction → 2.8.2 → X²⁺.",
        ms: "Skema S1–S2: Tiga petala berisi elektron → jejari berkurang merentasi kala → 2.8.2 → X²⁺.",
      },
    },
    {
      id: "chem-2024-k2-typed-q3",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2024 K2 • Q3 [6m]",
      question: {
        en: "Paper 2 Typed Answer (Q3): Name the superconductor used in an MRI machine and suggest a suitable glass (with reason) to prevent a hot glass pot from cracking when cold water is poured into it.",
        ms: "Jawapan Bertulis Kertas 2 (S3): Namakan superkonduktor dalam mesin MRI dan cadangkan jenis kaca yang sesuai (berserta sebab) supaya periuk kaca tidak retak apabila dituang air sejuk.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["yttrium", "itrium", "borosilicate", "borosilikat", "thermal expansion", "pengembangan terma", "heat resistance", "rintangan haba"],
      sampleAnswer: {
        en: "Yttrium barium copper oxide (used for supermagnets, zero electrical resistance at very low temperature). Use borosilicate glass because it has high heat resistance and a low thermal expansion coefficient.",
        ms: "Itrium barium kuprum oksida. Guna kaca borosilikat kerana mempunyai rintangan haba tinggi dan pekali pengembangan terma yang rendah.",
      },
      explanation: {
        en: "Skema Q3: YBCO + zero electrical resistance at low temp + borosilicate glass (high heat resistance, low thermal expansion).",
        ms: "Skema S3: Itrium barium kuprum oksida + kaca borosilikat (rintangan haba tinggi, pekali pengembangan terma rendah).",
      },
    },
    {
      id: "chem-2024-k2-typed-q4",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2024 K2 • Q4 [7m]",
      question: {
        en: "Paper 2 Typed Answer (Q4): Mg reacts with 50 cm³ of 0.2 mol dm⁻³ CuSO₄ causing temperature to rise from 27.5°C to 38.0°C. State the colour change and calculate the heat of displacement ΔH (kJ mol⁻¹).",
        ms: "Jawapan Bertulis Kertas 2 (S4): Mg bertindak balas dengan 50 cm³ CuSO₄ 0.2 mol dm⁻³ menaikkan suhu dari 27.5°C ke 38.0°C. Nyatakan perubahan warna dan hitungkan haba penyesaran ΔH (kJ mol⁻¹).",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["paler", "pudar", "colourless", "tidak berwarna", "2205", "0.01", "220.5"],
      sampleAnswer: {
        en: "Blue solution turns paler/colourless as [Cu²⁺] decreases. Q = 50 × 4.2 × 10.5 = 2205 J. n = 0.2 × 50 / 1000 = 0.01 mol. ΔH = −220.5 kJ mol⁻¹.",
        ms: "Larutan biru menjadi pudar/tidak berwarna kerana kepekatan Cu²⁺ berkurang. Q = 2205 J; mol = 0.01 mol; ΔH = −220.5 kJ mol⁻¹.",
      },
      explanation: {
        en: "Skema Q4: Q = mcθ = 2205 J; n = MV/1000 = 0.01 mol; ΔH = −220.5 kJ mol⁻¹ (exothermic).",
        ms: "Skema S4: Q = 2205 J; n = 0.01 mol; ΔH = −220.5 kJ mol⁻¹.",
      },
    },
    {
      id: "chem-2024-k2-typed-q6",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2024 K2 • Q6 [9m]",
      question: {
        en: "Paper 2 Typed Answer (Q6): Identify Alcohol X, Reaction I, Reaction II, and Compound Y when ethanoic acid is produced and esterified back with X. Calculate the mass of ethanoic acid formed from 0.3 mol of X.",
        ms: "Jawapan Bertulis Kertas 2 (S6): Kenal pasti Alkohol X, Tindak balas I, Tindak balas II dan Sebatian Y, serta hitung jisim asid etanoik terhasil daripada 0.3 mol Alkohol X.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["ethanol", "etanol", "oxidation", "pengoksidaan", "esterification", "pengesteran", "ethyl ethanoate", "etil etanoat", "18"],
      sampleAnswer: {
        en: "Alcohol X = Ethanol; Reaction I = Oxidation; Reaction II = Esterification; Compound Y = Ethyl ethanoate; Mass = 0.3 × 60 = 18 g.",
        ms: "Alkohol X = Etanol; Tindak balas I = Pengoksidaan; II = Pengesteran; Y = Etil etanoat; Jisim = 0.3 × 60 = 18 g.",
      },
      explanation: {
        en: "Skema Q6: C₂H₅OH + 2[O] → CH₃COOH + H₂O; 0.3 mol × 60 g/mol = 18 g.",
        ms: "Skema S6: Etanol, Pengoksidaan, Pengesteran, Etil etanoat, Jisim = 18 g.",
      },
    },
    {
      id: "chem-2024-k2-typed-q8-q9",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2024 K2 • Q8 & Q9 [17m]",
      question: {
        en: "Paper 2 Typed Answer (Q8–Q9): Calculate H₂ volume from 50 cm³ of 0.1M HA + excess Mg, state a neutralisation treatment for a bee sting, and find the average CO₂ rate in minute 3 (35→40 cm³) and overall (42 cm³ in 240s).",
        ms: "Jawapan Bertulis Kertas 2 (S8–S9): Hitung isi padu gas H₂ daripada 50 cm³ asid HA 0.1M, cadangkan rawatan peneutralan sengatan lebah, dan hitung kadar purata minit ke-3 (35→40 cm³) serta keseluruhan (42 cm³ / 240s).",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["0.06", "toothpaste", "ubat gigi", "soap", "sabun", "0.083", "0.175"],
      sampleAnswer: {
        en: "Volume H₂ = 0.0025 × 24 = 0.06 dm³. Clean and apply toothpaste/soap/Ca(OH)₂. Rate in 3rd min = (40−35)/(180−120) = 0.083 cm³ s⁻¹; Overall = 42/240 = 0.175 cm³ s⁻¹.",
        ms: "Isi padu H₂ = 0.06 dm³. Sapu ubat gigi atau air sabun. Kadar minit ketiga = 0.083 cm³ s⁻¹; Keseluruhan = 0.175 cm³ s⁻¹.",
      },
      explanation: {
        en: "Skema Q8–Q9: 0.06 dm³ H₂ + alkaline neutralisation + 0.083 cm³ s⁻¹ & 0.175 cm³ s⁻¹.",
        ms: "Skema S8–S9: 0.06 dm³ H₂ + ubat gigi/sabun + 0.083 & 0.175 cm³ s⁻¹.",
      },
    },
    {
      id: "chem-2024-k2-typed-q10-q11",
      type: "KBAT",
      inputMode: "typed",
      yearTag: "SPM 2024 K2 • Q10 & Q11 [20m]",
      question: {
        en: "Paper 2 Typed Answer (Q10–Q11): Write the cell notation for Mg/Cl₂ (E⁰: Mg −2.38V, Cl₂ +1.36V), identify the better cleaning agent in hard water (A vs B) and explain, and name the alkali needed to turn used cooking oil into bar soap.",
        ms: "Jawapan Bertulis Kertas 2 (S10–S11): Tulis notasi sel bagi Mg/Cl₂, pilih agen pencuci terbaik dalam air liat (A atau B) dan terangkan, serta namakan alkali membuat sabun buku daripada minyak terpakai.",
      },
      options: [{ id: "typed", text: { en: "Typed", ms: "Bertulis" }, correct: true }],
      correctKeywords: ["mg", "pt", "cl2", "agent b", "pencuci b", "scum", "kekat", "naoh", "sodium hydroxide", "natrium hidroksida"],
      sampleAnswer: {
        en: "Mg(s) | Mg²⁺(aq) || Cl₂(g), Cl⁻(aq) | Pt(s). Choose Cleaning agent B (detergent) because it reacts with Ca²⁺ to form soluble calcium salt and does not form scum. Use NaOH or KOH to saponify used cooking oil into bar soap.",
        ms: "Mg(p)|Mg²⁺(ak)||Cl₂(g),Cl⁻(ak)|Pt(p). Pilih Agen pencuci B kerana menghasilkan garam kalsium larut dan tidak membentuk kekat. Gunakan NaOH/KOH untuk membuat sabun.",
      },
      explanation: {
        en: "Skema Q10–Q11: Cell notation Mg→Pt; Detergent B forms soluble Ca salt (no scum); Saponification uses NaOH/KOH.",
        ms: "Skema S10–S11: Notasi sel Mg/Cl₂; Agen pencuci B tiada kekat; Sabun menggunakan NaOH/KOH.",
      },
    },
  ];
}
