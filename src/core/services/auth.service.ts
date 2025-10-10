import { Inject, Injectable, UnauthorizedException } from '@nestjs/common'
import { UserLoginDTO } from '../dto'
import { UserAuthModel } from '../models/user.model'
import { AUTH_TOKEN_REPO, USER_REPO } from '../providers'
import type { UserRepo, AuthTokenRepo } from '../interface'
import { plainToInstance } from 'class-transformer'
import { hashPassword, verifyPassword } from 'src/shared/utils/crypto.utils'
import { AuthTokenDto } from '../dto/auth-token.dto'

@Injectable()
export class AuthService {
  constructor(
    @Inject(USER_REPO) private readonly users: UserRepo,
    @Inject(AUTH_TOKEN_REPO) private readonly authTokens: AuthTokenRepo,
  ) {}

  async register(data: UserLoginDTO): Promise<UserAuthModel> {
    const user = await this.users.create({
      ...data,
      password: await hashPassword(data.password),
    })
    const token = await this.authTokens.create(data.deviceId, user.id)
    return plainToInstance(UserAuthModel, {
      token,
      user,
    })
  }

  async login(data: UserLoginDTO): Promise<UserAuthModel> {
    const user = await this.users.getByEmail(data.email)
    if (!user) throw new UnauthorizedException('Invalid Creds')

    const isValidPass = await verifyPassword(data.password, user.password)
    if (!isValidPass) throw new UnauthorizedException('Invalid Creds')

    const token = await this.authTokens.create(data.deviceId, user.id)
    return plainToInstance(UserAuthModel, {
      token,
      user,
    })
  }

  async logout({ token, deviceId }: AuthTokenDto): Promise<void> {
    await this.authTokens.remove(token, deviceId)
  }

  async getAuthToken({
    token,
    deviceId,
  }: AuthTokenDto): Promise<UserAuthModel | null> {
    const authToken = await this.authTokens.getAuthToken(token, deviceId)
    return authToken
  }
}
