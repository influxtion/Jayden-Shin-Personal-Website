// Default hpBonus and dmgBonus pairs in the mod's MobScalingTable.java.
// https://github.com/influxtion/Progressive-Difficulty-Scaler/tree/main/src/main/java/com/progdiff
export const mobs = [
  { name: "zombie", hp: 4, damage: 4.5 },
  { name: "enderman", hp: 2, damage: 2 },
  { name: "cave spider", hp: 3, damage: 2.5 },
  { name: "hoglin", hp: 3.5, damage: 3 },
] as const;

// MobScaler.curveFraction with ProgDiffConfig's default midpoint, steepness and peak.
export function sample(score: number, mob: typeof mobs[number]) {
  const logistic = (x: number) => 1 / (1 + Math.exp(-8 * (x - 0.6)));
  const x = Math.max(0, Math.min(1, score / 100));
  const f = 0.8 * (logistic(x) - logistic(0)) / (logistic(1) - logistic(0));
  return { f, hp: 1 + mob.hp * f, damage: 1 + mob.damage * f };
}
