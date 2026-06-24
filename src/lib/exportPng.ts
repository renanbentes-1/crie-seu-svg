import { toPng } from 'html-to-image';

interface ExportPngOptions {
  fileName?: string;
  pixelRatio?: number;
}

/**
 * Exports a DOM element as a downloadable PNG image.
 * Uses html-to-image with customizable configurations.
 * 
 * @param elementId The HTML ID of the element to capture.
 * @param options Additional options like file name and scale factor.
 */
export async function exportElementToPng(
  elementId: string,
  options: ExportPngOptions = {}
): Promise<boolean> {
  const { fileName = 'logomotion-3d.png', pixelRatio = 2 } = options;
  const element = document.getElementById(elementId);

  if (!element) {
    console.error(`Export error: Element with ID "${elementId}" not found.`);
    return false;
  }

  try {
    // We increase pixelRatio for high-quality, crisp PNG exports.
    // We also hide scrollbars and ensure custom backgrounds render correctly.
    const dataUrl = await toPng(element, {
      pixelRatio,
      cacheBust: true,
      style: {
        transform: 'scale(1)', // Ensure we export the true size, not scaled by CSS zoom
        transformOrigin: 'center',
      },
    });

    // Create a temporary anchor element to trigger the browser download
    const link = document.createElement('a');
    link.download = fileName;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    return true;
  } catch (error) {
    console.error('Error exporting PNG:', error);
    return false;
  }
}
