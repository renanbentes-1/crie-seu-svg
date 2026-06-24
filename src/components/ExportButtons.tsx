import React, { useState } from 'react';

interface ExportButtonsProps {
  onExportPng: () => Promise<boolean>;
  disabled: boolean;
}

export const ExportButtons: React.FC<ExportButtonsProps> = ({ onExportPng, disabled }) => {
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    if (disabled || isExporting) return;
    setIsExporting(true);

    // Give it a tiny delay to show loading state (for better UX)
    const success = await onExportPng();
    
    if (success) {
      // Temporary success effect
      setTimeout(() => setIsExporting(false), 800);
    } else {
      setIsExporting(false);
      alert('Falha ao exportar a imagem. Verifique o console para mais detalhes.');
    }
  };

  return (
    <div className="export-action-group">
      <button
        className={`btn-primary btn-lg ${isExporting ? 'exporting' : ''}`}
        onClick={handleExport}
        disabled={disabled || isExporting}
      >
        {isExporting ? (
          <>
            <svg className="spinner-icon" viewBox="0 0 24 24" fill="none">
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray="32"
                strokeLinecap="round"
              />
            </svg>
            Exportando...
          </>
        ) : (
          <>
            <svg
              className="btn-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Exportar PNG (Alta Resolução)
          </>
        )}
      </button>
    </div>
  );
};
