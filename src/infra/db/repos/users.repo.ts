import { Injectable, NotAcceptableException } from '@nestjs/common'
import { omit } from 'lodash'
import { Prisma } from 'generated/prisma'
import { UserRepo as IUserRepo, UserLoginDTO, UserModel } from 'src/core'
import { PrismaService } from '../prisma.service'
import { plainToInstance } from 'class-transformer'
import { ID } from 'src/shared/types/common'
import { PrismaErrorCode } from '../enums/error-code.enum'

@Injectable()
export class UserRepo implements IUserRepo {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: UserLoginDTO): Promise<UserModel> {
    try {
      const user = await this.prisma.user.create({
        data: omit(data, ['deviceId']) as Prisma.UserCreateInput,
      })
      return plainToInstance(UserModel, user)
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === PrismaErrorCode.Unique
      ) {
        throw new NotAcceptableException('Email already exist')
      }
      throw err
    }
  }

  async getByEmail(email: string): Promise<UserModel | null> {
    const user = await this.prisma.user.findUnique({
      where: { email },
    })
    if (!user) return null
    return plainToInstance(UserModel, user, {
      ignoreDecorators: true,
      excludeExtraneousValues: true,
    })
  }

  async getById(id: ID): Promise<UserModel | null> {
    const user = await this.prisma.user.findUnique({
      where: { id },
    })
    if (!user) return null
    return plainToInstance(UserModel, user)
  }

  async isExist(email: string): Promise<boolean> {
    const user = await this.prisma.user.findUnique({
      select: { id: true },
      where: { email },
    })
    return !!user
  }
}
