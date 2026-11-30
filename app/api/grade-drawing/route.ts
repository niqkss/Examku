import { NextResponse } from "next/server";

type GradeDrawingPayload = {
  imageDataUrl: string;
  questionText: string;
  sampleAnswer: string;
  checklist: string[];
  notes?: string;
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as GradeDrawingPayload;
    const geminiKey = process.env.GEMINI_API_KEY;
    const openaiKey = process.env.OPENAI_API_KEY;

    if (!body?.imageDataUrl || (!geminiKey && !openaiKey)) {
      return NextResponse.json({ available: false });
    }

    const rubricPrompt = [
      "You are an official Malaysian SPM Paper 2 examiner.",
      `Question: ${body.questionText}`,
      `Official Skema Marking Key: ${body.sampleAnswer}`,
      `Required Checklist Elements:\n- ${body.checklist.join("\n- ")}`,
      body.notes ? `Student Notes/Labels: ${body.notes}` : "",
      "Inspect ONLY the provided student canvas image strictly. If they wrote something wrong (like just 'H4' for ammonium ion) or omitted required labels, arrows, brackets, charges, curves, or axes, respond with correct: false and explain specifically what is wrong/missing.",
      'Respond strictly as compact JSON: {"correct": boolean, "detected": "what you see drawn", "feedback": "1-2 sentence grading feedback"}',
    ]
      .filter(Boolean)
      .join("\n\n");

    const base64 = body.imageDataUrl.replace(/^data:image\/\w+;base64,/, "");

    if (geminiKey) {
      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  { text: rubricPrompt },
                  { inlineData: { mimeType: "image/png", data: base64 } },
                ],
              },
            ],
            generationConfig: {
              temperature: 0.1,
              responseMimeType: "application/json",
            },
          }),
        }
      );

      if (resp.ok) {
        const json = (await resp.json()) as {
          candidates?: { content?: { parts?: { text?: string }[] } }[];
        };
        const rawText = json.candidates?.[0]?.content?.parts?.[0]?.text;
        if (rawText) {
          const parsed = JSON.parse(rawText) as {
            correct: boolean;
            detected: string;
            feedback: string;
          };
          return NextResponse.json({ available: true, ...parsed });
        }
      }
    }

    if (openaiKey) {
      const resp = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          temperature: 0.1,
          response_format: { type: "json_object" },
          messages: [
            {
              role: "user",
              content: [
                { type: "text", text: rubricPrompt },
                { type: "image_url", image_url: { url: body.imageDataUrl } },
              ],
            },
          ],
        }),
      });

      if (resp.ok) {
        const json = (await resp.json()) as {
          choices?: { message?: { content?: string } }[];
        };
        const rawText = json.choices?.[0]?.message?.content;
        if (rawText) {
          const parsed = JSON.parse(rawText) as {
            correct: boolean;
            detected: string;
            feedback: string;
          };
          return NextResponse.json({ available: true, ...parsed });
        }
      }
    }

    return NextResponse.json({ available: false });
  } catch {
    return NextResponse.json({ available: false });
  }
}
