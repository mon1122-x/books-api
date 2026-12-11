import { Book } from './books.data.js';
export declare class BooksService {
    private items;
    private nextId;
    findAll(category: string | undefined, page: number, limit: number): {
        data: Book[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(keyword: string): Book[];
    findOne(id: number): Book;
    create(input: Omit<Book, 'id'>): Book;
    update(id: number, changes: Partial<Omit<Book, 'id'>>): Book;
    remove(id: number): void;
}
