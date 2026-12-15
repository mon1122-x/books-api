import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import type { BookingRoom } from './bookings.data.js';
import { BookingsService } from './bookings.service.js';
import { ZodValidationPipe } from '../common/pipes/zod-validation.pipe.js';
import {
  CreateBookingSchema,
  UpdateBookingSchema,
  QueryBookingsSchema,
  SearchBookingsSchema,
  type CreateBookingDto,
  type UpdateBookingDto,
  type QueryBookingsDto,
  type SearchBookingsDto,
} from './schemas/booking.schema.js';

const ALLOWED_ROOMS: string[] = ['R301', 'R302', 'R401', 'R402'];
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function isValidDateString(value: string): boolean {
  if (!DATE_REGEX.test(value)) return false;
  const [yearStr, monthStr, dayStr] = value.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  const dateObj = new Date(Date.UTC(year, month - 1, day));
  return (
    dateObj.getUTCFullYear() === year &&
    dateObj.getUTCMonth() === month - 1 &&
    dateObj.getUTCDate() === day
  );
}

@Controller({ path: 'bookings', version: '1' })
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  // เก็บ validatePayload เดิมไว้พ่วงกับงานเก่า
  private validatePayload(payload: {
    room?: string;
    bookedBy?: string;
    date?: string;
    startHour?: number;
    hours?: number;
  }) {
    if (payload.room !== undefined && !ALLOWED_ROOMS.includes(payload.room)) {
      throw new BadRequestException(
        'room ต้องเป็น R301, R302, R401 หรือ R402',
      );
    }

    if (payload.bookedBy !== undefined) {
      if (
        typeof payload.bookedBy !== 'string' ||
        payload.bookedBy.length < 1 ||
        payload.bookedBy.length > 80
      ) {
        throw new BadRequestException(
          'bookedBy ต้องเป็นข้อความความยาว 1 ถึง 80 อักขระ',
        );
      }
    }

    if (payload.date !== undefined) {
      if (
        typeof payload.date !== 'string' ||
        !isValidDateString(payload.date)
      ) {
        throw new BadRequestException('date ต้องเป็นข้อความรูปแบบ YYYY-MM-DD');
      }
    }

    if (payload.startHour !== undefined) {
      if (
        !Number.isInteger(payload.startHour) ||
        payload.startHour < 8 ||
        payload.startHour > 18
      ) {
        throw new BadRequestException(
          'startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18',
        );
      }
    }

    if (payload.hours !== undefined) {
      if (
        !Number.isInteger(payload.hours) ||
        payload.hours < 1 ||
        payload.hours > 4
      ) {
        throw new BadRequestException(
          'hours ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 4',
        );
      }
    }
  }

  @Get()
  findAll(
    @Query(new ZodValidationPipe(QueryBookingsSchema))
    query: QueryBookingsDto,
  ) {
    return this.bookingsService.findAll(
      query.room,
      query.date,
      query.page,
      query.limit,
    );
  }

  @Get('search')
  search(
    @Query(new ZodValidationPipe(SearchBookingsSchema))
    query: SearchBookingsDto,
  ) {
    return { data: this.bookingsService.search(query.q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  @Post()
  create(
    @Body(new ZodValidationPipe(CreateBookingSchema)) dto: CreateBookingDto,
  ) {
    return this.bookingsService.create({
      ...dto,
      room: dto.room as BookingRoom,
    });
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body(new ZodValidationPipe(UpdateBookingSchema)) dto: UpdateBookingDto,
  ) {
    return this.bookingsService.update(id, {
      ...dto,
      room: dto.room as BookingRoom | undefined,
    });
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.bookingsService.remove(id);
  }
}