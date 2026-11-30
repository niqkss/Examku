import type { QuizItem } from "@/components/spm-quiz-runner";

import type { SpmQuestion } from "./spm-data";
import type { Paper2SectionQuestion } from "./spm-physics-2024";

export const BIOLOGY_2024_K1_QUESTIONS: SpmQuestion[] = [
  {
    id: "bio-2024-k1-1",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q1",
    question: {
      en: "Which of the following is an example of a substance that can be safely disposed of into the laboratory sink?",
      ms: "Antara berikut, yang manakah merupakan contoh bahan yang boleh dibuang ke dalam sinki makmal?",
    },
    options: [
      { id: "a", text: { en: "Concentrated sulphuric acid", ms: "Asid sulfurik pekat" }, correct: false },
      { id: "b", text: { en: "Alcohol solution", ms: "Larutan alkohol" }, correct: false },
      { id: "c", text: { en: "Sucrose solution", ms: "Larutan sukrosa" }, correct: true },
      { id: "d", text: { en: "Chicken blood", ms: "Darah ayam" }, correct: false },
    ],
    explanation: {
      en: "Harmless neutral/weak aqueous solutions like sucrose solution (pH 5–9) can be disposed into the sink with running water.",
      ms: "Bahan yang selamat seperti larutan sukrosa neutral (pH 5–9) boleh dibuang ke dalam sinki bersama aliran air paip.",
    },
  },
  {
    id: "bio-2024-k1-2",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q2",
    question: {
      en: "Diagram 1 shows a mitochondrion. What is the main function of this cell component?",
      ms: "Rajah 1 menunjukkan mitokondrion. Apakah fungsi utama komponen tersebut?",
    },
    options: [
      { id: "a", text: { en: "Synthesises protein", ms: "Mensintesis protein" }, correct: false },
      { id: "b", text: { en: "Site of pyruvate oxidation", ms: "Tapak pengoksidaan piruvat" }, correct: true },
      { id: "c", text: { en: "Site where photosynthesis occurs", ms: "Tapak berlakunya fotosintesis" }, correct: false },
      { id: "d", text: { en: "Hydrolyses complex molecules", ms: "Menghidrolisis molekul kompleks" }, correct: false },
    ],
    explanation: {
      en: "Mitochondrion carries out aerobic cellular respiration (oxidation of pyruvate) to generate ATP energy.",
      ms: "Mitokondrion ialah tapak respirasi sel aerob (pengoksidaan piruvat) untuk menghasilkan tenaga ATP.",
    },
  },
  {
    id: "bio-2024-k1-3",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q3",
    question: {
      en: "Diagram 2 shows a bar chart of an experiment titled 'Type of physical activity against pulse rate'. Which aspect is a mistake in this bar chart?",
      ms: "Rajah 2 menunjukkan carta bar bertajuk 'Jenis aktiviti fizikal melawan kadar denyutan nadi'. Aspek manakah merupakan kesilapan pada carta bar tersebut?",
    },
    options: [
      { id: "a", text: { en: "Title of the graph", ms: "Tajuk graf" }, correct: true },
      { id: "b", text: { en: "Width of the bar", ms: "Lebar palang" }, correct: false },
      { id: "c", text: { en: "Unit on the axis", ms: "Unit pada paksi" }, correct: false },
      { id: "d", text: { en: "Label on the axis", ms: "Label pada paksi" }, correct: false },
    ],
    explanation: {
      en: "Graph titles in SPM Biology must state the Responding variable (y-axis) against the Manipulated variable (x-axis): 'Pulse rate against type of physical activity'.",
      ms: "Tajuk graf mesti ditulis paksi-y melawan paksi-x ('Kadar denyutan nadi melawan jenis aktiviti fizikal'), bukannya terbalik.",
    },
  },
  {
    id: "bio-2024-k1-4",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q4",
    question: {
      en: "Diagram 3 shows a root hair cell. Which adaptation suits its function?",
      ms: "Rajah 3 menunjukkan satu sel rambut akar tumbuhan. Penyesuaian manakah membantu fungsi sel itu?",
    },
    options: [
      { id: "a", text: { en: "Has more ribosomes", ms: "Mempunyai banyak ribosom" }, correct: false },
      { id: "b", text: { en: "Has more chloroplasts", ms: "Mempunyai banyak kloroplas" }, correct: false },
      { id: "c", text: { en: "Has more mitochondria", ms: "Mempunyai banyak mitokondria" }, correct: true },
      { id: "d", text: { en: "Has more Golgi apparatus", ms: "Mempunyai banyak jasad Golgi" }, correct: false },
    ],
    explanation: {
      en: "Root hair cells contain abundant mitochondria to supply ATP for active transport of mineral ions from soil.",
      ms: "Sel rambut akar mempunyai banyak mitokondria untuk membekalkan tenaga ATP bagi pengangkutan aktif ion mineral.",
    },
  },
  {
    id: "bio-2024-k1-5",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q5",
    question: {
      en: "Diagram 4 shows chamber X (distilled water) and Y (starch + glucose) separated by a selectively permeable membrane. What is inside X and Y after 30 minutes?",
      ms: "Rajah 4 menunjukkan ruang X (air suling) dan Y (kanji + glukosa) dipisahkan membran telap memilih. Apakah kandungan dalam X dan Y selepas 30 minit?",
    },
    options: [
      { id: "a", text: { en: "X: Starch+water+glucose | Y: Glucose+starch+water", ms: "X: Kanji+air+glukosa | Y: Glukosa+kanji+air" }, correct: false },
      { id: "b", text: { en: "X: Glucose+water | Y: Water+starch", ms: "X: Glukosa+air | Y: Air+kanji" }, correct: false },
      { id: "c", text: { en: "X: Starch+water | Y: Water+glucose", ms: "X: Kanji+air | Y: Air+glukosa" }, correct: false },
      { id: "d", text: { en: "X: Glucose+distilled water | Y: Glucose+starch+distilled water", ms: "X: Glukosa+air suling | Y: Glukosa+kanji+air suling" }, correct: true },
    ],
    explanation: {
      en: "Small glucose & water molecules diffuse across the membrane until equilibrium, while large starch molecules remain trapped in Y.",
      ms: "Molekul glukosa yang kecil meresap ke X manakala molekul kanji yang besar kekal dalam Y.",
    },
  },
  {
    id: "bio-2024-k1-6",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q6",
    question: {
      en: "Diagram 5 shows an egg osmometer. What is the precaution step for this experiment?",
      ms: "Rajah 5 menunjukkan osmometer telur. Apakah langkah berjaga-jaga bagi eksperimen ini?",
    },
    options: [
      { id: "a", text: { en: "Ensure straw reaches bottom of exposed egg membrane", ms: "Penyedut minuman terendam hingga dasar membran" }, correct: false },
      { id: "b", text: { en: "Ensure surface of egg membrane immersed is small", ms: "Luas permukaan membran telur terendam kecil" }, correct: false },
      { id: "c", text: { en: "Ensure solution used is hypertonic towards egg cell", ms: "Larutan digunakan hipertonik terhadap sel telur" }, correct: false },
      { id: "d", text: { en: "Ensure the egg membrane is always immersed in the solution", ms: "Memastikan membran telur sentiasa terendam dalam larutan" }, correct: true },
    ],
    explanation: {
      en: "The exposed semi-permeable egg membrane must stay completely immersed in the liquid so osmosis can proceed continuously.",
      ms: "Membran telur mesti sentiasa terendam dalam larutan supaya osmosis berlaku secara berterusan.",
    },
  },
  {
    id: "bio-2024-k1-7",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q7",
    question: {
      en: "Fish can live below the surface of ice. What property of water enables this condition?",
      ms: "Ikan boleh hidup di bawah permukaan ais. Apakah sifat air yang membolehkan keadaan itu berlaku?",
    },
    options: [
      { id: "a", text: { en: "Water is a polar molecule", ms: "Air merupakan molekul berkutub" }, correct: false },
      { id: "b", text: { en: "Water has a strong hydrogen bond", ms: "Air mempunyai ikatan hidrogen yang kuat" }, correct: false },
      { id: "c", text: { en: "Water has a high specific heat capacity", ms: "Air mempunyai muatan haba tentu yang tinggi" }, correct: true },
      { id: "d", text: { en: "Water attaches to surfaces by cohesive force", ms: "Air melekat melalui daya lekitan" }, correct: false },
    ],
    explanation: {
      en: "Water's high specific heat capacity buffers temperature changes so aquatic organisms survive safely beneath surface ice.",
      ms: "Muatan haba tentu air yang tinggi menghalang perubahan suhu mendadak di bawah lapisan ais.",
    },
  },
  {
    id: "bio-2024-k1-8",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q8",
    question: {
      en: "Diagram 6 shows activation energy dropping when Substance M is added. Identify M and the change in activation energy.",
      ms: "Rajah 6 menunjukkan tenaga pengaktifan berkurang apabila Bahan M digunakan. Kenal pasti Bahan M dan perubahan tenaga pengaktifan.",
    },
    options: [
      { id: "a", text: { en: "Enzyme | Decreases", ms: "Enzim | Menurun" }, correct: true },
      { id: "b", text: { en: "Cofactor | Increases", ms: "Kofaktor | Meningkat" }, correct: false },
      { id: "c", text: { en: "Substrate | Increases", ms: "Substrat | Meningkat" }, correct: false },
      { id: "d", text: { en: "Inhibitor | Decreases", ms: "Perencat | Menurun" }, correct: false },
    ],
    explanation: {
      en: "Enzymes act as biological catalysts that lower the activation energy needed for a biochemical reaction.",
      ms: "Enzim ialah mangkin biologi yang merendahkan tenaga pengaktifan tindak balas.",
    },
  },
  {
    id: "bio-2024-k1-9",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q9",
    question: {
      en: "Diagram 7 compares fermentation pathways: P produces 210 kJ (ethanol fermentation) and Q produces 150 kJ (lactic acid fermentation). Match P and Q.",
      ms: "Rajah 7 menunjukkan fermentasi P (210 kJ tenaga) dan Q (150 kJ tenaga). Padanan manakah betul bagi P dan Q?",
    },
    options: [
      { id: "a", text: { en: "P: Lactic acid | Q: Incomplete breakdown", ms: "P: Asid laktik | Q: Penguraian tidak lengkap" }, correct: false },
      { id: "b", text: { en: "P: Produces carbon dioxide | Q: Produces lactic acid", ms: "P: Menghasilkan karbon dioksida | Q: Menghasilkan asid laktik" }, correct: true },
      { id: "c", text: { en: "P: Incomplete breakdown | Q: Pyruvate oxidation", ms: "P: Penguraian tidak lengkap | Q: Pengoksidaan piruvat" }, correct: false },
      { id: "d", text: { en: "P: Pyruvate oxidation | Q: Carbon dioxide", ms: "P: Pengoksidaan piruvat | Q: Karbon dioksida" }, correct: false },
    ],
    explanation: {
      en: "Alcohol fermentation (210 kJ in yeast) releases ethanol and CO₂; lactic acid fermentation (150 kJ in muscle) forms lactic acid without CO₂.",
      ms: "Fermentasi alkohol (210 kJ) membebaskan karbon dioksida; fermentasi asid laktik (150 kJ) menghasilkan asid laktik.",
    },
  },
  {
    id: "bio-2024-k1-10",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q10",
    question: {
      en: "Individual X has swollen bronchiole wall; Individual Y has damaged alveolus wall.\nI. X coughs with mucus\nII. Y has bluish skin/lips\nIII. Y has prolonged respiratory problem\nIV. X has sleeping problem\nWhich effects match X and Y?",
      ms: "Individu X mengalami dinding bronkiol bengkak; Individu Y dinding alveolus rosak.\nI. X batuk berkahak\nII. Y kelihatan pucat kebiruan\nIII. Y mengalami masalah respirasi berpanjangan\nIV. X masalah tidur\nYang manakah betul?",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and III", ms: "I dan III" }, correct: true },
      { id: "c", text: { en: "II and IV", ms: "II dan IV" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Swollen bronchioles (asthma/bronchitis) trigger mucus coughing (I); damaged alveoli (emphysema) cause chronic prolonged breathing difficulties (III).",
      ms: "Bronkiol membengkak menyebabkan batuk berkahak (I); alveolus rosak (emfisema) menyebabkan masalah respirasi berpanjangan (III).",
    },
  },
  {
    id: "bio-2024-k1-11",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q11",
    question: {
      en: "Table 2 shows starch hydrolysis rates peaking at 35°C (272 s, rate 0.22 min⁻¹). Which statement is correct?",
      ms: "Jadual 2 menunjukkan hidrolisis kanji pada 25°C hingga 45°C, terpantas pada 35°C (272 s, kadar 0.22 min⁻¹). Yang manakah betul?",
    },
    options: [
      { id: "a", text: { en: "Reaction for optimum temperature is 537 s", ms: "Suhu optimum ialah 537 saat" }, correct: false },
      { id: "b", text: { en: "At 35°C, the rate of reaction is maximum", ms: "Pada suhu 35°C, kadar tindak balas adalah maksimum" }, correct: true },
      { id: "c", text: { en: "Rate doubles every 10°C rise", ms: "Kadar meningkat dua kali ganda setiap 10°C" }, correct: false },
      { id: "d", text: { en: "Longer time increases reaction rate", ms: "Masa bertambah menyebabkan kadar meningkat" }, correct: false },
    ],
    explanation: {
      en: "At 35°C the enzyme amylase works fastest (shortest time 272 s, highest rate 0.22 min⁻¹).",
      ms: "Pada suhu optimum 35°C, masa tindak balas paling singkat (272 s) dan kadar tindak balas maksimum (0.22 min⁻¹).",
    },
  },
  {
    id: "bio-2024-k1-12",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q12",
    question: {
      en: "Cashew nut mass = 6 g, water volume = 20 ml, temperature rises from 29°C to 57°C. Calculate the energy value (c = 4.2 J g⁻¹ °C⁻¹).",
      ms: "Jisim kacang gajus = 6 g, isi padu air suling = 20 ml, suhu meningkat dari 29°C ke 57°C. Apakah nilai tenaga (kJ g⁻¹)?",
    },
    options: [
      { id: "a", text: { en: "0.39 kJ g⁻¹", ms: "0.39 kJ g⁻¹" }, correct: true },
      { id: "b", text: { en: "0.80 kJ g⁻¹", ms: "0.80 kJ g⁻¹" }, correct: false },
      { id: "c", text: { en: "1.25 kJ g⁻¹", ms: "1.25 kJ g⁻¹" }, correct: false },
      { id: "d", text: { en: "2.55 kJ g⁻¹", ms: "2.55 kJ g⁻¹" }, correct: false },
    ],
    explanation: {
      en: "Energy value = (20 × 4.2 × (57 − 29)) / (6 × 1000) = 2352 / 6000 = 0.392 kJ g⁻¹.",
      ms: "Nilai tenaga = (20 × 4.2 × 28) / (6 × 1000) = 0.39 kJ g⁻¹.",
    },
  },
  {
    id: "bio-2024-k1-13",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q13",
    question: {
      en: "Diagram 8 shows Pinggan Sihat Malaysia (#SukuSukuSeparuh), where P is the HALF-plate portion. Which foods represent P?",
      ms: "Rajah 8 menunjukkan Pinggan Sihat Malaysia dengan P ialah bahagian SEPARUH pinggan. Sampel makanan manakah mewakili P?",
    },
    options: [
      { id: "a", text: { en: "Bread & fried egg", ms: "Roti & telur" }, correct: false },
      { id: "b", text: { en: "Noodles & fish", ms: "Mi & ikan" }, correct: false },
      { id: "c", text: { en: "Chicken thigh & rice", ms: "Peha ayam & nasi" }, correct: false },
      { id: "d", text: { en: "Carrots & watermelon (fruits & vegetables)", ms: "Lobak merah & tembikai (buah dan sayur)" }, correct: true },
    ],
    explanation: {
      en: "Pinggan Sihat Malaysia allocates ½ plate to fruits & vegetables (P), ¼ carbs, and ¼ protein.",
      ms: "Separuh pinggan (P) diperuntukkan untuk buah-buahan dan sayur-sayuran.",
    },
  },
  {
    id: "bio-2024-k1-14",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q14",
    question: {
      en: "A teenager eats excessively to cope with body-weight obsession and then intentionally vomits. Identify her health problem and early treatment.",
      ms: "Remaja perempuan makan dengan banyak dan memuntahkan makanan akibat taksub mengawal berat badan. Apakah masalah kesihatan dan rawatan awalnya?",
    },
    options: [
      { id: "a", text: { en: "Muscle dysmorphia | Refer dietitian", ms: "Dismorfia otot | Pakar pemakanan" }, correct: false },
      { id: "b", text: { en: "Bulimia nervosa | Undergo psychotherapy", ms: "Bulimia nervosa | Menjalani psikoterapi" }, correct: true },
      { id: "c", text: { en: "Anorexia nervosa | Antidepressants", ms: "Anoreksia nervosa | Antidepresan" }, correct: false },
      { id: "d", text: { en: "Gastritis | Antacid", ms: "Gastritis | Antasid" }, correct: false },
    ],
    explanation: {
      en: "Binge eating followed by self-induced vomiting is Bulimia nervosa; early treatment includes psychotherapy.",
      ms: "Makan berlebihan kemudian memuntahkannya ialah Bulimia nervosa; rawatan awal ialah psikoterapi.",
    },
  },
  {
    id: "bio-2024-k1-15",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q15",
    question: {
      en: "Diagram 9 shows the lymphatic system with lymph node X swollen during infection. What causes the swelling at X?",
      ms: "Rajah 9 menunjukkan sistem limfa dengan nodus limfa X membengkak semasa jangkitan. Apakah menyebabkan pembengkakan di X?",
    },
    options: [
      { id: "a", text: { en: "Phagocytes accumulate in the infected area", ms: "Sel fagosit berkumpul di kawasan jangkitan" }, correct: false },
      { id: "b", text: { en: "Blood capillaries expand for more blood flow", ms: "Kapilari darah mengembang" }, correct: false },
      { id: "c", text: { en: "Lymphocytes accumulate to destroy antigens & foreign particles", ms: "Sel limfosit berkumpul untuk memusnahkan antigen dan bendasing" }, correct: true },
      { id: "d", text: { en: "Microorganisms & toxins cause the infection", ms: "Mikroorganisma dan toksin berkumpul" }, correct: false },
    ],
    explanation: {
      en: "Lymph nodes produce and accumulate lymphocytes to fight antigens/pathogens during infection, causing node swelling.",
      ms: "Nodus limfa menghasilkan dan mengumpulkan limfosit untuk memusnahkan patogen, menyebabkannya membengkak.",
    },
  },
  {
    id: "bio-2024-k1-16",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q16",
    question: {
      en: "Phagocytosis steps:\nP: Phagosome combines with lysosome\nQ: Pseudopodium projects towards bacteria\nR: Phagocyte expels digested waste\nS: Lysozyme destroys bacteria\nWhat is the correct sequence?",
      ms: "Mekanisme pertahanan melawan penyakit:\nP: Fagosom bergabung lisosom\nQ: Pseudopodium mengunjur ke arah bakteria\nR: Sisa disingkirkan\nS: Lisozim memusnahkan bakteria\nUrutan manakah betul?",
    },
    options: [
      { id: "a", text: { en: "P, S, R, Q", ms: "P, S, R, Q" }, correct: false },
      { id: "b", text: { en: "Q, P, R, S", ms: "Q, P, R, S" }, correct: false },
      { id: "c", text: { en: "Q, P, S, R", ms: "Q, P, S, R" }, correct: true },
      { id: "d", text: { en: "P, S, Q, R", ms: "P, S, Q, R" }, correct: false },
    ],
    explanation: {
      en: "Order of phagocytosis: Engulf with pseudopodia (Q) → Phagosome fuses with lysosome (P) → Lysozyme digests bacteria (S) → Exocytosis of waste (R).",
      ms: "Urutan fagositosis: Q → P → S → R.",
    },
  },
  {
    id: "bio-2024-k1-17",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q17",
    question: {
      en: "Which hormones are secreted by the posterior lobe of the pituitary gland?\nI. Oxytocin\nII. LH\nIII. FSH\nIV. ADH",
      ms: "Hormon manakah dirembeskan oleh lobus posterior kelenjar pituitari?\nI. Oksitosin\nII. LH\nIII. FSH\nIV. ADH",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and IV", ms: "I dan IV" }, correct: true },
      { id: "c", text: { en: "II and III", ms: "II dan III" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Posterior pituitary secretes Oxytocin (I) and Antidiuretic hormone ADH (IV); FSH and LH come from the anterior lobe.",
      ms: "Lobus posterior merembeskan Oksitosin (I) dan Hormon antidiuresis / ADH (IV).",
    },
  },
  {
    id: "bio-2024-k1-18",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q18",
    question: {
      en: "A patient is often thirsty, dehydrated, and passes large volumes of urine. Which pituitary hormone failed to be secreted?",
      ms: "Seorang individu sentiasa haus, mengalami penyahhidrataan dan kerap membuang air kencing yang banyak. Hormon pituitari manakah gagal dirembeskan?",
    },
    options: [
      { id: "a", text: { en: "Insulin", ms: "Insulin" }, correct: false },
      { id: "b", text: { en: "Thyroxine", ms: "Tiroksina" }, correct: false },
      { id: "c", text: { en: "Adrenaline", ms: "Adrenalina" }, correct: false },
      { id: "d", text: { en: "Antidiuretic hormone", ms: "Hormon antidiuresis" }, correct: true },
    ],
    explanation: {
      en: "Lack of ADH prevents water reabsorption at kidney collecting ducts, causing diabetes insipidus.",
      ms: "Kekurangan ADH mengurangkan penyerapan semula air di ginjal (diabetes insipidus).",
    },
  },
  {
    id: "bio-2024-k1-19",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q19",
    question: {
      en: "Diagram 10 shows kidney stones. Which eating habit increases the risk of kidney stones?",
      ms: "Rajah 10 menunjukkan batu karang dalam ginjal. Tabiat pemakanan manakah menyebabkan masalah tersebut?",
    },
    options: [
      { id: "a", text: { en: "Take a lot of red meat", ms: "Mengambil banyak daging merah" }, correct: true },
      { id: "b", text: { en: "Take a lot of cakes and desserts", ms: "Mengambil banyak kek dan manisan" }, correct: false },
      { id: "c", text: { en: "Take a lot of fried food", ms: "Mengambil banyak makanan bergoreng" }, correct: false },
      { id: "d", text: { en: "Take a lot of carbonated drinks", ms: "Mengambil banyak minuman berkarbonat" }, correct: false },
    ],
    explanation: {
      en: "Excess animal protein/red meat raises uric acid & calcium oxalate precipitation in the kidney, forming kidney stones.",
      ms: "Pengambilan banyak daging merah/protein meningkatkan asid urik dan pembentukan batu karang.",
    },
  },
  {
    id: "bio-2024-k1-20",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q20",
    question: {
      en: "Diagram 11 shows visibly bowed leg bones (curved femur and tibia). What is this skeletal disease?",
      ms: "Rajah 11 menunjukkan tulang kaki membengkok akibat penyakit. Apakah penyakit tersebut?",
    },
    options: [
      { id: "a", text: { en: "Rickets", ms: "Rikets" }, correct: true },
      { id: "b", text: { en: "Arthritis", ms: "Artritis" }, correct: false },
      { id: "c", text: { en: "Scoliosis", ms: "Skoliosis" }, correct: false },
      { id: "d", text: { en: "Osteoporosis", ms: "Osteoporosis" }, correct: false },
    ],
    explanation: {
      en: "Rickets (Vitamin D/calcium deficiency in growing bones) causes soft bones that bend under body weight into bowed legs.",
      ms: "Rikets disebabkan kekurangan vitamin D/kalsium menyebabkan tulang lembut dan kaki membengkok.",
    },
  },
  {
    id: "bio-2024-k1-21",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q21",
    question: {
      en: "Joint X allows rotational movement in all directions. What is an example of Joint X?",
      ms: "Sendi X membenarkan pergerakan berbentuk putaran dalam semua arah. Apakah contoh bagi sendi X?",
    },
    options: [
      { id: "a", text: { en: "Knee joint", ms: "Sendi lutut" }, correct: false },
      { id: "b", text: { en: "Elbow joint", ms: "Sendi siku" }, correct: false },
      { id: "c", text: { en: "Hip joint", ms: "Sendi punggung" }, correct: true },
      { id: "d", text: { en: "Phalanges of fingers", ms: "Sendi tulang jari tangan" }, correct: false },
    ],
    explanation: {
      en: "Ball-and-socket joints (shoulder and hip joints) allow 360° rotational movement in all planes.",
      ms: "Sendi lesung (bahu dan punggung) membenarkan putaran ke semua arah.",
    },
  },
  {
    id: "bio-2024-k1-22",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q22",
    question: {
      en: "Which sequence correctly describes oogenesis?",
      ms: "Urutan manakah yang betul bagi proses oogenesis?",
    },
    options: [
      { id: "a", text: { en: "Oogonium → Ovum → Primary oocyte", ms: "Oogonium → Ovum → Oosit primer" }, correct: false },
      { id: "b", text: { en: "Oogonium → Primary oocyte → Secondary oocyte", ms: "Oogonium → Oosit primer → Oosit sekunder" }, correct: true },
      { id: "c", text: { en: "Primordial germ cell → Ovum → Oogonium", ms: "Sel germa primordium → Ovum → Oogonium" }, correct: false },
      { id: "d", text: { en: "Primordial germ cell → Secondary oocyte → Oogonium", ms: "Sel germa primordium → Oosit sekunder → Oogonium" }, correct: false },
    ],
    explanation: {
      en: "Oogonium divides by mitosis into primary oocyte (2n), which undergoes meiosis I to form haploid secondary oocyte (n).",
      ms: "Oogonium berkembang menjadi oosit primer kemudian mengalami meiosis I membentuk oosit sekunder.",
    },
  },
  {
    id: "bio-2024-k1-23",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q23",
    question: {
      en: "Diagram 12 shows a growth curve divided into phases A (steep initial rise), B, C, and D (plateau). Which phase shows most active cell division and elongation?",
      ms: "Rajah 12 menunjukkan lengkung pertumbuhan dengan zon A (kenaikan paling curam), B, C dan D (mendatar). Fasa manakah paling aktif pembahagian dan pemanjangan sel?",
    },
    options: [
      { id: "a", text: { en: "A", ms: "A" }, correct: true },
      { id: "b", text: { en: "B", ms: "B" }, correct: false },
      { id: "c", text: { en: "C", ms: "C" }, correct: false },
      { id: "d", text: { en: "D", ms: "D" }, correct: false },
    ],
    explanation: {
      en: "Zone A exhibits the steepest gradient (exponential/log phase), where cell division and elongation occur most rapidly.",
      ms: "Fasa A mempunyai kecerunan paling curam (fasa pertumbuhan pesat), menunjukkan kadar pembahagian dan pemanjangan sel tertinggi.",
    },
  },
  {
    id: "bio-2024-k1-24",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q24",
    question: {
      en: "Diagram 13(b) shows a short stumpy root tip without an elongation zone compared to normal root 13(a). Which missing structure explains 13(b)?",
      ms: "Rajah 13(b) menunjukkan akar terbantut berbanding akar normal 13(a). Kekurangan struktur dan kesan manakah betul?",
    },
    options: [
      { id: "a", text: { en: "Vacuole | Elongation of root does not occur", ms: "Vakuol | Pemanjangan akar tidak berlaku" }, correct: true },
      { id: "b", text: { en: "Lignin | Lost abundant water", ms: "Lignin | Kehilangan air banyak" }, correct: false },
      { id: "c", text: { en: "Tuber | Lack of food storage", ms: "Tuber | Kekurangan simpanan makanan" }, correct: false },
      { id: "d", text: { en: "Root cap | Damage of root", ms: "Jidal akar | Kerosakan akar pokok" }, correct: false },
    ],
    explanation: {
      en: "Cell elongation in plants relies on water entering small vacuoles that fuse into a large central vacuole pushing cell walls outward.",
      ms: "Pemanjangan sel tumbuhan berlaku apabila vakuol kecil menyerap air lalu membesar dan bergabung membentuk vakuol besar.",
    },
  },
  {
    id: "bio-2024-k1-25",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q25",
    question: {
      en: "Diagram 14 shows leaf Pigment W separated by paper chromatography, alongside a chloroplast diagram (A outer membrane, B stroma, C granum/thylakoid, D starch grain). Which structure contains Pigment W?",
      ms: "Rajah 14 menunjukkan pigmen daun W daripada kromatografi kertas serta struktur kloroplas (A membran luar, B stroma, C granum/tilakoid, D butir kanji). Di manakah pigmen W berada?",
    },
    options: [
      { id: "a", text: { en: "A", ms: "A" }, correct: false },
      { id: "b", text: { en: "B", ms: "B" }, correct: false },
      { id: "c", text: { en: "C", ms: "C" }, correct: true },
      { id: "d", text: { en: "D", ms: "D" }, correct: false },
    ],
    explanation: {
      en: "Photosynthetic pigments (chlorophyll a/b, carotenoids) are embedded inside the thylakoid membranes stacked into grana (C).",
      ms: "Pigmen fotosintesis terletak di dalam membran tilakoid / granum (C).",
    },
  },
  {
    id: "bio-2024-k1-26",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q26",
    question: {
      en: "Diagram 15 shows guttation water droplets on leaf margins in the early morning. What happens if this process does NOT occur?",
      ms: "Rajah 15 menunjukkan proses gutasi pada daun pada awal pagi. Apakah kesan sekiranya proses tersebut tidak berlaku?",
    },
    options: [
      { id: "a", text: { en: "Optimum plant temperature cannot be maintained", ms: "Suhu optimum tumbuhan tidak dapat dikekalkan" }, correct: false },
      { id: "b", text: { en: "Elimination of excess mineral salts", ms: "Penyingkiran garam mineral berlebihan" }, correct: false },
      { id: "c", text: { en: "Root pressure in plant is affected", ms: "Tekanan akar pada tumbuhan terjejas" }, correct: true },
      { id: "d", text: { en: "Turgor pressure of plant decreases", ms: "Tekanan segah tumbuhan menurun" }, correct: false },
    ],
    explanation: {
      en: "Without guttation, effective root pressure driving water up the xylem during humid/night conditions is compromised.",
      ms: "Tanpa gutasi, tekanan akar yang berkesan pada tumbuhan akan terjejas.",
    },
  },
  {
    id: "bio-2024-k1-27",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q27",
    question: {
      en: "A farmer wants to kill weeds at his orchard. Which plant hormone can be used as a weedkiller?",
      ms: "Seorang petani ingin meracuni rumpai di kebun buah-buahannya. Hormon manakah boleh digunakan?",
    },
    options: [
      { id: "a", text: { en: "Auxin", ms: "Auksin" }, correct: true },
      { id: "b", text: { en: "Ethylene", ms: "Etilena" }, correct: false },
      { id: "c", text: { en: "Cytokinin", ms: "Sitokinin" }, correct: false },
      { id: "d", text: { en: "Gibberellin", ms: "Giberelin" }, correct: false },
    ],
    explanation: {
      en: "Synthetic auxins (e.g. 2,4-D) are used as selective herbicides that kill broad-leaved weeds without harming grass crops.",
      ms: "Auksin sintetik digunakan secara meluas sebagai racun rumpai terpilih di ladang.",
    },
  },
  {
    id: "bio-2024-k1-28",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q28",
    question: {
      en: "Embryo sac development stages:\nP: Nucleus divides by mitosis → 8 nuclei\nQ: Megaspore mother cell undergoes meiosis → 4 haploid cells\nR: Three degenerate, one develops\nArrange Q, R, P in order.",
      ms: "Pembentukan pundi embrio:\nP: Nukleus bermitosis hasilkan 8 nukleus\nQ: Sel induk megaspora membahagi secara meiosis → 4 sel haploid\nR: Tiga merosot, satu berkembang\nSusun urutan betul.",
    },
    options: [
      { id: "a", text: { en: "Q → P → R", ms: "Q → P → R" }, correct: false },
      { id: "b", text: { en: "Q → R → P", ms: "Q → R → P" }, correct: true },
      { id: "c", text: { en: "P → Q → R", ms: "P → Q → R" }, correct: false },
      { id: "d", text: { en: "R → Q → P", ms: "R → Q → P" }, correct: false },
    ],
    explanation: {
      en: "Meiosis of megaspore mother cell (Q) → 3 megaspores degenerate leaving 1 functional megaspore (R) → 3 rounds of mitosis produce 8 nuclei (P).",
      ms: "Meiosis (Q) → 3 sel merosot tinggalkan 1 sel megaspora (R) → 3 kali mitosis menghasilkan 8 nukleus (P).",
    },
  },
  {
    id: "bio-2024-k1-29",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q29",
    question: {
      en: "In Diagram 16 (embryo sac): A = top 3 antipodal cells, B = 2 polar nuclei, C = bottom middle egg cell, D = two flanking bottom cells. Which shows a synergid cell?",
      ms: "Dalam Rajah 16 pundi embrio: A = 3 sel di atas, B = 2 nukleus kutub, C = sel tengah di bawah, D = sel di kiri/kanan C. Yang manakah sel sinergid?",
    },
    options: [
      { id: "a", text: { en: "A", ms: "A" }, correct: false },
      { id: "b", text: { en: "B", ms: "B" }, correct: false },
      { id: "c", text: { en: "C", ms: "C" }, correct: false },
      { id: "d", text: { en: "D", ms: "D" }, correct: true },
    ],
    explanation: {
      en: "At the micropyle (bottom), the egg cell (C) is flanked on both sides by two synergid cells (D).",
      ms: "Dua sel sinergid (D) mengapit sel telur (C) berhampiran bukaan mikropil.",
    },
  },
  {
    id: "bio-2024-k1-30",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q30",
    question: {
      en: "Diagram 17 shows flower parts: X (stigma/style), Y (ovary), Z (ovule). What do X, Y, and Z become after double fertilisation?",
      ms: "Rajah 17 menunjukkan bunga: X (stigma/stil), Y (ovari) dan Z (ovul). Apakah perubahan bagi X, Y dan Z selepas persenyawaan ganda dua?",
    },
    options: [
      { id: "a", text: { en: "X: Scar | Y: Seed | Z: Fruit", ms: "X: Parut | Y: Biji benih | Z: Buah" }, correct: false },
      { id: "b", text: { en: "X: Scar | Y: Fruit | Z: Seed", ms: "X: Parut | Y: Buah | Z: Biji benih" }, correct: true },
      { id: "c", text: { en: "X: Seed | Y: Scar | Z: Fruit", ms: "X: Biji benih | Y: Parut | Z: Buah" }, correct: false },
      { id: "d", text: { en: "X: Fruit | Y: Scar | Z: Seed", ms: "X: Buah | Y: Parut | Z: Biji benih" }, correct: false },
    ],
    explanation: {
      en: "After double fertilisation, stigma/style (X) withers leaving a scar, ovary (Y) develops into fruit, and ovule (Z) becomes seed.",
      ms: "Stigma/stil (X) layu membentuk parut, ovari (Y) menjadi buah dan ovul (Z) menjadi biji benih.",
    },
  },
  {
    id: "bio-2024-k1-31",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q31",
    question: {
      en: "Mangrove forest plays a role as wave barrier. Which adaptation of the mangrove tree enables this role?",
      ms: "Hutan paya bakau berperanan sebagai penampan ombak. Adaptasi pokok bakau manakah berkaitan peranan tersebut?",
    },
    options: [
      { id: "a", text: { en: "Big strong thick-skinned stem with cuticle", ms: "Batang besar dengan kutikel tebal" }, correct: false },
      { id: "b", text: { en: "High pneumatophore distribution on soil surface", ms: "Taburan pneumatofor tinggi di permukaan tanah" }, correct: false },
      { id: "c", text: { en: "Many lenticels on the root part", ms: "Banyak lentisel pada bahagian akar" }, correct: false },
      { id: "d", text: { en: "Has prop root and buttress root", ms: "Mempunyai akar jangkang dan akar banir" }, correct: true },
    ],
    explanation: {
      en: "Tangled prop roots (Rhizophora) and buttress roots firmly anchor mangrove trees in soft mud to resist waves and currents.",
      ms: "Akar jangkang dan akar banir bercabang luas menyokong pokok bakau dengan kukuh melawan ombak kuat.",
    },
  },
  {
    id: "bio-2024-k1-32",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q32",
    question: {
      en: "Which of the following organisms is a prokaryote?",
      ms: "Antara berikut, yang manakah adalah prokariot?",
    },
    options: [
      { id: "a", text: { en: "Salmonella sp.", ms: "Salmonella sp." }, correct: true },
      { id: "b", text: { en: "Amoeba sp.", ms: "Amoeba sp." }, correct: false },
      { id: "c", text: { en: "Paramecium sp.", ms: "Paramecium sp." }, correct: false },
      { id: "d", text: { en: "Chlamydomonas sp.", ms: "Chlamydomonas sp." }, correct: false },
    ],
    explanation: {
      en: "Bacteria like Salmonella sp. are prokaryotes (lack membrane-bound nucleus); Amoeba, Paramecium, and Chlamydomonas are eukaryotic protists.",
      ms: "Bakteria seperti Salmonella sp. ialah prokariot tanpa nukleus bermembran; Amoeba, Paramecium dan Chlamydomonas ialah eukariot.",
    },
  },
  {
    id: "bio-2024-k1-33",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q33",
    question: {
      en: "Diagram 18 phylogenetic tree of land plants: X lacks vascular tissue (bryophyte); Y has vascular tissue, seeds, and is non-flowering (gymnosperm). Which statement is correct?",
      ms: "Rajah 18 pokok filogeni tumbuhan darat: X tiada tisu vaskular; Y ada tisu vaskular, berbiji benih tetapi tidak berbunga. Pernyataan manakah betul?",
    },
    options: [
      { id: "a", text: { en: "X produces pollen", ms: "X menghasilkan debunga" }, correct: false },
      { id: "b", text: { en: "X has sieve tubes", ms: "X mempunyai tiub tapis" }, correct: false },
      { id: "c", text: { en: "Y produces cones", ms: "Y menghasilkan kon" }, correct: true },
      { id: "d", text: { en: "Y has stamen", ms: "Y mempunyai stamen" }, correct: false },
    ],
    explanation: {
      en: "Y represents Gymnosperms (seed-bearing non-flowering vascular plants), which bear cones rather than flowers/stamens.",
      ms: "Y ialah gimnosperma (konifer) yang menghasilkan kon dan bukan bunga/stamen.",
    },
  },
  {
    id: "bio-2024-k1-34",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q34",
    question: {
      en: "Diagram 19 shows a perforated used plastic bottle filled with kitchen food waste buried in soil beside a herbaceous plant. Which statement is correct?",
      ms: "Rajah 19 menunjukkan botol terpakai berlubang berisi sisa makanan ditanam dalam tanah di sebelah tumbuhan. Pernyataan manakah betul?",
    },
    options: [
      { id: "a", text: { en: "Enzyme in food waste dissolves organic compound", ms: "Enzim dalam sisa makanan menguraikan sebatian organik" }, correct: false },
      { id: "b", text: { en: "Bacteria undergo denitrification", ms: "Bakteria menjalankan proses pendenitritan" }, correct: false },
      { id: "c", text: { en: "Organic solid waste produces biogas increasing decomposition", ms: "Sisa pepejal organik menghasilkan biogas" }, correct: false },
      { id: "d", text: { en: "Saprophytic microorganisms decompose food waste into nitrate", ms: "Mikroorganisma saprofit menguraikan sisa makanan kepada nitrat" }, correct: true },
    ],
    explanation: {
      en: "Saprophytic bacteria and fungi break down buried food waste into ammonium/nitrates that fertilise the soil.",
      ms: "Mikroorganisma saprofit menguraikan sisa makanan kepada nitrat sebagai baja semula jadi tumbuhan.",
    },
  },
  {
    id: "bio-2024-k1-35",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q35",
    question: {
      en: "A mushroom entrepreneur wants to increase his mushroom yield. What step should he take?",
      ms: "Seorang pengusaha cendawan ingin meningkatkan pengeluarannya. Langkah apakah boleh diambilnya?",
    },
    options: [
      { id: "a", text: { en: "Use sawdust to increase saprophytism", ms: "Gunakan serbuk kayu untuk meningkatkan saprofitisme" }, correct: true },
      { id: "b", text: { en: "Use coconut husk to increase mutualism", ms: "Gunakan sabut kelapa untuk tingkatkan mutualisme" }, correct: false },
      { id: "c", text: { en: "Use paddy husk to decrease parasitism", ms: "Gunakan sekam padi untuk kurangkan parasitisme" }, correct: false },
      { id: "d", text: { en: "Use oil palm bunches to decrease competition", ms: "Gunakan pelepah sawit kurangkan persaingan" }, correct: false },
    ],
    explanation: {
      en: "Mushrooms are saprophytes; growing them in sawdust substrates provides rich organic dead matter for saprophytic nutrition.",
      ms: "Cendawan ialah saprofit; serbuk kayu menyediakan substrat organik yang meningkatkan pertumbuhan secara saprofitisme.",
    },
  },
  {
    id: "bio-2024-k1-36",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q36",
    question: {
      en: "Which of the following is a dominant trait in Mendel's pea plant study?",
      ms: "Antara berikut, yang manakah trait dominan dalam kajian Mendel?",
    },
    options: [
      { id: "a", text: { en: "Yellow coloured pod", ms: "Pod berwarna kuning" }, correct: false },
      { id: "b", text: { en: "Green coloured seed", ms: "Biji benih berwarna hijau" }, correct: false },
      { id: "c", text: { en: "Purple coloured flower", ms: "Bunga berwarna ungu" }, correct: true },
      { id: "d", text: { en: "Short tree", ms: "Pokok rendah" }, correct: false },
    ],
    explanation: {
      en: "In Mendel's pea traits: purple flower (vs white), green pod (vs yellow), yellow seed (vs green), and tall stem (vs short) are dominant.",
      ms: "Bunga berwarna ungu ialah trait dominan (berbanding putih); pod kuning, biji hijau dan pokok rendah ialah trait resesif.",
    },
  },
  {
    id: "bio-2024-k1-37",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q37",
    question: {
      en: "Diagram 20 shows both parents with Thalassaemia minor producing 1 normal child, 1 Thalassaemia minor child, and 1 Thalassaemia major child. Which statement is correct?",
      ms: "Rajah 20 menunjukkan ibu dan bapa pembawa Talasemia minor melahirkan anak normal, anak talasemia minor dan anak talasemia major. Yang manakah betul?",
    },
    options: [
      { id: "a", text: { en: "Child with thalassaemia major inherits one recessive allele from father and one from mother", ms: "Anak talasemia major mewarisi satu alel resesif bapa dan satu alel resesif ibu" }, correct: true },
      { id: "b", text: { en: "Thalassaemia minor comes from mutated sex chromosome", ms: "Talasemia minor diwarisi daripada kromosom seks termutasi" }, correct: false },
      { id: "c", text: { en: "Haemoglobin % in major is higher than minor", ms: "Peratus hemoglobin anak major lebih tinggi" }, correct: false },
      { id: "d", text: { en: "Probability of minor child is lower than major child", ms: "Kebarangkalian anak minor lebih rendah daripada major" }, correct: false },
    ],
    explanation: {
      en: "Thalassaemia is an autosomal recessive disorder; homozygous recessive child (major) inherits one recessive allele from each carrier parent.",
      ms: "Talasemia ialah penyakit resesif autosom; anak talasemia major (homozigot resesif) mewarisi satu alel resesif daripada setiap ibu bapa.",
    },
  },
  {
    id: "bio-2024-k1-38",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q38",
    question: {
      en: "Diagram 21 shows a discrete bar chart representing discontinuous variation. Which is related to the type of variation shown?",
      ms: "Rajah 21 menunjukkan graf palang terasing (variasi tak selanjar). Pernyataan manakah berkaitan dengan jenis variasi itu?",
    },
    options: [
      { id: "a", text: { en: "Flower colour influenced by soil acidity", ms: "Warna bunga dipengaruhi keasidan tanah" }, correct: false },
      { id: "b", text: { en: "Melanin pigment influenced by sunlight", ms: "Pigmen melanin dipengaruhi cahaya matahari" }, correct: false },
      { id: "c", text: { en: "Body mass influenced by eating habits", ms: "Jisim badan dipengaruhi tabiat pemakanan" }, correct: false },
      { id: "d", text: { en: "Characteristic of zygote influenced by random fertilisation", ms: "Ciri zigot yang dipengaruhi persenyawaan rawak" }, correct: true },
    ],
    explanation: {
      en: "Discontinuous variation is determined purely by genetic factors (crossing over, independent assortment, random fertilisation), not environment.",
      ms: "Variasi tak selanjar hanya dipengaruhi faktor genetik seperti persenyawaan rawak, pindah silang dan penyusunan bebas.",
    },
  },
  {
    id: "bio-2024-k1-39",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q39",
    question: {
      en: "Disease Q features: nondisjunction at a chromosome, suffered by men, and causes failure in sperm production. Identify Q and the chromosome type involved.",
      ms: "Penyakit Q: tak disjungsi pada satu kromosom, dihidapi oleh lelaki, menyebabkan kegagalan penghasilan sperma. Kenal pasti Q dan jenis kromosom.",
    },
    options: [
      { id: "a", text: { en: "Turner syndrome | Sex chromosome", ms: "Sindrom Turner | Kromosom seks" }, correct: false },
      { id: "b", text: { en: "Klinefelter syndrome | Sex chromosome", ms: "Sindrom Klinefelter | Kromosom seks" }, correct: true },
      { id: "c", text: { en: "Turner syndrome | Autosome", ms: "Sindrom Turner | Autosom" }, correct: false },
      { id: "d", text: { en: "Klinefelter syndrome | Autosome", ms: "Sindrom Klinefelter | Autosom" }, correct: false },
    ],
    explanation: {
      en: "Klinefelter syndrome (44 + XXY) affects males due to sex-chromosome nondisjunction, leading to infertility / failed spermatogenesis.",
      ms: "Sindrom Klinefelter (44 + XXY) berlaku pada kromosom seks lelaki akibat tak disjungsi, mengakibatkan kemandulan.",
    },
  },
  {
    id: "bio-2024-k1-40",
    type: "SELECT",
    yearTag: "SPM 2024 K1 • Q40",
    question: {
      en: "Diagram 22 illustrates gene therapy inserting a functional normal gene into a patient's cell. Which inherited disorder can be treated using this application?",
      ms: "Rajah 22 menunjukkan aplikasi terapi gen menyisipkan gen normal ke dalam sel pesakit. Isu kesihatan manakah dapat dirawat?",
    },
    options: [
      { id: "a", text: { en: "Scoliosis", ms: "Skoliosis" }, correct: false },
      { id: "b", text: { en: "Chronic bronchitis", ms: "Bronkitis kronik" }, correct: false },
      { id: "c", text: { en: "Muscle dysmorphia", ms: "Dismorfia otot" }, correct: false },
      { id: "d", text: { en: "Cystic fibrosis", ms: "Sistik fibrosis" }, correct: true },
    ],
    explanation: {
      en: "Gene therapy targets monogenic inherited diseases such as cystic fibrosis (and SCID / muscular dystrophy) by delivering normal alleles.",
      ms: "Terapi gen digunakan untuk merawat penyakit genetik seperti sistik fibrosis dengan memasukkan gen normal yang berfungsi.",
    },
  },
];

export const BIOLOGY_2024_K2_SECTIONS: Paper2SectionQuestion[] = [
  {
    id: "bio-2024-k2-q1",
    section: "A",
    questionNumber: 1,
    totalMarks: 6,
    stem: {
      en: "Diagram 1.1 shows cell components producing an extracellular enzyme (K = Golgi apparatus); Diagram 1.2 shows part of the digestive system (Duct L = bile duct, Organ M = pancreas).",
      ms: "Rajah 1.1 menunjukkan komponen sel penghasilan enzim luar sel (K = jasad Golgi); Rajah 1.2 menunjukkan sistem pencernaan (Salur L = duktus hempedu, Organ M = pankreas).",
    },
    parts: [
      {
        label: "(a)(i)-(iii) [3m]",
        prompt: {
          en: "State where to label ribosome on 1.1, state the function of K, and give one example of an extracellular enzyme produced.",
          ms: "Nyatakan kedudukan label ribosom pada 1.1, nyatakan fungsi K dan berikan satu contoh enzim luar sel yang dihasilkan.",
        },
        answer: {
          en: "Ribosome: small black dots attached on the rough endoplasmic reticulum. Function of K (Golgi apparatus): modifies, sorts, and packages proteins/enzymes into secretory vesicles. Example: Amylase / Trypsin / Lipase / Pepsin.",
          ms: "Ribosom: bintik hitam kecil pada jalinan endoplasma kasar. Fungsi K (jasad Golgi): mengubah suai, mengisih dan membungkus protein/enzim ke dalam vesikel rembesan. Contoh: Amilase / Tripsin / Lipase.",
        },
        marks: 3,
      },
      {
        label: "(b)(i)-(iii) [3m]",
        prompt: {
          en: "Name organ M, give one characteristic of the enzyme it secretes, and explain why lipid digestion slows in the duodenum when duct L is blocked.",
          ms: "Nyatakan nama organ M, berikan satu sifat enzim yang dirembeskannya dan nyatakan mengapa pencernaan lipid perlahan jika salur L tersumbat.",
        },
        answer: {
          en: "Organ M: Pancreas. Enzyme characteristic: Specific to substrate / protein in nature / acts as biological catalyst / optimal at alkaline pH (~8). Blocked Duct L (bile duct): Bile cannot enter the duodenum to emulsify large lipid droplets into small droplets, reducing total surface area for lipase action.",
          ms: "Organ M: Pankreas. Sifat enzim: Khusus bagi substrat / terbina daripada protein / mangkin biologi. Salur L tersumbat: Hempedu tidak dapat mengalir ke duodenum untuk mengemulsikan lipid menjadi titisan kecil, mengurangkan luas permukaan bagi tindakan lipase.",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "bio-2024-k2-q2",
    section: "A",
    questionNumber: 2,
    totalMarks: 6,
    stem: {
      en: "Diagram 2 shows ciliated mucus-producing tissue on the trachea surface (projection P = cilia); part (c) asks about a sprinter's intensive training increasing muscle mitochondrion density.",
      ms: "Rajah 2 menunjukkan tisu pada permukaan trakea (unjuran P = silia) yang menghasilkan mukus; bahagian (c) tentang peningkatan kepadatan mitokondria dalam otot pelari pecut.",
    },
    parts: [
      {
        label: "(a) & (b)(i) [2m]",
        prompt: {
          en: "State the name of projection P and the name of the tissue in Diagram 2.",
          ms: "Nyatakan nama unjuran P dan nama tisu dalam Rajah 2.",
        },
        answer: {
          en: "Projection P: Cilia (cilium). Tissue: Ciliated epithelial tissue (epithelial tissue).",
          ms: "Unjuran P: Silium (silia). Tisu: Tisu epitelium bersilium (tisu epitelium).",
        },
        marks: 2,
      },
      {
        label: "(b)(ii) [2m]",
        prompt: {
          en: "Explain the role of mucus in the first line of body defence.",
          ms: "Terangkan peranan mukus dalam barisan pertahanan badan pertama.",
        },
        answer: {
          en: "Sticky mucus traps dust particles, foreign substances, and bacteria entering the respiratory tract, and contains lysozyme to destroy bacteria before cilia sweep it out.",
          ms: "Mukus yang melekit memerangkap habuk, bendasing dan bakteria yang memasuki salur pernafasan serta mengandungi lisozim untuk memusnahkan bakteria sebelum disapu keluar oleh silia.",
        },
        marks: 2,
      },
      {
        label: "(c) [2m]",
        prompt: {
          en: "Explain how the increase in the density of mitochondria helps the sprinter during a tournament.",
          ms: "Terangkan bagaimana peningkatan kepadatan mitokondria membantu pelari pecut itu semasa pertandingan.",
        },
        answer: {
          en: "More mitochondria increase the rate of aerobic cellular respiration in muscle cells, generating more ATP energy for rapid and powerful muscle contractions during sprinting.",
          ms: "Lebih banyak mitokondria meningkatkan kadar respirasi sel aerob untuk menjana lebih banyak tenaga ATP bagi pengecutan otot yang pantas dan kuat semasa larian pecut.",
        },
        marks: 2,
      },
    ],
  },
  {
    id: "bio-2024-k2-q3",
    section: "A",
    questionNumber: 3,
    totalMarks: 7,
    stem: {
      en: "Diagram 3.1 classifies main inorganic plant nutrients; 3.2 shows a chlorotic leaf lacking a macronutrient; 3.3 shows a eudicot root cross-section with root hair cells.",
      ms: "Rajah 3.1 mengelaskan nutrien tak organik utama tumbuhan; 3.2 menunjukkan daun yang kekurangan makronutrien; 3.3 keratan rentas akar eudikot.",
    },
    parts: [
      {
        label: "(a)(i)-(ii) [2m]",
        prompt: {
          en: "State one example of a macronutrient required by plants and complete Diagram 3.1.",
          ms: "Nyatakan satu contoh makronutrien tumbuhan dan lengkapkan Rajah 3.1.",
        },
        answer: {
          en: "Macronutrient example: Nitrogen / Phosphorus / Potassium / Calcium / Magnesium / Sulphur. Diagram 3.1(a)(ii): Micronutrients.",
          ms: "Contoh makronutrien: Nitrogen / Fosforus / Kalium / Kalsium / Magnesium / Sulfur. Rajah 3.1(a)(ii): Mikronutrien.",
        },
        marks: 2,
      },
      {
        label: "(b) [3m]",
        prompt: {
          en: "Explain how the lack of the macronutrient causes the yellowing (chlorosis) seen in Diagram 3.2.",
          ms: "Terangkan bagaimana kekurangan makronutrien itu menyebabkan kesan kekuningan pada Rajah 3.2.",
        },
        answer: {
          en: "Deficiency of magnesium (or nitrogen) prevents chlorophyll synthesis; leaves become pale yellow (chlorosis), reducing sunlight absorption and lowering the rate of photosynthesis.",
          ms: "Kekurangan magnesium (atau nitrogen) menghalang sintesis klorofil; daun menjadi kuning (klorosis), mengurangkan penyerapan cahaya dan menurunkan kadar fotosintesis.",
        },
        marks: 3,
      },
      {
        label: "(c) [2m]",
        prompt: {
          en: "Describe how to draw one root hair cell structure and label X (increasing water/mineral uptake) in the space provided.",
          ms: "Terangkan lukisan satu struktur sel rambut akar dan label X yang meningkatkan pengambilan air dan garam mineral.",
        },
        answer: {
          en: "Draw a single epidermal cell with a long, thin tubular projection extending outward, and label X on the long root hair projection (which increases total surface area for water and mineral absorption).",
          ms: "Lukis sel epidermis dengan unjuran tiub yang panjang dan halus keluar dari dinding sel, serta labelkan X pada unjuran rambut akar tersebut.",
        },
        marks: 2,
      },
    ],
  },
  {
    id: "bio-2024-k2-q4",
    section: "A",
    questionNumber: 4,
    totalMarks: 7,
    stem: {
      en: "Table 1 shows human ABO blood group genotypes and phenotypes; Diagram 4 shows an earlobe inheritance cross (Ee × ee).",
      ms: "Jadual 1 menunjukkan genotip dan fenotip kumpulan darah ABO; Rajah 4 menunjukkan rajah skema kacukan cuping telinga (Ee × ee).",
    },
    parts: [
      {
        label: "(a)(i)-(ii) [3m]",
        prompt: {
          en: "Complete Table 1 (phenotype of IᴬIᴼ and genotype of Blood group B) and explain why phenotype AB is expressed for IᴬIᴮ.",
          ms: "Lengkapkan Jadual 1 (fenotip IᴬIᴼ dan genotip darah B) serta terangkan mengapa fenotip AB ditunjukkan apabila genotip ialah IᴬIᴮ.",
        },
        answer: {
          en: "IᴬIᴼ: Blood group A. Blood group B: IᴮIᴮ or IᴮIᴼ. Blood group AB: Both Iᴬ and Iᴮ alleles are codominant, so both antigen A and antigen B are equally expressed on red blood cells.",
          ms: "IᴬIᴼ: Kumpulan darah A. Darah B: IᴮIᴮ atau IᴮIᴼ. Kumpulan darah AB: Alel Iᴬ dan Iᴮ adalah kodominan, maka kedua-dua ciri ditunjukkan secara serentak.",
        },
        marks: 3,
      },
      {
        label: "(b) [2m]",
        prompt: {
          en: "State the probability of getting a child with attached earlobe (ee) from Ee × ee and show your calculation.",
          ms: "Nyatakan kebarangkalian mendapat anak cuping telinga melekap (ee) daripada Ee × ee dan tunjukkan pengiraan.",
        },
        answer: {
          en: "F₁ genotypes are Ee, Ee, ee, ee (2 out of 4 are ee). Probability = 2/4 = 1/2 = 0.5 (or 50%).",
          ms: "Genotip F₁ ialah Ee, Ee, ee, ee (2 daripada 4 ialah ee). Kebarangkalian = 2/4 = 1/2 atau 50%.",
        },
        marks: 2,
      },
      {
        label: "(c) [2m]",
        prompt: {
          en: "Compare the inheritance in Table 1 (ABO blood group) and Diagram 4 (earlobe shape).",
          ms: "Bandingkan pewarisan dalam Jadual 1 dengan pewarisan pada Rajah 4.",
        },
        answer: {
          en: "Similarity: Both are monohybrid inheritance controlled by a single gene locus. Difference: ABO blood group involves multiple alleles (Iᴬ, Iᴮ, Iᴼ) and codominance, whereas earlobe shape involves two alleles (E, e) with complete dominance.",
          ms: "Persamaan: Kedua-duanya pewarisan monohibrid yang dikawal oleh satu gen. Perbezaan: Jadual 1 melibatkan alel berganda dan kodominan, manakala Rajah 4 melibatkan dua alel dengan kedominanan lengkap.",
        },
        marks: 2,
      },
    ],
  },
  {
    id: "bio-2024-k2-q5",
    section: "A",
    questionNumber: 5,
    totalMarks: 8,
    stem: {
      en: "Diagram 5.1 shows a leaf lamina cross-section (Cell Q = palisade mesophyll, Cell R = guard cell); Diagram 5.2 shows an indoor plant under a 16°C air conditioner.",
      ms: "Rajah 5.1 menunjukkan keratan rentas lamina daun (Sel Q = mesofil palisad, Sel R = sel pengawal); Rajah 5.2 menunjukkan tumbuhan di ruang tamu berpenyaman udara 16°C.",
    },
    parts: [
      {
        label: "(a)(i)-(ii) [2m]",
        prompt: {
          en: "State the name of cell Q and give one adaptation of cell Q to carry out its function.",
          ms: "Nyatakan nama sel Q dan berikan satu penyesuaian sel Q untuk menjalankan fungsinya.",
        },
        answer: {
          en: "Cell Q: Palisade mesophyll cell. Adaptation: Contains abundant chloroplasts / arranged tightly and vertically below the upper epidermis to maximise light absorption for photosynthesis.",
          ms: "Sel Q: Sel mesofil palisad. Penyesuaian: Mengandungi banyak kloroplas / tersusun tegak dan rapat di bawah epidermis atas untuk menyerap cahaya maksimum.",
        },
        marks: 2,
      },
      {
        label: "(b)(i)-(ii) [3m]",
        prompt: {
          en: "State the name of cell R and explain one difference in characteristic between cell R and an epidermal cell.",
          ms: "Nyatakan nama sel R dan terangkan satu perbezaan ciri antara sel R dengan sel epidermis.",
        },
        answer: {
          en: "Cell R: Guard cell. Difference: Guard cell R contains chloroplasts to perform photosynthesis (and has uneven cell wall thickness), whereas epidermal cells lack chloroplasts (and have uniform thin walls).",
          ms: "Sel R: Sel pengawal. Perbezaan: Sel pengawal R mempunyai kloroplas (dan dinding sel tidak sekata), manakala sel epidermis tidak mempunyai kloroplas.",
        },
        marks: 3,
      },
      {
        label: "(c) [3m]",
        prompt: {
          en: "Explain the effect on the photosynthesis rate of the plant in Diagram 5.2 if the air conditioner (16°C) is used throughout the day.",
          ms: "Terangkan kesan kepada kadar fotosintesis tumbuhan tersebut jika pendingin hawa (16°C) digunakan sepanjang hari.",
        },
        answer: {
          en: "Low temperature (16°C) reduces the kinetic energy of photosynthetic enzymes and substrates; fewer enzyme-substrate complexes form per unit time, slowing light-independent reactions and decreasing the rate of photosynthesis.",
          ms: "Suhu rendah (16°C) mengurangkan tenaga kinetik enzim fotosintesis dan substrat; kurang kompleks enzim-substrat terbentuk menyebabkan kadar fotosintesis menurun.",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "bio-2024-k2-q6",
    section: "A",
    questionNumber: 6,
    totalMarks: 8,
    stem: {
      en: "Diagram 6.1 shows flower petals open at 12.30 p.m. and closed at 7.00 p.m.; 6.2 shows an agar block experiment on coleoptiles; 6.3 shows auxin concentration effects on shoot and root.",
      ms: "Rajah 6.1 menunjukkan gerak balas kelopak bunga terhadap cahaya; 6.2 eksperimen blok agar pada koleoptil; 6.3 graf kesan kepekatan hormon terhadap pucuk dan akar.",
    },
    parts: [
      {
        label: "(a)(i)-(ii) [3m]",
        prompt: {
          en: "State the type of response in 6.1 and explain how the flower petals respond at 12.30 p.m. the next day after being moved into a dark cupboard.",
          ms: "Nyatakan jenis gerak balas pada 6.1 dan terangkan bagaimana kelopak bunga bergerak balas pada jam 12.30 p.m. di dalam almari gelap.",
        },
        answer: {
          en: "Response: Nastic response / Photonasty. In a dark cupboard at 12.30 p.m., the petals remain closed because there is no light stimulus to trigger photonasty.",
          ms: "Gerak balas: Gerak balas nasti / Fotonasti. Kelopak bunga kekal kuncup/tertutup kerana ketiadaan rangsangan cahaya di dalam almari gelap.",
        },
        marks: 3,
      },
      {
        label: "(b)(i)-(ii) [2m]",
        prompt: {
          en: "Describe the growth observation after two days in Diagram 6.2 (agar block on left side) and state the hormone involved.",
          ms: "Terangkan pemerhatian pertumbuhan selepas dua hari dalam Rajah 6.2 dan nyatakan hormon yang terlibat.",
        },
        answer: {
          en: "Observation: The coleoptile grows and bends to the right (away from the side with the agar block). Hormone: Auxin.",
          ms: "Pemerhatian: Koleoptil tumbuh membengkok ke kanan (menjauhi sisi yang diletakkan blok agar). Hormon: Auksin.",
        },
        marks: 2,
      },
      {
        label: "(b)(iii) & (c) [3m]",
        prompt: {
          en: "Explain the effects of hormone concentration Z on shoot and root growth in Diagram 6.3, and state why cytokinin is added to tissue culture medium.",
          ms: "Terangkan kesan kepekatan hormon Z terhadap pemanjangan pucuk dan akar pada Rajah 6.3, serta nyatakan mengapa sitokinin ditambah dalam kultur tisu.",
        },
        answer: {
          en: "At concentration Z: auxin stimulates shoot elongation/growth while inhibiting root elongation/growth. Cytokinin in tissue culture: stimulates cell division (mitosis) and promotes shoot/bud formation.",
          ms: "Pada kepekatan Z: auksin merangsang pemanjangan pucuk tetapi merencatkan pemanjangan akar. Sitokinin dalam kultur tisu: merangsang pembahagian sel (mitosis) dan pembentukan pucuk.",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "bio-2024-k2-q7",
    section: "A",
    questionNumber: 7,
    totalMarks: 9,
    stem: {
      en: "Diagram 7 shows frog respiratory structures S (skin) and T (buccal cavity); (c) describes thalassemia symptoms; (d) advises asthma students to stay indoors during haze.",
      ms: "Rajah 7 menunjukkan struktur respirasi katak S dan T; (c) simptom talasemia; (d) nasihat kepada pelajar asma semasa jerebu.",
    },
    parts: [
      {
        label: "(a)-(b) [3m]",
        prompt: {
          en: "Name structures S and T, and give one adaptation of respiratory structure S.",
          ms: "Nyatakan nama bagi S dan T, serta berikan satu penyesuaian struktur respirasi S.",
        },
        answer: {
          en: "S: Skin; T: Buccal cavity (mouth cavity). Adaptation of S: Thin (one-cell thick epidermis), moist with mucus, and richly supplied with blood capillaries for rapid gas diffusion.",
          ms: "S: Kulit; T: Rongga mulut (bukofarinks). Penyesuaian S: Nipis, sentiasa lembap dan mempunyai banyak jaringan kapilari darah.",
        },
        marks: 3,
      },
      {
        label: "(c) [3m]",
        prompt: {
          en: "Based on transport of respiratory gases, explain why thalassemia patients (smaller red blood cells) tire easily, look pale, and feel fatigued.",
          ms: "Berdasarkan pengangkutan gas respirasi, terangkan mengapa penghidap talasemia mudah penat, muka pucat dan lesu.",
        },
        answer: {
          en: "Smaller, abnormal red blood cells carry less haemoglobin, reducing oxygen binding and transport to body cells; lower oxygen delivery reduces aerobic cellular respiration and ATP production, causing fatigue and pale appearance.",
          ms: "Sel darah merah yang kecil mengandungi kurang hemoglobin, mengurangkan pengangkutan oksigen ke sel badan; kurang respirasi sel dan tenaga ATP menyebabkan lesu, penat dan muka pucat.",
        },
        marks: 3,
      },
      {
        label: "(d) [3m]",
        prompt: {
          en: "Explain the benefits of advising students with asthma not to carry out outdoor co-curricular activities during haze.",
          ms: "Terangkan kebaikan nasihat agar pelajar asma tidak menjalankan aktiviti luar bilik darjah ketika jerebu.",
        },
        answer: {
          en: "Haze contains fine smoke/dust particles that irritate airways, causing bronchiole inflammation, smooth muscle constriction, and excessive mucus secretion; staying indoors minimises inhalation of triggers and prevents narrowed airways and shortness of breath.",
          ms: "Jerebu mengandungi zarah debu/asap yang merengsakan salur pernafasan dan menyebabkan bronkiol membengkak serta sempit dengan mukus; berada di dalam kelas mengurangkan penyedutan bahan pencemar dan mengelakkan sesak nafas.",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "bio-2024-k2-q8",
    section: "A",
    questionNumber: 8,
    totalMarks: 9,
    stem: {
      en: "Diagram 8.1 shows blood clotting (platelets & fibrin); 8.2 compares thrombus and embolus; 8(c) discusses incompatible blood between twins; 8.3 shows coronary artery plaque.",
      ms: "Rajah 8.1 mekanisme pembekuan darah; 8.2 trombus dan embolus; 8(c) ketidakserasian darah kembar; 8.3 plak arteri koronari.",
    },
    parts: [
      {
        label: "(a) [3m]",
        prompt: {
          en: "Describe the roles of platelets and fibrin in the blood clotting mechanism in Diagram 8.1.",
          ms: "Huraikan peranan platlet dan fibrin dalam mekanisme pembekuan darah pada Rajah 8.1.",
        },
        answer: {
          en: "Clumped platelets release thrombokinase which (with Ca²⁺ and vitamin K) converts prothrombin to thrombin; thrombin converts soluble fibrinogen into insoluble fibrin threads that form a mesh trapping red blood cells to seal the wound.",
          ms: "Platlet bergumpal dan membebaskan trombokinase yang menukarkan protrombin kepada trombin; trombin menukarkan fibrinogen terlarut kepada bebenang fibrin tak terlarut untuk memerangkap sel darah merah dan menutup luka.",
        },
        marks: 3,
      },
      {
        label: "(b) [1m]",
        prompt: {
          en: "Give one difference between a thrombus and an embolus.",
          ms: "Berikan satu perbezaan antara trombus dengan embolus.",
        },
        answer: {
          en: "A thrombus is a stationary blood clot attached to the blood vessel wall, whereas an embolus is a blood clot that breaks loose and travels in the bloodstream.",
          ms: "Trombus ialah darah beku yang melekat/pegun pada dinding salur darah, manakala embolus ialah darah beku yang tercabut dan bergerak dalam aliran darah.",
        },
        marks: 1,
      },
      {
        label: "(c) [3m]",
        prompt: {
          en: "A man with type O blood needs blood, and his twin's blood group is incompatible. Explain why.",
          ms: "Lelaki berdarah O memerlukan darah tetapi kumpulan darah kembarnya tidak serasi. Terangkan mengapa.",
        },
        answer: {
          en: "They are fraternal (non-identical) twins from two different zygotes, so the twin can inherit a different ABO blood group (A, B, or AB); type O recipient plasma has both anti-A and anti-B antibodies that would agglutinate donor red blood cells carrying antigen A or B.",
          ms: "Mereka ialah kembar tak seiras daripada dua zigot berbeza dan boleh mempunyai kumpulan darah berlainan (A, B atau AB); plasma darah O mengandungi antibodi anti-A dan anti-B yang akan mengaglutinatkan sel darah merah penderma.",
        },
        marks: 3,
      },
      {
        label: "(d) [2m]",
        prompt: {
          en: "Suggest two healthy lifestyles to prevent the coronary artery plaque situation in Diagram 8.3 from getting worse.",
          ms: "Cadangkan dua amalan gaya hidup sihat bagi mengelakkan keadaan plak arteri koronari dalam Rajah 8.3 menjadi semakin teruk.",
        },
        answer: {
          en: "Practise a balanced diet low in saturated fats and cholesterol (high in fibre/vegetables), exercise regularly, and avoid smoking.",
          ms: "Mengamalkan diet seimbang rendah lemak tepu dan kolesterol, bersenam secara kerap serta tidak merokok.",
        },
        marks: 2,
      },
    ],
  },
  {
    id: "bio-2024-k2-q9",
    section: "B",
    questionNumber: 9,
    totalMarks: 20,
    stem: {
      en: "Diagram 9.1 shows vertebrae Q (cervical) and R (lumbar); 9.2 shows an athlete progressing from lifting 5.0 kg to 20.0 kg; 9.3 shows bone diseases S (osteoporosis) and T (rickets).",
      ms: "Rajah 9.1 menunjukkan vertebra Q dan R; 9.2 atlet mengangkat dumbel 5.0 kg ke 20.0 kg; 9.3 penyakit sistem otot rangka S dan T.",
    },
    parts: [
      {
        label: "(a)(i)-(ii) [6m]",
        prompt: {
          en: "State functions of the human skeletal system and state observable structural differences between vertebrae Q and R.",
          ms: "Nyatakan fungsi sistem rangka manusia dan nyatakan perbezaan ciri yang diperhatikan bagi vertebra Q dan vertebra R.",
        },
        answer: {
          en: "Functions: Supports body weight/shape, protects internal organs, provides muscle attachment for movement, produces blood cells in bone marrow, stores minerals. Differences: Q (cervical) has a smaller centrum, transverse foramina in transverse processes, and a short/bifid spinous process; R (lumbar) has a large thick centrum, no transverse foramina, and a short broad blunt spinous process.",
          ms: "Fungsi: Menyokong badan, melindungi organ dalaman, membolehkan pergerakan, menghasilkan sel darah. Perbezaan: Q (serviks) mempunyai sentrum kecil, foramen melintang dan cuaran spina pendek/bercabang; R (lumbar) mempunyai sentrum besar/tebal tanpa foramen melintang dan cuaran spina pendek lebar.",
        },
        marks: 6,
      },
      {
        label: "(b)(i)-(ii) [8m]",
        prompt: {
          en: "Explain how increased biceps size and mitochondria number enable lifting 20.0 kg, and how a serious biceps injury interferes with arm movement.",
          ms: "Terangkan bagaimana perubahan saiz biseps dan bilangan mitokondria membolehkan atlet mengangkat 20.0 kg, serta bagaimana kecederaan biseps mengganggu pergerakan lengan.",
        },
        answer: {
          en: "Larger biceps contain more muscle fibres/myofibrils (actin and myosin), generating greater pulling force on the radius; more mitochondria carry out faster aerobic respiration to supply abundant ATP needed for strong, sustained contractions. If injured, damaged biceps cannot contract effectively to pull the radius, disrupting antagonistic action with the triceps and preventing flexion of the forearm at the elbow joint.",
          ms: "Saiz biseps besar mempunyai lebih banyak gentian otot untuk menghasilkan daya tarikan lebih kuat; lebih banyak mitokondria menjana lebih banyak ATP melalui respirasi aerob. Jika cedera, otot biseps gagal mengecut dengan berkesan untuk membengkokkan lengan di sendi siku.",
        },
        marks: 8,
      },
      {
        label: "(c) [6m]",
        prompt: {
          en: "Compare and contrast Disease S (suffered by elderly women) and Disease T (occurs in children) in Diagram 9.3.",
          ms: "Banding bezakan antara penyakit S (wanita lanjut usia) dengan penyakit T (kanak-kanak) dalam Rajah 9.3.",
        },
        answer: {
          en: "Similarity: Both are skeletal bone disorders involving calcium/vitamin D deficiency that weaken bones. Differences: S is osteoporosis occurring in elderly women (due to low oestrogen after menopause), making bones porous, low in bone mass, and brittle/easily fractured. T is rickets occurring in growing children (due to vitamin D/calcium/phosphorus deficiency), causing soft, weak, bowed/curved leg bones.",
          ms: "Persamaan: Kedua-duanya ialah penyakit tulang akibat kekurangan kalsium/vitamin D yang melemahkan tulang. Perbezaan: S ialah osteoporosis pada wanita tua (kurang hormon estrogen) menjadikan tulang berliang dan rapuh; T ialah riket pada kanak-kanak menyebabkan tulang lembut dan kaki membengkok.",
        },
        marks: 6,
      },
    ],
  },
  {
    id: "bio-2024-k2-q10",
    section: "B",
    questionNumber: 10,
    totalMarks: 20,
    stem: {
      en: "Diagram 10.1 shows organisms in a tropical rainforest; Diagram 10.2 compares lotus population distribution in Pond X (shaded) and Pond Y (open sunlight with livestock).",
      ms: "Rajah 10.1 menunjukkan organisma dalam ekosistem hutan hujan tropika; Rajah 10.2 membandingkan taburan populasi teratai di Kolam X dan Kolam Y.",
    },
    parts: [
      {
        label: "(a)(i)-(ii) [6m]",
        prompt: {
          en: "Explain the meaning of community and construct a food web with at least two food chains (including one 4-trophic-level chain) from Diagram 10.1.",
          ms: "Terangkan maksud komuniti dan bina satu siratan makanan (sekurang-kurangnya dua rantai makanan dengan satu daripadanya empat aras trof) daripada Rajah 10.1.",
        },
        answer: {
          en: "Community: Populations of different species (plants, animals, microorganisms) living together and interacting in the same habitat. Food web example: Plants/Grass → Rabbit → Snake → Eagle (4 trophic levels) AND Plants/Grass → Deer → Tiger (3 trophic levels), with Rabbit/Deer also linked to Tiger/Eagle.",
          ms: "Komuniti: Pelbagai populasi organisma berlainan spesies yang hidup bersama dan saling berinteraksi dalam satu habitat. Siratan makanan: Tumbuhan/Rumput → Arnab → Ular → Helang (4 aras trof) dan Tumbuhan/Rumput → Rusa → Harimau.",
        },
        marks: 6,
      },
      {
        label: "(a)(iii) [4m]",
        prompt: {
          en: "Draw and label one 4-trophic-level energy pyramid based on the food chain constructed in 10(a)(ii).",
          ms: "Lukis dan labelkan satu piramid tenaga empat aras trof berdasarkan rantai makanan dalam 10(a)(ii).",
        },
        answer: {
          en: "Draw a pyramid widest at base narrowing to apex: Level 1 (Producer: Grass/Plants, 100%) → Level 2 (Primary consumer: Rabbit, 10%) → Level 3 (Secondary consumer: Snake, 1%) → Level 4 (Tertiary consumer: Eagle, 0.1%); ~90% energy is lost at each level via respiration, heat, and excretion.",
          ms: "Lukis piramid tenaga dari tapak lebar ke puncak: Pengeluar (Tumbuhan) → Pengguna primer (Arnab) → Pengguna sekunder (Ular) → Pengguna tertier (Helang); tenaga berkurang pada setiap aras trof kerana hilang sebagai haba/respirasi.",
        },
        marks: 4,
      },
      {
        label: "(b) [10m]",
        prompt: {
          en: "Compare and discuss the distribution of lotus population in Pond X and Pond Y based on temperature, light, and nutrient content.",
          ms: "Bandingkan dan bincangkan taburan populasi teratai di Kolam X dan Kolam Y berdasarkan faktor suhu, cahaya dan kandungan nutrien.",
        },
        answer: {
          en: "Lotus population in Pond Y is much higher than in Pond X. Light: Pond Y is unshaded and receives high sunlight intensity for maximum photosynthesis, whereas Pond X is shaded by big trees receiving low light. Temperature: Pond Y has a warmer, optimum water temperature supporting faster enzyme activity for growth, whereas shaded Pond X is cooler. Nutrient content: Pond Y receives rich nitrates/phosphates from nearby cattle/animal waste runoff supporting chlorophyll/protein synthesis and vegetative growth, whereas Pond X has fewer nutrients.",
          ms: "Populasi teratai di Kolam Y jauh lebih banyak berbanding Kolam X. Cahaya: Kolam Y terdedah kepada cahaya matahari terik untuk fotosintesis maksimum berbanding Kolam X yang dilitupi pokok besar. Suhu: Kolam Y lebih panas/optimum bagi aktiviti enzim pertumbuhan berbanding Kolam X yang teduh dan sejuk. Kandungan nutrien: Kolam Y kaya dengan nutrien (nitrat/fosfat daripada najis ternakan) yang menyokong pertumbuhan pesat teratai.",
        },
        marks: 10,
      },
    ],
  },
  {
    id: "bio-2024-k2-q11",
    section: "C",
    questionNumber: 11,
    totalMarks: 20,
    stem: {
      en: "Diagram 11.1 shows karyokinesis & cytokinesis; 11.2 shows human life cycle cell divisions L (meiosis) and M (mitosis); 11.3 shows pineapple tissue culture; 11.4 shows cancer factors.",
      ms: "Rajah 11.1 kariokinesis & sitokinesis; 11.2 pembahagian sel L dan M dalam kitar hidup manusia; 11.3 kultur tisu nanas; 11.4 faktor penyebab kanser.",
    },
    parts: [
      {
        label: "(a) [3m]",
        prompt: {
          en: "Define both stages of cell division in Diagram 11.1: karyokinesis and cytokinesis.",
          ms: "Definisikan kedua-dua peringkat pembahagian sel dalam Rajah 11.1: kariokinesis dan sitokinesis.",
        },
        answer: {
          en: "Karyokinesis is the division of the nucleus (genetic material/chromosomes) into two daughter nuclei; cytokinesis is the division of the cytoplasm following karyokinesis to form two separate daughter cells.",
          ms: "Kariokinesis ialah pembahagian nukleus membentuk dua nukleus anak; sitokinesis ialah pembahagian sitoplasma selepas kariokinesis untuk membentuk dua sel anak berasingan.",
        },
        marks: 3,
      },
      {
        label: "(b) [7m]",
        prompt: {
          en: "Describe the importance of cell division processes L and M in the human life cycle (Diagram 11.2).",
          ms: "Huraikan kepentingan proses pembahagian sel L dan M dalam kitar hidup manusia (Rajah 11.2).",
        },
        answer: {
          en: "Process L (Meiosis) occurs in testes/ovaries to produce haploid gametes (sperm and ovum, n = 23), halving chromosome number so fertilisation restores the diploid number (2n = 46) in the zygote across generations while generating genetic variation via crossing over and independent assortment. Process M (Mitosis) produces genetically identical diploid cells (2n = 46) for embryonic development, growth of the human body, and replacement/repair of damaged or dead tissues.",
          ms: "Proses L (Meiosis) menghasilkan gamet haploid (n = 23) supaya bilangan kromosom diploid (2n = 46) dikekalkan selepas persenyawaan serta mewujudkan variasi genetik. Proses M (Mitosis) menghasilkan sel diploid seiras untuk perkembangan embrio, pertumbuhan dan menggantikan sel rosak atau mati.",
        },
        marks: 7,
      },
      {
        label: "(c) [6m]",
        prompt: {
          en: "Discuss the advantages and disadvantages of the pineapple tissue culture technique in Diagram 11.3.",
          ms: "Bincangkan kebaikan dan keburukan teknik kultur tisu nanas yang dipilih oleh petani dalam Rajah 11.3.",
        },
        answer: {
          en: "Advantages: Rapidly produces thousands of genetically identical, disease-free young pineapple plants with desirable high-yield traits in a small space regardless of season. Disadvantages: High setup cost requiring sterile laboratory conditions and skilled personnel; uniform clones lack genetic variation, making the entire crop vulnerable to the same disease, pest, or environmental stress.",
          ms: "Kebaikan: Menghasilkan ribuan anak pokok nanas yang seragam, bebas penyakit dan berbaka baik dengan cepat dalam ruang kecil tanpa bergantung kepada musim. Keburukan: Kos permulaan tinggi dan memerlukan makmal steril; ketiadaan variasi genetik menyebabkan semua klon mudah dijangkiti penyakit atau perosak yang sama.",
        },
        marks: 6,
      },
      {
        label: "(d) [4m]",
        prompt: {
          en: "Suggest and explain preventive measures to reduce the risk of lung, skin, and colon cancer based on Diagram 11.4 (dietary and lifestyle factors).",
          ms: "Cadang dan terangkan langkah-langkah pencegahan untuk mengurangkan risiko kanser peparu, kulit dan kolon berdasarkan Rajah 11.4.",
        },
        answer: {
          en: "Lifestyle: Avoid smoking and secondhand smoke to prevent lung cancer (carcinogens like tar); apply sunscreen/protective clothing and avoid prolonged midday UV exposure to prevent skin cancer; exercise regularly. Dietary: Consume a high-fibre diet (fruits, vegetables, whole grains) and reduce processed, red, or charred meats and food preservatives to reduce colon cancer risk.",
          ms: "Gaya hidup: Elakkan merokok dan asap rokok untuk mencegah kanser peparu; guna krim pelindung suria dan kurangkan pendedahan sinaran UV berlebihan untuk mengelakkan kanser kulit; bersenam secara berkala. Pemakanan: Ambil makanan tinggi serat (sayur dan buah) serta kurangkan daging diproses/terbakar untuk mengurangkan risiko kanser kolon.",
        },
        marks: 4,
      },
    ],
  },
];

export function getBiology2024K2QuizItems(): QuizItem[] {
  return BIOLOGY_2024_K2_SECTIONS.map((sec) => ({
    id: `${sec.id}-typed`,
    type: "KBAT",
    inputMode: "typed",
    yearTag: `SPM 2024 K2 • Q${sec.questionNumber} [${sec.totalMarks}m]`,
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
