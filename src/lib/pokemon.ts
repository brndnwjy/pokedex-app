import type { PokemonListResponse } from "@/types/pokemon";

const POKEAPI_BASE = "https://pokeapi.co/api/v2/pokemon";

export async function getPokemonList(
  limit = 20,
  offset = 0,
): Promise<PokemonListResponse> {
  const response = await fetch(`${POKEAPI_BASE}?limit=${limit}&offset=${offset}`, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error(`Pokemon list fetch failed: ${response.status}`);
  }

  const data = (await response.json()) as PokemonListResponse;
  return data;
}
