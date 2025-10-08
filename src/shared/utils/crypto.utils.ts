import { Algorithm, hash, verify } from '@node-rs/argon2'

export const hashPassword = (password: string): Promise<string> => {
  return hash(password, { algorithm: Algorithm.Argon2id })
}

export const verifyPassword = async (
  password: string,
  hash: string,
): Promise<boolean> => {
  return verify(hash, password)
}
