import { describe, it, expect, jest, beforeEach } from '@jest/globals';

let workerInstances = [];

class MockWorker {
    constructor() {
        this.postMessage = jest.fn((msg) => {
            this._lastMessage = msg;
        });
        this.onmessage = null;
        this.onerror = null;
        workerInstances.push(this);
    }
    terminate() {
        workerInstances = workerInstances.filter(w => w !== this);
    }
}

globalThis.Worker = MockWorker;

const { parsePayload, terminateWorker } = await import('@/services/workers/payloadParserService');

describe('payloadParserService', () => {
    beforeEach(() => {
        terminateWorker();
        workerInstances = [];
    });

    it('sends parse request to worker and resolves with results', async () => {
        const promise = parsePayload('{"id":1}', ['messageResponse', 'chatEvent']);

        const worker = workerInstances[workerInstances.length - 1];
        const sentMsg = worker.postMessage.mock.calls[0][0];

        expect(sentMsg.body).toBe('{"id":1}');
        expect(sentMsg.schemas).toEqual(['messageResponse', 'chatEvent']);

        const mockParsed = { id: 1 };
        const mockResults = {
            messageResponse: { success: true, data: mockParsed },
            chatEvent: { success: false },
        };

        worker.onmessage({ data: { id: sentMsg.id, parsed: mockParsed, results: mockResults } });

        const result = await promise;
        expect(result.parsed).toEqual(mockParsed);
        expect(result.results.messageResponse.success).toBe(true);
    });

    it('rejects when worker reports an error', async () => {
        const promise = parsePayload('invalid json', ['messageResponse']);

        const worker = workerInstances[workerInstances.length - 1];
        const sentMsg = worker.postMessage.mock.calls[0][0];

        worker.onmessage({ data: { id: sentMsg.id, error: 'Unexpected token' } });

        await expect(promise).rejects.toThrow('Unexpected token');
    });

    it('returns empty results when no schemas match', async () => {
        const promise = parsePayload('{"unknown":true}', ['chatEvent']);

        const worker = workerInstances[workerInstances.length - 1];
        const sentMsg = worker.postMessage.mock.calls[0][0];

        worker.onmessage({ data: { id: sentMsg.id, parsed: { unknown: true }, results: {} } });

        const result = await promise;
        expect(result.parsed).toEqual({ unknown: true });
        expect(result.results).toEqual({});
    });

    it('reuses the same worker instance for multiple calls', async () => {
        const p1 = parsePayload('{"a":1}', ['messageResponse']);
        const p2 = parsePayload('{"b":2}', ['chatEvent']);

        expect(workerInstances).toHaveLength(1);
    });

    it('terminates worker and clears pending promises', () => {
        parsePayload('{"a":1}', ['messageResponse']);
        expect(workerInstances).toHaveLength(1);

        terminateWorker();
        expect(workerInstances).toHaveLength(0);
    });
});
