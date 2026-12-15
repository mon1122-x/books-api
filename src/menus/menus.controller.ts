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
import type { MenuCategory } from './menus.data.js';
import { MenusService } from './menus.service.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import {
  CreateMenuSchema,
  UpdateMenuSchema,
  QueryMenusSchema,
  SearchMenusSchema,
  type CreateMenuDto,
  type UpdateMenuDto,
  type QueryMenusDto,
  type SearchMenusDto,
} from './schemas/menu.schema.js';

const ALLOWED_CATEGORIES: string[] = ['rice', 'noodle', 'drink', 'dessert'];

@Controller({ path: 'menus', version: '1' })
export class MenusController {
  constructor(private readonly menusService: MenusService) {}

  // เก็บ validatePayload เดิมไว้พ่วงกับงานเก่า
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
        throw new BadRequestException(
          'name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ',
        );
      }
    }

    if (payload.shop !== undefined) {
      if (
        typeof payload.shop !== 'string' ||
        payload.shop.length < 1 ||
        payload.shop.length > 60
      ) {
        throw new BadRequestException(
          'shop ต้องเป็นข้อความความยาว 1 ถึง 60 อักขระ',
        );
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
        throw new BadRequestException(
          'spicyLevel ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5',
        );
      }
    }
  }

  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryMenusSchema))
    query: QueryMenusDto,
  ) {
    return this.menusService.findAll(
      query.shop,
      query.maxPrice,
      query.page,
      query.limit,
    );
  }

  @Get('search')
  search(
    @Query(new ZodValidationPipe(SearchMenusSchema))
    query: SearchMenusDto,
  ) {
    return { data: this.menusService.search(query.q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.menusService.findOne(id);
  }

  @Post()
  create(
    @Body(new ZodValidationPipe(CreateMenuSchema)) dto: CreateMenuDto,
  ) {
    return this.menusService.create({
      ...dto,
      category: dto.category as MenuCategory,
    });
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateMenuSchema)) dto: UpdateMenuDto,
  ) {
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