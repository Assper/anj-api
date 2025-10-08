import { InternalServerErrorException } from '@nestjs/common'
import { validateSync } from 'class-validator'

export const validateConfig = (object: object) => {
  const errors = validateSync(object, { enableDebugMessages: true })
  if (errors.length) {
    throw new InternalServerErrorException(errors)
  }
}
