import { BaseItemUpdater } from './base-item-updater';

export const NORMAL_DEGRADATION_RATE = 1;
export const CONJURED_DEGRADATION_RATE = 2;

export class DegradingItemUpdater extends BaseItemUpdater {
  constructor(private readonly degradationRate: number) {
    super();
  }

  protected updateQuality(item): void {
    this.decreaseQuality(item, this.degradationRate);
  }

  protected updateQualityAfterExpiration(item): void {
    this.decreaseQuality(item, this.degradationRate);
  }
}
