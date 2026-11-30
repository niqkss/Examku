import type { SpmChapter } from "./spm-data";

export const EXTRA_CHAPTERS_BY_SUBJECT: Record<string, SpmChapter[]> = {
  sejarah: [
    {
      id: "sej-f4-3",
      form: 4,
      chapterNumber: 3,
      title: {
        en: "World Conflict & Japanese Occupation",
        ms: "Bab 3: Konflik Dunia & Pendudukan Jepun",
      },
      description: {
        en: "World War I & II factors, Japanese administration in Malaya, and rising nationalism.",
        ms: "Faktor Perang Dunia, pentadbiran Jepun di Tanah Melayu dan kebangkitan semangat nasionalisme.",
      },
      spmFrequency: "High",
      lessons: [
        {
          id: "sej-f4-3-l1",
          title: {
            en: "Japanese Slogans & Local Resistance",
            ms: "Slogan Jepun & Penentangan Tempatan",
          },
          questions: [
            {
              id: "sej-extra-q1",
              type: "SELECT",
              yearTag: "SPM 2022",
              question: {
                en: "Which slogan did Japan use to win over Southeast Asians during World War II?",
                ms: "Apakah slogan propaganda Jepun untuk memikat penduduk Asia Tenggara semasa Perang Dunia Kedua?",
              },
              options: [
                { id: "a", text: { en: "Asia untuk Orang Asia & Semangat Asia", ms: "Asia untuk Orang Asia & Semangat Asia" }, correct: true },
                { id: "b", text: { en: "Divide and Rule", ms: "Pecah dan Perintah" }, correct: false },
                { id: "c", text: { en: "White Man's Burden", ms: "Beban Orang Putih" }, correct: false },
                { id: "d", text: { en: "Malayan Union Forever", ms: "Malayan Union Selamanya" }, correct: false },
              ],
              explanation: {
                en: "Japan used 'Asia for Asians' and 'Greater East Asia Co-Prosperity Sphere' to portray itself as a liberator from Western colonialism.",
                ms: "Jepun menggunakan slogan 'Asia untuk Orang Asia' dan 'Kawasan Kesemakmuran Bersama Asia Timur Raya' untuk memenangi hati penduduk.",
              },
            },
          ],
        },
      ],
    },
    {
      id: "sej-f5-5",
      form: 5,
      chapterNumber: 5,
      title: {
        en: "Formation of Malaysia 1963",
        ms: "Bab 5: Pembentukan Malaysia",
      },
      description: {
        en: "Tunku's proposal, Cobbold Commission, MA63 & Indonesia Confrontation.",
        ms: "Cadangan Tunku, Suruhanjaya Cobbold, Perjanjian Malaysia 1963 & Konfrontasi.",
      },
      spmFrequency: "Very High",
      lessons: [
        {
          id: "sej-f5-5-l1",
          title: {
            en: "MA63 & Regional Reactions",
            ms: "MA63 & Reaksi Pembentukan Malaysia",
          },
          questions: [
            {
              id: "sej-extra-q2",
              type: "SELECT",
              yearTag: "SPM 2023",
              question: {
                en: "On what exact date was Malaysia officially proclaimed?",
                ms: "Bilakah tarikh rasmi pengisytiharan penubuhan Malaysia?",
              },
              options: [
                { id: "a", text: { en: "16 September 1963", ms: "16 September 1963" }, correct: true },
                { id: "b", text: { en: "31 August 1957", ms: "31 Ogos 1957" }, correct: false },
                { id: "c", text: { en: "9 July 1963", ms: "9 Julai 1963" }, correct: false },
                { id: "d", text: { en: "1 February 1948", ms: "1 Februari 1948" }, correct: false },
              ],
              explanation: {
                en: "Malaysia was proclaimed on 16 September 1963 after the UN Malaysia Mission verified Sabah & Sarawak support.",
                ms: "Malaysia diisytiharkan secara rasmi pada 16 September 1963 menggabungkan Tanah Melayu, Sabah, Sarawak dan Singapura.",
              },
            },
          ],
        },
      ],
    },
  ],
  sains: [
    {
      id: "sci-f4-11",
      form: 4,
      chapterNumber: 11,
      title: { en: "Force and Motion", ms: "Bab 11: Daya dan Gerakan" },
      description: {
        en: "Free fall, gravitational acceleration g, inertia & momentum.",
        ms: "Jatuh bebas, pecutan graviti g, inersia & momentum.",
      },
      spmFrequency: "High",
      lessons: [
        {
          id: "sci-f4-11-l1",
          title: { en: "Inertia & Free Fall", ms: "Inersia & Jatuh Bebas" },
          questions: [
            {
              id: "sci-extra-q1",
              type: "SELECT",
              yearTag: "SPM 2022",
              question: {
                en: "Which factor directly determines the inertia of an object?",
                ms: "Faktor manakah menentukan besarnya inersia sesuatu objek?",
              },
              options: [
                { id: "a", text: { en: "Mass of the object", ms: "Jisim objek" }, correct: true },
                { id: "b", text: { en: "Colour of the object", ms: "Warna objek" }, correct: false },
                { id: "c", text: { en: "Temperature", ms: "Suhu objek" }, correct: false },
                { id: "d", text: { en: "Surface texture", ms: "Tekstur permukaan" }, correct: false },
              ],
              explanation: {
                en: "The greater the mass of an object, the greater its inertia (resistance to change in motion).",
                ms: "Semakin besar jisim sesuatu objek, semakin besar inersianya.",
              },
            },
          ],
        },
      ],
    },
    {
      id: "sci-f5-5",
      form: 5,
      chapterNumber: 5,
      title: { en: "Carbon Compounds", ms: "Bab 5: Sebatian Karbon" },
      description: {
        en: "Hydrocarbons, alcohol fermentation, esterification & palm oil.",
        ms: "Hidrokarbon, penapaian alkohol, pengesteran & minyak sawit.",
      },
      spmFrequency: "High",
      lessons: [
        {
          id: "sci-f5-5-l1",
          title: { en: "Alcohol & Palm Oil", ms: "Alkohol & Minyak Sawit" },
          questions: [
            {
              id: "sci-extra-q2",
              type: "SELECT",
              yearTag: "SPM 2024",
              question: {
                en: "Which process converts palm oil into soap when boiled with sodium hydroxide (NaOH)?",
                ms: "Apakah proses menukarkan minyak sawit kepada sabun apabila dididihkan dengan natrium hidroksida?",
              },
              options: [
                { id: "a", text: { en: "Saponification", ms: "Saponifikasi" }, correct: true },
                { id: "b", text: { en: "Fermentation", ms: "Penapaian" }, correct: false },
                { id: "c", text: { en: "Vulcanisation", ms: "Pemvulkanan" }, correct: false },
                { id: "d", text: { en: "Neutralisation", ms: "Peneutralan" }, correct: false },
              ],
              explanation: {
                en: "Saponification hydrolyses fats/oils with concentrated alkali (NaOH/KOH) to produce soap and glycerol.",
                ms: "Saponifikasi ialah hidrolisis minyak/lemak dengan alkali pekat untuk menghasilkan sabun dan gliserol.",
              },
            },
          ],
        },
      ],
    },
  ],
  matematik: [
    {
      id: "math-f4-3",
      form: 4,
      chapterNumber: 3,
      title: { en: "Logical Reasoning", ms: "Bab 3: Penaakulan Logik" },
      description: {
        en: "Statements, implications, converse, inverse, contrapositive & deductive arguments.",
        ms: "Pernyataan, implikasi, akas, songsangan, kontrapositif & hujah deduktif.",
      },
      spmFrequency: "Very High",
      lessons: [
        {
          id: "math-f4-3-l1",
          title: { en: "Implications & Arguments", ms: "Implikasi & Hujah" },
          questions: [
            {
              id: "math-extra-q1",
              type: "SELECT",
              yearTag: "SPM 2023",
              question: {
                en: "State the contrapositive of: 'If x = 4, then x² = 16'.",
                ms: "Nyatakan kontrapositif bagi: 'Jika x = 4, maka x² = 16'.",
              },
              options: [
                { id: "a", text: { en: "If x² ≠ 16, then x ≠ 4", ms: "Jika x² ≠ 16, maka x ≠ 4" }, correct: true },
                { id: "b", text: { en: "If x² = 16, then x = 4", ms: "Jika x² = 16, maka x = 4" }, correct: false },
                { id: "c", text: { en: "If x ≠ 4, then x² ≠ 16", ms: "Jika x ≠ 4, maka x² ≠ 16" }, correct: false },
                { id: "d", text: { en: "If x = 16, then x² = 4", ms: "Jika x = 16, maka x² = 4" }, correct: false },
              ],
              explanation: {
                en: "Contrapositive of 'If p, then q' is 'If ~q, then ~p'.",
                ms: "Kontrapositif bagi 'Jika p, maka q' ialah 'Jika bukan q, maka bukan p'.",
              },
            },
          ],
        },
      ],
    },
    {
      id: "math-f5-1",
      form: 5,
      chapterNumber: 1,
      title: { en: "Variation", ms: "Bab 1: Ubahan" },
      description: {
        en: "Direct variation, inverse variation, and combined variation problems.",
        ms: "Ubahan langsung, ubahan songsang dan ubahan bergabung.",
      },
      spmFrequency: "Very High",
      lessons: [
        {
          id: "math-f5-1-l1",
          title: { en: "Direct & Inverse Variation", ms: "Ubahan Langsung & Songsang" },
          questions: [
            {
              id: "math-extra-q2",
              type: "KBAT",
              yearTag: "SPM 2024",
              question: {
                en: "Given y varies inversely as x, and y = 6 when x = 2. Find y when x = 4.",
                ms: "Diberi y berubah secara songsang dengan x, dan y = 6 apabila x = 2. Cari y apabila x = 4.",
              },
              options: [
                { id: "a", text: { en: "3", ms: "3" }, correct: true },
                { id: "b", text: { en: "12", ms: "12" }, correct: false },
                { id: "c", text: { en: "6", ms: "6" }, correct: false },
                { id: "d", text: { en: "24", ms: "24" }, correct: false },
              ],
              explanation: {
                en: "y = k/x → 6 = k/2 → k = 12. When x = 4, y = 12/4 = 3.",
                ms: "y = k/x → k = 6 × 2 = 12. Maka apabila x = 4, y = 12/4 = 3.",
              },
            },
          ],
        },
      ],
    },
  ],
  "pendidikan-islam": [
    {
      id: "pi-f4-2",
      form: 4,
      chapterNumber: 2,
      title: { en: "Akidah: Deviant Teachings & Names of Allah", ms: "Akidah: Ajaran Sesat & Nama Allah" },
      description: {
        en: "Al-Muntaqim, Al-Jabbar, and identifying characteristics of ajaran sesat.",
        ms: "Kefahaman Al-Muntaqim, Al-Jabbar dan ciri-ciri ajaran sesat.",
      },
      spmFrequency: "High",
      lessons: [
        {
          id: "pi-f4-2-l1",
          title: { en: "Characteristics of Ajaran Sesat", ms: "Ciri Ajaran Sesat" },
          questions: [
            {
              id: "pi-extra-q1",
              type: "SELECT",
              yearTag: "SPM 2023",
              question: {
                en: "Which characteristic clearly identifies deviant teaching (Ajaran Sesat)?",
                ms: "Manakah antara berikut ciri utama ajaran sesat?",
              },
              options: [
                { id: "a", text: { en: "Claiming revelation (wahyu) continues after Prophet Muhammad SAW", ms: "Mendakwa menerima wahyu baharu selepas Nabi Muhammad SAW" }, correct: true },
                { id: "b", text: { en: "Performing five daily prayers", ms: "Menunaikan solat fardu lima waktu" }, correct: false },
                { id: "c", text: { en: "Studying Quranic tafsir", ms: "Mempelajari tafsir al-Quran" }, correct: false },
                { id: "d", text: { en: "Giving zakat to the poor", ms: "Membayar zakat kepada asnaf" }, correct: false },
              ],
              explanation: {
                en: "Prophet Muhammad SAW is Khatamul Anbiya' (Seal of the Prophets). Claiming new prophethood or altered shariah contradicts Akidah Islam.",
                ms: "Nabi Muhammad SAW ialah nabi terakhir; mendakwa nabi baharu atau mengubah syariat adalah bercanggah dengan akidah Islam.",
              },
            },
          ],
        },
      ],
    },
    {
      id: "pi-f5-3",
      form: 5,
      chapterNumber: 3,
      title: { en: "Fekah: Islamic Marriage (Munakahat)", ms: "Fekah: Perkahwinan dalam Islam" },
      description: {
        en: "Rukun Nikah, Wali, Mahar, Talak, Rujuk & Hadanah.",
        ms: "Rukun Nikah, syarat Wali, Mahar, Talak, Rujuk & Hadanah.",
      },
      spmFrequency: "Very High",
      lessons: [
        {
          id: "pi-f5-3-l1",
          title: { en: "Rukun Nikah & Wali", ms: "Rukun Nikah & Wali" },
          questions: [
            {
              id: "pi-extra-q2",
              type: "SELECT",
              yearTag: "SPM 2024",
              question: {
                en: "How many Rukun Nikah exist in Islam?",
                ms: "Berapakah bilangan Rukun Nikah dalam Islam?",
              },
              options: [
                { id: "a", text: { en: "5 (Groom, Bride, Wali, 2 Witnesses, Ijab & Qabul)", ms: "5 (Suami, Isteri, Wali, 2 Saksi, Ijab & Qabul)" }, correct: true },
                { id: "b", text: { en: "3", ms: "3" }, correct: false },
                { id: "c", text: { en: "4", ms: "4" }, correct: false },
                { id: "d", text: { en: "6", ms: "6" }, correct: false },
              ],
              explanation: {
                en: "The 5 Rukun Nikah are: Bakal Suami, Bakal Isteri, Wali, Dua Orang Saksi, and Sighah (Ijab & Qabul).",
                ms: "Lima Rukun Nikah ialah pengantin lelaki, pengantin perempuan, wali, dua saksi dan ijab kabul.",
              },
            },
          ],
        },
      ],
    },
  ],
  physics: [
    {
      id: "phy-f4-5",
      form: 4,
      chapterNumber: 5,
      title: { en: "Waves", ms: "Bab 5: Gelombang" },
      description: {
        en: "Transverse vs longitudinal waves, reflection, refraction, diffraction & interference.",
        ms: "Gelombang melintang/membujur, pantulan, pembiasan, pembelauan & interferens.",
      },
      spmFrequency: "Very High",
      lessons: [
        {
          id: "phy-f4-5-l1",
          title: { en: "Wave Phenomena & v = fλ", ms: "Fenomena Gelombang & v = fλ" },
          questions: [
            {
              id: "phy-extra-q1",
              type: "SELECT",
              yearTag: "SPM 2023",
              question: {
                en: "When water waves move from deep water to shallow water, what happens to wavelength and speed?",
                ms: "Apabila gelombang air bergerak dari kawasan dalam ke kawasan cetek, apakah berlaku kepada panjang gelombang dan laju?",
              },
              options: [
                { id: "a", text: { en: "Both wavelength and speed decrease; frequency stays constant", ms: "Panjang gelombang dan laju berkurang; frekuensi tetap" }, correct: true },
                { id: "b", text: { en: "Both wavelength and speed increase", ms: "Kedua-duanya bertambah" }, correct: false },
                { id: "c", text: { en: "Frequency increases", ms: "Frekuensi bertambah" }, correct: false },
                { id: "d", text: { en: "Wavelength stays unchanged", ms: "Panjang gelombang tidak berubah" }, correct: false },
              ],
              explanation: {
                en: "In shallow water, speed v decreases. Since frequency f is fixed by the source, v = fλ means λ also decreases.",
                ms: "Di kawasan cetek, laju v berkurang manakala frekuensi f tetap, maka panjang gelombang λ turut berkurang.",
              },
            },
          ],
        },
      ],
    },
    {
      id: "phy-f5-6",
      form: 5,
      chapterNumber: 6,
      title: { en: "Nuclear Physics", ms: "Bab 6: Fizik Nuklear" },
      description: {
        en: "Alpha/beta/gamma decay, half-life, nuclear fission & fusion (E = mc²).",
        ms: "Reputan alfa/beta/gama, separuh hayat, pembelahan & pelakuran nuklear.",
      },
      spmFrequency: "High",
      lessons: [
        {
          id: "phy-f5-6-l1",
          title: { en: "Half-Life & Radiation", ms: "Separuh Hayat & Sinaran" },
          questions: [
            {
              id: "phy-extra-q2",
              type: "KBAT",
              yearTag: "SPM 2024",
              question: {
                en: "A radioactive sample of 80 g has a half-life of 5 days. What mass remains after 15 days?",
                ms: "Satu sampel radioaktif 80 g mempunyai separuh hayat 5 hari. Berapakah jisim yang tinggal selepas 15 hari?",
              },
              options: [
                { id: "a", text: { en: "10 g", ms: "10 g" }, correct: true },
                { id: "b", text: { en: "20 g", ms: "20 g" }, correct: false },
                { id: "c", text: { en: "40 g", ms: "40 g" }, correct: false },
                { id: "d", text: { en: "5 g", ms: "5 g" }, correct: false },
              ],
              explanation: {
                en: "15 days = 3 half-lives. 80 g → 40 g → 20 g → 10 g.",
                ms: "15 hari = 3 separuh hayat. 80 g → 40 g → 20 g → 10 g.",
              },
            },
          ],
        },
      ],
    },
  ],
  chemistry: [
    {
      id: "chem-f4-4",
      form: 4,
      chapterNumber: 4,
      title: { en: "Periodic Table of Elements", ms: "Bab 4: Jadual Berkala Unsur" },
      description: {
        en: "Group 1 alkali metals, Group 17 halogens, Period 3 trends & transition metals.",
        ms: "Kumpulan 1 logam alkali, Kumpulan 17 halogen, Kala 3 & unsur peralihan.",
      },
      spmFrequency: "Very High",
      lessons: [
        {
          id: "chem-f4-4-l1",
          title: { en: "Group 1 & Group 17 Reactivity", ms: "Kereaktifan Kumpulan 1 & 17" },
          questions: [
            {
              id: "chem-extra-q1",
              type: "SELECT",
              yearTag: "SPM 2023",
              question: {
                en: "Why does reactivity of Group 1 metals increase going down the group (Li → Na → K)?",
                ms: "Mengapakah kereaktifan logam Kumpulan 1 bertambah menuruni kumpulan?",
              },
              options: [
                {
                  id: "a",
                  text: { en: "Atomic size increases, weakening nucleus attraction so valence electron is donated more easily", ms: "Saiz atom bertambah, tarikan nukleus terhadap elektron valens melemah dan mudah diderma" },
                  correct: true,
                },
                { id: "b", text: { en: "Number of valence electrons increases", ms: "Bilangan elektron valens bertambah" }, correct: false },
                { id: "c", text: { en: "Electronegativity increases", ms: "Keelektronegatifan bertambah" }, correct: false },
                { id: "d", text: { en: "Melting point increases", ms: "Takat lebur meningkat" }, correct: false },
              ],
              explanation: {
                en: "More shells mean larger atomic radius, weaker nuclear pull on the single valence electron, making it easier to lose.",
                ms: "Pertambahan petala menjauhkan elektron valens daripada nukleus, maka lebih mudah melepaskan elektron.",
              },
            },
          ],
        },
      ],
    },
    {
      id: "chem-f5-3",
      form: 5,
      chapterNumber: 3,
      title: { en: "Thermochemistry", ms: "Bab 3: Termokimia" },
      description: {
        en: "Exothermic vs endothermic reactions, heat of precipitation & heat of neutralization.",
        ms: "Tindak balas eksotermik/endotermik, haba pemendakan & haba peneutralan.",
      },
      spmFrequency: "High",
      lessons: [
        {
          id: "chem-f5-3-l1",
          title: { en: "Exothermic & ΔH Calculations", ms: "Eksotermik & Pengiraan ΔH" },
          questions: [
            {
              id: "chem-extra-q2",
              type: "SELECT",
              yearTag: "SPM 2024",
              question: {
                en: "In an exothermic reaction, what is the sign of ΔH and what happens to surrounding temperature?",
                ms: "Dalam tindak balas eksotermik, apakah tanda ΔH dan perubahan suhu persekitaran?",
              },
              options: [
                { id: "a", text: { en: "ΔH is negative (-); temperature increases", ms: "ΔH bernilai negatif (-); suhu meningkat" }, correct: true },
                { id: "b", text: { en: "ΔH is positive (+); temperature decreases", ms: "ΔH positif (+); suhu menurun" }, correct: false },
                { id: "c", text: { en: "ΔH is zero; no temperature change", ms: "ΔH sifar; tiada perubahan suhu" }, correct: false },
                { id: "d", text: { en: "ΔH is negative (-); temperature decreases", ms: "ΔH negatif (-); suhu menurun" }, correct: false },
              ],
              explanation: {
                en: "Exothermic reactions release heat to the surroundings (T rises) and products have lower energy than reactants (ΔH < 0).",
                ms: "Eksotermik membebaskan haba ke persekitaran (suhu naik) dan nilai ΔH adalah negatif.",
              },
            },
          ],
        },
      ],
    },
  ],
  biology: [
    {
      id: "bio-f4-5",
      form: 4,
      chapterNumber: 5,
      title: { en: "Metabolism and Enzymes", ms: "Bab 5: Metabolisme dan Enzim" },
      description: {
        en: "Lock and key hypothesis, temperature/pH effects & enzyme immobilization.",
        ms: "Hipotesis mangga dan kunci, kesan suhu/pH & enzim tersekat gerak.",
      },
      spmFrequency: "Very High",
      lessons: [
        {
          id: "bio-f4-5-l1",
          title: { en: "Enzyme Action & Denaturation", ms: "Tindakan Enzim & Penyahaslian" },
          questions: [
            {
              id: "bio-extra-q1",
              type: "SELECT",
              yearTag: "SPM 2023",
              question: {
                en: "Why does enzyme activity drop sharply above 60°C?",
                ms: "Mengapakah aktiviti enzim menurun mendadak melebihi suhu 60°C?",
              },
              options: [
                { id: "a", text: { en: "Enzyme denatures and its active site loses its 3D shape", ms: "Enzim mengalami penyahaslian dan tapak aktif berubah bentuk" }, correct: true },
                { id: "b", text: { en: "Enzyme freezes", ms: "Enzim membeku" }, correct: false },
                { id: "c", text: { en: "Substrate turns into ATP", ms: "Substrat bertukar menjadi ATP" }, correct: false },
                { id: "d", text: { en: "pH turns neutral", ms: "pH menjadi neutral" }, correct: false },
              ],
              explanation: {
                en: "High heat breaks hydrogen/ionic bonds in the protein, irreversibly altering the active site shape (denaturation).",
                ms: "Suhu tinggi memutuskan ikatan dalam molekul enzim, mengubah bentuk tapak aktif secara kekal (penyahaslian).",
              },
            },
          ],
        },
      ],
    },
    {
      id: "bio-f5-9",
      form: 5,
      chapterNumber: 9,
      title: { en: "Ecosystem", ms: "Bab 9: Ekosistem" },
      description: {
        en: "Mangrove swamp adaptation, colonisation & succession, population quadrat sampling.",
        ms: "Penyesuaian paya bakau, pengkolonian & sesaran serta pensampelan kuadrat.",
      },
      spmFrequency: "High",
      lessons: [
        {
          id: "bio-f5-9-l1",
          title: { en: "Mangrove Roots & Succession", ms: "Akar Bakau & Sesaran" },
          questions: [
            {
              id: "bio-extra-q2",
              type: "KBAT",
              yearTag: "SPM 2024",
              question: {
                en: "What is the role of pneumatophore (breathing) roots in Avicennia sp. mangrove trees?",
                ms: "Apakah fungsi akar pneumatofor pada pokok bakau Avicennia sp.?",
              },
              options: [
                { id: "a", text: { en: "Gaseous exchange (oxygen uptake) in waterlogged muddy soil", ms: "Pertukaran gas (menyerap oksigen) dalam tanah berlumpur kekurangan oksigen" }, correct: true },
                { id: "b", text: { en: "Attracting pollinators", ms: "Menarik agen pendebungaan" }, correct: false },
                { id: "c", text: { en: "Photosynthesis in deep shade", ms: "Fotosintesis di bawah air" }, correct: false },
                { id: "d", text: { en: "Storing starch reserves", ms: "Menyimpan kanji" }, correct: false },
              ],
              explanation: {
                en: "Pneumatophores grow vertically upwards out of anaerobic mud with lenticels for oxygen diffusion.",
                ms: "Akar pneumatofor tumbuh tegak ke atas lumpur dan mempunyai lentisel untuk pertukaran gas oksigen.",
              },
            },
          ],
        },
      ],
    },
  ],
  addmaths: [
    {
      id: "add-f4-4",
      form: 4,
      chapterNumber: 4,
      title: { en: "Indices, Surds & Logarithms", ms: "Bab 4: Indeks, Surd dan Logaritma" },
      description: {
        en: "Laws of indices, rationalising surds & change of base in logarithms.",
        ms: "Hukum indeks, merasionalkan penyebut surd & penukaran asas logaritma.",
      },
      spmFrequency: "Very High",
      lessons: [
        {
          id: "add-f4-4-l1",
          title: { en: "Laws of Logarithms", ms: "Hukum Logaritma" },
          questions: [
            {
              id: "add-extra-q1",
              type: "SELECT",
              yearTag: "SPM 2023",
              question: {
                en: "Simplify log₃ 18 - log₃ 2.",
                ms: "Permudahkan log₃ 18 - log₃ 2.",
              },
              options: [
                { id: "a", text: { en: "2", ms: "2" }, correct: true },
                { id: "b", text: { en: "3", ms: "3" }, correct: false },
                { id: "c", text: { en: "9", ms: "9" }, correct: false },
                { id: "d", text: { en: "16", ms: "16" }, correct: false },
              ],
              explanation: {
                en: "log₃(18 / 2) = log₃ 9 = log₃(3²) = 2.",
                ms: "log₃(18 / 2) = log₃ 9 = 2.",
              },
            },
          ],
        },
      ],
    },
    {
      id: "add-f5-3",
      form: 5,
      chapterNumber: 3,
      title: { en: "Integration", ms: "Bab 3: Pengamiran" },
      description: {
        en: "Indefinite & definite integrals, area under curves & volume of revolution.",
        ms: "Kamiran tak tentu/tentu, luas di bawah lengkung & isi padu kisaran.",
      },
      spmFrequency: "Very High",
      lessons: [
        {
          id: "add-f5-3-l1",
          title: { en: "Definite Integrals & Area", ms: "Kamiran Tentu & Luas" },
          questions: [
            {
              id: "add-extra-q2",
              type: "KBAT",
              yearTag: "SPM 2024",
              question: {
                en: "Find the area bounded by the curve y = 3x², the x-axis, and lines x = 0 and x = 2.",
                ms: "Cari luas rantau yang dibatasi oleh lengkung y = 3x², paksi-x, dan garis x = 0 hingga x = 2.",
              },
              options: [
                { id: "a", text: { en: "8 units²", ms: "8 unit²" }, correct: true },
                { id: "b", text: { en: "12 units²", ms: "12 unit²" }, correct: false },
                { id: "c", text: { en: "4 units²", ms: "4 unit²" }, correct: false },
                { id: "d", text: { en: "6 units²", ms: "6 unit²" }, correct: false },
              ],
              explanation: {
                en: "∫₀² 3x² dx = [x³]₀² = 2³ - 0³ = 8.",
                ms: "∫₀² 3x² dx = [x³]₀² = 8 - 0 = 8.",
              },
            },
          ],
        },
      ],
    },
  ],
};
