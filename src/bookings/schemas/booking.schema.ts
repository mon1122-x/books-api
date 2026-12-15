import { z } from 'zod';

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

export const BookingRoomSchema = z.enum(['R301', 'R302', 'R401', 'R402'], {
  error: 'room ต้องเป็น R301, R302, R401 หรือ R402',
});

export const BookingDateSchema = z
  .string({ error: 'date ต้องเป็นข้อความรูปแบบ YYYY-MM-DD' })
  .refine(isValidDateString, {
    message: 'date ต้องเป็นข้อความรูปแบบ YYYY-MM-DD',
  });

export const CreateBookingSchema = z.object({
  room: BookingRoomSchema,
  bookedBy: z
    .string({ error: 'bookedBy ต้องเป็นข้อความความยาว 1 ถึง 80 อักขระ' })
    .trim()
    .min(1, 'bookedBy ต้องเป็นข้อความความยาว 1 ถึง 80 อักขระ')
    .max(80, 'bookedBy ต้องเป็นข้อความความยาว 1 ถึง 80 อักขระ'),
  date: BookingDateSchema,
  startHour: z
    .number({ error: 'startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18' })
    .int('startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18')
    .min(8, 'startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18')
    .max(18, 'startHour ต้องเป็นจำนวนเต็มตั้งแต่ 8 ถึง 18'),
  hours: z
    .number({ error: 'hours ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 4' })
    .int('hours ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 4')
    .min(1, 'hours ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 4')
    .max(4, 'hours ต้องเป็นจำนวนเต็มตั้งแต่ 1 ถึง 4'),
});

export const UpdateBookingSchema = CreateBookingSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  });

export const QueryBookingsSchema = z.object({
  room: BookingRoomSchema.optional(),
  date: BookingDateSchema.optional(),
  page: z.coerce
    .number()
    .int('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .default(1),
  limit: z.coerce
    .number()
    .int('limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .min(1, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .max(50, 'limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50')
    .default(10),
});

export const SearchBookingsSchema = z.object({
  q: z
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateBookingDto = z.infer<typeof CreateBookingSchema>;
export type UpdateBookingDto = z.infer<typeof UpdateBookingSchema>;
export type QueryBookingsDto = z.infer<typeof QueryBookingsSchema>;
export type SearchBookingsDto = z.infer<typeof SearchBookingsSchema>;