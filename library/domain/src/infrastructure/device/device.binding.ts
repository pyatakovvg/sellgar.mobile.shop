import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { DeviceServiceInterface } from './device-service.interface.ts';
import { DeviceService } from './device.service.ts';

export class DeviceBinding extends BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    registry.bind(DeviceServiceInterface).to(DeviceService).inSingletonScope();
  }
}
