import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Clock, Target, MapPin, Zap, Layers } from 'lucide-react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { statisticsData, categoryColors } from '../data/mockData';

// Mock data for multiple files
const fileStatistics = [
  {
    id: 'all',
    name: 'All Files',
    totalObjects: 1247,
    areaAnalyzed: 37.2,
    avgConfidence: 92,
    processingTime: '8m 15s',
    categoryStats: [
      { category: 'Buildings', count: 456, percentage: 38 },
      { category: 'Roads', count: 342, percentage: 28 },
      { category: 'Vegetation', count: 234, percentage: 19 },
      { category: 'Water', count: 145, percentage: 11 },
      { category: 'Bare Land', count: 70, percentage: 4 },
    ],
    zoneStats: [
      { zone: 'Sector A', buildings: 152, roadLength: 8.4, greenArea: 2.1, waterArea: 0.8, bareLand: 0.3 },
      { zone: 'Sector B', buildings: 134, roadLength: 7.2, greenArea: 1.9, waterArea: 0.5, bareLand: 0.2 },
      { zone: 'Sector C', buildings: 170, roadLength: 9.1, greenArea: 2.5, waterArea: 0.9, bareLand: 0.4 },
    ],
  },
  {
    id: 'file-1',
    name: 'urban_area_2026.tif',
    totalObjects: 542,
    areaAnalyzed: 12.4,
    avgConfidence: 94,
    processingTime: '2m 45s',
    categoryStats: [
      { category: 'Buildings', count: 198, percentage: 36 },
      { category: 'Roads', count: 156, percentage: 29 },
      { category: 'Vegetation', count: 98, percentage: 18 },
      { category: 'Water', count: 62, percentage: 12 },
      { category: 'Bare Land', count: 28, percentage: 5 },
    ],
    zoneStats: [
      { zone: 'Downtown', buildings: 87, roadLength: 4.2, greenArea: 0.8, waterArea: 0.3, bareLand: 0.1 },
      { zone: 'Midtown', buildings: 65, roadLength: 3.5, greenArea: 0.6, waterArea: 0.2, bareLand: 0.1 },
      { zone: 'Uptown', buildings: 46, roadLength: 2.8, greenArea: 0.5, waterArea: 0.1, bareLand: 0.0 },
    ],
  },
  {
    id: 'file-2',
    name: 'downtown_sector_a.tif',
    totalObjects: 389,
    areaAnalyzed: 10.2,
    avgConfidence: 91,
    processingTime: '2m 10s',
    categoryStats: [
      { category: 'Buildings', count: 142, percentage: 37 },
      { category: 'Roads', count: 108, percentage: 28 },
      { category: 'Vegetation', count: 78, percentage: 20 },
      { category: 'Water', count: 45, percentage: 11 },
      { category: 'Bare Land', count: 16, percentage: 4 },
    ],
    zoneStats: [
      { zone: 'Zone North', buildings: 58, roadLength: 3.1, greenArea: 0.9, waterArea: 0.3, bareLand: 0.1 },
      { zone: 'Zone South', buildings: 84, roadLength: 4.2, greenArea: 1.2, waterArea: 0.4, bareLand: 0.1 },
    ],
  },
  {
    id: 'file-3',
    name: 'industrial_zone.tif',
    totalObjects: 316,
    areaAnalyzed: 14.6,
    avgConfidence: 90,
    processingTime: '3m 20s',
    categoryStats: [
      { category: 'Buildings', count: 116, percentage: 37 },
      { category: 'Roads', count: 78, percentage: 25 },
      { category: 'Vegetation', count: 58, percentage: 18 },
      { category: 'Water', count: 38, percentage: 12 },
      { category: 'Bare Land', count: 26, percentage: 8 },
    ],
    zoneStats: [
      { zone: 'Industrial Park', buildings: 76, roadLength: 5.8, greenArea: 1.2, waterArea: 0.5, bareLand: 0.2 },
      { zone: 'Warehouse District', buildings: 40, roadLength: 3.9, greenArea: 0.7, waterArea: 0.2, bareLand: 0.1 },
    ],
  },
];

