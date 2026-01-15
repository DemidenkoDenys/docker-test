import { WebSocketConnectionMessage, WebSocketGameMessage, WebSocketMessageAny, WebSocketPlayersMessage } from "./models/websocket-messages.model";

// ------------ CONNECTION --------------

export const connectionApplicationIdMissing: WebSocketMessageAny = new WebSocketConnectionMessage(
    { code: 'APP_ID_MISSING' },
    'Provide application ID to establish connection'
);

export const connectionFailedAppTaken = (appID: string): WebSocketMessageAny => new WebSocketConnectionMessage(
    { code: 'CONNECTION_APP_IS_TAKEN' },
    `Client with application ID ${appID} has already connected`
);

// ------------ GAME --------------

export const gameUidMissing: WebSocketMessageAny = new WebSocketGameMessage(
    { code: 'GAME_UID_MISSING' },
    'Provide uid of the game you want to play in'
);

export const gameAppIdMissing: WebSocketMessageAny = new WebSocketGameMessage(
    { code: 'GAME_APP_ID_MISSING' },
    'Provide application ID to establish game connection'
);

// ------------ PLAYERS --------------

export const gamePlayersBusy = (playerIds: string[] | number[]): WebSocketMessageAny => new WebSocketPlayersMessage(
    { code: 'PLAYERS_BUSY', data: { playerIds } },
    `Players "${playerIds}" are already playing.`
);

export const gamePlayersMissing: WebSocketMessageAny = new WebSocketPlayersMessage(
    { code: 'PLAYERS_MISSING' },
    'Provide at least one player id you will play for',
);
