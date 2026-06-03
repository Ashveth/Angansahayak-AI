import { Child, Alert, ReportTemplate } from './types';

// Mock Children with highly authentic Indian profiles
export const MOCK_CHILDREN: Child[] = [
  {
    id: "CH-001",
    name: "Arjun Sharma",
    ageInMonths: 18,
    gender: "Boy",
    guardianName: "Sunita Sharma",
    village: "Ramnagar Sector A",
    phone: "9876543210",
    registrationDate: "2025-01-15",
    nutritionStatus: "Severe (SAM)",
    growthHistory: [
      { date: "2026-02-10", weight: 8.1, height: 75.2, status: "Moderate (MAM)" },
      { date: "2026-03-12", weight: 7.8, height: 75.8, status: "Severe (SAM)" },
      { date: "2026-04-15", weight: 7.4, height: 76.1, status: "Severe (SAM)" },
      { date: "2026-05-20", weight: 7.2, height: 76.4, status: "Severe (SAM)" }
    ],
    vaccinations: [
      { id: "V1", name: "BCG", dueDate: "2024-11-20", givenDate: "2024-11-20", status: "Completed" },
      { id: "V2", name: "Pentavalent-1", dueDate: "2025-01-05", givenDate: "2025-01-05", status: "Completed" },
      { id: "V3", name: "Rotavirus-1", dueDate: "2025-01-05", givenDate: "2025-01-05", status: "Completed" },
      { id: "V4", name: "Measles-Rubella (MR) 1st", dueDate: "2025-08-20", givenDate: "2025-08-22", status: "Completed" },
      { id: "V5", name: "DPT Booster-1", dueDate: "2026-05-20", status: "Overdue" },
      { id: "V6", name: "OPV Booster", dueDate: "2026-05-20", status: "Overdue" }
    ],
    visits: [
      { id: "VI-001", date: "2026-05-10", purpose: "Severe Malnutrition Assessment", status: "Completed", riskScore: "High", notes: "Child shows persistent loss of appetite. Advised RUTF intake and referred for primary clinical check." },
      { id: "VI-002", date: "2026-06-05", purpose: "Weight follow-up & Ghee supplement", status: "Scheduled", riskScore: "High" }
    ],
    attendance: {
      "2026-06-01": true,
      "2026-06-02": false,
      "2026-06-03": false
    },
    foodAllocations: [
      { id: "F1", date: "2026-05-01", item: "Take Home Ration (THR) - High Protein", quantity: "2.5 Kgs", deliveryStatus: "Delivered" },
      { id: "F2", date: "2026-06-01", item: "Take Home Ration (THR) - Egg Fortified", quantity: "2.5 Kgs", deliveryStatus: "Pending" }
    ]
  },
  {
    id: "CH-002",
    name: "Ananya Patil",
    ageInMonths: 8,
    gender: "Girl",
    guardianName: "Vidya Patil",
    village: "Ramnagar Sector A",
    phone: "9123456789",
    registrationDate: "2025-10-10",
    nutritionStatus: "Moderate (MAM)",
    growthHistory: [
      { date: "2026-03-10", weight: 6.8, height: 64.1, status: "Normal" },
      { date: "2026-04-12", weight: 6.4, height: 64.9, status: "Moderate (MAM)" },
      { date: "2026-05-18", weight: 6.3, height: 65.5, status: "Moderate (MAM)" }
    ],
    vaccinations: [
      { id: "V1", name: "BCG", dueDate: "2025-10-10", givenDate: "2025-10-10", status: "Completed" },
      { id: "V2", name: "OPV 1,2,3", dueDate: "2026-01-20", givenDate: "2026-01-22", status: "Completed" },
      { id: "V3", name: "Pentavalent 1,2,3", dueDate: "2026-01-20", givenDate: "2026-01-22", status: "Completed" },
      { id: "V4", name: "Measles-Rubella (MR) 1st", dueDate: "2026-07-10", status: "Due" }
    ],
    visits: [
      { id: "VI-003", date: "2026-05-12", purpose: "Growth Default Counsel", status: "Completed", riskScore: "Medium", notes: "Counselled mother Vidya on adding sprouted ragi kanji to home feeding routines." },
      { id: "VI-004", date: "2026-06-08", purpose: "Nutrition Demo", status: "Scheduled", riskScore: "Medium" }
    ],
    attendance: {
      "2026-06-01": true,
      "2026-06-02": true,
      "2026-06-03": true
    },
    foodAllocations: [
      { id: "F3", date: "2026-05-02", item: "Take Home Ration (THR)", quantity: "2.5 Kgs", deliveryStatus: "Delivered" },
      { id: "F4", date: "2026-06-02", item: "Take Home Ration (THR)", quantity: "2.5 Kgs", deliveryStatus: "Delivered" }
    ]
  },
  {
    id: "CH-003",
    name: "Karan Jadhav",
    ageInMonths: 36,
    gender: "Boy",
    guardianName: "Varsha Jadhav",
    village: "Sonapur Village",
    phone: "8887776665",
    registrationDate: "2023-07-20",
    nutritionStatus: "Normal",
    growthHistory: [
      { date: "2026-03-05", weight: 13.5, height: 94.2, status: "Normal" },
      { date: "2026-04-05", weight: 13.8, height: 95.0, status: "Normal" },
      { date: "2026-05-05", weight: 14.1, height: 95.8, status: "Normal" }
    ],
    vaccinations: [
      { id: "V1", name: "BCG", dueDate: "2023-07-20", givenDate: "2023-07-20", status: "Completed" },
      { id: "V2", name: "Pentavalent Cumulative", dueDate: "2023-11-20", givenDate: "2023-11-20", status: "Completed" },
      { id: "V3", name: "MR 1st Dose", dueDate: "2024-04-20", givenDate: "2024-04-21", status: "Completed" },
      { id: "V4", name: "DPT Booster-1", dueDate: "2025-01-20", givenDate: "2025-01-25", status: "Completed" },
      { id: "V5", name: "OPV Booster", dueDate: "2025-01-20", givenDate: "2025-01-25", status: "Completed" }
    ],
    visits: [
      { id: "VI-005", date: "2026-03-10", purpose: "Routine Follow-up", status: "Completed", riskScore: "Low" }
    ],
    attendance: {
      "2026-06-01": true,
      "2026-06-02": true,
      "2026-06-03": true
    },
    foodAllocations: [
      { id: "F5", date: "2026-05-05", item: "Hot Cooked Meal (HCM)", quantity: "Daily", deliveryStatus: "Delivered" },
      { id: "F6", date: "2026-06-01", item: "Hot Cooked Meal (HCM)", quantity: "Daily", deliveryStatus: "Delivered" }
    ]
  },
  {
    id: "CH-004",
    name: "Sanya Sheikh",
    ageInMonths: 15,
    gender: "Girl",
    guardianName: "Yasmin Sheikh",
    village: "Sonapur Village",
    phone: "7776665554",
    registrationDate: "2025-04-12",
    nutritionStatus: "Moderate (MAM)",
    growthHistory: [
      { date: "2026-03-15", weight: 8.5, height: 72.0, status: "Normal" },
      { date: "2026-04-15", weight: 7.9, height: 72.8, status: "Moderate (MAM)" },
      { date: "2026-05-15", weight: 7.6, height: 73.4, status: "Moderate (MAM)" }
    ],
    vaccinations: [
      { id: "V1", name: "BCG", dueDate: "2025-04-12", givenDate: "2025-04-12", status: "Completed" },
      { id: "V2", name: "Pentavalent Completed", dueDate: "2025-08-12", givenDate: "2025-08-12", status: "Completed" },
      { id: "V3", name: "MR 1st Dose", dueDate: "2026-01-12", status: "Missed" },
      { id: "V4", name: "DPT Booster-1", dueDate: "2026-05-15", status: "Due" }
    ],
    visits: [
      { id: "VI-006", date: "2026-05-22", purpose: "Overdue Vaccine Motivation", status: "Completed", riskScore: "High", notes: "Family is planning travels, hence missed immunization day. Strongly recommended visiting upcoming Wednesday camp." }
    ],
    attendance: {
      "2026-06-01": false,
      "2026-06-02": false,
      "2026-06-03": false
    },
    foodAllocations: [
      { id: "F7", date: "2026-05-01", item: "Take Home Ration (THR)", quantity: "2.5 Kgs", deliveryStatus: "Delivered" }
    ]
  },
  {
    id: "CH-005",
    name: "Rohan Deshmukh",
    ageInMonths: 24,
    gender: "Boy",
    guardianName: "Priyanka Deshmukh",
    village: "Ganesh Nagar Sector 3",
    phone: "9900112233",
    registrationDate: "2024-06-15",
    nutritionStatus: "Normal",
    growthHistory: [
      { date: "2026-03-12", weight: 11.2, height: 83.1, status: "Normal" },
      { date: "2026-04-12", weight: 11.5, height: 84.0, status: "Normal" },
      { date: "2026-05-12", weight: 11.8, height: 84.9, status: "Normal" }
    ],
    vaccinations: [
      { id: "V1", name: "BCG", dueDate: "2024-06-15", givenDate: "2024-06-15", status: "Completed" },
      { id: "V2", name: "OPV 1,2,3", dueDate: "2024-09-30", givenDate: "2024-09-30", status: "Completed" },
      { id: "V3", name: "MR 1st Dose", dueDate: "2025-03-15", givenDate: "2025-03-20", status: "Completed" },
      { id: "V4", name: "DPT Booster-1", dueDate: "2025-12-15", givenDate: "2025-12-18", status: "Completed" }
    ],
    visits: [],
    attendance: {
      "2026-06-01": true,
      "2026-06-02": true,
      "2026-06-03": true
    },
    foodAllocations: [
      { id: "F8", date: "2026-05-05", item: "Hot Cooked Meal (HCM)", quantity: "Daily", deliveryStatus: "Delivered" },
      { id: "F9", date: "2026-06-01", item: "Hot Cooked Meal (HCM)", quantity: "Daily", deliveryStatus: "Delivered" }
    ]
  }
];

