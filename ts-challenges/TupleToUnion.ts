import type { Equal, Expect } from '@type-challenges/utils'

export type TupleToUnion<T extends unknown[]> = T[number]

type cases = [
  Expect<Equal<TupleToUnion<[123, '456', true]>, 123 | '456' | true>>,
  Expect<Equal<TupleToUnion<[123]>, 123>>,
]