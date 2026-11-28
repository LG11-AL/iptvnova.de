export function inspectPlaylist(text) {
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
  const entries = lines.filter(s=>!s.startsWith('#'));
  const addresses = entries.filter(s=>/^[a-z][a-z0-9+.-]*:\/\//i.test(s));
  return { header: lines[0] === '#EXTM3U', metadata:lines.filter(s=>s.startsWith('#EXTINF:')).length,
    addresses:addresses.length, duplicates:addresses.length-new Set(addresses).size,
    other:entries.length-addresses.length, html:/<!doctype\s+html|<html[\s>]/i.test(text) };
}
