import { ID } from 'src/shared/types/common'
import { UserModel } from '../models/user.model'
import { UserLoginDTO } from '../dto'

export interface UserRepo {
  isExist(email: string): Promise<boolean>
  getById(id: ID): Promise<UserModel>
  getByEmail(email: string): Promise<UserModel>
  create(data: UserLoginDTO): Promise<UserModel>
}
