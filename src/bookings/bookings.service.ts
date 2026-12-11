import { Injectable, NotFoundException } from '@nestjs/common';
import type { Booking, BookingRoom } from './bookings.data.js';
import { bookings } from './bookings.data.js';

@Injectable()
export class BookingsService {
  private items: Booking[] = [...bookings];
  private nextId = 11;

  findAll(
    room: string | undefined,
    date: string | undefined,
    page: number,
    limit: number,
  ) {
    const filtered = this.items.filter((item) => {
      if (room && item.room !== room) return false;
      if (date && item.date !== date) return false;
      return true;
    });

    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
  }

  search(keyword: string) {
    const k = keyword.toLowerCase();
    return this.items.filter((item) => item.bookedBy.toLowerCase().includes(k));
  }

  findOne(id: number): Booking {
    const item = this.items.find((booking) => booking.id === id);
    if (!item) {
      throw new NotFoundException(`ไม่พบข้อมูลการจองรหัส ${id}`);
    }
    return item;
  }

  create(input: {
    room: string;
    bookedBy: string;
    date: string;
    startHour: number;
    hours: number;
  }): Booking {
    const item: Booking = {
      id: this.nextId++,
      room: input.room as BookingRoom,
      bookedBy: input.bookedBy,
      date: input.date,
      startHour: input.startHour,
      hours: input.hours,
    };
    this.items.push(item);
    return item;
  }

  update(
    id: number,
    changes: {
      room?: string;
      bookedBy?: string;
      date?: string;
      startHour?: number;
      hours?: number;
    },
  ): Booking {
    const item = this.findOne(id);
    if (changes.room !== undefined) item.room = changes.room as BookingRoom;
    if (changes.bookedBy !== undefined) item.bookedBy = changes.bookedBy;
    if (changes.date !== undefined) item.date = changes.date;
    if (changes.startHour !== undefined) item.startHour = changes.startHour;
    if (changes.hours !== undefined) item.hours = changes.hours;
    return item;
  }

  remove(id: number): void {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
  }
}