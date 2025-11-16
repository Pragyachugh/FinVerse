import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  const prompt = body.prompt as string;

  // Very basic mock "AI" that just echoes and pretends to analyse
  const reply = `This is a mock AI response.\n\nYou asked: "${prompt}".\n\nIn a real version, I would:\n- Analyse your portfolio and market context\n- Explain risks\n- Suggest possible trade ideas (not financial advice).`;

  return NextResponse.json({ reply });
}
