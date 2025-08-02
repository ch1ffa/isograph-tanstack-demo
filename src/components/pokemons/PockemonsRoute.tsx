import { iso } from '@iso';
import { useLazyReference, useResult } from '@isograph/react';

export default function PockemonsRoute() {
  const { fragmentReference } = useLazyReference(
    iso(`entrypoint Query.PokemonsPage`),
    {},
  );
  const PokemonsPage = useResult(fragmentReference);
  return <PokemonsPage />;
}
