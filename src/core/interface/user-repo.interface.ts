import { ID } from 'src/shared/types/common'
import { UserModel } from '../models/user.model'
import { UserLoginDTO } from '../dto'

export interface UserRepo {
  isExist(email: string): Promise<boolean>
  getById(id: ID): Promise<UserModel | null>
  getByEmail(email: string): Promise<UserModel | null>
  create(data: UserLoginDTO): Promise<UserModel>
}
