import { expect, vi, it, describe, afterEach, beforeEach } from "vitest";
import { VirtualAPI } from "../src/VirtualAPI";

const virtualAPI = new VirtualAPI({
    'url-1': {
        GET: {
            responses: [{ url1GetResponse: false }, { url1GetResponse: true }],
            errors: [{ code: 400, customCode: 1221, message: 'Custom error message' }]
        }
    },
    'url-2': {
        POST: {
            responses: [{ url2PostResponse: { nested: 1 } }, { url2PostResponse: { nested: 2 } }]
        }
    },
    'url-3': {
        POST: {
            responses: [
                { url3PostResponse: 'res1' },
                { url3PostResponse: 'res2' },
                { url3PostResponse: 'res3' },
                { url3PostResponse: 'res4' },
                { url3PostResponse: 'res5' }
            ]
        }
    }
})


describe('VirtualAPI responses', () => {
    beforeEach(() => {
        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.resetAllMocks()
    })

    it('returns random (mock Math.random) response', async () => {
        vi.spyOn(Math, 'random').mockReturnValue(1)

        const result = virtualAPI.post('url-3')

        vi.runAllTimers()

        await expect(result).resolves
            .toEqual({ data: { url3PostResponse: 'res5' } })
    })

    it('returns response at 1 index', async () => {
        const result = virtualAPI.post('url-2', { useResponseIdx: 1 })

        vi.runAllTimers()

        await expect(result).resolves.toEqual(
            { data: { url2PostResponse: { nested: 2 } } }
        )
    })
})


describe('VirtualAPI errors', () => {
    beforeEach(() => {
        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.resetAllMocks()
    })

    it('returns error at 0 index', async () => {
        const result = virtualAPI.get('url-1', { useErrorIdx: 0 })

        vi.runAllTimers()

        await expect(result).rejects
            .rejects.toEqual({ error: { code: 400, customCode: 1221, message: 'Custom error message' } })

        vi.runAllTimers()
    })
})

describe('VirtualAPI request timeout', () => {
    beforeEach(() => {
        vi.useFakeTimers()
    })

    afterEach(() => {
        vi.resetAllMocks()
    })
    
    it('returns response with request timeout', async () => {
        const result = virtualAPI.post('url-3', { requestTimeout: 1000 })

        let isResolved = false
        result.then(() => { isResolved = true }).catch(() => { isResolved = true })
        
        vi.advanceTimersByTime(500)
        
        expect(isResolved, 'Promise is still pending').toBe(false)
        
        vi.advanceTimersByTime(500)

        await expect(result, 'Promise is resolved').resolves.toBeDefined()
    })

    it('returns error with request timeout', async () => {
        const result = virtualAPI.get('url-1', { requestTimeout: 1000, useErrorIdx: 0 })

        let isResolved = false
        result.then(() => { isResolved = true }).catch(() => { isResolved = true })
        
        vi.advanceTimersByTime(500)
        
        expect(isResolved, 'Promise is still pending').toBe(false)
        
        vi.advanceTimersByTime(500)

        await expect(result, 'Promise is resolved').rejects.toBeDefined()
    })
})