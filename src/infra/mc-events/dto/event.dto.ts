import { Expose } from 'class-transformer'
import { ControllerType } from 'generated/prisma'
import { ID, UUID } from 'src/shared/types/common'

export class EventDto {
  @Expose()
  readonly eventId: UUID

  @Expose()
  readonly controllerId: ID

  @Expose()
  readonly type: ControllerType

  @Expose()
  readonly data: string // JSON string

  @Expose()
  readonly createdAt: Date | number
}
