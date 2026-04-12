import { describe, expect, it } from "vitest";
import { buildUI } from "../src/ui.js";

describe("buildUI", () => {
  const html = buildUI("rapid-secret");

  it("returns a full HTML document", () => {
    expect(html).toContain("<!DOCTYPE html>");
    expect(html).toContain('<html lang="en">');
    expect(html).toContain("</html>");
  });

  it("includes the main title and all six tab labels", () => {
    expect(html).toContain("Islamic Toolkit API");
    expect(html).toContain("Prayer Times");
    expect(html).toContain("Qibla");
    expect(html).toContain("Hijri");
    expect(html).toContain("Holidays");
    expect(html).toContain("99 Names");
    expect(html).toContain("Zakat");
  });

  it("contains the primary form controls for every panel", () => {
    expect(html).toContain('id="proxy-secret"');
    expect(html).toContain('id="prayer-submit-btn"');
    expect(html).toContain('id="qibla-submit-btn"');
    expect(html).toContain('id="hijri-submit-btn"');
    expect(html).toContain('id="holidays-submit-btn"');
    expect(html).toContain('id="names-submit-btn"');
    expect(html).toContain('id="zakat-submit-btn"');
  });

  it("references the app logo and health route", () => {
    expect(html).toContain("/logo.svg");
    expect(html).toContain("/health");
  });

  it("embeds the proxy secret in the client script and stores it via localStorage", () => {
    expect(html).toContain("rapid-secret");
    expect(html).toContain("localStorage");
  });

  it("calls every API endpoint from the client script", () => {
    expect(html).toContain("apiGet('/prayer-times'");
    expect(html).toContain("apiGet('/qibla'");
    expect(html).toContain("apiGet('/hijri'");
    expect(html).toContain("apiGet('/holidays'");
    expect(html).toContain("apiGet('/names'");
    expect(html).toContain("apiGet('/zakat'");
  });
});
