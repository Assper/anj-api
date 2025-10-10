import { IsInt, IsNotEmpty, IsPositive, IsString } from 'class-validator'
import { ID } from 'src/shared/types/common'

export class RegisterHubDto {
  @IsString()
  @IsNotEmpty()
  readonly serial: string

  @IsPositive()
  @IsInt()
  readonly userId: ID
}
