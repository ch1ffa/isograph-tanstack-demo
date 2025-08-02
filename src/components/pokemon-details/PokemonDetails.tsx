import { iso } from '@iso';

export const PokemonDetails = iso(`
  field Query.PokemonDetails($pokemon: PokemonEnum!) @component {
    getPokemon(pokemon: $pokemon) {
      num
      species
      sprite
      bulbapediaPage
      types {
        name
      }
      abilities {
        first {
          name
        }
      }
      height
      weight
      BaseStats 
    }
  }
`)(function PokemonDetailsComponent({ data: { getPokemon: pokemon } }) {
  if (!pokemon) {
    return <div>Pokemon not found</div>;
  }

  return (
    <div className="p-5 bg-white max-w-2xl mx-auto rounded-lg shadow-md">
      <div className="flex items-center gap-5 mb-5">
        <div className="bg-black border-3 border-black rounded-full text-white flex items-center justify-center w-12 h-12 text-center text-xl font-bold">
          {pokemon.num}
        </div>
        <h1 className="m-0 text-3xl">
          {pokemon.species.toLocaleUpperCase()}
        </h1>
      </div>

      <div className="flex gap-10 mb-8">
        <div className="flex justify-center items-center">
          <img
            src={pokemon.sprite}
            alt={`${pokemon.species}`}
            className="max-w-xs"
          />
        </div>

        <div className="flex-1">
          <div className="mb-4">
            <h3 className="m-0 mb-1 text-[#4a5b91]">Types</h3>
            <div className="flex gap-2">
              {pokemon.types?.map((type, index) => (
                <span
                  key={index}
                  className="bg-[#4a5b91] text-white px-2 py-1 rounded-full text-sm"
                >
                  {type.name}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <h3 className="m-0 mb-1 text-[#4a5b91]">Abilities</h3>
            <div className="flex flex-wrap gap-1">
              <span className="bg-gray-200 text-gray-800 px-2 py-1 rounded-full text-xs">
                {pokemon.abilities?.first?.name}
              </span>
            </div>
          </div>

          <div className="mb-4">
            <h3 className="m-0 mb-1 text-[#4a5b91]">Physical</h3>
            <p className="m-0">
              <strong>Height:</strong> {pokemon.height}m | <strong>Weight:</strong> {pokemon.weight}kg
            </p>
          </div>

          <a
            href={pokemon.bulbapediaPage}
            target="_blank"
            className="bg-[#4a5b91] text-white text-center rounded px-5 py-2 no-underline inline-block"
          >
            View on Bulbapedia
          </a>
        </div>
      </div>

      <pokemon.BaseStats />
    </div>
  );
});