export interface UserProfile {
  id: number;
  email: string;
  full_name: string;
  age?: number;
  gender?: string;
  created_at: string;
}

export interface AssessmentInput {
  gender: string;
  age: number;
  hypertension: number;
  heart_disease: number;
  smoking_history: string;
  bmi: number;
  HbA1c_level: number;
  blood_glucose_level: number;
}

export interface AssessmentRecord extends AssessmentInput {
  id: number;
  user_id: number;
  prediction: number;
  probability_or_confidence: number;
  estimated_diabetes_probability?: number;
  risk_level: string;
  created_at: string;
}

export interface DashboardSummary {
  has_assessment: boolean;
  total_assessments: number;
  latest_assessment: AssessmentRecord | null;
  history: AssessmentRecord[];
}

export interface TrendPoint {
  id: number;
  date: string;
  bmi: number;
  hba1c: number;
  blood_glucose: number;
  risk_level: string;
  probability: number;
}

export interface AnalysisData {
  has_data: boolean;
  total_count: number;
  latest: {
    bmi: number;
    hba1c: number;
    blood_glucose: number;
    hypertension: number;
    heart_disease: number;
    smoking_history: string;
    risk_level: string;
    probability: number;
    created_at: string;
  } | null;
  previous: {
    bmi: number;
    hba1c: number;
    blood_glucose: number;
    risk_level: string;
    probability: number;
    created_at: string;
  } | null;
  trends: TrendPoint[];
}

export interface FoodItem {
  id: string;
  name: string;
  category: string;
  description: string;
  serving_idea: string;
}

export interface LimitItem {
  name: string;
  description: string;
}

export interface LifestyleHabit {
  title: string;
  icon: string;
  advice: string;
}

export interface NutritionData {
  foods_to_prefer: FoodItem[];
  foods_to_limit: LimitItem[];
  lifestyle_habits: LifestyleHabit[];
}
