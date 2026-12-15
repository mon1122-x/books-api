import { BookingsService } from './bookings.service.js';
import { type CreateBookingDto, type UpdateBookingDto, type QueryBookingsDto, type SearchBookingsDto } from './schemas/booking.schema.js';
export declare class BookingsController {
    private readonly bookingsService;
    constructor(bookingsService: BookingsService);
    private validatePayload;
    findAll(query: QueryBookingsDto): {
        data: import("./bookings.data.js").Booking[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(query: SearchBookingsDto): {
        data: import("./bookings.data.js").Booking[];
    };
    findOne(id: number): import("./bookings.data.js").Booking;
    create(dto: CreateBookingDto): import("./bookings.data.js").Booking;
    update(id: number, dto: UpdateBookingDto): import("./bookings.data.js").Booking;
    remove(id: number): void;
}
