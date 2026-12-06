import { AgedBrieUpdater } from './aged-brie-updater';
import { BackstagePassUpdater } from './backstage-pass-updater';
import { DegradingItemUpdater } from './degrading-item-updater';
import { Item } from './item';
import { AGED_BRIE, BACKSTAGE_PASSES, SULFURAS } from './item-names';
import { ItemUpdater } from './item-updater';
import { SulfurasUpdater } from './sulfuras-updater';

export class ItemUpdaterFactory {
  updaterFor(item: Item): ItemUpdater {
    if (item.name === AGED_BRIE) {
      return new AgedBrieUpdater();
    }
    if (item.name === BACKSTAGE_PASSES) {
      return new BackstagePassUpdater();
    }
    if (item.name === SULFURAS) {
      return new SulfurasUpdater();
    }
    return new DegradingItemUpdater();
  }
}
