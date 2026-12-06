import { Item } from './item';
import { ItemUpdater } from './item-updater';
import { decreaseQuality, increaseQuality } from './quality';

/**
 * Template method: the order of the daily phases is fixed here, subclasses
 * only provide what differs.
 */
export abstract class BaseItemUpdater implements ItemUpdater {
  update(item: Item): void {
    this.updateQuality(item);
    this.updateSellIn(item);
    if (this.isExpired(item)) {
      this.updateQualityAfterExpiration(item);
    }
  }

  protected updateQuality(item: Item): void {}

  protected updateSellIn(item: Item): void {
    item.sellIn = item.sellIn - 1;
  }

  protected updateQualityAfterExpiration(item: Item): void {}

  protected isExpired(item: Item): boolean {
    return item.sellIn < 0;
  }

  protected increaseQuality(item: Item, amount = 1): void {
    increaseQuality(item, amount);
  }

  protected decreaseQuality(item: Item, amount = 1): void {
    decreaseQuality(item, amount);
  }
}
