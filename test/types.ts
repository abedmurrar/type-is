// The hand-written index.d.ts and the implementation's types must describe
// the same module: each is assignable to the other.
import typeis = require('..')
import type { IncomingMessage } from 'node:http'
import type { HasBody, Is, Match, Normalize, TypeOfRequest } from '../src/index'
import implementation = require('../src/index')

// the module: typeis(req, types) and its four properties
type TypeIs = TypeOfRequest & { is: Is; hasBody: HasBody; normalize: Normalize; match: Match }

const declared: TypeIs = typeis
const implemented: typeof typeis = null as unknown as TypeIs
void [declared, implemented]

const declaredIs: Is = typeis.is
const implementedIs: typeof typeis.is = null as unknown as Is
const declaredHasBody: HasBody = typeis.hasBody
const implementedHasBody: typeof typeis.hasBody = null as unknown as HasBody
const declaredNormalize: Normalize = typeis.normalize
const implementedNormalize: typeof typeis.normalize = null as unknown as Normalize
const declaredMatch: Match = typeis.match
const implementedMatch: typeof typeis.match = null as unknown as Match
void [declaredIs, implementedIs, declaredHasBody, implementedHasBody]
void [declaredNormalize, implementedNormalize, declaredMatch, implementedMatch]

// what code typed against @types/type-is writes (Express and body-parser
// among it)
declare const req: IncomingMessage
const t1: string | false | null = typeis(req, ['json', 'urlencoded'])
const t2: string | false | null = typeis(req, 'json', 'urlencoded')
const t3: string | false | null = typeis(req)
const i1: string | false = typeis.is('text/html; charset=utf-8', ['text/*'])
const i2: string | false = typeis.is('application/vnd+json', '+json', 'html')
const body: boolean = typeis.hasBody(req)
const n: string | false = typeis.normalize('json')
const m: boolean = typeis.match(typeis.normalize('+json'), 'application/vnd+json')
void [t1, t2, t3, i1, i2, body, n, m]

// @ts-expect-error a request, not a header
typeis('text/html', ['html'])
// @ts-expect-error types are strings
typeis(req, [1])
// @ts-expect-error is takes a media type string
typeis.is(42, ['html'])
// @ts-expect-error match takes the actual type as a string
typeis.match('text/*', false)
// @ts-expect-error hasBody takes a request
typeis.hasBody({})

// the function itself, against its public type (src/index.ts checks the
// four properties with `satisfies`)
const implementationChecked: TypeOfRequest = implementation
void implementationChecked
