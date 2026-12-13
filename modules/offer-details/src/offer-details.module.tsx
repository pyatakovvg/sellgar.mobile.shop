import { UseBindings } from '@sellgar/app';
import { Module } from '@sellgar/app/native';

import { OfferDetailsBindings } from './classes/classes.bindings.ts';
import { ModuleView } from './view/module.view.tsx';

@UseBindings(OfferDetailsBindings)
@Module({ view: ModuleView })
export class OfferDetailsModule {}
