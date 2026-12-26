# get-param-by-name
[![npm](https://img.shields.io/npm/v/get-param-by-name.svg)](https://www.npmjs.com/package/get-param-by-name)
[![test](https://github.com/mhfen/get-param-by-name/actions/workflows/test.yml/badge.svg)](https://github.com/mhfen/get-param-by-name/actions/workflows/test.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A JavaScript utility for retrieving a parameter value by name from a URL.

A thin wrapper over [URLSearchParams](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams) that also reads hash-routed URLs (`/#/route?id=1`) and defaults to the current page.

## Install

```bash
$ npm install --save get-param-by-name
```
or
```bash
$ yarn add get-param-by-name
```

## Usage

```javascript
import getParamByName from 'get-param-by-name';

getParamByName('id');                           // from location.href
getParamByName('id', 'https://x.com/?id=42');   // '42'
getParamByName('id', 'https://x.com/#/a?id=7'); // '7'
getParamByName('id', 'https://x.com/?id');      // ''
getParamByName('id', 'https://x.com/');         // null
```

Zero dependencies. Ships as an ES module with TypeScript types.

## Contributing

Create an Issue if there is not already one created. Open up a Pull Request against `master` with your fix branch.

### Run Tests (Node 20+)

```bash
$ npm test
```
