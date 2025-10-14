export const config = () => ({
  port: parseInt(process.env.PORT || ''),
  env: process.env.NODE_ENV,
  clickhouse: {
    url: process.env.CLICKHOUSE_URL,
    user: process.env.CLICKHOUSE_USER,
    password: process.env.CLICKHOUSE_PASSWORD,
  },
})

export type Config = ReturnType<typeof config>
