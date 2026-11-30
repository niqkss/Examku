"use client";

import type { Language } from "@/lib/i18n";

type DiagramSpec = {
  title: { en: string; ms: string };
  accentClass: string;
  render: (lang: Language) => React.ReactNode;
};

const DIAGRAMS: Record<string, DiagramSpec> = {
  "bio-cell": {
    title: { en: "Cell Structure & Organelles", ms: "Struktur Sel & Organel" },
    accentClass: "border-emerald-200 bg-emerald-50/50",
    render: (lang) => (
      <svg viewBox="0 0 420 140" className="mx-auto w-full max-w-md">
        {/* Plant/Eukaryotic Cell Wall & Membrane */}
        <rect x="35" y="14" width="210" height="112" rx="22" fill="#dcfce7" stroke="#15803d" strokeWidth="3" />
        <rect x="43" y="22" width="194" height="96" rx="16" fill="#f0fdf4" stroke="#22c55e" strokeWidth="1.8" strokeDasharray="4 2" />
        {/* Nucleus */}
        <circle cx="95" cy="70" r="24" fill="#c084fc" fillOpacity="0.35" stroke="#7e22ce" strokeWidth="2" />
        <circle cx="95" cy="70" r="8" fill="#7e22ce" />
        {/* Vacuole */}
        <ellipse cx="165" cy="52" rx="42" ry="20" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.8" />
        {/* Mitochondrion */}
        <ellipse cx="155" cy="96" rx="22" ry="10" fill="#fed7aa" stroke="#ea580c" strokeWidth="1.8" />
        <path d="M138,96 Q145,90 150,96 T162,96 T172,96" fill="none" stroke="#c2410c" strokeWidth="1.5" />
        {/* Chloroplast */}
        <ellipse cx="206" cy="92" rx="18" ry="9" fill="#86efac" stroke="#15803d" strokeWidth="1.8" />
        <line x1="196" y1="92" x2="216" y2="92" stroke="#166534" strokeWidth="1.5" />
        {/* Labels */}
        <g className="fill-slate-700 text-[10px] font-bold">
          <line x1="95" y1="46" x2="275" y2="30" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 2" />
          <text x="280" y="34">{lang === "ms" ? "Nukleus (DNA)" : "Nucleus (DNA)"}</text>
          <line x1="207" y1="52" x2="275" y2="56" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 2" />
          <text x="280" y="60">{lang === "ms" ? "Vakuol" : "Vacuole"}</text>
          <line x1="177" y1="96" x2="275" y2="84" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 2" />
          <text x="280" y="88">{lang === "ms" ? "Mitokondria (ATP)" : "Mitochondria (ATP)"}</text>
          <line x1="224" y1="92" x2="275" y2="110" stroke="#64748b" strokeWidth="1.2" strokeDasharray="3 2" />
          <text x="280" y="114">{lang === "ms" ? "Kloroplas" : "Chloroplast"}</text>
        </g>
      </svg>
    ),
  },

  "bio-heart": {
    title: { en: "Human Heart & Double Circulation", ms: "Jantung Manusia & Peredaran Darah" },
    accentClass: "border-rose-200 bg-rose-50/50",
    render: (lang) => (
      <svg viewBox="0 0 420 140" className="mx-auto w-full max-w-md">
        {/* Right & Left Sides */}
        <path d="M135,34 C115,24 95,42 100,66 C105,92 135,115 155,122 C175,115 205,92 210,66 C215,42 195,24 175,34 L155,44 Z" fill="#fecdd3" stroke="#be123c" strokeWidth="2.5" />
        {/* Septum */}
        <line x1="155" y1="46" x2="155" y2="118" stroke="#9f1239" strokeWidth="2.5" />
        {/* Deoxygenated (Right side of heart = left on diagram) */}
        <rect x="112" y="48" width="34" height="24" rx="6" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="1.5" />
        <rect x="114" y="78" width="32" height="26" rx="6" fill="#60a5fa" stroke="#1d4ed8" strokeWidth="1.5" />
        {/* Oxygenated (Left side of heart = right on diagram) */}
        <rect x="164" y="48" width="34" height="24" rx="6" fill="#fca5a5" stroke="#b91c1c" strokeWidth="1.5" />
        <rect x="164" y="78" width="32" height="26" rx="6" fill="#f87171" stroke="#b91c1c" strokeWidth="1.5" />
        {/* Aorta & Vena Cava */}
        <path d="M175,34 V16 H195" fill="none" stroke="#dc2626" strokeWidth="4" strokeLinecap="round" />
        <path d="M128,34 V16 H108" fill="none" stroke="#2563eb" strokeWidth="4" strokeLinecap="round" />
        <g className="fill-slate-800 text-[10px] font-extrabold">
          <text x="129" y="63" textAnchor="middle">RA</text>
          <text x="130" y="95" textAnchor="middle">RV</text>
          <text x="181" y="63" textAnchor="middle">LA</text>
          <text x="180" y="95" textAnchor="middle">LV</text>
        </g>
        <g className="fill-slate-700 text-[10px] font-bold">
          <text x="235" y="34" fill="#dc2626">● {lang === "ms" ? "Beroksigen (Aorta)" : "Oxygenated (Aorta)"}</text>
          <text x="235" y="56" fill="#2563eb">● {lang === "ms" ? "Terdeoksigen (Vena Kava)" : "Deoxygenated (Vena Cava)"}</text>
          <text x="235" y="82">{lang === "ms" ? "Ventrikel kiri berdinding tebal" : "Thick-walled Left Ventricle"}</text>
          <text x="235" y="102">{lang === "ms" ? "Injap bikuspid & trikuspid" : "Bicuspid & tricuspid valves"}</text>
        </g>
      </svg>
    ),
  },

  "bio-lungs": {
    title: { en: "Alveolus & Gaseous Exchange", ms: "Alveolus & Pertukaran Gas" },
    accentClass: "border-sky-200 bg-sky-50/50",
    render: (lang) => (
      <svg viewBox="0 0 420 140" className="mx-auto w-full max-w-md">
        {/* Bronchiole & Alveolar sac */}
        <path d="M115,16 V42 C90,46 78,68 85,88 C92,108 118,118 140,110 C162,118 188,105 190,82 C192,62 175,44 150,42 V16" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
        {/* Blood capillary */}
        <path d="M40,122 Q138,136 235,122" fill="none" stroke="#ef4444" strokeWidth="8" strokeLinecap="round" opacity="0.85" />
        <path d="M40,122 Q105,131 138,129" fill="none" stroke="#3b82f6" strokeWidth="8" strokeLinecap="round" opacity="0.85" />
        {/* O2 and CO2 diffusion arrows */}
        <path d="M122,74 V112" stroke="#16a34a" strokeWidth="2.5" strokeDasharray="3 2" />
        <text x="108" y="96" className="fill-emerald-700 text-[11px] font-extrabold">O₂ ↓</text>
        <path d="M156,112 V74" stroke="#9333ea" strokeWidth="2.5" strokeDasharray="3 2" />
        <text x="162" y="96" className="fill-purple-700 text-[11px] font-extrabold">CO₂ ↑</text>
        <g className="fill-slate-700 text-[10px] font-bold">
          <text x="235" y="38">{lang === "ms" ? "Dinding 1 sel tebal" : "1-cell thick wall"}</text>
          <text x="235" y="60">{lang === "ms" ? "Permukaan lembap" : "Moist inner surface"}</text>
          <text x="235" y="82">{lang === "ms" ? "Jaringan kapilari darah" : "Dense capillary network"}</text>
          <text x="235" y="104">{lang === "ms" ? "Luas permukaan besar" : "Large surface area"}</text>
        </g>
      </svg>
    ),
  },

  "bio-kidney": {
    title: { en: "Nephron & Osmoregulation", ms: "Nefron & Pengosmokawalaturan" },
    accentClass: "border-amber-200 bg-amber-50/50",
    render: (lang) => (
      <svg viewBox="0 0 420 140" className="mx-auto w-full max-w-md">
        {/* Bowman's capsule + Glomerulus */}
        <path d="M62,38 C42,38 38,76 62,76 C75,76 80,68 84,64" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
        <circle cx="64" cy="57" r="10" fill="#fca5a5" stroke="#dc2626" strokeWidth="2" />
        {/* Loop of Henle & Collecting Duct */}
        <path d="M84,60 H125 V114 C125,124 155,124 155,114 V44 H200 V120" fill="none" stroke="#eab308" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <g className="fill-slate-700 text-[10px] font-bold">
          <text x="34" y="24">{lang === "ms" ? "Glomerulus (Ultraturasan)" : "Glomerulus (Ultrafiltration)"}</text>
          <text x="115" y="34">{lang === "ms" ? "Liku Henle" : "Loop of Henle"}</text>
          <text x="195" y="34">{lang === "ms" ? "Duktus Pengumpul" : "Collecting Duct"}</text>
          <text x="238" y="68">{lang === "ms" ? "• Penyerapan semula glukosa" : "• Glucose reabsorption"}</text>
          <text x="238" y="88">{lang === "ms" ? "• Kawalan ADH (air)" : "• ADH water regulation"}</text>
          <text x="238" y="108">{lang === "ms" ? "• Rembesan urea" : "• Urea excretion"}</text>
        </g>
      </svg>
    ),
  },

  "bio-neuron": {
    title: { en: "Neuron & Reflex Arc", ms: "Neuron & Arka Refleks" },
    accentClass: "border-indigo-200 bg-indigo-50/50",
    render: (lang) => (
      <svg viewBox="0 0 420 140" className="mx-auto w-full max-w-md">
        {/* Soma */}
        <circle cx="75" cy="70" r="20" fill="#c7d2fe" stroke="#4338ca" strokeWidth="2.5" />
        <circle cx="75" cy="70" r="7" fill="#4338ca" />
        {/* Dendrites */}
        <path d="M58,58 L36,42 M55,70 L30,70 M58,82 L36,98" stroke="#4338ca" strokeWidth="2.2" strokeLinecap="round" />
        {/* Axon + Myelin Sheath */}
        <line x1="95" y1="70" x2="290" y2="70" stroke="#4338ca" strokeWidth="3" />
        {[115, 160, 205, 250].map((x) => (
          <rect key={x} x={x} y="59" width="34" height="22" rx="8" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.8" />
        ))}
        {/* Axon terminal & Synapse */}
        <path d="M290,70 L322,52 M290,70 L326,70 M290,70 L322,88" stroke="#4338ca" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="332" cy="70" r="4" fill="#ef4444" />
        <g className="fill-slate-700 text-[10px] font-bold">
          <text x="44" y="28">{lang === "ms" ? "Dendrit" : "Dendrites"}</text>
          <text x="195" y="45" textAnchor="middle">{lang === "ms" ? "Salut Mielin (Penebat)" : "Myelin Sheath"}</text>
          <text x="335" y="54">{lang === "ms" ? "Sinaps" : "Synapse"}</text>
          <text x="195" y="114" textAnchor="middle" fill="#4338ca">
            {lang === "ms" ? "Arah impuls saraf →" : "Nerve impulse direction →"}
          </text>
        </g>
      </svg>
    ),
  },

  "bio-dna": {
    title: { en: "DNA, Genetics & Cell Division", ms: "DNA, Genetik & Pembahagian Sel" },
    accentClass: "border-teal-200 bg-teal-50/50",
    render: (lang) => (
      <svg viewBox="0 0 420 140" className="mx-auto w-full max-w-md">
        {/* DNA Double Helix */}
        <path d="M45,32 Q85,12 125,32 T205,32 T285,32" fill="none" stroke="#0d9488" strokeWidth="3.5" />
        <path d="M45,88 Q85,108 125,88 T205,88 T285,88" fill="none" stroke="#2563eb" strokeWidth="3.5" />
        {[65, 95, 125, 155, 185, 215, 245, 275].map((x, idx) => (
          <line
            key={x}
            x1={x}
            y1={idx % 2 === 0 ? 30 : 38}
            x2={x}
            y2={idx % 2 === 0 ? 90 : 82}
            stroke={idx % 2 === 0 ? "#f59e0b" : "#ec4899"}
            strokeWidth="2.5"
          />
        ))}
        <text x="165" y="120" textAnchor="middle" className="fill-slate-700 text-[10px] font-bold">
          {lang === "ms" ? "Pasangan Bes: A–T, C–G (Nukleotida)" : "Base Pairing: A–T, C–G (Nucleotides)"}
        </text>
        <text x="315" y="56" className="fill-teal-700 text-[10px] font-extrabold">2n → 2n (Mitosis)</text>
        <text x="315" y="76" className="fill-blue-700 text-[10px] font-extrabold">2n → n (Meiosis)</text>
      </svg>
    ),
  },

  "bio-membrane": {
    title: { en: "Plasma Membrane & Transport", ms: "Membran Plasma & Pengangkutan" },
    accentClass: "border-lime-200 bg-lime-50/50",
    render: (lang) => (
      <svg viewBox="0 0 420 140" className="mx-auto w-full max-w-md">
        {/* Phospholipid Bilayer */}
        {[40, 62, 84, 106, 174, 196, 218, 240, 262].map((x) => (
          <g key={x}>
            <circle cx={x} cy="48" r="7" fill="#65a30d" />
            <line x1={x - 2} y1="55" x2={x - 2} y2="70" stroke="#a16207" strokeWidth="1.5" />
            <line x1={x + 2} y1="55" x2={x + 2} y2="70" stroke="#a16207" strokeWidth="1.5" />
            <circle cx={x} cy="92" r="7" fill="#65a30d" />
            <line x1={x - 2} y1="70" x2={x - 2} y2="85" stroke="#a16207" strokeWidth="1.5" />
            <line x1={x + 2} y1="70" x2={x + 2} y2="85" stroke="#a16207" strokeWidth="1.5" />
          </g>
        ))}
        {/* Carrier Protein */}
        <rect x="124" y="38" width="32" height="64" rx="10" fill="#38bdf8" stroke="#0369a1" strokeWidth="2" />
        <path d="M140,18 V120" stroke="#0284c7" strokeWidth="2" strokeDasharray="3 2" />
        <g className="fill-slate-700 text-[10px] font-bold">
          <text x="295" y="54">{lang === "ms" ? "Dwilapisan Fosfolipid" : "Phospholipid Bilayer"}</text>
          <text x="295" y="76">{lang === "ms" ? "Protein Pembawa" : "Carrier Protein"}</text>
          <text x="295" y="98">{lang === "ms" ? "Osmosis / Pengangkutan Aktif" : "Osmosis / Active Transport"}</text>
        </g>
      </svg>
    ),
  },

  "chem-ionic": {
    title: { en: "Chemical Bond: Ionic / Dative", ms: "Ikatan Kimia: Ion / Datif" },
    accentClass: "border-teal-200 bg-teal-50/50",
    render: (lang) => (
      <svg viewBox="0 0 420 140" className="mx-auto w-full max-w-md">
        {/* Brackets [ Na ]+ [ Cl ]- */}
        <path d="M55,26 H42 V108 H55" fill="none" stroke="#0f172a" strokeWidth="2.5" />
        <path d="M135,26 H148 V108 H135" fill="none" stroke="#0f172a" strokeWidth="2.5" />
        <circle cx="95" cy="67" r="28" fill="none" stroke="#0d9488" strokeWidth="2" />
        <text x="95" y="72" textAnchor="middle" className="fill-teal-800 text-sm font-extrabold">Na</text>
        <text x="158" y="34" className="fill-rose-600 text-sm font-extrabold">+</text>

        <path d="M215,26 H202 V108 H215" fill="none" stroke="#0f172a" strokeWidth="2.5" />
        <path d="M315,26 H328 V108 H315" fill="none" stroke="#0f172a" strokeWidth="2.5" />
        <circle cx="265" cy="67" r="34" fill="none" stroke="#0284c7" strokeWidth="2" />
        <text x="265" y="72" textAnchor="middle" className="fill-sky-800 text-sm font-extrabold">Cl</text>
        <text x="338" y="34" className="fill-sky-600 text-sm font-extrabold">−</text>
        {/* Electron dots/crosses */}
        <circle cx="265" cy="33" r="3.5" fill="#0f172a" />
        <circle cx="265" cy="101" r="3.5" fill="#0f172a" />
        <circle cx="231" cy="67" r="3.5" fill="#ef4444" />
        <circle cx="299" cy="67" r="3.5" fill="#0f172a" />
        <text x="210" y="130" textAnchor="middle" className="fill-slate-600 text-[10px] font-bold">
          {lang === "ms" ? "Pemindahan elektron → Daya tarikan elektrostatik" : "Electron transfer → Electrostatic attraction"}
        </text>
      </svg>
    ),
  },

  "chem-covalent": {
    title: { en: "Covalent Bond & Molecular Structure", ms: "Ikatan Kovalen & Struktur Molekul" },
    accentClass: "border-cyan-200 bg-cyan-50/50",
    render: (lang) => (
      <svg viewBox="0 0 420 140" className="mx-auto w-full max-w-md">
        <circle cx="155" cy="64" r="36" fill="#ecfeff" fillOpacity="0.7" stroke="#0891b2" strokeWidth="2.2" />
        <circle cx="215" cy="64" r="36" fill="#f0fdf4" fillOpacity="0.7" stroke="#0d9488" strokeWidth="2.2" />
        <text x="142" y="69" textAnchor="middle" className="fill-cyan-800 text-sm font-extrabold">X</text>
        <text x="228" y="69" textAnchor="middle" className="fill-teal-800 text-sm font-extrabold">Y</text>
        {/* Shared pair */}
        <circle cx="185" cy="56" r="4" fill="#0f172a" />
        <text x="185" y="76" textAnchor="middle" className="fill-rose-600 text-xs font-extrabold">×</text>
        <text x="210" y="122" textAnchor="middle" className="fill-slate-700 text-[10px] font-bold">
          {lang === "ms" ? "Perkongsian pasangan elektron (Ikatan Kovalen)" : "Shared electron pair (Covalent Bond)"}
        </text>
      </svg>
    ),
  },

  "chem-titration": {
    title: { en: "Lab Apparatus: Acid-Base Titration", ms: "Radas Makmal: Pentitratan Asid-Bes" },
    accentClass: "border-teal-200 bg-teal-50/50",
    render: (lang) => (
      <svg viewBox="0 0 420 140" className="mx-auto w-full max-w-md">
        {/* Retort Stand */}
        <line x1="80" y1="126" x2="180" y2="126" stroke="#334155" strokeWidth="3.5" />
        <line x1="95" y1="14" x2="95" y2="126" stroke="#334155" strokeWidth="3.5" />
        <line x1="95" y1="40" x2="144" y2="40" stroke="#475569" strokeWidth="3" />
        {/* Burette */}
        <rect x="144" y="14" width="12" height="58" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
        <line x1="150" y1="72" x2="150" y2="84" stroke="#0284c7" strokeWidth="2" />
        {/* Conical Flask */}
        <path d="M142,88 H158 L174,122 H126 Z" fill="#fce7f3" stroke="#be185d" strokeWidth="2" />
        <g className="fill-slate-700 text-[10px] font-bold">
          <text x="210" y="34">{lang === "ms" ? "Buret (Asid)" : "Burette (Acid)"}</text>
          <text x="210" y="60">{lang === "ms" ? "Kaki Retort & Pengapit" : "Retort Stand & Clamp"}</text>
          <text x="210" y="96">{lang === "ms" ? "Kelalang Kon (Alkali + Penunjuk)" : "Conical Flask (Alkali + Indicator)"}</text>
          <text x="210" y="118" fill="#0d9488">M₁V₁ / a = M₂V₂ / b</text>
        </g>
      </svg>
    ),
  },

  "chem-electrolysis": {
    title: { en: "Electrolysis / Voltaic Cell", ms: "Sel Elektrolisis / Sel Kimia" },
    accentClass: "border-cyan-200 bg-cyan-50/50",
    render: (lang) => (
      <svg viewBox="0 0 420 140" className="mx-auto w-full max-w-md">
        {/* Battery */}
        <line x1="115" y1="20" x2="145" y2="20" stroke="#0f172a" strokeWidth="2.5" />
        <line x1="145" y1="10" x2="145" y2="30" stroke="#0f172a" strokeWidth="3" />
        <line x1="155" y1="15" x2="155" y2="25" stroke="#0f172a" strokeWidth="3" />
        <line x1="155" y1="20" x2="185" y2="20" stroke="#0f172a" strokeWidth="2.5" />
        {/* Beaker & Electrolyte */}
        <path d="M95,48 V124 H205 V48" fill="#e0f2fe" stroke="#334155" strokeWidth="2.5" />
        {/* Electrodes */}
        <rect x="110" y="42" width="12" height="66" fill="#475569" />
        <rect x="178" y="42" width="12" height="66" fill="#475569" />
        <line x1="116" y1="20" x2="116" y2="42" stroke="#0f172a" strokeWidth="2" />
        <line x1="184" y1="20" x2="184" y2="42" stroke="#0f172a" strokeWidth="2" />
        <text x="116" y="38" textAnchor="middle" className="fill-rose-600 text-xs font-extrabold">+</text>
        <text x="184" y="38" textAnchor="middle" className="fill-sky-700 text-xs font-extrabold">−</text>
        <g className="fill-slate-700 text-[10px] font-bold">
          <text x="230" y="52">{lang === "ms" ? "Anod (+): Pengoksidaan" : "Anode (+): Oxidation"}</text>
          <text x="230" y="76">{lang === "ms" ? "Katod (−): Penurunan" : "Cathode (−): Reduction"}</text>
          <text x="230" y="100">{lang === "ms" ? "Elektrolit (Ion bebas bergerak)" : "Electrolyte (Free-moving ions)"}</text>
        </g>
      </svg>
    ),
  },

  "chem-distillation": {
    title: { en: "Lab Apparatus: Heating & Separation", ms: "Radas Makmal: Pemanasan & Pemisahan" },
    accentClass: "border-emerald-200 bg-emerald-50/50",
    render: (lang) => (
      <svg viewBox="0 0 420 140" className="mx-auto w-full max-w-md">
        {/* Boiling tube / Flask */}
        <circle cx="110" cy="72" r="24" fill="#fef3c7" stroke="#b45309" strokeWidth="2.2" />
        <rect x="103" y="28" width="14" height="24" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
        {/* Delivery tube / Condenser */}
        <path d="M117,34 H175 L230,72" fill="none" stroke="#0284c7" strokeWidth="3" />
        <rect x="172" y="36" width="54" height="22" rx="4" transform="rotate(33 172 36)" fill="#bae6fd" fillOpacity="0.55" stroke="#0284c7" strokeWidth="1.5" />
        {/* Flame */}
        <path d="M110,104 Q118,116 110,124 Q102,116 110,104 Z" fill="#f97316" />
        <g className="fill-slate-700 text-[10px] font-bold">
          <text x="260" y="48">{lang === "ms" ? "Termometer (Takat didih)" : "Thermometer (Boiling point)"}</text>
          <text x="260" y="72">{lang === "ms" ? "Kondenser Liebig (Penyejukan)" : "Liebig Condenser"}</text>
          <text x="260" y="96">{lang === "ms" ? "Hasil sulingan tulen" : "Pure distillate collected"}</text>
        </g>
      </svg>
    ),
  },

  "chem-energy": {
    title: { en: "Energy Profile & Reaction Rate Graph", ms: "Graf Profil Tenaga & Kadar Tindak Balas" },
    accentClass: "border-orange-200 bg-orange-50/50",
    render: (lang) => (
      <svg viewBox="0 0 420 140" className="mx-auto w-full max-w-md">
        <line x1="45" y1="16" x2="45" y2="118" stroke="#334155" strokeWidth="2" />
        <line x1="45" y1="118" x2="255" y2="118" stroke="#334155" strokeWidth="2" />
        {/* Exothermic curve */}
        <path d="M55,58 H95 Q135,14 175,92 H240" fill="none" stroke="#ea580c" strokeWidth="3" />
        {/* Catalysed curve */}
        <path d="M95,58 Q135,34 175,92" fill="none" stroke="#16a34a" strokeWidth="2.2" strokeDasharray="4 3" />
        <text x="135" y="16" textAnchor="middle" className="fill-orange-700 text-[10px] font-extrabold">Ea</text>
        <text x="205" y="76" className="fill-rose-700 text-[10px] font-extrabold">ΔH = −ve</text>
        <g className="fill-slate-700 text-[10px] font-bold">
          <text x="275" y="48">{lang === "ms" ? "Tenaga Pengaktifan (Ea)" : "Activation Energy (Ea)"}</text>
          <text x="275" y="72" fill="#16a34a">{lang === "ms" ? "Mangkin merendahkan Ea" : "Catalyst lowers Ea"}</text>
          <text x="275" y="96">{lang === "ms" ? "Eksotermik (ΔH negatif)" : "Exothermic (ΔH < 0)"}</text>
        </g>
      </svg>
    ),
  },

  "chem-periodic": {
    title: { en: "Atomic Structure & Periodic Table", ms: "Struktur Atom & Jadual Berkala" },
    accentClass: "border-violet-200 bg-violet-50/50",
    render: (lang) => (
      <svg viewBox="0 0 420 140" className="mx-auto w-full max-w-md">
        <circle cx="115" cy="70" r="14" fill="#7c3aed" />
        <text x="115" y="74" textAnchor="middle" className="fill-white text-[10px] font-extrabold">p+n</text>
        <circle cx="115" cy="70" r="30" fill="none" stroke="#6d28d9" strokeWidth="1.8" />
        <circle cx="115" cy="70" r="48" fill="none" stroke="#8b5cf6" strokeWidth="1.8" />
        {[85, 145].map((x) => (
          <circle key={x} cx={x} cy="70" r="3.5" fill="#0ea5e9" />
        ))}
        {[67, 163].map((x) => (
          <circle key={x} cx={x} cy="70" r="3.5" fill="#10b981" />
        ))}
        <circle cx="115" cy="22" r="3.5" fill="#10b981" />
        <g className="fill-slate-700 text-[10px] font-bold">
          <text x="200" y="46">{lang === "ms" ? "Nombor Proton = Bilangan Proton" : "Proton Number = No. of Protons"}</text>
          <text x="200" y="70">{lang === "ms" ? "Elektron Valens → Kumpulan" : "Valence Electrons → Group"}</text>
          <text x="200" y="94">{lang === "ms" ? "Bilangan Petala → Kala" : "No. of Shells → Period"}</text>
        </g>
      </svg>
    ),
  },

  "phy-wave": {
    title: { en: "Wave Profile & Optics Ray Diagram", ms: "Profil Gelombang & Rajah Sinar Optik" },
    accentClass: "border-sky-200 bg-sky-50/50",
    render: (lang) => (
      <svg viewBox="0 0 420 140" className="mx-auto w-full max-w-md">
        <line x1="35" y1="70" x2="265" y2="70" stroke="#64748b" strokeWidth="1.5" strokeDasharray="4 3" />
        <path d="M40,70 Q70,18 100,70 T160,70 T220,70 T260,70" fill="none" stroke="#0284c7" strokeWidth="3" />
        {/* Wavelength bracket */}
        <line x1="70" y1="26" x2="190" y2="26" stroke="#dc2626" strokeWidth="1.8" />
        <text x="130" y="20" textAnchor="middle" className="fill-rose-600 text-[11px] font-extrabold">λ</text>
        {/* Amplitude */}
        <line x1="130" y1="70" x2="130" y2="96" stroke="#16a34a" strokeWidth="2" />
        <text x="136" y="88" className="fill-emerald-700 text-[10px] font-extrabold">A</text>
        <g className="fill-slate-700 text-[10px] font-bold">
          <text x="285" y="48">v = f λ</text>
          <text x="285" y="72">n = sin i / sin r</text>
          <text x="285" y="96">{lang === "ms" ? "Panjang gelombang (λ)" : "Wavelength (λ)"}</text>
        </g>
      </svg>
    ),
  },

  "phy-circuit": {
    title: { en: "Electric Circuit & Electromagnetism", ms: "Litar Elektrik & Keelektromagnetan" },
    accentClass: "border-amber-200 bg-amber-50/50",
    render: (lang) => (
      <svg viewBox="0 0 420 140" className="mx-auto w-full max-w-md">
        <rect x="45" y="25" width="180" height="86" rx="6" fill="none" stroke="#334155" strokeWidth="2.5" />
        <rect x="110" y="15" width="50" height="20" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
        <text x="135" y="29" textAnchor="middle" className="fill-amber-900 text-[10px] font-extrabold">EMF (V)</text>
        <rect x="105" y="101" width="60" height="20" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
        <text x="135" y="115" textAnchor="middle" className="fill-sky-900 text-[10px] font-extrabold">R (Ω)</text>
        <circle cx="225" cy="68" r="13" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
        <text x="225" y="72" textAnchor="middle" className="fill-slate-900 text-[10px] font-extrabold">A</text>
        <g className="fill-slate-700 text-[10px] font-bold">
          <text x="260" y="48">V = I R</text>
          <text x="260" y="72">P = V I = I² R</text>
          <text x="260" y="96">{lang === "ms" ? "ε = I(R + r)" : "ε = I(R + r)"}</text>
        </g>
      </svg>
    ),
  },

  "phy-force": {
    title: { en: "Forces, Motion & Pressure", ms: "Daya, Gerakan & Tekanan" },
    accentClass: "border-indigo-200 bg-indigo-50/50",
    render: (lang) => (
      <svg viewBox="0 0 420 140" className="mx-auto w-full max-w-md">
        <line x1="35" y1="112" x2="235" y2="112" stroke="#334155" strokeWidth="2.5" />
        <rect x="105" y="64" width="56" height="46" rx="5" fill="#6366f1" stroke="#312e81" strokeWidth="2" />
        <text x="133" y="91" textAnchor="middle" className="fill-white text-xs font-extrabold">m</text>
        <line x1="165" y1="87" x2="225" y2="87" stroke="#16a34a" strokeWidth="3" />
        <text x="195" y="78" textAnchor="middle" className="fill-emerald-700 text-[10px] font-extrabold">F = ma</text>
        <line x1="133" y1="60" x2="133" y2="24" stroke="#0284c7" strokeWidth="2.5" />
        <text x="140" y="34" className="fill-sky-700 text-[10px] font-extrabold">R / U</text>
        <g className="fill-slate-700 text-[10px] font-bold">
          <text x="258" y="48">P = F / A = hρg</text>
          <text x="258" y="72">F = m(v − u) / t</text>
          <text x="258" y="96">{lang === "ms" ? "Keabadian Momentum" : "Conservation of Momentum"}</text>
        </g>
      </svg>
    ),
  },

  "phy-graph-vt": {
    title: { en: "Kinematics Velocity–Time Graph", ms: "Graf Halaju–Masa (v–t)" },
    accentClass: "border-sky-200 bg-sky-50/50",
    render: (lang) => (
      <svg viewBox="0 0 420 140" className="mx-auto w-full max-w-md">
        <line x1="55" y1="18" x2="55" y2="115" stroke="#334155" strokeWidth="2" />
        <line x1="55" y1="115" x2="255" y2="115" stroke="#334155" strokeWidth="2" />
        <polygon points="55,115 115,40 195,40 235,115" fill="#bae6fd" fillOpacity="0.45" />
        <polyline points="55,115 115,40 195,40 235,115" fill="none" stroke="#0284c7" strokeWidth="3" />
        <text x="42" y="25" className="fill-slate-700 text-[10px] font-extrabold">v</text>
        <text x="252" y="128" className="fill-slate-700 text-[10px] font-extrabold">t</text>
        <g className="fill-slate-700 text-[10px] font-bold">
          <text x="268" y="48">{lang === "ms" ? "Kecerunan = Pecutan (a)" : "Gradient = Acceleration (a)"}</text>
          <text x="268" y="74">{lang === "ms" ? "Luas bawah graf = Sesaran" : "Area under graph = Displacement"}</text>
        </g>
      </svg>
    ),
  },

  "phy-nuclear": {
    title: { en: "Radioactive Half-Life Decay Curve", ms: "Lengkung Reputan Separuh Hayat" },
    accentClass: "border-purple-200 bg-purple-50/50",
    render: (lang) => (
      <svg viewBox="0 0 420 140" className="mx-auto w-full max-w-md">
        <line x1="50" y1="16" x2="50" y2="115" stroke="#334155" strokeWidth="2" />
        <line x1="50" y1="115" x2="255" y2="115" stroke="#334155" strokeWidth="2" />
        <path d="M50,24 Q115,75 245,110" fill="none" stroke="#7c3aed" strokeWidth="3" />
        <circle cx="110" cy="68" r="4" fill="#ef4444" />
        <line x1="50" y1="68" x2="110" y2="68" stroke="#94a3b8" strokeDasharray="3 3" />
        <line x1="110" y1="68" x2="110" y2="115" stroke="#94a3b8" strokeDasharray="3 3" />
        <text x="42" y="26" textAnchor="end" className="fill-slate-700 text-[10px] font-bold">N₀</text>
        <text x="42" y="72" textAnchor="end" className="fill-rose-600 text-[10px] font-bold">½N₀</text>
        <text x="110" y="128" textAnchor="middle" className="fill-slate-700 text-[10px] font-bold">T½</text>
        <text x="270" y="64" className="fill-slate-700 text-[10px] font-bold">
          {lang === "ms" ? "N = N₀(½)ⁿ • E = mc²" : "N = N₀(½)ⁿ • E = mc²"}
        </text>
      </svg>
    ),
  },

  "math-parabola": {
    title: { en: "Quadratic & Polynomial Graph", ms: "Graf Fungsi Kuadratik & Polinom" },
    accentClass: "border-amber-200 bg-amber-50/50",
    render: (lang) => (
      <svg viewBox="0 0 420 140" className="mx-auto w-full max-w-md">
        <line x1="145" y1="14" x2="145" y2="124" stroke="#334155" strokeWidth="2" />
        <line x1="45" y1="92" x2="245" y2="92" stroke="#334155" strokeWidth="2" />
        <path d="M75,120 Q145,-12 215,120" fill="none" stroke="#d97706" strokeWidth="3" />
        <circle cx="145" cy="54" r="4" fill="#dc2626" />
        <g className="fill-slate-700 text-[10px] font-bold">
          <text x="260" y="48">y = ax² + bx + c</text>
          <text x="260" y="72">{lang === "ms" ? "Titik pusingan (Maks/Min)" : "Turning point (Max/Min)"}</text>
          <text x="260" y="96">{lang === "ms" ? "Punca di paksi-x (y = 0)" : "Roots on x-axis (y = 0)"}</text>
        </g>
      </svg>
    ),
  },

  "math-trig": {
    title: { en: "Trigonometric & Calculus Curve", ms: "Graf Trigonometri & Kalkulus" },
    accentClass: "border-violet-200 bg-violet-50/50",
    render: (lang) => (
      <svg viewBox="0 0 420 140" className="mx-auto w-full max-w-md">
        <line x1="45" y1="16" x2="45" y2="120" stroke="#334155" strokeWidth="2" />
        <line x1="45" y1="70" x2="255" y2="70" stroke="#334155" strokeWidth="2" />
        <path d="M45,70 Q85,18 125,70 T205,70 T250,44" fill="none" stroke="#7c3aed" strokeWidth="3" />
        <g className="fill-slate-700 text-[10px] font-bold">
          <text x="268" y="48">y = a sin bx + c</text>
          <text x="268" y="72">{lang === "ms" ? "Kala = 360° / b" : "Period = 360° / b"}</text>
          <text x="268" y="96">dy/dx = 0 ({lang === "ms" ? "pegun" : "stationary"})</text>
        </g>
      </svg>
    ),
  },

  "math-geometry": {
    title: { en: "Geometry, Vectors & 3D Shapes", ms: "Geometri, Vektor & Bentuk 3D" },
    accentClass: "border-amber-200 bg-amber-50/50",
    render: (lang) => (
      <svg viewBox="0 0 420 140" className="mx-auto w-full max-w-md">
        <polygon points="60,115 200,115 110,28" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
        <line x1="110" y1="28" x2="110" y2="115" stroke="#dc2626" strokeWidth="1.8" strokeDasharray="4 3" />
        <rect x="110" y="103" width="12" height="12" fill="none" stroke="#334155" strokeWidth="1.5" />
        <text x="172" y="108" className="fill-amber-800 text-[11px] font-extrabold">θ</text>
        <g className="fill-slate-700 text-[10px] font-bold">
          <text x="242" y="48">a² + b² = c²</text>
          <text x="242" y="72">{lang === "ms" ? "Sudut dongakan / tunduk" : "Angle of elevation / depression"}</text>
          <text x="242" y="96">V = ⅓ × A × h</text>
        </g>
      </svg>
    ),
  },

  "math-lp": {
    title: { en: "Linear Inequalities & Shaded Region", ms: "Ketaksamaan Linear & Rantau Berlorek" },
    accentClass: "border-emerald-200 bg-emerald-50/50",
    render: (lang) => (
      <svg viewBox="0 0 420 140" className="mx-auto w-full max-w-md">
        <line x1="55" y1="18" x2="55" y2="118" stroke="#334155" strokeWidth="2" />
        <line x1="55" y1="118" x2="235" y2="118" stroke="#334155" strokeWidth="2" />
        <polygon points="55,118 55,58 125,58 175,118" fill="#bbf7d0" fillOpacity="0.7" />
        <line x1="45" y1="58" x2="205" y2="58" stroke="#0284c7" strokeWidth="2" />
        <line x1="95" y1="22" x2="195" y2="124" stroke="#dc2626" strokeWidth="2" />
        <text x="102" y="96" className="fill-emerald-900 text-sm font-extrabold">R</text>
        <g className="fill-slate-700 text-[10px] font-bold">
          <text x="255" y="54">{lang === "ms" ? "Rantau Tersaur (R)" : "Feasible Region (R)"}</text>
          <text x="255" y="78">{lang === "ms" ? "Garis padu (≤, ≥) / putus (<, >)" : "Solid (≤, ≥) / Dashed (<, >)"}</text>
        </g>
      </svg>
    ),
  },

  "math-stats": {
    title: { en: "Sets, Probability & Statistics", ms: "Set, Kebarangkalian & Statistik" },
    accentClass: "border-sky-200 bg-sky-50/50",
    render: (lang) => (
      <svg viewBox="0 0 420 140" className="mx-auto w-full max-w-md">
        <rect x="38" y="18" width="190" height="104" rx="8" fill="#f8fafc" stroke="#475569" strokeWidth="2" />
        <circle cx="105" cy="70" r="34" fill="#bae6fd" fillOpacity="0.65" stroke="#0284c7" strokeWidth="2" />
        <circle cx="155" cy="70" r="34" fill="#fde68a" fillOpacity="0.65" stroke="#d97706" strokeWidth="2" />
        <text x="86" y="74" className="fill-sky-900 text-xs font-extrabold">A</text>
        <text x="172" y="74" className="fill-amber-900 text-xs font-extrabold">B</text>
        <text x="130" y="74" textAnchor="middle" className="fill-slate-900 text-[10px] font-extrabold">A∩B</text>
        <g className="fill-slate-700 text-[10px] font-bold">
          <text x="250" y="54">P(A ∪ B) = P(A) + P(B) − P(A ∩ B)</text>
          <text x="250" y="78">{lang === "ms" ? "Min, Varians & Sisihan Piawai" : "Mean, Variance & Std. Dev."}</text>
        </g>
      </svg>
    ),
  },

  "sej-timeline": {
    title: { en: "Historical Milestone & Nationhood", ms: "Garis Masa Sejarah & Pembinaan Negara" },
    accentClass: "border-rose-200 bg-rose-50/50",
    render: (lang) => (
      <svg viewBox="0 0 420 140" className="mx-auto w-full max-w-md">
        <line x1="35" y1="68" x2="385" y2="68" stroke="#e11d48" strokeWidth="3.5" strokeLinecap="round" />
        {[
          { x: 65, yr: "1400", lbl: lang === "ms" ? "Melaka" : "Malacca" },
          { x: 160, yr: "1948", lbl: "PTM" },
          { x: 255, yr: "1957", lbl: "Merdeka" },
          { x: 350, yr: "1963", lbl: "Malaysia" },
        ].map((item) => (
          <g key={item.yr}>
            <circle cx={item.x} cy="68" r="10" fill="#fff1f2" stroke="#e11d48" strokeWidth="3" />
            <text x={item.x} y="44" textAnchor="middle" className="fill-rose-700 text-xs font-extrabold">
              {item.yr}
            </text>
            <text x={item.x} y="96" textAnchor="middle" className="fill-slate-700 text-[10px] font-bold">
              {item.lbl}
            </text>
          </g>
        ))}
      </svg>
    ),
  },
};

