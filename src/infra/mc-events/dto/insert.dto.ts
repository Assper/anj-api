import { OmitType } from '@nestjs/swagger'
import { EventDto } from './event.dto'

export class InsertDto extends OmitType(EventDto, ['eventId', 'createdAt']) {}
