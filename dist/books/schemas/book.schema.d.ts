import { z } from 'zod';
export declare const BookCategorySchema: z.ZodEnum<{
    hardware: "hardware";
    system: "system";
    programming: "programming";
    database: "database";
    network: "network";
    security: "security";
    ai: "ai";
}>;
export declare const CreateBookSchema: z.ZodObject<{
    title: z.ZodString;
    author: z.ZodString;
    category: z.ZodEnum<{
        hardware: "hardware";
        system: "system";
        programming: "programming";
        database: "database";
        network: "network";
        security: "security";
        ai: "ai";
    }>;
    price: z.ZodNumber;
    year: z.ZodNumber;
    isbn: z.ZodOptional<z.ZodString>;
    stock: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export declare const UpdateBookSchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    author: z.ZodOptional<z.ZodString>;
    category: z.ZodOptional<z.ZodEnum<{
        hardware: "hardware";
        system: "system";
        programming: "programming";
        database: "database";
        network: "network";
        security: "security";
        ai: "ai";
    }>>;
    price: z.ZodOptional<z.ZodNumber>;
    year: z.ZodOptional<z.ZodNumber>;
    isbn: z.ZodOptional<z.ZodOptional<z.ZodString>>;
    stock: z.ZodOptional<z.ZodOptional<z.ZodNumber>>;
}, z.core.$strict>;
export declare const QueryBooksSchema: z.ZodObject<{
    category: z.ZodOptional<z.ZodEnum<{
        hardware: "hardware";
        system: "system";
        programming: "programming";
        database: "database";
        network: "network";
        security: "security";
        ai: "ai";
    }>>;
    page: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
export declare const SearchBooksSchema: z.ZodObject<{
    q: z.ZodString;
}, z.core.$strip>;
export type CreateBookDto = z.infer<typeof CreateBookSchema>;
export type UpdateBookDto = z.infer<typeof UpdateBookSchema>;
export type QueryBooksDto = z.infer<typeof QueryBooksSchema>;
export type SearchBooksDto = z.infer<typeof SearchBooksSchema>;
