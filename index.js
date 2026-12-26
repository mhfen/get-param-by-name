/**
 * Returns the value of query param `name` from `url`, '' if it has no value,
 * or null if absent. Also searches the hash: hash routes (`#/a?id=1`)
 * and param fragments (`#access_token=x&state=y`).
 *
 * @param {string} name Param name
 * @param {string | URL} [url=location.href] URL to search
 * @returns {string | null}
 */
export default function getParamByName(name, url = globalThis.location?.href) {
  if (url == null) throw new TypeError('url is required outside the browser');

  const parts = String(url).split('#');
  for (const [i, part] of parts.entries()) {
    const query = queryOf(part, i > 0);
    if (query === null) continue;

    const value = new URLSearchParams(query).get(name);
    if (value !== null) return value;
  }
  return null;
}

// A hash part without '?' counts as params only if it has '=', so `#section` isn't read as a param.
function queryOf(part, isHash) {
  const start = part.indexOf('?');
  if (start !== -1) return part.slice(start + 1);
  return isHash && part.includes('=') ? part : null;
}
