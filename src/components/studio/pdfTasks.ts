import type { ToolGuide } from "./guides";

// Task pages for the PDF editor, one per common search ("compress pdf to 200kb",
// "jpg to pdf", "merge pdf"). Each opens the same editor, with the size box
// pre-filled where the task has a size. Every claim must match PdfApp.

export type PdfTask = {
  slug: string;
  /** <title>, under 60 characters. */
  title: string;
  description: string;
  /** H1 shown in the editor header. */
  h1: string;
  blurb: string;
  targetKb?: number;
  guide: ToolGuide;
};

const PRIVATE_A =
  "No. The file is opened and processed by your browser on your own device. It is not sent to a server, and there is no account or sign-up.";

function compressTask(kb: number, label: string): PdfTask {
  return {
    slug: `compress-pdf-to-${label.replace(" ", "").toLowerCase()}`,
    title: `Compress PDF to ${label} Online Free, No Upload`,
    description: `Reduce a PDF to under ${label} for online forms and email. Free, no sign-up and no watermark, and the file never leaves your device.`,
    h1: `Compress PDF to ${label}`,
    blurb: `Shrink a PDF to under ${label} for application forms and email. The size is already filled in: open your PDF and click Compress. Files stay on your device.`,
    targetKb: kb,
    guide: {
      heading: `How to compress a PDF to ${label}`,
      intro: `Many online application, exam and job forms only accept PDFs under a set size. This tool reduces your PDF to under ${label} by lowering the quality of the images inside it, step by step, and keeps the best-looking version that still fits. Text stays sharp because only images are re-encoded. It is free and runs in your browser, so your document is never uploaded.`,
      steps: [
        "Click Add PDFs and choose your file, or drop it on the page.",
        `Check that the box next to Compress shows ${kb}. Change it if your form needs a different size.`,
        `Click "Compress to ${kb} KB". The smaller PDF downloads when it is ready.`,
        "Check the downloaded file before you upload it.",
      ],
      features: [
        `Aims for under ${label}, not just "smaller"`,
        "Keeps as much image quality as the size allows",
        "Works on scanned documents and PDFs made from photos",
        "Remove pages you don't need first to reach the size more easily",
        "No upload, no sign-up and no watermark",
      ],
      faq: [
        {
          q: `How do I reduce a PDF to under ${label}?`,
          a: `Open the PDF here, leave ${kb} in the size box next to Compress, and click Compress. The editor lowers image quality, and then image resolution if needed, until the file is under ${label}.`,
        },
        {
          q: `Why can't my PDF get under ${label}?`,
          a: "Compression shrinks the images inside a PDF. If your file is mostly text, fonts or vector drawings, there is little to shrink. Try deleting pages you don't need, or splitting the file. If it can't reach the size, the editor tells you and downloads the smallest version it made.",
        },
        { q: "Is my PDF uploaded to a server?", a: PRIVATE_A },
        {
          q: "Will the text still be readable?",
          a: "Yes. Text is not re-encoded, so it stays as sharp as in the original. Photos and scans may look softer, especially for small targets such as 100 KB.",
        },
      ],
    },
  };
}

