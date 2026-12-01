import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';


@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly jwt: JwtService,
    private readonly config: ConfigService,
  ) { }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    const [type, token] = await request.headers.authorization?.split(" ")?? []

    if (type !== "Bearer" || !token) {
      throw new UnauthorizedException("Token topilmadi")
    }
    try {

      request.user = await this.jwt.verifyAsync(token, { secret: this.config.getOrThrow<string>('ACCESS_SECRET') })
    } catch (error) {
      throw new UnauthorizedException("Token yaroqsiz yoki muddati o'tgan")

    }
    return true;
  }
}