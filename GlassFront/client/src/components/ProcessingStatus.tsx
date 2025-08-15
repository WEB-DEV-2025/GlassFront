import { useEffect } from "react";
import { useProcessingStages } from "@/hooks/use-document-processing";
import { cn } from "@/lib/utils";

interface ProcessingStatusProps {
  documentId: string;
  onComplete: () => void;
}

export default function ProcessingStatus({ documentId, onComplete }: ProcessingStatusProps) {
  const { data: stages, isLoading } = useProcessingStages(documentId);

  useEffect(() => {
    if (stages && stages.length > 0) {
      const allCompleted = stages.every(stage => stage.status === "completed");
      const anyFailed = stages.some(stage => stage.status === "failed");
      
      if (allCompleted && !anyFailed) {
        setTimeout(() => onComplete(), 1000);
      }
    }
  }, [stages, onComplete]);

  if (isLoading || !stages) {
    return null;
  }

  const stageIcons = [
    { icon: "🔍", color: "text-blue-400" },
    { icon: "👁️", color: "text-green-400" },
    { icon: "📊", color: "text-purple-400" },
    { icon: "📄", color: "text-pink-400" },
  ];

  return (
    <div className="glass-card rounded-3xl p-8 mb-8 animate-scale-in" data-testid="section-processing-status">
      <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
        <svg className="w-6 h-6 mr-3 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
        AI Processing Pipeline
      </h3>

      <div className="space-y-4">
        {stages.map((stage, index) => {
          const stageIcon = stageIcons[index] || stageIcons[0];
          const isActive = stage.status === "processing";
          const isCompleted = stage.status === "completed";
          const isFailed = stage.status === "failed";
          
          return (
            <div
              key={stage.id}
              className={cn(
                "flex items-center justify-between glass-card-dark rounded-xl p-4 transition-all duration-500",
                isActive && "ring-2 ring-blue-400/50 bg-blue-400/5",
                isCompleted && "bg-green-400/5",
                isFailed && "bg-red-400/5"
              )}
              data-testid={`stage-${index}`}
            >
              <div className="flex items-center">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center mr-4 transition-all duration-300",
                  isCompleted && "bg-green-500",
                  isActive && "bg-blue-500 animate-pulse",
                  isFailed && "bg-red-500",
                  !isActive && !isCompleted && !isFailed && "bg-gray-500"
                )}>
                  {isCompleted ? (
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : isFailed ? (
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  ) : (
                    <span className="text-white text-sm">{stageIcon.icon}</span>
                  )}
                </div>
                <div>
                  <h4 className="text-white font-semibold">{stage.stageName}</h4>
                  <p className="text-white/60 text-sm">
                    {isFailed ? stage.errorMessage : 
                     isCompleted ? "Complete" :
                     isActive ? "Processing..." : "Waiting..."}
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <div className="w-24 h-2 bg-white/20 rounded-full mr-3 overflow-hidden">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-1000",
                      isCompleted && "bg-gradient-to-r from-green-500 to-green-600",
                      isActive && "bg-gradient-to-r from-blue-500 to-blue-600",
                      isFailed && "bg-gradient-to-r from-red-500 to-red-600",
                      !isActive && !isCompleted && !isFailed && "bg-gray-500"
                    )}
                    style={{ width: `${stage.progress || 0}%` }}
                  />
                </div>
                <span className={cn(
                  "text-sm",
                  isCompleted && "text-green-400",
                  isActive && "text-blue-400",
                  isFailed && "text-red-400",
                  !isActive && !isCompleted && !isFailed && "text-white/80"
                )}>
                  {stage.progress || 0}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
