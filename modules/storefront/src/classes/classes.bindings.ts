import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { StorefrontController } from './controller/storefront/storefront.controller.ts';
import { StorefrontControllerInterface } from './controller/storefront/storefront-controller.interface.ts';

export class StorefrontBindings implements BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(StorefrontControllerInterface).to(StorefrontController).inSingletonScope();
  }
}
