import { Inject, Injectable } from '@nestjs/common'
import { RegisterHubDto } from '../dto'
import { HubModel } from '../models'
import { HubRepo } from '../interface'
import { HUB_REPO } from '../providers'

@Injectable()
export class HubService {
  constructor(@Inject(HUB_REPO) private readonly repo: HubRepo) {}

  async register(data: RegisterHubDto): Promise<HubModel> {
    return await this.repo.create(data)
  }
}
