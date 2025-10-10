import { ID, UUID } from 'src/shared/types/common'
import { UserAuthModel } from '../models'

export interface AuthTokenRepo {
  create(deviceId: string, userId: ID): Promise<UUID>
  remove(token: string, deviceId: string): Promise<void>
  isExist(token: string, deviceId: string): Promise<boolean>
  getAuthToken(token: string, deviceId: string): Promise<UserAuthModel | null>
}
