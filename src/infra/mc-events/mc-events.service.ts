import { Injectable } from '@nestjs/common'
import { plainToInstance } from 'class-transformer'
import {
  AddControllerEventDto,
  ControllerEvent,
  ControllerEventRepo,
} from 'src/core'
import { McEventsRepo } from './mc-events.repo'
import { ControllerType } from 'generated/prisma'

@Injectable()
export class McEventsService implements ControllerEventRepo {
  constructor(private readonly repo: McEventsRepo) {}

  async insert(data: AddControllerEventDto[]): Promise<void> {
    await this.repo.insert(data)
  }

  async getAll(): Promise<ControllerEvent[]> {
    const events = await this.repo.getAll()
    return plainToInstance(
      ControllerEvent,
      events.map((item) => ({
        ...item,
        type: ControllerType.Watering,
      })),
    )
  }
}
