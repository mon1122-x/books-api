import { MenusService } from './menus.service.js';
import { type CreateMenuDto, type UpdateMenuDto, type QueryMenusDto, type SearchMenusDto } from './schemas/menu.schema.js';
export declare class MenusController {
    private readonly menusService;
    constructor(menusService: MenusService);
    private validatePayload;
    findAll(query: QueryMenusDto): {
        data: import("./menus.data.js").Menu[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(query: SearchMenusDto): {
        data: import("./menus.data.js").Menu[];
    };
    findOne(id: number): import("./menus.data.js").Menu;
    create(dto: CreateMenuDto): import("./menus.data.js").Menu;
    update(id: number, dto: UpdateMenuDto): import("./menus.data.js").Menu;
    remove(id: number): void;
}
