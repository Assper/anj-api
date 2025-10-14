import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { IsNotEmpty, IsString, IsUrl } from 'class-validator'
import { validateConfig } from 'src/shared/utils/validate.utils'

@Injectable()
export class ClickHouseConfig {
  @IsUrl()
  readonly url: string

  @IsString()
  @IsNotEmpty()
  readonly user: string

  @IsString()
  @IsNotEmpty()
  readonly password: string

  constructor(config: ConfigService) {
    this.url = config.getOrThrow('clickhouse.url')
    this.user = config.getOrThrow('clickhouse.user')
    this.password = config.getOrThrow('clickhouse.password')
    validateConfig(this)
  }
}
