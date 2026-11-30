import type { QuizItem } from "@/components/spm-quiz-runner";

import type { SpmQuestion } from "./spm-data";
import type { Paper2SectionQuestion } from "./spm-physics-2024";

export const BIOLOGY_2021_K1_QUESTIONS: SpmQuestion[] = [
  {
    id: "bio-2021-k1-1",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q1",
    question: {
      en: "Diagram 1 shows a fish with directional arrows A (top), B (head), C (bottom), and D (tail). Which of the following directions A, B, C or D is anterior?",
      ms: "Rajah 1 menunjukkan satu organisma (ikan) dengan arah A (atas), B (kepala), C (bawah) dan D (ekor). Antara A, B, C dan D, arah yang manakah menunjukkan anterior?",
    },
    options: [
      { id: "a", text: { en: "A (Dorsal / top)", ms: "A (Dorsal / atas)" }, correct: false },
      { id: "b", text: { en: "B (Head end)", ms: "B (Hujung kepala)" }, correct: true },
      { id: "c", text: { en: "C (Ventral / bottom)", ms: "C (Ventral / bawah)" }, correct: false },
      { id: "d", text: { en: "D (Posterior / tail)", ms: "D (Posterior / ekor)" }, correct: false },
    ],
    explanation: {
      en: "Anterior refers to the front/head region of an organism (direction B), while D is posterior, A is dorsal, and C is ventral.",
      ms: "Anterior merujuk kepada bahagian hadapan atau kepala organisma (arah B), manakala D ialah posterior, A dorsal dan C ventral.",
    },
  },
  {
    id: "bio-2021-k1-2",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q2",
    question: {
      en: "Mitochondrion is hydrolysed in component P. What is component P?",
      ms: "Mitokondria telah diuraikan di dalam komponen P. Apakah komponen P?",
    },
    options: [
      { id: "a", text: { en: "Rough endoplasmic reticulum", ms: "Jalinan endoplasma kasar" }, correct: false },
      { id: "b", text: { en: "Golgi apparatus", ms: "Jasad Golgi" }, correct: false },
      { id: "c", text: { en: "Lysosome", ms: "Lisosom" }, correct: true },
      { id: "d", text: { en: "Ribosome", ms: "Ribosom" }, correct: false },
    ],
    explanation: {
      en: "Lysosomes contain hydrolytic enzymes (lysozyme) that digest damaged or worn-out organelles such as old mitochondria (autophagy).",
      ms: "Lisosom mengandungi enzim hidrolitik yang mencernakan organel yang rosak atau usang seperti mitokondria.",
    },
  },
  {
    id: "bio-2021-k1-3",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q3",
    question: {
      en: "Structure K is made up of several types of tissues which carry out a specific function. Which of the following diagrams represents structure K?",
      ms: "Struktur K terdiri daripada beberapa jenis tisu yang menjalankan fungsi yang khusus. Antara yang berikut, yang manakah mewakili struktur K?",
    },
    options: [
      { id: "a", text: { en: "A (Blood cells / connective tissue)", ms: "A (Sel darah / tisu penghubung)" }, correct: false },
      { id: "b", text: { en: "B (Neurone / nerve tissue)", ms: "B (Neuron / tisu saraf)" }, correct: false },
      { id: "c", text: { en: "C (Ciliated epithelial tissue)", ms: "C (Tisu epitelium bersilium)" }, correct: false },
      { id: "d", text: { en: "D (Skin — organ made of epithelial, connective, muscle and nerve tissues)", ms: "D (Kulit — organ terdiri daripada pelbagai jenis tisu)" }, correct: true },
    ],
    explanation: {
      en: "Structure K describes an organ. Skin (D) is an organ composed of multiple tissues (epithelial, connective, nerve, and smooth muscle tissues).",
      ms: "Struktur K ialah organ. Kulit (D) merupakan organ yang terbina daripada beberapa jenis tisu yang bekerjasama.",
    },
  },
  {
    id: "bio-2021-k1-4",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q4",
    question: {
      en: "Diagram 2 shows an experiment to investigate the effect of solution Z on fresh chicken red blood cells. Which of the following is the correct match?",
      ms: "Rajah 2 menunjukkan satu eksperimen untuk mengkaji kesan larutan Z ke atas sel darah merah ayam segar. Antara yang berikut, padanan manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "0.15 M sodium chloride solution | Crenated red blood cells", ms: "Larutan natrium klorida 0.15 M | Sel darah merah mengalami krenasi" }, correct: false },
      { id: "b", text: { en: "Distilled water | Crenated red blood cells", ms: "Air suling | Sel darah merah mengalami krenasi" }, correct: false },
      { id: "c", text: { en: "0.15 M sodium chloride solution | Haemolysed/burst red blood cells", ms: "Larutan natrium klorida 0.15 M | Sel darah merah pecah (hemolisis)" }, correct: false },
      { id: "d", text: { en: "Distilled water | Haemolysed/burst red blood cells", ms: "Air suling | Sel darah merah pecah (hemolisis)" }, correct: true },
    ],
    explanation: {
      en: "Distilled water is hypotonic to red blood cells; water enters by osmosis, causing the cells to swell and burst (haemolysis).",
      ms: "Air suling bersifat hipotonik terhadap sel darah merah; air meresap masuk secara osmosis menyebabkan sel membengkak dan pecah (hemolisis).",
    },
  },
  {
    id: "bio-2021-k1-5",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q5",
    question: {
      en: "Diagram 3 shows 1 glycerol + 3 fatty acids forming substance Y + 3H₂O via process X. What are process X and substance Y?",
      ms: "Rajah 3 menunjukkan 1 gliserol + 3 asid lemak membentuk bahan Y + 3H₂O melalui proses X. Apakah proses X dan bahan Y?",
    },
    options: [
      { id: "a", text: { en: "Condensation | Triglyceride", ms: "Kondensasi | Trigliserida" }, correct: true },
      { id: "b", text: { en: "Hydrolysis | Phospholipid", ms: "Hidrolisis | Fosfolipid" }, correct: false },
      { id: "c", text: { en: "Condensation | Phospholipid", ms: "Kondensasi | Fosfolipid" }, correct: false },
      { id: "d", text: { en: "Hydrolysis | Triglyceride", ms: "Hidrolisis | Trigliserida" }, correct: false },
    ],
    explanation: {
      en: "One glycerol molecule combines with three fatty acid molecules through condensation (releasing 3 water molecules) to form a triglyceride.",
      ms: "Satu molekul gliserol bergabung dengan tiga molekul asid lemak melalui proses kondensasi menghasilkan trigliserida dan 3 molekul air.",
    },
  },
  {
    id: "bio-2021-k1-6",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q6",
    question: {
      en: "Which of the following matches is correct for DNA and RNA?",
      ms: "Antara yang berikut, padanan manakah yang betul bagi DNA dan RNA?",
    },
    options: [
      { id: "a", text: { en: "DNA: Contains ribose sugar | RNA: Contains deoxyribose sugar", ms: "DNA: Mengandungi gula ribosa | RNA: Mengandungi gula deoksiribosa" }, correct: false },
      { id: "b", text: { en: "DNA: Adenine pairs with thymine | RNA: Adenine pairs with uracil", ms: "DNA: Adenina berpasangan dengan timina | RNA: Adenina berpasangan dengan urasil" }, correct: true },
      { id: "c", text: { en: "DNA: Single polynucleotide chain | RNA: Two polynucleotide chains", ms: "DNA: Rantai polinukleotida tunggal | RNA: Dua rantai polinukleotida" }, correct: false },
      { id: "d", text: { en: "DNA: Shorter polymer | RNA: Longer polymer", ms: "DNA: Polimer lebih pendek | RNA: Polimer lebih panjang" }, correct: false },
    ],
    explanation: {
      en: "In DNA, adenine (A) pairs with thymine (T); in RNA, thymine is absent and adenine pairs with uracil (U).",
      ms: "Dalam DNA, adenina berpasangan dengan timina; dalam RNA, timina digantikan dengan urasil.",
    },
  },
  {
    id: "bio-2021-k1-7",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q7",
    question: {
      en: "Which of the following pairs of enzymes is used in the production of bio detergent?",
      ms: "Antara yang berikut, pasangan enzim manakah digunakan dalam penghasilan bio detergen?",
    },
    options: [
      { id: "a", text: { en: "Lipase and trypsin", ms: "Lipase dan tripsin" }, correct: false },
      { id: "b", text: { en: "Amylase and lipase", ms: "Amilase dan lipase" }, correct: true },
      { id: "c", text: { en: "Amylase and lactase", ms: "Amilase dan laktase" }, correct: false },
      { id: "d", text: { en: "Protease and pectinase", ms: "Protease dan pektinase" }, correct: false },
    ],
    explanation: {
      en: "Bio-detergents use protease, amylase, and lipase to remove protein, starch, and oil/grease stains respectively.",
      ms: "Bio detergen menggunakan enzim seperti amilase (menanggalkan kotoran kanji) dan lipase (menanggalkan kotoran minyak/lemak).",
    },
  },
  {
    id: "bio-2021-k1-8",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q8",
    question: {
      en: "Which of the following will happen during anaphase in cell division?",
      ms: "Antara yang berikut, yang manakah akan berlaku semasa anafasa dalam pembahagian sel?",
    },
    options: [
      { id: "a", text: { en: "Chromatin thicken and shorten", ms: "Kromatin menebal dan memendek" }, correct: false },
      { id: "b", text: { en: "Bivalents are arranged on the equatorial plane", ms: "Bivalen tersusun di satah khatulistiwa" }, correct: false },
      { id: "c", text: { en: "Chromosomes are relocated in the nucleus", ms: "Kromosom berada dalam nukleus semula" }, correct: false },
      { id: "d", text: { en: "Sister chromatids separate at centromere", ms: "Kromatid kembar berpisah pada sentromer" }, correct: true },
    ],
    explanation: {
      en: "During anaphase (mitosis) and anaphase II (meiosis), the centromeres divide and sister chromatids separate and move to opposite poles.",
      ms: "Semasa anafasa, sentromer membahagi dan kromatid kembar berpisah lalu ditarik ke kutub bertentangan.",
    },
  },
  {
    id: "bio-2021-k1-9",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q9",
    question: {
      en: "Diagram 4 shows a root tip cell S increasing markedly in length from Before to After. What is the process?",
      ms: "Rajah 4 menunjukkan proses yang berlaku pada sel S di hujung akar menjadi lebih panjang. Apakah proses tersebut?",
    },
    options: [
      { id: "a", text: { en: "Mitosis", ms: "Mitosis" }, correct: false },
      { id: "b", text: { en: "Meiosis", ms: "Meiosis" }, correct: false },
      { id: "c", text: { en: "Cell elongation", ms: "Pemanjangan sel" }, correct: true },
      { id: "d", text: { en: "Cell regeneration", ms: "Penjanaan semula sel" }, correct: false },
    ],
    explanation: {
      en: "In the zone of cell elongation, plant cells absorb water by osmosis into vacuoles, expanding and lengthening the cell.",
      ms: "Di zon pemanjangan sel, sel tumbuhan menyerap air secara osmosis ke dalam vakuol menyebabkan sel memanjang.",
    },
  },
  {
    id: "bio-2021-k1-10",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q10",
    question: {
      en: "Diagram 5 shows glucose undergoing glycolysis to form S, which enters a mitochondrion with T to produce carbon dioxide + water + ATP. What are S and T?",
      ms: "Rajah 5 menunjukkan glukosa menjalani glikolisis menghasilkan S, lalu memasuki mitokondrion bersama T untuk menghasilkan karbon dioksida + air + ATP. Apakah S dan T?",
    },
    options: [
      { id: "a", text: { en: "Pyruvate | Oxygen", ms: "Piruvat | Oksigen" }, correct: true },
      { id: "b", text: { en: "Maltose | Oxygen", ms: "Maltosa | Oksigen" }, correct: false },
      { id: "c", text: { en: "Pyruvate | Lactic acid", ms: "Piruvat | Asid laktik" }, correct: false },
      { id: "d", text: { en: "Maltose | Lactic acid", ms: "Maltosa | Asid laktik" }, correct: false },
    ],
    explanation: {
      en: "Glycolysis breaks down glucose into pyruvate (S) in the cytoplasm; pyruvate is then completely oxidised in the mitochondrion in the presence of oxygen (T).",
      ms: "Glikolisis menguraikan glukosa kepada piruvat (S), yang kemudiannya dioksidakan lengkap dalam mitokondrion dengan kehadiran oksigen (T).",
    },
  },
  {
    id: "bio-2021-k1-11",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q11",
    question: {
      en: "Cell P produces 2 898 kJ of energy while Cell Q produces 150 kJ of energy after respiration. Which takes place in Cell P and Cell Q?",
      ms: "Sel P menghasilkan 2 898 kJ tenaga manakala Sel Q menghasilkan 150 kJ tenaga selepas respirasi. Yang manakah berlaku di dalam Sel P dan Sel Q?",
    },
    options: [
      { id: "a", text: { en: "Cell P: Does not produce water | Cell Q: Produces water", ms: "Sel P: Tidak menghasilkan air | Sel Q: Menghasilkan air" }, correct: false },
      { id: "b", text: { en: "Cell P: Occurs in cytoplasm | Cell Q: Occurs in mitochondria", ms: "Sel P: Berlaku dalam sitoplasma | Sel Q: Berlaku dalam mitokondria" }, correct: false },
      { id: "c", text: { en: "Cell P: Produces lactic acid | Cell Q: Does not produce lactic acid", ms: "Sel P: Menghasilkan asid laktik | Sel Q: Tidak menghasilkan asid laktik" }, correct: false },
      { id: "d", text: { en: "Cell P: Complete oxidation of glucose | Cell Q: Incomplete oxidation of glucose", ms: "Sel P: Pengoksidaan glukosa yang lengkap | Sel Q: Pengoksidaan glukosa yang tidak lengkap" }, correct: true },
    ],
    explanation: {
      en: "2 898 kJ comes from aerobic respiration (complete oxidation of glucose); 150 kJ comes from lactic acid fermentation (incomplete oxidation of glucose).",
      ms: "2 898 kJ terhasil melalui respirasi aerob (pengoksidaan glukosa lengkap), manakala 150 kJ terhasil melalui fermentasi asid laktik (pengoksidaan tidak lengkap).",
    },
  },
  {
    id: "bio-2021-k1-12",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q12",
    question: {
      en: "Diagram 6 shows the gill filament and lamella X of an aquatic organism (fish). What is the characteristic of X that enables efficient exchange of respiratory gases?",
      ms: "Rajah 6 menunjukkan struktur respirasi (insang) suatu organisma akuatik dengan bahagian X. Apakah ciri X yang membolehkan pertukaran gas respirasi yang cekap?",
    },
    options: [
      { id: "a", text: { en: "Small surface area", ms: "Luas permukaan yang kecil" }, correct: false },
      { id: "b", text: { en: "Rough and layered surface", ms: "Permukaan kasar dan berlapis-lapis" }, correct: false },
      { id: "c", text: { en: "Moist and thick surface", ms: "Permukaan yang lembap dan tebal" }, correct: false },
      { id: "d", text: { en: "Numerous blood capillaries", ms: "Kapilari darah yang banyak" }, correct: true },
    ],
    explanation: {
      en: "Gill lamellae (X) have a rich network of blood capillaries, thin epithelium, and large surface area for efficient countercurrent gas exchange.",
      ms: "Lamela insang (X) mempunyai jaringan kapilari darah yang banyak dan dinding nipis untuk pertukaran gas respirasi yang cekap.",
    },
  },
  {
    id: "bio-2021-k1-13",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q13",
    question: {
      en: "Diagram 7 shows respiratory structures of Organism P (human lungs) and Organism Q (insect tracheae). What adaptation characteristics increase the total surface area of respiration for P and Q?",
      ms: "Rajah 7 menunjukkan struktur respirasi Organisma P (peparu) dan Organisma Q (sistem trakea serangga). Apakah ciri penyesuaian yang menambah jumlah luas permukaan respirasi bagi P dan Q?",
    },
    options: [
      { id: "a", text: { en: "P: Moist surface | Q: Thin tracheole wall", ms: "P: Permukaan yang lembap | Q: Dinding trakeol yang nipis" }, correct: false },
      { id: "b", text: { en: "P: Large number of alveoli | Q: Large number of filaments", ms: "P: Bilangan alveolus yang banyak | Q: Bilangan filamen yang banyak" }, correct: false },
      { id: "c", text: { en: "P: Large number of alveoli | Q: Large number of tracheoles", ms: "P: Bilangan alveolus yang banyak | Q: Bilangan trakeol yang banyak" }, correct: true },
      { id: "d", text: { en: "P: Thin alveolus wall | Q: Large network of blood capillaries", ms: "P: Dinding alveolus yang nipis | Q: Jaringan kapilari darah yang banyak" }, correct: false },
    ],
    explanation: {
      en: "Humans have millions of alveoli (P) and insects have numerous fine branching tracheoles (Q) to maximise total surface area for gas diffusion.",
      ms: "Bilangan alveolus yang banyak (P) dan bilangan trakeol yang banyak (Q) memaksimumkan jumlah luas permukaan bagi pertukaran gas.",
    },
  },
  {
    id: "bio-2021-k1-14",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q14",
    question: {
      en: "In a DCPIP test, 1.0 ml of 0.1% ascorbic acid decolourises 1 ml DCPIP solution, while 2.5 ml of lime juice is needed to decolourise 1 ml DCPIP. What is the concentration of ascorbic acid in the lime juice?",
      ms: "Dalam eksperimen DCPIP, 1.0 ml asid askorbik 0.1% atau 2.5 ml jus limau diperlukan untuk melunturkan 1 ml larutan DCPIP. Apakah kepekatan asid askorbik dalam jus limau?",
    },
    options: [
      { id: "a", text: { en: "0.04 mg ml⁻¹", ms: "0.04 mg ml⁻¹" }, correct: false },
      { id: "b", text: { en: "0.25 mg ml⁻¹", ms: "0.25 mg ml⁻¹" }, correct: false },
      { id: "c", text: { en: "0.40 mg ml⁻¹", ms: "0.40 mg ml⁻¹" }, correct: true },
      { id: "d", text: { en: "2.50 mg ml⁻¹", ms: "2.50 mg ml⁻¹" }, correct: false },
    ],
    explanation: {
      en: "0.1% ascorbic acid = 1.0 mg ml⁻¹. Concentration = (1.0 / 2.5) × 1.0 mg ml⁻¹ = 0.40 mg ml⁻¹.",
      ms: "0.1% asid askorbik = 1.0 mg ml⁻¹. Kepekatan = (1.0 / 2.5) × 1.0 = 0.40 mg ml⁻¹.",
    },
  },
  {
    id: "bio-2021-k1-15",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q15",
    question: {
      en: "Diagram 8 shows a health infographic on Type 2 Diabetes and its complications (stroke, blindness, heart attack, kidney failure). What is the best action to reduce complications of the disease in a short period of time?",
      ms: "Rajah 8 menunjukkan infografik Diabetes Jenis 2 serta akibatnya (strok, buta, serangan jantung, kegagalan buah pinggang). Apakah tindakan terbaik untuk mengurangkan komplikasi dalam jangka masa yang pendek?",
    },
    options: [
      { id: "a", text: { en: "Insulin injection", ms: "Suntikan insulin" }, correct: true },
      { id: "b", text: { en: "Healthy diet", ms: "Pemakanan sihat" }, correct: false },
      { id: "c", text: { en: "Pancreas transplant", ms: "Pemindahan pankreas" }, correct: false },
      { id: "d", text: { en: "Exercise regularly", ms: "Bersenam dengan kerap" }, correct: false },
    ],
    explanation: {
      en: "While diet and regular exercise manage diabetes over the long term, insulin injection rapidly lowers elevated blood glucose in a short period of time to prevent acute complications.",
      ms: "Suntikan insulin bertindak pantas menurunkan aras glukosa darah dalam jangka masa pendek berbanding amalan pemakanan atau senaman jangka panjang.",
    },
  },
  {
    id: "bio-2021-k1-16",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q16",
    question: {
      en: "Diagram 9 shows organ R (spleen) in the human lymphatic system. Organ R is swollen. What is the effect to the individual?",
      ms: "Rajah 9 menunjukkan organ R (limpa) dalam sistem limfa manusia. Organ R telah mengalami pembengkakan. Apakah kesan ke atas individu tersebut?",
    },
    options: [
      { id: "a", text: { en: "Blood clotting mechanism becomes more active", ms: "Mekanisme pembekuan darah menjadi lebih aktif" }, correct: false },
      { id: "b", text: { en: "High risk infection towards diseases", ms: "Risiko jangkitan tinggi terhadap penyakit" }, correct: true },
      { id: "c", text: { en: "Increases the number of white blood cells", ms: "Meningkatkan bilangan sel darah putih" }, correct: false },
      { id: "d", text: { en: "Causes oedema", ms: "Menyebabkan edema" }, correct: false },
    ],
    explanation: {
      en: "The spleen (organ R) filters pathogens and houses lymphocytes/macrophages; when swollen and malfunctioning, immune defence weakens, increasing infection risk.",
      ms: "Limpa (organ R) berfungsi menghasilkan limfosit dan menyingkirkan patogen; apabila membengkak dan terjejas, risiko jangkitan penyakit meningkat.",
    },
  },
  {
    id: "bio-2021-k1-17",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q17",
    question: {
      en: "Diagram 10 shows antibody K binding to antigens on the surface of a bacterium, marking it to be engulfed by a phagocyte. What is the type of action of antibody K?",
      ms: "Rajah 10 menunjukkan antibodi K mengikat antigen pada bakteria untuk memudahkan fagosit menelannya. Apakah jenis tindakan antibodi K?",
    },
    options: [
      { id: "a", text: { en: "Opsonisation", ms: "Pengopsoninan" }, correct: true },
      { id: "b", text: { en: "Agglutination", ms: "Pengaglutinan" }, correct: false },
      { id: "c", text: { en: "Neutralisation", ms: "Peneutralan" }, correct: false },
      { id: "d", text: { en: "Precipitation", ms: "Pemendakan" }, correct: false },
    ],
    explanation: {
      en: "In opsonisation, antibodies coat antigens on bacteria as markers so phagocytes can easily recognise and engulf them.",
      ms: "Pengopsoninan ialah tindakan antibodi bergabung dengan antigen pada bakteria sebagai penanda supaya mudah difagositkan oleh fagosit.",
    },
  },
  {
    id: "bio-2021-k1-18",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q18",
    question: {
      en: "Diagram 11 shows two antibody graphs: Immunity P (artificial active / vaccine) and Immunity Q (artificial passive / antiserum). What is the importance of the second injection for both?",
      ms: "Rajah 11 menunjukkan graf Keimunan P (aktif buatan) dan Keimunan Q (pasif buatan). Apakah kepentingan suntikan kedua bagi kedua-dua jenis keimunan?",
    },
    options: [
      { id: "a", text: { en: "P: Stimulates immunity | Q: Activates memory cells", ms: "P: Merangsang keimunan | Q: Mengaktifkan sel memori" }, correct: false },
      { id: "b", text: { en: "P: Provides immediate protection | Q: Speeds up phagocytosis", ms: "P: Memberikan perlindungan serta-merta | Q: Mempercepatkan fagositosis" }, correct: false },
      { id: "c", text: { en: "P: Stimulates lymphocyte to produce more antibody | Q: Destroys antigen immediately", ms: "P: Merangsang limfosit hasilkan lebih banyak antibodi | Q: Memusnahkan antigen serta-merta" }, correct: false },
      { id: "d", text: { en: "P: Increases the concentration of antibody | Q: Maintains the concentration of antibody", ms: "P: Meningkatkan kepekatan antibodi | Q: Mengekalkan kepekatan antibodi" }, correct: true },
    ],
    explanation: {
      en: "In active immunity (P), the booster dose increases antibody concentration above the immunity level; in passive immunity (Q), a second antiserum dose maintains antibody concentration above the immunity level.",
      ms: "Bagi P, suntikan penggalak meningkatkan kepekatan antibodi melebihi aras keimunan; bagi Q, suntikan kedua mengekalkan kepekatan antibodi.",
    },
  },
  {
    id: "bio-2021-k1-19",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q19",
    question: {
      en: "During Activity S, cell respiration and blood CO₂ partial pressure increase; chemoreceptors detect a pH change and trigger Response T. Which match is correct for S and T?",
      ms: "Semasa Aktiviti S, respirasi sel dan tekanan separa CO₂ meningkat menyebabkan Gerak balas T. Padanan manakah yang betul bagi Aktiviti S dan Gerak balas T?",
    },
    options: [
      { id: "a", text: { en: "Fishing | Rate of heartbeat decreases", ms: "Memancing | Kadar denyutan jantung menurun" }, correct: false },
      { id: "b", text: { en: "Running in a marathon | Rate of ventilation increases", ms: "Berlari maraton | Kadar ventilasi meningkat" }, correct: true },
      { id: "c", text: { en: "Reading a book | Rate of breathing increases", ms: "Membaca buku | Kadar pernafasan meningkat" }, correct: false },
      { id: "d", text: { en: "Scuba diving | Rate of ventilation decreases", ms: "Menyelam di dasar laut | Kadar ventilasi menurun" }, correct: false },
    ],
    explanation: {
      en: "Vigorous exercise such as running a marathon increases CO₂ production, lowering blood pH and stimulating faster contraction of respiratory/cardiac muscles so ventilation rate increases.",
      ms: "Berlari maraton meningkatkan penghasilan CO₂, merendahkan pH darah dan meningkatkan kadar ventilasi untuk menyingkirkan CO₂ berlebihan.",
    },
  },
  {
    id: "bio-2021-k1-20",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q20",
    question: {
      en: "Diagram 12 shows a synapse: A (mitochondrion), B (synaptic vesicle), C (synaptic cleft), D (postsynaptic membrane). Which structure changes electrical signal into chemical signal?",
      ms: "Rajah 12 menunjukkan sinaps: A (mitokondrion), B (vesikel sinaps), C (celah sinaps), D (membran pascasinaps). Antara A, B, C dan D, yang manakah menukarkan isyarat elektrik kepada isyarat kimia?",
    },
    options: [
      { id: "a", text: { en: "A (Mitochondrion)", ms: "A (Mitokondrion)" }, correct: false },
      { id: "b", text: { en: "B (Synaptic vesicle)", ms: "B (Vesikel sinaps)" }, correct: true },
      { id: "c", text: { en: "C (Synaptic cleft)", ms: "C (Celah sinaps)" }, correct: false },
      { id: "d", text: { en: "D (Postsynaptic membrane)", ms: "D (Membran pascasinaps)" }, correct: false },
    ],
    explanation: {
      en: "When an electrical impulse arrives, synaptic vesicles (B) release chemical neurotransmitters into the synaptic cleft, converting the electrical signal into a chemical signal.",
      ms: "Vesikel sinaps (B) membebaskan neurotransmiter (isyarat kimia) ke dalam celah sinaps apabila impuls elektrik tiba di bonggol sinaps.",
    },
  },
  {
    id: "bio-2021-k1-21",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q21",
    question: {
      en: "Diagram 13 shows a human knee joint: A (tendon), B (ligament), C (synovial membrane/cavity), D (cartilage). Which of the following is tough and elastic?",
      ms: "Rajah 13 menunjukkan struktur sendi lutut: A (tendon), B (ligamen), C (membran sinovia), D (rawan). Antara A, B, C dan D, yang manakah kuat dan kenyal?",
    },
    options: [
      { id: "a", text: { en: "A (Tendon)", ms: "A (Tendon)" }, correct: false },
      { id: "b", text: { en: "B (Ligament)", ms: "B (Ligamen)" }, correct: true },
      { id: "c", text: { en: "C (Synovial membrane)", ms: "C (Membran sinovia)" }, correct: false },
      { id: "d", text: { en: "D (Cartilage)", ms: "D (Rawan)" }, correct: false },
    ],
    explanation: {
      en: "Ligament (B) connects bone to bone and is tough and elastic to hold the joint firmly while allowing movement.",
      ms: "Ligamen (B) menyambungkan tulang ke tulang serta bersifat kuat dan kenyal (berbeza dengan tendon yang kuat dan tidak kenyal).",
    },
  },
  {
    id: "bio-2021-k1-22",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q22",
    question: {
      en: "Symptoms of a disease: Urinates frequently, always thirsty, wound heals slowly, feels numbness in the soles of the feet. What is the disease?",
      ms: "Simptom penyakit: Kerap buang air kencing, sentiasa berasa haus, luka lambat sembuh, rasa kebas pada tapak kaki. Apakah penyakit tersebut?",
    },
    options: [
      { id: "a", text: { en: "Hypoglycaemia", ms: "Hipoglisemia" }, correct: false },
      { id: "b", text: { en: "Hyperthyroidism", ms: "Hipertiroidisme" }, correct: false },
      { id: "c", text: { en: "Diabetes mellitus", ms: "Diabetes melitus" }, correct: true },
      { id: "d", text: { en: "Diabetes insipidus", ms: "Diabetes insipidus" }, correct: false },
    ],
    explanation: {
      en: "Slow-healing wounds and numbness in the soles of the feet (neuropathy) together with polyuria and polydipsia are classic signs of diabetes mellitus.",
      ms: "Luka lambat sembuh dan kebas pada tapak kaki berserta kerap kencing dan haus ialah simptom khas diabetes melitus.",
    },
  },
  {
    id: "bio-2021-k1-23",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q23",
    question: {
      en: "A husband faces an infertility problem which is blocked sperm ducts. Which of the following is the best treatment to overcome the problem?",
      ms: "Seorang suami mengalami masalah kemandulan iaitu saluran duktus sperma tersumbat. Antara yang berikut, rawatan manakah yang terbaik bagi mengatasi masalah tersebut?",
    },
    options: [
      { id: "a", text: { en: "In vitro fertilisation (IVF)", ms: "Persenyawaan in vitro (IVF)" }, correct: false },
      { id: "b", text: { en: "Sperm bank", ms: "Bank sperma" }, correct: false },
      { id: "c", text: { en: "Hormonal therapy", ms: "Rawatan hormon" }, correct: false },
      { id: "d", text: { en: "Surgery", ms: "Pembedahan" }, correct: true },
    ],
    explanation: {
      en: "Physical blockage of the sperm ducts (vas deferens) or Fallopian tubes is directly treated by surgery to unblock the duct.",
      ms: "Saluran duktus sperma atau tiub Falopio yang tersumbat dirawat melalui pembedahan untuk membuka semula saluran tersebut.",
    },
  },
  {
    id: "bio-2021-k1-24",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q24",
    question: {
      en: "What is the structure that transports nutrients and oxygen from mother to foetus?",
      ms: "Apakah struktur yang mengangkut nutrien dan oksigen daripada ibu ke fetus?",
    },
    options: [
      { id: "a", text: { en: "Placenta", ms: "Plasenta" }, correct: false },
      { id: "b", text: { en: "Umbilical vein", ms: "Vena tali pusat" }, correct: true },
      { id: "c", text: { en: "Umbilical artery", ms: "Arteri tali pusat" }, correct: false },
    ],
    explanation: {
      en: "The umbilical vein carries blood rich in oxygen and nutrients from the placenta into the foetus (whereas the umbilical artery carries wastes and CO₂ away from the foetus).",
      ms: "Vena tali pusat mengangkut darah beroksigen dan nutrien dari plasenta ke fetus.",
    },
  },
  {
    id: "bio-2021-k1-25",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q25",
    question: {
      en: "Diagram 14 shows a cross-section of a eudicot stem with structure P (vascular cambium ring). What is the importance of structure P?",
      ms: "Rajah 14 menunjukkan keratan rentas batang eudikot dengan struktur P (kambium vaskular). Apakah kepentingan struktur P?",
    },
    options: [
      { id: "a", text: { en: "Provides mechanical support", ms: "Menyediakan sokongan mekanikal" }, correct: false },
      { id: "b", text: { en: "Transports more organic substances", ms: "Mengangkut lebih banyak bahan organik" }, correct: false },
      { id: "c", text: { en: "Increases the circumference of the stem", ms: "Menambah lilitan pada batang" }, correct: true },
      { id: "d", text: { en: "Determines the age of the tree by using annual rings", ms: "Menentukan umur pokok dengan menggunakan gelang tahunan" }, correct: false },
    ],
    explanation: {
      en: "The vascular cambium (P) undergoes secondary growth by dividing to form secondary xylem and secondary phloem, increasing stem diameter/circumference.",
      ms: "Kambium vaskular (P) menjalankan pertumbuhan sekunder membentuk xilem dan floem sekunder untuk menambah lilitan batang.",
    },
  },
  {
    id: "bio-2021-k1-26",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q26",
    question: {
      en: "Diagram 15 shows a cross-section of a leaf where Cell T contains an abundant number of Component V. Which represents T and V?",
      ms: "Rajah 15 menunjukkan keratan rentas daun dengan Sel T mengandungi banyak komponen V. Yang manakah mewakili T dan V?",
    },
    options: [
      { id: "a", text: { en: "Spongy mesophyll cell | Mitochondrion", ms: "Sel mesofil berspan | Mitokondrion" }, correct: false },
      { id: "b", text: { en: "Palisade mesophyll cell | Starch granule", ms: "Sel mesofil palisad | Granul kanji" }, correct: false },
      { id: "c", text: { en: "Spongy mesophyll cell | Lysosome", ms: "Sel mesofil berspan | Lisosom" }, correct: false },
      { id: "d", text: { en: "Palisade mesophyll cell | Chloroplast", ms: "Sel mesofil palisad | Kloroplas" }, correct: true },
    ],
    explanation: {
      en: "Palisade mesophyll cells (T) are packed just beneath the upper epidermis and contain abundant chloroplasts (V) for maximum light absorption.",
      ms: "Sel mesofil palisad (T) mempunyai kepadatan kloroplas (V) yang tinggi untuk memaksimumkan penyerapan cahaya bagi fotosintesis.",
    },
  },
  {
    id: "bio-2021-k1-27",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q27",
    question: {
      en: "Which of the following is correct about the light-dependent reaction of photosynthesis?",
      ms: "Antara yang berikut, yang manakah betul tentang tindak balas bersandarkan cahaya dalam fotosintesis?",
    },
    options: [
      { id: "a", text: { en: "Substrate: Carbon dioxide | Product: Glucose | Process: Reduction of CO₂", ms: "Substrat: Karbon dioksida | Hasil: Glukosa | Proses: Penurunan CO₂" }, correct: false },
      { id: "b", text: { en: "Substrate: Water | Product: Glucose | Process: Photolysis of water", ms: "Substrat: Air | Hasil: Glukosa | Proses: Fotolisis air" }, correct: false },
      { id: "c", text: { en: "Substrate: Carbon dioxide | Product: Oxygen | Process: Reduction of CO₂", ms: "Substrat: Karbon dioksida | Hasil: Oksigen | Proses: Penurunan CO₂" }, correct: false },
      { id: "d", text: { en: "Substrate: Water | Product: Oxygen | Process: Photolysis of water", ms: "Substrat: Air | Hasil: Oksigen | Proses: Fotolisis air" }, correct: true },
    ],
    explanation: {
      en: "During the light-dependent reaction in the thylakoid, light energy splits water (photolysis of water) into hydrogen ions, electrons, and oxygen gas.",
      ms: "Dalam tindak balas bersandarkan cahaya, air diuraikan melalui fotolisis air untuk membebaskan gas oksigen.",
    },
  },
  {
    id: "bio-2021-k1-28",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q28",
    question: {
      en: "Diagram 16 shows four seedlings exposed to light from the right: A (normal seedling), B (tip cut), C (black paper cap on tip), D (mica inserted on shaded left side). Which seedling responds towards light?",
      ms: "Rajah 16 menunjukkan empat anak benih terdedah kepada cahaya dari kanan: A (normal), B (hujung koleoptil dipotong), C (ditutup kertas hitam), D (kepingan mika di sebelah kiri/teduh). Anak benih manakah bergerak balas terhadap cahaya?",
    },
    options: [
      { id: "a", text: { en: "A (Normal seedling)", ms: "A (Anak benih normal)" }, correct: true },
      { id: "b", text: { en: "B (Tip cut)", ms: "B (Hujung koleoptil dipotong)" }, correct: false },
      { id: "c", text: { en: "C (Covered with black paper)", ms: "C (Ditutup kertas hitam)" }, correct: false },
      { id: "d", text: { en: "D (Mica on shaded side)", ms: "D (Mika pada bahagian teduh)" }, correct: false },
    ],
    explanation: {
      en: "Only normal seedling A allows auxin produced at the tip to diffuse down the shaded side, causing faster elongation there and bending towards light.",
      ms: "Hanya anak benih normal A membenarkan auksin meresap ke bahagian teduh lalu membengkok ke arah cahaya (D dihalang oleh mika di sebelah teduh).",
    },
  },
  {
    id: "bio-2021-k1-29",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q29",
    question: {
      en: "Diagram 17 shows a plant with leaves that become distorted and lobed. Which nutrient is needed to overcome this problem?",
      ms: "Rajah 17 menunjukkan kesan kekurangan nutrien di mana daun menjadi herot dan bercuping. Nutrien manakah diperlukan untuk mengatasi masalah tersebut?",
    },
    options: [
      { id: "a", text: { en: "Iron", ms: "Ferum" }, correct: false },
      { id: "b", text: { en: "Calcium", ms: "Kalsium" }, correct: true },
      { id: "c", text: { en: "Potassium", ms: "Kalium" }, correct: false },
      { id: "d", text: { en: "Magnesium", ms: "Magnesium" }, correct: false },
    ],
    explanation: {
      en: "Calcium deficiency causes stunted growth and distorted, lobed young leaves because calcium is essential for cell wall (middle lamella) formation.",
      ms: "Kekurangan kalsium menyebabkan pertumbuhan terbantut serta daun menjadi herot dan bercuping.",
    },
  },
  {
    id: "bio-2021-k1-30",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q30",
    question: {
      en: "Diagram 18 shows water droplets exuding from the margin of a leaf when surrounding air humidity is high. What is the process?",
      ms: "Rajah 18 menunjukkan titisan air di tepi daun apabila kelembapan udara persekitaran tinggi. Apakah proses tersebut?",
    },
    options: [
      { id: "a", text: { en: "Transpiration", ms: "Transpirasi" }, correct: false },
      { id: "b", text: { en: "Respiration", ms: "Respirasi" }, correct: false },
      { id: "c", text: { en: "Guttation", ms: "Gutasi" }, correct: true },
      { id: "d", text: { en: "Translocation", ms: "Translokasi" }, correct: false },
    ],
    explanation: {
      en: "Guttation is the secretion of water droplets through hydathodes at leaf edges due to high root pressure when humidity is high and transpiration is low.",
      ms: "Gutasi ialah perembesan titisan air melalui hidatod di hujung/tepi daun apabila tekanan akar tinggi dan kelembapan udara tinggi.",
    },
  },
  {
    id: "bio-2021-k1-31",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q31",
    question: {
      en: "Diagram 19 shows an anther producing pollen grains T (each with two nuclei). What processes are involved in the production of T?\nI. Mitosis\nII. Meiosis\nIII. Germination\nIV. Fertilisation",
      ms: "Rajah 19 menunjukkan anter menghasilkan butir debunga T (mengandungi dua nukleus). Apakah proses yang terlibat dalam penghasilan T?\nI. Mitosis\nII. Meiosis\nIII. Percambahan\nIV. Persenyawaan",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: true },
      { id: "b", text: { en: "I and III", ms: "I dan III" }, correct: false },
      { id: "c", text: { en: "II and IV", ms: "II dan IV" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Microspore mother cells undergo meiosis (II) to form haploid microspores; each microspore nucleus undergoes mitosis (I) to form tube and generative nuclei.",
      ms: "Sel induk mikrospora mengalami meiosis (II) membentuk mikrospora haploid, kemudian nukleusnya menjalani mitosis (I) menghasilkan nukleus tiub dan nukleus penjana.",
    },
  },
  {
    id: "bio-2021-k1-32",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q32",
    question: {
      en: "Plant R has a thick waxy cuticle layer on its stem and leaves and roots that grow widely. Which classification and habitat match plant R?",
      ms: "Tumbuhan R mempunyai lapisan kutikel berlilin yang tebal pada batang dan daun serta akar yang tumbuh meluas. Padanan pengelasan dan habitat manakah yang betul?",
    },
    options: [
      { id: "a", text: { en: "Halophyte | Mangrove forest", ms: "Halofit | Hutan paya bakau" }, correct: false },
      { id: "b", text: { en: "Xerophyte | Desert", ms: "Xerofit | Padang pasir" }, correct: true },
      { id: "c", text: { en: "Hydrophyte | Freshwater forest", ms: "Hidrofit | Hutan paya air tawar" }, correct: false },
      { id: "d", text: { en: "Mesophyte | Tropical rainforest", ms: "Mesofit | Hutan hujan tropika" }, correct: false },
    ],
    explanation: {
      en: "Xerophytes live in dry desert habitats and adapt with thick waxy cuticles to reduce water loss and widespread roots to absorb scarce water.",
      ms: "Xerofit hidup di habitat kering (padang pasir) dengan kutikel berlilin tebal untuk mengurangkan kehilangan air dan akar meluas.",
    },
  },
  {
    id: "bio-2021-k1-33",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q33",
    question: {
      en: "A homozygous plant with purple flower and inflated pod is crossed with a homozygous white flower, constricted pod plant. F₁ (all purple, inflated) is crossed with a homozygous recessive plant. What is the phenotypic ratio?",
      ms: "Tumbuhan homozigot berbunga ungu pod licin dikacukkan dengan homozigot bunga putih pod berkedut. Generasi F₁ dikacuk dengan tumbuhan homozigot resesif. Apakah nisbah fenotip bagi kacukan itu?",
    },
    options: [
      { id: "a", text: { en: "1:1", ms: "1:1" }, correct: false },
      { id: "b", text: { en: "3:1", ms: "3:1" }, correct: false },
      { id: "c", text: { en: "1:1:1:1", ms: "1:1:1:1" }, correct: true },
      { id: "d", text: { en: "9:3:3:1", ms: "9:3:3:1" }, correct: false },
    ],
    explanation: {
      en: "Crossing the dihybrid F₁ heterozygote (PpIi) with a homozygous recessive parent (ppii) is a test cross yielding 4 phenotypes in a 1:1:1:1 ratio.",
      ms: "Kacukan uji antara heterozigot dihibrid F₁ (PpIi) dengan homozigot resesif (ppii) menghasilkan nisbah fenotip 1:1:1:1.",
    },
  },
  {
    id: "bio-2021-k1-34",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q34",
    question: {
      en: "Diagram 20 shows Aedes aegypti biting a human hand. What is the disease transmitted by this vector?",
      ms: "Rajah 20 menunjukkan vektor Aedes aegypti menggigit tangan manusia. Apakah penyakit tersebut?",
    },
    options: [
      { id: "a", text: { en: "Elephantiasis", ms: "Untut" }, correct: false },
      { id: "b", text: { en: "Malaria", ms: "Malaria" }, correct: false },
      { id: "c", text: { en: "Dengue", ms: "Denggi" }, correct: true },
    ],
    explanation: {
      en: "Female Aedes aegypti mosquitoes transmit the dengue virus (causing dengue fever), whereas Anopheles transmits malaria and Culex transmits filariasis/elephantiasis.",
      ms: "Nyamuk Aedes aegypti betina ialah vektor bagi virus demam denggi.",
    },
  },
  {
    id: "bio-2021-k1-35",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q35",
    question: {
      en: "Diagram 21 shows a forest fire disaster. Which ex situ conservation measures ensure survival of the species?\nI. Breed in natural habitat\nII. Transfer organisms out from natural habitat\nIII. Carry out tissue culture technique\nIV. Replant plantlets in a botanical garden",
      ms: "Rajah 21 menunjukkan bencana kebakaran hutan. Apakah langkah pemuliharaan ex situ untuk kemandirian spesies?\nI. Membiak baka di habitat semula jadi\nII. Memindahkan spesies keluar dari habitat semula jadi\nIII. Menjalankan teknik kultur tisu\nIV. Menanam semula anak pokok di taman botani",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and III", ms: "I dan III" }, correct: false },
      { id: "c", text: { en: "II and IV", ms: "II dan IV" }, correct: true },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: false },
    ],
    explanation: {
      en: "Ex situ conservation protects endangered species outside their natural habitat (II) such as in zoos and botanical gardens (IV).",
      ms: "Pemuliharaan ex situ memindahkan spesies keluar dari habitat semula jadi yang terancam (II) ke taman botani atau zoo (IV).",
    },
  },
  {
    id: "bio-2021-k1-36",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q36",
    question: {
      en: "Diagram 22 shows a forest ecosystem being cleared by heavy machinery/bulldozers. What is the human activity shown?",
      ms: "Rajah 22 menunjukkan perubahan dalam satu ekosistem hutan yang ditebang secara besar-besaran. Apakah aktiviti manusia tersebut?",
    },
    options: [
      { id: "a", text: { en: "Thermal pollution", ms: "Pencemaran terma" }, correct: false },
      { id: "b", text: { en: "Deforestation", ms: "Penyahhutanan" }, correct: true },
      { id: "c", text: { en: "Eutrophication", ms: "Eutrofikasi" }, correct: false },
      { id: "d", text: { en: "Flash flood", ms: "Banjir kilat" }, correct: false },
    ],
    explanation: {
      en: "Massive clearing and logging of forest trees shown in Diagram 22 represents deforestation.",
      ms: "Penebangan pokok hutan secara besar-besaran seperti dalam Rajah 22 ialah penyahhutanan.",
    },
  },
  {
    id: "bio-2021-k1-37",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q37",
    question: {
      en: "Allele is one of the two alternative forms of a gene located at the same locus on homologous chromosomes. Which pair of alleles refers to a heterozygote?",
      ms: "Alel merupakan satu daripada dua bentuk alternatif gen pada lokus yang sama pada kromosom homolog. Antara berikut, yang manakah merujuk kepada heterozigot?",
    },
    options: [
      { id: "a", text: { en: "A (t and t)", ms: "A (t dan t)" }, correct: false },
      { id: "b", text: { en: "B (T and R)", ms: "B (T dan R)" }, correct: false },
      { id: "c", text: { en: "C (T and r)", ms: "C (T dan r)" }, correct: false },
      { id: "d", text: { en: "D (T and t)", ms: "D (T dan t)" }, correct: true },
    ],
    explanation: {
      en: "A heterozygote carries two different alleles of the same gene (one dominant T and one recessive t) at the same locus on homologous chromosomes.",
      ms: "Heterozigot mempunyai dua alel yang berbeza bagi gen yang sama (T dan t) pada lokus yang sama.",
    },
  },
  {
    id: "bio-2021-k1-38",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q38",
    question: {
      en: "Diagram 23 shows a bar chart of hair types (Straight vs Curly). What are the characteristics of this variation?\nI. Controlled by many pairs of alleles\nII. Has intermediate characteristics\nIII. Not influenced by environmental factor\nIV. Controlled by a gene",
      ms: "Rajah 23 menunjukkan carta palang jenis rambut (Lurus vs Kerinting). Apakah ciri-ciri variasi ini?\nI. Dikawal oleh banyak pasangan alel\nII. Terdapat ciri perantaraan\nIII. Tidak dipengaruhi faktor persekitaran\nIV. Dikawal oleh satu gen",
    },
    options: [
      { id: "a", text: { en: "I and II", ms: "I dan II" }, correct: false },
      { id: "b", text: { en: "I and III", ms: "I dan III" }, correct: false },
      { id: "c", text: { en: "II and IV", ms: "II dan IV" }, correct: false },
      { id: "d", text: { en: "III and IV", ms: "III dan IV" }, correct: true },
    ],
    explanation: {
      en: "Hair type (straight vs curly) is discontinuous variation: controlled by a single gene (IV) and not influenced by environmental factors (III).",
      ms: "Jenis rambut ialah variasi tak selanjar yang dikawal oleh satu gen tunggal (IV) dan tidak dipengaruhi oleh faktor persekitaran (III).",
    },
  },
  {
    id: "bio-2021-k1-39",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q39",
    question: {
      en: "Students used 5 quadrats (each 10 cm × 10 cm) to study Pleurococcus sp. coverage on tree bark, recording areas 65, 38, 43, 0, and 51 cm². What is the percentage coverage of Pleurococcus sp.?",
      ms: "Murid menggunakan 5 kuadrat (10 cm × 10 cm) mengkaji litupan Pleurococcus sp. dan memperoleh luas litupan 65, 38, 43, 0 dan 51 cm². Apakah peratus litupan Pleurococcus sp.?",
    },
    options: [
      { id: "a", text: { en: "0.39 %", ms: "0.39 %" }, correct: false },
      { id: "b", text: { en: "39.40 %", ms: "39.40 %" }, correct: true },
      { id: "c", text: { en: "49.25 %", ms: "49.25 %" }, correct: false },
      { id: "d", text: { en: "80.00 %", ms: "80.00 %" }, correct: false },
    ],
    explanation: {
      en: "Total area covered = 65 + 38 + 43 + 0 + 51 = 197 cm². Total area of 5 quadrats = 5 × 100 = 500 cm². Percentage coverage = (197 / 500) × 100% = 39.40%.",
      ms: "Jumlah luas litupan = 197 cm²; jumlah luas 5 kuadrat = 500 cm². Peratus litupan = (197 / 500) × 100% = 39.40%.",
    },
  },
  {
    id: "bio-2021-k1-40",
    type: "SELECT",
    yearTag: "SPM 2021 K1 • Q40",
    question: {
      en: "Genetic engineering is a gene manipulation technique. Which genetically engineered product uses bacteria to sustain human health?",
      ms: "Kejuruteraan genetik merupakan teknik manipulasi gen. Hasil kejuruteraan genetik manakah yang menggunakan bakteria untuk kelangsungan kesihatan manusia?",
    },
    options: [
      { id: "a", text: { en: "Insulin hormone", ms: "Hormon insulin" }, correct: true },
      { id: "b", text: { en: "Progesterone hormone", ms: "Hormon progesteron" }, correct: false },
      { id: "c", text: { en: "Glucagon hormone", ms: "Hormon glukagon" }, correct: false },
      { id: "d", text: { en: "Oestrogen hormone", ms: "Hormon estrogen" }, correct: false },
    ],
    explanation: {
      en: "Human insulin gene is inserted into E. coli plasmid via recombinant DNA technology so bacteria produce human insulin to treat diabetes mellitus.",
      ms: "Gen insulin manusia disisipkan ke dalam plasmid bakteria E. coli untuk menghasilkan hormon insulin bagi merawat pesakit diabetes.",
    },
  },
];

