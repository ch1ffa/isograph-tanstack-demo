import { iso } from '@iso';

export const Stats = iso(`
  field Pokemon.BaseStats @component {
    baseStats {
      hp
      attack
      defense
      specialattack
      specialdefense
      speed
    }
  }
`)(function StatsComponent({ data: { baseStats } }) {
  return (
    <div>
      <h3 className="m-0 mb-4 text-[#4a5b91]">Base Stats</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatItem item={baseStats.hp} /> 
        <StatItem item={baseStats.attack} /> 
        <StatItem item={baseStats.defense} /> 
        <StatItem item={baseStats.specialattack} /> 
        <StatItem item={baseStats.specialdefense} /> 
        <StatItem item={baseStats.speed} /> 
      </div>
    </div>
  );
});

function StatItem({ item }: { item: number }) {
  return (
    <div className="bg-gray-100 p-2 rounded text-center">
      <div className="font-bold text-[#4a5b91]">Speed</div>
      <div className="text-2xl font-bold">
        { item }
      </div>
    </div>
  )
}