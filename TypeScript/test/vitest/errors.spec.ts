import { describe, expect, it } from 'vitest';
import { GildedRose, Item } from '@/gilded-rose';

describe('Gilded Rose explicit errors', () => {
  it('rejects a null inventory', () => {
    expect(() => new GildedRose(null as unknown as Item[])).toThrow('Inventory must not be null.');
  });

  it('rejects a null item in the inventory', () => {
    const gildedRose = new GildedRose([null as unknown as Item]);

    expect(() => gildedRose.updateQuality()).toThrow('Item must not be null.');
  });

  it('rejects an item whose name is null', () => {
    const item = new Item(null as unknown as string, 5, 10);

    expect(() => new GildedRose([item]).updateQuality()).toThrow('Item name must not be null.');
  });
});
