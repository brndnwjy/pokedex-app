export interface PokemonApiTypeEntry {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

export interface PokemonApiSprites {
  front_default: string | null;
  other?: {
    "official-artwork"?: {
      front_default: string | null;
    };
  };
}

export interface PokemonApiAbilityEntry {
  ability: {
    name: string;
    url: string;
  };
  is_hidden: boolean;
  slot: number;
}

export interface PokemonApiMoveEntry {
  move: {
    name: string;
    url: string;
  };
}

export interface PokemonApiDetailResponse {
  id: number;
  name: string;
  sprites: PokemonApiSprites;
  types: readonly PokemonApiTypeEntry[];
  abilities: readonly PokemonApiAbilityEntry[];
  moves: readonly PokemonApiMoveEntry[];
}

export interface PokemonDetails {
  id: number;
  name: string;
  types: readonly string[];
  artworkUrl: string;
}

export interface PokemonListItem {
  name: string;
  url: string;
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}

export interface PokemonListWithDetails extends Omit<PokemonListResponse, "results"> {
  results: readonly PokemonDetails[];
}
