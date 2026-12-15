import { z } from 'zod';

export const MenuCategorySchema = z.enum(
  ['rice', 'noodle', 'drink', 'dessert'],
  {
    error: 'category ต้องเป็น rice, noodle, drink หรือ dessert',
  },
);

export const CreateMenuSchema = z.object({
  name: z
    .string({ error: 'name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ' })
    .trim()
    .min(1, 'name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ')
    .max(120, 'name ต้องเป็นข้อความความยาว 1 ถึง 120 อักขระ'),
  shop: z
    .string({ error: 'shop ต้องเป็นข้อความความยาว 1 ถึง 60 อักขระ' })
    .trim()
    .min(1, 'shop ต้องเป็นข้อความความยาว 1 ถึง 60 อักขระ')
    .max(60, 'shop ต้องเป็นข้อความความยาว 1 ถึง 60 อักขระ'),
  category: MenuCategorySchema,
  price: z
    .number({ error: 'price ต้องเป็นจำนวนเต็มตั้งแต่ 10 ถึง 500' })
    .int('price ต้องเป็นจำนวนเต็มตั้งแต่ 10 ถึง 500')
    .min(10, 'price ต้องเป็นจำนวนเต็มตั้งแต่ 10 ถึง 500')
    .max(500, 'price ต้องเป็นจำนวนเต็มตั้งแต่ 10 ถึง 500'),
  spicyLevel: z
    .number({ error: 'spicyLevel ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5' })
    .int('spicyLevel ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5')
    .min(0, 'spicyLevel ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5')
    .max(5, 'spicyLevel ต้องเป็นจำนวนเต็มตั้งแต่ 0 ถึง 5'),
});

export const UpdateMenuSchema = CreateMenuSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  });

export const QueryMenusSchema = z.object({
  shop: z.string().trim().min(1).optional(),
  maxPrice: z.preprocess(
    (val) => (val === '' || val === undefined ? undefined : val),
    z.coerce
      .number({ error: 'maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป' })
      .int('maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป')
      .min(0, 'maxPrice ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป')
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

export type CreateMenuDto = z.infer<typeof CreateMenuSchema>;
export type UpdateMenuDto = z.infer<typeof UpdateMenuSchema>;
export type QueryMenusDto = z.infer<typeof QueryMenusSchema>;
export type SearchMenusDto = z.infer<typeof SearchMenusSchema>;