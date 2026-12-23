const fs = require('fs');
const path = require('path');
fs.mkdirSync('www/fonts', { recursive: true });
const weights = [400, 500, 600, 700, 800, 900];
let css = '';
for (const w of weights) {
  const f = `inter-latin-${w}-normal.woff2`;
  fs.copyFileSync(path.join('node_modules/@fontsource/inter/files', f), path.join('www/fonts', f));
  css += `@font-face{font-family:'Inter';font-style:normal;font-weight:${w};font-display:swap;src:url(fonts/${f}) format('woff2');}\n`;
}
fs.writeFileSync('www/fonts.css', css);

let html = fs.readFileSync('src.html', 'utf8');
html = html.replace(/<link[^>]*fonts\.(googleapis|gstatic)\.com[^>]*>\s*/g, '');
html = html.replace(/<script src="https:\/\/cdn\.tailwindcss\.com"><\/script>\s*/, '');
html = html.replace(/<script>\s*tailwind\.config[\s\S]*?<\/script>\s*/, '');
html = html.replace(/<script>\s*\(function setupDynamicManifest[\s\S]*?<\/script>\s*/, '');
html = html.replace('</head>', '  <link rel="stylesheet" href="fonts.css" />\n  <link rel="stylesheet" href="tailwind.css" />\n</head>');
fs.writeFileSync('www/index.html', html);
console.log('index.html generado; referencias externas restantes:',
  (html.match(/https?:\/\/(?!www\.w3\.org)[^"'\s)]+/g) || []));
