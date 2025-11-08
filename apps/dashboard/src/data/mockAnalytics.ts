export type ModeShare = {
  label: string;
  value: number;
};

export type FeedbackSummary = {
  category: string;
  count: number;
  trend: "up" | "down" | "steady";
};

export const mockKpis = {
  totalTrips: 18240,
  activeUsers: 1284,
  co2SavedKg: 2640,
  rewardsRedeemed: 3420,
};

export const mockModeShare: ModeShare[] = [
  { label: "Walking", value: 34 },
  { label: "Cycling / E-scooter", value: 22 },
  { label: "Bus", value: 24 },
  { label: "MRT / LRT", value: 20 },
];

export const mockRidershipTrend = [
  { week: "Week 1", value: 1340 },
  { week: "Week 2", value: 1520 },
  { week: "Week 3", value: 1680 },
  { week: "Week 4", value: 1820 },
];

export const mockFeedbackSummary: FeedbackSummary[] = [
  { category: "User Experience", count: 56, trend: "down" },
  { category: "Technical Issues", count: 18, trend: "steady" },
  { category: "Transport Service", count: 42, trend: "up" },
];

export type RouteUsage = {
  id: string;
  name: string;
  intensity: number;
  distanceKm: number;
  coordinates: Array<[number, number]>;
};

export const mockRouteUsage: RouteUsage[] = [
  {
    id: "rt01",
    name: "Waterway Park ↔ Punggol Coast MRT",
    distanceKm: 2.4,
    intensity: 0.92,
    coordinates: [
      [103.9082, 1.4071],
      [103.9088, 1.4089],
      [103.9095, 1.4112],
      [103.9104, 1.414],
      [103.9111, 1.4168],
    ],
  },
  {
    id: "rt02",
    name: "Northshore Plaza ↔ Samudera LRT",
    distanceKm: 1.9,
    intensity: 0.74,
    coordinates: [
      [103.9143, 1.4142],
      [103.9161, 1.4163],
      [103.9174, 1.4189],
      [103.9183, 1.4212],
    ],
  },
  {
    id: "rt03",
    name: "Eco-Corridor ↔ Punggol Digital District",
    distanceKm: 3.1,
    intensity: 0.63,
    coordinates: [
      [103.9052, 1.4044],
      [103.9064, 1.4058],
      [103.9078, 1.4079],
      [103.9091, 1.4095],
      [103.9115, 1.4113],
    ],
  },
];

