import { IsInt, IsNotEmpty, IsPositive, IsString } from 'class-validator'
import { ID } from 'src/shared/types/common'

export class AddControllerDto {
  @IsString()
  @IsNotEmpty()
  readonly serial: string

  @IsPositive()
  @IsInt()
  readonly hubId: ID

  @IsString()
  readonly type: 'Watering'
}
