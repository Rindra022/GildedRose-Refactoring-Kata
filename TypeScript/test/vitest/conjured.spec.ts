import { describe, expect, it } from 'vitest';
import { GildedRose, Item } from '@/gilded-rose';

describe('Conjured items', () => {
  it('degrades a Conjured item by two quality per day before its sell date', () => {
    const item = new Item('Conjured Mana Cake', 5, 10);

    new GildedRose([item]).updateQuality();

    expect(item).toMatchObject({ sellIn: 4, quality: 8 });
  });

  it('degrades a Conjured item by four quality per day after its sell date', () => {
    const item = new Item('Conjured Mana Cake', -1, 10);

    new GildedRose([item]).updateQuality();

    expect(item).toMatchObject({ sellIn: -2, quality: 6 });
  });

  it('never lets a Conjured item quality drop below zero', () => {
    // Before the rule exists this ends at 1; clamping the second decrease
    // to zero is what this test adds.
    const item = new Item('Conjured Mana Cake', -1, 3);

    new GildedRose([item]).updateQuality();

    expect(item).toMatchObject({ sellIn: -2, quality: 0 });
  });

  it('recognises every item whose name starts with Conjured', () => {
    const cake = new Item('Conjured Mana Cake', 5, 10);
    const blade = new Item('Conjured Dark Blade', 5, 10);

    new GildedRose([cake, blade]).updateQuality();

    expect(cake).toMatchObject({ sellIn: 4, quality: 8 });
    expect(blade).toMatchObject({ sellIn: 4, quality: 8 });
  });
});
