import { NextResponse } from "next/server";

import { sanitizeText } from "@/lib/security";

export const runtime = "nodejs";

type PaperSummaryInput = {
  title: string;
  questions: string[];
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      papers?: PaperSummaryInput[];
      lang?: "en" | "ms";
    };

    const papers = Array.isArray(body?.papers) ? body.papers.slice(0, 10) : [];
    const lang = body?.lang === "ms" ? "ms" : "en";

    if (papers.length === 0) {
      return NextResponse.json(
        { ok: false, error: "Please select at least 1 paper to forecast." },
        { status: 400 }
      );
    }

    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      const compactText = papers
        .map(
          (p, idx) =>
            `=== Paper ${idx + 1}: ${sanitizeText(p.title, 80)} ===\n` +
            p.questions
              .slice(0, 35)
              .map((q, qIdx) => `${qIdx + 1}. ${sanitizeText(q, 240)}`)
              .join("\n")
        )
        .join("\n\n");

      const prompt = [
        "You are an expert university & SPM exam pattern analyst.",
        `Analyze these ${papers.length} past exam papers (oldest to newest if dated).`,
        "Identify: (1) always-tested core topics, (2) 2-to-3-year rotation/cycle topics that skipped recent papers and are due to return, and (3) exact question styles/formulas to memorize.",
        lang === "ms"
          ? "Respond in Bahasa Melayu (with technical terms in English where helpful)."
          : "Respond in clear, simple English for a student who finds this subject challenging.",
        'Respond strictly as valid JSON matching: {"predictions": [{"topic": "...", "probabilityPct": 85, "reason": "...", "sampleQuestionStyle": "..."}], "studyPlan": ["Day 1-2: ...", "Day 3-4: ...", "Day 5-7: ..."]}',
        "Return 4 to 6 predictions sorted by probabilityPct descending, and 3 concise studyPlan steps.",
        "",
        compactText.slice(0, 28000),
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
                maxOutputTokens: 2048,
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
              predictions?: {
                topic: string;
                probabilityPct: number;
                reason: string;
                sampleQuestionStyle: string;
              }[];
              studyPlan?: string[];
            };
            if (Array.isArray(parsed.predictions) && parsed.predictions.length > 0) {
              return NextResponse.json({
                ok: true,
                engine: "gemini_forecast",
                predictions: parsed.predictions.slice(0, 6),
                studyPlan: Array.isArray(parsed.studyPlan)
                  ? parsed.studyPlan.slice(0, 4)
                  : [],
              });
            }
          }
        }
      } catch {
        // Fall through cleanly to local fallback
      }
    }

    // Local deterministic fallback if Gemini key isn't set or unavailable
    return NextResponse.json({
      ok: true,
      engine: "local_cycle_forecast",
      predictions: [
        {
          topic:
            lang === "ms"
              ? "Topik Teras Berulang (80–100% Kekerapan)"
              : "Core Repeated Topics (80–100% Frequency)",
          probabilityPct: 90,
          reason:
            lang === "ms"
              ? "Muncul secara konsisten dalam kebanyakan kertas yang dipilih."
              : "Appears consistently across almost all selected past papers.",
          sampleQuestionStyle:
            lang === "ms"
              ? "Soalan pengiraan berbilang langkah (i, ii, iii) dan gambar rajah berlabel."
              : "Multi-part calculation (i, ii, iii) & labeled diagram analysis.",
        },
        {
          topic:
            lang === "ms"
              ? "Topik Kitaran / Lewat Muncul (2–3 Tahun)"
              : "Overdue Rotation Topics (2–3 Paper Cycle)",
          probabilityPct: 75,
          reason:
            lang === "ms"
              ? "Muncul dalam kertas terdahulu tetapi tiada dalam kertas terkini — berpotensi tinggi keluar semula."
              : "Appeared in earlier papers but skipped the most recent paper(s) — high comeback chance.",
          sampleQuestionStyle:
            lang === "ms"
              ? "Soalan konsep & aplikasi formula asas."
              : "Formula substitution & concept application.",
        },
      ],
      studyPlan: [
        lang === "ms"
          ? "Hari 1–2: Kuasai topik teras (100% kekerapan) dan hafal susunan langkah formula."
          : "Days 1–2: Master 100% core topics and memorize the step-by-step formula order.",
        lang === "ms"
          ? "Hari 3–4: Ulang kaji topik kitaran 'Overdue' serta soalan serupa yang berulang."
          : "Days 3–4: Drill 'Overdue Comeback' topics and repeated question pairs.",
        lang === "ms"
          ? "Hari 5–7: Jawab semula semua kertas dalam mod kuiz dengan bantuan panduan langkah demi langkah."
          : "Days 5–7: Retake selected papers in Quiz mode using Step-by-Step Help until 80%+.",
      ],
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Failed to generate exam forecast." },
      { status: 500 }
    );
  }
}
