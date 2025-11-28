export type TVirtualAPISchemaMethod =
    | 'GET'
    | 'DELETE'
    | 'HEAD'
    | 'OPTIONS'
    | 'POST'
    | 'PUT'
    | 'PATCH'
    | 'PURGE'
    | 'LINK'
    | 'UNLINK'

export interface IVirtualAPISchemaOutput {
    responses?: any[],
    errors?: any[]
}

export type TVirtualAPISchema = Record<string,
    Partial<Record<TVirtualAPISchemaMethod, IVirtualAPISchemaOutput>>>