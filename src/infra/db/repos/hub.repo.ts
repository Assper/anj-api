import { Injectable, NotAcceptableException } from '@nestjs/common'
import { Prisma } from 'generated/prisma'
import { HubModel, HubRepo as IHubRepo, RegisterHubDto } from 'src/core'
import { PrismaService } from '../prisma.service'
import { plainToInstance } from 'class-transformer'
import { ID } from 'src/shared/types/common'
import { PrismaErrorCode } from '../enums/error-code.enum'

@Injectable()
export class HubRepo implements IHubRepo {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: RegisterHubDto): Promise<HubModel> {
    try {
      const hub = await this.prisma.hub.create({
        data: {
          serial: data.serial,
          user: { connect: { id: data.userId } },
        } as Prisma.HubCreateInput,
      })
      return plainToInstance(HubModel, hub)
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === PrismaErrorCode.Unique
      ) {
        throw new NotAcceptableException('Hub already register')
      }
      throw err
    }
  }

  async getById(id: ID): Promise<HubModel | null> {
    const hub = await this.prisma.hub.findUnique({
      where: { id },
    })
    if (!hub) return null
    return plainToInstance(HubModel, hub)
  }

  async getUserHub(id: ID, userId: ID): Promise<HubModel | null> {
    const hub = await this.prisma.hub.findUnique({
      where: { id, userId },
    })
    if (!hub) return null
    return plainToInstance(HubModel, hub)
  }

  async getAll(): Promise<HubModel[]> {
    return await this.prisma.hub.findMany()
  }
}
