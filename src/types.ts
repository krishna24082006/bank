export interface FinancialGoal {
  id: string;
  name: string;
  target: number;
  current: number;
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  category: string;
  date: string;
  type: "income" | "expense";
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  currency: string;
  memberSince: string;
  tier: string;
  assets: number;
  assetsChange: string;
  monthlySpend: number;
  spendChange: string;
  healthScore: number;
  healthStatus: string;
  adoptionPercentage: number;
  advisorMaturityScore: number;
  maturityLevel: string;
  goals: FinancialGoal[];
  preferences: {
    language: string;
    pushAlerts: boolean;
    emailWeeklyDigest: boolean;
    predictiveInsights: boolean;
    riskProfiling: boolean;
  };
  transactions: Transaction[];
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

export interface Product {
  id: string;
  name: string;
  tag?: string;
  category: string;
  yield: string;
  minInvestment: string;
  description: string;
  image: string;
  rating?: string;
}

export interface RecommendationHistoryItem {
  id: string;
  title: string;
  date: string;
  status: "Accepted" | "Dismissed" | "Ignored";
  description: string;
  impact: string;
  icon: string;
}
