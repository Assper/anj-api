import { Expose } from 'class-transformer'

export class SuccessResponse {
  @Expose()
  readonly status: 'success'
}
