import { SubscribeMessage, WebSocketGateway, WebSocketServer, OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { PrismaService } from '../../prisma.service';

@WebSocketGateway({ cors: { origin: '*' } })
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(private prisma: PrismaService) {}

  handleConnection(client: Socket) {
    console.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('joinChat')
  handleJoinChat(client: Socket, payload: { chatId: string }) {
    client.join(payload.chatId);
    console.log(`Client ${client.id} joined chat ${payload.chatId}`);
  }

  @SubscribeMessage('sendMessage')
  async handleSendMessage(client: Socket, payload: { chatId: string, senderId: string, text: string }) {
    // Save to DB
    const message = await this.prisma.message.create({
      data: {
        chatId: payload.chatId,
        senderId: payload.senderId,
        text: payload.text
      },
      include: {
        sender: true
      }
    });

    // Update chat updatedAt
    await this.prisma.chat.update({
      where: { id: payload.chatId },
      data: { updatedAt: new Date() }
    });

    // Broadcast to everyone in the room
    this.server.to(payload.chatId).emit('newMessage', message);
  }
}
