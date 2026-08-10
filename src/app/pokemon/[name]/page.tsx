import Link from "next/link";
import { getPokemonDetails } from "@/lib/pokemon";
import type { PokemonApiDetailResponse } from "@/types/pokemon";

type PokemonDetailRouteParams = {
  name: string;
};

export default async function PokemonPage({ params }: { params: Promise<PokemonDetailRouteParams> }) {
  const { name } = await params;
  const pokemon: PokemonApiDetailResponse = await getPokemonDetails(name);
  const artworkUrl =
    pokemon.sprites.other?.["official-artwork"]?.front_default || pokemon.sprites.front_default || "";
  const formattedId = `#${pokemon.id.toString().padStart(3, "0")}`;
  const types = pokemon.types.map((entry) => entry.type.name);
  const abilities = pokemon.abilities.map((entry) => entry.ability.name);
  const moves = pokemon.moves.slice(0, 10).map((entry) => entry.move.name);

  return (
    <div className="min-h-screen bg-slate-950 px-6 py-10 text-slate-100">
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-8">
        <div>
          <Link
            href="/"
            className="inline-flex items-center rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-200 transition hover:border-slate-500 hover:bg-slate-800"
          >
            ← Back to Home
          </Link>
        </div>

        <section className="rounded-[2rem] border border-slate-800 bg-slate-900/90 p-8 shadow-xl shadow-slate-950/40 backdrop-blur-lg">
          <div className="grid gap-10 lg:grid-cols-[320px_1fr] lg:items-center">
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="overflow-hidden rounded-[2rem] bg-slate-800 p-8 shadow-inner shadow-slate-950/20">
                <img
                  src={artworkUrl}
                  alt={`${pokemon.name} official artwork`}
                  className="h-72 w-72 object-contain"
                  loading="lazy"
                />
              </div>
              <div className="space-y-2">
                <div className="flex items-baseline justify-center gap-3">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Pokémon</p>
                  <span className="text-sm text-slate-400">{formattedId}</span>
                </div>
                <h1 className="text-4xl font-semibold capitalize text-white">{pokemon.name}</h1>
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-950/80 p-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Types</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {types.map((type) => (
                      <span
                        key={type}
                        className="rounded-full bg-slate-800 px-3 py-1 text-sm text-slate-100"
                      >
                        {type}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl bg-slate-950/80 p-5">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Abilities</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-200">
                    {abilities.map((ability) => (
                      <li key={ability} className="capitalize text-slate-100">
                        {ability}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-3xl bg-slate-950/80 p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Moves</p>
                </div>
                <div className="mt-4 grid gap-2 sm:grid-cols-2">
                  {moves.map((move) => (
                    <span
                      key={move}
                      className="rounded-2xl bg-slate-900 px-3 py-2 text-sm text-slate-200"
                    >
                      {move}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
