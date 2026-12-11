import type { MenuCategory } from '../menus.data.js';
export declare class CreateMenuDto {
    name: string;
    shop: string;
    category: MenuCategory;
    price: number;
    spicyLevel: number;
}
