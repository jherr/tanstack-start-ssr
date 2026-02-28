import { createServerFn } from '@tanstack/react-start'

export type Pokemon = {
  name: string
  url: string
}

export const fetchPokemon = createServerFn({ method: 'GET' }).handler(
  async () => {
    console.log('Fetching Pokemon...')
    const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20')
    const data = (await res.json()) as { results: Array<Pokemon> }
    return data.results
  },
)
