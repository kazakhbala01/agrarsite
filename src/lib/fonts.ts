import { Inter, Plus_Jakarta_Sans } from "next/font/google";

export const bodyFont = Inter({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-inter",
});

export const headingFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta",
});

export const fontVariables = `${bodyFont.variable} ${headingFont.variable}`;
