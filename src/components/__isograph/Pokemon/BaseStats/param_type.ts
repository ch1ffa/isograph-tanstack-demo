
export type Pokemon__BaseStats__param = {
  readonly data: {
    /**
Base stats for a Pokémon
    */
    readonly baseStats: {
      /**
The base HP stat of a pokémon
      */
      readonly hp: number,
      /**
The base attack stat of a Pokémon
      */
      readonly attack: number,
      /**
The base defense stat of a Pokémon
      */
      readonly defense: number,
      /**
The base special attack stat of a Pokémon
      */
      readonly specialattack: number,
      /**
The base special defense stat of a Pokémon
      */
      readonly specialdefense: number,
      /**
The base speed stat of a Pokémon
      */
      readonly speed: number,
    },
  },
  readonly parameters: Record<PropertyKey, never>,
};
