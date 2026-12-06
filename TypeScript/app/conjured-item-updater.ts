import { BaseItemUpdater } from './base-item-updater';

const CONJURED_DEGRADATION_PER_DAY = 2;

export class ConjuredItemUpdater extends BaseItemUpdater {
  protected updateQuality(item): void {
    this.decreaseQuality(item, CONJURED_DEGRADATION_PER_DAY);
  }

  protected updateQualityAfterExpiration(item): void {
    this.decreaseQuality(item, CONJURED_DEGRADATION_PER_DAY);
  }
}
