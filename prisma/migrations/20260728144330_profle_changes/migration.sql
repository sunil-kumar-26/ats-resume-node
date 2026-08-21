/*
  Warnings:

  - You are about to drop the column `bio` on the `profile` table. All the data in the column will be lost.
  - You are about to drop the column `education` on the `profile` table. All the data in the column will be lost.
  - You are about to drop the column `skills` on the `profile` table. All the data in the column will be lost.
  - Added the required column `industry` to the `Profile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `role` to the `Profile` table without a default value. This is not possible if the table is not empty.
  - Made the column `experience` on table `profile` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE `profile` DROP COLUMN `bio`,
    DROP COLUMN `education`,
    DROP COLUMN `skills`,
    ADD COLUMN `industry` VARCHAR(191) NOT NULL,
    ADD COLUMN `role` VARCHAR(191) NOT NULL,
    MODIFY `experience` VARCHAR(191) NOT NULL;
