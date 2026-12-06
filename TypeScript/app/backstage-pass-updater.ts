import { BaseItemUpdater } from './base-item-updater';
import { BACKSTAGE_DOUBLE_INCREASE_THRESHOLD, BACKSTAGE_TRIPLE_INCREASE_THRESHOLD } from './item-names';

export class BackstagePassUpdater extends BaseItemUpdater {
  protected updateQuality(item): void {
    this.increaseQuality(item);
    if (item.sellIn < BACKSTAGE_DOUBLE_INCREASE_THRESHOLD) {
      this.increaseQuality(item);
    }
    if (item.sellIn < BACKSTAGE_TRIPLE_INCREASE_THRESHOLD) {
      this.increaseQuality(item);
    }
  }

  protected updateQualityAfterExpiration(item): void {
    item.quality = 0;
  }
}
