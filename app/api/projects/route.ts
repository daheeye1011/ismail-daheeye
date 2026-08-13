import { getProjects } from "@/content/portfolio";
import { json } from "@/lib/http";
import type { ProjectCategory } from "@/types/portfolio";

const categories: ProjectCategory[] = [
  "Professional",
  "Full-Stack",
  "Systems",
  "Tools",
];

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const categoryParam = searchParams.get("category");
  const category = categories.find((item) => item === categoryParam);
  return json(getProjects(category));
}
