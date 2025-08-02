export default 'query PokemonDetails ($pokemon: PokemonEnum!) {\
  getPokemon____pokemon___v_pokemon: getPokemon(pokemon: $pokemon) {\
    abilities {\
      first {\
        name,\
      },\
    },\
    baseStats {\
      attack,\
      defense,\
      hp,\
      specialattack,\
      specialdefense,\
      speed,\
    },\
    bulbapediaPage,\
    height,\
    num,\
    species,\
    sprite,\
    types {\
      name,\
    },\
    weight,\
  },\
}';