import { BooksService } from './books.service.js';
import { type CreateBookDto, type UpdateBookDto, type QueryBooksDto, type SearchBooksDto } from './schemas/book.schema.js';
export declare class BooksController {
    private readonly booksService;
    constructor(booksService: BooksService);
    findAll(query: QueryBooksDto): Promise<{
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
    search(query: SearchBooksDto): Promise<{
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
    }>;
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
