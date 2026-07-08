declare module 'sockjs-client' {
    interface SockJS {
        readyState: number;
        onopen: (() => void) | null;
        onclose: ((event: any) => void) | null;
        onmessage: ((event: any) => void) | null;
        onerror: ((event: any) => void) | null;
        send(data: string): void;
        close(): void;
        CONNECTING: number;
        OPEN: number;
        CLOSING: number;
        CLOSED: number;
    }

    interface SockJSStatic {
        new(url: string, protocols?: string[] | null, options?: Record<string, any>): SockJS;
        (url: string, protocols?: string[] | null, options?: Record<string, any>): SockJS;
    }

    const SockJS: SockJSStatic;
    export default SockJS;
}

declare module 'sockjs-client/dist/sockjs' {
    import SockJS from 'sockjs-client';
    export default SockJS;
}