export function Statistics() {
  const navigate = useNavigate();
  const [selectedFileId, setSelectedFileId] = useState('all');

  const currentStats = fileStatistics.find(f => f.id === selectedFileId) || fileStatistics[0];

  const barChartData = currentStats.categoryStats.map((stat) => ({
    name: stat.category,
    count: stat.count,
  }));

  const pieChartData = currentStats.categoryStats.map((stat) => ({
    name: stat.category,
    value: stat.percentage,
  }));

  const colors = ['#FF6B9D', '#FFB347', '#4ADE80', '#3B82F6', '#D4A574'];

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-gray-100">
      {/* Header */}
      <div className="bg-[#13182B] border-b border-gray-800 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/results')}
              className="w-10 h-10 flex items-center justify-center hover:bg-[#1A2036] rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-400" />
            </button>
            <div>
              <h1 className="text-xl text-gray-200">Statistics Dashboard</h1>
              <p className="text-sm text-gray-400">Analysis Overview</p>
            </div>
          </div>

          {/* File Selector */}
          <div className="flex items-center gap-2 bg-[#1A2036] rounded-lg p-1 border border-gray-800">
            {fileStatistics.map((file) => (
              <button
                key={file.id}
                onClick={() => setSelectedFileId(file.id)}
                className={`px-4 py-2 rounded-md text-sm transition-all ${
                  selectedFileId === file.id
                    ? 'bg-[#06B6D4] text-white shadow-lg shadow-[#06B6D4]/20'
                    : 'text-gray-400 hover:text-gray-300 hover:bg-[#13182B]'
                }`}
              >
                {file.id === 'all' ? (
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4" />
                    {file.name}
                  </div>
                ) : (
                  <div className="max-w-[150px] truncate">{file.name}</div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Summary Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-[#13182B] border border-gray-700 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-[#06B6D4]/20 flex items-center justify-center">
                <Target className="w-5 h-5 text-[#06B6D4]" />
              </div>
              <div className="text-sm text-gray-400">Total Objects</div>
            </div>
            <div className="text-3xl text-gray-100">
              {currentStats.totalObjects.toLocaleString()}
            </div>
          </div>

          <div className="bg-[#13182B] border border-gray-700 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-[#06B6D4]/20 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-[#06B6D4]" />
              </div>
              <div className="text-sm text-gray-400">Area Analyzed</div>
            </div>
            <div className="text-3xl text-gray-100">
              {currentStats.areaAnalyzed} <span className="text-xl text-gray-400">km²</span>
            </div>
          </div>

          <div className="bg-[#13182B] border border-gray-700 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-[#06B6D4]/20 flex items-center justify-center">
                <Zap className="w-5 h-5 text-[#06B6D4]" />
              </div>
              <div className="text-sm text-gray-400">Avg Confidence</div>
            </div>
            <div className="text-3xl text-gray-100">
              {currentStats.avgConfidence}<span className="text-xl text-gray-400">%</span>
            </div>
          </div>

          <div className="bg-[#13182B] border border-gray-700 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-[#06B6D4]/20 flex items-center justify-center">
                <Clock className="w-5 h-5 text-[#06B6D4]" />
              </div>
              <div className="text-sm text-gray-400">Processing Time</div>
            </div>
            <div className="text-3xl text-gray-100">{currentStats.processingTime}</div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-2 gap-6 mb-8">
          {/* Bar Chart */}
          <div key={`bar-chart-${selectedFileId}`} className="bg-[#13182B] border border-gray-700 rounded-xl p-6">
            <h2 className="text-lg text-gray-200 mb-6">Object Count by Category</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1A2036" />
                <XAxis dataKey="name" stroke="#6B7280" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                <YAxis stroke="#6B7280" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1A2036',
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    color: '#E5E7EB',
                  }}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {barChartData.map((entry, index) => (
                    <Cell key={`${selectedFileId}-bar-${entry.name}-${index}`} fill={colors[index]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Chart */}
          <div key={`pie-chart-${selectedFileId}`} className="bg-[#13182B] border border-gray-700 rounded-xl p-6">
            <h2 className="text-lg text-gray-200 mb-6">Area Distribution by Category</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieChartData.map((entry, index) => (
                    <Cell key={`${selectedFileId}-pie-${entry.name}-${index}`} fill={colors[index]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1A2036',
                    border: '1px solid #374151',
                    borderRadius: '8px',
                    color: '#E5E7EB',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Zone Statistics Table */}
        <div className="bg-[#13182B] border border-gray-700 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg text-gray-200">Detailed Statistics per Zone</h2>
            {selectedFileId === 'all' && (
              <span className="text-xs text-gray-500 bg-[#1A2036] px-3 py-1 rounded-full">
                Aggregated from {fileStatistics.length - 1} files
              </span>
            )}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-3 px-4 text-sm text-gray-400">Zone Name</th>
                  <th className="text-right py-3 px-4 text-sm text-gray-400">Buildings</th>
                  <th className="text-right py-3 px-4 text-sm text-gray-400">Road Length (km)</th>
                  <th className="text-right py-3 px-4 text-sm text-gray-400">Green Area (km²)</th>
                  <th className="text-right py-3 px-4 text-sm text-gray-400">Water Area (km²)</th>
                  <th className="text-right py-3 px-4 text-sm text-gray-400">Bare Land (km²)</th>
                </tr>
              </thead>
              <tbody>
                {currentStats.zoneStats.map((zone, index) => (
                  <tr key={`${selectedFileId}-zone-${index}`} className="border-b border-gray-800 hover:bg-[#1A2036] transition-colors">
                    <td className="py-4 px-4 text-sm text-gray-200">{zone.zone}</td>
                    <td className="py-4 px-4 text-sm text-gray-300 text-right">{zone.buildings}</td>
                    <td className="py-4 px-4 text-sm text-gray-300 text-right">{zone.roadLength}</td>
                    <td className="py-4 px-4 text-sm text-gray-300 text-right">{zone.greenArea}</td>
                    <td className="py-4 px-4 text-sm text-gray-300 text-right">{zone.waterArea}</td>
                    <td className="py-4 px-4 text-sm text-gray-300 text-right">{zone.bareLand}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
