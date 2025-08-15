import { useState } from "react";
import FileUploadZone from "@/components/FileUploadZone";
import ProcessingPanel from "@/components/ProcessingPanel";
import ProcessingStatus from "@/components/ProcessingStatus";
import ResultsDisplay from "@/components/ResultsDisplay";
import FeatureHighlights from "@/components/FeatureHighlights";
import type { ProcessingOptions } from "@shared/schema";

export default function Home() {
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [processingDocumentId, setProcessingDocumentId] = useState<string | null>(null);
  const [showResults, setShowResults] = useState(false);

  const handleFilesSelected = (files: File[]) => {
    setSelectedFiles(files);
    setShowResults(false);
    setProcessingDocumentId(null);
  };

  const handleProcessingStarted = (documentId: string) => {
    setProcessingDocumentId(documentId);
    setShowResults(false);
  };

  const handleProcessingComplete = () => {
    setShowResults(true);
  };

  return (
    <div className="min-h-screen relative overflow-hidden" style={{
      background: `
        radial-gradient(circle at 20% 80%, rgba(124, 58, 237, 0.8) 0%, transparent 50%),
        radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.8) 0%, transparent 50%),
        radial-gradient(circle at 40% 40%, rgba(236, 72, 153, 0.6) 0%, transparent 50%),
        linear-gradient(135deg, #000000 0%, #0a0a0a 100%)
      `,
      backgroundSize: '600% 600%',
      animation: 'fluid-background 20s ease infinite'
    }}>
      {/* Enhanced 3D Floating Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="floating-orb w-32 h-32 top-10 left-10" style={{animationDelay: '0s'}}></div>
        <div className="floating-orb w-24 h-24 top-32 right-20" style={{animationDelay: '-3s'}}></div>
        <div className="floating-orb w-40 h-40 bottom-20 left-1/4" style={{animationDelay: '-6s'}}></div>
        <div className="floating-orb w-28 h-28 bottom-32 right-10" style={{animationDelay: '-9s'}}></div>
        <div className="floating-orb w-36 h-36 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" style={{animationDelay: '-12s'}}></div>
        
        {/* Additional smaller orbs for depth */}
        <div className="floating-orb w-16 h-16 top-1/4 left-3/4" style={{animationDelay: '-2s'}}></div>
        <div className="floating-orb w-20 h-20 bottom-1/3 right-1/3" style={{animationDelay: '-5s'}}></div>
        <div className="floating-orb w-14 h-14 top-3/4 left-1/6" style={{animationDelay: '-8s'}}></div>
      </div>

      {/* Header */}
      <header className="relative z-10 px-6 py-4">
        <nav className="glass-card neon-border rounded-2xl px-6 py-4 max-w-7xl mx-auto hover-tilt">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 via-blue-500 to-pink-500 rounded-xl flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-400 via-blue-400 to-pink-400 animate-pulse opacity-75"></div>
                <svg className="w-7 h-7 text-white relative z-10 drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-white drop-shadow-sm" style={{fontFamily: "'Space Grotesk', sans-serif"}}>
                <span className="bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent">
                  DocuMorph
                </span>
              </h1>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <a href="#features" className="text-white/80 hover:text-white transition-colors duration-300">Features</a>
              <a href="#api" className="text-white/80 hover:text-white transition-colors duration-300">API Docs</a>
              <a href="#support" className="text-white/80 hover:text-white transition-colors duration-300">Support</a>
              <button className="glass-card px-4 py-2 rounded-lg text-white hover:bg-white/20 transition-all duration-300">
                <svg className="w-4 h-4 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Sign In
              </button>
            </div>
            <button className="md:hidden text-white" data-testid="button-mobile-menu">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="relative z-10 px-6 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-5xl md:text-7xl font-bold mb-6 drop-shadow-sm" style={{fontFamily: "'Space Grotesk', sans-serif"}}>
              <span className="relative inline-block">
                <span className="text-white relative z-10">AI-Powered Document</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500 bg-clip-text text-transparent animate-pulse"></div>
              </span>
              <br />
              <span className="relative inline-block mt-4">
                <span 
                  className="bg-gradient-to-r from-purple-400 via-blue-400 via-pink-400 to-purple-400 bg-clip-text text-transparent font-extrabold"
                  style={{
                    backgroundSize: '300% 300%',
                    animation: 'text-shimmer 3s ease-in-out infinite'
                  }}
                >
                  Intelligence
                </span>
                <div className="absolute -inset-2 bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500 rounded-lg opacity-20 blur-xl animate-pulse"></div>
              </span>
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-4xl mx-auto leading-relaxed" style={{fontFamily: "'Inter', sans-serif"}}>
              <span className="font-semibold bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
                Advanced multilingual document parsing
              </span>
              {" "}with layout-aware OCR, intelligent table extraction, and AI-powered content analysis for{" "}
              <span className="font-semibold bg-gradient-to-r from-pink-300 to-blue-300 bg-clip-text text-transparent">
                production-grade results
              </span>
            </p>
          </div>

          {/* Main Processing Interface */}
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            <div className="lg:col-span-2">
              <FileUploadZone
                onFilesSelected={handleFilesSelected}
                selectedFiles={selectedFiles}
              />
            </div>
            <div>
              <ProcessingPanel
                selectedFiles={selectedFiles}
                onProcessingStarted={handleProcessingStarted}
                disabled={selectedFiles.length === 0}
              />
            </div>
          </div>

          {/* Processing Status */}
          {processingDocumentId && (
            <ProcessingStatus
              documentId={processingDocumentId}
              onComplete={handleProcessingComplete}
            />
          )}

          {/* Results Display */}
          {showResults && processingDocumentId && (
            <ResultsDisplay documentId={processingDocumentId} />
          )}

          {/* Feature Highlights */}
          <FeatureHighlights />
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-8 mt-16">
        <div className="max-w-7xl mx-auto">
          <div className="glass-card rounded-2xl p-8">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <h4 className="text-white font-bold mb-4">DocuMorph</h4>
                <p className="text-white/70 text-sm">Next-generation document intelligence platform powered by advanced AI</p>
              </div>
              <div>
                <h5 className="text-white font-semibold mb-3">Features</h5>
                <ul className="space-y-2 text-white/70 text-sm">
                  <li>Multilingual OCR</li>
                  <li>Layout Detection</li>
                  <li>Table Extraction</li>
                  <li>Chart Analysis</li>
                </ul>
              </div>
              <div>
                <h5 className="text-white font-semibold mb-3">API</h5>
                <ul className="space-y-2 text-white/70 text-sm">
                  <li>REST Endpoints</li>
                  <li>WebSocket Streaming</li>
                  <li>Batch Processing</li>
                  <li>Webhooks</li>
                </ul>
              </div>
              <div>
                <h5 className="text-white font-semibold mb-3">Support</h5>
                <ul className="space-y-2 text-white/70 text-sm">
                  <li>Documentation</li>
                  <li>Code Examples</li>
                  <li>Community</li>
                  <li>Enterprise</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-white/20 mt-8 pt-6 text-center">
              <p className="text-white/60 text-sm">&copy; 2024 DocuMorph. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
