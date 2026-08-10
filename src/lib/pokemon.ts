import type {
  PokemonApiDetailResponse,
  PokemonListResponse,
  PokemonListWithDetails,
  PokemonDetails,
} from "@/types/pokemon";

const POKEAPI_BASE = "https://pokeapi.co/api/v2/pokemon";

export async function getPokemonList(
  limit = 20,
  offset = 0,
): Promise<PokemonListWithDetails> {
  const response = await fetch(`${POKEAPI_BASE}?limit=${limit}&offset=${offset}`, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error(`Pokemon list fetch failed: ${response.status}`);
  }

  const listData = (await response.json()) as PokemonListResponse;

  const detailedResults: PokemonDetails[] = await Promise.all(
    listData.results.map(async (pokemon) => {
      const detailResponse = await fetch(pokemon.url, {
        next: { revalidate: 60 },
      });

      if (!detailResponse.ok) {
        throw new Error(`Pokemon detail fetch failed for ${pokemon.name}: ${detailResponse.status}`);
      }

      const detailData = (await detailResponse.json()) as PokemonApiDetailResponse;
      const artworkUrl =
        detailData.sprites.other?.["official-artwork"]?.front_default ||
        detailData.sprites.front_default ||
        "";

      return {
        id: detailData.id,
        name: detailData.name,
        types: detailData.types.map((entry) => entry.type.name),
        artworkUrl,
      };
    }),
  );

  return {
    ...listData,
    results: detailedResults,
  };
}

export async function getPokemonDetails(name: string): Promise<PokemonApiDetailResponse> {
  const normalizedName = encodeURIComponent(name.toLowerCase());
  const response = await fetch(`${POKEAPI_BASE}/${normalizedName}`, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error(`Pokemon details fetch failed for ${name}: ${response.status}`);
  }

  return (await response.json()) as PokemonApiDetailResponse;
}
