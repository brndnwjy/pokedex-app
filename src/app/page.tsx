import { getPokemonList } from "@/lib/pokemon";
import type { PokemonListWithDetails } from "@/types/pokemon";

export default async function Home() {
  const pokemonList: PokemonListWithDetails = await getPokemonList();

  return (
    <div className="min-h-screen bg-zinc-50 px-6 py-10 text-slate-900 dark:bg-slate-950 dark:text-white">
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <section className="space-y-3">
          <h1 className="text-4xl font-semibold">Pokémon List</h1>
        </section>

        <section>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {pokemonList.results.map((pokemon) => (
              <div
                key={pokemon.name}
                className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:text-white"
              >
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
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
