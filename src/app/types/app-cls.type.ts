import { ClsStore } from 'nestjs-cls'
import { UserModel } from 'src/core'

export type AppCls = ClsStore & {
  requestId: string
  token?: string
  deviceId?: string
  user?: UserModel
}
