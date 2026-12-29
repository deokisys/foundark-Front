const images = require.context(".", false, /\.png$/);

export function getCardImage(name) {
  const path = `./${name}.png`;
  return images.keys().includes(path) ? images(path) : undefined;
}
