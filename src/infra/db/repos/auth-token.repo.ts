import { Injectable, NotFoundException } from '@nestjs/common'
import { AuthTokenRepo as IAuthTokenRepo, UserAuthModel } from 'src/core'
import { PrismaService } from '../prisma.service'
import { ID, UUID } from 'src/shared/types/common'
import { v7 } from 'uuid'
import { Prisma } from 'generated/prisma'
import { PrismaErrorCode } from '../enums/error-code.enum'
import { plainToInstance } from 'class-transformer'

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

  async remove(token: string, deviceId: string): Promise<void> {
    try {
      await this.prisma.authToken.delete({
        select: { id: true },
        where: { token, deviceId },
      })
    } catch (err) {
      const isNotFound =
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === PrismaErrorCode.NotFound
      if (isNotFound) throw new NotFoundException('Token not found')
      throw err
    }
  }

  async isExist(token: string, deviceId: string): Promise<boolean> {
    const authToken = await this.prisma.authToken.findUnique({
      select: { id: true },
      where: { token, deviceId },
    })
    return !!authToken
  }

  async getAuthToken(
    token: string,
    deviceId: string,
  ): Promise<UserAuthModel | null> {
    const authToken = await this.prisma.authToken.findUnique({
      where: { token, deviceId },
      include: { user: true },
    })
    if (!authToken) return null
    return plainToInstance(UserAuthModel, authToken, {
      excludeExtraneousValues: true,
    })
  }
}
