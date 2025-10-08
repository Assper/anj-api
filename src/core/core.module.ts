import { DynamicModule } from '@nestjs/common'
import { CoreModuleOptions } from './interface'
import { AuthService } from './services'

export class CoreModule {
  static register({
    imports,
    providers = [],
  }: CoreModuleOptions): DynamicModule {
    return {
      global: true,
      module: CoreModule,
      imports,
      providers: [...providers, AuthService],
      exports: [AuthService],
    }
  }
}
