import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common'
import { AuthModule } from './modules/auth/auth.module'
import { HubModule } from './modules/hub/hub.module'
import { ClsModule } from 'nestjs-cls'
import { RequestMiddleware } from './middlewares/request.middleware'
import { ControllerModule } from './modules/controller/controller.module'

@Module({
  imports: [
    ClsModule.forRoot({
      global: true,
      middleware: { mount: true },
    }),
    AuthModule,
    HubModule,
    ControllerModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestMiddleware).forRoutes('*')
  }
}
