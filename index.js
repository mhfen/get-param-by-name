/**
 * Returns the value of query param `name` from `url`, '' if it has no value,
 * or null if absent. Also searches the hash, for hash-routed URLs.
 *
 * @param {string} name Param name
 * @param {string | URL} [url=location.href] URL to search
 * @returns {string | null}
 */
export default function getParamByName(name, url = globalThis.location?.href) {
  if (url == null) throw new TypeError('url is required outside the browser');

  for (const part of String(url).split('#')) {
    const start = part.indexOf('?');
    if (start === -1) continue;

    const value = new URLSearchParams(part.slice(start + 1)).get(name);
    if (value !== null) return value;
  }
  return null;
}
