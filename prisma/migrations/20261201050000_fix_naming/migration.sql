-- StaffRole: Student/Parent -> STUDENT/PARENT (mavjud ma'lumotlar saqlanadi)
ALTER TYPE "StaffRole" RENAME VALUE 'Student' TO 'STUDENT';
ALTER TYPE "StaffRole" RENAME VALUE 'Parent' TO 'PARENT';

-- group_studenst -> group_students (ma'lumotlar saqlanadi)
ALTER TABLE "group_studenst" RENAME TO "group_students";
ALTER TABLE "group_students" RENAME CONSTRAINT "group_studenst_pkey" TO "group_students_pkey";
ALTER TABLE "group_students" RENAME CONSTRAINT "group_studenst_student_id_fkey" TO "group_students_student_id_fkey";
ALTER TABLE "group_students" RENAME CONSTRAINT "group_studenst_group_id_fkey" TO "group_students_group_id_fkey";

-- teacher_groups: ishlatilmaydigan ustun
ALTER TABLE "teacher_groups" DROP COLUMN "studentsId";

-- staff.branch_id: schema'da ixtiyoriy (SuperAdmin filialga bog'lanmaydi), migratsiyalarda NOT NULL qolib ketgan edi
ALTER TABLE "staff" DROP CONSTRAINT "staff_branch_id_fkey";
ALTER TABLE "staff" ALTER COLUMN "branch_id" DROP NOT NULL;
ALTER TABLE "staff" ADD CONSTRAINT "staff_branch_id_fkey" FOREIGN KEY ("branch_id") REFERENCES "branches"("id") ON DELETE SET NULL ON UPDATE CASCADE;
