export const EQUIPMENT_CATEGORIES = [
  "Tractor",
  "Harvester",
  "Plow",
  "Seeder",
  "Sprayer",
  "Thresher",
  "Cultivator",
  "Harrow",
  "Baler",
  "Other",
]

export const RENTAL_TYPES = ["hourly", "daily", "weekly"]

export const EQUIPMENT_CONDITIONS = ["Excellent", "Good", "Fair", "Poor"]

export const DEFAULT_COORDINATES = {
  latitude: 20.5937,
  longitude: 78.9629,
}

export const INSURANCE_COVERAGE = [5000, 10000, 25000, 50000, 100000]

export const PLATFORM_FEE_PERCENTAGE = 8 // 8% platform fee

export const ADMIN_EMAIL = process.env.NEXT_PUBLIC_ADMIN_EMAIL || "admin@farmequip.com"
