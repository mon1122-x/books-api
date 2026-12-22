var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ConflictException, Injectable, NotFoundException, } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { Prisma } from '../generated/prisma/client.js';
let BooksService = class BooksService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    toResponse(book) {
        return {
            ...book,
            price: Number(book.price),
        };
    }
    isPrismaErrorCode(error, code) {
        return (typeof error === 'object' &&
            error !== null &&
            'code' in error &&
            error.code === code);
    }
    async findAll(category, page, limit) {
        const where = category ? { category } : {};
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
    async search(keyword) {
        const rows = await this.prisma.book.findMany({
            where: {
                OR: [{ title: { contains: keyword } }, { author: { contains: keyword } }],
            },
            orderBy: { id: 'asc' },
        });
        return rows.map((row) => this.toResponse(row));
    }
    async findOne(id) {
        const book = await this.prisma.book.findUnique({ where: { id } });
        if (!book) {
            throw new NotFoundException(`ไม่พบหนังสือรหัส ${id}`);
        }
        return this.toResponse(book);
    }
    async create(dto) {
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
        }
        catch (error) {
            if (this.isPrismaErrorCode(error, 'P2002')) {
                throw new ConflictException('ISBN นี้มีอยู่ในระบบแล้ว');
            }
            throw error;
        }
    }
    async update(id, dto) {
        const data = {};
        if (dto.title !== undefined)
            data.title = dto.title;
        if (dto.author !== undefined)
            data.author = dto.author;
        if (dto.category !== undefined)
            data.category = dto.category;
        if (dto.price !== undefined)
            data.price = new Prisma.Decimal(dto.price);
        if (dto.year !== undefined)
            data.year = dto.year;
        if (dto.isbn !== undefined)
            data.isbn = dto.isbn;
        if (dto.stock !== undefined)
            data.stock = dto.stock;
        try {
            const updated = await this.prisma.book.update({
                where: { id },
                data,
            });
            return this.toResponse(updated);
        }
        catch (error) {
            if (this.isPrismaErrorCode(error, 'P2025')) {
                throw new NotFoundException(`ไม่พบหนังสือรหัส ${id}`);
            }
            if (this.isPrismaErrorCode(error, 'P2002')) {
                throw new ConflictException('ISBN นี้มีอยู่ในระบบแล้ว');
            }
            throw error;
        }
    }
    async remove(id) {
        try {
            await this.prisma.book.delete({ where: { id } });
        }
        catch (error) {
            if (this.isPrismaErrorCode(error, 'P2025')) {
                throw new NotFoundException(`ไม่พบหนังสือรหัส ${id}`);
            }
            throw error;
        }
    }
};
BooksService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], BooksService);
export { BooksService };
//# sourceMappingURL=books.service.js.map