/*
  Warnings:

  - You are about to alter the column `price` on the `menus` table. The data in that column could be lost. The data in that column will be cast from `Int` to `Decimal(10,2)`.
  - A unique constraint covering the columns `[sku]` on the table `menus` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE `menus` ADD COLUMN `sku` VARCHAR(20) NULL,
    MODIFY `price` DECIMAL(10, 2) NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX `menus_sku_key` ON `menus`(`sku`);
