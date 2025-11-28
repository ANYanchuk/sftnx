import type { Equal, Expect } from '@type-challenges/utils'

type Filter<T extends any[], P> = 
    T extends [infer Val, ...infer Rest] ? 
        Val extends P ? 
            [Val, ...Filter<Rest, P>] : 
            [...Filter<Rest, P>] 
    : T

type Falsy = false | 0 | '' | null | undefined

type cases = [
    Expect<Equal<Filter<[0, 1, 2], 2>, [2]>>,
    Expect<Equal<Filter<[0, 1, 2], 0 | 1>, [0, 1]>>,
    Expect<Equal<Filter<[0, 1, 2], Falsy>, [0]>>,
]