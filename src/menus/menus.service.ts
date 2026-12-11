import { Injectable, NotFoundException } from '@nestjs/common';
import type { Menu } from './menus.data.js';
import { menus } from './menus.data.js';

@Injectable()
export class MenusService {
  private items: Menu[] = [...menus];
  private nextId = 11;

  findAll(
    shop: string | undefined,
    maxPrice: number | undefined,
    page: number,
    limit: number,
  ) {
    const filtered = this.items.filter((item) => {
      if (shop && item.shop.toLowerCase() !== shop.toLowerCase()) return false;
      if (maxPrice !== undefined && item.price > maxPrice) return false;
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

  search(keyword: string) {
    const k = keyword.toLowerCase();
    return this.items.filter(
      (item) =>
        item.name.toLowerCase().includes(k) ||
        item.shop.toLowerCase().includes(k),
    );
  }

  findOne(id: number): Menu {
    const item = this.items.find((menu) => menu.id === id);
    if (!item) {
      throw new NotFoundException(`ไม่พบรายการอาหารรหัส ${id}`);
    }
    return item;
  }

  create(input: Omit<Menu, 'id'>): Menu {
    const item: Menu = { id: this.nextId++, ...input };
    this.items.push(item);
    return item;
  }

  update(id: number, changes: Partial<Omit<Menu, 'id'>>): Menu {
    const item = this.findOne(id);
    Object.assign(item, changes);
    return item;
  }

  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}