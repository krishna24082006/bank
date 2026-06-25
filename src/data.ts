import { UserProfile, Product, RecommendationHistoryItem } from "./types";

export const ARJUN_PROFILE: UserProfile = {
  id: "arjun",
  name: "Arjun",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDECPSd0FF_y08lI3cObg2Y6N1gqXJ7c25WQaQjHDgsLB9nrKvxdrTn0XOdDikCdMUAMpVquLEeed_3fhdnt-Z9s-A6WHQKS3SQUWWmwo7k1_zpSu91gzjR66Ad7_-QmSXVjvwyYIAe483WgD6QbkasgyXQpMQdPAufF3ZKUVwLiBVpmNTEum30PMZXde8fdcLgTvIjh5yhrNvONHNGDNfgHmaZMjDBmaFfTTMMCdoeHRsccJPM_BGbdDsq8DdJFrMOoOyaQudZbsU",
  currency: "₹",
  memberSince: "2022",
  tier: "Elite Member",
  assets: 1245000,
  assetsChange: "+4.2%",
  monthlySpend: 42800,
  spendChange: "-2.1%",
  healthScore: 84,
  healthStatus: "GREAT",
  adoptionPercentage: 60,
  advisorMaturityScore: 78,
  maturityLevel: "Level 3: Sophisticated Investor",
  goals: [
    { id: "g1", name: "Home Downpayment", target: 5000000, current: 3700000 },
    { id: "g2", name: "Retirement Fund", target: 20000000, current: 6400000 }
  ],
  preferences: {
    language: "en",
    pushAlerts: true,
    emailWeeklyDigest: false,
    predictiveInsights: true,
    riskProfiling: true
  },
  transactions: [
    { id: "t1", description: "Rent Payment", amount: 18000, category: "Housing", date: "2026-06-01", type: "expense" },
    { id: "t2", description: "Fresh Basket Grocery", amount: 3200, category: "Groceries", date: "2026-06-03", type: "expense" },
    { id: "t3", description: "Zara Apparel", amount: 4500, category: "Shopping", date: "2026-06-05", type: "expense" },
    { id: "t4", description: "The Bistro Dining", amount: 2800, category: "Dining", date: "2026-06-10", type: "expense" },
    { id: "t5", description: "TechCorp Dividend", amount: 15000, category: "Investments", date: "2026-06-15", type: "income" },
    { id: "t6", description: "Uber Rides", amount: 1200, category: "Transport", date: "2026-06-18", type: "expense" }
  ]
};

export const SARAH_PROFILE: UserProfile = {
  id: "sarah",
  name: "Sarah",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBVpxLFerkvj7B2a9bJHjOCJl_QaM-hKaFy5owrbcY0kS8t5nFi2Q0UVd-DwCFt1WuO6oWtj_Ebkr2LQFyBjSyWDOMB6mdwYji_YYPKe15mPkU1hzru9FatGrgwExPFYMKwaqaAbDIjpFC_CFO2oFbmbj3Mg845M5GzK_YPG9waI6NiyebXpVXVsqh0D4fIZgn7yfsZqCkf27oswuLl5-9qZj4BQn_jhQ6l38XU7EMnCZ9rrTqugKEi23XAb8uW8-85-C_bnI9k0pE",
  currency: "$",
  memberSince: "2023",
  tier: "Preferred Member",
  assets: 85200,
  assetsChange: "+5.1%",
  monthlySpend: 2840,
  spendChange: "-4.5%",
  healthScore: 82,
  healthStatus: "GREAT",
  adoptionPercentage: 45,
  advisorMaturityScore: 64,
  maturityLevel: "Level 2: Balanced Investor",
  goals: [
    { id: "g1", name: "Vacation Fund", target: 5000, current: 3900 },
    { id: "g2", name: "Emergency Fund", target: 20000, current: 8400 }
  ],
  preferences: {
    language: "en",
    pushAlerts: true,
    emailWeeklyDigest: true,
    predictiveInsights: true,
    riskProfiling: false
  },
  transactions: [
    { id: "t1", description: "Rent", amount: 1200, category: "Housing", date: "2026-06-01", type: "expense" },
    { id: "t2", description: "Travel Agency Flight", amount: 4500, category: "Travel", date: "2026-06-02", type: "expense" },
    { id: "t3", description: "Whole Foods", amount: 240, category: "Groceries", date: "2026-06-04", type: "expense" },
    { id: "t4", description: "Le Bernardin Dining", amount: 1240, category: "Dining", date: "2026-06-08", type: "expense" },
    { id: "t5", description: "Salary Deposit", amount: 6500, category: "Income", date: "2026-06-15", type: "income" }
  ]
};

export const ALEXANDER_PROFILE: UserProfile = {
  id: "alexander",
  name: "Alexander Vance",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDOM7sX32Qq-G5Xe64HnF5lXC_jZ10GqSTZrvKYkCNpsTotfgFrhhHU02O8vbMJYSWbD2fv-U72-MyEJeQ7xhVEBhJ8_eEHSrFFXhAcMYIMhXNejsxqymgDrT505AqhFOK5wGjbPBsyYE4LhyXYMQehRgdTUInvRvlczCrxT5dUpREGgpl-pyD_BTgeBOVud7uwZmMSEYajjr0w8zg5gmJSobYV7fedfX4ZADU1tEEfMzF5qwnCunay_5JR4BZzg7nA5Bnup1CJ00M",
  currency: "$",
  memberSince: "2021",
  tier: "Premium Member",
  assets: 412000,
  assetsChange: "+6.8%",
  monthlySpend: 6200,
  spendChange: "-1.2%",
  healthScore: 89,
  healthStatus: "EXCELLENT",
  adoptionPercentage: 75,
  advisorMaturityScore: 92,
  maturityLevel: "Level 4: Advanced Strategist",
  goals: [
    { id: "g1", name: "Home Downpayment", target: 150000, current: 111000 },
    { id: "g2", name: "Retirement Fund", target: 500000, current: 160000 }
  ],
  preferences: {
    language: "en",
    pushAlerts: true,
    emailWeeklyDigest: true,
    predictiveInsights: true,
    riskProfiling: true
  },
  transactions: [
    { id: "t1", description: "Mortgage", amount: 2500, category: "Housing", date: "2026-06-01", type: "expense" },
    { id: "t2", description: "Stock Allocation Buy", amount: 1500, category: "Investments", date: "2026-06-04", type: "expense" },
    { id: "t3", description: "Aero-Club Fitness", amount: 150, category: "Fitness", date: "2026-06-05", type: "expense" },
    { id: "t4", description: "Vanguard Dividend", amount: 8400, category: "Income", date: "2026-06-12", type: "income" }
  ]
};

