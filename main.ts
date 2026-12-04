import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const story = `Sudah Pulang
Di loket barang hilang Stasiun Senja, Bimo, 11 tahun bersandal jepit kuning, menyimpan payung, topi, dan satu bayangan hitam yang terlipat rapi di kotak kaca. Bayangan itu selalu mengetuk kaca tiap kereta terakhir lewat, seolah menunggu pemiliknya. Suatu malam hujan, seorang nenek berkebaya biru datang tanpa bayangan; kakinya basah, tapi lantai di bawahnya tetap terang. "Saya sengaja meninggalkannya," katanya. "Bayangan itu selalu berjalan di depan, mengingatkan saya pada suami yang tak pulang." Bimo membuka kotak. Bayangan itu melompat keluar, lalu berhenti. Ia tidak menempel pada nenek, melainkan membentang seperti jembatan di atas genangan agar nenek bisa menyeberang tanpa terpeleset. Nenek tertawa kecil dan menginjaknya perlahan. Di seberang, bayangan itu kembali ke kakinya, kini berjalan di sampingnya, bukan di depan. Bimo menutup loket. Di kotak kaca yang kosong, ia menempel label baru: "Sudah pulang."`;

const length = [...story].length;
if (length < 1 || length > 1000 || story.trim().length === 0) {
  throw new Error(`Invalid story length: ${length}`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), story, "utf8");
