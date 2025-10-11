import { ID } from 'src/shared/types/common'
import { RegisterHubDto } from '../dto'
import { HubModel } from '../models'

export interface HubRepo {
  getAll(): Promise<HubModel[]>
  getById(id: ID): Promise<HubModel | null>
  getUserHub(id: ID, userId: ID): Promise<HubModel | null>
  create(data: RegisterHubDto): Promise<HubModel>
}
