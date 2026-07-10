import { Controller, Get } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Controller('admin')
export class AdminController {
  constructor(private prisma: PrismaService) {}

  @Get('stats')
  async getStats() {
    const usersCount = await this.prisma.user.count();
    const companiesCount = await this.prisma.company.count();
    
    return {
      users: usersCount,
      companies: companiesCount,
    };
  }
}

