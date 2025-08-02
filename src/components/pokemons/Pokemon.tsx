import { iso } from '@iso';
import { useNavigate } from '@tanstack/react-router';

export const Pokemon = iso(`
  field Pokemon.Pokemon @component {
    key
    num
    species
    sprite
    bulbapediaPage
  }
`)(function PokemonComponent({ data: pokemon }) {
  const navigate = useNavigate();
  
  // Only render if you're not a alternative form
  return (
    <div
      className="p-2.5 bg-white w-[200px] h-[200px] flex flex-col justify-between cursor-pointer"
      onClick={() => navigate({ to: '/pokemons/$pokemonId', params: { pokemonId: pokemon.key } })}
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
      <a
        href={pokemon.bulbapediaPage}
        target="_blank"
        className="bg-[#4a5b91] text-white text-center rounded-[5px] p-[5px]"
        onClick={(e) => e.stopPropagation()}
      >
        Bulbapedia
      </a>
    </div>
  );
});