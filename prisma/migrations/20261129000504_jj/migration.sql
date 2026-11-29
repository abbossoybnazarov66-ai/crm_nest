/*
  Warnings:

  - You are about to drop the column `address` on the `staff` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "staff" DROP COLUMN "address",
ALTER COLUMN "status" SET DEFAULT 'ACTIVE';
