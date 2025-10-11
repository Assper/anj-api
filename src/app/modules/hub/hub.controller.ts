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
import { HubModel, RegisterHubDto } from 'src/core'
import { HubService } from 'src/core/services'
import { RegisterDto } from './dto/register.dto'
import { plainToInstance } from 'class-transformer'

@Controller('hubs')
export class HubController {
  constructor(
    private readonly hub: HubService,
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
  async getById(@Param(ParseIntPipe) id: number): Promise<HubModel> {
    const userId = this.cls.get('user.id')
    const hub = await this.hub.getById(id, userId)
    return hub
  }
}
