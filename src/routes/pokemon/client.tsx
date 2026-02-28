import { createFileRoute } from "@tanstack/react-router";
import { fetchPokemon } from "#/serverFns/pokemon";
import PokemonList from "#/components/PokemonList";

export const Route = createFileRoute("/pokemon/client")({
  ssr: false,
  loader: () => fetchPokemon(),
  component: ClientRoute,
});

function ClientRoute() {
  const pokemon = Route.useLoaderData();

  return (
    <main className="page-wrap px-4 pb-8 pt-14">
      <section className="island-shell rise-in rounded-2xl p-6 sm:p-8">
        <span className="mb-2 inline-block rounded-full border border-[--chip-line] bg-[--chip-bg] px-2.5 py-1 font-mono text-xs text-[var(--lagoon-deep)]">
          ssr: false
        </span>
        <h1 className="display-title mb-2 text-3xl font-bold text-[--sea-ink] sm:text-4xl">
          Client Only
        </h1>
        <p className="mb-6 max-w-2xl text-sm text-[--sea-ink-soft]">
          With <code>ssr: false</code>, the loader is skipped on the server. The
          page shell streams down empty and the client calls the server function
          after hydration.
        </p>
        <PokemonList pokemon={pokemon} />
      </section>
    </main>
  );
}
