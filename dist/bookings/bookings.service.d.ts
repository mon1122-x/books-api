import type { Booking } from './bookings.data.js';
export declare class BookingsService {
    private items;
    private nextId;
    findAll(room: string | undefined, date: string | undefined, page: number, limit: number): {
        data: Booking[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(keyword: string): Booking[];
    findOne(id: number): Booking;
    create(input: {
        room: string;
        bookedBy: string;
        date: string;
        startHour: number;
        hours: number;
    }): Booking;
    update(id: number, changes: {
        room?: string;
        bookedBy?: string;
        date?: string;
        startHour?: number;
        hours?: number;
    }): Booking;
    remove(id: number): void;
}
