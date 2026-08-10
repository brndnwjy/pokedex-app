import Link from "next/link";
import { getPokemonList } from "@/lib/pokemon";
import type { PokemonListWithDetails } from "@/types/pokemon";
import { PokemonCard } from "@/components/molecules/PokemonCard";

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
              <Link
                key={pokemon.name}
                href={`/pokemon/${pokemon.name}`}
                className="group"
              >
                <PokemonCard pokemon={pokemon} />
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
