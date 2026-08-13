import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-28 md:px-8">
      <p className="section-label">404</p>
      <h1 className="display mt-4 text-5xl md:text-7xl">Project not found.</h1>
      <p className="mt-6 text-ink-soft">
        That case study does not exist. Browse the work, or start at the beginning.
      </p>
      <div className="mt-8 flex gap-4 text-sm">
        <Link href="/work" className="hover:underline">
          Work
        </Link>
        <Link href="/" className="hover:underline">
          Home
        </Link>
      </div>
    </section>
  );
}
