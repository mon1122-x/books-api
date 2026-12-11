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
import type { CreateBookingDto } from './dto/create-booking.dto.js';
import type { UpdateBookingDto } from './dto/update-booking.dto.js';

const MAX_LIMIT = 50;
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

  private validatePayload(payload: {
    room?: string;
    bookedBy?: string;
    date?: string;
    startHour?: number;
    hours?: number;
  }) {
    if (payload.room !== undefined && !ALLOWED_ROOMS.includes(payload.room)) {
      throw new BadRequestException('room ต้องเป็น R301, R302, R401 หรือ R402');
    }

    if (payload.bookedBy !== undefined) {
      if (
        typeof payload.bookedBy !== 'string' ||
        payload.bookedBy.length < 1 ||
        payload.bookedBy.length > 80
      ) {
        throw new BadRequestException('bookedBy ต้องเป็นข้อความความยาว 1 ถึง 80 อักขระ');
      }
    }

    if (payload.date !== undefined) {
      if (typeof payload.date !== 'string' || !isValidDateString(payload.date)) {
        throw new BadRequestException('date ต้องเป็นข้อความรูปแบบ YYYY-MM-DD');
      }
    }

    if (payload.startHour !== undefined) {
      if (
        !Number.isInteger(payload.startHour) ||
        payload.startHour < 8 ||
        payload.startHour > 18
      ) {
        throw new BadRequestException('startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18');
      }
    }

    if (payload.hours !== undefined) {
      if (
        !Number.isInteger(payload.hours) ||
        payload.hours < 1 ||
        payload.hours > 4
      ) {
        throw new BadRequestException('hours ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 4');
      }
    }
  }

  @Get()
  findAll(
    @Query('room') room?: string,
    @Query('date') date?: string,
    @Query('page') page = '1',
    @Query('limit') limit = '10',
  ) {
    if (room !== undefined && !ALLOWED_ROOMS.includes(room)) {
      throw new BadRequestException('room ต้องเป็น R301, R302, R401 หรือ R402');
    }

    if (date !== undefined && !isValidDateString(date)) {
      throw new BadRequestException('date ต้องเป็นข้อความรูปแบบ YYYY-MM-DD');
    }

    const pageNumber = Number(page);
    const limitNumber = Number(limit);

    if (!Number.isInteger(pageNumber) || pageNumber < 1) {
      throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
    }

    if (
      !Number.isInteger(limitNumber) ||
      limitNumber < 1 ||
      limitNumber > MAX_LIMIT
    ) {
      throw new BadRequestException(`limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง ${MAX_LIMIT}`);
    }

    return this.bookingsService.findAll(
      room as BookingRoom | undefined,
      date,
      pageNumber,
      limitNumber,
    );
  }

  @Get('search')
  search(@Query('q') q?: string) {
    if (!q || q.trim() === '') {
      throw new BadRequestException('ต้องระบุคำค้น q ใน Query String');
    }
    return { data: this.bookingsService.search(q) };
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.bookingsService.findOne(id);
  }

  @Post()
  create(@Body() dto: CreateBookingDto) {
    this.validatePayload(dto);
    return this.bookingsService.create({
      ...dto,
      room: dto.room as BookingRoom,
    });
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBookingDto,
  ) {
    this.validatePayload(dto);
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