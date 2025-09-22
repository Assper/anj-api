import { Exclude } from 'class-transformer'
import { ID } from 'src/shared/types/common'
import { HubModel } from './hub.model'

export class UserModel {
  readonly id: ID
  readonly email: string

  @Exclude()
  readonly password: string
}

export class UserWithHubsModel extends UserModel {
  readonly hubs: HubModel[]
}

export class UserAuthModel {
  readonly token: string
  readonly user: UserModel
}
