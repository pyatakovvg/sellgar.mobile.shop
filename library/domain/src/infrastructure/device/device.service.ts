import { Inject, Injectable } from '@sellgar/app';
import { uuid } from '@utils/generate';

import { StorageServiceInterface } from '../storage';
import { DeviceServiceInterface } from './device-service.interface.ts';

const DEVICE_ID_KEY = 'deviceUuid';

@Injectable()
export class DeviceService implements DeviceServiceInterface {
  private readonly uniqueId: string;

  constructor(@Inject(StorageServiceInterface) storage: StorageServiceInterface) {
    const stored = storage.getItem(DEVICE_ID_KEY);

    this.uniqueId = stored || uuid();

    if (!stored) storage.setItem(DEVICE_ID_KEY, this.uniqueId);
  }

  getUniqueId(): string {
    return this.uniqueId;
  }
}
