import { createFileRoute } from "@tanstack/react-router";
import { fetchPokemon } from "#/serverFns/pokemon";
import PokemonList from "#/components/PokemonList";

export const Route = createFileRoute("/pokemon/with-loader")({
  loader: () => fetchPokemon(),
  component: LoaderRoute,
});

function LoaderRoute() {
  const pokemon = Route.useLoaderData();

  return (
    <main className="page-wrap px-4 pb-8 pt-14">
      <section className="island-shell rise-in rounded-2xl p-6 sm:p-8">
        <span className="mb-2 inline-block rounded-full border border-[--chip-line] bg-[--chip-bg] px-2.5 py-1 font-mono text-xs text-[var(--lagoon-deep)]">
          ssr: true (default)
        </span>
        <h1 className="display-title mb-2 text-3xl font-bold text-[--sea-ink] sm:text-4xl">
          Loader (Full SSR)
        </h1>
        <p className="mb-6 max-w-2xl text-sm text-[--sea-ink-soft]">
          The <code>loader</code> calls the server function during SSR. The HTML
          sent to the browser already contains the fully rendered list.
        </p>
        <PokemonList pokemon={pokemon} />
      </section>
    </main>
  );
}
