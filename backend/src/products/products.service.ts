import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async create(data: { name: string; description: string; price: number; companyId: string; imageUrl?: string }) {
    return this.prisma.product.create({
      data,
    });
  }
}
