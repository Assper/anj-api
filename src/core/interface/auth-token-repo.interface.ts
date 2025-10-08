import { ID, UUID } from 'src/shared/types/common'

export interface AuthTokenRepo {
  create(deviceId: string, userId: ID): Promise<UUID>
  isExist(token: string, deviceId: string): Promise<boolean>
}
