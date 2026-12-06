import { BaseItemUpdater } from './base-item-updater';

export class SulfurasUpdater extends BaseItemUpdater {
  protected updateSellIn(item): void {
    // Sulfuras never has to be sold and never ages.
  }
}
