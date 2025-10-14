import { Injectable, NotAcceptableException } from '@nestjs/common'
import { Prisma } from 'generated/prisma'
import {
  ControllerModel,
  ControllerRepo as IControllerRepo,
  AddControllerDto,
} from 'src/core'
import { PrismaService } from '../prisma.service'
import { plainToInstance } from 'class-transformer'
import { ID } from 'src/shared/types/common'
import { PrismaErrorCode } from '../enums/error-code.enum'

@Injectable()
export class ControllerRepo implements IControllerRepo {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: AddControllerDto): Promise<ControllerModel> {
    try {
      const controller = await this.prisma.controller.create({
        data: {
          serial: data.serial,
          type: data.type,
          hub: { connect: { id: data.hubId } },
        } as Prisma.ControllerCreateInput,
      })
      return plainToInstance(ControllerModel, controller)
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === PrismaErrorCode.Unique
      ) {
        throw new NotAcceptableException('Controller already exist')
      }
      throw err
    }
  }

  async getById(id: ID): Promise<ControllerModel | null> {
    const controller = await this.prisma.controller.findUnique({
      where: { id },
    })
    if (!controller) return null
    return plainToInstance(ControllerModel, controller)
  }

  async getHubControllers(hubId: ID): Promise<ControllerModel[]> {
    const controllers = await this.prisma.controller.findMany({
      where: { hubId },
    })
    return plainToInstance(ControllerModel, controllers)
  }

  async getAll(): Promise<ControllerModel[]> {
    const controllers = await this.prisma.controller.findMany()
    return plainToInstance(ControllerModel, controllers)
  }
}
