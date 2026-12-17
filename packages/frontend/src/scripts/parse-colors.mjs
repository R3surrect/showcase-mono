import console from 'node:console';
import fs from 'node:fs';
import path from 'node:path';

const inputPath  = path.resolve('src/global/styles/_variables.css');
const outputPath = path.resolve('src/global/styles/ts/variables.ts');

const css = fs.readFileSync(inputPath, 'utf-8');
const vars = Object.fromEntries(
  [...css.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)].map(m => [m[1], m[2].trim()])
);

const lines = Object.entries(vars).flatMap(([k, v]) => {
  const realVal = vars[v.match(/var\(--([\w-]+)\)/)?.[1]] || v;
  const hsl = realVal.match(/^hsl\(\s*(\d+),\s*(\d+)%,\s*(\d+)%\s*\)$/);
  if (!hsl) return [];

  const key = k.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
  return `  ${key}: { h: ${hsl[1]}, s: ${hsl[2]}, l: ${hsl[3]} },`;
});

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(
  outputPath,
  `// AUTO-GENERATED. DO NOT EDIT.\nexport const COLORS = {\n${lines.join('\n')}\n} as const;\n`
);

console.log(`🟢 Tokens generated: ${outputPath} ;`)
