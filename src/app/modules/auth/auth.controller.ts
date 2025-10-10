import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common'
import { ClsService } from 'nestjs-cls'
import { AuthToken } from 'src/app/decorators/auth-token.decorator'
import { AppCls } from 'src/app/types/app-cls.type'
import { SuccessResponse, UserAuthModel, UserLoginDTO } from 'src/core'
import { AuthTokenDto } from 'src/core/dto/auth-token.dto'
import { AuthService } from 'src/core/services'

@Controller('auth')
export class AuthController {
  constructor(
    private readonly auth: AuthService,
    private readonly cls: ClsService<AppCls>,
  ) {}

  @Post('register')
  register(@Body() data: UserLoginDTO): Promise<UserAuthModel> {
    return this.auth.register(data)
  }

  @Post('login')
  login(@Body() data: UserLoginDTO): Promise<UserAuthModel> {
    return this.auth.login(data)
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  async logout(@AuthToken() data: AuthTokenDto): Promise<SuccessResponse> {
    await this.auth.logout(data)
    return { status: 'success' }
  }
}
