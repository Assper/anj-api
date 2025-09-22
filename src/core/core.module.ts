import { DynamicModule } from '@nestjs/common'
import { CoreModuleOptions } from './interface'

export class CoreModule {
  static register({
    imports,
    providers = [],
  }: CoreModuleOptions): DynamicModule {
    return {
      global: true,
      module: CoreModule,
      imports,
      providers: [...providers],
    }
  }
}
