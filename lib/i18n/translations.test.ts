import { describe, expect, it } from "vitest";
import { translations, LANGUAGES, DEFAULT_LANGUAGE } from "./translations";

describe("translations", () => {
  const languageCodes = Object.keys(translations) as (keyof typeof translations)[];
  const [first, ...rest] = languageCodes;
  const referenceKeys = Object.keys(translations[first]).sort();

  it("has more than one language", () => {
    expect(languageCodes.length).toBeGreaterThanOrEqual(2);
  });

  it.each(rest)("has exactly the same keys as '%s' in every other language", (lang) => {
    const keys = Object.keys(translations[lang]).sort();
    expect(keys).toEqual(referenceKeys);
  });

  it.each(languageCodes)("has no empty-string values in '%s'", (lang) => {
    const emptyKeys = Object.entries(translations[lang])
      .filter(([, value]) => typeof value !== "string" || value.trim().length === 0)
      .map(([key]) => key);
    expect(emptyKeys).toEqual([]);
  });

  it("LANGUAGES lists exactly the languages defined in translations, in both directions", () => {
    const listed = LANGUAGES.map((l) => l.code).sort();
    expect(listed).toEqual([...languageCodes].sort());
  });

  it("DEFAULT_LANGUAGE is one of the defined languages", () => {
    expect(languageCodes).toContain(DEFAULT_LANGUAGE);
  });

  it("every language's dictionary is a flat string map (no nested objects, no interpolation left unresolved)", () => {
    for (const lang of languageCodes) {
      for (const [key, value] of Object.entries(translations[lang])) {
        expect(typeof value, `${lang}.${key} should be a string`).toBe("string");
        expect(value, `${lang}.${key} should not contain an unresolved {placeholder}`).not.toMatch(
          /\{[a-zA-Z]+\}/
        );
      }
    }
  });
});
