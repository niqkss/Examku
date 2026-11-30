import type { QuizItem } from "@/components/spm-quiz-runner";

import type { SpmQuestion } from "./spm-data";
import type { Paper2SectionQuestion } from "./spm-physics-2024";

export const BIOLOGY_2023_K1_QUESTIONS: SpmQuestion[] = [
  {
    id: "bio-2023-k1-1",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q1",
    question: {
      en: "Diagram 1 shows molecule Y moving across the plasma membrane from outside (higher concentration) to inside (lower concentration) through a channel/carrier protein without ATP. What is the process?",
      ms: "Rajah 1 menunjukkan molekul Y merentasi membran plasma dari luar sel (kepekatan tinggi) ke dalam sel (kepekatan rendah) melalui protein pengangkut tanpa ATP. Apakah proses itu?",
    },
    options: [
      { id: "a", text: { en: "Osmosis", ms: "Osmosis" }, correct: false },
      { id: "b", text: { en: "Simple diffusion", ms: "Resapan ringkas" }, correct: false },
      { id: "c", text: { en: "Facilitated diffusion", ms: "Resapan berbantu" }, correct: true },
      { id: "d", text: { en: "Active transport", ms: "Pengangkutan aktif" }, correct: false },
    ],
    explanation: {
      en: "Movement of polar/charged molecules down their concentration gradient via transport proteins without energy (ATP) is facilitated diffusion.",
      ms: "Pergerakan molekul menuruni kecerunan kepekatan melalui protein liang atau pembawa tanpa tenaga ATP ialah resapan berbantu.",
    },
  },
  {
    id: "bio-2023-k1-2",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q2",
    question: {
      en: "Characteristics of a cell component: Small cylindrical structures that exist in pairs; Made up of complex arrangement of microtubules. What is the function of this cell component?",
      ms: "Ciri-ciri satu komponen sel: Struktur silinder kecil yang wujud secara berpasangan; Terdiri daripada susunan mikrotubul kompleks. Apakah fungsi komponen sel tersebut?",
    },
    options: [
      { id: "a", text: { en: "Maintains the position of chromosomes during cell division", ms: "Mengekalkan kedudukan kromosom semasa pembahagian sel" }, correct: false },
      { id: "b", text: { en: "Forms spindle fibre during cell division in animal cell", ms: "Membentuk gentian gelendong semasa pembahagian sel dalam sel haiwan" }, correct: true },
      { id: "c", text: { en: "Controls the movement of vesicles in the cytoplasm", ms: "Mengawal pergerakan vesikel dalam sitoplasma" }, correct: false },
      { id: "d", text: { en: "Enables RNA to move in the cytoplasm", ms: "Membolehkan RNA bergerak dalam sitoplasma" }, correct: false },
    ],
    explanation: {
      en: "The component described is the centriole, which exists in pairs in animal cells and forms spindle fibres during cell division.",
      ms: "Komponen tersebut ialah sentriol yang membentuk gentian gelendong semasa pembahagian sel dalam sel haiwan.",
    },
  },
  {
    id: "bio-2023-k1-3",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q3",
    question: {
      en: "Diagram 2 shows a graph of the density of cell components in a plant cell: Nucleus, Vacuole, and Mitochondrion are present, while Chloroplast density is zero. In which part of the plant can this cell be found?",
      ms: "Rajah 2 menunjukkan graf kepadatan komponen sel dalam satu sel tumbuhan: Nukleus, Vakuol dan Mitokondrion hadir manakala Kloroplas sifar. Di bahagian tumbuhan manakah sel tersebut boleh dijumpai?",
    },
    options: [
      { id: "a", text: { en: "Leaf", ms: "Daun" }, correct: false },
      { id: "b", text: { en: "Root", ms: "Akar" }, correct: true },
      { id: "c", text: { en: "Stem", ms: "Batang" }, correct: false },
      { id: "d", text: { en: "Peduncle", ms: "Pedunkel" }, correct: false },
    ],
    explanation: {
      en: "Underground root cells are not exposed to sunlight and lack chloroplasts, whereas leaf, green stem, and peduncle cells contain chloroplasts.",
      ms: "Sel akar berada di bawah tanah dan tidak terdedah kepada cahaya matahari, oleh itu tidak mengandungi kloroplas.",
    },
  },
  {
    id: "bio-2023-k1-4",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q4",
    question: {
      en: "Diagram 3 shows Visking tubing filled with Solution P immersed in a beaker containing Solution Q. After five hours, the size of the Visking tubing increases. What are P and Q initially?",
      ms: "Rajah 3 menunjukkan tiub Visking berisi Larutan P direndam dalam Larutan Q. Selepas lima jam, saiz tiub Visking didapati bertambah. Apakah Larutan P dan Q pada awal eksperimen?",
    },
    options: [
      { id: "a", text: { en: "P: Hypotonic | Q: Hypertonic", ms: "P: Hipotonik | Q: Hipertonik" }, correct: false },
      { id: "b", text: { en: "P: Isotonic | Q: Hypotonic", ms: "P: Isotonik | Q: Hipotonik" }, correct: false },
      { id: "c", text: { en: "P: Hypertonic | Q: Hypotonic", ms: "P: Hipertonik | Q: Hipotonik" }, correct: true },
      { id: "d", text: { en: "P: Hypertonic | Q: Isotonic", ms: "P: Hipertonik | Q: Isotonik" }, correct: false },
    ],
    explanation: {
      en: "Because Visking tubing expanded, water moved by osmosis from the surrounding hypotonic solution (Q) into the hypertonic solution inside the tubing (P).",
      ms: "Air meresap masuk secara osmosis dari larutan Q yang hipotonik ke dalam tiub Visking yang mengandungi larutan P yang hipertonik.",
    },
  },
  {
    id: "bio-2023-k1-5",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q5",
    question: {
      en: "Diagram 4 shows Fat X (all C–C single bonds) and Fat Y (contains a C=C double bond). Which of the following is correct for X and Y?",
      ms: "Rajah 4 menunjukkan Lemak X (semua ikatan tunggal C–C) dan Lemak Y (mempunyai ikatan ganda dua C=C). Yang manakah betul bagi X dan Y?",
    },
    options: [
      { id: "a", text: { en: "Fat X: Unsaturated fats | Fat Y: Saturated fats", ms: "Lemak X: Lemak tak tepu | Lemak Y: Lemak tepu" }, correct: false },
      { id: "b", text: { en: "Fat X: Liquid at room temperature | Fat Y: Solid at room temperature", ms: "Lemak X: Cecair pada suhu bilik | Lemak Y: Pepejal pada suhu bilik" }, correct: false },
      { id: "c", text: { en: "Fat X: Cannot receive additional hydrogen atoms | Fat Y: Can receive one or more additional hydrogen atoms", ms: "Lemak X: Tidak boleh menerima atom hidrogen tambahan | Lemak Y: Boleh menerima satu atau lebih atom hidrogen tambahan" }, correct: true },
      { id: "d", text: { en: "Fat X: Source from palm oil | Fat Y: Source from animal fat", ms: "Lemak X: Sumber daripada minyak kelapa sawit | Lemak Y: Sumber daripada lemak haiwan" }, correct: false },
    ],
    explanation: {
      en: "Fat X is saturated (no C=C double bonds, already saturated with H atoms); Fat Y is unsaturated (C=C double bond can accept additional hydrogen atoms).",
      ms: "Lemak X ialah lemak tepu (tiada ikatan ganda dua, tidak boleh terima H tambahan), manakala Lemak Y ialah lemak tak tepu (mempunyai C=C yang boleh menerima atom hidrogen tambahan).",
    },
  },
  {
    id: "bio-2023-k1-6",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q6",
    question: {
      en: "Diagram 5 shows part of a DNA double helix. P is the nitrogenous base sequence complementary to strand Q, which reads T-C-A-T-C along the direction of sequence. What is P?",
      ms: "Rajah 5 menunjukkan sebahagian struktur heliks ganda dua DNA. P ialah jujukan bes bernitrogen yang sepadan dengan Q (T-C-A-T-C mengikut arah jujukan). Apakah P?",
    },
    options: [
      { id: "a", text: { en: "UGUAG", ms: "UGUAG" }, correct: false },
      { id: "b", text: { en: "AGTAG", ms: "AGTAG" }, correct: true },
      { id: "c", text: { en: "GAUGU", ms: "GAUGU" }, correct: false },
      { id: "d", text: { en: "GATGA", ms: "GATGA" }, correct: false },
    ],
    explanation: {
      en: "In DNA, T pairs with A, C pairs with G, and A pairs with T. Thus T-C-A-T-C pairs with A-G-T-A-G (AGTAG).",
      ms: "Dalam DNA, T berpasangan dengan A, C dengan G, dan A dengan T. Jujukan T-C-A-T-C sepadan dengan AGTAG.",
    },
  },
  {
    id: "bio-2023-k1-7",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q7",
    question: {
      en: "Diagram 6 shows a graph of enzyme rate of reaction against temperature, with X marking the peak (~37°C). Which statement explains X?",
      ms: "Rajah 6 menunjukkan graf kadar tindak balas enzim melawan suhu dengan X berada di puncak (~37°C). Pernyataan manakah menerangkan X?",
    },
    options: [
      { id: "a", text: { en: "The active site of enzyme changes", ms: "Tapak aktif enzim berubah" }, correct: false },
      { id: "b", text: { en: "Chemical bond in the enzyme molecule breaks", ms: "Ikatan kimia dalam molekul enzim terputus" }, correct: false },
      { id: "c", text: { en: "Chemical bond in the substrate molecule breaks", ms: "Ikatan kimia dalam molekul substrat terputus" }, correct: true },
      { id: "d", text: { en: "The substrate does not complement the active site of enzymes", ms: "Substrat tidak dapat saling berpelengkap dengan tapak aktif enzim" }, correct: false },
    ],
    explanation: {
      en: "X is the optimum temperature where enzyme catalysis is fastest so chemical bonds in substrate molecules break rapidly into products (A, B, D all describe denaturation past optimum temperature).",
      ms: "X ialah suhu optimum di mana tindak balas enzim adalah maksimum untuk memutuskan ikatan kimia dalam molekul substrat (A, B dan D menerangkan penyahaslian enzim).",
    },
  },
  {
    id: "bio-2023-k1-8",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q8",
    question: {
      en: "Diagram 7 shows an enzyme reaction where the enzyme binds to the substrate to form intermediate K before releasing products. What is represented by K?",
      ms: "Rajah 7 menunjukkan tindak balas enzim ke atas suatu substrat membentuk perantara K sebelum menghasilkan produk. Apakah yang diwakili oleh K?",
    },
    options: [
      { id: "a", text: { en: "Substrate", ms: "Substrat" }, correct: false },
      { id: "b", text: { en: "Product", ms: "Hasil" }, correct: false },
      { id: "c", text: { en: "Enzyme", ms: "Enzim" }, correct: false },
      { id: "d", text: { en: "Enzyme-substrate complex", ms: "Kompleks enzim-substrat" }, correct: true },
    ],
    explanation: {
      en: "When the substrate binds specifically to the active site of the enzyme, an unstable intermediate called the enzyme-substrate complex (K) is formed.",
      ms: "Apabila substrat bergabung dengan tapak aktif enzim, ia membentuk kompleks enzim-substrat (K).",
    },
  },
  {
    id: "bio-2023-k1-9",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q9",
    question: {
      en: "Diagram 8 shows oxygen intake in human muscle cells during exercise and recovery; X indicates the oxygen deficit/anaerobic respiration region during exercise. Which word equation represents X?",
      ms: "Rajah 8 menunjukkan graf pengambilan oksigen dalam sel otot manusia semasa latihan dan pemulihan dengan X menunjukkan kawasan hutang oksigen semasa latihan. Persamaan perkataan manakah mewakili X?",
    },
    options: [
      { id: "a", text: { en: "Glucose + Oxygen → Carbon dioxide + water + energy", ms: "Glukosa + Oksigen → Karbon dioksida + air + tenaga" }, correct: false },
      { id: "b", text: { en: "Glucose → Ethanol + carbon dioxide + energy", ms: "Glukosa → Etanol + karbon dioksida + tenaga" }, correct: false },
      { id: "c", text: { en: "Glucose → Lactic acid + energy", ms: "Glukosa → Asid laktik + tenaga" }, correct: true },
      { id: "d", text: { en: "Glucose → Pyruvate", ms: "Glukosa → Piruvat" }, correct: false },
    ],
    explanation: {
      en: "When oxygen supply is insufficient during vigorous exercise (region X), muscle cells undergo lactic acid fermentation: Glucose → Lactic acid + energy (150 kJ).",
      ms: "Semasa latihan cergas apabila bekalan oksigen tidak mencukupi (kawasan X), sel otot menjalani fermentasi asid laktik: Glukosa → Asid laktik + tenaga.",
    },
  },
  {
    id: "bio-2023-k1-10",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q10",
    question: {
      en: "Diagram 9 shows gaseous exchange in the alveolus (O₂ enters blood capillary, CO₂ enters alveolus). Which statement is correct about the process?",
      ms: "Rajah 9 menunjukkan pertukaran gas dalam alveolus (O₂ masuk ke kapilari darah, CO₂ masuk ke alveolus). Pernyataan manakah betul tentang proses tersebut?",
    },
    options: [
      { id: "a", text: { en: "Oxygen diffuses from the blood capillary into the alveolus by simple diffusion", ms: "Oksigen meresap dari kapilari darah ke alveolus secara resapan ringkas" }, correct: false },
      { id: "b", text: { en: "Carbon dioxide diffuses from the blood capillary into the alveolus by simple diffusion", ms: "Karbon dioksida meresap dari kapilari darah ke alveolus secara resapan ringkas" }, correct: true },
      { id: "c", text: { en: "Oxygen diffuses from the alveolus into the blood capillary by facilitated diffusion", ms: "Oksigen meresap dari alveolus ke kapilari darah secara resapan berbantu" }, correct: false },
      { id: "d", text: { en: "Carbon dioxide diffuses from the alveolus into the blood capillary by facilitated diffusion", ms: "Karbon dioksida meresap dari alveolus ke kapilari darah secara resapan berbantu" }, correct: false },
    ],
    explanation: {
      en: "Both O₂ (alveolus → capillary) and CO₂ (capillary → alveolus) diffuse down their partial pressure gradients across the thin respiratory membrane by simple diffusion.",
      ms: "Karbon dioksida meresap menuruni kecerunan tekanan separa dari kapilari darah ke dalam alveolus secara resapan ringkas.",
    },
  },
  {
    id: "bio-2023-k1-11",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q11",
    question: {
      en: "Diagram 10 shows absorption of amino acids into villus epithelial cell X (rich in mitochondria). An individual accidentally took a respiratory inhibitor poison. What is the effect?",
      ms: "Rajah 10 menunjukkan penyerapan asid amino dalam sel X di ileum. Individu itu terambil racun perencat respirasi. Apakah kesannya?",
    },
    options: [
      { id: "a", text: { en: "Energy is not produced for active transport | A lot of amino acid in blood capillary", ms: "Tenaga tidak dihasilkan untuk pengangkutan aktif | Kuantiti asid amino banyak" }, correct: false },
      { id: "b", text: { en: "Hydrolysis of amino acid does not happen | A lot of amino acid in blood capillary", ms: "Hidrolisis asid amino tidak berlaku | Kuantiti asid amino banyak" }, correct: false },
      { id: "c", text: { en: "Energy is not produced for active transport | A little amino acid in blood capillary", ms: "Tenaga tidak dihasilkan untuk pengangkutan aktif | Kuantiti asid amino sedikit" }, correct: true },
      { id: "d", text: { en: "Hydrolysis of amino acid does not happen | A little amino acid in blood capillary", ms: "Hidrolisis asid amino tidak berlaku | Kuantiti asid amino sedikit" }, correct: false },
    ],
    explanation: {
      en: "Amino acids are absorbed by active transport using ATP from mitochondria; a respiratory poison halts ATP synthesis so little amino acid reaches the blood capillary.",
      ms: "Penyerapan asid amino memerlukan tenaga ATP (pengangkutan aktif); racun respirasi menghentikan penghasilan ATP lalu mengurangkan asid amino dalam kapilari darah.",
    },
  },
  {
    id: "bio-2023-k1-12",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q12",
    question: {
      en: "Diagram 11 shows assimilation: digested nutrient P (circles) passes through hepatic portal vein and liver to synthesise antibodies, while Q (squares) goes to mitochondria for respiration. What are P and Q?",
      ms: "Rajah 11 menunjukkan proses asimilasi: nutrien P (bulatan) membentuk antibodi manakala Q (segi empat) menuju ke mitokondrion. Apakah nutrien tercerna P dan Q?",
    },
    options: [
      { id: "a", text: { en: "P: Glucose | Q: Amino acid", ms: "P: Glukosa | Q: Asid amino" }, correct: false },
      { id: "b", text: { en: "P: Amino acid | Q: Glucose", ms: "P: Asid amino | Q: Glukosa" }, correct: true },
      { id: "c", text: { en: "P: Glucose | Q: Lipid", ms: "P: Glukosa | Q: Lipid" }, correct: false },
      { id: "d", text: { en: "P: Glucose | Q: Amino acid (duplicate)", ms: "P: Glukosa | Q: Asid amino" }, correct: false },
    ],
    explanation: {
      en: "Amino acids (P) are assimilated by body cells/lymphocytes to synthesise proteins such as antibodies, while glucose (Q) is oxidised in mitochondria during cellular respiration.",
      ms: "Asid amino (P) digunakan untuk mensintesis protein seperti antibodi, manakala glukosa (Q) dioksidakan dalam mitokondrion semasa respirasi sel.",
    },
  },
  {
    id: "bio-2023-k1-13",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q13",
    question: {
      en: "Table 1 shows food samples: P (Benedict's test, elements C, H, O), Q (Albumen, elements C, H, O, N), and R (Phenolphthalein, elements C, H, O). Which food samples are digested in the mouth and duodenum?",
      ms: "Jadual 1 menunjukkan sampel makanan: P (Benedict; C, H, O), Q (Albumen; C, H, O, N) dan R (Fenolftalein; C, H, O). Sampel makanan manakah dicernakan dalam mulut dan duodenum?",
    },
    options: [
      { id: "a", text: { en: "Mouth: P | Duodenum: Q", ms: "Mulut: P | Duodenum: Q" }, correct: true },
      { id: "b", text: { en: "Mouth: R | Duodenum: P", ms: "Mulut: R | Duodenum: P" }, correct: false },
      { id: "c", text: { en: "Mouth: Q | Duodenum: R", ms: "Mulut: Q | Duodenum: R" }, correct: false },
    ],
    explanation: {
      en: "P represents carbohydrate (C, H, O; carbohydrate digestion begins in the mouth by salivary amylase) and Q represents protein (C, H, O, N; albumen is digested into peptides/amino acids in the duodenum by trypsin).",
      ms: "P ialah karbohidrat yang dicernakan di dalam mulut oleh amilase air liur, manakala Q ialah protein (mengandungi N) yang dicernakan di duodenum oleh tripsin.",
    },
  },
  {
    id: "bio-2023-k1-14",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q14",
    question: {
      en: "Diagram 12 shows a three-chambered circulatory system (right atrium, left atrium, and one single ventricle) with pulmocutaneous and systemic loops. What is the organism?",
      ms: "Rajah 12 menunjukkan sistem peredaran darah yang mempunyai atrium kanan, atrium kiri dan satu ventrikel tunggal. Apakah organisma tersebut?",
    },
    options: [
      { id: "a", text: { en: "Turtle", ms: "Penyu" }, correct: false },
      { id: "b", text: { en: "Fish", ms: "Ikan" }, correct: false },
      { id: "c", text: { en: "Snake", ms: "Ular" }, correct: false },
      { id: "d", text: { en: "Frog", ms: "Katak" }, correct: true },
    ],
    explanation: {
      en: "Amphibians such as frogs have an incomplete double circulatory system with a three-chambered heart (two atria and one undivided ventricle).",
      ms: "Amfibia seperti katak mempunyai jantung tiga ruang (dua atrium dan satu ventrikel) dengan sistem peredaran ganda dua tidak lengkap.",
    },
  },
  {
    id: "bio-2023-k1-15",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q15",
    question: {
      en: "Diagram 13 shows an immunity graph where both the first and second injections raise antibody levels immediately above the immunity level, then decline over time. Which statement relates to the graph?",
      ms: "Rajah 13 menunjukkan graf keimunan di mana suntikan pertama dan kedua meningkatkan aras antibodi melebihi aras keimunan secara serta-merta kemudian menurun. Pernyataan manakah berkaitan graf tersebut?",
    },
    options: [
      { id: "a", text: { en: "Injection given is anti-rabies serum", ms: "Suntikan yang diberi ialah serum anti-rabies" }, correct: true },
      { id: "b", text: { en: "Injection is given before the infection of tuberculosis", ms: "Suntikan diberi sebelum jangkitan tuberkulosis" }, correct: false },
      { id: "c", text: { en: "Injection stimulates the lymphocytes to produce antibodies", ms: "Suntikan merangsang sel limfosit untuk menghasilkan antibodi" }, correct: false },
      { id: "d", text: { en: "Second injection is given after the patient has cured", ms: "Suntikan kedua diberikan setelah pesakit sembuh" }, correct: false },
    ],
    explanation: {
      en: "The graph represents artificial passive immunity obtained through antiserum injection (such as anti-rabies serum or antivenom), providing immediate but temporary antibodies.",
      ms: "Graf tersebut menunjukkan keimunan pasif buatan melalui suntikan antiserum (seperti serum anti-rabies) yang memberi perlindungan serta-merta tetapi sementara.",
    },
  },
  {
    id: "bio-2023-k1-16",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q16",
    question: {
      en: "A type of bacteria successfully entered the human body and caused the production of antibody in his immune system. What is the term related to the bacteria?",
      ms: "Sejenis bakteria berjaya memasuki badan manusia dan menyebabkan penghasilan antibodi dalam sistem keimunannya. Apakah istilah yang boleh dikaitkan dengan bakteria itu?",
    },
    options: [
      { id: "a", text: { en: "Toxin", ms: "Toksin" }, correct: false },
      { id: "b", text: { en: "Phagocyte", ms: "Fagosit" }, correct: false },
      { id: "c", text: { en: "Antigen", ms: "Antigen" }, correct: true },
      { id: "d", text: { en: "Pathogen", ms: "Patogen" }, correct: false },
    ],
    explanation: {
      en: "An antigen is any foreign substance or molecule (on bacteria/viruses) that stimulates lymphocytes in the immune system to produce specific antibodies.",
      ms: "Antigen ialah bahan asing (atau molekul pada bakteria) yang merangsang sistem keimunan untuk menghasilkan antibodi.",
    },
  },
  {
    id: "bio-2023-k1-17",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q17",
    question: {
      en: "Diagram 14 shows a motor neurone: A (synaptic knob/axon terminal), B (myelin sheath), C (axon), D (dendrite). Which part is the myelin sheath?",
      ms: "Rajah 14 menunjukkan struktur sejenis neuron: A (bonggol sinaps), B (salut mielin), C (akson), D (dendrit). Bahagian manakah merupakan salut mielin?",
    },
    options: [
      { id: "a", text: { en: "A (Axon terminal)", ms: "A (Terminal akson)" }, correct: false },
      { id: "b", text: { en: "B (Myelin sheath)", ms: "B (Salut mielin)" }, correct: true },
      { id: "c", text: { en: "C (Axon)", ms: "C (Akson)" }, correct: false },
      { id: "d", text: { en: "D (Dendrite)", ms: "D (Dendrit)" }, correct: false },
    ],
    explanation: {
      en: "Part B points to the insulating lipid layer wrapped around the axon, known as the myelin sheath, which speeds up nerve impulse transmission.",
      ms: "Bahagian B ialah salut mielin yang bertindak sebagai penebat elektrik dan mempercepatkan penghantaran impuls saraf.",
    },
  },
  {
    id: "bio-2023-k1-18",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q18",
    question: {
      en: "Diagram 15 shows the enlargement of gland X (thyroid gland / goitre) due to hormonal imbalance. Which nutrient is deficient in the diet, causing this problem?",
      ms: "Rajah 15 menunjukkan pembesaran kelenjar X (kelenjar tiroid / goiter) akibat ketidakseimbangan hormon. Nutrien manakah yang kurang diambil sehingga menyebabkan masalah tersebut?",
    },
    options: [
      { id: "a", text: { en: "Sodium", ms: "Natrium" }, correct: false },
      { id: "b", text: { en: "Iodine", ms: "Iodin" }, correct: true },
      { id: "c", text: { en: "Potassium", ms: "Kalium" }, correct: false },
      { id: "d", text: { en: "Iron", ms: "Besi" }, correct: false },
    ],
    explanation: {
      en: "Iodine is required to synthesise thyroxine hormone; iodine deficiency causes hypothyroidism and enlargement of the thyroid gland (goitre).",
      ms: "Iodin diperlukan untuk mensintesis hormon tiroksina; kekurangan iodin menyebabkan pembesaran kelenjar tiroid (goiter).",
    },
  },
  {
    id: "bio-2023-k1-19",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q19",
    question: {
      en: "Diagram 16 shows regulation of blood CO₂ partial pressure involving Organ P (heart) and Organ Q (lungs/respiratory muscles). What actions occur when chemoreceptors detect a drop in blood pH?",
      ms: "Rajah 16 menunjukkan pengawalaturan tekanan separa CO₂ melibatkan Organ P (jantung) dan Organ Q (peparu). Apakah tindakan P dan Q apabila kemoreseptor mengesan penurunan pH darah?",
    },
    options: [
      { id: "a", text: { en: "Rate of contraction of muscle P increases | Ventilation rate increases", ms: "Kadar pengecutan otot P meningkat | Kadar ventilasi meningkat" }, correct: true },
      { id: "b", text: { en: "Rate of contraction of muscle P decreases | Ventilation rate decreases", ms: "Kadar pengecutan otot P menurun | Kadar ventilasi menurun" }, correct: false },
      { id: "c", text: { en: "Heartbeat rate decreases | Breathing rate increases", ms: "Kadar denyutan jantung menurun | Kadar pernafasan meningkat" }, correct: false },
      { id: "d", text: { en: "Heartbeat rate increases | Breathing rate decreases", ms: "Kadar denyutan jantung meningkat | Kadar pernafasan menurun" }, correct: false },
    ],
    explanation: {
      en: "When blood pH drops due to excess CO₂, cardiac muscle contraction rate (P) and breathing/ventilation rate (Q) both increase to expel CO₂ rapidly.",
      ms: "Penurunan pH darah merangsang peningkatan kadar pengecutan otot jantung (P) dan kadar ventilasi (Q) bagi menyingkirkan CO₂.",
    },
  },
  {
    id: "bio-2023-k1-20",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q20",
    question: {
      en: "Diagram 17 shows Substance X (kidney stone) in the male urinary system. Which eating practice causes the formation of Substance X if taken continuously?",
      ms: "Rajah 17 menunjukkan Bahan X (batu karang) dalam sistem urinari seorang lelaki. Amalan pemakanan manakah yang menyebabkan pembentukan bahan X jika diambil secara berterusan?",
    },
    options: [
      { id: "a", text: { en: "Plate A: High meat, prawn, and mashed potatoes", ms: "Pinggan A: Banyak daging, udang dan kentang putar" }, correct: true },
      { id: "b", text: { en: "Plate B: Bread, fruit, and egg", ms: "Pinggan B: Roti, buah dan telur" }, correct: false },
      { id: "c", text: { en: "Plate C: Fish, pasta, and cake", ms: "Pinggan C: Ikan, pasta dan kek" }, correct: false },
      { id: "d", text: { en: "Plate D: Fruit, bread, and milk", ms: "Pinggan D: Buah, roti dan susu" }, correct: false },
    ],
    explanation: {
      en: "Excessive intake of animal proteins and purine-rich foods such as red meat and prawns (Plate A) increases uric acid formation, leading to kidney stones.",
      ms: "Pengambilan protein haiwan dan makanan kaya purina secara berlebihan seperti daging dan udang (Pinggan A) meningkatkan asid urik dan risiko batu karang.",
    },
  },
  {
    id: "bio-2023-k1-21",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q21",
    question: {
      en: "Diagram 18 shows a calendar for a normal woman married to a normal man: menstruation Jan 1–5, medical check-up involving X-ray on Jan 21, and confirmed pregnant on Feb 18. Which is a possible pregnancy problem?",
      ms: "Rajah 18 menunjukkan kalendar kitaran haid wanita normal berkahwin dengan lelaki normal: haid 1–5 Jan, pemeriksaan sinar-X pada 21 Jan, disahkan mengandung 18 Feb. Kemungkinan masalah kehamilan manakah betul?",
    },
    options: [
      { id: "a", text: { en: "Foetus has 47 chromosomes", ms: "Fetus mempunyai 47 kromosom" }, correct: true },
      { id: "b", text: { en: "Foetus carries characteristics of haemophilia", ms: "Fetus membawa ciri hemofilia" }, correct: false },
      { id: "c", text: { en: "Foetus has weak immune system", ms: "Fetus mempunyai sistem keimunan yang lemah" }, correct: false },
      { id: "d", text: { en: "Foetus experiences symptom of erythroblastosis fetalis", ms: "Fetus mengalami gejala eritroblastosis fetalis" }, correct: false },
    ],
    explanation: {
      en: "X-ray radiation on Jan 21 (after ovulation/fertilisation) acts as a physical mutagen that can cause chromosomal nondisjunction during early embryo cell division, resulting in 47 chromosomes.",
      ms: "Sinaran-X pada 21 Jan (selepas pengovulan/persenyawaan) bertindak sebagai mutagen fizikal yang boleh menyebabkan mutasi kromosom (tak disjungsi) menghasilkan fetus berbilangan 47 kromosom.",
    },
  },
  {
    id: "bio-2023-k1-22",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q22",
    question: {
      en: "Diagram 19 shows the cross-section of a maple tree stem with concentric annual rings X. What information can be analysed by a forestry officer from structure X?",
      ms: "Rajah 19 menunjukkan keratan rentas batang pokok mapel dengan gelang pertumbuhan X. Apakah maklumat yang dapat dianalisa oleh pegawai perhutanan daripada struktur X?",
    },
    options: [
      { id: "a", text: { en: "Determines the hardness of woody tissues produced", ms: "Menentukan kekerasan tisu berkayu yang dihasilkan" }, correct: false },
      { id: "b", text: { en: "Gives protection to the plants from pathogen infection", ms: "Memberikan perlindungan kepada pokok daripada jangkitan patogen" }, correct: false },
      { id: "c", text: { en: "Determines the diameter of the tree stem", ms: "Menentukan diameter batang pokok" }, correct: false },
      { id: "d", text: { en: "Estimates the age of the tree", ms: "Menganggarkan usia pokok" }, correct: true },
    ],
    explanation: {
      en: "Annual growth rings (secondary xylem formed across spring and summer seasons each year) allow forestry officers to estimate the age of a tree.",
      ms: "Gelang tahunan (X) yang terbentuk setiap tahun oleh xilem sekunder membolehkan usia pokok dianggarkan.",
    },
  },
  {
    id: "bio-2023-k1-23",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q23",
    question: {
      en: "Diagram 20 shows the sigmoid growth curve of watermelon plants (A: lag, B: exponential, C: stationary, D: senescence). At which stage should the farmer increase light intensity to increase crop yield?",
      ms: "Rajah 20 menunjukkan lengkung pertumbuhan pokok tembikai (A: permulaan, B: eksponen, C: matang/pegun, D: penuaan). Pada peringkat manakah keamatan cahaya perlu ditingkatkan untuk meningkatkan hasil tanaman?",
    },
    options: [
      { id: "a", text: { en: "A (Lag phase)", ms: "A (Fasa permulaan)" }, correct: false },
      { id: "b", text: { en: "B (Exponential growth phase)", ms: "B (Fasa pertumbuhan pesat)" }, correct: true },
      { id: "c", text: { en: "C (Stationary phase)", ms: "C (Fasa matang)" }, correct: false },
      { id: "d", text: { en: "D (Senescence phase)", ms: "D (Fasa penuaan)" }, correct: false },
    ],
    explanation: {
      en: "During the exponential phase (B), plants undergo rapid growth and high photosynthetic demand; increasing light intensity boosts photosynthesis, dry mass accumulation, and yield.",
      ms: "Pada fasa pertumbuhan pesat (B), kadar fotosintesis dan pembahagian sel adalah tertinggi; peningkatan keamatan cahaya meningkatkan hasil tanaman.",
    },
  },
  {
    id: "bio-2023-k1-24",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q24",
    question: {
      en: "Diagram 21 shows sucrose concentration in plant parts: Leaves (highest), Rhizomes (medium), Roots (lowest). Which statement is correct about the graph?",
      ms: "Rajah 21 menunjukkan kepekatan sukrosa: Daun (paling tinggi), Rizom (sederhana), Akar (paling rendah). Pernyataan manakah yang betul mengenai graf tersebut?",
    },
    options: [
      { id: "a", text: { en: "Production of sucrose in leaves is low", ms: "Penghasilan sukrosa dalam daun rendah" }, correct: false },
      { id: "b", text: { en: "Product of photosynthesis is stored in rhizomes", ms: "Hasil fotosintesis disimpan dalam rizom" }, correct: true },
      { id: "c", text: { en: "Rate of cellular respiration in roots is high", ms: "Kadar respirasi sel dalam akar tinggi" }, correct: false },
    ],
    explanation: {
      en: "Sucrose produced in leaves via photosynthesis is translocated through the phloem to storage organs such as rhizomes (storing starch/sucrose).",
      ms: "Hasil fotosintesis (sukrosa) yang dihasilkan di daun diangkut melalui floem dan disimpan di dalam rizom.",
    },
  },
  {
    id: "bio-2023-k1-25",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q25",
    question: {
      en: "Diagram 22 shows guttation occurring on a plant at night. What is the importance of this process?",
      ms: "Rajah 22 menunjukkan proses gutasi pada tumbuhan pada waktu malam. Apakah kepentingan proses tersebut?",
    },
    options: [
      { id: "a", text: { en: "Prevents bursting of the leaf vein", ms: "Mencegah urat daun pecah" }, correct: true },
      { id: "b", text: { en: "Maintains the optimum temperature of the plant", ms: "Mengekalkan suhu optimum tumbuhan" }, correct: false },
      { id: "c", text: { en: "Ensures the transport of sucrose from leaves to other parts of plants", ms: "Memastikan pengangkutan sukrosa dari daun ke bahagian lain tumbuhan" }, correct: false },
      { id: "d", text: { en: "Ensures the transport of mineral salts to the whole plant", ms: "Memastikan pengangkutan garam mineral ke seluruh tumbuhan" }, correct: false },
    ],
    explanation: {
      en: "Guttation releases excess water through hydathodes when root pressure is high at night, maintaining effective root pressure and preventing leaf veins from bursting.",
      ms: "Gutasi menyingkirkan air berlebihan apabila tekanan akar tinggi pada waktu malam bagi mencegah urat daun daripada pecah.",
    },
  },
  {
    id: "bio-2023-k1-26",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q26",
    question: {
      en: "Diagram 23 shows transport of water molecules in a xylem vessel, with X pointing to the attraction between adjacent water molecules. What is X?",
      ms: "Rajah 23 menunjukkan pengangkutan molekul air dalam salur xilem dengan X menunjuk kepada daya tarikan antara molekul air. Yang manakah mewakili X?",
    },
    options: [
      { id: "a", text: { en: "Cohesion force", ms: "Daya lekitan" }, correct: true },
      { id: "b", text: { en: "Adhesion force", ms: "Daya lekatan" }, correct: false },
      { id: "c", text: { en: "Root pressure", ms: "Tekanan akar" }, correct: false },
      { id: "d", text: { en: "Transpirational pull", ms: "Tarikan transpirasi" }, correct: false },
    ],
    explanation: {
      en: "Cohesion force (daya lekitan) is the hydrogen-bond attraction between water molecules themselves, forming a continuous water column in xylem.",
      ms: "Daya lekitan ialah daya tarikan antara molekul air dengan molekul air yang lain untuk membentuk turus air berterusan.",
    },
  },
  {
    id: "bio-2023-k1-27",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q27",
    question: {
      en: "Diagram 24 shows response P (tendril twining around support — thigmotropism) and response Q (Mimosa pudica leaves folding — seismonasty). Which characteristics are correct for P and Q?",
      ms: "Rajah 24 menunjukkan gerak balas P (sulur paut melilit sokongan) dan Q (daun semalu menguncup apabila disentuh). Ciri manakah betul bagi P dan Q?",
    },
    options: [
      { id: "a", text: { en: "P: Light stimulus | Q: Touch stimulus", ms: "P: Rangsangan cahaya | Q: Rangsangan sentuhan" }, correct: false },
      { id: "b", text: { en: "P: Quick response | Q: Slow response", ms: "P: Gerak balas pantas | Q: Gerak balas perlahan" }, correct: false },
      { id: "c", text: { en: "P: Influenced by hormones | Q: Not influenced by hormones", ms: "P: Dipengaruhi oleh hormon | Q: Tidak dipengaruhi oleh hormon" }, correct: true },
      { id: "d", text: { en: "P: Responses for survival | Q: Responses for growth", ms: "P: Gerak balas menyelamatkan diri | Q: Gerak balas pertumbuhan" }, correct: false },
    ],
    explanation: {
      en: "Tropism (P) is a slow growth response regulated by auxin hormone, whereas nastic movement (Q) is a fast turgor-pressure response not influenced by hormones.",
      ms: "Gerak balas tropisme (P) dipengaruhi oleh hormon (auksin), manakala gerak balas nasti (Q) disebabkan perubahan tekanan segah dan tidak dipengaruhi oleh hormon.",
    },
  },
  {
    id: "bio-2023-k1-28",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q28",
    question: {
      en: "Diagram 25 shows a tissue culturing technique (explant → callus → plantlet) using a medium containing phytohormones. What phytohormones are involved?",
      ms: "Rajah 25 menunjukkan teknik pengkulturan tisu (eksplan → kalus → anak pokok) menggunakan medium mengandungi fitohormon. Apakah fitohormon yang terlibat?",
    },
    options: [
      { id: "a", text: { en: "Auxin and gibberellin", ms: "Auksin dan giberelin" }, correct: false },
      { id: "b", text: { en: "Abscisic acid and ethylene", ms: "Asid absisik dan etilena" }, correct: false },
      { id: "c", text: { en: "Ethylene and cytokinin", ms: "Etilena dan sitokinin" }, correct: false },
      { id: "d", text: { en: "Cytokinin and auxin", ms: "Sitokinin dan auksin" }, correct: true },
    ],
    explanation: {
      en: "In plant tissue culture, cytokinin stimulates shoot formation and cell division while auxin stimulates root development.",
      ms: "Dalam kultur tisu tumbuhan, sitokinin merangsang pembahagian sel dan pertumbuhan pucuk manakala auksin merangsang pertumbuhan akar.",
    },
  },
  {
    id: "bio-2023-k1-29",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q29",
    question: {
      en: "What substance is suitable to replace the nectar at the stigma to stimulate the formation of a pollen tube?",
      ms: "Apakah bahan yang sesuai menggantikan nektar pada stigma bagi merangsang pembentukan tiub debunga?",
    },
    options: [
      { id: "a", text: { en: "Auxin solution", ms: "Larutan auksin" }, correct: false },
      { id: "b", text: { en: "Sucrose solution", ms: "Larutan sukrosa" }, correct: true },
      { id: "c", text: { en: "Vaseline", ms: "Vaselin" }, correct: false },
      { id: "d", text: { en: "Ethanol", ms: "Etanol" }, correct: false },
    ],
    explanation: {
      en: "A dilute sucrose solution (5%–10%) mimics the sugary fluid on the stigma, providing energy and osmotic conditions to stimulate pollen germination and pollen tube growth.",
      ms: "Larutan sukrosa digunakan dalam makmal untuk menggantikan cecair bergula pada stigma bagi merangsang percambahan debunga dan pembentukan tiub debunga.",
    },
  },
  {
    id: "bio-2023-k1-30",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q30",
    question: {
      en: "Diagram 26 shows a halophyte (mangrove) plant with abundant Structure Q (hydathodes) on the underside of its leaves. Which physiological process is affected by abundant Structure Q?",
      ms: "Rajah 26 menunjukkan tumbuhan halofit dengan struktur Q (hidatod) yang banyak pada bahagian bawah daun. Proses fisiologi manakah dipengaruhi oleh kehadiran struktur Q yang banyak?",
    },
    options: [
      { id: "a", text: { en: "Excessive evaporation of water", ms: "Penyejatan air secara berlebihan" }, correct: false },
      { id: "b", text: { en: "Excretion of excess salt", ms: "Penyingkiran garam yang berlebihan" }, correct: true },
      { id: "c", text: { en: "Exchange of gases with the atmosphere increases", ms: "Pertukaran gas dengan atmosfera bertambah" }, correct: false },
      { id: "d", text: { en: "Diffusion of water into the root cell increases", ms: "Resapan air ke dalam sel akar bertambah" }, correct: false },
    ],
    explanation: {
      en: "Hydathodes (salt glands) on the lower epidermis of halophyte leaves excrete excess salt absorbed from seawater.",
      ms: "Hidatod pada daun tumbuhan halofit menyingkirkan garam berlebihan yang diserap daripada air laut.",
    },
  },
  {
    id: "bio-2023-k1-31",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q31",
    question: {
      en: "Diagram 27 shows the homologous structure of the forelimbs of four different animals. What conclusion is made based on the homologous structure?",
      ms: "Rajah 27 menunjukkan struktur homolog anggota hadapan bagi empat haiwan yang berbeza. Apakah kesimpulan yang dibuat berdasarkan struktur homolog tersebut?",
    },
    options: [
      { id: "a", text: { en: "These four animals originate from one common ancestor", ms: "Keempat-empat haiwan ini berasal dari satu leluhur yang sama" }, correct: true },
      { id: "b", text: { en: "These four animals show species diversity in the same population", ms: "Keempat-empat haiwan ini menunjukkan diversiti spesies dalam populasi yang sama" }, correct: false },
      { id: "c", text: { en: "These four animals are in the same genus in the taxonomy hierarchy", ms: "Keempat-empat haiwan ini berada dalam genus yang sama dalam hierarki taksonomi" }, correct: false },
      { id: "d", text: { en: "These four animals are classified in the same order", ms: "Keempat-empat haiwan ini dikelaskan dalam order yang sama" }, correct: false },
    ],
    explanation: {
      en: "Homologous structures share the same basic pentadactyl bone plan despite different functions, providing evidence of divergent evolution from a common ancestor.",
      ms: "Struktur homolog mempunyai pelan asas tulang yang serupa walaupun fungsi berbeza, membuktikan keempat-empat haiwan berasal daripada satu leluhur yang sama.",
    },
  },
  {
    id: "bio-2023-k1-32",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q32",
    question: {
      en: "Characteristics of a microorganism: Eukaryote organism; Categorised in Protista kingdom; Lives in vectors. What is the role of the microorganism?",
      ms: "Maklumat tentang mikroorganisma: Organisma eukariot; Tergolong dalam alam Protista; Hidup dalam vektor. Apakah peranan mikroorganisma tersebut?",
    },
    options: [
      { id: "a", text: { en: "Decomposers", ms: "Pengurai" }, correct: false },
      { id: "b", text: { en: "Producers", ms: "Pengeluar" }, correct: false },
      { id: "c", text: { en: "Parasites", ms: "Parasit" }, correct: true },
      { id: "d", text: { en: "Symbionts", ms: "Simbion" }, correct: false },
    ],
    explanation: {
      en: "Plasmodium sp. is a eukaryotic protist carried by the female Anopheles mosquito vector and acts as a parasite causing malaria in humans.",
      ms: "Plasmodium sp. tergolong dalam alam Protista, hidup dalam vektor nyamuk Anopheles dan berperanan sebagai parasit penyebab malaria.",
    },
  },
  {
    id: "bio-2023-k1-33",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q33",
    question: {
      en: "Table 2 shows the taxonomy hierarchy of an organism: Kingdom Animalia, Phylum Chordata, Class Mamalia, Order Proboscidea, Family Elephantidae, Genus Elephas, Species Maximus. What is its scientific name?",
      ms: "Jadual 2 menunjukkan hierarki taksonomi: Alam Animalia, Filum Chordata, Kelas Mamalia, Order Proboscidea, Famili Elephantidae, Genus Elephas, Spesies Maximus. Apakah nama saintifik bagi organisma tersebut?",
    },
    options: [
      { id: "a", text: { en: "Animalia elephantidae", ms: "Animalia elephantidae" }, correct: false },
      { id: "b", text: { en: "Mamalia elephas", ms: "Mamalia elephas" }, correct: false },
      { id: "c", text: { en: "Proboscidea elephantidae", ms: "Proboscidea elephantidae" }, correct: false },
      { id: "d", text: { en: "Elephas maximus", ms: "Elephas maximus" }, correct: true },
    ],
    explanation: {
      en: "Under Linnaeus binomial nomenclature, the scientific name combines the capitalised Genus name (Elephas) followed by the lowercase species epithet (maximus).",
      ms: "Menurut sistem tatanama binomial Linnaeus, nama saintifik terdiri daripada nama Genus diikuti nama spesies: Elephas maximus.",
    },
  },
  {
    id: "bio-2023-k1-34",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q34",
    question: {
      en: "Table 3 shows Mimosa pudica coverage across five 1 m × 1 m quadrats: 0.65, 0.43, 0.00, 0.32, and 0.25 m². What is the percentage coverage for Mimosa pudica?",
      ms: "Jadual 3 menunjukkan kawasan litupan Mimosa pudica dalam 5 kuadrat (1 m × 1 m): 0.65, 0.43, 0.00, 0.32 dan 0.25 m². Apakah peratus litupan bagi Mimosa pudica?",
    },
    options: [
      { id: "a", text: { en: "33.00%", ms: "33.00%" }, correct: true },
      { id: "b", text: { en: "80.00%", ms: "80.00%" }, correct: false },
      { id: "c", text: { en: "41.25%", ms: "41.25%" }, correct: false },
      { id: "d", text: { en: "125.00%", ms: "125.00%" }, correct: false },
    ],
    explanation: {
      en: "Total area covered = 0.65 + 0.43 + 0.00 + 0.32 + 0.25 = 1.65 m². Total area of 5 quadrats = 5 × 1 m² = 5 m². Percentage coverage = (1.65 / 5) × 100% = 33.00%.",
      ms: "Jumlah luas litupan = 1.65 m²; jumlah luas 5 kuadrat = 5 m². Peratus litupan = (1.65 / 5) × 100% = 33.00%.",
    },
  },
  {
    id: "bio-2023-k1-35",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q35",
    question: {
      en: "Diagram 28 shows forest area (bars: 2012=500k, 2014=450k, 2016=550k, 2018=400k ha) and tiger population (line: 2012=550, 2014=450, 2016=300, 2018=200). Which statement is correct?",
      ms: "Rajah 28 menunjukkan graf keluasan hutan (2012=500k, 2014=450k, 2016=550k, 2018=400k hektar) dan bilangan harimau (2012=550, 2014=450, 2016=300, 2018=200). Pernyataan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "Reforestation and in situ conservation from year 2012 to 2014", ms: "Penanaman semula hutan dan pemuliharaan in situ dari tahun 2012 hingga 2014" }, correct: false },
      { id: "b", text: { en: "Demand of wood-based products decreases and immigration of tiger occurs from year 2014 to 2016", ms: "Permintaan produk berasaskan kayu menurun dan imigrasi harimau berlaku dari tahun 2014 hingga 2016" }, correct: false },
      { id: "c", text: { en: "Reforestation and demand of tiger skin in a large scale in year 2016", ms: "Penanaman semula hutan dan permintaan kulit harimau secara besar-besaran pada tahun 2016" }, correct: true },
      { id: "d", text: { en: "Demand of wood-based products decreases and birth rate of tiger decreases in year 2018", ms: "Permintaan produk berasaskan kayu menurun dan kadar kelahiran harimau menurun pada tahun 2018" }, correct: false },
    ],
    explanation: {
      en: "In 2016, forest area rose sharply to 550,000 ha (reforestation), yet the tiger population fell steeply from 450 to 300 due to illegal poaching (demand for tiger skin/parts).",
      ms: "Pada tahun 2016, keluasan hutan meningkat (penanaman semula hutan) tetapi bilangan harimau tetap merosot akibat pemburuan haram bagi permintaan kulit harimau.",
    },
  },
  {
    id: "bio-2023-k1-36",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q36",
    question: {
      en: "Which of the following is a source of renewable energy?",
      ms: "Antara yang berikut, yang manakah adalah sumber bagi tenaga yang boleh diperbaharui?",
    },
    options: [
      { id: "a", text: { en: "Natural gas", ms: "Gas asli" }, correct: false },
      { id: "b", text: { en: "Biomass", ms: "Biojisim" }, correct: true },
      { id: "c", text: { en: "Petroleum", ms: "Petroleum" }, correct: false },
      { id: "d", text: { en: "Nuclear element", ms: "Unsur nuklear" }, correct: false },
    ],
    explanation: {
      en: "Biomass (organic matter such as plant waste and palm oil waste) is a renewable energy source, unlike fossil fuels (natural gas, petroleum) and nuclear elements.",
      ms: "Biojisim ialah sumber tenaga boleh diperbaharui berbanding gas asli, petroleum dan unsur nuklear.",
    },
  },
  {
    id: "bio-2023-k1-37",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q37",
    question: {
      en: "In rabbit fur colour, B is dominant for black fur and b is recessive for white fur. A cross between two rabbits produces an F₁ genotype ratio of 1 Bb : 1 bb. What are the phenotypes and genotypes of the parents?",
      ms: "B mewakili alel dominan bulu hitam dan b alel resesif bulu putih. Kacukan menghasilkan nisbah genotip F₁ 1 Bb : 1 bb. Apakah fenotip dan genotip induk?",
    },
    options: [
      { id: "a", text: { en: "Black (BB) and white (bb)", ms: "Hitam (BB) dan putih (bb)" }, correct: false },
      { id: "b", text: { en: "Black (Bb) and black (Bb)", ms: "Hitam (Bb) dan hitam (Bb)" }, correct: false },
      { id: "c", text: { en: "White (bb) and black (Bb)", ms: "Putih (bb) dan hitam (Bb)" }, correct: true },
      { id: "d", text: { en: "White (bb) and white (bb)", ms: "Putih (bb) dan putih (bb)" }, correct: false },
    ],
    explanation: {
      en: "A test cross between white (bb) and heterozygous black (Bb) produces gametes (b) and (B, b), giving 50% Bb : 50% bb (1 Bb : 1 bb).",
      ms: "Kacukan antara induk putih (bb) dan hitam heterozigot (Bb) menghasilkan nisbah genotip 1 Bb : 1 bb.",
    },
  },
  {
    id: "bio-2023-k1-38",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q38",
    question: {
      en: "Diagram 29 shows base deletion on chromosome 16: P (4 normal genes), Q (2 normal, 2 deleted — carrier), R (4 deleted — thalassemia). Which parent genotypes produce children with 50% carrier : 25% thalassemia?",
      ms: "Rajah 29 menunjukkan pelenyapan gen pada kromosom 16: P (4 gen normal), Q (2 normal, 2 lenyap — pembawa), R (4 lenyap — talasemia). Genotip ibu bapa manakah menghasilkan 50% pembawa : 25% talasemia?",
    },
    options: [
      { id: "a", text: { en: "Mother: P | Father: Q", ms: "Ibu: P | Bapa: Q" }, correct: false },
      { id: "b", text: { en: "Mother: Q | Father: Q", ms: "Ibu: Q | Bapa: Q" }, correct: true },
      { id: "c", text: { en: "Mother: R | Father: Q", ms: "Ibu: R | Bapa: Q" }, correct: false },
      { id: "d", text: { en: "Mother: R | Father: R", ms: "Ibu: R | Bapa: R" }, correct: false },
    ],
    explanation: {
      en: "Crossing two carriers (Q × Q) gives offspring in the ratio 25% normal (P) : 50% carrier (Q) : 25% thalassemia (R).",
      ms: "Kacukan antara dua pembawa (Q × Q) menghasilkan anak bernisbah 25% normal (P) : 50% pembawa (Q) : 25% talasemia (R).",
    },
  },
  {
    id: "bio-2023-k1-39",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q39",
    question: {
      en: "Characteristics of an individual with sex chromosome abnormality: Experiencing serious acne problem; Experiencing hypotonia; Facing speech difficulty. Which sperm cell produces an offspring with these characteristics?",
      ms: "Ciri keabnormalan kromosom seks: Mengalami masalah jerawat serius, hipotonia dan kesukaran bertutur. Sel sperma manakah yang menghasilkan anak dengan ciri tersebut?",
    },
    options: [
      { id: "a", text: { en: "Sperm carrying X", ms: "Sperma membawa X" }, correct: false },
      { id: "b", text: { en: "Sperm carrying Y", ms: "Sperma membawa Y" }, correct: false },
      { id: "c", text: { en: "Sperm carrying XX", ms: "Sperma membawa XX" }, correct: false },
      { id: "d", text: { en: "Sperm carrying YY", ms: "Sperma membawa YY" }, correct: true },
    ],
    explanation: {
      en: "Serious acne, hypotonia, and speech difficulty are characteristics of Jacob's syndrome (44 + XYY), formed when a normal X ovum is fertilised by an abnormal YY sperm.",
      ms: "Ciri-ciri tersebut ialah sindrom Jacob (44 + XYY) yang terhasil apabila ovum normal (X) disenyawakan oleh sperma abnormal membawa YY.",
    },
  },
  {
    id: "bio-2023-k1-40",
    type: "SELECT",
    yearTag: "SPM 2023 K1 • Q40",
    question: {
      en: "Diagram 30 compares crop yield (%) of Normal corn (flat ~30%) and Bt corn (steadily increasing from 2019 to 2022). What conclusion can be deduced from the graph?",
      ms: "Rajah 30 membandingkan hasil tanaman (%) jagung normal dan jagung Bt dari 2019 hingga 2022 di mana hasil jagung Bt semakin meningkat. Apakah kesimpulan daripada graf?",
    },
    options: [
      { id: "a", text: { en: "The resistance of Bt corn towards pest decreases", ms: "Kerintangan jagung Bt terhadap serangga perosak berkurang" }, correct: false },
      { id: "b", text: { en: "The resistance of Bt corn towards pest increases", ms: "Kerintangan jagung Bt terhadap serangga perosak bertambah" }, correct: true },
      { id: "c", text: { en: "The resistance of pest towards Bt corn toxin increases", ms: "Kerintangan serangga perosak terhadap toksin jagung Bt bertambah" }, correct: false },
      { id: "d", text: { en: "The resistance of pest towards Bt corn toxin decreases", ms: "Kerintangan serangga perosak terhadap toksin jagung Bt berkurang" }, correct: false },
    ],
    explanation: {
      en: "Increasing Bt corn yield over 2019–2022 relative to normal corn indicates higher pest resistance of the Bt corn crop, reducing pest damage and boosting harvest.",
      ms: "Peningkatan hasil jagung Bt dari tahun 2019 ke 2022 menunjukkan kerintangan jagung Bt terhadap serangga perosak bertambah.",
    },
  },
];

