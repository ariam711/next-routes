// src/lib/data.ts
export interface ArtPiece {
  id: string;
  title: string;
  artist: string;
  views: number;
  imageUrl: string;
}

export interface AnalyticsData {
  totalViews: number;
  activeUsers: number;
  revenue: number;
}

const ART_DB: ArtPiece[] = [
  {
    id: "1",
    title: "Sunset in Kyoto",
    artist: "Yuki Tanaka",
    views: 1205,
    imageUrl: "https://placehold.co/600x400/orange/white?text=Kyoto",
  },
  {
    id: "2",
    title: "Cyberpunk City",
    artist: "Alex Chen",
    views: 980,
    imageUrl: "https://placehold.co/600x400/purple/white?text=Cyberpunk",
  },
  {
    id: "3",
    title: "Silent Ocean",
    artist: "Maria Gomez",
    views: 3400,
    imageUrl: "https://placehold.co/600x400/blue/white?text=Ocean",
  },
  {
    id: "4",
    title: "Abstract Mind",
    artist: "John Doe",
    views: 560,
    imageUrl: "https://placehold.co/600x400/black/white?text=Abstract",
  },
];

// Helper to simulate network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Fast fetch - Simulates a quick DB query
 */
export async function getArtFeed(): Promise<ArtPiece[]> {
  await delay(500); // 0.5s delay
  return ART_DB;
}

/**
 * Slow fetch - Simulates complex aggregation
 */
export async function getAnalytics(): Promise<AnalyticsData> {
  await delay(3000); // 3s delay to demonstrate Parallel Route streaming
  return {
    totalViews: ART_DB.reduce((acc, curr) => acc + curr.views, 0),
    activeUsers: 45,
    revenue: 12500,
  };
}

/**
 * Single item fetch
 */
export async function getArtById(id: string): Promise<ArtPiece | undefined> {
  await delay(200);
  return ART_DB.find((art) => art.id === id);
}

/**
 * Helper for SSG
 */
export async function getAllArtIds() {
  return ART_DB.map((art) => ({ id: art.id }));
}
