// Shared settings for every tile in this folder.
// A tile gets its own page at /<file-name>/ unless it has "clickable: false".
module.exports = {
  layout: "tile-page.njk",
  tags: "tile",
  permalink: data => data.clickable === false ? false : `/${data.page.fileSlug}/`
};
