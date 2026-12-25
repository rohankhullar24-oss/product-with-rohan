// Server-rendered guide text for each Open Studio tool. The tools themselves
// mount on the client only, so without this the HTML search engines get is
// almost empty. Every claim here must match what the tool actually does.

export type ToolGuide = {
  heading: string;
  intro: string;
  steps: string[];
  features: string[];
  faq: { q: string; a: string }[];
};

const PRIVATE =
  "No. The file is opened and processed by your browser on your own device. It is not sent to a server, and there is no account or sign-up.";

export const TOOL_GUIDES: Record<string, ToolGuide> = {
  pdf: {
    heading: "Free PDF editor online: merge, split, compress and sign",
    intro:
      "Edit PDFs in your browser without installing Acrobat. Merge several PDFs into one, reorder, rotate, split or extract pages, compress a large file, add text, highlights, a signature, page numbers or a watermark, and lock or unlock a PDF with a password. It is free and your files never leave your device.",
    steps: [
      "Click to open one or more PDF files, or drop them on the page.",
      "Reorder, rotate or delete pages, or pick the pages to split or extract.",
      "Add text, highlights, a signature, page numbers or a watermark if you need them.",
      "Save the new PDF to your device.",
    ],
    features: [
      "Merge, reorder, rotate, split and extract pages",
      "Compress a PDF, or compress it to a set size such as 200 KB or 100 KB for upload limits",
      "Unlock a PDF, or protect it with a password",
      "Add text, highlights and signatures",
      "Page numbers and watermarks",
      "Convert a PDF to Word, or photos to a PDF",
    ],
    faq: [
      { q: "Is this PDF editor free?", a: "Yes. Every feature is free, with no watermark added to your file and no limit on how many PDFs you edit." },
      { q: "Are my PDFs uploaded to a server?", a: PRIVATE },
      { q: "How do I compress a PDF to 200 KB or 100 KB?", a: "Open the PDF, type the size you need in the KB box next to Compress (for example 200), then click Compress. The editor lowers image quality step by step until the file fits, and downloads the lightest version that does. It works best on scanned PDFs and PDFs made from photos. A PDF that is mostly text can't always be made that small." },
      { q: "How do I merge PDF files?", a: "Open all the PDFs you want to combine, drag the pages into the order you want, then save. You get one PDF with every page." },
      { q: "Can I sign a PDF here?", a: "Yes. Add a signature to any page, place it where it belongs, and save the signed PDF." },
    ],
  },
  ocr: {
    heading: "Free online OCR: convert an image to text",
    intro:
      "Turn a photo, screenshot or scanned page into editable text. Pick one of 12 languages, including English and Hindi, then copy the text or save it as a .txt file, a Word document or a searchable PDF. Recognition runs on your device.",
    steps: [
      "Choose a photo or scan, or take one with your camera.",
      "Pick the language of the text.",
      "Wait a few seconds while the text is recognised.",
      "Copy the text, or save it as .txt, Word or a searchable PDF.",
    ],
    features: [
      "Photo, screenshot or camera capture",
      "12 languages: English, Hindi, Spanish, French, German, Italian, Portuguese, Russian, Arabic, Chinese (simplified), Japanese and Korean",
      "Copy, or save as .txt or Word",
      "Searchable PDF output",
    ],
    faq: [
      { q: "Is this image to text converter free?", a: "Yes. It is free, with no sign-up and no limit on how many images you convert." },
      { q: "Is my image uploaded?", a: "No. The image stays on your device and the text is recognised in your browser. The first time you use a language, the browser downloads that language's recognition data." },
      { q: "Does it work with Hindi?", a: "Yes. Choose Hindi as the language and it reads Devanagari text from a photo, screenshot or scan, so you can copy it or save it as a Word file. Hindi is one of 12 supported languages." },
      { q: "Can I convert a Hindi PDF to Word or text?", a: "Not directly: the tool reads images, not PDFs. Take a screenshot of each PDF page, or save the page as an image, then open it here, choose Hindi and save the text as Word or .txt." },
      { q: "How accurate is it?", a: "Clear, well-lit, straight photos of printed text work best. Handwriting and blurry or angled photos give weaker results." },
    ],
  },
  zip: {
    heading: "Open zip files online, including password-protected ones",
    intro:
      "Open a .zip file in your browser to see what is inside, preview files and extract what you need, even when the zip has a password. You can also create a new zip and protect it with an AES-256 password. Nothing is uploaded.",
    steps: [
      "Open a .zip file.",
      "Enter the password if the zip has one.",
      "Browse and preview the files inside.",
      "Extract single files or everything, or build a new zip.",
    ],
    features: [
      "Browse and preview a zip's contents",
      "Opens password-protected zips",
      "Extract single files or everything",
      "Create zips with an AES-256 password",
    ],
    faq: [
      { q: "How do I open a zip file without software?", a: "Open it here. The zip is read in your browser, so you can preview and extract files on any computer or phone without installing anything." },
      { q: "Can I open a password-protected zip?", a: "Yes, if you know the password. Enter it when asked and the files open as normal." },
      { q: "Are my files uploaded?", a: PRIVATE },
      { q: "How do I open a zip file on iPhone or Android?", a: "Open this page in your phone's browser, tap to open a zip and choose it from Files (iPhone) or Downloads (Android). You can then preview the files and save the ones you need. Nothing to install." },
      { q: "How do I open a zip file I got on WhatsApp?", a: "Save the zip to your phone first: open it in WhatsApp and use Share or Save to put it in Files or Downloads. Then open it here." },
      { q: "Does it open RAR or 7z files?", a: "No. It works with .zip files only." },
    ],
  },
  photo: {
    heading: "Free online photo editor with layers",
    intro:
      "A browser photo editor in the spirit of Photoshop: work in layers with 16 blend modes, paint with a brush and eraser, add text, crop, rotate and flip, and make adjustments you can change later. Free, with no sign-up, and your photos stay on your device.",
    steps: [
      "Open a photo or start a blank canvas.",
      "Add layers, paint, add text or adjust colours.",
      "Crop, rotate or flip as needed.",
      "Export the finished image.",
    ],
    features: [
      "Layers with 16 blend modes",
      "Brush, eraser, text and eyedropper",
      "Crop, rotate and flip",
      "Adjustments you can edit later",
    ],
    faq: [
      { q: "Is this a free Photoshop alternative?", a: "It is a free, lighter editor for everyday work: layers, blend modes, painting, text and adjustments. It does not cover every Photoshop feature." },
      { q: "Are my photos uploaded?", a: PRIVATE },
      { q: "Do I need to install anything?", a: "No. It runs in any modern browser on a computer. A larger screen works best." },
    ],
  },
  video: {
    heading: "Free online video editor",
    intro:
      "Edit video in your browser on a multi-track timeline in the spirit of Premiere Pro. Add video, overlay, title and music tracks, trim and split clips, add fades, set volume and markers, then export. Free, no watermark and no sign-up.",
    steps: [
      "Add your video clips, images and music.",
      "Arrange them on the timeline, then trim and split.",
      "Add titles, overlays, fades and markers.",
      "Export the finished video.",
    ],
    features: [
      "Video, overlay, title and audio tracks",
      "Trim, split and ripple delete",
      "Fades, volume and markers, with J/K/L playback keys",
      "WebM export",
    ],
    faq: [
      { q: "Is this video editor free with no watermark?", a: "Yes. It is free and nothing is stamped on your video." },
      { q: "Do I need to sign up?", a: "No. There is no account or sign-up. Open the editor and start." },
      { q: "What format does it export?", a: "WebM. Most browsers, YouTube and many apps accept WebM. If you need MP4, convert the WebM file afterwards." },
      { q: "Are my videos uploaded?", a: PRIVATE },
    ],
  },
  docs: {
    heading: "Free online Word editor: edit .docx and convert to PDF",
    intro:
      "Open, write and save Word (.docx) files in your browser without Microsoft Word. Convert a document to PDF or open a PDF as a document, and shrink large Office files. Nothing is uploaded.",
    steps: [
      "Open a .docx, PDF or text file, or start a new document.",
      "Write and edit, with bold and italic paragraphs.",
      "Save as .docx, or convert it to PDF.",
    ],
    features: [
      "Open, create and save .docx",
      "Bold and italic paragraphs",
      "Convert to and from PDF",
      "Compress a Word, PowerPoint or Excel file",
    ],
    faq: [
      { q: "Can I edit a Word document without Microsoft Word?", a: "Yes. Open the .docx here, edit the text and save it as a .docx again. This editor handles text and simple formatting, not complex layouts." },
      { q: "How do I convert Word to PDF?", a: "Open the .docx, then choose convert to PDF and save the file." },
      { q: "Are my documents uploaded?", a: PRIVATE },
    ],
  },
  sheets: {
    heading: "Free online Excel editor for .xlsx and CSV",
    intro:
      "Open, edit and save Excel (.xlsx) and CSV files in your browser. Edit cells, add and delete rows and columns, and save. Other sheets in the workbook are kept as they were. Free, no sign-up, nothing uploaded.",
    steps: [
      "Open an .xlsx or CSV file, or start a new sheet.",
      "Edit cells, and add or delete rows and columns.",
      "Save as .xlsx, or export as CSV.",
    ],
    features: [
      "Open, create and save .xlsx",
      "Add and delete rows and columns",
      "CSV import and export",
      "Other sheets in the file kept as they are",
    ],
    faq: [
      { q: "Can I edit an Excel file online for free?", a: "Yes. Open the .xlsx, edit its data and save it, at no cost and without Excel." },
      { q: "Does it support formulas and charts?", a: "It is a data grid editor for values in cells. Use it for quick data edits rather than formulas or charts." },
      { q: "Are my spreadsheets uploaded?", a: PRIVATE },
    ],
  },
  slides: {
    heading: "Free online PowerPoint editor for .pptx",
    intro:
      "Open a PowerPoint deck in your browser, edit slide titles and bullet points, reorder, duplicate or delete slides, pick theme colours, and save a real .pptx you can open in PowerPoint or Google Slides. Nothing is uploaded.",
    steps: [
      "Open a .pptx file, or start a new deck.",
      "Edit slide titles and bullets.",
      "Reorder, duplicate or delete slides and pick a theme.",
      "Save the .pptx.",
    ],
    features: [
      "Open, create and save .pptx",
      "Slide titles and bullet text",
      "Reorder, duplicate and delete slides",
      "Theme colours",
    ],
    faq: [
      { q: "Can I edit a PowerPoint without PowerPoint?", a: "Yes, for the text of your slides: titles and bullet points. Save it and it opens in PowerPoint, Keynote or Google Slides." },
      { q: "Are my presentations uploaded?", a: PRIVATE },
    ],
  },
  viewer: {
    heading: "View Word, PowerPoint and Excel files online",
    intro:
      "Open .docx, .pptx and .xlsx files in your browser and see them close to how Office shows them, with layout, images and colours. It is read-only, so nothing in the file changes, and nothing is uploaded.",
    steps: [
      "Open a Word, PowerPoint or Excel file.",
      "Read it in your browser.",
      "Send it to the Docs, Sheets or Slides editor if you want to change it.",
    ],
    features: [
      "Word, PowerPoint and Excel files",
      "Layout, images and colours",
      "Read-only, nothing uploaded",
      "Hand off to the editors",
    ],
    faq: [
      { q: "How do I open a .docx file without Word?", a: "Open it here to read it in your browser, with its layout and images." },
      { q: "Are my files uploaded?", a: PRIVATE },
    ],
  },
  vector: {
    heading: "Free online vector editor and SVG maker",
    intro:
      "Draw vector graphics in your browser in the spirit of Illustrator: pen and pencil tools, shapes and text, unite, subtract, intersect and exclude, gradients, alignment and layer order, with SVG and PNG export. Free, no sign-up.",
    steps: [
      "Start a canvas, or place an image on it.",
      "Draw with the pen, pencil, shape and text tools.",
      "Combine shapes, add gradients and align.",
      "Export as SVG or PNG.",
    ],
    features: [
      "Pen, pencil, shapes and text",
      "Unite, subtract, intersect and exclude",
      "Gradients, alignment and layer order",
      "SVG and PNG export",
    ],
    faq: [
      { q: "Is this a free Illustrator alternative?", a: "It covers the everyday vector basics: drawing, shapes, boolean operations, gradients and SVG export. It is lighter than Illustrator." },
      { q: "Can I make an SVG here?", a: "Yes. Draw your design and export it as an SVG file." },
      { q: "Is my work uploaded?", a: PRIVATE },
    ],
  },
  design: {
    heading: "Free online page layout and PDF design tool",
    intro:
      "Lay out multi-page documents in your browser in the spirit of InDesign: text, image and shape frames, pages with margins and column guides, snapping and alignment, and real PDF export. Good for flyers, brochures, menus and reports.",
    steps: [
      "Start a document and set the pages, margins and columns.",
      "Add text, image and shape frames, snapping them into place.",
      "Export a PDF ready to share or print.",
    ],
    features: [
      "Text, image and shape frames",
      "Pages, margins and column guides",
      "Snapping and alignment",
      "Real PDF export",
    ],
    faq: [
      { q: "Is this a free InDesign alternative?", a: "It handles the core of page layout: frames, multiple pages, guides and PDF export, with fewer features than InDesign." },
      { q: "Is my work uploaded?", a: PRIVATE },
    ],
  },
  develop: {
    heading: "Free online photo library and batch photo editor",
    intro:
      "Sort and edit a batch of photos in your browser in the spirit of Lightroom. Rate and pick shots in a library, adjust exposure, tone and white balance, use a tone curve and HSL mixer, compare before and after, sync settings across photos, and export them together.",
    steps: [
      "Add a set of photos to the library.",
      "Rate and pick the ones to keep.",
      "Adjust exposure, white balance, the tone curve and colours.",
      "Sync the look to other photos, then export.",
    ],
    features: [
      "Library with ratings and filmstrip",
      "Exposure, tone and white balance",
      "Tone curve and HSL mixer",
      "Histogram, before/after view and settings sync",
    ],
    faq: [
      { q: "Is this a free Lightroom alternative?", a: "It covers library sorting and the main develop controls for everyday photos. It is lighter than Lightroom." },
      { q: "Are my photos uploaded?", a: PRIVATE },
    ],
  },
  motion: {
    heading: "Free online motion graphics and animation maker",
    intro:
      "Animate text, shapes and images in your browser in the spirit of After Effects. Set keyframes with easing or use one-click animation presets, then export a WebM video or individual frames. Free, no sign-up.",
    steps: [
      "Add text, shape or image layers.",
      "Set keyframes, or apply an animation preset.",
      "Adjust the easing and timing.",
      "Export as WebM video or as frames.",
    ],
    features: [
      "Text, shape and image layers",
      "Keyframes with easing",
      "One-click animation presets",
      "WebM and frame export",
    ],
    faq: [
      { q: "Is this a free After Effects alternative?", a: "It covers keyframed animation of text, shapes and images with presets. It is lighter than After Effects." },
      { q: "What format does it export?", a: "WebM video, or individual frames as images." },
      { q: "Is my work uploaded?", a: PRIVATE },
    ],
  },
};
