import { NextResponse } from "next/server";
import { products } from "@/lib/mock-data";

export async function GET() {
  // Future: replace mock data with Supabase query.
  return NextResponse.json({ products });
}
