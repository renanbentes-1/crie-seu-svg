import React from 'react';

interface PreviewCanvasProps {
  modifiedSvgContent: string | null;
  backgroundColor: string;
  logoScale: number;
}

export const PreviewCanvas: React.FC<PreviewCanvasProps> = ({
  modifiedSvgContent,
  backgroundColor,
  logoScale,
}) => {
  if (!modifiedSvgContent) {
    return (
      <div className="preview-canvas-empty">
        <p>Aguardando upload de um arquivo SVG para exibição do preview...</p>
      </div>
    );
  }

  return (
    <div className="preview-canvas-container">
      {/* Visual canvas wrapper for styling, shadows, grid backdrop */}
      <div className="preview-viewport">
        {/* The actual element captured by html-to-image */}
        <div
          id="logo-preview-canvas"
          className="logo-capture-canvas"
          style={{ backgroundColor }}
        >
          {/* Wrapper to apply scaling to the SVG without distorting the capture area */}
          <div
            className="svg-scale-wrapper"
            style={{
              transform: `scale(${logoScale})`,
              transformOrigin: 'center center',
            }}
            dangerouslySetInnerHTML={{ __html: modifiedSvgContent }}
          />
        </div>
      </div>
      
      <div className="canvas-info-footer">
        <span className="info-badge">Capture Frame: 1024 x 1024 px (HD)</span>
      </div>
    </div>
  );
};
