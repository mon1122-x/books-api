import { z } from 'zod';
export declare const MenuCategorySchema: z.ZodEnum<{
    rice: "rice";
    noodle: "noodle";
    drink: "drink";
    dessert: "dessert";
}>;
export declare const CreateMenuSchema: z.ZodObject<{
    name: z.ZodString;
    shop: z.ZodString;
    category: z.ZodEnum<{
        rice: "rice";
        noodle: "noodle";
        drink: "drink";
        dessert: "dessert";
    }>;
    price: z.ZodNumber;
    spicyLevel: z.ZodNumber;
}, z.core.$strip>;
export declare const UpdateMenuSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    shop: z.ZodOptional<z.ZodString>;
    category: z.ZodOptional<z.ZodEnum<{
        rice: "rice";
        noodle: "noodle";
        drink: "drink";
        dessert: "dessert";
    }>>;
    price: z.ZodOptional<z.ZodNumber>;
    spicyLevel: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>;
export declare const QueryMenusSchema: z.ZodObject<{
    shop: z.ZodOptional<z.ZodString>;
    maxPrice: z.ZodPreprocess<z.ZodOptional<z.ZodCoercedNumber<unknown>>, unknown>;
    page: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
export declare const SearchMenusSchema: z.ZodObject<{
    q: z.ZodString;
}, z.core.$strip>;
export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;
export type QueryMenusDto = z.infer<typeof QueryMenusSchema>;
export type SearchMenusDto = z.infer<typeof SearchMenusSchema>;
