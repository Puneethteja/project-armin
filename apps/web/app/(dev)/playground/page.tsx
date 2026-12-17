import Link from "next/link";
import { RedirectTargetSchema, type RedirectTarget } from "@repo/shared-types";
import { Typography } from "@repo/ui/core/typography";

const adminUrl = process.env.NEXT_PUBLIC_ADMIN_URL ?? "http://localhost:3001";

const rawSources: RedirectTarget[] = [
  {
    id: "web",
    label: "Web App",
    description: "Main user-facing Next.js application at /",
    href: "/",
    badge: "localhost:3000",
  },
  {
    id: "admin",
    label: "Admin App",
    description: "Admin dashboard Next.js application (also reachable via /admin redirect)",
    href: adminUrl,
    badge: "localhost:3001",
  },
  {
    id: "dev",
    label: "Dev Redirect (/dev)",
    description: "Server-side Next.js redirect from /dev to this /playground route",
    href: "/dev",
    badge: "307 -> /playground",
  },
];

const developerSources = rawSources.map((item) => RedirectTargetSchema.parse(item));

export default function PlaygroundPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center gap-8 px-6 py-16">
      <header className="space-y-3">
        <div className="flex items-center gap-2">
          <Typography variant="code">(dev)/playground</Typography>
          <Typography variant="muted">Developer Source & Redirect Hub</Typography>
        </div>
        <Typography variant="h1">Developer Playground</Typography>
        <Typography variant="muted">
          Quick redirect targets across Web, Admin, and Developer routes, backed by{" "}
          <Typography variant="code">@repo/shared-types</Typography> and{" "}
          <Typography variant="code">@repo/ui</Typography>.
        </Typography>
      </header>

      <section className="grid gap-4">
        {developerSources.map((source) => {
          const isExternal = source.href.startsWith("http");
          const rowClass =
            "flex items-center justify-between rounded-xl border border-neutral-200 bg-white p-5 transition hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-600";

          const inner = (
            <>
              <div className="space-y-1">
                <Typography variant="h3">{source.label}</Typography>
                <Typography variant="muted">{source.description}</Typography>
              </div>
              {source.badge ? <Typography variant="code">{source.badge}</Typography> : null}
            </>
          );

          if (isExternal) {
            return (
              <a key={source.id} href={source.href} className={rowClass}>
                {inner}
              </a>
            );
          }

          return (
            <Link key={source.id} href={source.href} className={rowClass}>
              {inner}
            </Link>
          );
        })}
      </section>
    </main>
  );
}
