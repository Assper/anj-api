import { OmitType } from '@nestjs/swagger'
import { Type } from 'class-transformer'
import { ValidateNested } from 'class-validator'
import { AddControllerEventDto } from 'src/core'

export class AddEventDto extends OmitType(AddControllerEventDto, [
  'controllerId',
]) {}

export class AddEventsDto {
  @Type(() => AddEventDto)
  @ValidateNested({ each: true })
  readonly events: AddEventDto[]
}
