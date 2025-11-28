import { Alike, Expect } from "@type-challenges/utils"

export type CustomReadonly<Target, Keys extends keyof Target = keyof Target> = {
  readonly [Key in keyof Target as Key extends Keys ? Key : never]: Target[Key] }
  & { [Key in keyof Target as Key extends Keys ? never : Key]: Target[Key] }

interface Todo1 {
  title: string
  description?: string
  completed: boolean
}

interface Todo2 {
  readonly title: string
  description?: string
  completed: boolean
}

interface Expected {
  readonly title: string
  readonly description?: string
  completed: boolean
}

type cases = [
  Expect<Alike<CustomReadonly<Todo1>, Readonly<Todo1>>>,
  Expect<Alike<CustomReadonly<Todo1, 'title' | 'description'>, Expected>>,
  Expect<Alike<CustomReadonly<Todo2, 'title' | 'description'>, Expected>>,
  Expect<Alike<CustomReadonly<Todo2, 'description'>, Expected>>,
]
