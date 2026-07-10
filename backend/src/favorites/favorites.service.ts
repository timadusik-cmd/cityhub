import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class FavoritesService {
  constructor(private prisma: PrismaService) {}

  async toggleFavorite(userId: string, companyId: string) {
    const existing = await this.prisma.favorite.findUnique({
      where: {
        userId_companyId: { userId, companyId }
      }
    });

    if (existing) {
      await this.prisma.favorite.delete({ where: { id: existing.id } });
      return { status: 'removed' };
    } else {
      await this.prisma.favorite.create({
        data: { userId, companyId }
      });
      return { status: 'added' };
    }
  }

  async findByUser(userId: string) {
    return this.prisma.favorite.findMany({
      where: { userId },
      include: { company: true }
    });
  }
}