export const BIOLOGY_2021_K2_SECTIONS: Paper2SectionQuestion[] = [
  {
    id: "bio-2021-k2-q1",
    section: "A",
    questionNumber: 1,
    totalMarks: 6,
    stem: {
      en: "Diagram 1 shows three plants classified by habitat: P (mangrove tree), Q (desert cactus), and R (floating water lily).",
      ms: "Rajah 1 menunjukkan tiga contoh tumbuhan berdasarkan habitatnya iaitu P (bakau), Q (kaktus) dan R (teratai).",
    },
    parts: [
      {
        label: "(a) [1m]",
        prompt: {
          en: "State one example of habitat for plant P.",
          ms: "Nyatakan satu contoh habitat untuk tumbuhan P.",
        },
        answer: {
          en: "Mangrove swamp / coastal mudflats / river estuary.",
          ms: "Hutan paya bakau / kawasan berlumpur muara sungai.",
        },
        marks: 1,
      },
      {
        label: "(b) [2m]",
        prompt: {
          en: "State the class of plant Q and R based on their habitat.",
          ms: "Nyatakan kelas bagi tumbuhan Q dan tumbuhan R berdasarkan habitatnya.",
        },
        answer: {
          en: "Q: Xerophyte; R: Hydrophyte.",
          ms: "Q: Xerofit; R: Hidrofit.",
        },
        marks: 2,
      },
      {
        label: "(c) [2m]",
        prompt: {
          en: "Explain how plant Q is adapted to obtain water in the desert.",
          ms: "Terangkan bagaimana tumbuhan Q beradaptasi untuk mendapatkan air di gurun.",
        },
        answer: {
          en: "Has long, deep and widespread roots to absorb groundwater/moisture over a wide area, and succulent stems to store water.",
          ms: "Mempunyai akar yang panjang, dalam dan tumbuh meluas untuk menyerap air bawah tanah serta batang sukulen untuk menyimpan air.",
        },
        marks: 2,
      },
      {
        label: "(d) [1m]",
        prompt: {
          en: "State the role of broad leaves and abundant aerenchyma tissues in plant R.",
          ms: "Nyatakan peranan daun lebar dan tisu aerenkima yang banyak pada tumbuhan R.",
        },
        answer: {
          en: "Broad leaves maximise sunlight absorption for photosynthesis while aerenchyma tissues provide buoyancy to float on water and spaces for gas exchange.",
          ms: "Daun lebar memaksimumkan penyerapan cahaya untuk fotosintesis dan tisu aerenkima membantu keapungan serta pertukaran gas.",
        },
        marks: 1,
      },
    ],
  },
  {
    id: "bio-2021-k2-q2",
    section: "A",
    questionNumber: 2,
    totalMarks: 6,
    stem: {
      en: "Diagram 2 shows metabolism J and K in a cell catalysed by hexokinase enzyme on glucose to form Complex L and products + energy.",
      ms: "Rajah 2 menunjukkan metabolisme J dan K dalam sel yang dimangkin oleh enzim heksokinase ke atas glukosa membentuk Kompleks L dan produk + tenaga.",
    },
    parts: [
      {
        label: "(a)(i)-(ii) [2m]",
        prompt: {
          en: "State the name of complex L and the type of hexokinase enzyme.",
          ms: "Nyatakan nama bagi kompleks L dan jenis enzim heksokinase.",
        },
        answer: {
          en: "Complex L: Enzyme-substrate complex; Hexokinase: Intracellular enzyme.",
          ms: "Kompleks L: Kompleks enzim-substrat; Heksokinase: Enzim intrasel.",
        },
        marks: 2,
      },
      {
        label: "(b) [2m]",
        prompt: {
          en: "State the types of metabolism J and K.",
          ms: "Nyatakan jenis metabolisme J dan K.",
        },
        answer: {
          en: "J: Catabolism; K: Anabolism.",
          ms: "J: Katabolisme; K: Anabolisme.",
        },
        marks: 2,
      },
      {
        label: "(c) [2m]",
        prompt: {
          en: "Explain the effects of mercury on the activity of hexokinase enzyme.",
          ms: "Terangkan kesan merkuri ke atas aktiviti enzim heksokinase.",
        },
        answer: {
          en: "Mercury is an enzyme inhibitor that binds to the enzyme, altering the 3D shape of the active site so glucose cannot bind; enzyme activity decreases or stops.",
          ms: "Merkuri merencat enzim dengan mengubah bentuk tapak aktif enzim supaya substrat glukosa tidak dapat bergabung, lalu menghentikan aktiviti enzim.",
        },
        marks: 2,
      },
    ],
  },
  {
    id: "bio-2021-k2-q3",
    section: "A",
    questionNumber: 3,
    totalMarks: 7,
    stem: {
      en: "Diagram 3.1 shows epiphyte plant M (orchid) growing on a tree trunk; Diagram 3.2 shows Agro Fertiliser (N:P:K 12:12:12).",
      ms: "Rajah 3.1 menunjukkan tumbuhan M (orkid) pada batang pokok; Rajah 3.2 menunjukkan Baja Agro (N:P:K 12:12:12).",
    },
    parts: [
      {
        label: "(a) [1m]",
        prompt: {
          en: "State the organ of plant M involved in the uptake of water and mineral salts.",
          ms: "Nyatakan organ pada tumbuhan M yang terlibat dalam pengambilan air dan garam mineral.",
        },
        answer: {
          en: "Root (aerial root).",
          ms: "Akar (akar udara).",
        },
        marks: 1,
      },
      {
        label: "(b)(i)-(ii) [3m]",
        prompt: {
          en: "State the nutritional adaptation of plant M and explain it.",
          ms: "Nyatakan penyesuaian nutrisi bagi tumbuhan M dan terangkannya.",
        },
        answer: {
          en: "Epiphyte; grows on host tree trunk to obtain higher sunlight for photosynthesis without harming the host, while aerial roots absorb rainwater and minerals from bark debris.",
          ms: "Epifit; menumpang pada batang pokok tinggi untuk memperoleh cahaya matahari bagi fotosintesis tanpa memudaratkan perumah.",
        },
        marks: 3,
      },
      {
        label: "(c) [3m]",
        prompt: {
          en: "Explain the effects of the macronutrients (N, P, K) in the fertiliser on the growth of plant M.",
          ms: "Terangkan kesan makronutrien (N, P, K) dalam baja terhadap pertumbuhan tumbuhan M.",
        },
        answer: {
          en: "Nitrogen (N) synthesises proteins and chlorophyll for healthy leaf growth; Phosphorus (P) forms ATP/nucleic acids for root and flower development; Potassium (K) activates enzymes and aids protein synthesis and osmotic balance.",
          ms: "Nitrogen (N) membentuk klorofil dan protein untuk pertumbuhan daun; Fosforus (P) membina ATP dan menggalakkan pertumbuhan akar/bunga; Kalium (K) membantu sintesis protein dan mengawal tekanan osmosis.",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "bio-2021-k2-q4",
    section: "A",
    questionNumber: 4,
    totalMarks: 7,
    stem: {
      en: "Diagram 4.1 shows movement S (O₂/CO₂ in alveolus) and T (K⁺ ion with ATP in root hair); Diagram 4.2 shows seawater desalination.",
      ms: "Rajah 4.1 menunjukkan pergerakan bahan S (O₂/CO₂ di alveolus) dan T (ion K⁺ dengan ATP); Rajah 4.2 menunjukkan penyahgaraman air laut.",
    },
    parts: [
      {
        label: "(a)(i)-(ii) [3m]",
        prompt: {
          en: "State the types of movement S and T, and one characteristic of substances moving in S.",
          ms: "Nyatakan jenis pergerakan S dan T, serta satu ciri bahan yang merentasi membran pada S.",
        },
        answer: {
          en: "S: Simple diffusion; T: Active transport. Characteristic of S: Small, non-polar / lipid-soluble molecules.",
          ms: "S: Resapan ringkas; T: Pengangkutan aktif. Ciri bahan S: Molekul kecil, tidak berkutub / larut lipid.",
        },
        marks: 3,
      },
      {
        label: "(b) [2m]",
        prompt: {
          en: "Give two differences between process S and process T.",
          ms: "Berikan dua perbezaan antara proses S dengan proses T.",
        },
        answer: {
          en: "1) S moves down concentration gradient while T moves against concentration gradient. 2) S does not require ATP or carrier proteins while T requires ATP and carrier proteins.",
          ms: "1) S mengikut kecerunan kepekatan manakala T menentang kecerunan kepekatan. 2) S tidak memerlukan tenaga ATP/protein pembawa manakala T memerlukannya.",
        },
        marks: 2,
      },
      {
        label: "(c) [2m]",
        prompt: {
          en: "Based on Diagram 4.2, explain the desalination process.",
          ms: "Berdasarkan Rajah 4.2, terangkan proses penyahgaraman tersebut.",
        },
        answer: {
          en: "Reverse osmosis: high pressure applied on seawater forces water molecules through a selectively permeable membrane against the water potential gradient, leaving salt/foreign particles behind to yield fresh water.",
          ms: "Osmosis berbalik: tekanan tinggi dikenakan ke atas air laut untuk memaksa molekul air merentasi membran telap memilih dan menyingkirkan zarah garam untuk menghasilkan air tawar.",
        },
        marks: 2,
      },
    ],
  },
  {
    id: "bio-2021-k2-q5",
    section: "A",
    questionNumber: 5,
    totalMarks: 8,
    stem: {
      en: "Diagram 5.1 shows injection of Material Y (TB vaccine); Diagram 5.2 shows Material Z from horse blood (tetanus antiserum); Diagram 5.3 shows breastfeeding.",
      ms: "Rajah 5.1 menunjukkan suntikan bahan Y (tibi); Rajah 5.2 menunjukkan bahan Z daripada darah kuda (tetanus); Rajah 5.3 menunjukkan penyusuan susu ibu.",
    },
    parts: [
      {
        label: "(a)(i)-(ii) [4m]",
        prompt: {
          en: "State the types of immunity in 5.1 and 5.2, and differentiate between Material Y and Material Z.",
          ms: "Nyatakan jenis keimunan dalam Rajah 5.1 dan 5.2, serta bezakan antara bahan Y dengan bahan Z.",
        },
        answer: {
          en: "5.1: Artificial active immunity; 5.2: Artificial passive immunity. Y is a vaccine (weakened/dead pathogen) that stimulates lymphocytes to produce antibodies; Z is antiserum (ready-made antibodies) giving immediate temporary protection.",
          ms: "5.1: Keimunan aktif buatan; 5.2: Keimunan pasif buatan. Y ialah vaksin (patogen lemah/mati) yang merangsang limfosit menghasilkan antibodi; Z ialah antiserum (antibodi sedia ada) yang memberi perlindungan serta-merta.",
        },
        marks: 4,
      },
      {
        label: "(b)(i)-(ii) [4m]",
        prompt: {
          en: "Explain the advantages of breast milk in terms of immunity, and suggest another way this immunity can be obtained.",
          ms: "Terangkan kebaikan susu ibu dari aspek keimunan, dan cadangkan satu cara lain bagaimana keimunan ini dapat diperoleh.",
        },
        answer: {
          en: "Breast milk (colostrum) supplies ready-made maternal antibodies giving the baby natural passive immunity and immediate protection against pathogens while its immune system matures. Another way: Maternal antibodies crossing the placenta to the foetus during pregnancy.",
          ms: "Susu ibu membekalkan antibodi ibu memberi keimunan pasif semula jadi dan perlindungan serta-merta kepada bayi. Cara lain: Pemindahan antibodi ibu melalui plasenta kepada fetus semasa kehamilan.",
        },
        marks: 4,
      },
    ],
  },
  {
    id: "bio-2021-k2-q6",
    section: "A",
    questionNumber: 6,
    totalMarks: 8,
    stem: {
      en: "Diagram 6.1 shows commercial tomato production using Hormone P and Gas Q; Diagrams 6.2(a) and 6.2(b) show shoot geotropism and Mimosa pudica nastic response.",
      ms: "Rajah 6.1 menunjukkan penghasilan tomato menggunakan hormon P dan gas Q; Rajah 6.2(a) dan 6.2(b) menunjukkan gerak balas pucuk dan pokok semalu.",
    },
    parts: [
      {
        label: "(a)-(b) [3m]",
        prompt: {
          en: "State Hormone P and Gas Q, and the role of Hormone P sprayed onto the flower before pollination.",
          ms: "Nyatakan nama hormon P dan gas Q, serta peranan hormon P yang disembur pada bunga.",
        },
        answer: {
          en: "P: Auxin; Q: Ethylene (ethene). Role of P: Stimulates parthenocarpy (fruit development without fertilisation to produce seedless tomatoes).",
          ms: "P: Auksin; Q: Etilena. Peranan P: Merangsang partenokarpi iaitu pembentukan buah tomato tanpa biji tanpa persenyawaan.",
        },
        marks: 3,
      },
      {
        label: "(c)(i) [3m]",
        prompt: {
          en: "How does the shoot respond as shown in Diagram 6.2(a)?",
          ms: "Bagaimanakah pucuk dapat bergerak balas seperti dalam Rajah 6.2(a)?",
        },
        answer: {
          en: "Negative geotropism: gravity pulls auxin to accumulate on the lower side of the horizontal shoot; high auxin stimulates faster cell elongation on the lower side than the upper side, bending the shoot upwards.",
          ms: "Geotropisme negatif: graviti menarik auksin berkumpul di bahagian bawah pucuk; kepekatan auksin yang tinggi merangsang pemanjangan sel lebih cepat di bahagian bawah menyebabkan pucuk membengkok ke atas.",
        },
        marks: 3,
      },
      {
        label: "(c)(ii) [2m]",
        prompt: {
          en: "What are the differences between the responses in Diagram 6.2(a) and Diagram 6.2(b)?",
          ms: "Apakah perbezaan antara gerak balas pada Rajah 6.2(a) dengan Rajah 6.2(b)?",
        },
        answer: {
          en: "6.2(a) is tropism: slow, permanent growth response controlled by auxin and depends on stimulus direction. 6.2(b) is nastic response: fast, reversible turgor response independent of stimulus direction and hormones.",
          ms: "6.2(a) ialah tropisme (lambat, kekal, dipengaruhi auksin dan arah rangsangan); 6.2(b) ialah gerak balas nasti (cepat, berbalik, tidak bergantung arah rangsangan atau hormon).",
        },
        marks: 2,
      },
    ],
  },
  {
    id: "bio-2021-k2-q7",
    section: "A",
    questionNumber: 7,
    totalMarks: 9,
    stem: {
      en: "Diagram 7.1 shows a nephron (Structure Y = glomerulus); Diagram 7.2 shows a kidney with a kidney stone.",
      ms: "Rajah 7.1 menunjukkan struktur nefron (Struktur Y = glomerulus); Rajah 7.2 menunjukkan ginjal berbatu karang.",
    },
    parts: [
      {
        label: "(a)(i)-(ii) [3m]",
        prompt: {
          en: "State two substances that cannot diffuse through structure Y into Bowman's capsule and give one reason.",
          ms: "Nyatakan dua bahan yang tidak dapat meresap merentasi dinding struktur Y ke kapsul Bowman dan berikan satu alasan.",
        },
        answer: {
          en: "Plasma proteins and red blood cells (or platelets); because their molecular/cell size is too large to pass through the capillary and Bowman's capsule pores.",
          ms: "Protein plasma dan sel darah merah; kerana saiz molekul/sel terlalu besar untuk menembusi liang dinding glomerulus dan kapsul Bowman.",
        },
        marks: 3,
      },
      {
        label: "(b) [3m]",
        prompt: {
          en: "Describe the effects of damage to structure Y (due to 15 years of diabetes mellitus) on Mr. X's urinary system.",
          ms: "Huraikan kesan kerosakan pada struktur Y akibat diabetes melitus selama 15 tahun terhadap sistem urinari Encik X.",
        },
        answer: {
          en: "Damaged glomerular capillaries allow large molecules like plasma proteins and blood cells to leak into filtrate (proteinuria/haematuria); ultrafiltration becomes inefficient, causing waste/urea accumulation and kidney failure.",
          ms: "Kerosakan glomerulus membolehkan protein plasma dan sel darah terlepas ke dalam hasil turasan (protein/darah dalam air kencing), menjejaskan ultraturasan dan menyebabkan kegagalan ginjal.",
        },
        marks: 3,
      },
      {
        label: "(c) [3m]",
        prompt: {
          en: "Explain the benefits of the doctor's advice to drink plenty of water daily and reduce red meat intake.",
          ms: "Terangkan kebaikan nasihat doktor untuk minum banyak air dan mengurangkan pengambilan daging merah.",
        },
        answer: {
          en: "Drinking plenty of water dilutes urine, prevents mineral/uric acid crystallisation and flushes small stones; reducing red meat lowers purine/protein intake, reducing uric acid stone formation.",
          ms: "Minum banyak air mencairkan air kencing dan menghalang penghabluran mineral; mengurangkan daging merah menurunkan penghasilan asid urik yang membentuk batu karang.",
        },
        marks: 3,
      },
    ],
  },
  {
    id: "bio-2021-k2-q8",
    section: "A",
    questionNumber: 8,
    totalMarks: 9,
    stem: {
      en: "Diagram 8.1 shows human cell divisions V (skin cell) and W (sperm cell); Diagram 8.2 shows plant cytokinesis; Diagram 8.3 shows prophase I with Component L (centriole).",
      ms: "Rajah 8.1 menunjukkan pembahagian sel V (sel kulit) dan W (sel sperma); Rajah 8.2 menunjukkan sitokinesis tumbuhan; Rajah 8.3 menunjukkan profasa I dengan Komponen L.",
    },
    parts: [
      {
        label: "(a)(i) [2m]",
        prompt: {
          en: "Differentiate cell division V and W in terms of type of division and chromosome number in daughter cell.",
          ms: "Bezakan pembahagian sel V dan W dari segi jenis pembahagian dan bilangan kromosom dalam sel anak.",
        },
        answer: {
          en: "V: Mitosis, 46 (diploid / 2n); W: Meiosis, 23 (haploid / n).",
          ms: "V: Mitosis, 46 (diploid / 2n); W: Meiosis, 23 (haploid / n).",
        },
        marks: 2,
      },
      {
        label: "(a)(ii) [2m]",
        prompt: {
          en: "Describe the cytokinesis process occurring in the plant cell in Diagram 8.2.",
          ms: "Huraikan proses sitokinesis yang berlaku dalam sel tumbuhan pada Rajah 8.2.",
        },
        answer: {
          en: "Vesicles fuse at the equator to form a cell plate; the cell plate expands outwards to fuse with the plasma membrane, forming new cell walls separating two daughter cells.",
          ms: "Vesikel bercantum di satah khatulistiwa membentuk plat sel yang memanjang hingga ke dinding sel induk, membahagikan sel kepada dua sel anak.",
        },
        marks: 2,
      },
      {
        label: "(b) [3m]",
        prompt: {
          en: "Explain the effects when gamma rays cause component L (centriole) to fail to function.",
          ms: "Terangkan kesan apabila sinaran gamma menyebabkan komponen L (sentriol) gagal berfungsi.",
        },
        answer: {
          en: "Spindle fibres fail to form; chromosomes cannot align at the equatorial plate or separate to opposite poles, causing nondisjunction and abnormal chromosome numbers in daughter cells.",
          ms: "Gentian gelendong gagal terbentuk; kromosom gagal disusun dan dipisahkan ke kutub bertentangan, menyebabkan tak disjungsi dan bilangan kromosom abnormal.",
        },
        marks: 3,
      },
      {
        label: "(c) [2m]",
        prompt: {
          en: "Based on cell division application, explain the technique used to produce meat in a short period of time.",
          ms: "Berdasarkan aplikasi pembahagian sel, terangkan teknik untuk menghasilkan daging dengan banyak dalam masa yang singkat.",
        },
        answer: {
          en: "Animal tissue/cell culture (cultured meat): animal muscle stem cells divide rapidly by mitosis in a nutrient-rich culture medium to produce large amounts of muscle tissue quickly.",
          ms: "Teknik kultur tisu/sel haiwan: sel stem otot haiwan dikultur dalam medium nutrien supaya membahagi secara mitosis dengan cepat menghasilkan tisu daging.",
        },
        marks: 2,
      },
    ],
  },
  {
    id: "bio-2021-k2-q9",
    section: "B",
    questionNumber: 9,
    totalMarks: 20,
    stem: {
      en: "Diagram 9.1 shows the heart (SA node and structure X); Diagram 9.2 shows ventricular septal defect; Diagram 9.3 shows blood capillaries and lymphatic capillary.",
      ms: "Rajah 9.1 menunjukkan jantung (nodus sinoatrium dan struktur X); Rajah 9.2 menunjukkan kecacatan septum; Rajah 9.3 menunjukkan sistem peredaran darah dan limfa.",
    },
    parts: [
      {
        label: "(a)(i)-(ii) [5m]",
        prompt: {
          en: "Identify structure X and its role, and explain how 'Meditronic Micra' works when the sinoatrial node fails.",
          ms: "Nyatakan struktur X dan peranannya, serta terangkan bagaimana alat 'Meditronic Micra' berfungsi apabila nodus sinoatrium gagal.",
        },
        answer: {
          en: "X is atrioventricular (AV) node: receives impulses from SA node, delays slightly so atria empty, then conducts impulses via Bundle of His & Purkinje fibres to ventricles. Meditronic Micra acts as a leadless artificial pacemaker inside the heart that generates regular electrical impulses to stimulate coordinated heart muscle contraction.",
          ms: "X ialah nodus atrioventrikel (AV) yang menerima dan menyalurkan impuls ke ventrikel melalui berkas His dan gentian Purkinje. Meditronic Micra bertindak sebagai perentak jantung tiruan menjana impuls elektrik untuk mengawal pengecutan otot jantung.",
        },
        marks: 5,
      },
      {
        label: "(b) [5m]",
        prompt: {
          en: "Explain how the ventricular septum defect in Diagram 9.2(b) affects the child's blood circulatory system.",
          ms: "Terangkan bagaimana kecacatan septum mempengaruhi sistem peredaran darah kanak-kanak itu.",
        },
        answer: {
          en: "Hole in septum allows oxygenated blood from left ventricle (higher pressure) to mix with deoxygenated blood in right ventricle; blood pumped through aorta has lower oxygen content, reducing oxygen delivery for cellular respiration (causing fatigue/cyanosis) and overworking the heart and lungs.",
          ms: "Lubang pada septum menyebabkan darah beroksigen dari ventrikel kiri bercampur dengan darah terdeoksigen di ventrikel kanan; darah ke seluruh badan kurang oksigen dan membebankan jantung serta peparu.",
        },
        marks: 5,
      },
      {
        label: "(c) [10m]",
        prompt: {
          en: "Differentiate between blood vessel P and Q, fluid R and S, and capillary T and U in Diagram 9.3.",
          ms: "Bezakan antara salur darah P dengan Q, bendalir R dengan S, dan kapilari T dengan U dalam Rajah 9.3.",
        },
        answer: {
          en: "P (arteriole) carries oxygenated blood at high pressure with thicker muscular wall vs Q (venule) carries deoxygenated blood at low pressure with thinner wall. R (blood plasma) stays inside capillaries and contains large plasma proteins vs S (tissue fluid) bathes body cells outside capillaries and lacks plasma proteins/RBCs. T (blood capillary) is open at both ends carrying blood vs U (lymphatic capillary) is blind-ended and drains excess tissue fluid as lymph.",
          ms: "P (arteriol) membawa darah beroksigen bertekanan tinggi berdinding tebal vs Q (venul) darah terdeoksigen bertekanan rendah. R (plasma darah) mengandungi protein plasma dalam kapilari vs S (bendalir tisu) di celah sel tanpa protein plasma. T (kapilari darah) terbuka kedua-dua hujung vs U (kapilari limfa) hujung tertutup mengumpul bendalir tisu sebagai limfa.",
        },
        marks: 10,
      },
    ],
  },
  {
    id: "bio-2021-k2-q10",
    section: "B",
    questionNumber: 10,
    totalMarks: 20,
    stem: {
      en: "Diagram 10.1 shows hair type inheritance; 10.2 shows meiosis arrangements; 10.3 shows two abnormal karyotypes; 10.4 shows transgenic Pseudomonas for oil spills.",
      ms: "Rajah 10.1 menunjukkan pewarisan jenis rambut; 10.2 menunjukkan susunan kromosom meiosis; 10.3 menunjukkan dua kariotip penyakit genetik; 10.4 menunjukkan penghasilan Pseudomonas transgenik.",
    },
    parts: [
      {
        label: "(a)(i) [2m]",
        prompt: {
          en: "Explain the type of variation shown in Diagram 10.1 (straight vs curly hair).",
          ms: "Terangkan jenis variasi berdasarkan ciri yang ditunjukkan dalam Rajah 10.1.",
        },
        answer: {
          en: "Discontinuous variation: controlled by a single gene with distinct phenotypes (straight or curly) without intermediate traits, and unaffected by environmental factors.",
          ms: "Variasi tak selanjar: dikawal oleh satu gen dengan fenotip berbeza yang jelas tanpa ciri perantaraan serta tidak dipengaruhi persekitaran.",
        },
        marks: 2,
      },
      {
        label: "(a)(ii) [5m]",
        prompt: {
          en: "Describe chromosomal behaviour during Phase Y and Phase Z that causes variation in the daughter cells.",
          ms: "Huraikan perlakuan kromosom semasa fasa Y dan fasa Z yang menyebabkan variasi pada sel anak.",
        },
        answer: {
          en: "Phase Y (Metaphase I): homologous chromosomes pair up and arrange randomly at the equatorial plate (independent assortment, Arrangement 1 vs 2) before separating in Anaphase I. Phase Z (Metaphase II): chromosomes align singly on the equatorial plate and sister chromatids separate randomly, producing four genetically varied haploid daughter cells.",
          ms: "Fasa Y (Metafasa I): kromosom homolog tersusun secara rawak di satah khatulistiwa (penyusunan bebas). Fasa Z (Metafasa II): kromosom tersusun tunggal di satah khatulistiwa sebelum kromatid kembar berpisah membentuk sel anak haploid bervariasi.",
        },
        marks: 5,
      },
      {
        label: "(b) [5m]",
        prompt: {
          en: "Compare and contrast the two genetic diseases shown in karyotypes 10.3(a) and 10.3(b).",
          ms: "Banding dan bezakan kedua-dua penyakit genetik dalam Rajah 10.3(a) dan Rajah 10.3(b).",
        },
        answer: {
          en: "Similarity: Both are autosomal chromosomal mutations in male individuals (XY). Differences: 10.3(a) is Down syndrome (trisomy 21, 47 chromosomes) caused by change in chromosome number/nondisjunction; 10.3(b) is Cri du chat syndrome (46 chromosomes, deletion on short arm of chromosome 5) caused by change in chromosome structure.",
          ms: "Persamaan: Kedua-duanya ialah mutasi kromosom pada autosom individu lelaki (XY). Perbezaan: 10.3(a) ialah sindrom Down (trisomi 21, 47 kromosom — perubahan bilangan kromosom), manakala 10.3(b) ialah sindrom Cri du chat (46 kromosom, pelenyapan pada kromosom 5 — perubahan struktur kromosom).",
        },
        marks: 5,
      },
      {
        label: "(c) [8m]",
        prompt: {
          en: "Describe the genetic engineering technique to produce transgenic Pseudomonas (synthesising BSS enzyme) to treat oil spills.",
          ms: "Huraikan teknik kejuruteraan genetik dalam penghasilan Pseudomonas transgenik bagi merawat tumpahan minyak di laut.",
        },
        answer: {
          en: "1) Isolate DNA containing the BSS enzyme gene and extract plasmid from Pseudomonas sp. 2) Cut both donor DNA and plasmid with the same restriction enzyme to produce complementary sticky ends. 3) Insert BSS gene into plasmid and join using DNA ligase to form a recombinant plasmid. 4) Introduce recombinant plasmid into Pseudomonas bacterium (transformation). 5) Culture transgenic Pseudomonas to multiply rapidly and synthesise BSS enzyme to break down oil hydrocarbons.",
          ms: "1) Asingkan gen enzim BSS dan plasmid bakteria Pseudomonas. 2) Potong kedua-duanya dengan enzim pembatasan yang sama untuk menghasilkan hujung melekit sepadan. 3) Cantumkan gen BSS dengan plasmid menggunakan enzim ligase membentuk plasmid rekombinan. 4) Masukkan plasmid rekombinan ke dalam bakteria Pseudomonas dan biakkan untuk mensintesis enzim BSS merawat tumpahan minyak.",
        },
        marks: 8,
      },
    ],
  },
  {
    id: "bio-2021-k2-q11",
    section: "C",
    questionNumber: 11,
    totalMarks: 20,
    stem: {
      en: "Questions cover deforestation & global warming, eutrophication (Process W) & biofiltration, green building design (11.2), and Green School Practices (11.3).",
      ms: "Soalan merangkumi penyahhutanan & pemanasan global, proses eutrofikasi (Proses W) & biofiltrasi, konsep bangunan hijau (11.2) serta Amalan Sekolah Hijau (11.3).",
    },
    parts: [
      {
        label: "(a) [3m]",
        prompt: {
          en: "Explain how deforestation causes global warming.",
          ms: "Terangkan bagaimana penyahhutanan menyebabkan pemanasan global.",
        },
        answer: {
          en: "Fewer trees remain to absorb CO₂ via photosynthesis while burning unwanted trees releases large amounts of CO₂; excess atmospheric CO₂ traps more infrared heat (greenhouse effect), raising global temperatures.",
          ms: "Pengurangan pokok mengurangkan penyerapan CO₂ melalui fotosintesis dan pembakaran pokok membebaskan banyak CO₂, meningkatkan kesan rumah hijau dan suhu bumi.",
        },
        marks: 3,
      },
      {
        label: "(b) [7m]",
        prompt: {
          en: "Discuss the effects of using biofiltration technology on Process W (eutrophication) in the river.",
          ms: "Bincangkan kesan penggunaan teknologi biofiltrasi terhadap proses W (eutrofikasi) di sungai tersebut.",
        },
        answer: {
          en: "Biofiltration uses bacteria to decompose organic pollutants, nitrates, and phosphates in sewage before discharge; treated water entering the river is clean with low nutrient levels, preventing algal blooms. Light still penetrates to submerged aquatic plants for photosynthesis, keeping dissolved oxygen high (low BOD) so aquatic animals survive.",
          ms: "Biofiltrasi menguraikan bahan pencemar dan nitrat/fosfat sebelum dilepaskan ke sungai; air yang bersih menghalang pertumbuhan alga berlebihan (ledakan alga), membolehkan cahaya menembusi untuk fotosintesis tumbuhan akuatik dan mengekalkan oksigen terlarut tinggi.",
        },
        marks: 7,
      },
      {
        label: "(c) [4m]",
        prompt: {
          en: "Suggest the aspects that need to be considered by an architect in building houses with the green building concept (Diagram 11.2).",
          ms: "Cadangkan aspek yang perlu dipertimbangkan oleh arkitek untuk membina rumah berkonsepkan bangunan hijau (Rajah 11.2).",
        },
        answer: {
          en: "Install solar panels for renewable electricity; use triple-panel windows to maximise natural daylight while insulating heat; use clay brick walls for thermal insulation; install rainwater collectors to harvest and conserve water.",
          ms: "Memasang panel solar sebagai tenaga boleh diperbaharui; tingkap tiga panel untuk pencahayaan semula jadi dan penebat haba; dinding bata tanah liat untuk menyejukkan rumah; pengumpul air hujan untuk menjimatkan air.",
        },
        marks: 4,
      },
      {
        label: "(d) [6m]",
        prompt: {
          en: "Justify how Green School Practices (Transportation, Electrical Appliances, Canteen) sustain the environment.",
          ms: "Wajarkan bagaimana amalan teknologi hijau di sekolah menyumbang kepada kelestarian alam sekitar.",
        },
        answer: {
          en: "Walking, cycling, or taking a bus reduces fossil fuel combustion and carbon emissions. Using energy-saving appliances and switching off unused lights/sockets reduces electricity demand and greenhouse gases. Composting food waste reduces landfill methane and enriches soil, while bringing own food containers reduces single-use plastic pollution.",
          ms: "Berjalan kaki/berbasikal/menaiki bas mengurangkan pelepasan gas rumah hijau; menggunakan peralatan cekap tenaga dan menutup suis menjimatkan elektrik; mengkompos sisa makanan dan membawa bekas sendiri mengurangkan sisa pepejal dan pencemaran plastik.",
        },
        marks: 6,
      },
    ],
  },
];

export function getBiology2021K2QuizItems(): QuizItem[] {
  return BIOLOGY_2021_K2_SECTIONS.map((sec) => ({
    id: `${sec.id}-typed`,
    type: "KBAT",
    inputMode: "typed",
    yearTag: `SPM 2021 K2 • Q${sec.questionNumber} [${sec.totalMarks}m]`,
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
