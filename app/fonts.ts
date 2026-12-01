import { Instrument_Sans, JetBrains_Mono, Space_Grotesk } from "next/font/google";

const display = Space_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-space-grotesk", weight: ["300", "400", "500", "600", "700"] });
const sans = Instrument_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-instrument-sans", weight: ["400", "500", "600"] });
const mono = JetBrains_Mono({ subsets: ["latin", "latin-ext"], variable: "--font-jetbrains-mono", weight: ["400", "500"] });

/** Space Grotesk (display), Instrument Sans (reading) and JetBrains Mono (labels and code). */
export const fontVariables = `${display.variable} ${sans.variable} ${mono.variable}`;
