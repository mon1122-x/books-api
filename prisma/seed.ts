import 'dotenv/config';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient, MenuCategory } from '../src/generated/prisma/client.js';
import { books } from '../src/books/books.data.js';

const url = process.env.DATABASE_URL;
if (!url) {
  throw new Error('DATABASE_URL is not set');
}

const prisma = new PrismaClient({
  adapter: new PrismaMariaDb(url),
});

const menusSeed = [
  { id: 1, sku: 'MENU-001', name: 'ข้าวกะเพราหมูกรอบ', shop: 'ครัวเจ๊เล็ก', category: MenuCategory.food, price: 75, spicyLevel: 3 },
  { id: 2, sku: 'MENU-002', name: 'ข้าวผัดกุ้ง', shop: 'ครัวเจ๊เล็ก', category: MenuCategory.food, price: 80, spicyLevel: 0 },
  { id: 3, sku: 'MENU-003', name: 'ก๋วยเตี๋ยวเรือน้ำตก', shop: 'ก๋วยเตี๋ยวป้าณี', category: MenuCategory.food, price: 65, spicyLevel: 2 },
  { id: 4, sku: 'MENU-004', name: 'ผัดไทยกุ้งสด', shop: 'ผัดไทยหน้ามอ', category: MenuCategory.food, price: 70, spicyLevel: 1 },
  { id: 5, sku: 'MENU-005', name: 'ข้าวมันไก่ทอด', shop: 'ข้าวมันไก่โกอ้วน', category: MenuCategory.food, price: 60, spicyLevel: 1 },
  { id: 6, sku: 'MENU-006', name: 'ข้าวไข่เจียวทรงเครื่อง', shop: 'ครัวเจ๊เล็ก', category: MenuCategory.food, price: 55, spicyLevel: 0 },
  { id: 7, sku: 'MENU-007', name: 'ชาไทยเย็น', shop: 'คาเฟ่หลังมอ', category: MenuCategory.drink, price: 45, spicyLevel: 0 },
  { id: 8, sku: 'MENU-008', name: 'อเมริกาโน่เย็น', shop: 'คาเฟ่หลังมอ', category: MenuCategory.drink, price: 50, spicyLevel: 0 },
  { id: 9, sku: 'MENU-009', name: 'บัวลอยไข่หวาน', shop: 'หวานใจแม่', category: MenuCategory.dessert, price: 40, spicyLevel: 0 },
  { id: 10, sku: 'MENU-010', name: 'เฉาก๊วยนมสด', shop: 'หวานใจแม่', category: MenuCategory.dessert, price: 35, spicyLevel: 0 },
];

async function main() {
  await prisma.$transaction([
    ...books.map((book) => {
      const record = book as {
        id: number;
        title: string;
        author: string;
        category: string;
        price: number | string;
        year: number;
        isbn?: string | null;
        stock?: number;
      };
      const isbn = record.isbn ?? null;
      const stock = record.stock ?? 0;

      return prisma.book.upsert({
        where: { id: record.id },
        update: {
          title: record.title,
          author: record.author,
          category: record.category,
          price: record.price,
          year: record.year,
          isbn,
          stock,
        },
        create: {
          id: record.id,
          title: record.title,
          author: record.author,
          category: record.category,
          price: record.price,
          year: record.year,
          isbn,
          stock,
        },
      });
    }),
    ...menusSeed.map((menu) =>
      prisma.menu.upsert({
        where: { id: menu.id },
        update: {
          sku: menu.sku,
          name: menu.name,
          shop: menu.shop,
          category: menu.category,
          price: menu.price,
          spicyLevel: menu.spicyLevel,
        },
        create: {
          id: menu.id,
          sku: menu.sku,
          name: menu.name,
          shop: menu.shop,
          category: menu.category,
          price: menu.price,
          spicyLevel: menu.spicyLevel,
        },
      }),
    ),
  ]);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (err) => {
    console.error(err);
    await prisma.$disconnect();
    process.exit(1);
  });