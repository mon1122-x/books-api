import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import type {
  Menu,
  MenuCategory,
  Prisma,
} from '../generated/prisma/client.js';
import type {
  CreateMenuDto,
  QueryMenusDto,
  UpdateMenuDto,
} from './schemas/menu.schema.js';

@Injectable()
export class MenusService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: QueryMenusDto) {
    const where: Prisma.MenuWhereInput = {
      ...(query.category ? { category: query.category as MenuCategory } : {}),
      ...(query.shop ? { shop: { contains: query.shop } } : {}),
      ...(query.maxPrice !== undefined
        ? { price: { lte: query.maxPrice } }
        : {}),
    };

    const skip = (query.page - 1) * query.limit;
    const [rows, total] = await Promise.all([
      this.prisma.menu.findMany({
        where,
        skip,
        take: query.limit,
        orderBy: { id: 'asc' },
      }),
      this.prisma.menu.count({ where }),
    ]);

    return {
      data: rows.map((row) => this.toResponse(row)),
      meta: {
        page: query.page,
        limit: query.limit,
        total,
        totalPages: Math.ceil(total / query.limit),
      },
    };
  }

  async search(keyword: string) {
    const rows = await this.prisma.menu.findMany({
      where: {
        OR: [{ name: { contains: keyword } }, { shop: { contains: keyword } }],
      },
      orderBy: { id: 'asc' },
    });

    return rows.map((row) => this.toResponse(row));
  }

  async findOne(id: number) {
    const menu = await this.prisma.menu.findUnique({ where: { id } });
    if (!menu) {
      throw new NotFoundException(`ไม่พบรายการอาหารรหัส ${id}`);
    }
    return this.toResponse(menu);
  }

  async create(dto: CreateMenuDto) {
    const data: Prisma.MenuCreateInput = {
      name: dto.name,
      ...(dto.sku !== undefined ? { sku: dto.sku } : {}),
      shop: dto.shop,
      category: dto.category as MenuCategory,
      price: dto.price,
      spicyLevel: dto.spicyLevel,
    };

    try {
      const created = await this.prisma.menu.create({ data });
      return this.toResponse(created);
    } catch (error) {
      this.handlePrismaError(error, undefined, dto.sku);
    }
  }

  async update(id: number, dto: UpdateMenuDto) {
    const existing = await this.prisma.menu.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`ไม่พบรายการอาหารรหัส ${id}`);
    }

    const nextCategory = dto.category ?? existing.category;
    const nextSpicy = dto.spicyLevel ?? existing.spicyLevel;

    if (
      (nextCategory === 'drink' || nextCategory === 'dessert') &&
      nextSpicy !== 0
    ) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors: [
          {
            field: 'spicyLevel',
            message:
              'category เป็น drink หรือ dessert ต้องมี spicyLevel เป็น 0 เท่านั้น',
          },
        ],
      });
    }

    const data: Prisma.MenuUpdateInput = {
      ...(dto.name !== undefined ? { name: dto.name } : {}),
      ...(dto.sku !== undefined ? { sku: dto.sku } : {}),
      ...(dto.shop !== undefined ? { shop: dto.shop } : {}),
      ...(dto.category !== undefined
        ? { category: dto.category as MenuCategory }
        : {}),
      ...(dto.price !== undefined ? { price: dto.price } : {}),
      ...(dto.spicyLevel !== undefined ? { spicyLevel: dto.spicyLevel } : {}),
    };

    try {
      const updated = await this.prisma.menu.update({
        where: { id },
        data,
      });
      return this.toResponse(updated);
    } catch (error) {
      this.handlePrismaError(error, id, dto.sku);
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await this.prisma.menu.delete({ where: { id } });
    } catch (error) {
      this.handlePrismaError(error, id);
    }
  }

  private toResponse(menu: Menu) {
    return {
      ...menu,
      price: menu.price.toNumber(),
    };
  }

  private handlePrismaError(
    error: unknown,
    id?: number,
    sku?: string,
  ): never {
    const code =
      typeof error === 'object' && error !== null && 'code' in error
        ? String((error as { code?: unknown }).code)
        : undefined;

    if (code === 'P2002') {
      throw new ConflictException({
        statusCode: 409,
        message: 'ข้อมูลซ้ำกับรายการที่มีอยู่แล้ว',
        errors: [
          {
            field: 'sku',
            message: sku
              ? `SKU "${sku}" ถูกใช้ไปแล้ว`
              : 'SKU นี้ถูกใช้ไปแล้ว',
          },
        ],
      });
    }

    if (code === 'P2025') {
      throw new NotFoundException(
        id !== undefined
          ? `ไม่พบรายการอาหารรหัส ${id}`
          : 'ไม่พบรายการอาหารที่ต้องการ',
      );
    }

    if (code === 'P2000') {
      throw new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors: [
          {
            field: 'body',
            message: 'ข้อความยาวเกินขนาดที่ฐานข้อมูลรับได้',
          },
        ],
      });
    }

    if (code === 'P2003') {
      throw new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลไม่สอดคล้องกับโครงสร้างฐานข้อมูล',
        errors: [
          {
            field: 'body',
            message: 'อ้างอิงข้อมูลไม่ถูกต้อง',
          },
        ],
      });
    }

    throw new InternalServerErrorException(
      'เกิดข้อผิดพลาดในการทำงานกับฐานข้อมูล',
    );
  }
}