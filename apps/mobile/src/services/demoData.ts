export type DemoTrip = {
  id: string;
  mode: "Walk" | "Cycle" | "Bus" | "MRT" | "Scooter";
  distanceKm: number;
  points: number;
  completedAt: string;
};

export type DemoReward = {
  id: string;
  title: string;
  description: string;
  cost: number;
  category: "Transport" | "Retail" | "Food";
};

export type DemoChallenge = {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  reward: number;
};

export const demoTrips: DemoTrip[] = [
  {
    id: "1",
    mode: "Walk",
    distanceKm: 2.4,
    points: 24,
    completedAt: "2025-11-07T08:30:00Z",
  },
  {
    id: "2",
    mode: "Bus",
    distanceKm: 5.8,
    points: 35,
    completedAt: "2025-11-07T09:10:00Z",
  },
  {
    id: "3",
    mode: "Cycle",
    distanceKm: 4.2,
    points: 42,
    completedAt: "2025-11-06T18:05:00Z",
  },
];

export const demoRewards: DemoReward[] = [
  {
    id: "r1",
    title: "$5 Public Transport Voucher",
    description: "Redeemable for bus & MRT rides in Punggol.",
    cost: 400,
    category: "Transport",
  },
  {
    id: "r2",
    title: "Punggol Coast Eco-Cafe",
    description: "10% discount on sustainable meals.",
    cost: 350,
    category: "Food",
  },
  {
    id: "r3",
    title: "Neighborhood Grocer",
    description: "$8 off Green Produce bundle.",
    cost: 520,
    category: "Retail",
  },
];

export const demoChallenges: DemoChallenge[] = [
  {
    id: "c1",
    title: "Walk Punggol Promenade",
    description: "Log 10 km on foot this week.",
    progress: 7.6,
    target: 10,
    reward: 120,
  },
  {
    id: "c2",
    title: "Off-Peak MRT Champion",
    description: "Take 5 MRT rides between 10am-4pm.",
    progress: 3,
    target: 5,
    reward: 160,
  },
];

export const demoAnalytics = {
  totalTrips: 18240,
  totalUsers: 1284,
  averagePoints: 5600,
  weeklyTrend: [
    { label: "Mon", value: 420 },
    { label: "Tue", value: 510 },
    { label: "Wed", value: 620 },
    { label: "Thu", value: 580 },
    { label: "Fri", value: 760 },
    { label: "Sat", value: 840 },
    { label: "Sun", value: 690 },
  ],
  modeShare: [
    { label: "Walking", percentage: 38 },
    { label: "Cycling / E-scooter", percentage: 24 },
    { label: "Bus", percentage: 22 },
    { label: "MRT / LRT", percentage: 16 },
  ],
};

