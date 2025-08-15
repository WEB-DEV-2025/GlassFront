import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface FileUploadZoneProps {
  onFilesSelected: (files: File[]) => void;
  selectedFiles: File[];
}

export default function FileUploadZone({ onFilesSelected, selectedFiles }: FileUploadZoneProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = Array.from(e.dataTransfer.files).filter(file => {
      const allowedTypes = [
        'application/pdf',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'image/jpeg',
        'image/png',
        'image/tiff',
        'image/jpg'
      ];
      return allowedTypes.includes(file.type);
    });
    
    if (files.length > 0) {
      onFilesSelected(files);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      onFilesSelected(files);
    }
  };

  const handleZoneClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="glass-card card-3d neon-border rounded-3xl p-8 animate-slide-in-left">
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-white mb-2 flex items-center">
          <svg className="w-6 h-6 mr-3 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
          Upload Documents
        </h3>
        <p className="text-white/70">Supports PDF, DOCX, PPTX, images, and scanned documents</p>
      </div>

      {/* Drag and Drop Zone */}
      <div
        className={cn(
          "drag-zone border-2 border-dashed border-white/30 rounded-2xl p-12 text-center mb-6 cursor-pointer transition-all duration-300",
          isDragOver && "border-blue-400/60 bg-blue-400/10 scale-105",
          "hover:border-blue-400/60"
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleZoneClick}
        data-testid="zone-file-upload"
      >
        <div className="mb-4">
          <div className="w-24 h-18 mx-auto rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center">
            <svg className="w-12 h-12 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
        </div>
        <h4 className="text-xl font-semibold text-white mb-2">Drag & drop files here</h4>
        <p className="text-white/60 mb-4">or click to browse</p>
        <button 
          className="glass-card px-6 py-3 rounded-xl text-white hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
          data-testid="button-choose-files"
        >
          <svg className="w-4 h-4 mr-2 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-5L9 5H5a2 2 0 00-2 2z" />
          </svg>
          Choose Files
        </button>
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".pdf,.docx,.pptx,.jpg,.jpeg,.png,.tiff"
          className="hidden"
          onChange={handleFileInputChange}
          data-testid="input-file-upload"
        />
      </div>

      {/* Selected Files */}
      {selectedFiles.length > 0 && (
        <div className="mb-6">
          <h5 className="text-white font-semibold mb-3">Selected Files:</h5>
          <div className="space-y-2">
            {selectedFiles.map((file, index) => (
              <div key={index} className="glass-card-dark rounded-lg p-3 flex items-center justify-between">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-blue-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <div>
                    <p className="text-white text-sm font-medium">{file.name}</p>
                    <p className="text-white/60 text-xs">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const newFiles = selectedFiles.filter((_, i) => i !== index);
                    onFilesSelected(newFiles);
                  }}
                  className="text-red-400 hover:text-red-300 transition-colors"
                  data-testid={`button-remove-file-${index}`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* File Format Icons */}
      <div className="grid grid-cols-5 gap-4">
        <div className="glass-card-dark rounded-xl p-4 text-center hover-tilt" data-testid="format-pdf">
          <svg className="w-8 h-8 text-red-400 mb-2 mx-auto" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8.267 14.68c-.184 0-.308.018-.372.036v1.178c.076.018.171.023.302.023.479 0 .774-.242.774-.651 0-.366-.254-.586-.704-.586zm3.487.012c-.2 0-.33.018-.407.036v2.61c.077.018.201.018.313.018.817.006 1.349-.444 1.349-1.396.006-.83-.479-1.268-1.255-1.268z"/>
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zM9.498 16.19c-.309.29-.765.42-1.296.42a2.23 2.23 0 0 1-.308-.018v1.426H7v-3.936A7.558 7.558 0 0 1 8.219 14c.557 0 .953.106 1.22.319.254.202.426.533.426.923-.001.392-.131.723-.367.948zm3.807 1.355c-.42.349-1.059.515-1.84.515-.468 0-.799-.03-1.024-.06v-3.917A7.947 7.947 0 0 1 11.66 14c.757 0 1.249.136 1.633.426.415.308.675.799.675 1.504 0 .763-.279 1.29-.663 1.615zM17 14.77h-1.532v.911H16.9v.734h-1.432v1.604h-.906V14.03H17v.74zM14 9h-1V4l5 5h-4z"/>
          </svg>
          <p className="text-white/70 text-sm">PDF</p>
        </div>
        <div className="glass-card-dark rounded-xl p-4 text-center hover-tilt" data-testid="format-docx">
          <svg className="w-8 h-8 text-blue-400 mb-2 mx-auto" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm4 18H6V4h7v5h5v11z"/>
          </svg>
          <p className="text-white/70 text-sm">DOCX</p>
        </div>
        <div className="glass-card-dark rounded-xl p-4 text-center hover-tilt" data-testid="format-pptx">
          <svg className="w-8 h-8 text-orange-400 mb-2 mx-auto" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm4 18H6V4h7v5h5v11zM8 15h2v1H8v-1zm0-2h2v1H8v-1zm4 0h4v1h-4v-1zm0 2h4v1h-4v-1z"/>
          </svg>
          <p className="text-white/70 text-sm">PPTX</p>
        </div>
        <div className="glass-card-dark rounded-xl p-4 text-center hover-tilt" data-testid="format-images">
          <svg className="w-8 h-8 text-green-400 mb-2 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className="text-white/70 text-sm">Images</p>
        </div>
        <div className="glass-card-dark rounded-xl p-4 text-center hover-tilt" data-testid="format-scans">
          <svg className="w-8 h-8 text-purple-400 mb-2 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h4M4 8h4m4 0V4m-4 4v4m0 0h4m-4 0H8m4 0v4" />
          </svg>
          <p className="text-white/70 text-sm">Scans</p>
        </div>
      </div>
    </div>
  );
}