// Initial Alerts derived from statuses
export const INITIAL_ALERTS: Alert[] = [
  {
    id: "AL-101",
    childId: "CH-001",
    childName: "Arjun Sharma",
    type: "Malnutrition (SAM)",
    priority: "High",
    description: "Arjun currently checks in the Severe Acute Malnutrition (SAM) red zone. Immediate local nutrition referral recommended.",
    date: "2026-05-20",
    resolved: false
  },
  {
    id: "AL-102",
    childId: "CH-004",
    childName: "Sanya Sheikh",
    type: "Vaccine Missed",
    priority: "High",
    description: "Sanya missed her scheduled MR 1st Dose vaccination under 9-12 months threshold. Crucial defaulter.",
    date: "2026-05-25",
    resolved: false
  },
  {
    id: "AL-103",
    childId: "CH-001",
    childName: "Arjun Sharma",
    type: "Missed Home Visit",
    priority: "Medium",
    description: "Arjun missed his scheduled bi-weekly weight assessment home review on June 1st.",
    date: "2026-06-02",
    resolved: false
  }
];

// Government Templates Mapping
export const SCHEME_TEMPLATES: ReportTemplate[] = [
  {
    id: "T1",
    title: "Monthly Progress Report (MPR)",
    code: "ICDS-AWW-MPR-V3",
    governmentScheme: "Integrated Child Development Services (ICDS)",
    description: "Monthly compilation of growth weights, vaccinations completed, THR rations, and overall preschool attendance records for sector submission.",
    sections: [
      "Section A: General Demographics & Enrollment Counters",
      "Section B: Supplementary Nutritional Distribution (THR and HCM Logs)",
      "Section C: Growth Assessments (Normal, MAM, SAM weight logs)",
      "Section D: Preschool Attendance and Immunization Coverage"
    ]
  },
  {
    id: "T2",
    title: "Pradhan Mantri Matru Vandana Yojana Form",
    code: "PMMVY-FORM-1A",
    governmentScheme: "PMMVY (Maternity Benefit)",
    description: "Registration and tracking for pregnant and lactating mothers for delivery of INR 5,000 cash incentive installments.",
    sections: [
      "Sec 1: Identity & Aadhaar Proof of Beneficiary",
      "Sec 2: LMP (Last Menstrual Period) Register & MC Protection Card Verification",
      "Sec 3: Institutional Delivery Certifications"
    ]
  },
  {
    id: "T3",
    title: "POSHAN Tracker Growth Standard Sync",
    code: "POSHAN-TRACK-GROWTH",
    governmentScheme: "National Nutrition Mission (POSHAN Abhiyaan)",
    description: "Format compliant with standard Poshan tracker entries: weight-for-age, height-for-age, and stunting indices of active children.",
    sections: [
      "Part I: Child Height (cm) & Weight (kg) Monthly Registries",
      "Part II: Severe Wasting Assessment Indices"
    ]
  }
];

