import { IsInt, IsJSON, IsPositive, IsString } from 'class-validator'
import { ID } from 'src/shared/types/common'

export class AddControllerEventDto {
  @IsPositive()
  @IsInt()
  readonly controllerId: ID

  @IsString()
  readonly type: 'Watering'

  @IsJSON()
  readonly data: string
}
