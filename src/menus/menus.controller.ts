import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import type { CreateMenuDto } from './dto/create-menu.dto.js';
import type { UpdateMenuDto } from './dto/update-menu.dto.js';
import type { MenuCategory } from './menus.data.js';
import { MenusService } from './menus.service.js';

const MAX_LIMIT = 50;
const ALLOWED_CATEGORIES: string[] = ['rice', 'noodle', 'drink', 'dessert'];

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  private validatePayload(payload: {
    name?: string;
    shop?: string;
    category?: string;
    price?: number;
    spicyLevel?: number;
  }) {
    if (payload.name !== undefined) {
      if (
        typeof payload.name !== 'string' ||
        payload.name.length < 1 ||
        payload.name.length > 120
      ) {
        throw new BadRequestException('name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ');
      }
    }

    if (payload.shop !== undefined) {
      if (
        typeof payload.shop !== 'string' ||
        payload.shop.length < 1 ||
        payload.shop.length > 60
      ) {
        throw new BadRequestException('shop ต้องเป็นข้อความความยาว 1 ถึง 60 อักขระ');
      }
    }

    if (
      payload.category !== undefined &&
      !ALLOWED_CATEGORIES.includes(payload.category)
    ) {
      throw new BadRequestException(
        'category ต้องเป็น rice, noodle, drink หรือ dessert',
      );
    }

    if (payload.price !== undefined) {
      if (
        !Number.isInteger(payload.price) ||
        payload.price < 10 ||
        payload.price > 500
      ) {
        throw new BadRequestException('price ต้องเป็นจำนวนเต็มตั้งแต่ 10 ถึง 500');
      }
    }

    if (payload.spicyLevel !== undefined) {
      if (
        !Number.isInteger(payload.spicyLevel) ||
        payload.spicyLevel < 0 ||
        payload.spicyLevel > 5
      ) {
        throw new BadRequestException('spicyLevel ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5');
      }
    }
  }

  @Get()
  findAll(
    @Query('shop') shop?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    let parsedMaxPrice: number | undefined;
    if (maxPrice !== undefined) {
      if (!/^-?\d+$/.test(maxPrice.trim())) {
        throw new BadRequestException('maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
      }
      parsedMaxPrice = Number(maxPrice);
      if (!Number.isInteger(parsedMaxPrice) || parsedMaxPrice < 0) {
        throw new BadRequestException('maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
      }
    }

    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }

    if (
      !Number.isInteger(limitNumber) ||
      limitNumber < 1 ||
      limitNumber > MAX_LIMIT
    ) {
      throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
    }

    return this.menusService.findAll(shop, parsedMaxPrice, pageNumber, limitNumber);
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.menusService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateMenuDto) {
    this.validatePayload(dto);
    return this.menusService.create({
      ...dto,
      category: dto.category as MenuCategory,
    });
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateMenuDto,
  ) {
    this.validatePayload(dto);
    return this.menusService.update(id, {
      ...dto,
      category: dto.category as MenuCategory | undefined,
    });
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.menusService.remove(id);
  }
}