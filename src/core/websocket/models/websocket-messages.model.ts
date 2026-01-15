import { WebSocketEvent } from "../enum/websocket-event.enum";
import { WebSocketMessage, WebSocketMessageData } from "./websocket-message.model";

export class WebSocketGameMessage extends WebSocketMessage {
    constructor(data: WebSocketMessageData, error?: string) {
        super(WebSocketEvent.GAME, data, error);
    }
}

export class WebSocketPlayersMessage extends WebSocketMessage {
    constructor(data: WebSocketMessageData, error?: string) {
        super(WebSocketEvent.PLAYERS, data, error);
    }
}

export class WebSocketConnectionMessage extends WebSocketMessage {
    constructor(data: WebSocketMessageData, error?: string) {
        super(WebSocketEvent.CONNECTION, data, error);
    }
}

export class WebSocketResultsMessage extends WebSocketMessage {
    constructor(data: WebSocketMessageData, error?: string) {
        super(WebSocketEvent.RESULTS, data, error);
    }
}

export type WebSocketMessageAny =
    WebSocketGameMessage |
    WebSocketResultsMessage |
    WebSocketConnectionMessage;