import { z } from 'zod';
export declare const BookingRoomSchema: z.ZodEnum<{
    R301: "R301";
    R302: "R302";
    R401: "R401";
    R402: "R402";
}>;
export declare const BookingDateSchema: z.ZodString;
export declare const CreateBookingSchema: z.ZodObject<{
    room: z.ZodEnum<{
        R301: "R301";
        R302: "R302";
        R401: "R401";
        R402: "R402";
    }>;
    bookedBy: z.ZodString;
    date: z.ZodString;
    startHour: z.ZodNumber;
    hours: z.ZodNumber;
}, z.core.$strip>;
export declare const UpdateBookingSchema: z.ZodObject<{
    room: z.ZodOptional<z.ZodEnum<{
        R301: "R301";
        R302: "R302";
        R401: "R401";
        R402: "R402";
    }>>;
    bookedBy: z.ZodOptional<z.ZodString>;
    date: z.ZodOptional<z.ZodString>;
    startHour: z.ZodOptional<z.ZodNumber>;
    hours: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>;
export declare const QueryBookingsSchema: z.ZodObject<{
    room: z.ZodOptional<z.ZodEnum<{
        R301: "R301";
        R302: "R302";
        R401: "R401";
        R402: "R402";
    }>>;
    date: z.ZodOptional<z.ZodString>;
    page: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
    limit: z.ZodDefault<z.ZodCoercedNumber<unknown>>;
}, z.core.$strip>;
export declare const SearchBookingsSchema: z.ZodObject<{
    q: z.ZodString;
}, z.core.$strip>;
export type CreateBookingDto = z.infer<typeof CreateBookingSchema>;
export type UpdateBookingDto = z.infer<typeof UpdateBookingSchema>;
export type QueryBookingsDto = z.infer<typeof QueryBookingsSchema>;
export type SearchBookingsDto = z.infer<typeof SearchBookingsSchema>;
