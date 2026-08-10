import type { PokemonDetails } from "@/types/pokemon";

interface PokemonCardProps {
  pokemon: PokemonDetails;
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:text-white">
      <img
        src={pokemon.artworkUrl}
        alt={`${pokemon.name} sprite`}
        className="mx-auto h-32 w-32 object-contain"
        loading="lazy"
      />

      <p className="mt-4 text-sm uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400">
        Pokémon
      </p>
      <h2 className="mt-2 text-xl font-semibold capitalize">{pokemon.name}</h2>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
        {pokemon.types.join(" • ")}
      </p>
    </div>
  );
}
