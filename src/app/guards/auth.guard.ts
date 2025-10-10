import { ClsService } from 'nestjs-cls'
import { AppCls } from '../types/app-cls.type'
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common'
import { AuthService, AuthTokenDto } from 'src/core'
import { FastifyRequest } from 'fastify'
import { UUID } from 'src/shared/types/common'
import { plainToInstance } from 'class-transformer'

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly cls: ClsService<AppCls>,
    private readonly auth: AuthService,
  ) {}

  async canActivate(ctx: ExecutionContext): Promise<boolean> {
    const req: FastifyRequest = ctx.switchToHttp().getRequest()
    const token = req.headers.authorization as UUID
    const deviceId = req.headers['x-device-id'] as string
    if (!token || !deviceId) throw new UnauthorizedException()

    const dto = plainToInstance(AuthTokenDto, { token, deviceId })
    const authToken = await this.auth.getAuthToken(dto)
    if (!authToken?.user) throw new UnauthorizedException()

    this.cls.set('user', authToken.user)
    this.cls.set('token', token)
    this.cls.set('deviceId', deviceId)

    return true
  }
}
