import React, { useState, useRef } from 'react';

interface LogoUploaderProps {
  onSvgUpload: (svgContent: string, fileName: string) => void;
  compact?: boolean;
}

export const LogoUploader: React.FC<LogoUploaderProps> = ({ onSvgUpload, compact = false }) => {
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFiles = (files: FileList) => {
    if (files.length === 0) return;
    const file = files[0];
    
    if (file.type !== 'image/svg+xml' && !file.name.endsWith('.svg')) {
      alert('Por favor, envie apenas arquivos SVG válidos.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result;
      if (typeof text === 'string') {
        onSvgUpload(text, file.name);
      }
    };
    reader.readAsText(file);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(true);
  };

  const onDragLeave = () => {
    setIsDragActive(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(false);
    if (e.dataTransfer.files) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  if (compact) {
    return (
      <div className="compact-uploader">
        <input
          ref={fileInputRef}
          type="file"
          accept=".svg,image/svg+xml"
          onChange={onFileChange}
          style={{ display: 'none' }}
        />
        <button className="btn-secondary btn-sm" onClick={triggerFileInput}>
          <svg
            className="btn-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>
          Substituir Logo
        </button>
      </div>
    );
  }

  return (
    <div
      className={`upload-zone ${isDragActive ? 'drag-active' : ''}`}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      onClick={triggerFileInput}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".svg,image/svg+xml"
        onChange={onFileChange}
        style={{ display: 'none' }}
      />
      <div className="upload-content animate-fade-in">
        <div className="upload-icon-container">
          <svg
            className="upload-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>
        </div>
        <h3>Arraste seu SVG aqui</h3>
        <p className="upload-subtitle">ou clique para procurar em seu computador</p>
        <span className="upload-badge">Apenas arquivos .svg</span>
      </div>
    </div>
  );
};
