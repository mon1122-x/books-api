import type { CreateMenuDto } from './dto/create-menu.dto.js';
import type { UpdateMenuDto } from './dto/update-menu.dto.js';
import { MenusService } from './menus.service.js';
export declare class MenusController {
    private readonly menusService;
    constructor(menusService: MenusService);
    private validatePayload;
    findAll(shop?: string, maxPrice?: string, page?: string, limit?: string): {
        data: import("./menus.data.js").Menu[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(q?: string): {
        data: import("./menus.data.js").Menu[];
    };
    findOne(id: number): import("./menus.data.js").Menu;
    create(dto: CreateMenuDto): import("./menus.data.js").Menu;
    update(id: number, dto: UpdateMenuDto): import("./menus.data.js").Menu;
    remove(id: number): void;
}
