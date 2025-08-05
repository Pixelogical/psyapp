// ─── app/api/therapist-schedule/route.js ───

import { NextRequest, NextResponse } from "next/server";
import path from "path";
import { promises as fs } from "fs";

// ✅ Use Node.js runtime since we need `fs`
export const runtime = "nodejs";

/** GET handler (unchanged) **/
export async function GET() {
  return NextResponse.json({ message: "Hello from Next.js API!" });
}

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch (err) {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const { schedule } = payload;
  if (!schedule || typeof schedule !== "object") {
    return NextResponse.json(
      { error: "No schedule provided or invalid format" },
      { status: 400 }
    );
  }

  const filePath = path.join(
    process.cwd(),
    "public",
    "database",
    "temp2.json"
  );

  try {
    const content = JSON.stringify({ schedule }, null, 2);
    await fs.writeFile(filePath, content, "utf8");
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("File write error:", err);
    return NextResponse.json(
      { error: "Failed to write schedule to disk" },
      { status: 500 }
    );
  }
}
