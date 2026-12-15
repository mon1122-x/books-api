import { BooksService } from './books.service.js';
import { type CreateBookDto, type UpdateBookDto, type QueryBooksDto, type SearchBooksDto } from './schemas/book.schema.js';
export declare class BooksController {
    private readonly booksService;
    constructor(booksService: BooksService);
    findAll(query: QueryBooksDto): {
        data: import("./books.data.js").Book[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(query: SearchBooksDto): {
        data: import("./books.data.js").Book[];
    };
    findOne(id: number): import("./books.data.js").Book;
    create(dto: CreateBookDto): import("./books.data.js").Book;
    update(id: number, dto: UpdateBookDto): import("./books.data.js").Book;
    remove(id: number): void;
}
