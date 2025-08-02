import type {ComponentReaderArtifact, ExtractSecondParam, ReaderAst } from '@isograph/react';
import { Query__PokemonsPage__param } from './param_type';
import { PokemonsPage as resolver } from '../../../pokemons/PokemonsPage';

const readerAst: ReaderAst<Query__PokemonsPage__param> = [
  {
    kind: "Linked",
    fieldName: "getAllPokemon",
    alias: null,
    arguments: [
      [
        "take",
        { kind: "Literal", value: 232 },
      ],

      [
        "offset",
        { kind: "Literal", value: 93 },
      ],
    ],
    condition: null,
    isUpdatable: false,
    selections: [
      {
        kind: "Scalar",
        fieldName: "key",
        alias: null,
        arguments: null,
        isUpdatable: false,
      },
      {
        kind: "Scalar",
        fieldName: "forme",
        alias: null,
        arguments: null,
        isUpdatable: false,
      },
      {
        kind: "Scalar",
        fieldName: "num",
        alias: null,
        arguments: null,
        isUpdatable: false,
      },
      {
        kind: "Scalar",
        fieldName: "species",
        alias: null,
        arguments: null,
        isUpdatable: false,
      },
      {
        kind: "Scalar",
        fieldName: "sprite",
        alias: null,
        arguments: null,
        isUpdatable: false,
      },
      {
        kind: "Scalar",
        fieldName: "bulbapediaPage",
        alias: null,
        arguments: null,
        isUpdatable: false,
      },
    ],
  },
];

const artifact: ComponentReaderArtifact<
  Query__PokemonsPage__param,
  ExtractSecondParam<typeof resolver>
> = {
  kind: "ComponentReaderArtifact",
  fieldName: "Query.PokemonsPage",
  resolver,
  readerAst,
  hasUpdatable: false,
};

export default artifact;
