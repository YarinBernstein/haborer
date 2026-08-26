import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI, Type } from "@google/genai";
import { JUDGE_SYSTEM_PROMPT, buildUserPrompt } from "@/lib/prompt";
import type { JudgeRequest, JudgeVerdict, Verdict } from "@/lib/types";

export const runtime = "nodejs";

const MAX_IMAGES = 6;
const ALLOWED_MIME_TYPES = new Set(["image/png", "image/jpeg", "image/webp", "image/gif"]);
const MODEL = "gemini-3.5-flash";

const VERDICT_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    winner: { type: Type.STRING, enum: ["red", "blue", "none"] },
    headline: { type: Type.STRING },
    summary: { type: Type.STRING },
    winnerPoints: { type: Type.ARRAY, items: { type: Type.STRING } },
    loserFlaws: { type: Type.ARRAY, items: { type: Type.STRING } },
    closingRemark: { type: Type.STRING },
  },
  required: ["winner", "headline", "summary", "winnerPoints", "loserFlaws", "closingRemark"],
};

function parseVerdict(text: string): JudgeVerdict {
  const parsed = JSON.parse(text);
  const validWinners: Verdict[] = ["red", "blue", "none"];

  if (!validWinners.includes(parsed.winner)) {
    throw new Error("Judge did not return a valid winner");
  }
  return {
    winner: parsed.winner,
    headline: String(parsed.headline ?? ""),
    summary: String(parsed.summary ?? ""),
    winnerPoints: Array.isArray(parsed.winnerPoints) ? parsed.winnerPoints.map(String) : [],
    loserFlaws: Array.isArray(parsed.loserFlaws) ? parsed.loserFlaws.map(String) : [],
    closingRemark: String(parsed.closingRemark ?? ""),
  };
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Server is missing GEMINI_API_KEY. Add it to .env.local and restart the server." },
      { status: 500 }
    );
  }

  let body: JudgeRequest;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { question, redArgument, blueArgument, images } = body;
  const redName = body.redName?.trim() || "הצד האדום";
  const blueName = body.blueName?.trim() || "הצד הכחול";

  if (!redArgument?.trim() && !blueArgument?.trim()) {
    return NextResponse.json(
      { error: "At least one side needs to state their argument before we can judge anything." },
      { status: 400 }
    );
  }

  const safeImages = (images ?? [])
    .filter((img) => ALLOWED_MIME_TYPES.has(img.mimeType))
    .slice(0, MAX_IMAGES);

  const ai = new GoogleGenAI({ apiKey });

  const parts = [
    { text: buildUserPrompt(question, redName, blueName, redArgument, blueArgument) },
    ...safeImages.map((img) => ({
      inlineData: {
        mimeType: img.mimeType,
        data: img.data,
      },
    })),
  ];

  try {
    const response = await ai.models.generateContent({
      model: MODEL,
      contents: [{ role: "user", parts }],
      config: {
        systemInstruction: JUDGE_SYSTEM_PROMPT,
        responseMimeType: "application/json",
        responseSchema: VERDICT_SCHEMA,
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("Judge returned no text response");
    }

    const verdict = parseVerdict(text);
    return NextResponse.json(verdict);
  } catch (err) {
    console.error("Judge error:", err);
    const message = err instanceof Error ? err.message : "Unknown error while reaching the judge.";
    return NextResponse.json({ error: `The judge choked mid-ruling: ${message}` }, { status: 502 });
  }
}
