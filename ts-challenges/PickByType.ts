import { Equal, Expect } from "@type-challenges/utils"

export type PickByType<Target extends object, PropType> = {
    [Key in keyof Target as Exclude<Key, Target[Key] extends PropType ? never : Key>]: Target[Key]
}

interface Model {
    name: string
    count: number
    isReadonly: boolean
    isEnable: boolean
}

type cases = [
    Expect<Equal<PickByType<Model, boolean>, { isReadonly: boolean, isEnable: boolean }>>,
    Expect<Equal<PickByType<Model, string>, { name: string }>>,
    Expect<Equal<PickByType<Model, number>, { count: number }>>,
]