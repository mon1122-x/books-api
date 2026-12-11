var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { menus } from './menus.data.js';
let MenusService = class MenusService {
    items = [...menus];
    nextId = 11;
    findAll(shop, maxPrice, page, limit) {
        const filtered = this.items.filter((item) => {
            if (shop && item.shop.toLowerCase() !== shop.toLowerCase())
                return false;
            if (maxPrice !== undefined && item.price > maxPrice)
                return false;
            return true;
        });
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
        return this.items.filter((item) => item.name.toLowerCase().includes(k) ||
            item.shop.toLowerCase().includes(k));
    }
    findOne(id) {
        const item = this.items.find((menu) => menu.id === id);
        if (!item) {
            throw new NotFoundException(`ไม่พบรายการอาหารรหัส ${id}`);
        }
        return item;
    }
    create(input) {
        const item = { id: this.nextId++, ...input };
        this.items.push(item);
        return item;
    }
    update(id, changes) {
        const item = this.findOne(id);
        Object.assign(item, changes);
        return item;
    }
    remove(id) {
        const item = this.findOne(id);
        this.items.splice(this.items.indexOf(item), 1);
    }
};
MenusService = __decorate([
    Injectable()
], MenusService);
export { MenusService };
//# sourceMappingURL=menus.service.js.map