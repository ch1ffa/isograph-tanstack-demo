import type {NormalizationAst} from '@isograph/react';
const normalizationAst: NormalizationAst = {
  kind: "NormalizationAst",
  selections: [
    {
      kind: "Linked",
      fieldName: "getPokemon",
      arguments: [
        [
          "pokemon",
          { kind: "Variable", name: "pokemon" },
        ],
      ],
      concreteType: "Pokemon",
      selections: [
        {
          kind: "Linked",
          fieldName: "abilities",
          arguments: null,
          concreteType: "Abilities",
          selections: [
            {
              kind: "Linked",
              fieldName: "first",
              arguments: null,
              concreteType: "Ability",
              selections: [
                {
                  kind: "Scalar",
                  fieldName: "name",
                  arguments: null,
                },
              ],
            },
          ],
        },
        {
          kind: "Linked",
          fieldName: "baseStats",
          arguments: null,
          concreteType: "Stats",
          selections: [
            {
              kind: "Scalar",
              fieldName: "attack",
              arguments: null,
            },
            {
              kind: "Scalar",
              fieldName: "defense",
              arguments: null,
            },
            {
              kind: "Scalar",
              fieldName: "hp",
              arguments: null,
            },
            {
              kind: "Scalar",
              fieldName: "specialattack",
              arguments: null,
            },
            {
              kind: "Scalar",
              fieldName: "specialdefense",
              arguments: null,
            },
            {
              kind: "Scalar",
              fieldName: "speed",
              arguments: null,
            },
          ],
        },
        {
          kind: "Scalar",
          fieldName: "bulbapediaPage",
          arguments: null,
        },
        {
          kind: "Scalar",
          fieldName: "height",
          arguments: null,
        },
        {
          kind: "Scalar",
          fieldName: "num",
          arguments: null,
        },
        {
          kind: "Scalar",
          fieldName: "species",
          arguments: null,
        },
        {
          kind: "Scalar",
          fieldName: "sprite",
          arguments: null,
        },
        {
          kind: "Linked",
          fieldName: "types",
          arguments: null,
          concreteType: "PokemonType",
          selections: [
            {
              kind: "Scalar",
              fieldName: "name",
              arguments: null,
            },
          ],
        },
        {
          kind: "Scalar",
          fieldName: "weight",
          arguments: null,
        },
      ],
    },
  ],
};
export default normalizationAst;
