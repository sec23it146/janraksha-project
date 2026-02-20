import { CATEGORIES, DEPARTMENTS, SCHEME_MAP } from "./mock-data";
import type { SchemeMapping } from "./mock-data";

const URGENCY_KEYWORDS = [
  "accident", "death", "emergency", "urgent", "critical", "danger",
  "hazard", "unsafe", "collapse", "flood", "fire", "disease", "epidemic",
];

export function classifyGrievance(text: string): { category: string; department: string; confidence: number } {
  const lower = text.toLowerCase();
  const keywordMap: Record<string, string[]> = {
    Water: ["water", "tap", "pipeline", "supply", "bore", "well", "drinking"],
    Sanitation: ["garbage", "waste", "sewage", "drain", "clean", "sanitation", "toilet"],
    Roads: ["road", "pothole", "highway", "bridge", "traffic", "accident", "footpath"],
    Health: ["hospital", "medicine", "doctor", "health", "clinic", "phc", "disease"],
    Agriculture: ["farmer", "crop", "kisan", "agriculture", "irrigation", "fertilizer"],
    "Food & Ration": ["ration", "food", "pds", "rice", "wheat", "grain", "bpl"],
    Housing: ["house", "housing", "pmay", "construction", "shelter", "dwelling"],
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
    department: DEPARTMENTS[bestCategory],
    confidence: Math.min(0.65 + bestScore * 0.1, 0.97),
  };
}

export function scorePriority(text: string, daysPending: number = 0, similarCount: number = 1): "HIGH" | "MEDIUM" | "LOW" {
  const lower = text.toLowerCase();
  let score = 0;

  score += URGENCY_KEYWORDS.filter(k => lower.includes(k)).length * 15;
  score += Math.min(daysPending * 2, 30);
  score += Math.min(similarCount * 5, 25);

  if (score >= 40) return "HIGH";
  if (score >= 20) return "MEDIUM";
  return "LOW";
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
