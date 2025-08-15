import type { KeyPoint } from "@shared/schema";

interface KeyPointsDisplayProps {
  keyPoints: KeyPoint[];
}

export default function KeyPointsDisplay({ keyPoints }: KeyPointsDisplayProps) {
  if (!keyPoints || keyPoints.length === 0) {
    return null;
  }

  const getCategoryIcon = (category: KeyPoint['category']) => {
    switch (category) {
      case 'summary':
        return (
          <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        );
      case 'insight':
        return (
          <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        );
      case 'data':
        return (
          <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        );
      case 'action':
        return (
          <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        );
      case 'warning':
        return (
          <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        );
      default:
        return (
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
    }
  };

  const getCategoryColor = (category: KeyPoint['category']) => {
    switch (category) {
      case 'summary': return 'from-blue-500/20 to-blue-600/10';
      case 'insight': return 'from-purple-500/20 to-purple-600/10';
      case 'data': return 'from-green-500/20 to-green-600/10';
      case 'action': return 'from-emerald-500/20 to-emerald-600/10';
      case 'warning': return 'from-yellow-500/20 to-yellow-600/10';
      default: return 'from-gray-500/20 to-gray-600/10';
    }
  };

  return (
    <div className="glass-card card-3d neon-border rounded-3xl p-6 mb-8 animate-fade-in-up" data-testid="section-key-points">
      <div className="flex items-center mb-6">
        <svg className="w-6 h-6 mr-3 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
        <h3 className="text-2xl font-bold text-white" style={{fontFamily: "'Space Grotesk', sans-serif"}}>
          <span className="bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 bg-clip-text text-transparent">
            Key Insights
          </span>
        </h3>
      </div>

      <div className="grid gap-4">
        {keyPoints.map((point, index) => (
          <div
            key={point.id}
            className={`glass-card-dark rounded-xl p-4 transition-all duration-300 hover:scale-[1.02] hover:bg-gradient-to-r ${getCategoryColor(point.category)}`}
            style={{animationDelay: `${index * 0.1}s`}}
            data-testid={`key-point-${index}`}
          >
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 mt-1">
                {getCategoryIcon(point.category)}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-white font-semibold mb-1 flex items-center">
                  {point.title}
                  <span className="ml-2 px-2 py-0.5 text-xs bg-white/10 rounded-full text-white/70 capitalize">
                    {point.category}
                  </span>
                </h4>
                <p className="text-white/80 text-sm leading-relaxed mb-2">
                  {point.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <svg className="w-3 h-3 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                      <span className="text-xs text-white/60">
                        Confidence: {(point.confidence * 100).toFixed(0)}%
                      </span>
                    </div>
                    {point.pageReferences.length > 0 && (
                      <div className="flex items-center space-x-1">
                        <svg className="w-3 h-3 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <span className="text-xs text-white/60">
                          Page {point.pageReferences.join(', ')}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="w-16 h-1 bg-white/20 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-400 to-purple-400 rounded-full transition-all duration-1000"
                      style={{ width: `${point.confidence * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}