import { UseBindings } from '@sellgar/app';
import { Application, type ApplicationConfiguratorInterface } from '@sellgar/app/native';

import { MainLayout } from '@layout/main';

import { MobileBindings } from './bindings';
import { Exception } from './components/exception';
import { Fallback } from './components/fallback';
import { Status } from './components/status';
import { ResolveSessionInitializer } from './initializers';
import { createMobileRouter } from './routes';

@UseBindings(MobileBindings)
export class MobileApplication extends Application {
  protected configure(app: ApplicationConfiguratorInterface): void {
    app.layouts([MainLayout]);

    app.components({
      exception: <Exception />,
      failed: <Exception />,
      fallback: <Fallback />,
      forbidden: <Status title="Нет доступа" />,
      notFound: <Status title="Страница не найдена" />,
      splash: <Fallback />,
    });

    app.initializers([ResolveSessionInitializer]);
    app.router(createMobileRouter());
  }
}
