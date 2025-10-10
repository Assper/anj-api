import {
  createParamDecorator,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common'
import { FastifyRequest } from 'fastify'
import { plainToInstance } from 'class-transformer'
import { AuthTokenDto } from 'src/core'

export const AuthToken = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const req: FastifyRequest = ctx.switchToHttp().getRequest()
    const token = req.headers.authorization
    const deviceId = req.headers['x-device-id']
    if (!token || !deviceId) throw new UnauthorizedException()
    return plainToInstance(AuthTokenDto, { token, deviceId })
  },
)
