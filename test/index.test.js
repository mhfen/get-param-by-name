import { test } from 'node:test';
import assert from 'node:assert/strict';
import getParamByName from '../index.js';

test('returns null when absent', () => {
  assert.equal(getParamByName('test', 'http://some-url.com/'), null);
  assert.equal(getParamByName('test', 'http://some-url.com/?other=1'), null);
});

test('returns empty string when present without value', () => {
  assert.equal(getParamByName('test', 'http://some-url.com/?test='), '');
  assert.equal(getParamByName('test', 'http://some-url.com/?test&a=1'), '');
});

test('returns the value', () => {
  assert.equal(getParamByName('test', 'http://some-url.com/?a=1&test=some-value&b=2'), 'some-value');
});

test('returns the first of repeated params', () => {
  assert.equal(getParamByName('test', 'http://some-url.com/?test=1&test=2'), '1');
});

test('decodes values', () => {
  assert.equal(getParamByName('q', 'http://x/?q=a+b%20c%26d'), 'a b c&d');
});

test('treats regex characters in names literally', () => {
  assert.equal(getParamByName('a.b', 'http://x/?axb=1'), null);
  assert.equal(getParamByName('a(', 'http://x/?a(=1'), '1');
  assert.equal(getParamByName('ids[]', 'http://x/?ids[]=7'), '7');
});

test('does not throw on malformed percent-encoding', () => {
  assert.equal(getParamByName('q', 'http://x/?q=100%'), '100%');
});

test('stops the value at the hash', () => {
  assert.equal(getParamByName('test', 'http://x/?test=1#section'), '1');
});

test('finds params in hash-routed URLs', () => {
  assert.equal(getParamByName('id', 'http://x/#/route?id=42'), '42');
  assert.equal(getParamByName('id', 'http://x/?a=1#/route?id=42'), '42');
});

test('finds params in hash fragments', () => {
  const url = 'https://example.com/callback#access_token=abc&state=xyz';
  assert.equal(getParamByName('state', url), 'xyz');
  assert.equal(getParamByName('access_token', url), 'abc');
});

test('does not treat a plain anchor as a param', () => {
  assert.equal(getParamByName('section', 'http://x/#section'), null);
  assert.equal(getParamByName('route', 'http://x/#/route'), null);
});

test('prefers the query over the hash', () => {
  assert.equal(getParamByName('id', 'http://x/?id=1#/route?id=2'), '1');
});

test('accepts URL objects and relative strings', () => {
  assert.equal(getParamByName('id', new URL('http://x/?id=5')), '5');
  assert.equal(getParamByName('id', '?id=6'), '6');
});

test('defaults to location.href', () => {
  globalThis.location = { href: 'http://x/?id=9' };
  try {
    assert.equal(getParamByName('id'), '9');
  } finally {
    delete globalThis.location;
  }
});

test('throws without a url outside the browser', () => {
  assert.throws(() => getParamByName('id'), TypeError);
});
