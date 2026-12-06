export const AGED_BRIE = 'Aged Brie';
export const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
export const SULFURAS = 'Sulfuras, Hand of Ragnaros';

export const MIN_QUALITY = 0;
export const MAX_QUALITY = 50;

export const BACKSTAGE_DOUBLE_INCREASE_THRESHOLD = 11;
export const BACKSTAGE_TRIPLE_INCREASE_THRESHOLD = 6;

export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

enum ItemType {
  AgedBrie,
  BackstagePass,
  Normal,
}

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      if (this.isSulfuras(item)) {
        continue;
      }

      this.updateQualityForToday(item);
      this.updateSellIn(item);
      if (this.isExpired(item)) {
        this.updateQualityAfterExpiration(item);
      }
    }

    return this.items;
  }

  private updateQualityForToday(item: Item): void {
    switch (this.typeOf(item)) {
      case ItemType.AgedBrie:
        this.increaseQuality(item);
        break;
      case ItemType.BackstagePass:
        this.increaseQuality(item);
        if (item.sellIn < BACKSTAGE_DOUBLE_INCREASE_THRESHOLD) {
          this.increaseQuality(item);
        }
        if (item.sellIn < BACKSTAGE_TRIPLE_INCREASE_THRESHOLD) {
          this.increaseQuality(item);
        }
        break;
      case ItemType.Normal:
        this.decreaseQuality(item);
        break;
    }
  }

  private updateSellIn(item: Item): void {
    item.sellIn = item.sellIn - 1;
  }

  private updateQualityAfterExpiration(item: Item): void {
    switch (this.typeOf(item)) {
      case ItemType.AgedBrie:
        this.increaseQuality(item);
        break;
      case ItemType.BackstagePass:
        item.quality = 0;
        break;
      case ItemType.Normal:
        this.decreaseQuality(item);
        break;
    }
  }

  private typeOf(item: Item): ItemType {
    if (this.isAgedBrie(item)) {
      return ItemType.AgedBrie;
    }
    if (this.isBackstagePass(item)) {
      return ItemType.BackstagePass;
    }
    return ItemType.Normal;
  }

  private increaseQuality(item: Item): void {
    if (item.quality < MAX_QUALITY) {
      item.quality = item.quality + 1;
    }
  }

  private decreaseQuality(item: Item): void {
    if (item.quality > MIN_QUALITY) {
      item.quality = item.quality - 1;
    }
  }

  private isAgedBrie(item: Item): boolean {
    return item.name === AGED_BRIE;
  }

  private isBackstagePass(item: Item): boolean {
    return item.name === BACKSTAGE_PASSES;
  }

  private isSulfuras(item: Item): boolean {
    return item.name === SULFURAS;
  }

  private isExpired(item: Item): boolean {
    return item.sellIn < 0;
  }
}