// Accessibility Tokens / Figma Design Variables
export const DESIGN_TOKENS = {
  colors: {
    primary: { value: "#1E3A8A", comment: "Deep Navy Blue - Trust, Government, Authority" },
    secondary: { value: "#2563EB", comment: "Vibrant Slate Blue - Interaction headers" },
    accent: { value: "#14B8A6", comment: "Teal - Positive reinforcement, growth" },
    success: { value: "#16A34A", comment: "Green - Normal status, healthy charts" },
    warning: { value: "#F59E0B", comment: "Amber - Moderate risk indicators, due vaccines" },
    danger: { value: "#DC2626", comment: "Red - Serious malnutrition, overdue alarms" },
    background: { value: "#F8FAFC", comment: "Muted Blue-Gray offwhite background" },
    surface: { value: "#FFFFFF", comment: "Pure Card Canvas" }
  },
  typography: {
    headingFont: "Poppins",
    bodyFont: "Inter",
    sizes: {
      h1: "48px",
      h2: "36px",
      h3: "28px",
      h4: "24px",
      body: "16px",
      small: "14px"
    }
  },
  radius: {
    none: "0px",
    sm: "4px",
    md: "8px",
    lg: "16px",
    full: "9999px"
  },
  shadows: {
    flat: "none",
    soft: "0 4px 6px -1px rgb(0 0 0 / 0.05), 0 2px 4px -2px rgb(0 0 0 / 0.05)",
    vibrant: "0 10px 15px -3px rgb(30 58 138 / 0.08), 0 4px 6px -4px rgb(30 58 138 / 0.08)"
  }
};
