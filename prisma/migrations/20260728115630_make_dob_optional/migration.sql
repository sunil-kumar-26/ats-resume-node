/*
  Warnings:

  - You are about to alter the column `pin` on the `user` table. The data in that column could be lost. The data in that column will be cast from `VarChar(191)` to `Int`.

*/
-- AlterTable
ALTER TABLE `user` ADD COLUMN `dob` VARCHAR(191) NULL,
    MODIFY `pin` INTEGER NULL;
