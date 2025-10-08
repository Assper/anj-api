import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator'

export class UserLoginDTO {
  @IsEmail()
  readonly email: string

  @IsString()
  @IsNotEmpty()
  @MinLength(6)
  @MaxLength(64)
  readonly password: string

  @IsString()
  @IsNotEmpty()
  readonly deviceId: string
}
