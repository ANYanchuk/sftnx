import { TVirtualAPISchema, TVirtualAPISchemaMethod } from "./IVirtualAPISchema";

export type TUrlsForMethod<TMethod extends TVirtualAPISchemaMethod, TReal extends TVirtualAPISchema> = {
    [K in keyof TReal]: K extends string ? TReal[K] extends { [key in TMethod]: any } ? K : never : never
}[keyof TReal]