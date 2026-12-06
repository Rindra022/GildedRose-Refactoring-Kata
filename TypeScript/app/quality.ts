import { Item } from './item';

export const MIN_QUALITY = 0;
export const MAX_QUALITY = 50;

export function increaseQuality(item: Item, amount = 1): void {
  if (item.quality < MAX_QUALITY) {
    item.quality = Math.min(MAX_QUALITY, item.quality + amount);
  }
}

export function decreaseQuality(item: Item, amount = 1): void {
  if (item.quality > MIN_QUALITY) {
    item.quality = Math.max(MIN_QUALITY, item.quality - amount);
  }
}
