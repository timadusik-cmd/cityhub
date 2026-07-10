import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class ReviewsService {
  constructor(private prisma: PrismaService) {}

  async create(data: { rating: number; text: string; companyId: string; userId: string }) {
    return this.prisma.review.create({
      data,
      include: { user: true }
    });
  }
}
