import { ID, UUID } from 'src/shared/types/common'

export interface AuthTokenRepo {
  create(deviceId: string, userId: ID): Promise<UUID>
  remove(token: string, deviceId: string): Promise<void>
  isExist(token: string, deviceId: string): Promise<boolean>
}
