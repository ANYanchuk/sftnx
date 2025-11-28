export type VirtualAPIRequestConfig = {
    requestTimeout?: number
    useResponseIdx?: never
    useErrorIdx?: number
} | {
    requestTimeout?: never
    useResponseIdx?: number
    useErrorIdx?: never
}