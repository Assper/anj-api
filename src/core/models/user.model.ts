import { Exclude, Expose } from 'class-transformer'
import { ID } from 'src/shared/types/common'
import { HubModel } from './hub.model'

export class UserModel {
  @Expose()
  readonly id: ID

  @Expose()
  readonly email: string

  @Exclude()
  readonly password: string
}

export class UserWithHubsModel extends UserModel {
  @Expose()
  readonly hubs: HubModel[]
}

export class UserAuthModel {
  @Expose()
  readonly token: string

  @Expose()
  readonly user: UserModel
}
