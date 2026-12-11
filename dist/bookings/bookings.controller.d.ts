import { BookingsService } from './bookings.service.js';
import type { CreateBookingDto } from './dto/create-booking.dto.js';
import type { UpdateBookingDto } from './dto/update-booking.dto.js';
export declare class BookingsController {
    private readonly bookingsService;
    constructor(bookingsService: BookingsService);
    private validatePayload;
    findAll(room?: string, date?: string, page?: string, limit?: string): {
        data: import("./bookings.data.js").Booking[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(q?: string): {
        data: import("./bookings.data.js").Booking[];
    };
    findOne(id: number): import("./bookings.data.js").Booking;
    create(dto: CreateBookingDto): import("./bookings.data.js").Booking;
    update(id: number, dto: UpdateBookingDto): import("./bookings.data.js").Booking;
    remove(id: number): void;
}
