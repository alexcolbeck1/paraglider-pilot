module.exports = function(eleventyConfig) {
  // Copy static assets
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/images");
  eleventyConfig.addPassthroughCopy("src/js");

  // Limit filter
  eleventyConfig.addFilter("limit", (array, limit) => array.slice(0, limit));

  // Thousands separator for stats, e.g. 1200 -> 1,200
  eleventyConfig.addFilter("number", value => Number(value).toLocaleString("en-GB"));

  return {
    // On GitHub Pages without a custom domain the site lives at
    // /paraglider-pilot/, so the deploy workflow sets PATH_PREFIX.
    // With a custom domain (or locally) it is just "/".
    pathPrefix: process.env.PATH_PREFIX || "/",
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
