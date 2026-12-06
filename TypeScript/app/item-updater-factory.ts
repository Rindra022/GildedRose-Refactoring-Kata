import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassUpdater } from './backstage-pass-updater';
import { CONJURED_DEGRADATION_RATE, DegradingItemUpdater, NORMAL_DEGRADATION_RATE } from './degrading-item-updater';
import { Item } from './item';
import { AGED_BRIE, BACKSTAGE_PASSES, CONJURED_PREFIX, SULFURAS } from './item-names';
import { ItemUpdater } from './item-updater';
import { SulfurasUpdater } from './sulfuras-updater';

export class ItemUpdaterFactory {
  updaterFor(item: Item): ItemUpdater {
    if (item == null) {
      throw new Error('Item must not be null.');
    }
    if (item.name == null) {
      throw new Error('Item name must not be null.');
    }

    if (item.name === AGED_BRIE) {
      return new AgedBrieUpdater();
    }
    if (item.name === BACKSTAGE_PASSES) {
      return new BackstagePassUpdater();
    }
    if (item.name === SULFURAS) {
      return new SulfurasUpdater();
    }
    if (item.name.indexOf(CONJURED_PREFIX) === 0) {
      return new DegradingItemUpdater(CONJURED_DEGRADATION_RATE);
    }
    return new DegradingItemUpdater(NORMAL_DEGRADATION_RATE);
  }
}
