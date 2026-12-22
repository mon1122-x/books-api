import { PrismaService } from '../prisma/prisma.service.js';
import type { CreateBookDto, UpdateBookDto } from './schemas/book.schema.js';
export declare class BooksService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private toResponse;
    private isPrismaErrorCode;
    findAll(category: string | undefined, page: number, limit: number): Promise<{
        data: {
            price: number;
            id: number;
            title: string;
            author: string;
            category: string;
            year: number;
            isbn: string | null;
            stock: number;
            createdAt: Date;
        }[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    search(keyword: string): Promise<{
        price: number;
        id: number;
        title: string;
        author: string;
        category: string;
        year: number;
        isbn: string | null;
        stock: number;
        createdAt: Date;
    }[]>;
    findOne(id: number): Promise<{
        price: number;
        id: number;
        title: string;
        author: string;
        category: string;
        year: number;
        isbn: string | null;
        stock: number;
        createdAt: Date;
    }>;
    create(dto: CreateBookDto): Promise<{
        price: number;
        id: number;
        title: string;
        author: string;
        category: string;
        year: number;
        isbn: string | null;
        stock: number;
        createdAt: Date;
    }>;
    update(id: number, dto: UpdateBookDto): Promise<{
        price: number;
        id: number;
        title: string;
        author: string;
        category: string;
        year: number;
        isbn: string | null;
        stock: number;
        createdAt: Date;
    }>;
    remove(id: number): Promise<void>;
}
