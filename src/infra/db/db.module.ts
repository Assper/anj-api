import { Module, Provider } from '@nestjs/common'
import { PrismaService } from './prisma.service'
import { AuthTokenRepo } from './repos/auth-token.repo'
import { AUTH_TOKEN_REPO, USER_REPO } from 'src/core'
import { UserRepo } from './repos/users.repo'

const repos: Provider[] = [
  {
    provide: AUTH_TOKEN_REPO,
    useClass: AuthTokenRepo,
  },
  {
    provide: USER_REPO,
    useClass: UserRepo,
  },
]

@Module({
  providers: [PrismaService, ...repos],
  exports: repos,
})
export class DbModule {}
