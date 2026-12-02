import { SetMetadata } from "@nestjs/common";
import { StaffRole } from "../../generated/prisma/enums";

export const ROLES_KEY = "roles"
export const ROLES = (...roles: StaffRole[]) => SetMetadata(ROLES_KEY, roles)