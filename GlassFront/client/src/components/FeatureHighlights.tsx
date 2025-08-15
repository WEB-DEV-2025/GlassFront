export default function FeatureHighlights() {
  const features = [
    {
      title: "Advanced OCR",
      description: "Multilingual text recognition with handwriting support and 99.5% accuracy",
      icon: (
        <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      delay: "0.1s"
    },
    {
      title: "Smart Layout",
      description: "Preserves document structure, tables, and reading order across languages",
      icon: (
        <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
      delay: "0.2s"
    },
    {
      title: "Multiple Formats",
      description: "Export to JSON, Markdown, and structured data with full metadata",
      icon: (
        <svg className="w-8 h-8 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      delay: "0.3s"
    }
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6 mt-12" id="features">
      {features.map((feature, index) => (
        <div
          key={index}
          className="glass-card rounded-2xl p-6 text-center hover-tilt animate-fade-in-up"
          style={{ animationDelay: feature.delay }}
          data-testid={`feature-${index}`}
        >
          <div className="mb-4 flex justify-center">
            {feature.icon}
          </div>
          <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
          <p className="text-white/70">{feature.description}</p>
        </div>
      ))}
    </div>
  );
}
