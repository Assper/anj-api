export const config = () => ({
  port: parseInt(process.env.PORT || ''),
  env: process.env.NODE_ENV,
})

export type Config = ReturnType<typeof config>
