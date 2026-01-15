import {
    WebSocketMessageAny,
    WebSocketGameMessage,
    WebSocketPlayersMessage,
    WebSocketResultsMessage,
    WebSocketConnectionMessage,
} from "./models/websocket-messages.model";

// ------------ CONNECTION --------------

export const connectedSuccessfully = (appID: string): WebSocketMessageAny => new WebSocketConnectionMessage({
    code: 'CONNECTED_SUCCESSFULLY',
    info: `Client with application ID ${appID} successfully connected`,
});

export const disconnectedSuccessfully = new WebSocketConnectionMessage({
    code: 'DISCONNECTED_SUCCESSFULLY',
    info: 'You have successfully disconnected',
});

// ------------ GAME --------------

export const gameConnectedSuccessfully = (gameUID: string): WebSocketMessageAny => new WebSocketGameMessage({
    code: 'CONNECTED_SUCCESSFULLY',
    info:  `Congrats! You have connected to game "${gameUID}" successfully. Good Luck!`,
});

export const gameReconnectedSuccessfully = (gameUID: string): WebSocketMessageAny => new WebSocketGameMessage({
    code: 'RECONNECTED_SUCCESSFULLY',
    info:  `Welcome back! Try to win the game "${gameUID}" again.`,
});

export const gameDisconnectedSuccessfully = (gameUID: string): WebSocketMessageAny => new WebSocketGameMessage({
    code: 'DISCONNECTED_SUCCESSFULLY',
    info:  `You have successfully disconnected from game ${gameUID}`,
});

// ------------ PLAYERS --------------

export const gamePlayersConnected = (playerIds: string[] | number[]): WebSocketMessageAny => new WebSocketPlayersMessage({
    code: 'PLAYERS_CONNECTED',
    info:  `Players with id ${playerIds} connected to the game`,
    data: { playerIds },
});

export const gamePlayersReconnected = (playerIds: string[] | number[]): WebSocketMessageAny => new WebSocketPlayersMessage({
    code: 'PLAYERS_RECONNECTED',
    info:  `Players with id ${playerIds} reconnected to the game`,
    data: { playerIds },
});

export const gamePlayersLeftGame = (playerIds: string[] | number[]): WebSocketMessageAny => new WebSocketPlayersMessage({
    code: 'PLAYERS_LEFT_GAME',
    info:  `Players with id ${playerIds} have left the game`,
    data: { playerIds },
});

// ------------ RESULTS --------------

export const resultsUpdated = (gameUID: string, results: any): WebSocketMessageAny => new WebSocketResultsMessage({
    code: 'RESULTS_UPDATED',
    info:  `Game UID results ${gameUID} was updated`,
    data: { results },
});
