import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class CompaniesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.company.findMany({
      include: { owner: true, category: true }
    });
  }

  async findOne(id: string) {
    return this.prisma.company.findUnique({
      where: { id },
      include: { owner: true, category: true, products: true, reviews: { include: { user: true } } }
    });
  }

  async search(query: string) {
    return this.prisma.company.findMany({
      where: {
        OR: [
          { name: { contains: query } },
          { products: { some: { name: { contains: query } } } }
        ]
      },
      include: { category: true }
    });
  }
}
