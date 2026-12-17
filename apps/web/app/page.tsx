import Link from "next/link";
import type { RedirectTarget } from "@repo/shared-types";
import { Typography } from "@repo/ui/core/typography";

const adminUrl = process.env.NEXT_PUBLIC_ADMIN_URL ?? "http://localhost:3001";

const targets: RedirectTarget[] = [
  {
    id: "dev",
    label: "Developer Playground",
    description: "Explore shared UI components, schemas, and quick developer redirects.",
    href: "/playground",
    badge: "/dev -> /playground",
  },
  {
    id: "admin",
    label: "Admin Portal",
    description: "Open the standalone Next.js Admin application.",
    href: adminUrl,
    badge: "Port 3001",
  },
];

export default function WebHomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center gap-8 px-6 py-16">
      <header className="space-y-3">
        <Typography variant="code">apps/web</Typography>
        <Typography variant="h1">Project-Armin Web App</Typography>
        <Typography variant="muted">
          Next.js monorepo with Web, Admin, and Developer source redirects.
        </Typography>
      </header>

      <section className="grid gap-4 sm:grid-cols-2">
        {targets.map((target) => {
          const isExternal = target.href.startsWith("http");
          const cardClass =
            "group rounded-xl border border-neutral-200 bg-white p-6 transition hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-600";

          const content = (
            <>
              <div className="mb-2 flex items-center justify-between">
                <Typography variant="h3">{target.label}</Typography>
                {target.badge ? <Typography variant="code">{target.badge}</Typography> : null}
              </div>
              <Typography variant="muted">{target.description}</Typography>
            </>
          );

          if (isExternal) {
            return (
              <a key={target.id} href={target.href} className={cardClass}>
                {content}
              </a>
            );
          }

          return (
            <Link key={target.id} href={target.href} className={cardClass}>
              {content}
            </Link>
          );
        })}
      </section>
    </main>
  );
}
