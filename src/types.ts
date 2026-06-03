export interface GrowthRecord {
  date: string;
  weight: number; // in kg
  height: number; // in cm
  status: 'Normal' | 'Moderate (MAM)' | 'Severe (SAM)';
}

export interface VaccineRecord {
  id: string;
  name: string;
  dueDate: string;
  givenDate?: string;
  status: 'Completed' | 'Due' | 'Overdue' | 'Missed';
}

export interface VisitRecord {
  id: string;
  date: string;
  purpose: string;
  notes?: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled';
  riskScore: 'Low' | 'Medium' | 'High';
}

export interface FoodAllocation {
  id: string;
  date: string;
  item: string; // e.g. "THR (Take Home Ration)", "Hot Cooked Meal", "HCM + Egg"
  quantity: string;
  deliveryStatus: 'Delivered' | 'Pending';
}

export interface Child {
  id: string;
  name: string;
  ageInMonths: number;
  gender: 'Boy' | 'Girl';
  guardianName: string;
  village: string;
  phone: string;
  registrationDate: string;
  photoUrl?: string;
  nutritionStatus: 'Normal' | 'Moderate (MAM)' | 'Severe (SAM)';
  growthHistory: GrowthRecord[];
  vaccinations: VaccineRecord[];
  visits: VisitRecord[];
  attendance: { [date: string]: boolean }; // date (YYYY-MM-DD): present (true/false)
  foodAllocations: FoodAllocation[];
}

export interface AIInsight {
  id: string;
  type: 'warning' | 'recommendation' | 'success';
  title: string;
  description: string;
  childName?: string;
  childId?: string;
}

export interface Alert {
  id: string;
  childId: string;
  childName: string;
  type: 'Malnutrition (SAM)' | 'Vaccine Missed' | 'Missed Home Visit' | 'Emergency';
  priority: 'High' | 'Medium' | 'Low';
  description: string;
  date: string;
  resolved: boolean;
}

export interface ReportTemplate {
  id: string;
  title: string;
  code: string;
  governmentScheme: string;
  description: string;
  sections: string[];
}

export type UserRole = 'Worker' | 'Supervisor' | 'Admin';

export interface AppState {
  children: Child[];
  alerts: Alert[];
  userRole: UserRole;
  language: 'en' | 'hi' | 'mr';
  isLoggedIn: boolean;
  userProfile: {
    name: string;
    centerName: string;
    sector: string;
    district: string;
  };
}
