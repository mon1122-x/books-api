var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { BadRequestException, Body, Controller, Delete, Get, HttpCode, Param, ParseIntPipe, Patch, Post, Query, } from '@nestjs/common';
import { BookingsService } from './bookings.service.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import { CreateBookingSchema, UpdateBookingSchema, QueryBookingsSchema, SearchBookingsSchema, } from './schemas/booking.schema.js';
const ALLOWED_ROOMS = ['R301', 'R302', 'R401', 'R402'];
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
function isValidDateString(value) {
    if (!DATE_REGEX.test(value))
        return false;
    const [yearStr, monthStr, dayStr] = value.split('-');
    const year = Number(yearStr);
    const month = Number(monthStr);
    const day = Number(dayStr);
    const dateObj = new Date(Date.UTC(year, month - 1, day));
    return (dateObj.getUTCFullYear() === year &&
        dateObj.getUTCMonth() === month - 1 &&
        dateObj.getUTCDate() === day);
}
let BookingsController = class BookingsController {
    bookingsService;
    constructor(bookingsService) {
        this.bookingsService = bookingsService;
    }
    validatePayload(payload) {
        if (payload.room !== undefined && !ALLOWED_ROOMS.includes(payload.room)) {
            throw new BadRequestException('room ต้องเป็น R301, R302, R401 หรือ R402');
        }
        if (payload.bookedBy !== undefined) {
            if (typeof payload.bookedBy !== 'string' ||
                payload.bookedBy.length < 1 ||
                payload.bookedBy.length > 80) {
                throw new BadRequestException('bookedBy ต้องเป็นข้อความความยาว 1 ถึง 80 อักขระ');
            }
        }
        if (payload.date !== undefined) {
            if (typeof payload.date !== 'string' ||
                !isValidDateString(payload.date)) {
                throw new BadRequestException('date ต้องเป็นข้อความรูปแบบ YYYY-MM-DD');
            }
        }
        if (payload.startHour !== undefined) {
            if (!Number.isInteger(payload.startHour) ||
                payload.startHour < 8 ||
                payload.startHour > 18) {
                throw new BadRequestException('startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18');
            }
        }
        if (payload.hours !== undefined) {
            if (!Number.isInteger(payload.hours) ||
                payload.hours < 1 ||
                payload.hours > 4) {
                throw new BadRequestException('hours ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 4');
            }
        }
    }
    findAll(query) {
        return this.bookingsService.findAll(query.room, query.date, query.page, query.limit);
    }
    search(query) {
        return { data: this.bookingsService.search(query.q) };
    }
    findOne(id) {
        return this.bookingsService.findOne(id);
    }
    create(dto) {
        return this.bookingsService.create({
            ...dto,
            room: dto.room,
        });
    }
    update(id, dto) {
        return this.bookingsService.update(id, {
            ...dto,
            room: dto.room,
        });
    }
    remove(id) {
        this.bookingsService.remove(id);
    }
};
__decorate([
    Get(),
    __param(0, Query(new ZodValidationPipe(QueryBookingsSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], BookingsController.prototype, "findAll", null);
__decorate([
    Get('search'),
    __param(0, Query(new ZodValidationPipe(SearchBookingsSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], BookingsController.prototype, "search", null);
__decorate([
    Get(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], BookingsController.prototype, "findOne", null);
__decorate([
    Post(),
    __param(0, Body(new ZodValidationPipe(CreateBookingSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], BookingsController.prototype, "create", null);
__decorate([
    Patch(':id'),
    __param(0, Param('id', ParseIntPipe)),
    __param(1, Body(new ZodValidationPipe(UpdateBookingSchema))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], BookingsController.prototype, "update", null);
__decorate([
    Delete(':id'),
    HttpCode(204),
    __param(0, Param('id', ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], BookingsController.prototype, "remove", null);
BookingsController = __decorate([
    Controller({ path: 'bookings', version: '1' }),
    __metadata("design:paramtypes", [BookingsService])
], BookingsController);
export { BookingsController };
//# sourceMappingURL=bookings.controller.js.map