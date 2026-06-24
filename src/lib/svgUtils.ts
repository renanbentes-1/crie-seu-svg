/**
 * Parses an SVG XML string into an SVGElement.
 */
export function parseSvgString(svgText: string): SVGElement | null {
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(svgText, 'image/svg+xml');
    const svgElement = doc.querySelector('svg');
    return svgElement;
  } catch (error) {
    console.error('Error parsing SVG string:', error);
    return null;
  }
}

/**
 * Serializes an SVGElement back into an XML string.
 */
export function serializeSvgElement(element: SVGElement): string {
  const serializer = new XMLSerializer();
  return serializer.serializeToString(element);
}

/**
 * Normalizes an SVGElement to be responsive by ensuring it has a viewBox
 * and setting its width and height to 100%.
 */
export function normalizeSvgDimensions(svg: SVGElement): void {
  // If there's no viewBox, try to create one from width and height
  if (!svg.getAttribute('viewBox')) {
    const widthAttr = svg.getAttribute('width');
    const heightAttr = svg.getAttribute('height');
    
    if (widthAttr && heightAttr) {
      const width = parseFloat(widthAttr);
      const height = parseFloat(heightAttr);
      if (!isNaN(width) && !isNaN(height)) {
        svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
      }
    } else {
      // Fallback default viewBox
      svg.setAttribute('viewBox', '0 0 500 500');
    }
  }

  // Remove fixed dimensions to allow CSS scaling
  svg.removeAttribute('width');
  svg.removeAttribute('height');
  svg.setAttribute('width', '100%');
  svg.setAttribute('height', '100%');
}

/**
 * Recursively updates the colors of SVG paths and shapes.
 * If an element has an active fill/stroke, we update it.
 * If it has no fill or stroke specified, we apply fill color (as default is black).
 */
export function applyColorToSvg(svg: SVGElement, color: string): void {
  const paintElements = svg.querySelectorAll(
    'path, circle, rect, polygon, polyline, ellipse, text, g'
  );

  paintElements.forEach((el) => {
    const tagName = el.tagName.toLowerCase();
    
    // Skip grouping elements unless they have explicit colors we want to override
    if (tagName === 'g') {
      const gFill = el.getAttribute('fill');
      const gStroke = el.getAttribute('stroke');
      if (gFill && gFill !== 'none' && !gFill.startsWith('url(')) {
        el.setAttribute('fill', color);
      }
      if (gStroke && gStroke !== 'none' && !gStroke.startsWith('url(')) {
        el.setAttribute('stroke', color);
      }
      return;
    }

    const fill = el.getAttribute('fill');
    const stroke = el.getAttribute('stroke');

    // 1. Handle Stroke elements (e.g. line art icons)
    if (stroke && stroke !== 'none' && !stroke.startsWith('url(')) {
      el.setAttribute('stroke', color);
      // If it also has a fill, and it's not none, recolor fill as well
      if (fill && fill !== 'none' && !fill.startsWith('url(')) {
        el.setAttribute('fill', color);
      }
      return;
    }

    // 2. Handle Fill elements (standard shape icons)
    if (fill && fill !== 'none' && !fill.startsWith('url(')) {
      el.setAttribute('fill', color);
      return;
    }

    // 3. Fallback: if element has neither fill nor stroke explicitly set to "none"
    // and is not a group or clipPath, default rendering usually fills it with black.
    // So we apply the custom fill.
    if (fill === null && stroke === null) {
      el.setAttribute('fill', color);
    }
  });
}

/**
 * Combines parsing, dimension normalization, and color mapping into a single helper.
 */
export function getModifiedSvgString(svgText: string, color: string): string {
  const svg = parseSvgString(svgText);
  if (!svg) return svgText;

  normalizeSvgDimensions(svg);
  applyColorToSvg(svg, color);

  return serializeSvgElement(svg);
}
