import { iso } from '@iso';
import { Link } from '@tanstack/react-router';

export const PokemonsPage = iso(`
  field Query.PokemonsPage @component {
    # Gets the first 150 pokemon, take is higher because there are alternative forms
    # returned and the offset skips a bunch of other Pokemon that aren't in the first 150
    getAllPokemon(take: 232, offset: 93) {
      key
      forme
      num
      species
      sprite
      bulbapediaPage
    }
  }
`)(function HomePageComponent({ data }) {
  return (
    <div className="flex flex-wrap gap-2.5 bg-[#4a5b91] text-black p-2.5">
      {data.getAllPokemon
        ?.filter(({ forme }) => !forme)
        .map((pokemon) => (
          <div
            key={pokemon.key}
            className="p-2.5 bg-white w-[200px] h-[200px] flex flex-col justify-between cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <span
                className="bg-black border-[3px] border-black rounded-full text-white flex items-center justify-center w-[30px] h-[30px] text-center"
              >
                {pokemon.num}
              </span>
              <span>{pokemon.species.toLocaleUpperCase()}</span>
            </div>
            <div className="flex justify-center items-center">
              <img
                src={pokemon.sprite}
                alt={`${pokemon.num}`}
                className="max-w-[100px]"
              />
            </div>
            <Link
              to="/pokemons/$pokemonId"
              params={{
                pokemonId: pokemon.key,
              }}
              className="block py-1 hover:opacity-75 bg-[#4a5b91] text-white text-center rounded-[5px] p-[5px]"
              activeProps={{ className: 'font-bold underline' }}
            >
              More...
            </Link>
          </div>
        ))}
    </div>
  );
});