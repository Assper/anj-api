import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { IsIn, IsInt, IsPositive } from 'class-validator'
import { validateConfig } from 'src/shared/utils/validate.utils'

@Injectable()
export class AppConfig {
  @IsPositive()
  @IsInt()
  readonly port: number

  @IsIn(['dev', 'stage', 'prod'])
  readonly env: 'dev' | 'stage' | 'prod'

  constructor(config: ConfigService) {
    this.env = config.getOrThrow('env')
    this.port = config.getOrThrow('port')
    validateConfig(this)
  }
}
