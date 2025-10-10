import { Injectable, NestMiddleware } from '@nestjs/common'
import { FastifyRequest, FastifyReply } from 'fastify'
import { ClsService } from 'nestjs-cls'
import { v7 } from 'uuid'
import { AppCls } from '../types/app-cls.type'

@Injectable()
export class RequestMiddleware implements NestMiddleware {
  constructor(private readonly cls: ClsService<AppCls>) {}

  use(req: FastifyRequest, res: FastifyReply, next: () => void): void {
    this.cls.set('requestId', v7())
    next()
  }
}
