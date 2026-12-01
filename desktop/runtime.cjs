const path = require('node:path');

function resolveGamePath(root, input) {
  const url = new URL(input);
  if (url.protocol !== 'ironvoid:' || url.hostname !== 'game' || url.port || url.username || url.password) return null;
  const decoded = decodeURIComponent(url.pathname);
  if (decoded.includes('\\') || decoded.includes('\0') || decoded.includes(':')) return null;
  const segments = decoded.split('/').filter(Boolean);
  if (segments.some(part => part === '..' || part === '.' || part.endsWith('.') || part.endsWith(' '))) return null;
  const relative = segments.join('/') || 'mercenary.html';
  const result = path.resolve(root, relative);
  const check = path.relative(root, result);
  if (!check || check.startsWith('..'+path.sep) || check === '..' || path.isAbsolute(check)) return null;
  return result;
}
module.exports = { resolveGamePath };
