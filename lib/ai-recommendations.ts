// AI-based equipment recommendations
export async function getRecommendations(
  farmSize: number,
  farmType: string,
  previousBookings: Array<{ equipment_id: string; category: string }>,
) {
  // Simple recommendation logic based on farm characteristics
  const recommendations: { equipment_id: string; score: number; reason: string }[] = []

  // Score equipment based on farm profile
  const equipmentScores: Record<string, number> = {}

  if (farmType.toLowerCase().includes("dairy")) {
    equipmentScores["silage_cutter"] = 0.95
    equipmentScores["fodder_cutter"] = 0.9
    equipmentScores["mower"] = 0.85
  }

  if (farmType.toLowerCase().includes("crop") || farmType.toLowerCase().includes("grain")) {
    equipmentScores["harvester"] = 0.95
    equipmentScores["tractor"] = 0.9
    equipmentScores["thresher"] = 0.85
  }

  if (farmSize > 50) {
    equipmentScores["large_tractor"] = 0.9
  } else if (farmSize < 10) {
    equipmentScores["small_tractor"] = 0.85
  }

  // Avoid duplicate recommendations from previous bookings
  const bookingCategories = new Set(previousBookings.map((b) => b.category))

  Object.entries(equipmentScores).forEach(([equip, score]) => {
    if (!bookingCategories.has(equip)) {
      recommendations.push({
        equipment_id: equip,
        score,
        reason: `Suitable for ${farmType} farming (${farmSize} acres)`,
      })
    }
  })

  return recommendations.sort((a, b) => b.score - a.score).slice(0, 5)
}

// AI pricing suggestion engine
export async function getPricingSuggestions(
  category: string,
  condition: string,
  location: { latitude: number; longitude: number },
) {
  // Market-based pricing suggestions
  const basePrices: Record<string, { hourly: number; daily: number; weekly: number }> = {
    Tractor: { hourly: 500, daily: 2500, weekly: 12000 },
    Harvester: { hourly: 1500, daily: 6000, weekly: 28000 },
    Plow: { hourly: 200, daily: 800, weekly: 3500 },
    Seeder: { hourly: 300, daily: 1200, weekly: 5000 },
    Sprayer: { hourly: 250, daily: 1000, weekly: 4500 },
    Thresher: { hourly: 400, daily: 1800, weekly: 8000 },
  }

  const basePrice = basePrices[category] || { hourly: 300, daily: 1200, weekly: 5000 }

  // Adjust based on condition
  let conditionMultiplier = 1.0
  if (condition === "Excellent") conditionMultiplier = 1.15
  else if (condition === "Good") conditionMultiplier = 1.0
  else if (condition === "Fair") conditionMultiplier = 0.85
  else if (condition === "Poor") conditionMultiplier = 0.7

  const suggestions = {
    suggested_hourly: Math.round(basePrice.hourly * conditionMultiplier),
    suggested_daily: Math.round(basePrice.daily * conditionMultiplier),
    suggested_weekly: Math.round(basePrice.weekly * conditionMultiplier),
    market_avg_hourly: basePrice.hourly,
    market_avg_daily: basePrice.daily,
    market_avg_weekly: basePrice.weekly,
    confidence_score: 0.82,
  }

  return suggestions
}
