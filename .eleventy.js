const fs = require("fs");
const path = require("path");
const Image = require("@11ty/eleventy-img");

// On GitHub Pages without a custom domain the site lives at
// /paraglider-pilot/, so the deploy workflow sets PATH_PREFIX.
// With a custom domain (or locally) it is just "/".
const pathPrefix = process.env.PATH_PREFIX || "/";

// Makes small, medium and large WebP copies of a photo. Originals in
// src/images are never changed or published.
function resize(file) {
  return Image(`src/images/${file}`, {
    widths: [480, 960, 2000],
    formats: ["webp"],
    outputDir: "_site/img/",
    urlPath: `${pathPrefix}img/`,
    fixOrientation: true
  });
}

// Missing or empty photos are left out of the page instead of stopping the build
function isUsable(file) {
  const stats = fs.statSync(`src/images/${file}`, { throwIfNoEntry: false });
  return Boolean(stats && stats.size);
}

// Warns during the build about image names that don't match a file exactly
// (GitHub is case-sensitive, Macs aren't) and images with no description
function checkImages(tile) {
  const { image, imageAlt, gallery, clickable } = tile.data;
  const files = fs.readdirSync("src/images", { recursive: true });
  for (const { file, alt } of [{ file: image, alt: imageAlt }, ...(gallery || [])]) {
    if (!file) continue;
    if (!files.includes(file)) console.warn(`[images] ${tile.inputPath}: no file called "${file}" in src/images`);
    else if (!isUsable(file)) console.warn(`[images] ${tile.inputPath}: "${file}" is empty`);
    if (!alt && clickable !== false) console.warn(`[images] ${tile.inputPath}: "${file}" needs a description (alt text)`);
  }
}

// Added to the end of every link that opens in a new tab
const newTabEnding = `<span class="visually-hidden"> (opens in new tab)</span>&nbsp;<svg class="external-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="1.5" d="M6.5 3H3v10h10V9.5M9.5 2.5h4v4M13.5 2.5l-6 6"/></svg>`;

module.exports = function(eleventyConfig) {
  // Copy static assets
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/images/placeholder.svg");
  eleventyConfig.addPassthroughCopy("src/js");
  eleventyConfig.addWatchTarget("src/images");

  // {% photo file, alt, sizes, class, loading %}: a photo that loads at the
  // right size for the screen, or the placeholder if there is no file
  eleventyConfig.addAsyncShortcode("photo", async (file, alt, sizes, className = "", loading = "lazy") => {
    const attributes = { alt: alt || "", sizes, loading, decoding: "async" };
    if (className) attributes.class = className;
    if (!file || !isUsable(file)) {
      return `<img src="${pathPrefix}images/placeholder.svg" alt="" width="1200" height="900" class="${className}">`;
    }
    return Image.generateHTML(await resize(file), attributes);
  });

  eleventyConfig.addFilter("usable", gallery => (gallery || []).filter(item => isUsable(item.file)));

  // {% photoUrl file %}: the address of the largest copy, for the viewer
  eleventyConfig.addAsyncShortcode("photoUrl", async file => (await resize(file)).webp.at(-1).url);

  // {% file "Name.pdf" %}: publishes a file from src/files and gives its
  // address. Files that no page links to are not published.
  eleventyConfig.addShortcode("file", name => {
    const { name: base, ext } = path.parse(name);
    const published = eleventyConfig.getFilter("slugify")(base) + ext.toLowerCase();
    fs.mkdirSync("_site/files", { recursive: true });
    fs.copyFileSync(`src/files/${name}`, `_site/files/${published}`);
    return `${pathPrefix}files/${published}`;
  });

  // Opens links to other websites and PDFs in a new tab, with an icon and a message
  // for screen readers. Applies to every page, so links need no extra markup.
  eleventyConfig.addTransform("newTabLinks", function (content) {
    if (!(this.page.outputPath || "").endsWith(".html")) return content;
    return content.replace(/<a ([^>]*href="(?:https?:[^"]*|[^"]*\.pdf)"[^>]*)>([^]*?)<\/a>/g,
      (match, attributes, text) => `<a ${attributes} target="_blank" rel="noopener">${text}${newTabEnding}</a>`);
  });

  // Home page tiles, sorted by the "order" in each file
  eleventyConfig.addCollection("tilesInOrder", api => {
    const tiles = api.getFilteredByTag("tile");
    tiles.forEach(checkImages);
    return tiles.sort((a, b) => a.data.order - b.data.order);
  });

  return {
    pathPrefix,
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    templateFormats: ["html", "njk", "md"]
  };
};
