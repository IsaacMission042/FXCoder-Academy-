import fs from "fs";
import path from "path";

describe("premium typography hierarchy", () => {
  it("uses a larger, more prominent section-label scale for eyebrow headings", () => {
    const cssPath = path.join(process.cwd(), "src/app/globals.css");
    const css = fs.readFileSync(cssPath, "utf8");

    expect(css).toContain(".ux-label");
    expect(css).toMatch(/font-size:\s*clamp\(0\.8rem, 1\.7vw, 1\.05rem\);/);
    expect(css).toContain("letter-spacing: clamp(0.24em, 0.85vw, 0.36em);");
    expect(css).toContain("margin-bottom: clamp(0.8rem, 2vw, 1.1rem);");
  });
});
