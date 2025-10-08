import { Expose } from 'class-transformer'
import { ID } from 'src/shared/types/common'

export class HubModel {
  @Expose()
  readonly id: ID

  @Expose()
  readonly serial: string
}
