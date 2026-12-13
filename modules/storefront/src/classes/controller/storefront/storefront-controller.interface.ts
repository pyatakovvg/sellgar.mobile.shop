import type { ControllerArgs, RuntimeController } from '@sellgar/app';

import type { StoreOfferResultEntity } from '@library/domain';

export abstract class StorefrontControllerInterface implements RuntimeController {
  abstract loader(args: ControllerArgs): Promise<StoreOfferResultEntity>;
}
