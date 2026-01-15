import { intersection } from "lodash";

export class AppConnection {
    [appID: string]: WebSocket;         // id of opened application that is listening on events
}

/**
 * @example {
 *   apps: {
 *     AAA3DJ928: [WebSocketClient],    // app id: websocket client
 *     P1Y7989F2: [WebSocketClient],
 *   },
 *   games: {
 *     9e66gw_q8: {                     // game uid
 *       AAA3DJ928: [1, 22],            // app id: player ids
 *       P1Y7989F2: [44, 12],
 *     }
 *   }
 * }
 */
export class WebSocketConnections {
    // TODO: make in private
    apps: AppConnection = {};           // list of connected applications (this connection establish on app opening)

    // TODO: make in private
    games: {                            // list of started games
        [gameUID: string]: {            // game that is opened to join
            [appID: string]: number[];  // applications that is joined to game
        };
    } = {};

    setApplicationClient(appId: string, client: WebSocket): boolean {
        if (this.apps && appId in this.apps) {
            return false;
        }
        this.apps[appId] = client;
        return true;
    }

    getApplicationClient(appID: string): WebSocket {
        return this.apps[appID];
    }

    getApplicationByClient(client: WebSocket): AppConnection {
        const appConnection = Object.entries(this.apps).find(([appID, wsClient]) => client === wsClient);
        if (appConnection) {
            const [appID, client] = appConnection;
            return { [appID]: client };
        }
        return null;
    }

    leaveApplicationFromGames(appID: string): void {
        for (const gameUID in this.games) {
            const game = this.games[gameUID];
            if (game[appID]) {
                game[appID] = [];
            }
        }
    }

    deleteApplicationClient(appID: string): void {
        delete this.apps[appID];
    }

    startGame(gameUID: string): void {
        this.games[gameUID] = this.games[gameUID] ?? {};
    }

    getGame(gameUID: string): { [appID: string]: number[] } {
        return this.games[gameUID];
    }

    joinGame(gameUID: string, appID: string, players: string[] | number[]): void {
        const playerIds = players.map(id => +id);
        const game = this.getGame(gameUID);
        if (!game) {
            this.startGame(gameUID);
        }
        this.games[gameUID][appID] = playerIds;
    }

    leaveGame(gameUID: string, appID: string): boolean {
        const game = this.getGame(gameUID);
        if (game) {
            delete game[appID];
            return true;
        }
        return false;
    }

    closeGame(gameUID: string): void {
        delete this.games[gameUID];
    }

    getGameClients(gameUID: string, excludeAppID?: string): WebSocket[] {
        const appIds = this.getGameApplicationIds(gameUID);
        const appIdsToReturn = excludeAppID ? appIds.filter(appID => appID !== excludeAppID) : appIds;
        return appIdsToReturn.map(appID => this.getApplicationClient(appID));
    }

    getGameApplicationIds(gameUID: string): string[] {
        const game = this.getGame(gameUID) || {};
        return Object.keys(game);
    }

    getGameApplication(gameUID: string, appID: string): { [appID: string]: number[] } {
        const game = this.getGame(gameUID);
        return game && appID in game
            ? { [appID]: game[appID] }
            : null;
    }

    getAllGamePlayerIds(gameUID: string, excludeAppId?: string): number[] {
        const game = this.getGame(gameUID);
        return game
            ? Object.entries(game).reduce((totalPlayerIds, [appID, players]) => {
                const appPlayerIds = appID === excludeAppId ? [] : players;
                return [...totalPlayerIds, ...appPlayerIds];
            }, [])
            : [];
    }

    findBusyPlayerIds(gameUID: string, playerIds: string[] | number[]): number[] {
        const numberPlayerIds = playerIds.map((id: string | number) => +id);
        const joinedPlayerIds = this.getAllGamePlayerIds(gameUID);
        return intersection(joinedPlayerIds, numberPlayerIds);
    }

    findGamesByAppId(appID: string): string[] {
        const games = [];
        for (const gameUID in this.games) {
            const game = this.games[gameUID];
            const players = game[appID];
            if (players?.length) {
                games.push(gameUID);
            }
        }
        return games;
    }

}