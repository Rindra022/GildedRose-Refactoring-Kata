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
  private static readonly MIN_QUALITY = 0;
  private static readonly MAX_QUALITY = 50;
  private static readonly AGED_BRIE = 'Aged Brie';
  private static readonly BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
  private static readonly SULFURAS = 'Sulfuras, Hand of Ragnaros';
  private static readonly CONJURED_PREFIX = 'Conjured';

  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality(): Array<Item> {
    for (const item of this.items) {
      this.updateItem(item);
    }

    return this.items;
  }

  private updateItem(item: Item): void {
    if (item.name === GildedRose.SULFURAS) {
      return;
    }

    if (item.name === GildedRose.AGED_BRIE) {
      this.updateAgedBrie(item);
    } else if (item.name === GildedRose.BACKSTAGE_PASSES) {
      this.updateBackstagePass(item);
    } else if (this.isConjured(item)) {
      this.updateConjuredItem(item);
    } else {
      this.updateNormalItem(item);
    }
  }

  private updateNormalItem(item: Item): void {
    this.decreaseQuality(item, 1);
    this.decrementSellIn(item);

    if (item.sellIn < 0) {
      this.decreaseQuality(item, 1);
    }
  }

  private updateAgedBrie(item: Item): void {
    this.increaseQuality(item, 1);
    this.decrementSellIn(item);

    if (item.sellIn < 0) {
      this.increaseQuality(item, 1);
    }
  }

  private updateBackstagePass(item: Item): void {
    this.increaseQuality(item, 1);

    if (item.sellIn < 11) {
      this.increaseQuality(item, 1);
    }

    if (item.sellIn < 6) {
      this.increaseQuality(item, 1);
    }

    this.decrementSellIn(item);

    if (item.sellIn < 0) {
      item.quality = GildedRose.MIN_QUALITY;
    }
  }

  private updateConjuredItem(item: Item): void {
    this.decreaseQuality(item, 2);
    this.decrementSellIn(item);

    if (item.sellIn < 0) {
      this.decreaseQuality(item, 2);
    }
  }

  private decrementSellIn(item: Item): void {
    item.sellIn -= 1;
  }

  private increaseQuality(item: Item, amount: number): void {
    item.quality = Math.min(GildedRose.MAX_QUALITY, item.quality + amount);
  }

  private decreaseQuality(item: Item, amount: number): void {
    item.quality = Math.max(GildedRose.MIN_QUALITY, item.quality - amount);
  }

  private isConjured(item: Item): boolean {
    return item.name.indexOf(GildedRose.CONJURED_PREFIX) === 0;
  }
}
