import { BindingModuleInterface, type BindingRegistryInterface } from '@sellgar/app';
import { DomainBinding } from '@library/domain';
import { PUBLIC_CLIENT_GATEWAY_URL, PUBLIC_SOCKET_GATEWAY_URL, PUBLIC_CDN_IMAGES_URL } from '@config/env';

export class MobileBindings implements BindingModuleInterface {
  register(registry: BindingRegistryInterface): void {
    new DomainBinding(
      PUBLIC_CLIENT_GATEWAY_URL,
      PUBLIC_SOCKET_GATEWAY_URL,
      {},
      PUBLIC_CLIENT_GATEWAY_URL,
      PUBLIC_CDN_IMAGES_URL,
    ).register(registry);
  }
}
