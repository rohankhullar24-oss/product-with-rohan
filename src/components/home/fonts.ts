import localFont from "next/font/local";

// Anek Latin by Ek Type, SIL Open Font License 1.1 (OFL.txt beside this file).
// Cut down to the letters this page uses, with its weight and width axes kept.
export const anek = localFont({
  src: "./anek-latin-home.woff2",
  variable: "--font-anek",
  weight: "400 800",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

/** Only the rupee sign, which the main file leaves out. */
export const rupee = localFont({
  src: "./anek-latin-rupee.woff2",
  variable: "--font-anek-rupee",
  weight: "400 800",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});
