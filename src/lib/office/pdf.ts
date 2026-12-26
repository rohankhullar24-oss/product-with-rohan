import { getPdfjs } from "./pdfjs";
import { wrapLines } from "./wrap";
import type { Paragraph } from "./docx";

// PDF utilities shared by the PDF and Docs apps, ported from reminder-app's
// PdfToolsActivity (compress, unlock) and DocumentConverter.kt (PDF ⇄ Word,
// plain text only, no layout fidelity).

/**
 * Re-encodes the PDF's JPEG images at `quality`, optionally downscaled by `scale`
 * (0–1), like PdfToolsActivity.compress. Text and vector content are untouched.
 * `jpegs` counts the JPEGs found, `images` the ones that came out smaller.
 */
export async function compressPdf(
  bytes: Uint8Array,
  quality = 0.5,
  scale = 1,
): Promise<{ bytes: Uint8Array; images: number; jpegs: number }> {
  const { PDFDocument, PDFName, PDFRawStream, PDFNumber, PDFArray, decodePDFRawStream } = await import("pdf-lib");
  const doc = await PDFDocument.load(bytes);
  const DCT = PDFName.of("DCTDecode");
  let images = 0;
  let jpegs = 0;
  for (const [ref, obj] of doc.context.enumerateIndirectObjects()) {
    if (!(obj instanceof PDFRawStream)) continue;
    const dict = obj.dict;
    if (dict.get(PDFName.of("Subtype")) !== PDFName.of("Image")) continue;
    const filter = dict.lookup(PDFName.of("Filter"));
    const filters = filter instanceof PDFArray ? filter.asArray() : [filter];
    if (filters[filters.length - 1] !== DCT) continue; // only JPEGs; others pass through
    try {
      let jpeg = obj.contents;
      if (filters.length > 1) {
        // Some writers wrap the JPEG in ASCII85 or Flate: peel those layers off first.
        const outer = dict.clone(doc.context);
        outer.set(PDFName.of("Filter"), doc.context.obj(filters.slice(0, -1)));
        outer.delete(PDFName.of("DecodeParms"));
        jpeg = decodePDFRawStream(PDFRawStream.of(outer, obj.contents)).decode();
      }
      const bmp = await createImageBitmap(new Blob([jpeg as BlobPart], { type: "image/jpeg" }));
      jpegs++;
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(bmp.width * scale));
      canvas.height = Math.max(1, Math.round(bmp.height * scale));
      canvas.getContext("2d")!.drawImage(bmp, 0, 0, canvas.width, canvas.height);
      bmp.close();
      const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", quality));
      if (!blob) continue;
      const next = new Uint8Array(await blob.arrayBuffer());
      if (next.length >= obj.contents.length) continue;
      const newDict = dict.clone(doc.context);
      newDict.set(PDFName.of("Length"), PDFNumber.of(next.length));
      newDict.set(PDFName.of("Filter"), DCT);
      newDict.set(PDFName.of("ColorSpace"), PDFName.of("DeviceRGB"));
      newDict.set(PDFName.of("BitsPerComponent"), PDFNumber.of(8));
      newDict.set(PDFName.of("Width"), PDFNumber.of(canvas.width));
      newDict.set(PDFName.of("Height"), PDFNumber.of(canvas.height));
      newDict.delete(PDFName.of("Decode"));
      newDict.delete(PDFName.of("DecodeParms"));
      doc.context.assign(ref, PDFRawStream.of(newDict, next));
      images++;
    } catch {
      // CMYK or otherwise undecodable JPEG: leave it as it was.
    }
  }
  return { bytes: await doc.save({ useObjectStreams: true }), images, jpegs };
}

// From light to heavy: each step lowers JPEG quality, and later ones also shrink image resolution.
const TARGET_STEPS: [quality: number, scale: number][] = [
  [0.75, 1],
  [0.6, 1],
  [0.45, 1],
  [0.4, 0.85],
  [0.32, 0.7],
  [0.25, 0.55],
  [0.18, 0.45],
  [0.12, 0.35],
  [0.08, 0.25],
];

/**
 * Compresses as lightly as possible to fit under `targetBytes`, for upload limits
 * such as "under 200 KB". Returns the first result that fits, or else the smallest.
 */
