import { Expose } from 'class-transformer'
import { ID, UUID } from 'src/shared/types/common'

type ControllerType = 'watering'

export class ControllerModel {
  @Expose()
  readonly id: ID

  @Expose()
  readonly serial: string

  @Expose()
  readonly hubId: ID

  @Expose()
  readonly type: ControllerType
}

export class ControllerEvent {
  @Expose()
  readonly eventId: UUID

  @Expose()
  readonly controllerId: ID

  @Expose()
  readonly type: ControllerType

  @Expose()
  readonly data: string // JSON string

  @Expose()
  readonly createdAt: Date
}
