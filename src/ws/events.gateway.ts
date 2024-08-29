import {
    ConnectedSocket,
    MessageBody,
    OnGatewayConnection,
    OnGatewayInit,
    SubscribeMessage,
    WebSocketGateway,
    WebSocketServer,
    WsResponse,
  } from '@nestjs/websockets';
  // import { from, Observable } from 'rxjs';
  // import { map } from 'rxjs/operators';
  import { WebSocketServer as WsServer, Server } from 'ws';
  
@WebSocketGateway()
export class EventsGateway implements  OnGatewayConnection {
    @WebSocketServer()
    server!: Server;
    async handleConnection(socket: WebSocket) {
        console.log('socket.OPEN', socket.OPEN);
      }
      @SubscribeMessage('events')
      handleEvent(@MessageBody() data: string): any {
        const event = 'events';
        this.server.clients.forEach((client) => {
          client.send(JSON.stringify({ event, data }));
        });
      }
  }

//Async iml
// onEvent(@MessageBody() data: unknown): Observable<WsResponse<number>> {
//     const event = 'events';
//     const response = [1, 2, 3];
  
//     return from(response).pipe(
//       map(data => ({ event, data })),
//     );
//   }