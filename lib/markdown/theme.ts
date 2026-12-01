import type { ThemeRegistrationRaw } from "shiki";

/** Signal's code theme: mint for strings and keywords, grey for comments, light text for the rest. */
export const MINT = "#35d49a";
export const COMMENT = "#8b9caa";
export const TEXT = "#e8edf2";

export const signalTheme: ThemeRegistrationRaw = {
  name: "signal",
  type: "dark",
  colors: { "editor.background": "#070a0e", "editor.foreground": TEXT },
  settings: [
    { settings: { foreground: TEXT, background: "#070a0e" } },
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: COMMENT } },
    {
      scope: ["string", "string.quoted", "constant.other.symbol", "markup.inline.raw"],
      settings: { foreground: MINT },
    },
    {
      scope: ["keyword", "storage", "storage.type", "storage.modifier", "keyword.control"],
      settings: { foreground: MINT },
    },
    { scope: ["constant.numeric", "constant.language"], settings: { foreground: MINT } },
    // Keys and tags stay neutral so only values glow, as in the design's terminal blocks.
    { scope: ["entity.name.tag", "support.type.property-name", "meta.object-literal.key"], settings: { foreground: TEXT } },
  ],
};
