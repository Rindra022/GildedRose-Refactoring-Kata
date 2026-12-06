import { Item } from './item';
import { ItemUpdaterFactory } from './item-updater-factory';

export { Item } from './item';

export class GildedRose {
  items: Array<Item>;

  private readonly updaterFactory: ItemUpdaterFactory;

  constructor(items = [] as Array<Item>) {
    if (items == null) {
      throw new Error('Inventory must not be null.');
    }

    this.items = items;
    this.updaterFactory = new ItemUpdaterFactory();
  }

  updateQuality() {
    for (const item of this.items) {
      this.updaterFactory.updaterFor(item).update(item);
    }

    return this.items;
  }
}
