import { WebSocketEvent } from "../enum/websocket-event.enum";

export interface WebSocketMessageData {
    code: string;
    info?: string;
    data?: { [key: string]: any },
}

export class WebSocketMessage {
    public event: WebSocketEvent;
    public error: string;
    public message: WebSocketMessageData;

    constructor(event: WebSocketEvent, data: WebSocketMessageData, error?: string) {
        this.event = event;
        this.error = error;
        this.message = data;
    }

    public toString(): string {
        return JSON.stringify({
            event: this.event,
            error: this.error,
            message: this.message,
        });
    }
}