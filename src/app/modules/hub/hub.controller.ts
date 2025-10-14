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
import { ControllerModel, HubModel, RegisterHubDto } from 'src/core'
import { ControllerService, HubService } from 'src/core/services'
import { RegisterDto } from './dto/register.dto'
import { plainToInstance } from 'class-transformer'
import { ID } from 'src/shared/types/common'

@Controller('hubs')
export class HubController {
  constructor(
    private readonly hub: HubService,
    private readonly ctr: ControllerService,
    private readonly cls: ClsService<AppCls>,
  ) {}

  @Post('register')
  @UseGuards(AuthGuard)
  register(@Body() data: RegisterDto): Promise<HubModel> {
    const userId = this.cls.get('user.id')
    const dto = plainToInstance(RegisterHubDto, {
      ...data,
      userId,
    })
    return this.hub.register(dto)
  }

  @Get('')
  @UseGuards(AuthGuard)
  getAll(): Promise<HubModel[]> {
    return this.hub.getAll()
  }

  @Get(':id')
  @UseGuards(AuthGuard)
  async getById(@Param('id', ParseIntPipe) id: ID): Promise<HubModel> {
    const userId = this.cls.get('user.id')
    const hub = await this.hub.getById(id, userId)
    return hub
  }

  @Get(':id/controllers')
  @UseGuards(AuthGuard)
  async getControllers(
    @Param('id', ParseIntPipe) id: ID,
  ): Promise<ControllerModel[]> {
    // TODO: Add guard to check hub owner
    return await this.ctr.getByHub(id)
  }
}