export const PDF_TASKS: PdfTask[] = [
  compressTask(200, "200 KB"),
  compressTask(100, "100 KB"),
  compressTask(500, "500 KB"),
  compressTask(1024, "1 MB"),
  {
    slug: "jpg-to-pdf",
    title: "JPG to PDF Converter Online Free, No Upload",
    description:
      "Turn JPG, PNG and other photos into one PDF, one photo per page. Reorder pages, then save. Free, no sign-up, and nothing leaves your device.",
    h1: "JPG to PDF",
    blurb: "Click Images to pages, choose your photos, put them in order and click Save PDF. Files stay on your device.",
    guide: {
      heading: "How to convert JPG to PDF",
      intro:
        "Combine photos, scans or screenshots into a single PDF. Each image becomes a page, sized so its long edge matches an A4 page. You can reorder, rotate or delete pages, mix in existing PDFs, and compress the result. It is free, and your images never leave your device.",
      steps: [
        "Click Images to pages and choose one or more JPG or PNG images.",
        "Drag the pages into the order you want, and rotate any that are sideways.",
        "Click Save PDF to download one PDF with every image.",
        "Need a smaller file? Type a size such as 200 in the box next to Compress and click it.",
      ],
      features: [
        "JPG, PNG and other image formats your browser can open",
        "One image per page, in the order you choose",
        "Add existing PDFs to the same file",
        "Compress the result to a set size, such as 200 KB",
        "No upload, no sign-up and no watermark",
      ],
      faq: [
        { q: "How do I convert several JPGs into one PDF?", a: "Click Images to pages and select all the images at once, or add them in several goes. Put them in order, then click Save PDF." },
        { q: "Can I make the PDF under 200 KB?", a: "Yes. After adding your images, type 200 in the box next to Compress and click it. The editor lowers image quality until the PDF fits, or tells you if it can't." },
        { q: "Are my photos uploaded?", a: PRIVATE_A },
      ],
    },
  },
  {
    slug: "jpg-to-pdf-under-200kb",
    title: "JPG to PDF Under 200 KB: Free Online Converter",
    description:
      "Convert photos or scans to a PDF under 200 KB for online forms. Free, no sign-up and no upload: everything runs in your browser.",
    h1: "JPG to PDF under 200 KB",
    blurb: "Add your images with Images to pages, then click Compress to 200 KB. The size is already filled in. Files stay on your device.",
    targetKb: 200,
    guide: {
      heading: "How to convert JPG to a PDF under 200 KB",
      intro:
        "Online forms often ask for a single PDF under 200 KB, for example a scanned certificate or ID made of several photos. Add your images, put them in order, and compress the PDF to the size you need in one go. Nothing is uploaded.",
      steps: [
        "Click Images to pages and choose your JPG or PNG images.",
        "Put the pages in order and rotate any that are sideways.",
        "Check that the box next to Compress shows 200, or type the size your form needs.",
        'Click "Compress to 200 KB" and check the downloaded PDF.',
      ],
      features: [
        "Photos to PDF and compression in one step",
        "Any size limit: type 100, 300, 500 or whatever the form asks for",
        "Keeps as much quality as the size allows",
        "No upload, no sign-up and no watermark",
      ],
      faq: [
        { q: "How do I make a PDF from photos under 200 KB?", a: "Add the photos with Images to pages, leave 200 in the size box next to Compress, and click Compress. The editor reduces image quality until the PDF is under 200 KB." },
        { q: "What if it can't get under 200 KB?", a: "With many high-resolution photos, the smallest readable version can still be larger. The editor tells you and downloads the smallest version. Try fewer pages, or crop the photos first." },
        { q: "Are my images uploaded?", a: PRIVATE_A },
      ],
    },
  },
  {
    slug: "merge-pdf",
    title: "Merge PDF Files Online Free, No Upload",
    description:
      "Combine several PDFs into one, in the order you choose. Reorder, rotate or remove pages first. Free, no sign-up, and nothing leaves your device.",
    h1: "Merge PDF",
    blurb: "Click Add PDFs, choose every file you want to combine, drag the pages into order and click Save PDF. Files stay on your device.",
    guide: {
      heading: "How to merge PDF files",
      intro:
        "Join several PDFs into a single file. Every page appears as a thumbnail, so you can drag pages into any order, rotate them or delete the ones you don't need before saving. You can also add photos as pages. It is free, and your files are never uploaded.",
      steps: [
        "Click Add PDFs and choose all the files you want to combine.",
        "Drag the pages into the order you want. Delete or rotate pages if needed.",
        "Optionally add photos with Images to pages.",
        "Click Save PDF to download one merged PDF.",
      ],
      features: [
        "Merge any number of PDFs",
        "Reorder, rotate and delete pages before saving",
        "Mix PDFs and images in one file",
        "Compress the merged file to a set size",
        "No upload, no sign-up and no watermark",
      ],
      faq: [
        { q: "How do I merge PDF files for free?", a: "Open all the PDFs with Add PDFs, drag the pages into order, then click Save PDF. There is no limit and no watermark." },
        { q: "Can I merge a PDF and a JPG?", a: "Yes. Add the PDF with Add PDFs and the image with Images to pages, put the pages in order, and save. You get one PDF." },
        { q: "Are my PDFs uploaded?", a: PRIVATE_A },
      ],
    },
  },
];

