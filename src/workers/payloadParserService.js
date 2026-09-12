let _worker = null;
let _idCounter = 0;
const _pending = new Map();

function getWorker() {
    if (_worker) return _worker;

    _worker = new Worker(
        new URL('./payloadParser.worker.js', import.meta.url),
        { type: 'module' }
    );

    _worker.onmessage = ({ data }) => {
        const { id, parsed, results, error } = data;
        const entry = _pending.get(id);
        if (!entry) return;

        _pending.delete(id);

        if (error) {
            entry.reject(new Error(error));
        } else {
            entry.resolve({ parsed, results });
        }
    };

    _worker.onerror = (err) => {
        console.error('Payload parser worker error:', err.message);
    };

    return _worker;
}

/**
 * Parse and validate a STOMP message body using web worker.
 * @param {string} body - Raw JSON string from STOMP message
 * @param {string[]} schemas - Schema names to validate against (e.g. ['messageResponse', 'chatEvent'])
 * @returns {Promise<{parsed: object, results: Record<string, {success: boolean, data?: any, error?: any}>}>}
 */
export const parsePayload = (body, schemas) => {
    return new Promise((resolve, reject) => {
        const id = _idCounter++;
        _pending.set(id, { resolve, reject });
        getWorker().postMessage({ id, body, schemas });
    });
};

export const terminateWorker = () => {
    if (_worker) {
        _worker.terminate();
        _worker = null;
        _pending.clear();
    }
};
