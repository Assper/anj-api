import { Inject, Injectable, NotFoundException } from '@nestjs/common'
import { AddControllerDto, AddControllerEventDto } from '../dto'
import { ControllerEvent, ControllerModel } from '../models'
import { ControllerEventRepo, ControllerRepo } from '../interface'
import { CONTROLLER_REPO, CONTROLLER_EVENT } from '../providers'
import { ID } from 'src/shared/types/common'

@Injectable()
export class ControllerService {
  constructor(
    @Inject(CONTROLLER_REPO) private readonly repo: ControllerRepo,
    @Inject(CONTROLLER_EVENT) private readonly events: ControllerEventRepo,
  ) {}

  async addEvents(data: AddControllerEventDto[]): Promise<void> {
    await this.events.insert(data)
  }

  async getEvents(): Promise<ControllerEvent[]> {
    const events = await this.events.getAll()
    return events
  }

  async register(data: AddControllerDto): Promise<ControllerModel> {
    return await this.repo.create(data)
  }

  async getAll(): Promise<ControllerModel[]> {
    return await this.repo.getAll()
  }

  async getById(id: ID): Promise<ControllerModel> {
    const controller = await this.repo.getById(id)
    if (!controller) throw new NotFoundException('Controller not found!')
    return controller
  }

  async getByHub(hubId: ID): Promise<ControllerModel[]> {
    return await this.repo.getHubControllers(hubId)
  }
}
