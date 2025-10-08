import { Injectable } from '@nestjs/common'
import { AuthTokenRepo as IAuthTokenRepo } from 'src/core'
import { PrismaService } from '../prisma.service'
import { ID, UUID } from 'src/shared/types/common'
import { v7 } from 'uuid'

@Injectable()
export class AuthTokenRepo implements IAuthTokenRepo {
  constructor(private readonly prisma: PrismaService) {}

  async create(deviceId: string, userId: ID): Promise<UUID> {
    const token = v7()
    await this.prisma.authToken.create({
      data: {
        token,
        deviceId,
        userId,
      },
    })
    return token
  }

  async isExist(token: string, deviceId: string): Promise<boolean> {
    const authToken = await this.prisma.authToken.findUnique({
      select: { id: true },
      where: { token, deviceId },
    })
    return !!authToken
  }
}