export const BIOLOGY_2023_K2_SECTIONS: Paper2SectionQuestion[] = [
  {
    id: "bio-2023-k2-q1",
    section: "A",
    questionNumber: 1,
    totalMarks: 6,
    stem: {
      en: "Diagram 1.1 shows a climbing plant twining around wooden stakes; Diagram 1.2 shows Mimosa pudica folding its leaves when touched.",
      ms: "Rajah 1.1 menunjukkan tumbuhan memanjat pada kayu pancang; Rajah 1.2 menunjukkan gerak balas tumbuhan apabila disentuh.",
    },
    parts: [
      {
        label: "(a)(i)-(ii) [2m]",
        prompt: {
          en: "State the type of response and the stimulus shown in Diagram 1.1.",
          ms: "Nyatakan jenis gerak balas dan rangsangan bagi gerak balas tersebut dalam Rajah 1.1.",
        },
        answer: {
          en: "Type of response: Thigmotropism. Stimulus: Touch / contact with solid support (wooden stakes).",
          ms: "Jenis gerak balas: Tigmotropisme. Rangsangan: Sentuhan / objek pepejal.",
        },
        marks: 2,
      },
      {
        label: "(b) [2m]",
        prompt: {
          en: "Explain how the tropism response at the shoot helps the plant's survival.",
          ms: "Terangkan bagaimana gerak balas tropisme pada pucuk membantu kemandirian tumbuhan.",
        },
        answer: {
          en: "Enables the shoot/leaves to grow upwards towards sunlight and climb supports to maximise light absorption for photosynthesis.",
          ms: "Membolehkan pucuk dan daun tumbuh ke atas ke arah cahaya matahari untuk memaksimumkan penyerapan cahaya bagi fotosintesis.",
        },
        marks: 2,
      },
      {
        label: "(c)(i)-(ii) [2m]",
        prompt: {
          en: "State one type of nastic response and give one benefit of the response in Diagram 1.2 to the plant.",
          ms: "Nyatakan satu jenis gerak balas nasti dan berikan satu kebaikan gerak balas dalam Rajah 1.2 kepada tumbuhan.",
        },
        answer: {
          en: "Type: Seismonasty / Photonasty / Thermonasty / Nyctinasty. Benefit: Protects the plant from herbivorous predators/insects or mechanical damage.",
          ms: "Jenis: Seismonasti / Fotonasti / Termonasti / Niktinasti. Kebaikan: Melindungi tumbuhan daripada pemangsa/serangga atau kerosakan mekanikal.",
        },
        marks: 2,
      },
    ],
  },
  {
    id: "bio-2023-k2-q2",
    section: "A",
    questionNumber: 2,
    totalMarks: 6,
    stem: {
      en: "Diagram 2.1 shows a plant cell in distilled water (Process X); Diagram 2.3 shows an animal cell before and after immersion in 10% NaCl; (c) treats a dehydrated climber with saline.",
      ms: "Rajah 2.1 menunjukkan sel tumbuhan dalam air suling (Proses X); Rajah 2.3 menunjukkan sel haiwan dalam larutan NaCl 10%; (c) rawatan larutan salin untuk pendaki ternyahhidrat.",
    },
    parts: [
      {
        label: "(a)(i)-(ii) [2m]",
        prompt: {
          en: "State Process X and describe how you draw the vacuole in Diagram 2.2 after 30 minutes in distilled water.",
          ms: "Nyatakan nama proses X dan terangkan keadaan vakuol yang dilukis dalam Rajah 2.2 selepas 30 minit dalam air suling.",
        },
        answer: {
          en: "Process X: Osmosis. In Diagram 2.2, draw an enlarged, swollen vacuole pushing the cytoplasm and nucleus tightly against the cell wall (turgid cell).",
          ms: "Proses X: Osmosis. Lukis vakuol yang mengembang besar menolak sitoplasma dan nukleus ke dinding sel (sel menjadi segah).",
        },
        marks: 2,
      },
      {
        label: "(b) [2m]",
        prompt: {
          en: "Explain how the condition in Diagram 2.3 (crenation) occurs in 10% sodium chloride solution.",
          ms: "Terangkan bagaimana keadaan dalam Rajah 2.3 (krenasi) berlaku dalam larutan natrium klorida 10%.",
        },
        answer: {
          en: "10% NaCl solution is hypertonic to the animal cell; water molecules diffuse out of the cell across the plasma membrane by osmosis, causing the cell to shrink and crenate.",
          ms: "Larutan NaCl 10% bersifat hipertonik; air meresap keluar dari sel secara osmosis merentasi membran plasma menyebabkan sel mengecut (krenasi).",
        },
        marks: 2,
      },
      {
        label: "(c) [2m]",
        prompt: {
          en: "Explain why saline solution is given to treat the dehydrated climber.",
          ms: "Terangkan mengapa rawatan larutan salin diberikan kepada pendaki yang kekurangan air.",
        },
        answer: {
          en: "Saline solution is isotonic to human blood plasma; it restores lost water and mineral salts safely without causing red blood cells to burst (haemolyse) or shrink (crenate).",
          ms: "Larutan salin adalah isotonik terhadap plasma darah manusia; ia menggantikan air dan garam mineral dengan selamat tanpa menyebabkan hemolisis atau krenasi sel darah merah.",
        },
        marks: 2,
      },
    ],
  },
  {
    id: "bio-2023-k2-q3",
    section: "A",
    questionNumber: 3,
    totalMarks: 7,
    stem: {
      en: "Diagram 3.1 shows a eudicot root cross-section; Diagram 3.2 shows plant J (epiphyte) growing on a host tree trunk.",
      ms: "Rajah 3.1 menunjukkan keratan rentas akar eudikot; Rajah 3.2 menunjukkan tumbuhan J hidup di atas pokok perumah.",
    },
    parts: [
      {
        label: "(a) [2m]",
        prompt: {
          en: "Describe how to complete Diagram 3.1 by drawing and labelling the vascular cylinder structure.",
          ms: "Terangkan cara melengkapkan Rajah 3.1 dengan melukis dan melabel struktur silinder vaskular.",
        },
        answer: {
          en: "Draw a central star-shaped (cross-shaped) xylem surrounded by bundles of phloem between the xylem arms inside the endodermis/pericycle, and label Xylem and Phloem.",
          ms: "Lukis xilem berbentuk bintang di tengah dikelilingi berkas floem di antara jejari xilem di dalam perisikel/endodermis serta labelkan Xilem dan Floem.",
        },
        marks: 2,
      },
      {
        label: "(b) [2m]",
        prompt: {
          en: "Explain one adaptation of root hair cells to carry out their function efficiently.",
          ms: "Terangkan satu penyesuaian sel rambut akar untuk menjalankan fungsinya dengan cekap.",
        },
        answer: {
          en: "Adaptation: Long, thin root hair projection (or high density of mitochondria). Explanation: Increases total surface area to volume ratio for rapid absorption of water and mineral ions (or supplies ATP for active transport).",
          ms: "Penyesuaian: Unjuran panjang dan nipis (atau banyak mitokondrion). Penerangan: Menambah jumlah luas permukaan per isi padu untuk penyerapan air/mineral yang cekap.",
        },
        marks: 2,
      },
      {
        label: "(c)(i)-(ii) [3m]",
        prompt: {
          en: "State the effect of plant J on the host's growth, and explain why J grows slower when planted in a rocky, sandy area exposed to hot sunlight.",
          ms: "Nyatakan kesan ke atas pertumbuhan pokok perumah, dan terangkan mengapa pertumbuhan tumbuhan J lebih perlahan di kawasan berpasir, berbatu dan bercahaya terik.",
        },
        answer: {
          en: "Effect on host: No effect / harmless (commensalism — epiphyte only uses host for support). In rocky/sandy hot area: Poor water and mineral retention plus high transpiration rate due to intense heat/sunlight cause water stress, stomatal closure, and slower photosynthesis.",
          ms: "Kesan: Tiada kesan negatif (komensalisme). Di kawasan berpasir/panas: Kekurangan air dan garam mineral serta kadar transpirasi yang terlalu tinggi menyebabkan stomata tertutup dan fotosintesis berkurang.",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "bio-2023-k2-q4",
    section: "A",
    questionNumber: 4,
    totalMarks: 7,
    stem: {
      en: "Diagram 4.1 shows plant transport tissues K (xylem) and L (phloem); Diagrams 4.2 and 4.3 show mango fruits P (above) and Q (below) 1 month after bark ringing.",
      ms: "Rajah 4.1 menunjukkan tisu pengangkutan tumbuhan K dan L; Rajah 4.2 dan 4.3 menunjukkan buah mangga P dan Q selepas gelang kulit dibuang selama 1 bulan.",
    },
    parts: [
      {
        label: "(a) [2m]",
        prompt: {
          en: "Identify tissues K and L.",
          ms: "Kenal pasti tisu K dan tisu L.",
        },
        answer: {
          en: "K: Xylem; L: Phloem.",
          ms: "K: Xilem; L: Floem.",
        },
        marks: 2,
      },
      {
        label: "(b)(i)-(ii) [3m]",
        prompt: {
          en: "State one adaptation on tissue K to give support to the plant and explain its economic importance.",
          ms: "Nyatakan satu penyesuaian pada tisu K untuk memberi sokongan dan terangkan kepentingannya dari aspek ekonomi.",
        },
        answer: {
          en: "Adaptation: Cell walls thickened with lignin (lignification). Economic importance: Lignified xylem forms strong woody timber used in furniture, construction, and paper industries.",
          ms: "Penyesuaian: Dinding sel menebal dengan lignin. Kepentingan ekonomi: Membentuk kayu balak yang keras dan kuat bagi industri pembinaan, perabot dan kertas.",
        },
        marks: 3,
      },
      {
        label: "(c) [2m]",
        prompt: {
          en: "Differentiate the conditions between mango P and mango Q after 1 month.",
          ms: "Bezakan antara buah mangga P dengan mangga Q selepas 1 bulan.",
        },
        answer: {
          en: "Mango P (above the ring) grows larger/swells because organic nutrients (sucrose) translocated via phloem accumulate above the cut bark; Mango Q (below the ring) remains small/shriveled because translocation of sucrose to Q is blocked.",
          ms: "Mangga P (di atas gelang) membesar kerana sukrosa terkumpul di atas bahagian floem yang dibuang, manakala Mangga Q (di bawah gelang) kekal kecil/layu kerana tidak menerima hasil fotosintesis.",
        },
        marks: 2,
      },
    ],
  },
  {
    id: "bio-2023-k2-q5",
    section: "A",
    questionNumber: 5,
    totalMarks: 8,
    stem: {
      en: "Diagram 5.1 shows the cell cycle (X = Interphase, Y = S phase, Z = M phase); Diagram 5.2 compares animal and plant cytokinesis; Diagram 5.3 shows tissue culture.",
      ms: "Rajah 5.1 menunjukkan kitar sel (X = Interfasa, Y = Fasa S, Z = Fasa M); Rajah 5.2 sitokinesis; Rajah 5.3 teknik bioteknologi kultur tisu.",
    },
    parts: [
      {
        label: "(a)(i)-(ii) [3m]",
        prompt: {
          en: "State the names of phases X and Z, and what happens to the chromosome during phase Y.",
          ms: "Nyatakan nama fasa X dan Z, serta apa yang berlaku pada kromosom semasa fasa Y.",
        },
        answer: {
          en: "X: Interphase; Z: M phase (Mitotic phase). During phase Y (S phase): DNA replication occurs, duplicating each chromosome into two identical sister chromatids.",
          ms: "X: Interfasa; Z: Fasa M. Semasa fasa Y (Fasa S): Replikasi DNA berlaku menghasilkan dua kromatid kembar seiras pada setiap kromosom.",
        },
        marks: 3,
      },
      {
        label: "(b) [2m]",
        prompt: {
          en: "Describe how to complete Diagram 5.2 by drawing the missing stage of plant cell cytokinesis.",
          ms: "Terangkan peringkat sitokinesis sel tumbuhan yang perlu dilukis untuk melengkapkan Rajah 5.2.",
        },
        answer: {
          en: "Draw vesicles fusing at the equator to form a cell plate in the middle of the cell, extending outwards toward the parental cell wall to form two daughter cells.",
          ms: "Lukis vesikel bercantum di tengah sel membentuk plat sel yang memanjang ke arah dinding sel induk sebelum membahagi menjadi dua sel anak.",
        },
        marks: 2,
      },
      {
        label: "(c)(i)-(ii) [3m]",
        prompt: {
          en: "State the technique used in Diagram 5.3 and explain its benefits for growing tomato plants compared to sowing seeds.",
          ms: "Nyatakan teknik dalam Rajah 5.3 dan terangkan kebaikannya untuk menanam pokok tomato berbanding menyemai biji benih.",
        },
        answer: {
          en: "Technique: Tissue culture (micropropagation). Benefits: Produces large numbers of genetically identical, disease-free clones with uniform high-yield traits rapidly in a small space regardless of season.",
          ms: "Teknik: Kultur tisu. Kebaikan: Menghasilkan bilangan anak pokok yang banyak, seragam dan seiras secara genetik (ciri baik dikekalkan) dalam masa singkat tanpa bergantung kepada musim.",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "bio-2023-k2-q6",
    section: "A",
    questionNumber: 6,
    totalMarks: 8,
    stem: {
      en: "Diagram 6 shows a grassland ecosystem (Organism R = tree/plant, Organism S = rabbit, plus eagle) and Table 1 shows capture-mark-release-recapture data for S.",
      ms: "Rajah 6 menunjukkan ekosistem padang rumput (Organisma R = pokok, Organisma S = arnab, dan helang) serta Jadual 1 data tangkap-tanda-lepas-tangkap semula.",
    },
    parts: [
      {
        label: "(a)-(b) [3m]",
        prompt: {
          en: "State two abiotic components in Diagram 6 and construct one pyramid of numbers involving three organisms from Diagram 6.",
          ms: "Nyatakan dua komponen abiosis dalam Rajah 6 dan bina satu piramid bilangan melibatkan tiga organisma dalam ekosistem tersebut.",
        },
        answer: {
          en: "Abiotic components: Sunlight (light intensity), water, soil/minerals, temperature, air. Pyramid of numbers (base to top): Grass/Tree (R) → Rabbit (S) → Eagle (widest base, narrowing upward).",
          ms: "Komponen abiosis: Cahaya matahari, air, tanah, suhu. Piramid bilangan (tapak ke puncak): Pokok/Rumput (R) → Arnab (S) → Helang.",
        },
        marks: 3,
      },
      {
        label: "(c) [2m]",
        prompt: {
          en: "Explain the differences between organism R and organism S based on their nutritional habits.",
          ms: "Terangkan perbezaan antara organisma R dengan organisma S berdasarkan tabiat nutrisinya.",
        },
        answer: {
          en: "Organism R is an autotroph (photoautotroph) that synthesises its own organic food via photosynthesis using sunlight, CO₂ and water; Organism S is a heterotroph (holozoic herbivore) that feeds on plants to obtain nutrients.",
          ms: "Organisma R ialah autotrof yang mensintesis makanan sendiri melalui fotosintesis, manakala Organisma S ialah heterotrof (holozoik) yang memakan tumbuhan.",
        },
        marks: 2,
      },
      {
        label: "(d) [3m]",
        prompt: {
          en: "Calculate the population size of organism S (1st capture: 22 marked; 2nd capture: 11 marked and 3 unmarked).",
          ms: "Hitung saiz populasi organisma S (Tangkapan pertama: 22 bertanda; Tangkapan kedua: 11 bertanda, 3 tidak bertanda).",
        },
        answer: {
          en: "Population size = (Number in 1st capture × Total in 2nd capture) / Marked in 2nd capture = (22 × (11 + 3)) / 11 = (22 × 14) / 11 = 28.",
          ms: "Saiz populasi = (22 × (11 + 3)) / 11 = (22 × 14) / 11 = 28.",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "bio-2023-k2-q7",
    section: "A",
    questionNumber: 7,
    totalMarks: 9,
    stem: {
      en: "Diagrams 7.1(a) and 7.1(b) show two variation graphs; 7.2 shows identical twins J and K where J's skin darkened after 20 years and J developed skin cancer.",
      ms: "Rajah 7.1(a) dan 7.1(b) menunjukkan graf dua jenis variasi; 7.2 menunjukkan kembar seiras J dan K selepas 20 tahun.",
    },
    parts: [
      {
        label: "(a)(i)-(ii) & (b) [3m]",
        prompt: {
          en: "State the type of variation and one example of X in 7.1(a), and identify the distribution curve in 7.1(b).",
          ms: "Nyatakan jenis variasi dan satu contoh ciri X pada 7.1(a), serta kenal pasti lengkung taburan bagi graf 7.1(b).",
        },
        answer: {
          en: "7.1(a): Discontinuous variation; example: ABO blood group / tongue rolling / earlobe shape. 7.1(b): Normal distribution curve (bell-shaped curve).",
          ms: "7.1(a): Variasi tak selanjar; contoh: kumpulan darah ABO / kebolehan menggulung lidah. 7.1(b): Lengkung taburan normal (berbentuk loceng).",
        },
        marks: 3,
      },
      {
        label: "(c)(i)-(ii) [3m]",
        prompt: {
          en: "State the factor causing the change in skin colour of twin J and explain how it causes the change.",
          ms: "Nyatakan faktor yang menyebabkan perubahan warna kulit kembar J dan terangkan bagaimana ia berlaku.",
        },
        answer: {
          en: "Factor: Environmental factor (sunlight / UV rays). Prolonged UV exposure stimulates skin melanocytes to produce more melanin pigment, causing twin J's skin to become darker.",
          ms: "Faktor: Faktor persekitaran (cahaya matahari / sinaran UV). Pendedahan kepada sinaran UV merangsang sel melanosit menghasilkan lebih banyak pigmen melanin, menggelapkan kulit.",
        },
        marks: 3,
      },
      {
        label: "(d) [3m]",
        prompt: {
          en: "Twin J is diagnosed with work-related skin cancer while twin K is healthy. Explain why twin J's children will not be born with skin cancer.",
          ms: "Kembar J menghidap kanser kulit akibat persekitaran pekerjaan tetapi anaknya tidak akan dilahirkan dengan kanser kulit. Terangkan mengapa.",
        },
        answer: {
          en: "Skin cancer results from a somatic mutation in skin cells caused by environmental mutagens (UV); somatic mutations occur only in body cells, not in gametes (sperms), so they are not inherited by offspring.",
          ms: "Kanser kulit disebabkan mutasi soma pada sel kulit akibat faktor persekitaran dan bukannya mutasi sel germa/gamet (sperma), maka ia tidak diwariskan kepada anak.",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "bio-2023-k2-q8",
    section: "A",
    questionNumber: 8,
    totalMarks: 9,
    stem: {
      en: "Diagram 8.1 shows injured thigh muscle M of a footballer; 8.2 shows vertebrae S and T; 8.3 shows a sideways-curved vertebral column.",
      ms: "Rajah 8.1 menunjukkan otot M pemain bola sepak yang cedera; 8.2 menunjukkan vertebra S dan T; 8.3 menunjukkan masalah kesihatan turus vertebra.",
    },
    parts: [
      {
        label: "(a)(i)-(ii) [5m]",
        prompt: {
          en: "Suggest one treatment method for the muscle injury with a reason, and explain why the player's kick is weaker after one week.",
          ms: "Cadangkan satu kaedah merawat kecederaan otot dengan alasan, serta terangkan mengapa tendangan pemain tidak sehebat sebelum kecederaan selepas seminggu.",
        },
        answer: {
          en: "Treatment: Apply an ice pack / RICE method (Rest, Ice, Compression, Elevation) to constrict blood vessels and reduce swelling, internal bleeding, and pain. Reason kick is weaker: Torn muscle M (quadriceps) has not fully healed, so it cannot contract strongly to pull the tendon and extend the lower leg forcefully.",
          ms: "Kaedah: Rawatan ais / RICE (rehat dan tuaman ais) untuk mengurangkan bengkak dan kesakitan. Tendangan lemah: Otot M belum sembuh sepenuhnya, mengehadkan daya pengecutan untuk meluruskan kaki dengan kuat.",
        },
        marks: 5,
      },
      {
        label: "(b) [2m]",
        prompt: {
          en: "Differentiate vertebrae S and T structurally based on Diagram 8.2.",
          ms: "Bezakan vertebra S dengan vertebra T dari segi struktur berdasarkan Rajah 8.2.",
        },
        answer: {
          en: "Vertebra S (thoracic) has a smaller, thinner centrum and a longer, pointed spinous process; Vertebra T (lumbar) has a larger, thicker centrum (to bear heavier body weight) and a shorter, broader spinous process.",
          ms: "Vertebra S (toraks) mempunyai sentrum kecil dan cuaran spina panjang; Vertebra T (lumbar) mempunyai sentrum besar/tebal serta cuaran spina pendek dan lebar.",
        },
        marks: 2,
      },
      {
        label: "(c) [2m]",
        prompt: {
          en: "Describe how the musculoskeletal condition in Diagram 8.3 (scoliosis) occurs.",
          ms: "Huraikan bagaimana keadaan pada Rajah 8.3 (skoliosis) berlaku.",
        },
        answer: {
          en: "Scoliosis is a lateral (sideways) curvature of the vertebral column forming an 'S' or 'C' shape, caused by genetic factors, abnormal bone development, or habitual poor posture (such as carrying heavy loads on one side).",
          ms: "Skoliosis berlaku apabila turus vertebra membengkok ke sisi (bentuk S atau C) disebabkan faktor genetik, pertumbuhan tulang tidak normal atau postur badan yang buruk.",
        },
        marks: 2,
      },
    ],
  },
  {
    id: "bio-2023-k2-q9",
    section: "B",
    questionNumber: 9,
    totalMarks: 20,
    stem: {
      en: "Diagram 9.1 shows trachea epithelium; 9.2 shows skin pricked by a contaminated needle; 9(c) compares Situation 1 (pneumococcal vaccination) and Situation 2 (wasp sting + antihistamine).",
      ms: "Rajah 9.1 menunjukkan membran trakea; 9.2 menunjukkan kulit tercucuk jarum tercemar; 9(c) membandingkan Situasi 1 (vaksin pneumokokal) dan Situasi 2 (sengatan tebuan + antihistamin).",
    },
    parts: [
      {
        label: "(a) [2m]",
        prompt: {
          en: "Explain how the trachea membrane lining in Diagram 9.1 destroys bacteria in inhaled air.",
          ms: "Terangkan bagaimana lapisan membran trakea memusnahkan bakteria dalam udara yang memasuki sistem respirasi.",
        },
        answer: {
          en: "Goblet cells secrete sticky mucus that traps bacteria and contains lysozyme to hydrolyse bacterial cell walls; cilia sweep mucus upwards to the pharynx to be swallowed or coughed out.",
          ms: "Sel goblet merembeskan mukus yang memerangkap bakteria dan mengandungi lisozim untuk menguraikan bakteria; silia menolak mukus ke farinks untuk ditelan atau dibatukkan.",
        },
        marks: 2,
      },
      {
        label: "(b) [8m]",
        prompt: {
          en: "Describe how the contaminated needle injury in Diagram 9.2 stimulates the body's defence system to overcome infection.",
          ms: "Huraikan bagaimana kecederaan jarum tercemar pada Rajah 9.2 merangsang gerak balas sistem pertahanan badan untuk mengatasi jangkitan.",
        },
        answer: {
          en: "Damaged tissues and mast cells release histamine, causing blood capillaries to dilate (redness/heat) and become more permeable. Blood plasma leaks out causing swelling (oedema). Phagocytes (neutrophils/monocytes) migrate out of capillaries to the wound and engulf and digest bacteria via phagocytosis using lysozyme. Dead phagocytes, bacteria, and tissue debris accumulate as pus, while platelets trigger blood clotting to seal the wound.",
          ms: "Tisu rosak dan sel mast membebaskan histamin yang mengembangkan kapilari darah dan meningkatkan ketelapannya. Fagosit keluar dari kapilari darah ke luka untuk memfagositkan dan mencernakan bakteria menggunakan lisozim; sel mati membentuk nanah manakala platlet memulakan pembekuan darah.",
        },
        marks: 8,
      },
      {
        label: "(c) [10m]",
        prompt: {
          en: "Compare and contrast the types of immunity/responses involved in Situation 1 (Pneumococcal vaccination) and Situation 2 (Wasp sting treated with antihistamine).",
          ms: "Banding bezakan jenis keimunan yang terlibat dalam Situasi 1 (suntikan pneumokokal) dan Situasi 2 (sengatan tebuan dirawat dengan antihistamin).",
        },
        answer: {
          en: "Similarity: Both involve injections to protect the body against health threats. Differences: Situation 1 induces artificial active immunity using a vaccine (dead/weakened S. pneumoniae) given before infection; it stimulates lymphocytes to produce antibodies and memory cells, giving long-lasting protection after booster doses. Situation 2 is an immediate allergic/inflammatory reaction to venom treated with antihistamine injection to block histamine effects; no memory cells or active antibodies are produced, so treatment must be repeated upon re-exposure.",
          ms: "Persamaan: Kedua-duanya melibatkan suntikan untuk melindungi badan. Perbezaan: Situasi 1 ialah keimunan aktif buatan menggunakan vaksin sebelum jangkitan yang merangsang limfosit menghasilkan antibodi dan sel memori bagi perlindungan jangka panjang. Situasi 2 ialah tindak balas alahan terhadap racun yang dirawat dengan suntikan antihistamin untuk melegakan simptom serta-merta tanpa menghasilkan sel memori atau antibodi kekal.",
        },
        marks: 10,
      },
    ],
  },
  {
    id: "bio-2023-k2-q10",
    section: "B",
    questionNumber: 10,
    totalMarks: 20,
    stem: {
      en: "Diagram 10.1 shows a pollinator bird; 10.2 shows embryo development (Structure T = cotyledon); 10.3 shows mango seed with testa; 10.4 compares anther M (pollen grain P) and ovule N (embryo sac Q).",
      ms: "Rajah 10.1 burung pendebunga; 10.2 perkembangan embrio (Struktur T = kotiledon); 10.3 biji benih mangga; 10.4 perbandingan struktur M (debunga P) dan struktur N (pundi embrio Q).",
    },
    parts: [
      {
        label: "(a)(i)-(ii) [6m]",
        prompt: {
          en: "Explain the bird's role in gamete transfer (10.1) and predict what happens to seed development if structure T (cotyledon) fails to form (10.2).",
          ms: "Terangkan peranan organisma dalam pemindahan gamet (10.1) dan ramalkan perkembangan biji benih jika struktur T (kotiledon) gagal terbentuk (10.2).",
        },
        answer: {
          en: "Bird acts as a pollinating agent: pollen grains stick to its beak/feathers while drinking nectar and are transferred to the stigma of another flower (cross-pollination). If structure T (cotyledon) fails to form, no food (starch/protein/lipid) is stored for the embryo; the embryo lacks energy/nutrients for growth and germination, so seed development fails and the embryo dies.",
          ms: "Burung ialah agen pendebungaan yang memindahkan debunga ke stigma bunga lain. Jika struktur T (kotiledon) gagal terbentuk, tiada simpanan makanan untuk membekalkan nutrien/tenaga kepada embrio, menyebabkan perkembangan dan percambahan biji benih gagal.",
        },
        marks: 6,
      },
      {
        label: "(a)(iii) [4m]",
        prompt: {
          en: "Explain the importance of seeds for the survival of mango plant species.",
          ms: "Terangkan kepentingan biji benih untuk kemandirian spesies pokok mangga.",
        },
        answer: {
          en: "Seeds are enclosed by a tough testa protecting the embryo from mechanical injury, dehydration, and pathogens; seeds can undergo dormancy during unfavourable conditions until water/O₂/temperature are suitable; cotyledons supply stored food for germination; fruits/seeds aid dispersal away from parent plants to reduce competition.",
          ms: "Testa yang keras melindungi embrio daripada kecederaan dan kekeringan; biji benih boleh mengalami kedormanan sehingga keadaan sesuai; kotiledon membekalkan makanan semasa percambahan dan memudahkan penyebaran mengurangkan persaingan.",
        },
        marks: 4,
      },
      {
        label: "(b) [10m]",
        prompt: {
          en: "Compare and contrast Structures M (anther) and N (ovule) and the production processes of P (pollen grain) and Q (embryo sac).",
          ms: "Banding bezakan struktur M dengan N serta proses penghasilan P dengan proses penghasilan Q.",
        },
        answer: {
          en: "Structures: Both M (anther) and N (ovule) are floral reproductive structures producing haploid gametes. M is the male anther with pollen sacs producing many pollen grains (P, 2 nuclei: tube + generative); N is the female ovule inside the ovary producing one embryo sac (Q, 8 nuclei: 1 egg, 2 synergids, 2 polar nuclei, 3 antipodals). Production processes: Both begin with a diploid mother cell undergoing meiosis to form 4 haploid cells followed by mitosis. In M, all 4 microspores survive and divide once by mitosis to form 4 pollen grains (P); in N, 3 megaspores degenerate and 1 functional megaspore undergoes 3 rounds of mitosis to form 1 eight-nucleate embryo sac (Q).",
          ms: "Struktur: M (anter) ialah organ pembiakan jantan menghasilkan debunga P (2 nukleus), manakala N (ovul) ialah struktur betina dalam ovari menghasilkan pundi embrio Q (8 nukleus). Proses: Kedua-duanya melibatkan meiosis sel induk diploid membentuk 4 sel haploid diikuti mitosis. Dalam M, keempat-empat mikrospora membahagi secara mitosis sekali membentuk 4 butir debunga P; dalam N, 3 megaspora merosot dan 1 megaspora menjalani 3 kali mitosis membentuk 1 pundi embrio Q bernukleus 8.",
        },
        marks: 10,
      },
    ],
  },
  {
    id: "bio-2023-k2-q11",
    section: "C",
    questionNumber: 11,
    totalMarks: 20,
    stem: {
      en: "Diagram 11.1 shows mouth digestion (Organ X); 11.2 advertises an Obesity Surgery Package; and the final section depicts three poor eating habits.",
      ms: "Rajah 11.1 menunjukkan pencernaan dalam organ X (mulut); 11.2 menunjukkan pakej pembedahan obesiti; bahagian akhir menunjukkan tiga tabiat pemakanan yang tidak baik.",
    },
    parts: [
      {
        label: "(a) [3m]",
        prompt: {
          en: "Explain how food is digested in organ X (mouth).",
          ms: "Terangkan bagaimana makanan dicernakan dalam organ X (mulut).",
        },
        answer: {
          en: "Physical digestion: teeth chew and grind food into smaller pieces to increase total surface area, and tongue mixes food with saliva into a bolus. Chemical digestion: salivary glands secrete salivary amylase which hydrolyses starch into maltose at neutral pH.",
          ms: "Pencernaan fizikal: gigi mengunyah makanan menjadi cebisan kecil bagi menambah luas permukaan. Pencernaan kimia: kelenjar air liur merembeskan amilase air liur yang menghidrolisiskan kanji kepada maltosa.",
        },
        marks: 3,
      },
      {
        label: "(b)(i) [6m]",
        prompt: {
          en: "Justify the advantages and disadvantages of the obesity surgery method in Diagram 11.2.",
          ms: "Wajarkan kebaikan dan keburukan bagi kaedah pembedahan obesiti dalam Rajah 11.2.",
        },
        answer: {
          en: "Advantages: Reduces stomach capacity/food intake rapidly, achieves significant weight loss, and lowers risks of Type 2 diabetes, hypertension, heart disease, and joint strain. Disadvantages: Expensive (RM33,499), carries surgical risks (infection, bleeding, anaesthetic complications), causes nutrient/vitamin malabsorption, and requires strict lifelong dietary control.",
          ms: "Kebaikan: Mengecilkan saiz perut untuk mengurangkan pengambilan makanan, menurunkan berat badan dengan berkesan dan mengurangkan risiko penyakit kardiovaskular/diabetes. Keburukan: Kos tinggi, risiko komplikasi pembedahan/jangkitan, kekurangan penyerapan nutrien/vitamin serta perlu mematuhi diet ketat seumur hidup.",
        },
        marks: 6,
      },
      {
        label: "(b)(ii) [7m]",
        prompt: {
          en: "Suggest other methods to overcome obesity without going through surgery.",
          ms: "Cadangkan kaedah lain untuk mengatasi obesiti tanpa melalui pembedahan.",
        },
        answer: {
          en: "Adopt a balanced diet following the Malaysian Healthy Plate (Quarter-Quarter-Half); reduce high-sugar, high-fat, and processed calorie-dense foods; increase dietary fibre (vegetables, fruits, whole grains) for satiety; exercise regularly (at least 150 minutes/week of aerobic and resistance training); drink adequate water, get sufficient sleep, and seek nutritionist/behavioural counselling.",
          ms: "Mengamalkan diet seimbang (konsep Suku-Suku-Separuh), mengurangkan makanan tinggi gula, lemak dan kalori, memperbanyakkan pengambilan serat, bersenam secara konsisten untuk membakar lemak, minum air secukupnya dan mendapatkan bimbingan pakar pemakanan.",
        },
        marks: 7,
      },
      {
        label: "(c) [4m]",
        prompt: {
          en: "Suggest how you can help individuals who have poor eating habits (taking muscle-building steroids/supplements, avoiding eating, vomiting out food).",
          ms: "Cadangkan bagaimana anda dapat membantu individu yang mempunyai tabiat pemakanan tidak baik (mengambil steroid, mengelak makan, memuntahkan makanan).",
        },
        answer: {
          en: "Educate them on balanced nutrition and the dangers of steroids (liver/kidney damage, hormonal disruption) and eating disorders (anorexia nervosa, bulimia nervosa); refer them for medical and psychological counselling/therapy; encourage healthy body image, supportive family meals, and safe exercise routines.",
          ms: "Memberi kesedaran tentang pemakanan seimbang serta bahaya steroid dan gangguan pemakanan (anoreksia/bulimia); menggalakkan mereka mendapatkan kaunseling psikologi/perubatan; memberi sokongan emosi dan membimbing amalan senaman serta jadual makan yang sihat.",
        },
        marks: 4,
      },
    ],
  },
];

export function getBiology2023K2QuizItems(): QuizItem[] {
  return BIOLOGY_2023_K2_SECTIONS.map((sec) => ({
    id: `${sec.id}-typed`,
    type: "KBAT",
    inputMode: "typed",
    yearTag: `SPM 2023 K2 • Q${sec.questionNumber} [${sec.totalMarks}m]`,
    question: {
      en: `[Kertas 2 Section ${sec.section} Q${sec.questionNumber}] ${sec.stem.en} — ${sec.parts[0].prompt.en}`,
      ms: `[Kertas 2 Bahagian ${sec.section} S${sec.questionNumber}] ${sec.stem.ms} — ${sec.parts[0].prompt.ms}`,
    },
    options: [],
    correctKeywords: sec.parts
      .flatMap((p) =>
        p.answer.en
          .toLowerCase()
          .split(/[\s,;•()/:–—-]+/)
          .filter((w) => w.length >= 4)
          .slice(0, 4)
      )
      .concat(
        sec.parts.flatMap((p) =>
          p.answer.ms
            .toLowerCase()
            .split(/[\s,;•()/:–—-]+/)
            .filter((w) => w.length >= 4)
            .slice(0, 4)
        )
      ),
    sampleAnswer: sec.parts[0].answer,
    explanation: {
      en: sec.parts.map((p) => `${p.label}: ${p.answer.en}`).join(" | "),
      ms: sec.parts.map((p) => `${p.label}: ${p.answer.ms}`).join(" | "),
    },
  }));
}
