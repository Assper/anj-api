import { Module } from '@nestjs/common'
import { ConfigModule } from './global/config/config.module'
import { CoreModule } from './core'
import { AppModule } from './app/app.module'
import { DbModule } from './infra/db/db.module'

@Module({
  imports: [
    ConfigModule,
    AppModule,
    CoreModule.register({ imports: [DbModule] }),
  ],
})
export class RootModule {}
