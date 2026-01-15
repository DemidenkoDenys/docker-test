import { log } from "src/shared/utils/log.utils";
import { Injectable } from "@nestjs/common";
import { WebSocketErrors, WebSocketMessages } from ".";
import { AppConnection, WebSocketConnections } from "./models/websocket-connections.model";
import { WebSocketMessageAny } from "./models/websocket-messages.model";

@Injectable()
export class WebsocketService {

    public connections = new WebSocketConnections();

    public joinPlayersToGame(gameUID: string, appID: string, playerIds: string[] | number[]): void {
        const wsClient = this.connections.getApplicationClient(appID);

        if (!appID) {
            this.notify(wsClient, WebSocketErrors.gameAppIdMissing);
            wsClient?.close();
            return;
        }

        if (!gameUID) {
            this.notify(wsClient, WebSocketErrors.gameUidMissing);
            wsClient?.close();
            return;
        }

        if (!playerIds?.length) {
            this.notify(wsClient, WebSocketErrors.gamePlayersMissing);
            wsClient?.close();
            return;
        }
        
        const game = this.connections.getGame(gameUID);
        if (!game) {
            this.connections.startGame(gameUID);
        }

        const playersAlreadyInGame = this.connections.findBusyPlayerIds(gameUID, playerIds);
        if (playersAlreadyInGame?.length) {
            this.notify(wsClient, WebSocketErrors.gamePlayersBusy(playerIds));
            wsClient.close();
            return;
        }

        const appConnected = this.connections.getGameApplication(gameUID, appID);
        if (appConnected) {
            this.notify(wsClient, WebSocketMessages.gameReconnectedSuccessfully(gameUID));
            this.notifyGamePlayers(gameUID, WebSocketMessages.gamePlayersReconnected(playerIds));
        }

        if (!appConnected) {
            this.notify(wsClient, WebSocketMessages.gameConnectedSuccessfully(gameUID));
            this.notifyGamePlayers(gameUID, WebSocketMessages.gamePlayersConnected(playerIds));
        }

        this.connections.joinGame(gameUID, appID, playerIds);
    }

    public leaveGame(gameUID: string, appID: string, wsClient?: WebSocket): boolean {
        const client: WebSocket = wsClient ?? this.connections.getApplicationClient(appID);

        if (appID && client) {
            this.notify(client, WebSocketMessages.gameDisconnectedSuccessfully(gameUID));

            // notify all players of the game about disconnection
            const playerIds = this.connections.getAllGamePlayerIds(gameUID, appID);
            this.notifyGamePlayers(gameUID, WebSocketMessages.gamePlayersLeftGame(playerIds), appID);

            // clear information about application in connections
            this.connections.leaveApplicationFromGames(appID);
        }

        const isLeaveSuccess = this.connections.leaveGame(gameUID, appID);

        return isLeaveSuccess;
    }

    public disconnectClient(wsClient: WebSocket): string {
        if (!wsClient) {
            return;
        }

        const appConnection: AppConnection = this.connections.getApplicationByClient(wsClient);
        const appID = Object.keys(appConnection ?? [])[0];
        const client = appConnection && appConnection[appID];

        // notify all game clients playing with disconnecting client
        this.connections
            .findGamesByAppId(appID)
            .forEach(gameUID => this.leaveGame(gameUID, appID, client));
        
        // notify disconnecting client
        this.notify(client, WebSocketMessages.disconnectedSuccessfully);
        this.connections.deleteApplicationClient(appID);

        return null;
    }

    public notify(client: WebSocket, message: WebSocketMessageAny): void {
        if (!client || !message) {
            return;
        }
        client.send(message.toString());
    }

    public notifyGamePlayers(gameUID: string, message: WebSocketMessageAny, excludeAppId?: string): void {
        const game = this.connections.getGame(gameUID);
        if (!game) {
            log(`Game ${gameUID} hasn't started`);
            return;
        }
        this.connections
            .getGameClients(gameUID, excludeAppId)
            .forEach(client => this.notify(client, message));
    }
}