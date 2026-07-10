import { Module } from '@nestjs/common';
import { NewsController } from './news.controller';
import { PrismaService } from '../prisma.service';

@Module({
  controllers: [NewsController],
  providers: [PrismaService]
})
export class NewsModule {}
