import { OfferDetailsRoute, StorefrontRoute } from '@library/route-tokens';
import { param, segments } from '@sellgar/app';
import { Route, Router, ScreenAnimation } from '@sellgar/app/native';
import { ScreenLayout } from '@layout/screen';

export const createMobileRouter = (): Router =>
  new Router({
    routes: [
      new Route({
        token: StorefrontRoute,
        load: () => import('@module/storefront'),
        routes: [
          new Route({
            layouts: [ScreenLayout],
            token: OfferDetailsRoute,
            address: segments('offers', param('uuid')),
            load: () => import('@module/offer-details'),
            animation: ScreenAnimation.SlideFromRight,
          }),
        ],
      }),
    ],
  });
