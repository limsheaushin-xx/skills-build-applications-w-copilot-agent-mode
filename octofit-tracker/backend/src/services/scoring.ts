export type ActivityType = 'running' | 'walking' | 'strength' | 'cycling' | 'other';

const rules: Record<ActivityType, { base: number; distance?: number }> = {
  running: { base: 1.5, distance: 2 },
  walking: { base: 1.2, distance: 1.6 },
  strength: { base: 2 },
  cycling: { base: 1.4, distance: 1.8 },
  other: { base: 1 },
};

export function calculateActivityPoints(
  type: ActivityType,
  durationMinutes: number,
  distanceKm = 0,
): number {
  const rule = rules[type] ?? rules.other;
  const durationPoints = durationMinutes * rule.base;
  const distancePoints = rule.distance ? distanceKm * rule.distance : 0;

  return Math.round(durationPoints + distancePoints);
}
