import { Module, Provider } from '@nestjs/common'
import { PrismaService } from './prisma.service'
import { AuthTokenRepo } from './repos/auth-token.repo'
import { AUTH_TOKEN_REPO, CONTROLLER_REPO, HUB_REPO, USER_REPO } from 'src/core'
import { UserRepo } from './repos/users.repo'
import { HubRepo } from './repos/hub.repo'
import { ControllerRepo } from './repos/controller.repo'

const repos: Provider[] = [
  {
    provide: AUTH_TOKEN_REPO,
    useClass: AuthTokenRepo,
  },
  {
    provide: USER_REPO,
    useClass: UserRepo,
  },
  {
    provide: HUB_REPO,
    useClass: HubRepo,
  },
  {
    provide: CONTROLLER_REPO,
    useClass: ControllerRepo,
  },
]

@Module({
  providers: [PrismaService, ...repos],
  exports: repos,
})
export class DbModule {}