export async function compressPdfToSize(
  bytes: Uint8Array,
  targetBytes: number,
  onStep?: (step: number, total: number) => void,
): Promise<{ bytes: Uint8Array; fits: boolean }> {
  if (bytes.length <= targetBytes) return { bytes, fits: true };
  let best = bytes;
  for (let i = 0; i < TARGET_STEPS.length; i++) {
    onStep?.(i + 1, TARGET_STEPS.length);
    const [quality, scale] = TARGET_STEPS[i];
    const { bytes: out, jpegs } = await compressPdf(bytes, quality, scale);
    if (out.length < best.length) best = out;
    if (out.length <= targetBytes) {
      // The step that fits may overshoot a lot; search between it and the previous step
      // for the largest (best-looking) version that still fits.
      let fit = out;
      if (i > 0) {
        let lo: [number, number] = TARGET_STEPS[i]; // fits
        let hi: [number, number] = TARGET_STEPS[i - 1]; // too big
        for (let k = 0; k < 3; k++) {
          const mid: [number, number] = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2];
          const { bytes: m } = await compressPdf(bytes, mid[0], mid[1]);
          if (m.length <= targetBytes) {
            if (m.length > fit.length) fit = m;
            lo = mid;
          } else hi = mid;
        }
      }
      return { bytes: fit, fits: true };
    }
    // Without JPEGs further steps can't help. Ones the light steps couldn't shrink may still
    // shrink at the heavier ones, so keep going for those.
    if (jpegs === 0) break;
  }
  return { bytes: best, fits: best.length <= targetBytes };
}

export async function isEncryptedPdf(bytes: Uint8Array): Promise<boolean> {
  const { PDFDocument } = await import("@cantoo/pdf-lib");
  const doc = await PDFDocument.load(bytes, { ignoreEncryption: true });
  return doc.isEncrypted;
}

/** Returns a decrypted copy; throws if the password is wrong. */
export async function unlockPdf(bytes: Uint8Array, password: string): Promise<Uint8Array> {
  const { PDFDocument } = await import("@cantoo/pdf-lib");
  const doc = await PDFDocument.load(bytes, { password });
  return doc.save();
}

/** AES-256 encrypts a PDF so it needs `password` to open. */
export async function protectPdf(bytes: Uint8Array, password: string): Promise<Uint8Array> {
  const { PDFDocument } = await import("@cantoo/pdf-lib");
  const doc = await PDFDocument.load(bytes);
  doc.encrypt({ userPassword: password, ownerPassword: password });
  return doc.save();
}

/** Text from each page, one paragraph per line, like DocumentConverter.pdfToDocx. */
export async function pdfToParagraphs(bytes: Uint8Array, pageIndexes?: number[]): Promise<Paragraph[]> {
  const pdfjs = await getPdfjs();
  const doc = await pdfjs.getDocument({ data: bytes.slice(0) }).promise;
  const pages = pageIndexes ?? Array.from({ length: doc.numPages }, (_, i) => i);
  const out: Paragraph[] = [];
  for (const i of pages) {
    const content = await (await doc.getPage(i + 1)).getTextContent();
    let line = "";
    for (const item of content.items) {
      if (!("str" in item)) continue;
      line += item.str;
      if (item.hasEOL) {
        out.push({ text: line.trimEnd(), bold: false, italic: false });
        line = "";
      }
    }
    if (line.trim()) out.push({ text: line.trimEnd(), bold: false, italic: false });
    out.push({ text: "", bold: false, italic: false }); // page gap
  }
  await doc.destroy();
  while (out.length > 1 && !out[out.length - 1].text) out.pop();
  return out.length ? out : [{ text: "", bold: false, italic: false }];
}

/** A4 text PDF from paragraphs, like DocumentConverter.docxToPdf (standard-14 fonts). */
export async function paragraphsToPdf(paragraphs: Paragraph[], title = "Document"): Promise<Uint8Array> {
  const { PDFDocument, StandardFonts, rgb } = await import("pdf-lib");
  const pdf = await PDFDocument.create();
  pdf.setTitle(title);
  const fonts = {
    regular: await pdf.embedFont(StandardFonts.Helvetica),
    bold: await pdf.embedFont(StandardFonts.HelveticaBold),
    italic: await pdf.embedFont(StandardFonts.HelveticaOblique),
    boldItalic: await pdf.embedFont(StandardFonts.HelveticaBoldOblique),
  };
  const [W, H, M, SIZE] = [595, 842, 72, 11];
  const LEADING = SIZE * 1.45;
  let page = pdf.addPage([W, H]);
  let y = H - M;
  for (const p of paragraphs) {
    const font = p.bold && p.italic ? fonts.boldItalic : p.bold ? fonts.bold : p.italic ? fonts.italic : fonts.regular;
    // WinAnsi-only, as the phone sanitizes before PDType1Font.encode.
    const safe = Array.from(p.text.replace(/\t/g, "    "))
      .map((ch) => {
        try {
          font.widthOfTextAtSize(ch, SIZE);
          return ch;
        } catch {
          return "?";
        }
      })
      .join("");
    const lines = safe ? wrapLines(safe, (s) => font.widthOfTextAtSize(s, SIZE), W - M * 2) : [""];
    for (const line of lines) {
      if (y < M) {
        page = pdf.addPage([W, H]);
        y = H - M;
      }
      if (line) page.drawText(line, { x: M, y: y - SIZE, size: SIZE, font, color: rgb(0.1, 0.1, 0.12) });
      y -= LEADING;
    }
    y -= SIZE * 0.5;
  }
  return pdf.save();
}
