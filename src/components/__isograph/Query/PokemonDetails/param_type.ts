import { type Pokemon__BaseStats__output_type } from '../../Pokemon/BaseStats/output_type';
import type { Query__PokemonDetails__parameters } from './parameters_type';

export type Query__PokemonDetails__param = {
  readonly data: {
    /**
Gets details on a single Pokémon based on species name

You can provide `takeFlavorTexts` to limit the amount of flavour texts to return, set the offset of where to start with `offsetFlavorTexts`, and reverse the entire array with `reverseFlavorTexts`.

**Reversal is applied before pagination!**
    */
    readonly getPokemon: {
      /**
The dex number for a Pokémon
      */
      readonly num: number,
      /**
The species name for a Pokémon
      */
      readonly species: string,
      /**
The sprite for a Pokémon. For most Pokémon this will be the animated gif, with some exceptions that were older-gen exclusive
      */
      readonly sprite: string,
      /**
Bulbapedia page for a Pokémon
      */
      readonly bulbapediaPage: string,
      /**
The types for a Pokémon
      */
      readonly types: ReadonlyArray<{
        /**
The name of the typ
        */
        readonly name: string,
      }>,
      /**
The abilities for a Pokémon
      */
      readonly abilities: {
        /**
The first ability of a Pokémon
        */
        readonly first: {
          /**
The name for an ability
          */
          readonly name: string,
        },
      },
      /**
The height of a Pokémon in meters
      */
      readonly height: number,
      /**
The weight of a Pokémon in kilograms
      */
      readonly weight: number,
      readonly BaseStats: Pokemon__BaseStats__output_type,
    },
  },
  readonly parameters: Query__PokemonDetails__parameters,
};
