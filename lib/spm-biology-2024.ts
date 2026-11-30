import type { SpmQuestion } from "./spm-data";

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
