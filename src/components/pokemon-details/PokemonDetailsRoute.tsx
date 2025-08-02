import { iso } from '@iso';
import { useLazyReference, useResult } from '@isograph/react';
import { useParams } from '@tanstack/react-router';

export default function PokemonDetailsRoute() {
  const { pokemonId } = useParams({ from: '/pokemons/$pokemonId' });
  const { fragmentReference } = useLazyReference(
    iso(`entrypoint Query.PokemonDetails`),
    { pokemon: pokemonId },
  );
  const PokemonDetails = useResult(fragmentReference);
  return <PokemonDetails />;
}