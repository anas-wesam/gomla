import { sql, initDB } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  await initDB();
  const { name, email, phone } = await req.json();
  if (!name || !email || !phone) {
    return NextResponse.json({ error: "بيانات ناقصة" }, { status: 400 });
  }
  await sql`
    INSERT INTO visitors (name, email, phone)
    VALUES (${name}, ${email}, ${phone})
  `;
  return NextResponse.json({ ok: true });
}

export async function GET() {
  await initDB();
  const rows = await sql`SELECT * FROM visitors ORDER BY created_at DESC`;
  return NextResponse.json(rows);
}