export const ALL_PROFILES = [SARAH_PROFILE, ARJUN_PROFILE, ALEXANDER_PROFILE];

export const PRODUCTS_LIST: Product[] = [
  {
    id: "p1",
    name: "Global ESG Alpha",
    tag: "Top Rated",
    category: "ESG Focus",
    yield: "8.4%",
    minInvestment: "$500",
    description: "A diversified portfolio focusing on companies with high environmental and social scores.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhE9nptjzTHajJHZ6-suMKXiiY2wsqHLkwryQcXmsnVjAn-RNKaj3OegT4__JunaGOrQTwQ8LkR4vi60-VKhYwyE83Rv_L_BSvWW7XAdrHSv0EKByM7WSzB3gpClTdkJ4T0SZ5xYoQZVdeEpaVt619yQCYMxj-XnNws__253ETu7Xb6ByOcZHPgFHWNplo_8RB8xJ6mIGYyjUF3kh3c2GJdKpUpPLTvUoy7oYnk4qECwQhkiJLUSN7eFHDsALfL3TeFdYLMRsH0Xo"
  },
  {
    id: "p2",
    name: "Active Term Life",
    tag: "Popular",
    category: "Protection",
    yield: "Verified",
    minInvestment: "$24.00/mo",
    description: "Customizable life coverage with premium discounts for healthy lifestyle habits tracked via AI.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBIOYbNbCO0dzyqO5gUhaDqRFCf-hP32kX9NlrnN5xOdwfPEy2GjyXnaYl8aqzvfWdcYPCBqd-o4RUaPZ4ClJabOyD_HwTFDIJUkvGCMHjbCsF0L73cs3cGn7OXseNS4p_0yPylE10UeewIbVGFOc2qjC3hn3Ncl_4DjY5lNrgL6e2Cer-dWTKCcx4-3Ry5R0qMq1tbc5xUyvfj8DXOeV95W0TirP3iq1V13LSLGighs3GsLs2scExOgcIPSJdKM5CMDInN3Jv2XHU"
  },
  {
    id: "p3",
    name: "Lumina Sovereign Bond",
    tag: "Low Risk",
    category: "High Yield",
    yield: "4.2%",
    minInvestment: "$1,000",
    description: "Guaranteed institutional treasury bonds with optimized semiannual payouts.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBoA5zKKJHRJlZSPcq0F_nD_zObyW7FiEUTAL5Z_nWbjRcjr1zGEphHdubEiHQhYhDQa7wMKL8JSwAPXfRNtseIO7x0SaT8S5tCtqHrO7bRyIz3bqom3VjbzW2KEnKG4BGHdsD7hOokwJ42TrNKv5Qdl0TxKaFHITq7S5b_1drVZEE6vVj29uPfjERZpBb6YmET8PFeKmGpSXVN7gMihsUVCj4m_uSkZVodLYivA56WaiEFSz9XkYPQv_k_8YfoaeZXLLLCCeSJdpk"
  },
  {
    id: "p4",
    name: "Smart AutoPay Savings",
    tag: "Utility",
    category: "Tax Shielded",
    yield: "7.2%",
    minInvestment: "$50",
    description: "Automated recurring savings plan reallocated based on monthly expense cashflows.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDoyykLbvfKsCx79gcd82UiTndyvMy8W29Tp7JtvgyRdvxjCncEHzCrgrE5vi91g94BjsFcRghueiIjQeIAIbmFRWUH_4ujTZQs7xNbekxOda9s09OlVR56HxO2nvcvSq5rSoxUGTVoXIpiHdTIyek_3763wvpxRTsdxkCnfGDa_JoH9Oj7cASfMEOtbZwUu88Jg2O0w2PnSxlFYixhgmH6ZETE5LN3JqAD2oDxNiDOa2KtMJtfCPq_kHJ7VHPMBGLtaHTKW18qPts"
  }
];

export const RECOMMENDATION_HISTORY: RecommendationHistoryItem[] = [
  {
    id: "h1",
    title: "Emergency Fund Boost",
    date: "Oct 12, 2023",
    status: "Accepted",
    description: "Accepted: Transferred $1,000 to Tier 1 liquidity reserve.",
    impact: "+2.4% Yield",
    icon: "check_circle"
  },
  {
    id: "h2",
    title: "Crypto Portfolio Hedge",
    date: "Oct 05, 2023",
    status: "Dismissed",
    description: "Dismissed: User indicated \"Low interest in digital assets\" via coach survey.",
    impact: "N/A",
    icon: "visibility_off"
  },
  {
    id: "h3",
    title: "Recurring Subscription Cleanup",
    date: "Sep 28, 2023",
    status: "Accepted",
    description: "Accepted: Canceled 3 underutilized services (Streaming, Fitness App).",
    impact: "Saved $42/mo",
    icon: "bolt"
  }
];
