import { Link, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

const examples = [
  {
    to: '/pokemon/with-loader' as const,
    title: 'Loader (Full SSR)',
    desc: 'Data is fetched on the server via the loader calling a server function. The HTML arrives fully rendered.',
    tag: 'ssr: true (default)',
  },
  {
    to: '/pokemon/client' as const,
    title: 'Client Only',
    desc: 'SSR is disabled. The shell streams down empty, then the client fetches data via the server function.',
    tag: 'ssr: false',
  },
  {
    to: '/pokemon/data-only' as const,
    title: 'Data Only',
    desc: 'The server runs the loader and serializes data, but the component renders only on the client.',
    tag: "ssr: 'data-only'",
  },
] as const

function Home() {
  return (
    <main className="page-wrap px-4 pb-8 pt-14">
      <section className="island-shell rise-in relative overflow-hidden rounded-[2rem] px-6 py-10 sm:px-10 sm:py-14">
        <div className="pointer-events-none absolute -left-20 -top-24 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(79,184,178,0.32),transparent_66%)]" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(47,106,74,0.18),transparent_66%)]" />
        <p className="island-kicker mb-3">TanStack Start</p>
        <h1 className="display-title mb-5 max-w-3xl text-4xl leading-[1.02] font-bold tracking-tight text-[var(--sea-ink)] sm:text-6xl">
          SSR Strategies
        </h1>
        <p className="mb-0 max-w-2xl text-base text-[var(--sea-ink-soft)] sm:text-lg">
          Three ways to load data with server functions. Each route fetches the
          same 20 Pok&eacute;mon, but the <em>when</em> and <em>where</em> of
          rendering differ.
        </p>
      </section>

      <section className="mt-8 grid gap-4 sm:grid-cols-3">
        {examples.map(({ to, title, desc, tag }, i) => (
          <Link
            key={to}
            to={to}
            className="island-shell feature-card rise-in group block rounded-2xl p-5 no-underline"
            style={{ animationDelay: `${i * 90 + 80}ms` }}
          >
            <span className="mb-2 inline-block rounded-full border border-[var(--chip-line)] bg-[var(--chip-bg)] px-2.5 py-1 font-mono text-xs text-[var(--lagoon-deep)]">
              {tag}
            </span>
            <h2 className="mb-2 text-lg font-semibold text-[var(--sea-ink)] group-hover:text-[var(--lagoon-deep)]">
              {title}
            </h2>
            <p className="m-0 text-sm text-[var(--sea-ink-soft)]">{desc}</p>
          </Link>
        ))}
      </section>
    </main>
  )
}
