declare module 'stompjs' {
    export class Frame {
        constructor(command: string, headers?: Record<string, string>, body?: string);
        headers: Record<string, string>;
        body: string;
        command: string;
    }

    export class Client {
        connected: boolean;
        connect(headers: Record<string, string>, onConnect: (frame?: Frame) => void, onError?: (error: Frame | string) => void): void;
        disconnect(callback?: () => void): void;
        send(destination: string, headers?: Record<string, string>, body?: string): void;
        subscribe(destination: string, callback: (message: Frame) => void, options?: { id?: string }): any;
        unsubscribe(id: string): void;
        reconnect_delay?: number;
    }

    export function over(socket: any): Client;
    export function URL(url: string, protocols?: string[]): any;
}
