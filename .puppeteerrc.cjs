// Keeps Puppeteer's downloaded Chrome inside the app folder instead of
// the home cache, so the browser that renders PDFs always ships with the
// deployed app on Railway rather than being left behind in a build cache.
const { join } = require('path');

module.exports = {
  cacheDirectory: join(__dirname, '.cache', 'puppeteer'),
};
