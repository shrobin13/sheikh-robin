import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    role: "Full-Stack & Backend",
    stack: ["TypeScript", "Node", "Next.js", "PostgreSQL"],
    status: "open to remote internships",
    shift: "UTC+6 friendly",
  });
}
