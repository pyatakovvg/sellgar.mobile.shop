import { Initializer, type RuntimeContextInterface, type ApplicationInitializerInterface } from '@sellgar/app';

@Initializer()
export class ResolveSessionInitializer implements ApplicationInitializerInterface {
  execute(context: RuntimeContextInterface): void {
    context.session.setAnonymous();
  }
}
