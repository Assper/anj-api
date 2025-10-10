import { DynamicModule } from '@nestjs/common'
import { CoreModuleOptions } from './interface'
import { AuthService, HubService } from './services'

export class CoreModule {
  static register({
    imports,
    providers = [],
  }: CoreModuleOptions): DynamicModule {
    return {
      global: true,
      module: CoreModule,
      imports,
      providers: [...providers, AuthService, HubService],
      exports: [AuthService, HubService],
    }
  }
}
