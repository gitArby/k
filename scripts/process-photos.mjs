import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const OUTPUT_DIR = path.join(ROOT_DIR, 'public', 'images');
const RAW_DIR = path.join(ROOT_DIR, 'raw-photos');

async function moveFileSafe(src, dest) {
  try {
    await fs.rename(src, dest);
  } catch (err) {
    if (err && typeof err === 'object' && 'code' in err && err.code === 'EXDEV') {
      await fs.copyFile(src, dest);
      await fs.unlink(src);
    } else {
      throw err;
    }
  }
}

async function main() {
  const entries = await fs.readdir(ROOT_DIR, { withFileTypes: true });
  const jpgFiles = entries
    .filter((entry) => entry.isFile() && /\.jpe?g$/i.test(entry.name))
    .map((entry) => entry.name)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

  if (jpgFiles.length === 0) {
    console.log('V kořenové složce nebyly nalezeny žádné .jpg soubory ke zpracování.');
    return;
  }

  await fs.mkdir(OUTPUT_DIR, { recursive: true });
  await fs.mkdir(RAW_DIR, { recursive: true });

  console.log(`Nalezeno ${jpgFiles.length} fotek. Zahajuji konverzi do WebP...`);

  for (let i = 0; i < jpgFiles.length; i += 1) {
    const fileName = jpgFiles[i];
    const inputPath = path.join(ROOT_DIR, fileName);
    const outputName = `photo-${i + 1}.webp`;
    const outputPath = path.join(OUTPUT_DIR, outputName);
    const rawDestPath = path.join(RAW_DIR, fileName);

    const info = await sharp(inputPath)
      .rotate()
      .resize({ width: 1600, withoutEnlargement: true })
      .webp({ quality: 85 })
      .toFile(outputPath);

    await moveFileSafe(inputPath, rawDestPath);

    const kb = (info.size / 1024).toFixed(1);
    console.log(`✓ ${fileName} -> public/images/${outputName} (${info.width}x${info.height}, ${kb} KB)`);
  }

  console.log(`Hotovo! Zpracováno ${jpgFiles.length} fotek a originály přesunuty do raw-photos/.`);
}

main().catch((err) => {
  console.error('Chyba při zpracování fotek:', err);
  process.exit(1);
});
