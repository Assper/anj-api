import { Inject, Injectable, NotFoundException } from '@nestjs/common'
import { RegisterHubDto } from '../dto'
import { HubModel } from '../models'
import { HubRepo } from '../interface'
import { HUB_REPO } from '../providers'
import { ID } from 'src/shared/types/common'

@Injectable()
export class HubService {
  constructor(@Inject(HUB_REPO) private readonly repo: HubRepo) {}

  async register(data: RegisterHubDto): Promise<HubModel> {
    return await this.repo.create(data)
  }

  async getById(id: ID, userId: ID): Promise<HubModel> {
    const hub = await this.repo.getUserHub(id, userId)
    if (!hub) throw new NotFoundException('Hub not found!')
    return hub
  }

  async getAll(): Promise<HubModel[]> {
    return await this.repo.getAll()
  }
}
