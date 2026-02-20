export type UserRole = "citizen" | "officer" | "admin";

export interface User {
  id: string;
  name: string;
  role: UserRole;
  department?: string;
  aadhaar?: string;
}

export interface Grievance {
  id: string;
  title: string;
  description: string;
  category: string;
  status: "submitted" | "in-progress" | "resolved" | "escalated";
  priority: "HIGH" | "MEDIUM" | "LOW";
  citizenId: string;
  citizenName: string;
  department: string;
  location: { lat: number; lng: number; address: string };
  createdAt: string;
  updatedAt: string;
  clusterId?: string;
  remarks?: string;
  scheme?: SchemeMapping;
}

export interface SchemeMapping {
  name: string;
  description: string;
  eligibility: string;
  applyLink: string;
}

export const CATEGORIES = [
  "Water", "Sanitation", "Roads", "Health",
  "Agriculture", "Food & Ration", "Housing", "Street Light", "Others"
] as const;

export const DEPARTMENTS: Record<string, string> = {
  "Water": "Dept. of Water Resources",
  "Sanitation": "Dept. of Urban Development",
  "Roads": "Ministry of Road Transport",
  "Health": "Ministry of Health",
  "Agriculture": "Dept. of Agriculture",
  "Food & Ration": "Dept. of Food & Public Distribution",
  "Housing": "Ministry of Housing",
  "Street Light": "Dept. of Urban Development",
  "Others": "General Administration",
};

export const SCHEME_MAP: Record<string, SchemeMapping> = {
  "Agriculture": {
    name: "PM-KISAN",
    description: "Direct income support of ₹6,000/year to farmer families",
    eligibility: "Small and marginal farmers with cultivable land",
    applyLink: "https://pmkisan.gov.in",
  },
  "Housing": {
    name: "PMAY (Pradhan Mantri Awas Yojana)",
    description: "Affordable housing for all under Housing for All mission",
    eligibility: "EWS/LIG/MIG categories without pucca house",
    applyLink: "https://pmaymis.gov.in",
  },
  "Health": {
    name: "Ayushman Bharat (PM-JAY)",
    description: "Health insurance cover of ₹5 lakh per family per year",
    eligibility: "Bottom 40% vulnerable families as per SECC data",
    applyLink: "https://pmjay.gov.in",
  },
  "Water": {
    name: "Jal Jeevan Mission",
    description: "Functional household tap connection to every rural household",
    eligibility: "All rural households without piped water supply",
    applyLink: "https://jaljeevanmission.gov.in",
  },
  "Food & Ration": {
    name: "NFSA (National Food Security Act)",
    description: "Subsidized food grains to priority households",
    eligibility: "BPL families and Antyodaya Anna Yojana beneficiaries",
    applyLink: "https://nfsa.gov.in",
  },
};

