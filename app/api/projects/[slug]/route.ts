import { getProjectBySlug } from "@/content/portfolio";
import { errorResponse, json } from "@/lib/http";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return errorResponse("Project not found.", 404);
  }

  return json(project);
}
