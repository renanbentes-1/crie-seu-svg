import React from 'react';
import { LogoUploader } from './LogoUploader';

interface ControlsPanelProps {
  logoColor: string;
  setLogoColor: (color: string) => void;
  bgColor: string;
  setBgColor: (color: string) => void;
  logoScale: number;
  setLogoScale: (scale: number) => void;
  onSvgUpload: (svgContent: string, fileName: string) => void;
  fileName: string | null;
  onReset: () => void;
}

export const ControlsPanel: React.FC<ControlsPanelProps> = ({
  logoColor,
  setLogoColor,
  bgColor,
  setBgColor,
  logoScale,
  setLogoScale,
  onSvgUpload,
  fileName,
  onReset,
}) => {
  const presetColors = [
    '#ffffff', // White
    '#6366f1', // Indigo
    '#3b82f6', // Blue
    '#10b981', // Emerald
    '#f59e0b', // Amber
    '#ef4444', // Red
    '#ec4899', // Pink
    '#000000', // Black
  ];

  const presetBgColors = [
    '#0f172a', // Slate 900
    '#020617', // Slate 950
    '#1e1b4b', // Indigo 950
    '#18002a', // Deep Violet
    '#121212', // Pure Dark
    '#ffffff', // Pure White
    '#f8fafc', // Slate 50
    '#0d9488', // Teal 600
  ];

  return (
    <div className="controls-panel glass-panel">
      <div className="controls-header">
        <h2>Painel de Controles</h2>
        {fileName && (
          <p className="file-name-display" title={fileName}>
            Arquivo: <strong>{fileName}</strong>
          </p>
        )}
      </div>

      <div className="controls-divider"></div>

      {/* Control: Logo Color */}
      <div className="control-group">
        <label>
          <span>Cor Principal do Logo</span>
          <span className="val-display" style={{ color: logoColor }}>
            {logoColor.toUpperCase()}
          </span>
        </label>
        
        <div className="color-picker-row">
          <input
            type="color"
            value={logoColor}
            onChange={(e) => setLogoColor(e.target.value)}
            className="color-input-picker"
          />
          <input
            type="text"
            value={logoColor}
            onChange={(e) => setLogoColor(e.target.value)}
            placeholder="#FFFFFF"
            maxLength={7}
            className="color-text-input"
          />
        </div>

        <div className="color-presets">
          {presetColors.map((color) => (
            <button
              key={color}
              className={`preset-btn ${logoColor.toLowerCase() === color.toLowerCase() ? 'active' : ''}`}
              style={{ backgroundColor: color }}
              onClick={() => setLogoColor(color)}
              title={color}
            />
          ))}
        </div>
      </div>

      {/* Control: Background Color */}
      <div className="control-group">
        <label>
          <span>Cor de Fundo do Preview</span>
          <span className="val-display">{bgColor.toUpperCase()}</span>
        </label>

        <div className="color-picker-row">
          <input
            type="color"
            value={bgColor}
            onChange={(e) => setBgColor(e.target.value)}
            className="color-input-picker"
          />
          <input
            type="text"
            value={bgColor}
            onChange={(e) => setBgColor(e.target.value)}
            placeholder="#0F172A"
            maxLength={7}
            className="color-text-input"
          />
        </div>

        <div className="color-presets">
          {presetBgColors.map((color) => (
            <button
              key={color}
              className={`preset-btn ${bgColor.toLowerCase() === color.toLowerCase() ? 'active' : ''}`}
              style={{ backgroundColor: color }}
              onClick={() => setBgColor(color)}
              title={color}
            />
          ))}
        </div>
      </div>

      {/* Control: Logo Scale */}
      <div className="control-group">
        <label htmlFor="scale-slider">
          <span>Escala do Logo</span>
          <span className="val-display">{logoScale.toFixed(2)}x</span>
        </label>
        <div className="slider-container">
          <input
            id="scale-slider"
            type="range"
            min="0.1"
            max="3.0"
            step="0.05"
            value={logoScale}
            onChange={(e) => setLogoScale(parseFloat(e.target.value))}
            className="slider-input"
          />
          <div className="slider-ticks">
            <span>0.1x</span>
            <span>1.0x</span>
            <span>2.0x</span>
            <span>3.0x</span>
          </div>
        </div>
      </div>

      <div className="controls-divider"></div>

      {/* Uploader integration & general actions */}
      <div className="controls-actions">
        <LogoUploader onSvgUpload={onSvgUpload} compact={true} />
        
        <button className="btn-outline" onClick={onReset}>
          <svg
            className="btn-icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          Restaurar Padrão
        </button>
      </div>
    </div>
  );
};