PDF_TASKS.push(
  {
    slug: "split-pdf",
    title: "Split PDF Online Free: Separate or Extract Pages",
    description:
      "Split a PDF into single pages, or pull out just the pages you need into a new PDF. Free, no sign-up, and the file never leaves your device.",
    h1: "Split PDF",
    blurb: "Open a PDF, then click Split all for one file per page, or select pages and click Extract selected. Files stay on your device.",
    guide: {
      heading: "How to split a PDF",
      intro:
        "Break a PDF into separate pages, or extract only the pages you need, such as one certificate from a bundle or a single chapter. Every page shows as a thumbnail, so you can see exactly what you are taking out. Nothing is uploaded.",
      steps: [
        "Click Add PDFs and choose your file.",
        "To get every page as its own PDF, click Split all. Each page downloads as a separate file.",
        "To pull out some pages, click them to select (Shift or Ctrl for several), then click Extract selected.",
        "The extracted pages download as one new PDF.",
      ],
      features: [
        "Split every page into its own PDF",
        "Extract selected pages into one new PDF",
        "Reorder or rotate pages before extracting",
        "No upload, no sign-up and no watermark",
      ],
      faq: [
        { q: "How do I split a PDF into separate pages?", a: "Open the PDF and click Split all. Each page downloads as its own PDF, named page-1.pdf, page-2.pdf and so on." },
        { q: "How do I extract certain pages from a PDF?", a: "Click the pages you want (hold Shift or Ctrl to pick several), then click Extract selected. You get one PDF with only those pages." },
        { q: "Is my PDF uploaded?", a: PRIVATE_A },
      ],
    },
  },
  {
    slug: "pdf-to-word",
    title: "PDF to Word Converter Online Free, No Upload",
    description:
      "Convert the text of a PDF into an editable Word (.docx) file. Free, no sign-up, and the PDF is converted in your browser.",
    h1: "PDF to Word",
    blurb: "Open a PDF and click To Word. You get a .docx with the PDF's text, ready to edit. Files stay on your device.",
    guide: {
      heading: "How to convert a PDF to Word",
      intro:
        "Get the text out of a PDF and into a Word document you can edit. The converter keeps the text, one paragraph per line, but not the layout, tables or images. It works in your browser, so the document is never uploaded.",
      steps: [
        "Click Add PDFs and choose your file.",
        "Delete any pages you don't need.",
        "Click To Word. A .docx file downloads.",
        "Open it in Word, Google Docs or the Open Studio Docs editor.",
      ],
      features: [
        "Text from every page into one .docx",
        "Choose which pages to include by deleting the rest first",
        "No upload, no sign-up and no watermark",
      ],
      faq: [
        { q: "Does it keep the formatting?", a: "No. It copies the text, one paragraph per line, but not the layout, fonts, tables or images. It is best for getting text you can edit quickly." },
        { q: "Can it convert a scanned PDF to Word?", a: "Not directly: a scanned page is an image with no text in it. Take a screenshot of each page, then open it in the free image-to-text tool, which reads the text and can save it as Word." },
        { q: "Is my PDF uploaded?", a: PRIVATE_A },
      ],
    },
  },
);

export function getPdfTask(slug: string) {
  return PDF_TASKS.find((t) => t.slug === slug);
}
