import { Module } from '@nestjs/common';
import { ChatsController } from './chats.controller';
import { ChatGateway } from './chat/chat.gateway';
import { PrismaService } from '../prisma.service';

@Module({
  controllers: [ChatsController],
  providers: [ChatGateway, PrismaService]
})
export class ChatsModule {}
