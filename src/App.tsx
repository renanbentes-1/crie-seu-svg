import { useState, useMemo } from 'react';
import { LogoUploader } from './components/LogoUploader';
import { PreviewCanvas } from './components/PreviewCanvas';
import { ControlsPanel } from './components/ControlsPanel';
import { ExportButtons } from './components/ExportButtons';
import { getModifiedSvgString } from './lib/svgUtils';
import { exportElementToPng } from './lib/exportPng';

const DEFAULT_LOGO_COLOR = '#6366f1';
const DEFAULT_BG_COLOR = '#0f172a';
const DEFAULT_SCALE = 1.0;

function App() {
  const [rawSvg, setRawSvg] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [logoColor, setLogoColor] = useState<string>(DEFAULT_LOGO_COLOR);
  const [bgColor, setBgColor] = useState<string>(DEFAULT_BG_COLOR);
  const [logoScale, setLogoScale] = useState<number>(DEFAULT_SCALE);

  const handleSvgUpload = (svgContent: string, name: string) => {
    setRawSvg(svgContent);
    setFileName(name);
  };

  const handleReset = () => {
    setLogoColor(DEFAULT_LOGO_COLOR);
    setBgColor(DEFAULT_BG_COLOR);
    setLogoScale(DEFAULT_SCALE);
  };

  const handleExportPng = async (): Promise<boolean> => {
    const cleanFileName = fileName 
      ? `${fileName.replace('.svg', '')}-3d-motion.png` 
      : 'logomotion-3d-export.png';
      
    return await exportElementToPng('logo-preview-canvas', {
      fileName: cleanFileName,
      pixelRatio: 2,
    });
  };

  // Reactively calculate recolored and normalized SVG structure
  const modifiedSvgContent = useMemo(() => {
    if (!rawSvg) return null;
    return getModifiedSvgString(rawSvg, logoColor);
  }, [rawSvg, logoColor]);

  return (
    <div className="editor-app-wrapper">
      {/* Visual background accents */}
      <div className="bg-glow bg-glow-primary"></div>
      <div className="bg-glow bg-glow-secondary"></div>

      <header className="editor-navbar glass-panel">
        <div className="nav-logo">
          <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polygon points="12 2 2 7 12 12 22 7 12 2" />
            <polyline points="2 17 12 22 22 17" />
            <polyline points="2 12 12 17 22 12" />
          </svg>
          <h1>LogoMotion <span className="gradient-text">3D</span></h1>
          <span className="version-tag">Fase 1</span>
        </div>
        <p className="nav-subtitle">Editor de Logos Vetoriais 3D Estáticos</p>
      </header>

      <main className="editor-main-container">
        {!rawSvg ? (
          <div className="empty-state-container">
            <div className="empty-state-card glass-panel animate-fade-in">
              <div className="empty-header">
                <h2>Transforme seu Logo SVG</h2>
                <p>Envie seu arquivo de logo vetorial (.svg) para começar a customizar cores, escala e exportar em alta definição.</p>
              </div>
              <LogoUploader onSvgUpload={handleSvgUpload} />
            </div>
          </div>
        ) : (
          <div className="editor-workspace animate-fade-in">
            {/* Center Area: Preview and Download Actions */}
            <div className="workspace-center">
              <PreviewCanvas
                modifiedSvgContent={modifiedSvgContent}
                backgroundColor={bgColor}
                logoScale={logoScale}
              />
              
              <ExportButtons
                onExportPng={handleExportPng}
                disabled={!rawSvg}
              />
            </div>

            {/* Sidebar Area: Controls Panel */}
            <aside className="workspace-sidebar">
              <ControlsPanel
                logoColor={logoColor}
                setLogoColor={setLogoColor}
                bgColor={bgColor}
                setBgColor={setBgColor}
                logoScale={logoScale}
                setLogoScale={setLogoScale}
                onSvgUpload={handleSvgUpload}
                fileName={fileName}
                onReset={handleReset}
              />
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
