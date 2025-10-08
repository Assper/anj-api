import { Expose } from 'class-transformer'
import { UUID } from 'src/shared/types/common'

export class AuthTokenDto {
  @Expose()
  readonly token: UUID

  @Expose()
  readonly deviceId: string
}
