import { Module, Provider } from '@nestjs/common'
import { CONTROLLER_EVENT } from 'src/core'
import { McEventsService } from './mc-events.service'
import { McEventsRepo } from './mc-events.repo'

const repos: Provider[] = [
  {
    provide: CONTROLLER_EVENT,
    useClass: McEventsService,
  },
]

@Module({
  providers: [McEventsRepo, ...repos],
  exports: repos,
})
export class McEventsModule {}
