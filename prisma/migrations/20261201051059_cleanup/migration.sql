/*
  Warnings:

  - You are about to drop the column `studentsId` on the `teacher_groups` table. All the data in the column will be lost.
  - You are about to drop the `group_studenst` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "group_studenst" DROP CONSTRAINT "group_studenst_group_id_fkey";

-- DropForeignKey
ALTER TABLE "group_studenst" DROP CONSTRAINT "group_studenst_student_id_fkey";

-- DropForeignKey
ALTER TABLE "staff" DROP CONSTRAINT "staff_branch_id_fkey";

-- AlterTable
ALTER TABLE "staff" ALTER COLUMN "branch_id" DROP NOT NULL;

-- AlterTable
ALTER TABLE "teacher_groups" DROP COLUMN "studentsId";

-- DropTable
DROP TABLE "group_studenst";

-- CreateTable
CREATE TABLE "group_students" (
    "student_id" INTEGER NOT NULL,
    "group_id" INTEGER NOT NULL,
    "status" "Status" NOT NULL DEFAULT 'ACTIVE',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "group_students_pkey" PRIMARY KEY ("student_id","group_id")
);

-- AddForeignKey
ALTER TABLE "group_students" ADD CONSTRAINT "group_students_student_id_fkey" FOREIGN KEY ("student_id") REFERENCES "students"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "group_students" ADD CONSTRAINT "group_students_group_id_fkey" FOREIGN KEY ("group_id") REFERENCES "groups"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "staff" ADD CONSTRAINT "staff_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES "branches"("id") ON DELETE SET NULL ON UPDATE CASCADE;
