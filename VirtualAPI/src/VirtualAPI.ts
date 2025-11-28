import { TUrlsForMethod } from "./types/TUrlsForMethod";
import { VirtualAPIRequestConfig } from "./types/IVirtualAPIRequestConfig";
import { IVirtualAPISchemaOutput, TVirtualAPISchemaMethod, TVirtualAPISchema } from "./types/IVirtualAPISchema";

export class VirtualAPI<TSchema extends TVirtualAPISchema> {
    constructor(private readonly _schema: TSchema) { }

    #getOutput(url: string, method: TVirtualAPISchemaMethod): IVirtualAPISchemaOutput | undefined {
        return this._schema[url][method]
    }

    #mapResult(config: VirtualAPIRequestConfig = {}, mappedOutput?: IVirtualAPISchemaOutput): Promise<any> {
        let { useResponseIdx, useErrorIdx, requestTimeout } = config
        requestTimeout ??= 1500
        
        return new Promise((resolve, reject) => {
            if (useResponseIdx != null) {
                setTimeout(() => resolve({ data: mappedOutput?.responses?.[useResponseIdx] }), requestTimeout)
            } else if (useErrorIdx != null) {
                setTimeout(() => reject({ error: mappedOutput?.errors?.[useErrorIdx] }), requestTimeout)
            } else {
                setTimeout(() =>
                    resolve({ data: mappedOutput?.responses?.[Math.floor(Math.random() * mappedOutput?.responses?.length - 1)] }),
                    requestTimeout
                )
            }
        })
    }

    #getResult(config: VirtualAPIRequestConfig = {}, url: string, method: TVirtualAPISchemaMethod): Promise<any> {
        const output = this.#getOutput(url, method)

        return this.#mapResult(config, output)
    }

    get(url: TUrlsForMethod<'GET', TSchema>, config?: VirtualAPIRequestConfig): Promise<any> {
        return this.#getResult({ ...config }, url, 'GET')
    }

    post(url: TUrlsForMethod<'POST', TSchema>, config?: VirtualAPIRequestConfig): Promise<any> {
        return this.#getResult(config, url, 'POST')
    }

    put(url: TUrlsForMethod<'PUT', TSchema>, config?: VirtualAPIRequestConfig): Promise<any> {
        return this.#getResult(config, url, 'PUT')
    }

    delete(url: TUrlsForMethod<'DELETE', TSchema>, config?: VirtualAPIRequestConfig): Promise<any> {
        return this.#getResult(config, url, 'DELETE')
    }

    patch(url: TUrlsForMethod<'PATCH', TSchema>, config?: VirtualAPIRequestConfig): Promise<any> {
        return this.#getResult(config, url, 'PATCH')
    }

    purge(url: TUrlsForMethod<'PURGE', TSchema>, config?: VirtualAPIRequestConfig): Promise<any> {
        return this.#getResult(config, url, 'PURGE')
    }

    link(url: TUrlsForMethod<'LINK', TSchema>, config?: VirtualAPIRequestConfig): Promise<any> {
        return this.#getResult(config, url, 'LINK')
    }
}
