import { BooksService } from './books.service.js';
import { CreateBookDto } from './dto/create-book.dto.js';
import { UpdateBookDto } from './dto/update-book.dto.js';
export declare class BooksController {
    private readonly booksService;
    constructor(booksService: BooksService);
    findAll(category?: string, page?: string, limit?: string): {
        data: import("./books.data.js").Book[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(q?: string): {
        data: import("./books.data.js").Book[];
    };
    findOne(id: number): import("./books.data.js").Book;
    create(dto: CreateBookDto): import("./books.data.js").Book;
    update(id: number, dto: UpdateBookDto): import("./books.data.js").Book;
    remove(id: number): void;
}
