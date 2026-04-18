import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Upload as UploadIcon, FileUp, Clock, MapPin, X, Image as ImageIcon } from 'lucide-react';
import { historyItems } from '../data/mockData';

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  dimensions: string;
  crs: string;
  preview?: string;
}

export function Upload() {
  const navigate = useNavigate();
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    // Mock multiple file uploads
    const newFiles: UploadedFile[] = [
      {
        id: `file-${Date.now()}-1`,
        name: 'urban_area_2026.tif',
        size: 245.8,
        dimensions: '4096 × 4096 px',
        crs: 'EPSG:4326',
        preview: 'https://images.unsplash.com/photo-1567821574299-c1010c3d04a2?w=400',
      },
    ];

    setUploadedFiles([...uploadedFiles, ...newFiles]);
  };

  const removeFile = (id: string) => {
    setUploadedFiles(uploadedFiles.filter(f => f.id !== id));
  };

  const handleAnalyze = () => {
    navigate('/processing');
  };

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-gray-100">
      <div className="flex h-screen">
        {/* Left Sidebar - History */}
        <div className="w-80 bg-[#13182B] border-r border-gray-800 p-6">
          <h2 className="text-lg mb-6 text-gray-300">Project History</h2>
          <div className="space-y-3">
            {historyItems.map((item) => (
              <div
                key={item.id}
                className="bg-[#1A2036] border border-gray-700 rounded-lg p-4 hover:border-[#06B6D4] transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-sm text-gray-200">{item.name}</h3>
                </div>
                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {item.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {item.area} km²
                  </div>
                </div>
                <div className="mt-2 text-xs text-gray-500">
                  {item.objectCount.toLocaleString()} objects detected
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col items-center justify-center p-12">
          <div className="max-w-2xl w-full">
            <div className="text-center mb-8">
              <h1 className="text-4xl mb-3 text-gray-100">NURIS</h1>
              <p className="text-gray-400">Satellite Image Analysis System</p>
            </div>

            {/* Upload Zone */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-2xl transition-all ${
                uploadedFiles.length > 0 ? 'p-8' : 'p-16'
              } ${
                isDragging
                  ? 'border-[#06B6D4] bg-[#06B6D4]/10'
                  : 'border-gray-700 bg-[#13182B]'
              }`}
            >
              {uploadedFiles.length === 0 ? (
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 rounded-full bg-[#06B6D4]/20 flex items-center justify-center mb-6">
                    <FileUp className="w-10 h-10 text-[#06B6D4]" />
                  </div>
                  <h3 className="text-xl mb-2 text-gray-200">Upload Satellite Images</h3>
                  <p className="text-gray-400 mb-4">
                    Drag and drop GeoTIFF or TIF files here
                  </p>
                  <button className="px-6 py-2 bg-[#13182B] border border-gray-700 rounded-lg text-sm text-gray-300 hover:border-[#06B6D4] transition-colors">
                    Browse Files
                  </button>
                </div>
              ) : (
                <div>
                  <div className="grid grid-cols-3 gap-4 mb-4">
                    {uploadedFiles.map((file) => (
                      <div key={file.id} className="relative group bg-[#1A2036] border border-gray-700 rounded-xl overflow-hidden hover:border-[#06B6D4] transition-colors">
                        <button
                          onClick={() => removeFile(file.id)}
                          className="absolute top-2 right-2 z-10 w-6 h-6 bg-[#0A0E1A]/90 backdrop-blur rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-4 h-4 text-gray-300" />
                        </button>
                        {file.preview ? (
                          <img src={file.preview} alt={file.name} className="w-full h-32 object-cover" />
                        ) : (
                          <div className="w-full h-32 flex items-center justify-center bg-[#13182B]">
                            <ImageIcon className="w-8 h-8 text-gray-600" />
                          </div>
                        )}
                        <div className="p-3">
                          <div className="text-sm text-gray-200 truncate mb-1">{file.name}</div>
                          <div className="text-xs text-gray-500">{file.size} MB • {file.dimensions}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={handleDrop}
                    className="w-full py-3 border-2 border-dashed border-gray-700 rounded-lg text-sm text-gray-400 hover:border-[#06B6D4] hover:text-[#06B6D4] transition-colors flex items-center justify-center gap-2"
                  >
                    <FileUp className="w-4 h-4" />
                    Add More Files
                  </button>
                </div>
              )}
            </div>

            {/* Optional AOI Upload */}
            <div className="mt-4 text-center">
              <button className="text-sm text-gray-400 hover:text-[#06B6D4] transition-colors">
                + Upload AOI polygon (optional)
              </button>
            </div>

            {/* Analyze Button */}
            {uploadedFiles.length > 0 && (
              <div className="mt-8">
                <button
                  onClick={handleAnalyze}
                  className="w-full py-4 bg-[#06B6D4] text-white rounded-xl text-lg hover:bg-[#0891B2] transition-colors"
                >
                  Analyze {uploadedFiles.length} Image{uploadedFiles.length > 1 ? 's' : ''}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
