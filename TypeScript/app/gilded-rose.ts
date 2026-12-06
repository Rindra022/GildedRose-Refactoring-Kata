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

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      if (!this.isAgedBrie(item) && !this.isBackstagePass(item)) {
        if (item.quality > MIN_QUALITY) {
          if (!this.isSulfuras(item)) {
            this.decreaseQuality(item);
          }
        }
      } else {
        this.increaseQuality(item);
        if (this.isBackstagePass(item)) {
          if (item.sellIn < BACKSTAGE_DOUBLE_INCREASE_THRESHOLD) {
            this.increaseQuality(item);
          }
          if (item.sellIn < BACKSTAGE_TRIPLE_INCREASE_THRESHOLD) {
            this.increaseQuality(item);
          }
        }
      }
      if (!this.isSulfuras(item)) {
        item.sellIn = item.sellIn - 1;
      }
      if (this.isExpired(item)) {
        if (!this.isAgedBrie(item)) {
          if (!this.isBackstagePass(item)) {
            if (item.quality > MIN_QUALITY) {
              if (!this.isSulfuras(item)) {
                this.decreaseQuality(item);
              }
            }
          } else {
            item.quality = 0;
          }
        } else {
          this.increaseQuality(item);
        }
      }
    }

    return this.items;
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
