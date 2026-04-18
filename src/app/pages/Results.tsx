import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Settings, Download, BarChart3, Layers, X, ChevronLeft, ChevronRight, Move, HelpCircle } from 'lucide-react';
import { mockObjects, categoryColors, categoryLabels } from '../data/mockData';

interface BoundingBox {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  class: string;
  confidence: number;
}

const mockFiles = [
  { id: 'file-1', name: 'urban_area_2026.tif', url: 'https://images.unsplash.com/photo-1567821574299-c1010c3d04a2?w=1080' },
  { id: 'file-2', name: 'downtown_sector_a.tif', url: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1080' },
  { id: 'file-3', name: 'industrial_zone.tif', url: 'https://images.unsplash.com/photo-1486299267070-83823f5448dd?w=1080' },
];

export function Results() {
  const navigate = useNavigate();
  const [currentFileIndex, setCurrentFileIndex] = useState(0);
  const [visibleLayers, setVisibleLayers] = useState<Record<string, boolean>>({
    buildings: true,
    roads: true,
    vegetation: true,
    water: true,
    bareland: true,
  });
  const [confidenceThreshold, setConfidenceThreshold] = useState(80);
  const [selectedObject, setSelectedObject] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState<string | null>(null);
  const [isResizing, setIsResizing] = useState<string | null>(null);

  const toggleLayer = (layer: string) => {
    setVisibleLayers((prev) => ({ ...prev, [layer]: !prev[layer] }));
  };

  const nextFile = () => {
    setCurrentFileIndex((prev) => (prev + 1) % mockFiles.length);
  };

  const prevFile = () => {
    setCurrentFileIndex((prev) => (prev - 1 + mockFiles.length) % mockFiles.length);
  };

  const filteredObjects = mockObjects.filter(
    (obj) => visibleLayers[obj.class] && obj.confidence >= confidenceThreshold
  );

  const categoryCounts = Object.keys(categoryColors).reduce((acc, key) => {
    acc[key] = mockObjects.filter((obj) => obj.class === key).length;
    return acc;
  }, {} as Record<string, number>);

  const selectedObj = mockObjects.find((obj) => obj.id === selectedObject);

  const currentFile = mockFiles[currentFileIndex];

  return (
    <div className="h-screen bg-[#0A0E1A] text-gray-100 flex flex-col">
      {/* Top Bar */}
      <div className="h-16 bg-[#0F1419] border-b border-gray-900 flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <h1 className="text-lg text-gray-200">NURIS</h1>
          <span className="text-sm text-gray-600">•</span>
          <span className="text-sm text-gray-400">Analysis Results</span>
        </div>

        {/* File Switcher */}
        <div className="flex items-center gap-2">
          <button
            onClick={prevFile}
            disabled={mockFiles.length <= 1}
            className="w-8 h-8 flex items-center justify-center hover:bg-[#1A2036] rounded transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4 text-gray-400" />
          </button>
          <div className="px-4 py-1.5 bg-[#1A2036] rounded-lg border border-gray-800 min-w-[200px] text-center">
            <div className="text-sm text-gray-300">{currentFile.name}</div>
            <div className="text-xs text-gray-600">{currentFileIndex + 1} of {mockFiles.length}</div>
          </div>
          <button
            onClick={nextFile}
            disabled={mockFiles.length <= 1}
            className="w-8 h-8 flex items-center justify-center hover:bg-[#1A2036] rounded transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/statistics')}
            className="px-4 py-2 bg-[#1A2036] border border-gray-800 rounded-lg text-sm text-gray-300 hover:border-[#06B6D4] transition-colors flex items-center gap-2"
          >
            <BarChart3 className="w-4 h-4" />
            Statistics
          </button>
          <button
            onClick={() => navigate('/export')}
            className="px-4 py-2 bg-[#06B6D4] text-white rounded-lg text-sm hover:bg-[#0891B2] transition-colors flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Export
          </button>
          <button
            onClick={() => navigate('/instructions')}
            className="w-10 h-10 flex items-center justify-center hover:bg-[#1A2036] rounded-lg transition-colors"
          >
            <HelpCircle className="w-5 h-5 text-gray-400" />
          </button>
        </div>
      </div>

      <div className="flex-1 relative overflow-hidden">
        {/* Map View - Full Screen */}
        <div className="absolute inset-0 bg-[#0A0E1A]">
          {/* Satellite Image Base */}
          <div className="absolute inset-0">
            <img
              src={currentFile.url}
              alt="Satellite base map"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Object Overlays with Drag/Resize */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {filteredObjects.map((obj) => {
              const color = categoryColors[obj.class];

              if (obj.class === 'roads' && obj.geometry.length === 2) {
                const [start, end] = obj.geometry;
                return (
                  <g key={obj.id}>
                    <line
                      x1={`${start.x}%`}
                      y1={`${start.y}%`}
                      x2={`${end.x}%`}
                      y2={`${end.y}%`}
                      stroke={color}
                      strokeWidth="3"
                      className="pointer-events-auto cursor-pointer hover:opacity-80"
                      onClick={() => setSelectedObject(obj.id)}
                    />
                  </g>
                );
              }

              if (obj.geometry[0].width && obj.geometry[0].height) {
                const { x, y, width, height } = obj.geometry[0];
                const isSelected = selectedObject === obj.id;

                return (
                  <g key={obj.id}>
                    <rect
                      x={`${x}%`}
                      y={`${y}%`}
                      width={`${width}%`}
                      height={`${height}%`}
                      fill={color}
                      fillOpacity="0.3"
                      stroke={color}
                      strokeWidth={isSelected ? "3" : "2"}
                      className="pointer-events-auto cursor-move hover:opacity-80"
                      onClick={() => setSelectedObject(obj.id)}
                    />
                    {isSelected && (
                      <>
                        {/* Resize handles */}
                        <circle
                          cx={`${x}%`}
                          cy={`${y}%`}
                          r="6"
                          fill="#06B6D4"
                          className="pointer-events-auto cursor-nwse-resize"
                        />
                        <circle
                          cx={`${x + width}%`}
                          cy={`${y}%`}
                          r="6"
                          fill="#06B6D4"
                          className="pointer-events-auto cursor-nesw-resize"
                        />
                        <circle
                          cx={`${x}%`}
                          cy={`${y + height}%`}
                          r="6"
                          fill="#06B6D4"
                          className="pointer-events-auto cursor-nesw-resize"
                        />
                        <circle
                          cx={`${x + width}%`}
                          cy={`${y + height}%`}
                          r="6"
                          fill="#06B6D4"
                          className="pointer-events-auto cursor-nwse-resize"
                        />
                      </>
                    )}
                  </g>
                );
              }

              return null;
            })}
          </svg>

          {/* Floating Left Panel - Layer Controls (kepler.gl style) */}
          <div className="absolute left-6 top-6 w-80 bg-[#1A2036]/95 backdrop-blur-xl border border-gray-800/50 rounded-xl shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-gray-800/50">
              <div className="flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#06B6D4]" />
                <h2 className="text-base text-gray-200">Layers</h2>
              </div>
            </div>

            <div className="p-4 max-h-[calc(100vh-200px)] overflow-y-auto">
              {/* Layer Toggles */}
              <div className="space-y-2 mb-6">
                {Object.entries(categoryColors).map(([key, color]) => (
                  <div
                    key={key}
                    className="flex items-center justify-between p-3 bg-[#0F1419]/50 rounded-lg hover:bg-[#0F1419]/80 transition-colors"
                  >
                    <label className="flex items-center gap-3 flex-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={visibleLayers[key]}
                        onChange={() => toggleLayer(key)}
                        className="w-4 h-4 rounded accent-[#06B6D4]"
                      />
                      <div
                        className="w-3 h-3 rounded-sm flex-shrink-0 shadow-lg"
                        style={{ backgroundColor: color, boxShadow: `0 0 12px ${color}40` }}
                      />
                      <span className="text-sm text-gray-300">
                        {categoryLabels[key as keyof typeof categoryLabels]}
                      </span>
                    </label>
                    <span className="text-sm text-gray-500 font-mono">{categoryCounts[key]}</span>
                  </div>
                ))}
              </div>

              {/* Confidence Slider */}
              <div className="border-t border-gray-800/50 pt-4">
                <div className="mb-3">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm text-gray-400">Confidence</label>
                    <span className="text-sm text-[#06B6D4] font-mono">{confidenceThreshold}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={confidenceThreshold}
                    onChange={(e) => setConfidenceThreshold(Number(e.target.value))}
                    className="w-full h-2 bg-[#0F1419] rounded-lg appearance-none cursor-pointer accent-[#06B6D4]"
                  />
                </div>
                <p className="text-xs text-gray-500">
                  {filteredObjects.length} / {mockObjects.length} objects
                </p>
              </div>
            </div>
          </div>

          {/* Map Controls */}
          <div className="absolute bottom-6 right-6 bg-[#1A2036]/95 backdrop-blur-xl border border-gray-800/50 rounded-lg p-1.5 shadow-xl">
            <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#0F1419] rounded transition-colors text-xl">
              +
            </button>
            <div className="h-px bg-gray-800/50 my-1" />
            <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#0F1419] rounded transition-colors text-xl">
              −
            </button>
          </div>
        </div>

        {/* Floating Right Panel - Object Details (kepler.gl style) */}
        {selectedObj && (
          <div className="absolute right-6 top-6 w-96 bg-[#1A2036]/95 backdrop-blur-xl border border-gray-800/50 rounded-xl shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-gray-800/50">
              <div className="flex items-center justify-between">
                <h2 className="text-base text-gray-200">Object Details</h2>
                <button
                  onClick={() => setSelectedObject(null)}
                  className="w-8 h-8 flex items-center justify-center hover:bg-[#0F1419] rounded transition-colors"
                >
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            </div>

            <div className="p-5 max-h-[calc(100vh-200px)] overflow-y-auto">

              {/* Preview */}
              <div className="mb-6 rounded-lg overflow-hidden border border-gray-800/50">
                <img
                  src={currentFile.url}
                  alt="Object preview"
                  className="w-full h-48 object-cover"
                />
              </div>

              {/* Details */}
              <div className="space-y-4">
                <div>
                  <div className="text-xs text-gray-500 mb-1">Object ID</div>
                  <div className="text-sm text-gray-300 font-mono">{selectedObj.id}</div>
                </div>

                <div>
                  <div className="text-xs text-gray-500 mb-1">Class</div>
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-sm shadow-lg"
                      style={{
                        backgroundColor: categoryColors[selectedObj.class],
                        boxShadow: `0 0 12px ${categoryColors[selectedObj.class]}40`
                      }}
                    />
                    <div className="text-sm text-gray-300">
                      {categoryLabels[selectedObj.class]}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-xs text-gray-500 mb-1">Confidence Score</div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-[#0F1419] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#06B6D4] to-[#0891B2]"
                        style={{ width: `${selectedObj.confidence}%` }}
                      />
                    </div>
                    <span className="text-sm text-[#06B6D4] font-mono">{selectedObj.confidence}%</span>
                  </div>
                </div>

                {selectedObj.area && (
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Area</div>
                    <div className="text-sm text-gray-300 font-mono">{selectedObj.area.toFixed(1)} m²</div>
                  </div>
                )}

                {selectedObj.length && (
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Length</div>
                    <div className="text-sm text-gray-300 font-mono">{selectedObj.length.toFixed(1)} m</div>
                  </div>
                )}

                <div>
                  <div className="text-xs text-gray-500 mb-1">Source Image</div>
                  <div className="text-sm text-gray-300">{currentFile.name}</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
