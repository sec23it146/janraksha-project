import { CATEGORIES, DEPARTMENTS, SCHEME_MAP } from "./mock-data";
import type { SchemeMapping } from "./mock-data";

const URGENCY_KEYWORDS = [
  "accident", "death", "emergency", "urgent", "critical", "danger",
  "hazard", "unsafe", "collapse", "flood", "fire", "disease", "epidemic",
];

// ── Category Priority Caps ─────────────────────────────────────────────────
// Prevents users from exaggerating minor issues to get HIGH priority.
// Even if text has many urgency keywords, category acts as a ceiling.
const CATEGORY_MAX_PRIORITY: Record<string, "HIGH" | "MEDIUM" | "LOW"> = {
  "Water":        "HIGH",
  "Sanitation":   "MEDIUM",
  "Roads":        "HIGH",
  "Health":       "HIGH",
  "Agriculture":  "MEDIUM",
  "Food & Ration":"MEDIUM",
  "Housing":      "MEDIUM",
  "Street Light": "MEDIUM",   // even if described dramatically, max MEDIUM
  "Others":       "LOW",
};

const PRIORITY_RANK: Record<"HIGH" | "MEDIUM" | "LOW", number> = {
  HIGH: 3, MEDIUM: 2, LOW: 1,
};

function capPriority(
  computed: "HIGH" | "MEDIUM" | "LOW",
  category: string
): "HIGH" | "MEDIUM" | "LOW" {
  const cap = CATEGORY_MAX_PRIORITY[category] ?? "MEDIUM";
  return PRIORITY_RANK[computed] <= PRIORITY_RANK[cap] ? computed : cap;
}

export function classifyGrievance(text: string): { category: string; department: string; confidence: number } {
  const lower = text.toLowerCase();
  const keywordMap: Record<string, string[]> = {
    Water:           ["water", "tap", "pipeline", "supply", "bore", "well", "drinking"],
    Sanitation:      ["garbage", "waste", "sewage", "drain", "clean", "sanitation", "toilet"],
    Roads:           ["road", "pothole", "highway", "bridge", "traffic", "accident", "footpath"],
    Health:          ["hospital", "medicine", "doctor", "health", "clinic", "phc", "disease"],
    Agriculture:     ["farmer", "crop", "kisan", "agriculture", "irrigation", "fertilizer"],
    "Food & Ration": ["ration", "food", "pds", "rice", "wheat", "grain", "bpl"],
    Housing:         ["house", "housing", "pmay", "construction", "shelter", "dwelling"],
    "Street Light":  ["street light", "streetlight", "light", "lamp", "bulb", "dark", "darkness"],
  };

  let bestCategory = "Others";
  let bestScore = 0;

  for (const [cat, keywords] of Object.entries(keywordMap)) {
    const score = keywords.filter(k => lower.includes(k)).length;
    if (score > bestScore) {
      bestScore = score;
      bestCategory = cat;
    }
  }

  return {
    category: bestCategory,
    department: DEPARTMENTS[bestCategory] || "General Administration",
    confidence: Math.min(0.65 + bestScore * 0.1, 0.97),
  };
}

export function scorePriority(
  text: string,
  category: string,
  daysPending: number = 0,
  similarCount: number = 1
): "HIGH" | "MEDIUM" | "LOW" {
  const lower = text.toLowerCase();
  let score = 0;

  score += URGENCY_KEYWORDS.filter(k => lower.includes(k)).length * 15;
  score += Math.min(daysPending * 2, 30);
  score += Math.min(similarCount * 5, 25);

  let computed: "HIGH" | "MEDIUM" | "LOW";
  if (score >= 40) computed = "HIGH";
  else if (score >= 20) computed = "MEDIUM";
  else computed = "LOW";

  // Apply category cap: no matter how dramatic the text,
  // category defines the maximum allowed priority
  return capPriority(computed, category);
}

export function getSchemeRecommendation(category: string): SchemeMapping | null {
  return SCHEME_MAP[category] || null;
}

export function detectLanguage(text: string): string {
  const hindiRegex = /[\u0900-\u097F]/;
  const bengaliRegex = /[\u0980-\u09FF]/;
  const tamilRegex = /[\u0B80-\u0BFF]/;
  const teluguRegex = /[\u0C00-\u0C7F]/;

  if (hindiRegex.test(text)) return "Hindi";
  if (bengaliRegex.test(text)) return "Bengali";
  if (tamilRegex.test(text)) return "Tamil";
  if (teluguRegex.test(text)) return "Telugu";
  return "English";
}
