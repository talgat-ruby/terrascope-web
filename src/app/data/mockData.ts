export interface HistoryItem {
  id: string;
  name: string;
  date: string;
  area: number;
  objectCount: number;
}

export interface DetectedObject {
  id: string;
  class: 'buildings' | 'roads' | 'vegetation' | 'water' | 'bareland';
  confidence: number;
  area?: number;
  length?: number;
  geometry: { x: number; y: number; width?: number; height?: number }[];
}

export const historyItems: HistoryItem[] = [
  {
    id: '1',
    name: 'Downtown District Analysis',
    date: '2026-04-15',
    area: 12.4,
    objectCount: 1247,
  },
  {
    id: '2',
    name: 'Riverside Development',
    date: '2026-04-12',
    area: 8.9,
    objectCount: 892,
  },
  {
    id: '3',
    name: 'Industrial Zone Survey',
    date: '2026-04-08',
    area: 15.2,
    objectCount: 1534,
  },
];

export const categoryColors = {
  buildings: '#FF6B9D',
  roads: '#FFB347',
  vegetation: '#4ADE80',
  water: '#3B82F6',
  bareland: '#D4A574',
};

export const categoryLabels = {
  buildings: 'Buildings',
  roads: 'Roads',
  vegetation: 'Vegetation',
  water: 'Water Bodies',
  bareland: 'Bare Land',
};

export const mockObjects: DetectedObject[] = [
  // Buildings
  { id: 'b1', class: 'buildings', confidence: 94, area: 245.6, geometry: [{ x: 30, y: 25, width: 8, height: 6 }] },
  { id: 'b2', class: 'buildings', confidence: 89, area: 189.3, geometry: [{ x: 45, y: 30, width: 6, height: 5 }] },
  { id: 'b3', class: 'buildings', confidence: 92, area: 312.1, geometry: [{ x: 55, y: 22, width: 10, height: 7 }] },
  { id: 'b4', class: 'buildings', confidence: 87, area: 156.8, geometry: [{ x: 70, y: 35, width: 5, height: 4 }] },
  
  // Roads
  { id: 'r1', class: 'roads', confidence: 91, length: 456.7, geometry: [{ x: 10, y: 50 }, { x: 90, y: 50 }] },
  { id: 'r2', class: 'roads', confidence: 88, length: 342.3, geometry: [{ x: 50, y: 10 }, { x: 50, y: 90 }] },
  
  // Vegetation
  { id: 'v1', class: 'vegetation', confidence: 95, area: 1245.3, geometry: [{ x: 15, y: 60, width: 20, height: 25 }] },
  { id: 'v2', class: 'vegetation', confidence: 93, area: 892.1, geometry: [{ x: 65, y: 65, width: 18, height: 20 }] },
  
  // Water
  { id: 'w1', class: 'water', confidence: 97, area: 2341.8, geometry: [{ x: 20, y: 15, width: 15, height: 8 }] },
  
  // Bare land
  { id: 'bl1', class: 'bareland', confidence: 85, area: 567.4, geometry: [{ x: 75, y: 15, width: 12, height: 10 }] },
];

export const statisticsData = {
  totalObjects: 1247,
  areaAnalyzed: 12.4,
  avgConfidence: 91.3,
  processingTime: '3m 42s',
  categoryStats: [
    { category: 'Buildings', count: 487, area: 124.6, percentage: 42.3 },
    { category: 'Roads', count: 156, length: 24.8, percentage: 18.7 },
    { category: 'Vegetation', count: 342, area: 89.3, percentage: 28.1 },
    { category: 'Water', count: 89, area: 45.2, percentage: 7.4 },
    { category: 'Bare Land', count: 173, area: 34.7, percentage: 3.5 },
  ],
  zoneStats: [
    { zone: 'Zone A - North', buildings: 124, roadLength: 8.4, greenArea: 28.5, waterArea: 12.3, bareLand: 8.9 },
    { zone: 'Zone B - Central', buildings: 198, roadLength: 12.1, greenArea: 34.2, waterArea: 15.6, bareLand: 12.4 },
    { zone: 'Zone C - South', buildings: 165, roadLength: 4.3, greenArea: 26.6, waterArea: 17.3, bareLand: 13.4 },
  ],
};
