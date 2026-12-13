import type { ControllerArgs, RuntimeController, WithParams } from '@sellgar/app';

import type { StoreOfferDetailsEntity } from '@library/domain';

export abstract class OfferDetailsControllerInterface implements RuntimeController {
  abstract loader(args: ControllerArgs<WithParams<{ uuid: string }>>): Promise<StoreOfferDetailsEntity>;
}
