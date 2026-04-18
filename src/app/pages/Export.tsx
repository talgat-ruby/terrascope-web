import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, FileJson, Database, FolderArchive, FileSpreadsheet, FileText, Download, Check, ExternalLink, HelpCircle } from 'lucide-react';

interface ExportFormat {
  id: string;
  name: string;
  icon: any;
  description: string;
  fileSize: string;
  isPrimary?: boolean;
}

const exportFormats: ExportFormat[] = [
  {
    id: 'geojson',
    name: 'GeoJSON',
    icon: FileJson,
    description: 'Standard web-friendly format, works everywhere',
    fileSize: '3.2 MB',
    isPrimary: true,
  },
  {
    id: 'geopackage',
    name: 'GeoPackage',
    icon: Database,
    description: 'Efficient SQLite-based format for large datasets',
    fileSize: '2.8 MB',
  },
  {
    id: 'shapefile',
    name: 'Shapefile',
    icon: FolderArchive,
    description: 'Classic GIS format, compatible with all tools',
    fileSize: '4.1 MB',
  },
  {
    id: 'csv',
    name: 'CSV Statistics',
    icon: FileSpreadsheet,
    description: 'Tabular data only, no geometry',
    fileSize: '124 KB',
  },
  {
    id: 'pdf',
    name: 'PDF Report',
    icon: FileText,
    description: 'Full analysis report with maps and charts',
    fileSize: '8.4 MB',
  },
];

export function Export() {
  const navigate = useNavigate();
  const [selectedLayers, setSelectedLayers] = useState({
    buildings: true,
    roads: true,
    vegetation: true,
    water: true,
    bareland: true,
  });
  const [selectedFormats, setSelectedFormats] = useState<Record<string, boolean>>({
    geojson: true,
  });

  const toggleLayer = (layer: string) => {
    setSelectedLayers((prev) => ({ ...prev, [layer]: !prev[layer] }));
  };

  const toggleFormat = (formatId: string) => {
    setSelectedFormats((prev) => ({ ...prev, [formatId]: !prev[formatId] }));
  };

  const selectedLayerCount = Object.values(selectedLayers).filter(Boolean).length;
  const selectedFormatCount = Object.values(selectedFormats).filter(Boolean).length;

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
              <h1 className="text-xl text-gray-200">Export Results</h1>
              <p className="text-sm text-gray-400">Downtown District Analysis</p>
            </div>
          </div>
          <button
            onClick={() => navigate('/instructions')}
            className="px-4 py-2 bg-[#1A2036] border border-gray-700 rounded-lg text-sm text-gray-300 hover:border-[#06B6D4] transition-colors flex items-center gap-2"
          >
            <HelpCircle className="w-4 h-4" />
            Workflow Guide
          </button>
        </div>
      </div>

      <div className="p-8 max-w-6xl mx-auto">
        {/* Layer Selection */}
        <div className="mb-8">
          <h2 className="text-lg text-gray-200 mb-4">Select Layers to Include</h2>
          <div className="grid grid-cols-5 gap-4">
            {Object.entries(selectedLayers).map(([key, selected]) => (
              <button
                key={key}
                onClick={() => toggleLayer(key)}
                className={`p-4 rounded-xl border transition-all ${
                  selected
                    ? 'bg-[#06B6D4]/10 border-[#06B6D4]'
                    : 'bg-[#13182B] border-gray-700 hover:border-gray-600'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-300 capitalize">{key}</span>
                  {selected && <Check className="w-4 h-4 text-[#06B6D4]" />}
                </div>
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-gray-400">
            {selectedLayerCount} layer{selectedLayerCount !== 1 ? 's' : ''} selected
          </p>
        </div>

        {/* Export Formats */}
        <div className="mb-8">
          <h2 className="text-lg text-gray-200 mb-4">Export Formats</h2>
          <div className="grid grid-cols-2 gap-4">
            {exportFormats.map((format) => {
              const Icon = format.icon;
              const isSelected = selectedFormats[format.id];
              
              return (
                <div
                  key={format.id}
                  onClick={() => toggleFormat(format.id)}
                  className={`p-6 rounded-xl border transition-all cursor-pointer ${
                    format.isPrimary
                      ? 'bg-[#06B6D4]/5 border-[#06B6D4]'
                      : isSelected
                      ? 'bg-[#13182B] border-[#06B6D4]'
                      : 'bg-[#13182B] border-gray-700 hover:border-gray-600'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      format.isPrimary || isSelected ? 'bg-[#06B6D4]/20' : 'bg-[#1A2036]'
                    }`}>
                      <Icon className={`w-6 h-6 ${
                        format.isPrimary || isSelected ? 'text-[#06B6D4]' : 'text-gray-400'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-gray-200">{format.name}</h3>
                        {format.isPrimary && (
                          <span className="px-2 py-0.5 bg-[#06B6D4]/20 text-[#06B6D4] text-xs rounded">
                            Required
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-400 mb-2">{format.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">{format.fileSize}</span>
                        {isSelected && <Check className="w-4 h-4 text-[#06B6D4]" />}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Export Preview */}
        <div className="bg-[#13182B] border border-gray-700 rounded-xl p-6 mb-8">
          <h2 className="text-lg text-gray-200 mb-4">Export Contents</h2>
          <div className="space-y-2">
            {Object.entries(selectedFormats)
              .filter(([_, selected]) => selected)
              .map(([formatId]) => {
                const format = exportFormats.find((f) => f.id === formatId);
                if (!format) return null;
                
                return (
                  <div key={formatId} className="flex items-center justify-between py-2 px-3 bg-[#1A2036] rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-[#06B6D4]/20 flex items-center justify-center">
                        {React.createElement(format.icon, { className: 'w-4 h-4 text-[#06B6D4]' })}
                      </div>
                      <div>
                        <div className="text-sm text-gray-300">
                          downtown_district_analysis.{formatId === 'geopackage' ? 'gpkg' : formatId === 'shapefile' ? 'zip' : formatId}
                        </div>
                        <div className="text-xs text-gray-500">{format.fileSize}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button className="flex-1 py-4 bg-[#06B6D4] text-white rounded-xl text-lg hover:bg-[#0891B2] transition-colors flex items-center justify-center gap-2">
            <Download className="w-5 h-5" />
            Download Selected ({selectedFormatCount})
          </button>
          <button className="px-6 py-4 bg-[#13182B] border border-gray-700 text-gray-300 rounded-xl hover:border-[#06B6D4] transition-colors">
            Download All
          </button>
        </div>

        {/* QGIS Instructions */}
        <div className="mt-8 bg-[#13182B] border border-gray-700 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#06B6D4]/20 flex items-center justify-center flex-shrink-0">
              <ExternalLink className="w-5 h-5 text-[#06B6D4]" />
            </div>
            <div className="flex-1">
              <h3 className="text-gray-200 mb-2">Open in QGIS</h3>
              <ol className="text-sm text-gray-400 space-y-2 list-decimal list-inside">
                <li>Download the GeoJSON or GeoPackage file</li>
                <li>Open QGIS and go to Layer → Add Layer → Add Vector Layer</li>
                <li>Select your downloaded file and click Add</li>
                <li>The layers will be displayed with proper CRS (EPSG:4326)</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
