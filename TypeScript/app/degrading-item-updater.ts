import { BaseItemUpdater } from './base-item-updater';

export class DegradingItemUpdater extends BaseItemUpdater {
  protected updateQuality(item): void {
    this.decreaseQuality(item);
  }

  protected updateQualityAfterExpiration(item): void {
    this.decreaseQuality(item);
  }
}
