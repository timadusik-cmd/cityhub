import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.user.findMany({
      include: { companies: true }
    });
  }

  async findOne(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
      include: { companies: true }
    });
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: { email },
      include: { 
        companies: true,
        reviews: {
          include: { company: true },
          orderBy: { createdAt: 'desc' }
        },
        favorites: {
          include: { company: true },
          orderBy: { createdAt: 'desc' }
        }
      }
    });
  }
}
