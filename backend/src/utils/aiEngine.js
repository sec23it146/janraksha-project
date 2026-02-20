const DEPARTMENTS = {
  Water: 'Dept. of Water Resources',
  Sanitation: 'Dept. of Urban Development',
  Roads: 'Ministry of Road Transport',
  Health: 'Ministry of Health',
  Agriculture: 'Dept. of Agriculture',
  'Food & Ration': 'Dept. of Food & Public Distribution',
  Housing: 'Ministry of Housing',
  'Street Light': 'Dept. of Urban Development',
  Others: 'General Administration',
};

// ── Category Priority Caps ─────────────────────────────────────────────────
// No matter how dramatic the user's text, the category acts as a hard ceiling.
// Example: "Street Light" → max MEDIUM (even if user writes BIG EMERGENCY!!!)
const CATEGORY_MAX_PRIORITY = {
  Water:          'HIGH',
  Sanitation:     'MEDIUM',
  Roads:          'HIGH',
  Health:         'HIGH',
  Agriculture:    'MEDIUM',
  'Food & Ration':'MEDIUM',
  Housing:        'MEDIUM',
  'Street Light': 'MEDIUM',
  Others:         'LOW',
};

const PRIORITY_RANK = { HIGH: 3, MEDIUM: 2, LOW: 1 };

function capPriority(computed, category) {
  const cap = CATEGORY_MAX_PRIORITY[category] || 'MEDIUM';
  return PRIORITY_RANK[computed] <= PRIORITY_RANK[cap] ? computed : cap;
}

const CATEGORY_KEYWORDS = {
  Water: ['water', 'tap', 'pipe', 'supply', 'borewell', 'drainage', 'flood', 'sewage'],
  Sanitation: ['garbage', 'waste', 'sanitation', 'toilet', 'hygiene', 'cleaning', 'sweeper', 'drain'],
  Roads: ['road', 'pothole', 'bridge', 'highway', 'street', 'pavement', 'traffic', 'footpath'],
  Health: ['health', 'hospital', 'doctor', 'medicine', 'clinic', 'medical', 'ambulance', 'nurse', 'phc', 'ayushman'],
  Agriculture: ['agriculture', 'crop', 'farmer', 'kisan', 'soil', 'irrigation', 'subsidy', 'msp', 'pm-kisan'],
  'Food & Ration': ['ration', 'pds', 'food', 'grain', 'wheat', 'rice', 'bpl', 'nfsa'],
  Housing: ['house', 'housing', 'shelter', 'pmay', 'construction', 'building', 'flat', 'accommodation'],
  'Street Light': ['street light', 'streetlight', 'light', 'lamp post', 'bulb', 'dark road'],
};

const SCHEME_MAP = {
  Agriculture: {
    name: 'PM-KISAN',
    description: 'Direct income support of ₹6,000/year to farmer families',
    eligibility: 'Small and marginal farmers with cultivable land',
    applyLink: 'https://pmkisan.gov.in',
  },
  Housing: {
    name: 'PMAY (Pradhan Mantri Awas Yojana)',
    description: 'Affordable housing for all under Housing for All mission',
    eligibility: 'EWS/LIG/MIG categories without pucca house',
    applyLink: 'https://pmaymis.gov.in',
  },
  Health: {
    name: 'Ayushman Bharat (PM-JAY)',
    description: 'Health insurance cover of ₹5 lakh per family per year',
    eligibility: 'Bottom 40% vulnerable families as per SECC data',
    applyLink: 'https://pmjay.gov.in',
  },
  Water: {
    name: 'Jal Jeevan Mission',
    description: 'Functional household tap connection to every rural household',
    eligibility: 'All rural households without piped water supply',
    applyLink: 'https://jaljeevanmission.gov.in',
  },
  'Food & Ration': {
    name: 'NFSA (National Food Security Act)',
    description: 'Subsidized food grains to priority households',
    eligibility: 'BPL families and Antyodaya Anna Yojana beneficiaries',
    applyLink: 'https://nfsa.gov.in',
  },
};

const classifyGrievance = (description, hintCategory = null) => {
  const text = description.toLowerCase();
  let bestCategory = 'Others';
  let bestScore = 0;

  for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
    const score = keywords.reduce((s, kw) => (text.includes(kw) ? s + 1 : s), 0);
    if (score > bestScore) {
      bestScore = score;
      bestCategory = category;
    }
  }

  // If user already provided category, prefer it (user knows better)
  if (hintCategory && Object.keys(DEPARTMENTS).includes(hintCategory)) {
    bestCategory = hintCategory;
    bestScore = Math.max(bestScore, 2);
  }

  const confidence = Math.min(0.5 + bestScore * 0.1, 0.98);

  return {
    category: bestCategory,
    department: DEPARTMENTS[bestCategory],
    confidence,
  };
};

const scorePriority = (description, category) => {
  const text = description.toLowerCase();
  const urgencyKeywords = [
    'urgent', 'emergency', 'danger', 'accident', 'death', 'die', 'critical',
    'immediate', 'collapse', 'flood', 'fire', 'disease', 'epidemic', 'hazard',
  ];
  const urgencyScore = urgencyKeywords.reduce((s, kw) => (text.includes(kw) ? s + 1 : s), 0);

  let computed;
  if (urgencyScore >= 2) computed = 'HIGH';
  else if (urgencyScore >= 1 || text.length > 200) computed = 'MEDIUM';
  else computed = 'LOW';

  // Apply category cap: even if text screams EMERGENCY, category sets the ceiling
  return capPriority(computed, category || 'Others');
};

const getSchemeRecommendation = (category) => {
  return SCHEME_MAP[category] || null;
};

module.exports = { classifyGrievance, scorePriority, getSchemeRecommendation };
