import fs from "fs";
import path from "path";

describe("responsive layout safeguards", () => {
  it("allows course cards to shrink cleanly in flex layouts", () => {
    const courseCardPath = path.join(
      process.cwd(),
      "src/components/ui/CourseCard.tsx",
    );
    const source = fs.readFileSync(courseCardPath, "utf8");

    expect(source).toContain("min-w-0");
  });

  it("avoids forcing about-section stat labels onto a single line", () => {
    const aboutPath = path.join(
      process.cwd(),
      "src/components/sections/About.tsx",
    );
    const source = fs.readFileSync(aboutPath, "utf8");

    expect(source).not.toContain("whitespace-nowrap");
  });
});
