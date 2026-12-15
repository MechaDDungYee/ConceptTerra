const path = require('node:path');

const prototypeRoot = path.resolve(__dirname, '..');

module.exports = function resolveArtSource(source) {
  // Older motion records include the original checkout path.
  const normalized = source.replaceAll('\\', '/');
  const asset = normalized.match(/^[A-Z]:\/콘셉트테라\/이루다 소설\/게임 UI 프로토타입\/(assets\/.+)$/i);
  return asset ? path.join(prototypeRoot, asset[1]) : source;
};
