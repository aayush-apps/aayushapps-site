import path from "node:path";
export default function (cfg) {
  cfg.addPassthroughCopy({ "src/css": "css", "src/fonts": "fonts", "src/img": "img", "src/CNAME": "CNAME", "src/daily-accounts-manual.pdf": "daily-accounts-manual.pdf" });
  // Turns "/index.html" into a link relative to the current page.
  cfg.addFilter("rel", (to, from) => path.posix.relative(path.posix.dirname(from), to));
  return { dir: { input: "src", output: "_site" }, htmlTemplateEngine: "njk" };
}
