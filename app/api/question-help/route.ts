import { NextResponse } from "next/server";

import { sanitizeText } from "@/lib/security";

export const runtime = "nodejs";

function buildLocalTutorGuide(question: string, lang: "en" | "ms") {
  const lower = question.toLowerCase();

  if (/\b(wheatstone|thevenin|vth|rth|galvanometer|unbalance)\b/.test(lower)) {
    return {
      patternToMemorize:
        lang === "ms"
          ? "Untuk soalan Jambatan Wheatstone + Galvanometer, sentiasa ikut 4 langkah tetap ini: (1) Cari V_TH -> (2) Cari R_TH -> (3) Cari arus I_g -> (4) Darab I_g dengan kepekaan."
          : "For any Wheatstone Bridge + Galvanometer problem, always memorize this 4-step order: (1) Find V_TH -> (2) Find R_TH -> (3) Find I_g -> (4) Multiply I_g by sensitivity.",
      formulas: [
        "V_TH = V_in × [R3/(R1+R3) − R4/(R2+R4)]",
        "R_TH = (R1 || R3) + (R2 || R4)",
        "I_g = V_TH / (R_TH + R_g)",
        "Deflection = I_g × Current Sensitivity",
      ],
      steps:
        lang === "ms"
          ? [
              "Langkah 1: Senaraikan nilai R1, R2, R3, R4, V_in dan R_g daripada soalan.",
              "Langkah 2: Kira V_TH menggunakan perbezaan pembahagi voltan dua cabang.",
              "Langkah 3: Kira R_TH dengan menggabungkan (R1 || R3) secara sesiri dengan (R2 || R4).",
              "Langkah 4: Bahagikan V_TH dengan (R_TH + R_g) untuk dapat I_g, kemudian darab dengan kepekaan.",
            ]
          : [
              "Step 1: List all given values (R1, R2, R3, R4, V_in, R_g) clearly with their units.",
              "Step 2: Compute V_TH using the voltage-divider difference between the two bridge arms.",
              "Step 3: Compute R_TH by adding the parallel pairs: (R1 || R3) + (R2 || R4).",
              "Step 4: Find I_g = V_TH / (R_TH + R_g), then multiply I_g by sensitivity for deflection.",
            ],
    };
  }

  if (/\b(voltmeter|ammeter|sensitivity|full-scale|deflection)\b/.test(lower)) {
    return {
      patternToMemorize:
        lang === "ms"
          ? "Untuk soalan Meter (Voltmeter / Ammeter): tukarkan unit dahulu (mA -> A, kΩ -> Ω), kemudian guna Hukum Ohm V = I × R."
          : "For Moving-Coil Meter questions: convert units first (mA -> A, kΩ -> Ω), then apply Ohm's Law V = I × R and P = I²R.",
      formulas: [
        "R_total = Sensitivity (Ω/V) × Full-scale Voltage (V)",
        "I_fs = 1 / Sensitivity  (or V_fs / R_total)",
        "V_drop = I_fs × R_internal,   P = I_fs² × R_internal",
      ],
      steps:
        lang === "ms"
          ? [
              "Langkah 1: Tukar semua unit kepada asas SI (kΩ -> ×10³, mA -> ×10⁻³).",
              "Langkah 2: Jika diberi kepekaan (Ω/V), darab dengan voltan skala penuh untuk dapat jumlah rintangan.",
              "Langkah 3: Guna I = V / R atau V = I × R untuk langkah seterusnya.",
            ]
          : [
              "Step 1: Convert all units to base SI (kΩ -> ×10³, mA -> ×10⁻³).",
              "Step 2: If sensitivity (kΩ/V) is given, multiply by full-scale voltage to get total resistance.",
              "Step 3: Apply Ohm's law (I = V / R or V = I × R) and P = I²R for power.",
            ],
    };
  }

  if (/\b(piezoelectric|barium titanate|quartz|transducer|strain|permittivity|capacitance)\b/.test(lower)) {
    return {
      patternToMemorize:
        lang === "ms"
          ? "Untuk soalan Transduser Piezoelektrik: ikut turutan (1) Luas A & Tegasan σ = F/A -> (2) Terikan ε = σ/E -> (3) Cas Q = d × F -> (4) Kapasitans C = ε_r ε_0 A / t."
          : "For Piezoelectric Transducer questions, follow this order: (1) Area A & Stress = F/A -> (2) Strain = Stress / Modulus -> (3) Charge Q = sensitivity × F -> (4) Capacitance C = εA / t.",
      formulas: [
        "Stress (σ) = F / A,   Strain = σ / E",
        "Charge (Q) = Charge Sensitivity (pC/N) × Force (N)",
        "Capacitance (C) = (ε × A) / thickness (t)",
      ],
      steps:
        lang === "ms"
          ? [
              "Langkah 1: Tukar dimensi (mm -> ×10⁻³ m) dan kira luas permukaan A = panjang × lebar.",
              "Langkah 2: Kira tegasan F/A, kemudian bahagi dengan Modulus Keanjalan untuk dapat terikan.",
              "Langkah 3: Kira cas Q = kepekaan cas × daya F, dan kapasitans C = (ε × A) / tebal.",
            ]
          : [
              "Step 1: Convert dimensions from mm to meters (×10⁻³) and compute area A = length × width.",
              "Step 2: Find Stress = F / A, then divide by Modulus of Elasticity to get Strain.",
              "Step 3: Compute Charge Q = sensitivity × F, and Capacitance C = (permittivity × A) / thickness.",
            ],
    };
  }

  if (/\b(thermal noise|boltzmann|rtd|bandwidth|rms)\b/.test(lower)) {
    return {
      patternToMemorize:
        lang === "ms"
          ? "Untuk soalan Hingar Terma (Thermal Noise): SENTIASA tukar suhu °C kepada Kelvin (T = °C + 273.15) sebelum masuk ke formula √(4kTRB)."
          : "For Thermal Noise questions: ALWAYS convert temperature from °C to Kelvin (T = °C + 273.15) before substituting into √(4kTRB).",
      formulas: ["T (K) = T (°C) + 273.15", "V_n,rms = √(4 × k × T × R × B)"],
      steps:
        lang === "ms"
          ? [
              "Langkah 1: Tukar suhu kepada Kelvin: T = °C + 273.15.",
              "Langkah 2: Tukar R kepada Ω (MΩ -> ×10⁶) dan jalur lebar B kepada Hz (kHz -> ×10³).",
              "Langkah 3: Kira 4 × k × T × R × B, kemudian ambil punca kuasa dua (√).",
            ]
          : [
              "Step 1: Convert temperature to Kelvin: T = °C + 273.15.",
              "Step 2: Convert R to Ω (MΩ -> ×10⁶) and bandwidth B to Hz (kHz -> ×10³).",
              "Step 3: Multiply 4 × k × T × R × B, then take the square root (√).",
            ],
    };
  }

  return {
    patternToMemorize:
      lang === "ms"
        ? "Baca soalan dengan teliti, senaraikan kata kunci atau nilai yang diberi, dan hapuskan pilihan jawapan yang jelas salah dahulu."
        : "Break the question down: list what is given, identify the core concept or formula, and eliminate clearly wrong options first.",
    formulas: [],
    steps:
      lang === "ms"
        ? [
            "Langkah 1: Kenal pasti apa yang soalan minta dan unit/kata kunci utama.",
            "Langkah 2: Semak setiap pilihan (A–D) dan buang pilihan yang bercanggah dengan konsep asas.",
            "Langkah 3: Bandingkan baki pilihan dengan teliti sebelum menekan Semak.",
          ]
        : [
            "Step 1: Identify what the question is asking for and highlight key terms or given values.",
            "Step 2: Recall the main rule or formula linking those terms.",
            "Step 3: Eliminate obviously wrong options, then double-check units/logic before clicking Check.",
          ],
  };
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      question?: string;
      options?: string[];
      subjectId?: string;
      lang?: "en" | "ms";
    };

    const question = sanitizeText(body?.question ?? "", 1200);
    const subjectId = sanitizeText(body?.subjectId ?? "", 60);
    const lang = body?.lang === "ms" ? "ms" : "en";
    const options = Array.isArray(body?.options)
      ? body.options.slice(0, 4).map((o) => sanitizeText(o, 250))
      : [];

    if (!question) {
      return NextResponse.json(
        { ok: false, error: "Missing question text." },
        { status: 400 }
      );
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      const prompt = [
        "You are a kind, patient personal tutor helping a student who finds this exam topic difficult.",
        `Subject: ${subjectId || "General / Physics"}.`,
        "Teach her HOW to solve this type of question step by step so she can memorize the method for her exam next week.",
        "IMPORTANT: Do NOT reveal which option letter (A/B/C/D) is correct — guide her through the thinking steps and formulas!",
        lang === "ms"
          ? "Write in clear Bahasa Melayu (keeping standard scientific terms/formulas clear)."
          : "Write in clear, encouraging, simple English.",
        'Respond strictly as valid JSON matching: {"patternToMemorize": "1-2 sentences on the standard method to memorize whenever seeing this question type", "formulas": ["formula 1", "formula 2"], "steps": ["Step 1: ...", "Step 2: ...", "Step 3: ..."]}',
        "",
        `Question: ${question}`,
        options.length > 0 ? `Options:\n${options.join("\n")}` : "",
      ].join("\n");

      try {
        const resp = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: {
                temperature: 0.2,
                maxOutputTokens: 1024,
                responseMimeType: "application/json",
              },
            }),
          }
        );

        if (resp.ok) {
          const json = (await resp.json()) as {
            candidates?: { content?: { parts?: { text?: string }[] } }[];
          };
          const raw = json.candidates?.[0]?.content?.parts?.[0]?.text;
          if (raw) {
            const parsed = JSON.parse(raw) as {
              patternToMemorize?: string;
              formulas?: string[];
              steps?: string[];
            };
            if (parsed.patternToMemorize && Array.isArray(parsed.steps) && parsed.steps.length > 0) {
              return NextResponse.json({
                ok: true,
                engine: "gemini_tutor",
                patternToMemorize: parsed.patternToMemorize,
                formulas: Array.isArray(parsed.formulas) ? parsed.formulas.slice(0, 4) : [],
                steps: parsed.steps.slice(0, 5),
              });
            }
          }
        }
      } catch {
        // Fall back cleanly to local tutor guide
      }
    }

    const local = buildLocalTutorGuide(question, lang);
    return NextResponse.json({
      ok: true,
      engine: "local_tutor",
      ...local,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to build step-by-step guide." },
      { status: 500 }
    );
  }
}
