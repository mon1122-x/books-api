import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Prisma } from '../generated/prisma/client.js';
import type { CreateBookDto, UpdateBookDto } from './schemas/book.schema.js';

@Injectable()
export class BooksService {
  constructor(private readonly prisma: PrismaService) {}

  private toResponse(book: {
    id: number;
    title: string;
    author: string;
    category: string;
    price: Prisma.Decimal | number | string;
    year: number;
    isbn: string | null;
    stock: number;
    createdAt: Date;
  }) {
    return {
      ...book,
      price: Number(book.price),
    };
  }

  private isPrismaErrorCode(error: unknown, code: string): boolean {
    return (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      (error as { code?: unknown }).code === code
    );
  }

  async findAll(category: string | undefined, page: number, limit: number) {
    const where: Prisma.BookWhereInput = category ? { category } : {};
    const skip = (page - 1) * limit;

    const [rows, total] = await Promise.all([
      this.prisma.book.findMany({
        where,
        orderBy: { id: 'asc' },
        skip,
        take: limit,
      }),
      this.prisma.book.count({ where }),
    ]);

    return {
      data: rows.map((row) => this.toResponse(row)),
      meta: {
        total,
        page,
        limit,
        totalPages: Math.max(1, Math.ceil(total / limit)),
      },
    };
  }

  async search(keyword: string) {
    const rows = await this.prisma.book.findMany({
      where: {
        OR: [{ title: { contains: keyword } }, { author: { contains: keyword } }],
      },
      orderBy: { id: 'asc' },
    });

    return rows.map((row) => this.toResponse(row));
  }

  async findOne(id: number) {
    const book = await this.prisma.book.findUnique({ where: { id } });
    if (!book) {
      throw new NotFoundException(`ไม่พบหนังสือรหัส ${id}`);
    }
    return this.toResponse(book);
  }

  async create(dto: CreateBookDto) {
    try {
      const created = await this.prisma.book.create({
        data: {
          title: dto.title,
          author: dto.author,
          category: dto.category,
          price: new Prisma.Decimal(dto.price),
          year: dto.year,
          isbn: dto.isbn ?? null,
          stock: dto.stock ?? 0,
        },
      });
      return this.toResponse(created);
    } catch (error) {
      if (this.isPrismaErrorCode(error, 'P2002')) {
        throw new ConflictException('ISBN นี้มีอยู่ในระบบแล้ว');
      }
      throw error;
    }
  }

  async update(id: number, dto: UpdateBookDto) {
    const data: Prisma.BookUpdateInput = {};

    if (dto.title !== undefined) data.title = dto.title;
    if (dto.author !== undefined) data.author = dto.author;
    if (dto.category !== undefined) data.category = dto.category;
    if (dto.price !== undefined) data.price = new Prisma.Decimal(dto.price);
    if (dto.year !== undefined) data.year = dto.year;
    if (dto.isbn !== undefined) data.isbn = dto.isbn;
    if (dto.stock !== undefined) data.stock = dto.stock;

    try {
      const updated = await this.prisma.book.update({
        where: { id },
        data,
      });
      return this.toResponse(updated);
    } catch (error) {
      if (this.isPrismaErrorCode(error, 'P2025')) {
        throw new NotFoundException(`ไม่พบหนังสือรหัส ${id}`);
      }
      if (this.isPrismaErrorCode(error, 'P2002')) {
        throw new ConflictException('ISBN นี้มีอยู่ในระบบแล้ว');
      }
      throw error;
    }
  }

  async remove(id: number): Promise<void> {
    try {
      await this.prisma.book.delete({ where: { id } });
    } catch (error) {
      if (this.isPrismaErrorCode(error, 'P2025')) {
        throw new NotFoundException(`ไม่พบหนังสือรหัส ${id}`);
      }
      throw error;
    }
  }
}