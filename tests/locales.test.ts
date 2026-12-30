import { describe, expect, it } from "vitest";
import { en, ka, ru } from "../src/locales";

describe("multilingual office manager CV", () => {
  it("keeps the same translation keys in all three languages", () => {
    const expected = Object.keys(ka).sort();

    expect(Object.keys(en).sort()).toEqual(expected);
    expect(Object.keys(ru).sort()).toEqual(expected);
  });

  it("shows the correct current role and start date in every language", () => {
    expect(ka.expTitle1).toBe("ოფის-მენეჯერი");
    expect(ka.expDates1).toContain("2023");
    expect(en.expTitle1).toBe("Office Manager");
    expect(en.expDates1).toContain("2023");
    expect(ru.expTitle1).toBe("Офис-менеджер");
    expect(ru.expDates1).toContain("2023");
  });

  it("includes all ten confirmed responsibilities in every language", () => {
    for (const locale of [ka, en, ru]) {
      expect(locale.expDesc1.split("\\n")).toHaveLength(10);
    }
  });

  it("includes the Silknet responsibilities in all three languages", () => {
    expect(ka.expDesc1).toContain("Silknet");
    expect(en.expDesc1).toContain("Silknet");
    expect(ru.expDesc1).toContain("Silknet");
  });
});
