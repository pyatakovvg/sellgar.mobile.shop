import { UseBindings } from '@sellgar/app';
import { Module } from '@sellgar/app/native';

import { StorefrontBindings } from './classes/classes.bindings.ts';
import { ModuleView } from './view/module.view.tsx';

@UseBindings(StorefrontBindings)
@Module({ view: ModuleView })
export class StorefrontModule {}
