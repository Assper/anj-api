import {
  createParamDecorator,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common'
import { plainToInstance } from 'class-transformer'
import { FastifyRequest } from 'fastify'
import { UUID } from 'src/shared/types/common'
import { AuthTokenDto } from '../dto/auth-token.dto'

export const AuthToken = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const req: FastifyRequest = ctx.switchToHttp().getRequest()
    const token = req.headers.authorization as UUID
    const deviceId = req.headers['x-device-id'] as string
    if (!token || !deviceId) throw new UnauthorizedException()
    return plainToInstance(AuthTokenDto, { token, deviceId })
  },
)
