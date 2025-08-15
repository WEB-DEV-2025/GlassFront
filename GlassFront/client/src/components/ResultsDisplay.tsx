import { useDocument, useDownloadJson, useDownloadMarkdown } from "@/hooks/use-document-processing";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import KeyPointsDisplay from "@/components/KeyPointsDisplay";

interface ResultsDisplayProps {
  documentId: string;
}

export default function ResultsDisplay({ documentId }: ResultsDisplayProps) {
  const { data: document, isLoading } = useDocument(documentId);
  const downloadJsonMutation = useDownloadJson();
  const downloadMarkdownMutation = useDownloadMarkdown();
  const { toast } = useToast();

  const handleDownloadJson = async () => {
    try {
      await downloadJsonMutation.mutateAsync(documentId);
      toast({
        title: "Download Started",
        description: "JSON file download has started.",
      });
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Failed to download JSON file.",
        variant: "destructive",
      });
    }
  };

  const handleDownloadMarkdown = async () => {
    try {
      await downloadMarkdownMutation.mutateAsync(documentId);
      toast({
        title: "Download Started",
        description: "Markdown file download has started.",
      });
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "Failed to download Markdown file.",
        variant: "destructive",
      });
    }
  };

  if (isLoading) {
    return (
      <div className="grid lg:grid-cols-2 gap-8 mb-8">
        <Skeleton className="h-96 rounded-3xl" />
        <Skeleton className="h-96 rounded-3xl" />
      </div>
    );
  }

  if (!document || document.status !== "completed") {
    return null;
  }

  return (
    <div className="space-y-8">
      {/* Key Points Display */}
      {document?.jsonOutput?.document?.keyPoints && document.jsonOutput.document.keyPoints.length > 0 && (
        <KeyPointsDisplay keyPoints={document.jsonOutput.document.keyPoints} />
      )}
      
      <div className="grid lg:grid-cols-2 gap-8 mb-8 animate-fade-in-up" data-testid="section-results">
      {/* JSON Output */}
      <div className="glass-card rounded-3xl p-6 hover-tilt">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-white flex items-center">
            <svg className="w-5 h-5 mr-3 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            JSON Output
          </h3>
          <Button
            onClick={handleDownloadJson}
            disabled={downloadJsonMutation.isPending}
            className="glass-card-dark px-4 py-2 rounded-lg text-white hover:bg-white/20 transition-all duration-300"
            data-testid="button-download-json"
          >
            {downloadJsonMutation.isPending ? (
              <svg className="animate-spin w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            )}
            Download
          </Button>
        </div>
        
        <div className="glass-card-dark rounded-xl p-4 font-mono text-sm text-white/80 overflow-auto max-h-96">
          <pre data-testid="text-json-output">
            {JSON.stringify(document.jsonOutput, null, 2)}
          </pre>
        </div>
      </div>

      {/* Markdown Output */}
      <div className="glass-card rounded-3xl p-6 hover-tilt">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-white flex items-center">
            <svg className="w-5 h-5 mr-3 text-green-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M22.269 19.385c-.13-.14-.283-.22-.442-.22-.243 0-.384.17-.384.384v.132c0 .543-.45.99-.99.99H3.126c-.543 0-.99-.447-.99-.99V4.615c0-.543.447-.99.99-.99h17.327c.54 0 .99.447.99.99v.132c0 .214.141.384.384.384.159 0 .312-.08.442-.22.13-.14.2-.33.2-.524V4.615c0-.99-.8-1.79-1.79-1.79H3.126c-.99 0-1.79.8-1.79 1.79v14.77c0 .99.8 1.79 1.79 1.79h17.327c.99 0 1.79-.8 1.79-1.79v-.172c0-.194-.07-.384-.2-.524z"/>
              <path d="M15 12l-3-3v2H7v2h5v2l3-3z"/>
            </svg>
            Markdown Output
          </h3>
          <Button
            onClick={handleDownloadMarkdown}
            disabled={downloadMarkdownMutation.isPending}
            className="glass-card-dark px-4 py-2 rounded-lg text-white hover:bg-white/20 transition-all duration-300"
            data-testid="button-download-markdown"
          >
            {downloadMarkdownMutation.isPending ? (
              <svg className="animate-spin w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            )}
            Download
          </Button>
        </div>
        
        <div className="glass-card-dark rounded-xl p-4 text-white/80 overflow-auto max-h-96 prose prose-invert prose-sm max-w-none">
          <div 
            dangerouslySetInnerHTML={{ 
              __html: document.markdownOutput?.replace(/\n/g, '<br>').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>') || ''
            }} 
            data-testid="text-markdown-output"
          />
        </div>
      </div>
      </div>
    </div>
  );
}
