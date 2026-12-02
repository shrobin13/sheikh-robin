import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    projects: 4,
    problemsSolved: 190,
    timezone: "UTC+6",
    status: "open to remote internships",
  });
}
