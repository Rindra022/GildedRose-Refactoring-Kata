import { BaseItemUpdater } from './base-item-updater';

export class AgedBrieUpdater extends BaseItemUpdater {
  protected updateQuality(item): void {
    this.increaseQuality(item);
  }

  protected updateQualityAfterExpiration(item): void {
    this.increaseQuality(item);
  }
}
