export interface AuthTokenRepo {
  create(token: string, deviceId: string): Promise<void>
  isExist(token: string, deviceId: string): Promise<boolean>
}
