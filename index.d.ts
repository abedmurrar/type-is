/// <reference types="node" />

// Hand-written, because tsc emits no declarations for a CommonJS
// `module.exports =` file. test/types.ts checks it against src/index.ts.
// The shape is that of @types/type-is 1.6 (DefinitelyTyped, MIT), so code
// typed against @types/type-is compiles unchanged.

import type { IncomingMessage } from 'node:http'

export = typeIs

/**
 * The first of `types` that the request's Content-Type matches, `false` if
 * none does (or the request has no Content-Type), and `null` if the request
 * has no body.
 */
declare function typeIs(request: IncomingMessage, types: string[]): string | false | null
declare function typeIs(request: IncomingMessage, ...types: string[]): string | false | null

declare namespace typeIs {
  /**
   * Expand a type to a media type: an extension through mime-types,
   * `urlencoded`, `multipart` and `+suffix` to their media types. `false`
   * for anything else that has no `/`, and for values that are not strings.
   */
  function normalize(type: string): string | false
  /**
   * Whether the request has a body: a Transfer-Encoding header, or a
   * Content-Length that is a number.
   */
  function hasBody(request: IncomingMessage): boolean
  /**
   * The first of `types` that `mediaType` matches, or `false`.
   */
  function is(mediaType: string, types: string[]): string | false
  function is(mediaType: string, ...types: string[]): string | false
  /**
   * Whether `actual` matches `expected`, with `*` wildcards and `*+suffix`.
   */
  function match(expected: false | string, actual: string): boolean
}
