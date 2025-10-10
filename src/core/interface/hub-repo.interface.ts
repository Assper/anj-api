import { ID } from 'src/shared/types/common'
import { RegisterHubDto } from '../dto'
import { HubModel } from '../models'

export interface HubRepo {
  getById(id: ID): Promise<HubModel | null>
  create(data: RegisterHubDto): Promise<HubModel>
}
