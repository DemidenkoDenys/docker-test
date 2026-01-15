const url = require('url');

import { log } from 'src/shared/utils/log.utils';
import { WebSocketErrors, WebSocketMessages } from '.';
import { WebsocketService } from './websocket.service';
import { WebSocketGateway, OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';

@WebSocketGateway(8080)
export class WebsocketGateway implements OnGatewayConnection, OnGatewayDisconnect {

    constructor(private readonly websocket: WebsocketService) {}
    
    /**
     * @description client connected to websocket handler
     * @param  {WebSocket} client
     * @param  {any} req
     * @returns Promise
     */
    async handleConnection(client: WebSocket, req: any): Promise<void> {
        const parsedUrl = url.parse(req.url, true);

        const appID = parsedUrl?.query?.appID;
        if (!appID) {
            this.websocket.notify(client, WebSocketErrors.connectionApplicationIdMissing);
            this.handleDisconnect(client);
            client.close();
            return;
        }

        const connected = this.websocket.connections.setApplicationClient(appID, client);
        if (!connected) {
            this.websocket.notify(client, WebSocketErrors.connectionFailedAppTaken(appID));
            this.handleDisconnect(client);
            client.close();
            return
        }

        log(`APP ${appID || ''} connected`);
        this.websocket.notify(client, WebSocketMessages.connectedSuccessfully(appID));
    }

    handleDisconnect(client: WebSocket): void {
        const appID = this.websocket.disconnectClient(client);
        log(`Client disconnected from server ${appID || ''}`);
    }
}
