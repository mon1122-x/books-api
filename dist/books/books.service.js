var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { books } from './books.data.js';
let BooksService = class BooksService {
    items = [...books];
    nextId = 11;
    findAll(category, page, limit) {
        const filtered = category
            ? this.items.filter((b) => b.category === category)
            : this.items;
        const start = (page - 1) * limit;
        return {
            data: filtered.slice(start, start + limit),
            meta: {
                page,
                limit,
                total: filtered.length,
                totalPages: Math.ceil(filtered.length / limit),
            },
        };
    }
    search(keyword) {
        const k = keyword.toLowerCase();
        return this.items.filter((b) => {
            const text = `${b.title} ${b.author}`.toLowerCase();
            return text.includes(k);
        });
    }
    findOne(id) {
        const book = this.items.find((b) => b.id === id);
        if (!book) {
            throw new NotFoundException(`ไม่พบหนังสือรหัส ${id}`);
        }
        return book;
    }
    create(input) {
        const book = { id: this.nextId++, ...input };
        this.items.push(book);
        return book;
    }
    update(id, changes) {
        const book = this.findOne(id);
        Object.assign(book, changes);
        return book;
    }
    remove(id) {
        const book = this.findOne(id);
        this.items.splice(this.items.indexOf(book), 1);
    }
};
BooksService = __decorate([
    Injectable()
], BooksService);
export { BooksService };
//# sourceMappingURL=books.service.js.map