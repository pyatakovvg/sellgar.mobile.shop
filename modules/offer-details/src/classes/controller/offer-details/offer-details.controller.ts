import { Controller, Inject } from '@sellgar/app';

import { StoreServiceInterface, type StoreOfferDetailsEntity } from '@library/domain';

import { OfferDetailsControllerInterface } from './offer-details-controller.interface.ts';

@Controller()
export class OfferDetailsController implements OfferDetailsControllerInterface {
  constructor(@Inject(StoreServiceInterface) private readonly storeService: StoreServiceInterface) {}

  loader(args: Parameters<OfferDetailsControllerInterface['loader']>[0]): Promise<StoreOfferDetailsEntity> {
    return this.storeService.findOfferByUuid(args.params.uuid, args.signal);
  }
}
