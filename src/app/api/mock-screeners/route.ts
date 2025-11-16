import { NextResponse } from "next/server";

export async function GET() {
  const data = [
    { symbol: "RELIANCE", price: 2950, rsi: 65, volume: 1200000, sector: "Energy" },
    { symbol: "TCS", price: 3800, rsi: 45, volume: 800000, sector: "IT" },
    { symbol: "HDFCBANK", price: 1650, rsi: 55, volume: 950000, sector: "Banking" },
    { symbol: "INFY", price: 1550, rsi: 72, volume: 600000, sector: "IT" },
  ];

  return NextResponse.json(data);
}
