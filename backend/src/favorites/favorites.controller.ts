import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { FavoritesService } from './favorites.service';

@Controller('favorites')
export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}

  @Post()
  toggle(@Body() data: { userId: string; companyId: string }) {
    return this.favoritesService.toggleFavorite(data.userId, data.companyId);
  }

  @Get(':userId')
  findByUser(@Param('userId') userId: string) {
    return this.favoritesService.findByUser(userId);
  }
}
