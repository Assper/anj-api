import { ID } from 'src/shared/types/common'
import { ControllerEvent, ControllerModel } from '../models'
import { AddControllerDto, AddControllerEventDto } from '../dto'

export interface ControllerRepo {
  getAll(): Promise<ControllerModel[]>
  getById(id: ID): Promise<ControllerModel | null>
  getHubControllers(hubId: ID): Promise<ControllerModel[]>
  create(data: AddControllerDto): Promise<ControllerModel>
}

export interface ControllerEventRepo {
  insert(events: AddControllerEventDto[]): Promise<void>
  getAll(): Promise<ControllerEvent[]>
}
