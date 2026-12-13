import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';

import { ConfigBinding } from '../infrastructure/config/config.binding.ts';
import { DeviceBinding } from '../infrastructure/device/device.binding.ts';
import { DeviceInfoBinding } from '../infrastructure/device-info/device-info.binding.ts';
import { HttpClientBinding } from '../infrastructure/http-client/http-client.binding.ts';
import { StorageBinding } from '../infrastructure/storage/storage.binding.ts';
import { CartBinding } from './cart/cart.binding.ts';
import { OrderBinding } from './order/order.binding.ts';
import { StoreBinding } from './store/store.binding.ts';

export class DomainBinding extends BindingModuleInterface {
  constructor(
    private readonly gatewayUrl: string,
    private readonly socketGatewayUrl: string,
    private readonly sessionHeaders: Readonly<Record<string, string>> = {},
    private readonly publicGatewayUrl: string = gatewayUrl,
    private readonly cdnImagesUrl?: string,
  ) {
    super();
  }

  register(registry: BindingRegistryInterface): void {
    new StorageBinding().register(registry);
    new DeviceBinding().register(registry);
    new DeviceInfoBinding().register(registry);
    new ConfigBinding(this.gatewayUrl, this.socketGatewayUrl, this.publicGatewayUrl, this.cdnImagesUrl).register(
      registry,
    );
    new HttpClientBinding(this.sessionHeaders).register(registry);
    new StoreBinding().register(registry);
    new CartBinding().register(registry);
    new OrderBinding().register(registry);
  }
}
