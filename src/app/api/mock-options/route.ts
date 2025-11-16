import { NextResponse } from "next/server";

export async function GET() {
  const data = [
    { strike: 22000, type: "CE", ltp: 120, oi: 15000, iv: 18 },
    { strike: 22000, type: "PE", ltp: 95, oi: 17000, iv: 20 },
    { strike: 22100, type: "CE", ltp: 80, oi: 12000, iv: 17 },
    { strike: 22100, type: "PE", ltp: 130, oi: 19000, iv: 21 },
  ];

  return NextResponse.json(data);
}
