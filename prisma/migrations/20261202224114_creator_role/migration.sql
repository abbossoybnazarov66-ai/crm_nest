/*
  Warnings:

  - You are about to drop the column `password` on the `centers` table. All the data in the column will be lost.

*/
-- AlterEnum
ALTER TYPE "StaffRole" ADD VALUE 'CREATOR';

-- AlterTable
ALTER TABLE "centers" DROP COLUMN "password";

-- AlterTable
ALTER TABLE "staff" ADD COLUMN     "center_id" INTEGER;

-- AddForeignKey
ALTER TABLE "staff" ADD CONSTRAINT "staff_center_id_fkey" FOREIGN KEY ("center_id") REFERENCES "centers"("id") ON DELETE SET NULL ON UPDATE CASCADE;
