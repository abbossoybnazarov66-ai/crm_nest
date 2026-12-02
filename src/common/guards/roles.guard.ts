import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';
import { StaffRole } from '../../generated/prisma/enums';


@Injectable()
export class RolesGuard implements CanActivate {
    constructor(private readonly reflector: Reflector) { }
    canActivate(context: ExecutionContext): boolean {
        const requiredRoles = this.reflector.getAllAndOverride<StaffRole[]>(ROLES_KEY, [
            context.getHandler(),
            context.getClass()])
        if (!requiredRoles)
            return true


        const { user } = context.switchToHttp().getRequest()

        if (!user || !requiredRoles.includes(user.role)) {
            throw new ForbiddenException("Sizda bu amal uchun ruxsat yo'q")
        }


        return true



    }



}