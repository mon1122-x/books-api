import type { Menu } from './menus.data.js';
export declare class MenusService {
    private items;
    private nextId;
    findAll(shop: string | undefined, maxPrice: number | undefined, page: number, limit: number): {
        data: Menu[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(keyword: string): Menu[];
    findOne(id: number): Menu;
    create(input: Omit<Menu, 'id'>): Menu;
    update(id: number, changes: Partial<Omit<Menu, 'id'>>): Menu;
    remove(id: number): void;
}
