import { getProjects } from "@/lib/projects-store";
import { ProjectsSection } from "./ProjectsSection";

export async function ProjectsPortal() {
  const projects = await getProjects();
  return <ProjectsSection initialProjects={projects} />;
}
