import { NestFactory } from '@nestjs/core'
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify'
import { RootModule } from './root.module'
import { AppConfig } from './global/config/app.config'
import { ValidationPipe } from '@nestjs/common'

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    RootModule,
    new FastifyAdapter(),
  )

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      stopAtFirstError: true,
      transformOptions: {
        exposeDefaultValues: true,
      },
    }),
  )
  const config = app.get(AppConfig)
  await app.listen(config.port)
}
bootstrap().catch(console.error)
