import { Global, Module } from '@nestjs/common'
import { ConfigModule as NestConfigModule } from '@nestjs/config'
import { config } from './config'
import { AppConfig } from './app.config'
import { ClickHouseConfig } from './clickhouse.config'

const configs = [AppConfig, ClickHouseConfig]

@Global()
@Module({
  imports: [NestConfigModule.forRoot({ load: [config] })],
  providers: configs,
  exports: configs,
})
export class ConfigModule {}
