export const BASE_SESSION_FEE = 2500

export const ZONES = {
  A: {
    name: 'Zone A',
    cities: ['Makati', 'BGC', 'Taguig'],
    transport: 0,
    label: 'Metro CBD — No surcharge',
  },
  B: {
    name: 'Zone B',
    cities: ['Pasig', 'Mandaluyong', 'San Juan'],
    transport: 200,
    label: 'Inner Metro',
  },
  C: {
    name: 'Zone C',
    cities: ['Quezon City', 'Alabang', 'Parañaque', 'Manila', 'Marikina', 'Pasay', 'Caloocan'],
    transport: 500,
    label: 'Outer Metro',
  },
}

export const METRO_MANILA_CITIES = [
  // Zone A
  'Makati',
  'BGC',
  'Taguig',
  // Zone B
  'Pasig',
  'Mandaluyong',
  'San Juan',
  // Zone C
  'Quezon City',
  'Alabang',
  'Parañaque',
  'Manila',
  'Marikina',
  'Pasay',
  'Caloocan',
]

export function getZoneForCity(city) {
  for (const [zoneKey, zone] of Object.entries(ZONES)) {
    if (zone.cities.some((c) => c.toLowerCase() === city.toLowerCase())) {
      return { zoneKey, ...zone }
    }
  }
  return { zoneKey: 'C', ...ZONES.C }
}

/**
 * calculateTotalFee(city) → { sessionFee, transportFee, totalFee, zone, breakdown }
 */
export function calculateTotalFee(city) {
  const zone = getZoneForCity(city)
  const sessionFee = BASE_SESSION_FEE
  const transportFee = zone.transport

  return {
    sessionFee,
    transportFee,
    totalFee: sessionFee + transportFee,
    zone,
    breakdown: [
      { label: 'Base Session Fee', amount: sessionFee, isFree: false },
      {
        label: `Transport — ${zone.name} (${zone.label.split('—')[0].trim()})`,
        amount: transportFee,
        isFree: transportFee === 0,
      },
    ],
  }
}
