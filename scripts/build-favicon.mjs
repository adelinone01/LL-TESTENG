import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import pngToIco from "png-to-ico";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const svgPath = path.join(root, "public", "favicon.svg");
const icoPath = path.join(root, "public", "favicon.ico");

const svg = fs.readFileSync(svgPath);
const pngBuf = await sharp(svg).resize(512, 512).png().toBuffer();
const icoBuf = await pngToIco(pngBuf);
fs.writeFileSync(icoPath, icoBuf);
