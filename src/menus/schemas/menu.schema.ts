import { z } from 'zod';

export const MenuCategorySchema = z.enum(['food', 'drink', 'dessert'], {
  error: 'category ต้องเป็น food, drink หรือ dessert',
});

const hasMaxTwoDecimals = (value: number) =>
  Number.isInteger(Math.round(value * 100)) &&
  Math.abs(value * 100 - Math.round(value * 100)) < 1e-9;

const baseMenuSchema = z.object({
  name: z
    .string({ error: 'name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ' })
    .trim()
    .min(1, 'name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ')
    .max(120, 'name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ'),
  sku: z
    .string({ error: 'sku ต้องเป็นข้อความความยาว 1 ถึง 20 อักขระ' })
    .trim()
    .min(1, 'sku ต้องเป็นข้อความความยาว 1 ถึง 20 อักขระ')
    .max(20, 'sku ต้องเป็นข้อความความยาว 1 ถึง 20 อักขระ')
    .optional(),
  shop: z
    .string({ error: 'shop ต้องเป็นข้อความความยาว 1 ถึง 60 อักขระ' })
    .trim()
    .min(1, 'shop ต้องเป็นข้อความความยาว 1 ถึง 60 อักขระ')
    .max(60, 'shop ต้องเป็นข้อความความยาว 1 ถึง 60 อักขระ'),
  category: MenuCategorySchema,
  price: z
    .number({ error: 'price ต้องเป็นตัวเลขตั้งแต่ 10 ถึง 500' })
    .min(10, 'price ต้องเป็นตัวเลขตั้งแต่ 10 ถึง 500')
    .max(500, 'price ต้องเป็นตัวเลขตั้งแต่ 10 ถึง 500')
    .refine(hasMaxTwoDecimals, {
      message: 'price มีทศนิยมได้ไม่เกิน 2 ตำแหน่ง',
    }),
  spicyLevel: z
    .number({ error: 'spicyLevel ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5' })
    .int('spicyLevel ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5')
    .min(0, 'spicyLevel ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5')
    .max(5, 'spicyLevel ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5'),
});

const hasValidSpicyLevel = (data: {
  category?: 'food' | 'drink' | 'dessert';
  spicyLevel?: number;
}) => {
  if (data.category === 'drink' || data.category === 'dessert') {
    return (data.spicyLevel ?? 0) === 0;
  }
  return true;
};

export const CreateMenuSchema = baseMenuSchema
  .strict()
  .refine(hasValidSpicyLevel, {
    message: 'category เป็น drink หรือ dessert ต้องมี spicyLevel เป็น 0 เท่านั้น',
    path: ['spicyLevel'],
  });

export const UpdateMenuSchema = baseMenuSchema
  .partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(hasValidSpicyLevel, {
    message: 'category เป็น drink หรือ dessert ต้องมี spicyLevel เป็น 0 เท่านั้น',
    path: ['spicyLevel'],
  });

export const QueryMenusSchema = z.object({
  category: MenuCategorySchema.optional(),
  shop: z.string().trim().min(1).optional(),
  maxPrice: z.preprocess(
    (val) => (val === '' || val === undefined ? undefined : val),
    z.coerce
      .number({ error: 'maxPrice ต้องเป็นตัวเลขตั้งแต่ 0 ขึ้นไป' })
      .min(0, 'maxPrice ต้องเป็นตัวเลขตั้งแต่ 0 ขึ้นไป')
      .optional(),
  ),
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

export const SearchMenusSchema = z.object({
  q: z
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export const MenuIdSchema = z.object({
  id: z
    .string()
    .regex(/^-?\d+$/, 'id ต้องเป็นจำนวนเต็ม')
    .transform(Number)
    .pipe(
      z.number().int().min(-2_147_483_648).max(2_147_483_647),
    ),
});

export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;
export type QueryMenusDto = z.infer<typeof QueryMenusSchema>;
export type SearchMenusDto = z.infer<typeof SearchMenusSchema>;
export type MenuIdDto = z.infer<typeof MenuIdSchema>;