// Draws the picture of every theme into public/themes: node themes/build.mjs
import { mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { ART } from './art.mjs';
const out = new URL('../public/themes/', import.meta.url).pathname;
mkdirSync(out, { recursive: true });
for (const [name, draw] of Object.entries(ART)) for (const dark of [false, true]) {
    const file = `${out}${name === 'sbekCalm' ? 'sbek-page' : name === 'silkCloth' ? 'silk' : name}-${dark ? 'dark' : 'light'}`;
    if (name !== 'silkCloth') { writeFileSync(`${file}.svg`, draw(dark).replace(/(\d\.\d\d)\d+/g, '$1').replace(/>\s+</g, '><')); continue; }
    const { W, H, dots } = draw(dark);
    writeFileSync(`${file}.ppm`, Buffer.concat([Buffer.from(`P6 ${W} ${H} 255\n`), dots]));
    execFileSync('magick', [`${file}.ppm`, '-define', 'webp:lossless=true', `${file}.webp`]);
    rmSync(`${file}.ppm`);
}
