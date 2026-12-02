import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { parseProjectPayload } from "@/lib/project-validation";
import { createProject, getProjects } from "@/lib/projects-store";

export async function GET() {
  const projects = await getProjects();
  return NextResponse.json({ projects });
}

export async function POST(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = parseProjectPayload(body);
    if ("error" in parsed) {
      return NextResponse.json({ error: parsed.error }, { status: 400 });
    }

    const project = await createProject(parsed.data);
    return NextResponse.json({ project }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create project." },
      { status: 400 },
    );
  }
}
