import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Check, Loader2 } from 'lucide-react';

const steps = [
  { id: 1, label: 'Loading image...', duration: 1000 },
  { id: 2, label: 'Splitting into tiles...', duration: 1500 },
  { id: 3, label: 'Detecting objects...', duration: 2500 },
  { id: 4, label: 'Post-processing results...', duration: 1200 },
  { id: 5, label: 'Generating GIS layers...', duration: 800 },
];

export function Processing() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (currentStep >= steps.length) {
      setTimeout(() => navigate('/results'), 500);
      return;
    }

    const step = steps[currentStep];
    const interval = 50;
    const increment = 100 / (step.duration / interval);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setCurrentStep((s) => s + 1);
            setProgress(0);
          }, 200);
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [currentStep, navigate]);

  const totalProgress = ((currentStep * 100) + progress) / steps.length;
  const estimatedTime = steps.slice(currentStep).reduce((acc, s) => acc + s.duration, 0);

  return (
    <div className="min-h-screen bg-[#0A0E1A] text-gray-100 flex items-center justify-center p-8">
      <div className="max-w-3xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-3xl mb-2 text-gray-100">Processing Satellite Image</h1>
          <p className="text-gray-400">Analyzing urban_area_2026.tif</p>
        </div>

        {/* Preview Image */}
        <div className="mb-12 rounded-xl overflow-hidden border border-gray-700">
          <img
            src="https://images.unsplash.com/photo-1567821574299-c1010c3d04a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYXRlbGxpdGUlMjBpbWFnZXJ5JTIwYWVyaWFsJTIwdmlldyUyMGNpdHl8ZW58MXx8fHwxNzc2NDM4NjMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Satellite preview"
            className="w-full h-64 object-cover opacity-70"
          />
        </div>

        {/* Overall Progress */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-400">Overall Progress</span>
            <span className="text-sm text-[#06B6D4]">{Math.round(totalProgress)}%</span>
          </div>
          <div className="h-2 bg-[#13182B] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#06B6D4] transition-all duration-300 ease-out"
              style={{ width: `${totalProgress}%` }}
            />
          </div>
        </div>

        {/* Steps */}
        <div className="bg-[#13182B] border border-gray-700 rounded-xl p-8 mb-6">
          <div className="space-y-6">
            {steps.map((step, index) => {
              const isCompleted = index < currentStep;
              const isCurrent = index === currentStep;
              const isPending = index > currentStep;

              return (
                <div key={step.id} className="flex items-center gap-4">
                  {/* Icon */}
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-colors ${
                      isCompleted
                        ? 'bg-[#06B6D4] text-white'
                        : isCurrent
                        ? 'bg-[#06B6D4]/20 text-[#06B6D4]'
                        : 'bg-[#1A2036] text-gray-600'
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="w-5 h-5" />
                    ) : isCurrent ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <div className="w-2 h-2 rounded-full bg-gray-600" />
                    )}
                  </div>

                  {/* Label and Progress */}
                  <div className="flex-1">
                    <div
                      className={`mb-2 ${
                        isCompleted || isCurrent ? 'text-gray-200' : 'text-gray-500'
                      }`}
                    >
                      {step.label}
                    </div>
                    {isCurrent && (
                      <div className="h-1.5 bg-[#1A2036] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#06B6D4] transition-all duration-100 ease-linear"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Time Remaining */}
        <div className="text-center text-sm text-gray-400">
          Estimated time remaining: {Math.ceil(estimatedTime / 1000)} seconds
        </div>
      </div>
    </div>
  );
}
