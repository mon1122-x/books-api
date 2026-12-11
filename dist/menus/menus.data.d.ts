export type MenuCategory = 'rice' | 'noodle' | 'drink' | 'dessert';
export type Menu = {
    id: number;
    name: string;
    shop: string;
    category: MenuCategory;
    price: number;
    spicyLevel: number;
};
export declare const menus: Menu[];
