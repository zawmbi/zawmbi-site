/* Builds public/og.png (1200×630): the Zawmbi mascot head beside the name.
   Run with `node scripts/make-og.mjs` after changing the mascot or the text.
   The pixel grid and palette are copied from src/components/Ghoul.astro. */
import sharp from 'sharp';

const PAL = {
  o: '#222b29', g: '#7e9a90', s: '#62807a', h: '#9eb7ab', e: '#172019',
  w: '#dce5de', k: '#a98a8a', t: '#4e6a5e',
};
const HEAD = [
  '.....oooooooo.....',
  '...oohhththhhoo...',
  '..ohggtttttgggho..',
  '.ogggggtgtggggggo.',
  '.oggggggggggggggo.',
  '.oggggggggggggggo.',
  '.ogweeggweegggggo.',
  '.ogeeeggeeeggggggo',
  '.ogeeeggeeeggggggo',
  '.okkggggggkkggggo.',
  '.okkggggggkkggggo.',
  '.osggggggggggggso.',
  '..osggggggggggso..',
  '...oossssssssoo...',
  '.....oooooooo.....',
].map((r) => r.split('').reverse().join(''));

const px = 20;
const ox = 110;
const oy = (630 - HEAD.length * px) / 2;
let rects = '';
HEAD.forEach((row, y) =>
  [...row].forEach((c, x) => {
    if (c !== '.') rects += `<rect x="${ox + x * px}" y="${oy + y * px}" width="${px + 0.5}" height="${px + 0.5}" fill="${PAL[c]}"/>`;
  }),
);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#f7f6f2"/>
  <rect x="0" y="618" width="1200" height="12" fill="#1f6b58"/>
  ${rects}
  <text x="530" y="300" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="84" font-weight="700" fill="#1d2221">Linda Mansour</text>
  <text x="532" y="378" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="44" font-weight="500" fill="#1f6b58">Software Engineer</text>
  <text x="532" y="440" font-family="Segoe UI, Helvetica, Arial, sans-serif" font-size="30" fill="#4d5654">Chicago · zawmbi.com</text>
</svg>`;

await sharp(Buffer.from(svg)).png().toFile('public/og.png');
console.log('wrote public/og.png');
