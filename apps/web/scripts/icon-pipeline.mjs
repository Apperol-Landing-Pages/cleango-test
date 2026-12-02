import { optimize } from 'svgo';
import { transform } from '@svgr/core';

const tags = new Set([
  'svg',
  'g',
  'path',
  'circle',
  'ellipse',
  'line',
  'polyline',
  'polygon',
  'rect',
]);
const attributes = new Set([
  'xmlns',
  'viewBox',
  'width',
  'height',
  'fill',
  'stroke',
  'stroke-width',
  'stroke-linecap',
  'stroke-linejoin',
  'stroke-miterlimit',
  'stroke-dasharray',
  'stroke-dashoffset',
  'fill-rule',
  'clip-rule',
  'opacity',
  'fill-opacity',
  'stroke-opacity',
  'd',
  'points',
  'x',
  'y',
  'x1',
  'x2',
  'y1',
  'y2',
  'cx',
  'cy',
  'r',
  'rx',
  'ry',
  'transform',
  'vector-effect',
]);

export async function compileIcon(source, componentName) {
  if (!/^[A-Z][A-Za-z0-9]*Icon$/.test(componentName))
    throw new Error('Invalid icon component name');
  if (source.length > 120_000 || /<!DOCTYPE|<!ENTITY|<\?/i.test(source))
    throw new Error('Unsupported SVG document');
  let rootFound = false;
  const checked = optimize(source, {
    plugins: [
      {
        name: 'validate-local-monochrome-icon',
        fn: () => ({
          element: {
            enter(node, parent) {
              if (!tags.has(node.name))
                throw new Error(`Unsupported icon element: ${node.name}`);
              if (node.name === 'svg') {
                if (parent.type !== 'root' || rootFound)
                  throw new Error('Expected a single SVG root');
                rootFound = true;
                const box = (node.attributes.viewBox ?? '')
                  .trim()
                  .split(/[ ,]+/)
                  .map(Number);
                if (
                  box.length !== 4 ||
                  box.some((value) => !Number.isFinite(value)) ||
                  box[2] <= 0 ||
                  box[3] <= 0
                )
                  throw new Error('SVG needs a valid viewBox');
              }
              for (const [name, value] of Object.entries(node.attributes)) {
                if (!attributes.has(name))
                  throw new Error(`Unsupported icon attribute: ${name}`);
                if (name === 'xmlns' && value !== 'http://www.w3.org/2000/svg')
                  throw new Error('Unexpected SVG namespace');
                if (
                  ['fill', 'stroke'].includes(name) &&
                  !['none', 'currentColor'].includes(value)
                )
                  throw new Error(
                    'Monochrome icons must use currentColor or none',
                  );
                if (/url\s*\(|javascript:|data:|[<>]/i.test(value))
                  throw new Error(
                    'SVG references are not allowed in inline icons',
                  );
              }
            },
          },
        }),
      },
    ],
  });
  if (!rootFound) throw new Error('Missing SVG root');
  const optimized = optimize(checked.data, {
    floatPrecision: 4,
    plugins: ['preset-default'],
  });
  return transform(
    optimized.data,
    {
      plugins: ['@svgr/plugin-jsx'],
      typescript: true,
      jsxRuntime: 'automatic',
      dimensions: false,
      svgProps: {
        width: '1em',
        height: '1em',
        'aria-hidden': 'true',
        focusable: 'false',
      },
    },
    { componentName },
  );
}
