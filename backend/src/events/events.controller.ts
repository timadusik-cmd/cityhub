import { Controller, Get } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Controller('events')
export class EventsController {
  constructor(private prisma: PrismaService) {}

  @Get()
  async getEvents() {
    return this.prisma.event.findMany({
      orderBy: { date: 'asc' },
      take: 10
    });
  }
}

