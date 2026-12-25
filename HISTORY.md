2.1.1-fork.0 / unreleased
=========================

  * Fork of type-is 2.1.0 (jshttp/type-is, by Jonathan Ong, Douglas
    Christopher Wilson and contributors) at abedmurrar/type-is, with the
    same results and the same errors
  * Strict TypeScript in `src/`, compiled by tsc to CommonJS `index.js`
    (`module.exports = typeofrequest` with `is`, `hasBody`, `normalize` and
    `match`, in 2.1.0's order), and a hand-written `index.d.ts` in the shape
    of `@types/type-is`
  * No `any`; the flattened types are rest parameters instead of `arguments`
  * `import` sees the same names as in 2.1.0 (`default`, `hasBody`, `is`,
    `match`, `module.exports` and `normalize`, no `__esModule`)
  * Requires Node.js 22 or newer
  * No `var` (Biome's `noVar` rule), in the source, the tests and the README
  * deps: the same as 2.1.0 (`content-type@^2.0.0`, `media-typer@^1.1.0`,
    `mime-types@^3.0.0`)
  * Tests: 2.1.0's mocha suite on `node:test`, plus a property test against
    type-is 2.1.0
  * CI: Node.js 22, 24 and 26 on Linux and Windows, 100% coverage, lint and
    types
  * Tooling: Biome, TypeScript 7; ESLint, mocha, nyc, Coveralls and the
    CodeQL and Scorecard workflows are gone
  * `hasBody` is true for an HTTP/2 request (Node's compatibility API) whose
    stream didn't end with its headers (`req.stream.endAfterHeaders`), so
    `typeis(req, types)` reads the type of an HTTP/2 body sent without
    `content-length` (jshttp/type-is#36, by sogaani, closed unmerged)
  * perf: `typeis()` takes a type equal to the request's as a match without
    splitting both (`application/json`: about 234 to 103 ns; with
    `; charset=utf-8`: about 419 to 158 ns); `match()` is unchanged

2.1.0 / 2026-05-13
==================

  * Upstream's notes for this one are its GitHub release, not this file:
    https://github.com/jshttp/type-is/releases/tag/v2.1.0 ("Upgraded to
    `content-type@2` for faster parsing")

2.0.1 / 2025-03-27
==========

2.0.0 / 2024-08-31
==========

  * Drop node <18
  * Use `content-type@^1.0.5` and `media-typer@^1.0.0` for type validation
    - No behavior changes, upgrades `media-typer`
  * deps: mime-types@^3.0.0
    - Add `application/toml` with extension `.toml`
    - Add `application/ubjson` with extension `.ubj`
    - Add `application/x-keepass2` with extension `.kdbx`
    - Add deprecated iWorks mime types and extensions
    - Add extension `.amr` to `audio/amr`
    - Add extension `.cjs` to `application/node`
    - Add extension `.dbf` to `application/vnd.dbf`
    - Add extension `.m4s` to `video/iso.segment`
    - Add extension `.mvt` to `application/vnd.mapbox-vector-tile`
    - Add extension `.mxmf` to `audio/mobile-xmf`
    - Add extension `.opus` to `audio/ogg`
    - Add extension `.rar` to `application/vnd.rar`
    - Add extension `.td` to `application/urc-targetdesc+xml`
    - Add extension `.trig` to `application/trig`
    - Add extensions from IANA for `application/*+xml` types
    - Add `image/avif` with extension `.avif`
    - Add `image/ktx2` with extension `.ktx2`
    - Add `image/vnd.ms-dds` with extension `.dds`
    - Add new upstream MIME types
    - Fix extension of `application/vnd.apple.keynote` to be `.key`
    - Remove ambigious extensions from IANA for `application/*+xml` types
    - Update primary extension to `.es` for `application/ecmascript`

1.6.18 / 2019-04-26
===================

  * Fix regression passing request object to `typeis.is`

1.6.17 / 2019-04-25
===================

  * deps: mime-types@~2.1.24
    - Add Apple file extensions from IANA
    - Add extension `.csl` to `application/vnd.citationstyles.style+xml`
    - Add extension `.es` to `application/ecmascript`
    - Add extension `.nq` to `application/n-quads`
    - Add extension `.nt` to `application/n-triples`
    - Add extension `.owl` to `application/rdf+xml`
    - Add extensions `.siv` and `.sieve` to `application/sieve`
    - Add extensions from IANA for `image/*` types
    - Add extensions from IANA for `model/*` types
    - Add extensions to HEIC image types
    - Add new mime types
    - Add `text/mdx` with extension `.mdx`
  * perf: prevent internal `throw` on invalid type

1.6.16 / 2018-02-16
===================

  * deps: mime-types@~2.1.18
    - Add `application/raml+yaml` with extension `.raml`
    - Add `application/wasm` with extension `.wasm`
    - Add `text/shex` with extension `.shex`
    - Add extensions for JPEG-2000 images
    - Add extensions from IANA for `message/*` types
    - Add extension `.mjs` to `application/javascript`
    - Add extension `.wadl` to `application/vnd.sun.wadl+xml`
    - Add extension `.gz` to `application/gzip`
    - Add glTF types and extensions
    - Add new mime types
    - Update extensions `.md` and `.markdown` to be `text/markdown`
    - Update font MIME types
    - Update `text/hjson` to registered `application/hjson`

1.6.15 / 2017-03-31
===================

  * deps: mime-types@~2.1.15
    - Add new mime types

1.6.14 / 2016-11-18
===================

  * deps: mime-types@~2.1.13
    - Add new mime types

1.6.13 / 2016-05-18
===================

  * deps: mime-types@~2.1.11
    - Add new mime types

1.6.12 / 2016-02-28
===================

  * deps: mime-types@~2.1.10
    - Add new mime types
    - Fix extension of `application/dash+xml`
    - Update primary extension for `audio/mp4`

1.6.11 / 2016-01-29
===================

  * deps: mime-types@~2.1.9
    - Add new mime types

1.6.10 / 2015-12-01
===================

  * deps: mime-types@~2.1.8
    - Add new mime types

1.6.9 / 2015-09-27
==================

  * deps: mime-types@~2.1.7
    - Add new mime types

1.6.8 / 2015-09-04
==================

  * deps: mime-types@~2.1.6
    - Add new mime types

1.6.7 / 2015-08-20
==================

  * Fix type error when given invalid type to match against
  * deps: mime-types@~2.1.5
    - Add new mime types

1.6.6 / 2015-07-31
==================

  * deps: mime-types@~2.1.4
    - Add new mime types

1.6.5 / 2015-07-16
==================

  * deps: mime-types@~2.1.3
    - Add new mime types

1.6.4 / 2015-07-01
==================

  * deps: mime-types@~2.1.2
    - Add new mime types
  * perf: enable strict mode
  * perf: remove argument reassignment

1.6.3 / 2015-06-08
==================

  * deps: mime-types@~2.1.1
    - Add new mime types
  * perf: reduce try block size
  * perf: remove bitwise operations

1.6.2 / 2015-05-10
==================

  * deps: mime-types@~2.0.11
    - Add new mime types

1.6.1 / 2015-03-13
==================

  * deps: mime-types@~2.0.10
    - Add new mime types

1.6.0 / 2015-02-12
==================

  * fix false-positives in `hasBody` `Transfer-Encoding` check
  * support wildcard for both type and subtype (`*/*`)

1.5.7 / 2015-02-09
==================

  * fix argument reassignment
  * deps: mime-types@~2.0.9
    - Add new mime types

1.5.6 / 2015-01-29
==================

  * deps: mime-types@~2.0.8
    - Add new mime types

1.5.5 / 2014-12-30
==================

  * deps: mime-types@~2.0.7
    - Add new mime types
    - Fix missing extensions
    - Fix various invalid MIME type entries
    - Remove example template MIME types
    - deps: mime-db@~1.5.0

1.5.4 / 2014-12-10
==================

  * deps: mime-types@~2.0.4
    - Add new mime types
    - deps: mime-db@~1.3.0

1.5.3 / 2014-11-09
==================

  * deps: mime-types@~2.0.3
    - Add new mime types
    - deps: mime-db@~1.2.0

1.5.2 / 2014-09-28
==================

  * deps: mime-types@~2.0.2
    - Add new mime types
    - deps: mime-db@~1.1.0

1.5.1 / 2014-09-07
==================

  * Support Node.js 0.6
  * deps: media-typer@0.3.0
  * deps: mime-types@~2.0.1
    - Support Node.js 0.6

1.5.0 / 2014-09-05
==================

 * fix `hasbody` to be true for `content-length: 0`

1.4.0 / 2014-09-02
==================

 * update mime-types

1.3.2 / 2014-06-24
==================

 * use `~` range on mime-types

1.3.1 / 2014-06-19
==================

 * fix global variable leak

1.3.0 / 2014-06-19
==================

 * improve type parsing

   - invalid media type never matches
   - media type not case-sensitive
   - extra LWS does not affect results

1.2.2 / 2014-06-19
==================

 * fix behavior on unknown type argument

1.2.1 / 2014-06-03
==================

 * switch dependency from `mime` to `mime-types@1.0.0`

1.2.0 / 2014-05-11
==================

 * support suffix matching:

   - `+json` matches `application/vnd+json`
   - `*/vnd+json` matches `application/vnd+json`
   - `application/*+json` matches `application/vnd+json`

1.1.0 / 2014-04-12
==================

 * add non-array values support
 * expose internal utilities:

   - `.is()`
   - `.hasBody()`
   - `.normalize()`
   - `.match()`

1.0.1 / 2014-03-30
==================

 * add `multipart` as a shorthand
