import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Controller('chats')
export class ChatsController {
  constructor(private prisma: PrismaService) {}

  @Post()
  async createOrGetChat(@Body() data: { userId: string, companyId: string }) {
    let chat = await this.prisma.chat.findUnique({
      where: {
        userId_companyId: {
          userId: data.userId,
          companyId: data.companyId
        }
      },
      include: {
        user: true,
        company: true
      }
    });

    if (!chat) {
      chat = await this.prisma.chat.create({
        data: {
          userId: data.userId,
          companyId: data.companyId
        },
        include: {
          user: true,
          company: true
        }
      });
    }
    return chat;
  }

  @Get('user/:userId')
  async getUserChats(@Param('userId') userId: string) {
    return this.prisma.chat.findMany({
      where: { userId },
      include: {
        company: true,
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 1
        }
      },
      orderBy: { updatedAt: 'desc' }
    });
  }

  @Get('company/:companyId')
  async getCompanyChats(@Param('companyId') companyId: string) {
    return this.prisma.chat.findMany({
      where: { companyId },
      include: {
        user: true,
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 1
        }
      },
      orderBy: { updatedAt: 'desc' }
    });
  }

  @Get(':chatId/messages')
  async getChatMessages(@Param('chatId') chatId: string) {
    return this.prisma.message.findMany({
      where: { chatId },
      orderBy: { createdAt: 'asc' },
      include: {
        sender: true
      }
    });
  }
}
