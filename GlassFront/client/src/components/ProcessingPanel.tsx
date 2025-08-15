import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useUploadDocument } from "@/hooks/use-document-processing";
import { useToast } from "@/hooks/use-toast";
import type { ProcessingOptions } from "@shared/schema";

interface ProcessingPanelProps {
  selectedFiles: File[];
  onProcessingStarted: (documentId: string) => void;
  disabled: boolean;
}

export default function ProcessingPanel({ selectedFiles, onProcessingStarted, disabled }: ProcessingPanelProps) {
  const [options, setOptions] = useState<ProcessingOptions>({
    autoDetectLanguage: true,
    extractText: true,
    extractTables: true,
    extractImages: true,
    extractCharts: true,
    extractForms: false,
    redactPII: false,
  });

  const uploadMutation = useUploadDocument();
  const { toast } = useToast();

  const handleOptionChange = (key: keyof ProcessingOptions, value: boolean) => {
    setOptions(prev => ({ ...prev, [key]: value }));
  };

  const handleStartProcessing = async () => {
    if (selectedFiles.length === 0) return;

    try {
      // For now, process the first file. In a real app, you might want to handle multiple files
      const file = selectedFiles[0];
      const result = await uploadMutation.mutateAsync({ file, options });
      
      onProcessingStarted(result.documentId);
      toast({
        title: "Processing Started",
        description: "Your document is being processed. You can monitor the progress below.",
      });
    } catch (error) {
      toast({
        title: "Upload Failed",
        description: error instanceof Error ? error.message : "Failed to upload document",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="animate-slide-in-right">
      <div className="glass-card card-3d neon-border rounded-3xl p-6">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center">
          <svg className="w-5 h-5 mr-3 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Processing Options
        </h3>

        {/* Language Detection */}
        <div className="mb-6">
          <label className="block text-white/80 mb-2">Language Detection</label>
          <div className="glass-card-dark rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-2">
              <Checkbox
                id="autoLang"
                checked={options.autoDetectLanguage}
                onCheckedChange={(checked) => handleOptionChange('autoDetectLanguage', !!checked)}
                data-testid="checkbox-auto-detect-language"
              />
              <label htmlFor="autoLang" className="text-white/70 text-sm">Auto-detect</label>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="bg-blue-500/20 text-blue-300 px-2 py-1 rounded text-xs">EN</span>
              <span className="bg-green-500/20 text-green-300 px-2 py-1 rounded text-xs">AR</span>
              <span className="bg-yellow-500/20 text-yellow-300 px-2 py-1 rounded text-xs">ZH</span>
              <span className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded text-xs">+30</span>
            </div>
          </div>
        </div>

        {/* Content Types */}
        <div className="mb-6">
          <label className="block text-white/80 mb-2">Extract Content</label>
          <div className="glass-card-dark rounded-lg p-3 space-y-3">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="extractText"
                checked={options.extractText}
                onCheckedChange={(checked) => handleOptionChange('extractText', !!checked)}
                data-testid="checkbox-extract-text"
              />
              <label htmlFor="extractText" className="text-white/70 text-sm">Text & Paragraphs</label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="extractTables"
                checked={options.extractTables}
                onCheckedChange={(checked) => handleOptionChange('extractTables', !!checked)}
                data-testid="checkbox-extract-tables"
              />
              <label htmlFor="extractTables" className="text-white/70 text-sm">Tables & Data</label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="extractImages"
                checked={options.extractImages}
                onCheckedChange={(checked) => handleOptionChange('extractImages', !!checked)}
                data-testid="checkbox-extract-images"
              />
              <label htmlFor="extractImages" className="text-white/70 text-sm">Images & Figures</label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="extractCharts"
                checked={options.extractCharts}
                onCheckedChange={(checked) => handleOptionChange('extractCharts', !!checked)}
                data-testid="checkbox-extract-charts"
              />
              <label htmlFor="extractCharts" className="text-white/70 text-sm">Charts & Graphs</label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="extractForms"
                checked={options.extractForms}
                onCheckedChange={(checked) => handleOptionChange('extractForms', !!checked)}
                data-testid="checkbox-extract-forms"
              />
              <label htmlFor="extractForms" className="text-white/70 text-sm">Forms & Fields</label>
            </div>
          </div>
        </div>

        {/* Privacy Options */}
        <div className="mb-6">
          <label className="block text-white/80 mb-2">Privacy & Security</label>
          <div className="glass-card-dark rounded-lg p-3">
            <div className="flex items-center space-x-2">
              <Checkbox
                id="redactPII"
                checked={options.redactPII}
                onCheckedChange={(checked) => handleOptionChange('redactPII', !!checked)}
                data-testid="checkbox-redact-pii"
              />
              <label htmlFor="redactPII" className="text-white/70 text-sm">Redact PII</label>
            </div>
          </div>
        </div>

        {/* Process Button */}
        <Button
          onClick={handleStartProcessing}
          disabled={disabled || uploadMutation.isPending}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          data-testid="button-start-processing"
        >
          {uploadMutation.isPending ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Uploading...
            </>
          ) : (
            <>
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
              Start Processing
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
