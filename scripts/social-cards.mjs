// Regenerate from the checked-in J. Worra photography, artist marks, and type.
// Run from the repository root: node scripts/social-cards.mjs (requires ffmpeg).
import { execFileSync } from "node:child_process";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import puppeteer from "puppeteer";
import sharp from "sharp";

const images = {};
for (const name of ["about.webp", "dialogxe-portrait.png",
  "emblem.webp", "brand/jworra-logo-white.svg", "fonts/terminal-grotesque.woff2"]) {
  const type = name.endsWith("svg") ? "image/svg+xml" : name.endsWith("woff2") ? "font/woff2" :
    name.endsWith("webp") ? "image/webp" : "image/png";
  images[name] = "data:" + type + ";base64," + (await readFile("public/" + name)).toString("base64");
}
// The rear-of-booth frame with the house lights up leaves room for a left-aligned title.
const show = execFileSync("ffmpeg", ["-loglevel", "error", "-ss", "3.60", "-i", "public/hero-bg.mov",
  "-an", "-frames:v", "1", "-f", "image2pipe", "-vcodec", "png", "-"], { maxBuffer: 12 * 1024 * 1024 });
images.live = "data:image/png;base64," + show.toString("base64");

const browser = await puppeteer.launch({ headless: true });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 2 });
  await page.setContent("<canvas width='2400' height='1260'></canvas>");
  await page.evaluate(async (images) => {
    const font = new FontFace("Terminal Grotesque", "url(" + images["fonts/terminal-grotesque.woff2"] + ")");
    document.fonts.add(await font.load());
    window.art = {};
    for (const [name, src] of Object.entries(images)) {
      if (name.endsWith("woff2")) continue;
      const image = new Image();
      image.src = src;
      await image.decode();
      window.art[name] = image;
    }
  }, images);

  await mkdir("public/share", { recursive: true });
  for (const pageName of ["home", "music", "tour", "about", "contact"]) {
    const encoded = await page.evaluate((pageName) => {
      const canvas = document.querySelector("canvas");
      const ctx = canvas.getContext("2d");
      const art = window.art;
      ctx.setTransform(2, 0, 0, 2, 0, 0);
      ctx.imageSmoothingQuality = "high";
      ctx.fillStyle = "#080808";
      ctx.fillRect(0, 0, 1200, 630);

      function place(file, x, y, width, effect = "none") {
        const img = art[file];
        ctx.save();
        ctx.filter = effect;
        ctx.drawImage(img, x, y, width, width * img.naturalHeight / img.naturalWidth);
        ctx.restore();
      }
      function shade(from, to, colors) {
        const gradient = ctx.createLinearGradient(...from, ...to);
        for (const [stop, color] of colors) gradient.addColorStop(stop, color);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 1200, 630);
      }
      function logo(x, y, width) {
        ctx.drawImage(art["brand/jworra-logo-white.svg"], x, y, width, width * 201.67 / 1117.27);
      }
      // Match the visual edges of the glyphs, not the varying font side bearings.
      function title(text, x, base, width) {
        ctx.fillStyle = "#ededed";
        ctx.textBaseline = "alphabetic";
        ctx.font = "200px 'Terminal Grotesque'";
        ctx.letterSpacing = "-4px";
        const measure = ctx.measureText(text);
        const scale = width / (measure.actualBoundingBoxLeft + measure.actualBoundingBoxRight);
        ctx.save();
        ctx.translate(x, base);
        ctx.scale(scale, scale);
        ctx.fillText(text, measure.actualBoundingBoxLeft, -measure.actualBoundingBoxDescent);
        ctx.restore();
      }

      if (pageName === "home") {
        place("about.webp", 396, -130, 1030, "grayscale(1) contrast(1.15) brightness(.84)");
        shade([397, 0], [891, 0], [[0, "#080808"], [.2, "#080808f9"], [.56, "#0808089f"], [1, "#08080800"]]);
        shade([0, 325], [0, 630], [[0, "#08080800"], [1, "#08080876"]]);
        place("emblem.webp", 83, 73, 88);
        logo(78, 419, 664);
      } else if (pageName === "music") {
        // Treat the official disc as the full right-hand panel of a sleeve.
        logo(79, 80, 260);
        place("emblem.webp", 613, 64, 502);
        title("MUSIC", 79, 549, 462);
      } else if (pageName === "contact") {
        logo(79, 80, 260);
        place("emblem.webp", 1035, 68, 86);
        title("CONTACT", 79, 549, 1042);
      } else {
        if (pageName === "tour") {
          place("live", -15, -124, 1730, "saturate(.37) contrast(1.12) brightness(1.12)");
          shade([0, 0], [920, 0], [[0, "#060608f3"], [.34, "#09090bec"], [.72, "#0808097a"], [1, "#08080800"]]);
          shade([0, 380], [0, 630], [[0, "#08080800"], [1, "#08080895"]]);
        } else {
          place("dialogxe-portrait.png", 473, -167, 900, "contrast(1.11) grayscale(1)");
          shade([473, 0], [786, 0], [[0, "#080808"], [.24, "#080808ef"], [.63, "#0808085a"], [1, "#08080800"]]);
        }
        logo(79, 80, 260);
        title(pageName.toUpperCase(), 79, 549, { tour: 424, about: 480 }[pageName]);
      }
      return canvas.toDataURL("image/png").split(",")[1];
    }, pageName);
    const image = sharp(Buffer.from(encoded, "base64"))
      .resize(1200, 630).removeAlpha().toColourspace("srgb").withIccProfile("srgb");
    let output;
    for (const quality of [94, 91, 88, 85, 80, 75]) {
      output = await image.clone().jpeg({ quality, mozjpeg: true, chromaSubsampling: "4:4:4" }).toBuffer();
      if (output.length <= 249000) break;
    }
    if (output.length > 249000) throw new Error(pageName + " exceeds 249 kB");
    await writeFile("public/share/" + pageName + ".jpg", output);
    console.log(pageName, output.length, "bytes");
  }
} finally {
  await browser.close();
}
