import { Controller, Inject } from '@sellgar/app';

import { StoreServiceInterface, type StoreOfferResultEntity } from '@library/domain';

import { StorefrontControllerInterface } from './storefront-controller.interface.ts';

@Controller()
export class StorefrontController implements StorefrontControllerInterface {
  constructor(@Inject(StoreServiceInterface) private readonly storeService: StoreServiceInterface) {}

  loader(args: Parameters<StorefrontControllerInterface['loader']>[0]): Promise<StoreOfferResultEntity> {
    return this.storeService.getAll(undefined, undefined, args.signal);
  }
}
