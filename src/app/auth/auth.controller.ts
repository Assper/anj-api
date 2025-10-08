import { Body, Controller, Post } from '@nestjs/common'
import { UserAuthModel, UserLoginDTO } from 'src/core'
import { AuthService } from 'src/core/services'

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post('register')
  register(@Body() data: UserLoginDTO): Promise<UserAuthModel> {
    return this.auth.register(data)
  }

  @Post('login')
  login(@Body() data: UserLoginDTO): Promise<UserAuthModel> {
    return this.auth.login(data)
  }
}
