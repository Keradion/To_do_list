import sharp from 'sharp';
import pngToIco from 'png-to-ico';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const svgPath = path.join(root, 'assets/logos/favicon.svg');
const svg = fs.readFileSync(svgPath);
const outDirs = [
  path.join(root, 'assets/logos'),
  path.join(root, 'web/public/assets/logos'),
];
const sizes = [48, 96, 192, 512];

for (const dir of outDirs) {
  fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(svgPath, path.join(dir, 'favicon.svg'));
  for (const size of sizes) {
    const buf = await sharp(svg).resize(size, size).png().toBuffer();
    fs.writeFileSync(path.join(dir, `favicon-${size}.png`), buf);
  }
  const apple = await sharp(svg).resize(180, 180).png().toBuffer();
  fs.writeFileSync(path.join(dir, 'apple-touch-icon.png'), apple);
}

const png16 = await sharp(svg).resize(16, 16).png().toBuffer();
const png32 = await sharp(svg).resize(32, 32).png().toBuffer();
const png48 = await sharp(svg).resize(48, 48).png().toBuffer();
const ico = await pngToIco([png16, png32, png48]);
fs.writeFileSync(path.join(root, 'favicon.ico'), ico);
fs.writeFileSync(path.join(root, 'web/public/favicon.ico'), ico);

fs.mkdirSync(path.join(root, 'web/app'), { recursive: true });
fs.writeFileSync(
  path.join(root, 'web/app/icon.png'),
  await sharp(svg).resize(512, 512).png().toBuffer(),
);
fs.writeFileSync(
  path.join(root, 'web/app/apple-icon.png'),
  await sharp(svg).resize(180, 180).png().toBuffer(),
);

console.log('Generated square favicon assets (SVG, PNG, ICO)');
