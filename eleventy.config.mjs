import markdownIt from "markdown-it";

const md = markdownIt({ html: false, breaks: false, linkify: true });
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export default function (eleventyConfig) {
  // Files copied as-is
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/admin");
  eleventyConfig.addPassthroughCopy("src/style.css");
  eleventyConfig.addPassthroughCopy("src/menu.js");
  eleventyConfig.addPassthroughCopy("src/CV_Rizvi.pdf");

  // Markdown from the CMS: block (paragraphs) and inline (no <p> wrapper)
  eleventyConfig.addFilter("md", (s) => md.render(s || ""));
  eleventyConfig.addFilter("mdi", (s) => md.renderInline(s || ""));

  // Escape text, then bold the professor's name in author lists
  eleventyConfig.addFilter("authors", (s) =>
    esc(s || "").replace(/Syed Shams Rizvi/g, "<b>Syed Shams Rizvi</b>")
  );

  eleventyConfig.addFilter("date_year", () => new Date().getFullYear());

  // Turn "line1\nline2" into line1<br>line2
  eleventyConfig.addFilter("lines", (s) => esc(s || "").replace(/\n/g, "<br>"));

  // Groups publications by type, newest year first (stable otherwise)
  eleventyConfig.addFilter("ofType", (items, type) =>
    (items || []).filter((i) => i.type === type).sort((a, b) => b.year - a.year)
  );

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    pathPrefix: process.env.PATH_PREFIX || "/",
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
