import { experience } from "@/content/portfolio";
import { json } from "@/lib/http";

export function GET() {
  return json(experience);
}
