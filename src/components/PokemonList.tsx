import type { Pokemon } from '#/serverFns/pokemon'

export default function PokemonList({ pokemon }: { pokemon: Array<Pokemon> }) {
  return (
    <ul className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2">
      {pokemon.map((p, i) => (
        <li
          key={p.name}
          className="rise-in flex items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface-strong)] px-4 py-3"
          style={{ animationDelay: `${i * 30}ms` }}
        >
          <img
            src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${p.url.split('/').filter(Boolean).pop()}.png`}
            alt={p.name}
            width={48}
            height={48}
            className="pixelated"
          />
          <span className="text-sm font-semibold capitalize text-[var(--sea-ink)]">
            {p.name}
          </span>
        </li>
      ))}
    </ul>
  )
}
