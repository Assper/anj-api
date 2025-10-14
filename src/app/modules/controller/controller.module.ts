import { Module } from '@nestjs/common'
import { CtrController } from './ctr.controller'

@Module({
  controllers: [CtrController],
})
export class ControllerModule {}
