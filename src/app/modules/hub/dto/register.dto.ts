import { OmitType } from '@nestjs/swagger'
import { RegisterHubDto } from 'src/core'

export class RegisterDto extends OmitType(RegisterHubDto, ['userId']) {}
