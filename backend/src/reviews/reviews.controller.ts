import { Controller, Post, Body } from '@nestjs/common';
import { ReviewsService } from './reviews.service';

@Controller('reviews')
export class ReviewsController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Post()
  create(@Body() createReviewDto: { rating: number; text: string; companyId: string; userId: string }) {
    return this.reviewsService.create({
      ...createReviewDto,
      rating: Number(createReviewDto.rating)
    });
  }
}