export function selectTopicDiagram(
  subjectId: string,
  questionText = ""
): DiagramSpec {
  const q = questionText.toLowerCase();

  if (subjectId === "biology") {
    if (/(heart|jantung|ventricle|ventrikel|aorta|blood|darah|arter|vein|vena)/.test(q)) {
      return DIAGRAMS["bio-heart"];
    }
    if (/(alveol|lung|peparu|respir|breath|nafas|trachea|trakea|gaseous|pertukaran gas)/.test(q)) {
      return DIAGRAMS["bio-lungs"];
    }
    if (/(kidney|ginjal|nephron|nefron|urin|ultrafiltr|ultraturasan|osmoreg|adh|glomerul)/.test(q)) {
      return DIAGRAMS["bio-kidney"];
    }
    if (/(neuron|synapse|sinaps|axon|akson|reflex|refleks|nerve|saraf|impulse|impuls)/.test(q)) {
      return DIAGRAMS["bio-neuron"];
    }
    if (/(dna|gene|gen|chromosom|kromosom|mitosis|meiosis|allele|alel|inherit|pewarisan)/.test(q)) {
      return DIAGRAMS["bio-dna"];
    }
    if (/(membrane|membran|osmosis|diffusion|resapan|phospholipid|fosfolipid|plasmolysis|plamolisis)/.test(q)) {
      return DIAGRAMS["bio-membrane"];
    }
    return DIAGRAMS["bio-cell"];
  }

  if (subjectId === "chemistry") {
    if (/(titrat|pentitratan|burette|buret|indicator|penunjuk|neutrali|acid|asid|alkali|ph\b)/.test(q)) {
      return DIAGRAMS["chem-titration"];
    }
    if (/(electrolys|elektrolisis|anode|anod|cathode|katod|voltaic|redox|redoks|electrode|elektrod)/.test(q)) {
      return DIAGRAMS["chem-electrolysis"];
    }
    if (/(distill|penyulingan|condenser|kondenser|boiling|didih|heat|haba|fraction|pecahan)/.test(q)) {
      return DIAGRAMS["chem-distillation"];
    }
    if (/(enthalpy|exotherm|endotherm|eksotermik|endotermik|activation|pengaktifan|rate|kadar|catalyst|mangkin)/.test(q)) {
      return DIAGRAMS["chem-energy"];
    }
    if (/(covalent|kovalen|polymer|polimer|alkene|alkena|alkane|alkana|ester|molecule|molekul)/.test(q)) {
      return DIAGRAMS["chem-covalent"];
    }
    if (/(ionic|ionik|dative|datif|ammonium|lattice|kekisi|electrostatic|elektrostatik)/.test(q)) {
      return DIAGRAMS["chem-ionic"];
    }
    return DIAGRAMS["chem-periodic"];
  }

  if (subjectId === "physics") {
    if (/(circuit|litar|resistor|perintang|ohm|volt|current|arus|emf|d\.g\.e|transformer|magnet)/.test(q)) {
      return DIAGRAMS["phy-circuit"];
    }
    if (/(velocity|halaju|acceleration|pecutan|ticker|pita detik|displacement|sesaran|v-t|speed|laju)/.test(q)) {
      return DIAGRAMS["phy-graph-vt"];
    }
    if (/(radioact|radioaktif|half-life|separuh hayat|decay|reputan|isotop|nuclear|nuklear)/.test(q)) {
      return DIAGRAMS["phy-nuclear"];
    }
    if (/(wave|gelombang|lens|kanta|refract|biasan|reflect|pantulan|optic|optik|ray|sinar|frequency|frekuensi)/.test(q)) {
      return DIAGRAMS["phy-wave"];
    }
    return DIAGRAMS["phy-force"];
  }

  if (subjectId === "matematik" || subjectId === "addmaths" || subjectId === "math") {
    if (/(sin|cos|kos|tan|trigon|radian|period|kala|amplitude|amplitud|dy\/dx|integral|kamiran)/.test(q)) {
      return DIAGRAMS["math-trig"];
    }
    if (/(inequalit|ketaksamaan|feasible|tersaur|shaded|lorek|linear programming|pengaturcaraan)/.test(q)) {
      return DIAGRAMS["math-lp"];
    }
    if (/(set|venn|probabilit|kebarangkalian|mean|min|variance|varians|standard|piawai|histogram)/.test(q)) {
      return DIAGRAMS["math-stats"];
    }
    if (/(triangle|segitiga|pyramid|piramid|cuboid|kuboid|circle|bulatan|angle|sudut|bearing|vector|vektor)/.test(q)) {
      return DIAGRAMS["math-geometry"];
    }
    return DIAGRAMS["math-parabola"];
  }

  return DIAGRAMS["sej-timeline"];
}
