import { Controller, Get } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Controller('banners')
export class BannersController {
  constructor(private prisma: PrismaService) {}

  @Get()
  async getBanners() {
    return this.prisma.banner.findMany({
      where: { status: 'ACTIVE' },
      orderBy: { createdAt: 'desc' }
    });
  }
}

