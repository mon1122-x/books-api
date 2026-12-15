import { z } from 'zod';
export declare const EquipmentTypeSchema: z.ZodEnum<{
    camera: "camera";
    laptop: "laptop";
    sensor: "sensor";
    projector: "projector";
}>;
export declare const EquipmentStatusSchema: z.ZodEnum<{
    available: "available";
    borrowed: "borrowed";
    repair: "repair";
}>;
export declare const CreateEquipmentSchema: z.ZodObject<{
    name: z.ZodString;
    type: z.ZodEnum<{
        camera: "camera";
        laptop: "laptop";
        sensor: "sensor";
        projector: "projector";
    }>;
    status: z.ZodEnum<{
        available: "available";
        borrowed: "borrowed";
        repair: "repair";
    }>;
    pricePerDay: z.ZodNumber;
    year: z.ZodNumber;
}, z.core.$strip>;
export declare const UpdateEquipmentSchema: z.ZodObject<{
    name: z.ZodOptional<z.ZodString>;
    type: z.ZodOptional<z.ZodEnum<{
        camera: "camera";
        laptop: "laptop";
        sensor: "sensor";
        projector: "projector";
    }>>;
    status: z.ZodOptional<z.ZodEnum<{
        available: "available";
        borrowed: "borrowed";
        repair: "repair";
    }>>;
    pricePerDay: z.ZodOptional<z.ZodNumber>;
    year: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>;
export declare const QueryEquipmentsSchema: z.ZodObject<{
    type: z.ZodOptional<z.ZodEnum<{
        camera: "camera";
        laptop: "laptop";
        sensor: "sensor";
        projector: "projector";
    }>>;
    status: z.ZodOptional<z.ZodEnum<{
        available: "available";
        borrowed: "borrowed";
        repair: "repair";
    }>>;
    page: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
export declare const SearchEquipmentsSchema: z.ZodObject<{
    q: z.ZodString;
}, z.core.$strip>;
export type CreateEquipmentDto = z.infer<typeof CreateEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof UpdateEquipmentSchema>;
export type QueryEquipmentsDto = z.infer<typeof QueryEquipmentsSchema>;
export type SearchEquipmentsDto = z.infer<typeof SearchEquipmentsSchema>;
