import { Controller, Get } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Controller('news')
export class NewsController {
  constructor(private prisma: PrismaService) {}

  @Get()
  async getNews() {
    return this.prisma.news.findMany({
      orderBy: { createdAt: 'desc' },
      take: 10
    });
  }
}

