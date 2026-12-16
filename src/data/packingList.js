// weightGrams is the estimated weight of ONE item, in grams.
// Users can enter an exact per-item weight in the app.
// Exact entries override estimates without changing this data.

export const packingList = [
  // SHELTER & SLEEPING
  {
    id: "backpack", name: "Backpack", category: "Shelter & Sleeping",
    status: "essential", quantity: 1, weightGrams: 1200, weightClass: "base",
    reason: "Carries your equipment and supplies.",
  },
  {
    id: "shelter", name: "Tent or shelter", category: "Shelter & Sleeping",
    status: "essential", quantity: 1, weightGrams: 1100, weightClass: "base",
    reason: "Protection from weather and exposure.",
  },
  {
    id: "sleeping-bag", name: "Sleeping bag", category: "Shelter & Sleeping",
    status: "essential", quantity: 1, weightGrams: 900, weightClass: "base",
    reason: "Insulation appropriate to expected temperatures.",
  },
  {
    id: "sleeping-pad", name: "Sleeping pad", category: "Shelter & Sleeping",
    status: "essential", quantity: 1, weightGrams: 500, weightClass: "base",
    reason: "Insulation and cushioning from the ground.",
  },
  {
    id: "pillow", name: "Camp pillow", category: "Shelter & Sleeping",
    status: "optional", quantity: 1, weightGrams: 100, weightClass: "base",
    reason: "Additional sleeping comfort.",
  },

  // CLOTHING
  {
    id: "hiking-clothes", name: "Hiking clothing", category: "Clothing",
    status: "essential", quantity: 1, weightGrams: 400, weightClass: "worn",
    reason: "Clothing appropriate for expected conditions.",
  },
  {
    id: "insulating-layer", name: "Insulating layer", category: "Clothing",
    status: "essential", quantity: 1, weightGrams: 350, weightClass: "base",
    reason: "Provides warmth when temperatures drop.",
  },
  {
    id: "rain-protection", name: "Rain protection", category: "Clothing",
    status: "conditional", quantity: 1, weightGrams: 300, weightClass: "base",
    reason: "Protection from rain and wind.",
    environments: ["rain", "alpine", "coastal", "forest"],
  },
  {
    id: "extra-socks", name: "Extra socks", category: "Clothing",
    status: "essential", quantity: 1, weightGrams: 70, weightClass: "base",
    quantityType: "socks", quantityUnit: "pairs",
    reason: "Dry replacement socks for the trip.",
  },
  {
    id: "warm-accessories", name: "Warm hat and gloves", category: "Clothing",
    status: "conditional", quantity: 1, weightGrams: 150, weightClass: "base",
    environments: ["alpine"],
    reason: "Protection against cold conditions.",
  },
  {
    id: "wind-layer", name: "Wind protection", category: "Clothing",
    status: "conditional", quantity: 1, weightGrams: 200, weightClass: "base",
    environments: ["coastal", "alpine"],
    reason: "Useful in exposed and windy conditions.",
  },
  {
    id: "pack-liner", name: "Waterproof pack protection", category: "Clothing",
    status: "conditional", quantity: 1, weightGrams: 100, weightClass: "base",
    environments: ["rain"],
    reason: "Helps keep equipment dry.",
  },

  // COOKING & FOOD
  {
    id: "food", name: "Food and emergency reserve", category: "Cooking & Food",
    status: "essential", quantity: 1, weightGrams: 650, weightClass: "consumable",
    quantityType: "food-days", quantityUnit: "person-days",
    reason: "Roughly 650 g per person-day, with an extra reserve day.",
  },
  {
    id: "stove", name: "Cooking stove", category: "Cooking & Food",
    status: "conditional", quantity: 1, weightGrams: 300, weightClass: "base",
    reason: "Needed when preparing meals with a stove.",
  },
  {
    id: "fuel", name: "Cooking fuel", category: "Cooking & Food",
    status: "conditional", quantity: 1, weightGrams: 30, weightClass: "consumable",
    quantityType: "fuel-days", quantityUnit: "estimated cooking days",
    reason: "A rough 30 g per cooking day placeholder.",
  },
  {
    id: "cookware", name: "Cookware", category: "Cooking & Food",
    status: "conditional", quantity: 1, weightGrams: 250, weightClass: "base",
    reason: "Pot or container for preparing meals.",
  },
  {
    id: "lighter", name: "Lighter or matches", category: "Cooking & Food",
    status: "conditional", quantity: 1, weightGrams: 20, weightClass: "base",
    reason: "Ignition source for a compatible stove.",
  },
  {
    id: "utensils", name: "Eating utensil", category: "Cooking & Food",
    status: "essential", quantity: 1, weightGrams: 30, weightClass: "base",
    reason: "For eating meals.",
  },

  // WATER & HYDRATION
  {
    id: "water-carry", name: "Water bottles or reservoir", category: "Water & Hydration",
    status: "essential", quantity: 1, weightGrams: 150, weightClass: "base",
    reason: "Container for carrying your planned water supply.",
  },
  {
    id: "water-treatment", name: "Water treatment", category: "Water & Hydration",
    status: "essential", quantity: 1, weightGrams: 100, weightClass: "base",
    reason: "Treats water from natural sources.",
  },

  // SAFETY & NAVIGATION
  {
    id: "navigation", name: "Map and navigation", category: "Safety & Navigation",
    status: "essential", quantity: 1, weightGrams: 100, weightClass: "base",
    reason: "Helps maintain awareness of your location and route.",
  },
  {
    id: "headlamp", name: "Headlamp", category: "Safety & Navigation",
    status: "essential", quantity: 1, weightGrams: 100, weightClass: "base",
    reason: "Hands-free lighting after dark.",
  },
  {
    id: "first-aid", name: "First-aid kit", category: "Safety & Navigation",
    status: "essential", quantity: 1, weightGrams: 200, weightClass: "base",
    reason: "Supplies for common injuries and emergencies.",
  },
  {
    id: "sun-protection", name: "Sun protection", category: "Safety & Navigation",
    status: "essential", quantity: 1, weightGrams: 150, weightClass: "base",
    reason: "Protection for skin and eyes.",
  },
  {
    id: "emergency-shelter", name: "Emergency shelter", category: "Safety & Navigation",
    status: "essential", quantity: 1, weightGrams: 250, weightClass: "base",
    reason: "Backup protection if plans change.",
  },
  {
    id: "repair-kit", name: "Repair kit", category: "Safety & Navigation",
    status: "conditional", quantity: 1, weightGrams: 100, weightClass: "base",
    reason: "Basic equipment repair supplies.",
  },
  {
    id: "communication", name: "Emergency communication", category: "Safety & Navigation",
    status: "conditional", quantity: 1, weightGrams: 150, weightClass: "base",
    reason: "Consider a suitable emergency communication device for remote routes.",
  },

  // PERSONAL & MISCELLANEOUS
  {
    id: "medication", name: "Personal medication", category: "Personal & Miscellaneous",
    status: "essential", quantity: 1, weightGrams: 50, weightClass: "base",
    reason: "Medication needed during the trip.",
  },
  {
    id: "toiletries", name: "Toiletries", category: "Personal & Miscellaneous",
    status: "conditional", quantity: 1, weightGrams: 100, weightClass: "base",
    reason: "Basic personal hygiene supplies.",
  },
  {
    id: "waste-bags", name: "Waste bags", category: "Personal & Miscellaneous",
    status: "essential", quantity: 1, weightGrams: 30, weightClass: "base",
    reason: "Pack out trash and waste.",
  },
  {
    id: "bear-storage", name: "Bear-resistant food storage", category: "Personal & Miscellaneous",
    status: "conditional", quantity: 1, weightGrams: 900, weightClass: "base",
    reason: "Required in some locations. Check local regulations.",
  },
  {
    id: "camp-chair", name: "Camp chair", category: "Personal & Miscellaneous",
    status: "optional", quantity: 1, weightGrams: 700, weightClass: "base",
    reason: "Additional comfort at camp.",
  },
];