import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  UseGuards,
} from '@nestjs/common'
import { ClsService } from 'nestjs-cls'
import { AuthGuard } from 'src/app/guards/auth.guard'
import { AppCls } from 'src/app/types/app-cls.type'
import {
  AddControllerDto,
  ControllerModel,
  ControllerService,
  AddControllerEventDto,
  ControllerEvent,
} from 'src/core'
import { ID } from 'src/shared/types/common'
import { AddEventDto, AddEventsDto } from './dto/add-events.dto'
import { instanceToPlain, plainToInstance } from 'class-transformer'

@Controller('controllers')
export class CtrController {
  constructor(
    private readonly ctr: ControllerService,
    private readonly cls: ClsService<AppCls>,
  ) {}

  @Post('register')
  @UseGuards(AuthGuard)
  async register(@Body() data: AddControllerDto): Promise<ControllerModel> {
    return await this.ctr.register(data)
  }

  @Get('')
  @UseGuards(AuthGuard)
  async getAll(): Promise<ControllerModel[]> {
    return await this.ctr.getAll()
  }

  @Get('events')
  @UseGuards(AuthGuard)
  async getEvents(): Promise<ControllerEvent[]> {
    return await this.ctr.getEvents()
  }

  @Get(':id')
  @UseGuards(AuthGuard)
  async getById(@Param('id', ParseIntPipe) id: ID): Promise<ControllerModel> {
    return await this.ctr.getById(id)
  }

  @Post(':id/events')
  @UseGuards(AuthGuard)
  async addEvents(
    @Param('id', ParseIntPipe) id: ID,
    @Body() { events }: AddEventsDto,
  ): Promise<{ success: true }> {
    await this.ctr.addEvents(
      events.map((item) =>
        plainToInstance(AddControllerEventDto, {
          ...(instanceToPlain(item) as AddEventDto),
          controllerId: id,
        } satisfies AddControllerEventDto),
      ),
    )
    return { success: true }
  }
}