export const MOCK_GRIEVANCES: Grievance[] = [
  {
    id: "GRV-2024-001",
    title: "No water supply for 3 days",
    description: "Our ward has not received any water supply for the past 3 days. Multiple households affected.",
    category: "Water",
    status: "in-progress",
    priority: "HIGH",
    citizenId: "CIT001",
    citizenName: "Rajesh Kumar",
    department: "Dept. of Water Resources",
    location: { lat: 28.6139, lng: 77.209, address: "Karol Bagh, New Delhi" },
    createdAt: "2024-12-10T08:30:00Z",
    updatedAt: "2024-12-11T14:00:00Z",
    clusterId: "CLU-01",
    scheme: SCHEME_MAP["Water"],
  },
  {
    id: "GRV-2024-002",
    title: "Road pothole causing accidents",
    description: "Large pothole on main road near market area. Two accidents reported this week.",
    category: "Roads",
    status: "submitted",
    priority: "HIGH",
    citizenId: "CIT002",
    citizenName: "Priya Sharma",
    department: "Ministry of Road Transport",
    location: { lat: 19.076, lng: 72.8777, address: "Andheri West, Mumbai" },
    createdAt: "2024-12-12T10:15:00Z",
    updatedAt: "2024-12-12T10:15:00Z",
  },
  {
    id: "GRV-2024-003",
    title: "Garbage not collected for a week",
    description: "Municipal garbage collection has stopped in our area. Health hazard rising.",
    category: "Sanitation",
    status: "resolved",
    priority: "MEDIUM",
    citizenId: "CIT003",
    citizenName: "Amit Patel",
    department: "Dept. of Urban Development",
    location: { lat: 12.9716, lng: 77.5946, address: "Koramangala, Bengaluru" },
    createdAt: "2024-12-05T09:00:00Z",
    updatedAt: "2024-12-09T16:30:00Z",
    remarks: "Garbage collection resumed. Area cleaned.",
  },
  {
    id: "GRV-2024-004",
    title: "Ration card not updated",
    description: "Applied for ration card update 4 months ago. No response from PDS office.",
    category: "Food & Ration",
    status: "in-progress",
    priority: "MEDIUM",
    citizenId: "CIT004",
    citizenName: "Sunita Devi",
    department: "Dept. of Food & Public Distribution",
    location: { lat: 25.3176, lng: 82.9739, address: "Varanasi, Uttar Pradesh" },
    createdAt: "2024-11-20T11:00:00Z",
    updatedAt: "2024-12-08T13:00:00Z",
    scheme: SCHEME_MAP["Food & Ration"],
  },
  {
    id: "GRV-2024-005",
    title: "PHC lacks medicines",
    description: "Primary Health Centre in our village has no basic medicines for past month.",
    category: "Health",
    status: "escalated",
    priority: "HIGH",
    citizenId: "CIT005",
    citizenName: "Mohammed Ismail",
    department: "Ministry of Health",
    location: { lat: 17.385, lng: 78.4867, address: "Hyderabad, Telangana" },
    createdAt: "2024-12-01T07:45:00Z",
    updatedAt: "2024-12-10T09:00:00Z",
    scheme: SCHEME_MAP["Health"],
  },
  {
    id: "GRV-2024-006",
    title: "PM-KISAN installment not received",
    description: "Have not received PM-KISAN installment for the last 2 quarters despite being eligible.",
    category: "Agriculture",
    status: "submitted",
    priority: "MEDIUM",
    citizenId: "CIT006",
    citizenName: "Lakshmi Narayana",
    department: "Dept. of Agriculture",
    location: { lat: 15.3173, lng: 75.7139, address: "Hubli, Karnataka" },
    createdAt: "2024-12-13T06:00:00Z",
    updatedAt: "2024-12-13T06:00:00Z",
    scheme: SCHEME_MAP["Agriculture"],
  },
  {
    id: "GRV-2024-007",
    title: "PMAY house construction stalled",
    description: "House construction under PMAY scheme stopped mid-way. Contractor not responding.",
    category: "Housing",
    status: "in-progress",
    priority: "HIGH",
    citizenId: "CIT007",
    citizenName: "Deepa Kumari",
    department: "Ministry of Housing",
    location: { lat: 26.8467, lng: 80.9462, address: "Lucknow, Uttar Pradesh" },
    createdAt: "2024-11-15T14:30:00Z",
    updatedAt: "2024-12-07T10:00:00Z",
    scheme: SCHEME_MAP["Housing"],
  },
  {
    id: "GRV-2024-008",
    title: "Dirty water from taps",
    description: "Water coming from municipal taps is brown and has foul smell. Unsafe to drink.",
    category: "Water",
    status: "submitted",
    priority: "HIGH",
    citizenId: "CIT008",
    citizenName: "Kiran Bose",
    department: "Dept. of Water Resources",
    location: { lat: 22.5726, lng: 88.3639, address: "Salt Lake, Kolkata" },
    createdAt: "2024-12-14T08:00:00Z",
    updatedAt: "2024-12-14T08:00:00Z",
    clusterId: "CLU-01",
    scheme: SCHEME_MAP["Water"],
  },
];

export const STATS = {
  totalComplaints: 48572,
  resolvedComplaints: 31204,
  pendingComplaints: 12891,
  escalated: 4477,
  avgResolutionDays: 6.2,
  citizenSatisfaction: 78,
};

export const DEPT_STATS = [
  { name: "Water", complaints: 8420, resolved: 5630 },
  { name: "Roads", complaints: 7890, resolved: 4920 },
  { name: "Sanitation", complaints: 7200, resolved: 5100 },
  { name: "Health", complaints: 6540, resolved: 4200 },
  { name: "Agriculture", complaints: 5800, resolved: 3800 },
  { name: "Food & Ration", complaints: 5200, resolved: 3600 },
  { name: "Housing", complaints: 4522, resolved: 2654 },
  { name: "Others", complaints: 3000, resolved: 1300 },
];

export const WEEKLY_TRENDS = [
  { week: "Week 1", submitted: 420, resolved: 310 },
  { week: "Week 2", submitted: 480, resolved: 390 },
  { week: "Week 3", submitted: 510, resolved: 420 },
  { week: "Week 4", submitted: 390, resolved: 450 },
  { week: "Week 5", submitted: 550, resolved: 380 },
  { week: "Week 6", submitted: 470, resolved: 410 },
];
