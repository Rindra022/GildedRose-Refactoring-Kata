import { describe, expect, it } from 'vitest';
import { GildedRose, Item } from '@/gilded-rose';

/**
 * Characterization tests: they describe the behaviour of the original
 * `updateQuality()` implementation, not the behaviour we would like it to have.
 * They are the safety net for the refactoring that follows.
 */
describe('Gilded Rose characterization', () => {
  it('degrades a normal item by one quality per day before its sell date', () => {
    const item = new Item('+5 Dexterity Vest', 10, 20);

    new GildedRose([item]).updateQuality();

    expect(item).toMatchObject({ sellIn: 9, quality: 19 });
  });

  it('decreases sellIn by one day for a normal item', () => {
    const item = new Item('+5 Dexterity Vest', 10, 20);

    new GildedRose([item]).updateQuality();

    expect(item.sellIn).toBe(9);
  });

  it('degrades a normal item twice as fast after its sell date', () => {
    const item = new Item('+5 Dexterity Vest', 0, 10);

    new GildedRose([item]).updateQuality();

    expect(item).toMatchObject({ sellIn: -1, quality: 8 });
  });

  it('never lets a normal item quality drop below zero', () => {
    const item = new Item('+5 Dexterity Vest', 5, 0);

    new GildedRose([item]).updateQuality();

    expect(item.quality).toBe(0);
  });

  it('increases Aged Brie quality by one per day before its sell date', () => {
    const item = new Item('Aged Brie', 2, 0);

    new GildedRose([item]).updateQuality();

    expect(item).toMatchObject({ sellIn: 1, quality: 1 });
  });

  it('increases Aged Brie quality by two per day after its sell date', () => {
    const item = new Item('Aged Brie', 0, 10);

    new GildedRose([item]).updateQuality();

    expect(item).toMatchObject({ sellIn: -1, quality: 12 });
  });

  it('never lets Aged Brie quality exceed fifty', () => {
    const item = new Item('Aged Brie', 5, 49);

    new GildedRose([item]).updateQuality();

    expect(item.quality).toBe(50);
  });

  it('leaves Sulfuras quality and sellIn unchanged', () => {
    const item = new Item('Sulfuras, Hand of Ragnaros', 0, 80);

    new GildedRose([item]).updateQuality();

    expect(item).toMatchObject({ sellIn: 0, quality: 80 });
  });

  it('increases backstage pass quality by one when more than ten days remain', () => {
    const item = new Item('Backstage passes to a TAFKAL80ETC concert', 15, 20);

    new GildedRose([item]).updateQuality();

    expect(item.quality).toBe(21);
  });

  it('increases backstage pass quality by two when between six and ten days remain', () => {
    const item = new Item('Backstage passes to a TAFKAL80ETC concert', 10, 20);

    new GildedRose([item]).updateQuality();

    expect(item.quality).toBe(22);
  });

  it('increases backstage pass quality by three when five days or fewer remain', () => {
    const item = new Item('Backstage passes to a TAFKAL80ETC concert', 5, 20);

    new GildedRose([item]).updateQuality();

    expect(item.quality).toBe(23);
  });

  it('drops backstage pass quality to zero after the concert', () => {
    const item = new Item('Backstage passes to a TAFKAL80ETC concert', 0, 20);

    new GildedRose([item]).updateQuality();

    expect(item).toMatchObject({ sellIn: -1, quality: 0 });
  });

  it('never lets backstage pass quality exceed fifty far from the concert', () => {
    const item = new Item('Backstage passes to a TAFKAL80ETC concert', 11, 49);

    new GildedRose([item]).updateQuality();

    expect(item.quality).toBe(50);
  });

  it('never lets backstage pass quality exceed fifty near the concert', () => {
    const item = new Item('Backstage passes to a TAFKAL80ETC concert', 5, 49);

    new GildedRose([item]).updateQuality();

    expect(item.quality).toBe(50);
  });

  it('decreases sellIn by one day for a backstage pass', () => {
    const item = new Item('Backstage passes to a TAFKAL80ETC concert', 15, 20);

    new GildedRose([item]).updateQuality();

    expect(item.sellIn).toBe(14);
  });

  it('keeps a normal item at zero quality after its sell date', () => {
    // The only characterization test replaced by Step 5: Conjured items used
    // to behave like normal items, and that behaviour is changed on purpose.
    const item = new Item('+5 Dexterity Vest', -1, 0);

    new GildedRose([item]).updateQuality();

    expect(item).toMatchObject({ sellIn: -2, quality: 0 });
  });

  it('updates every item in the inventory', () => {
    const vest = new Item('+5 Dexterity Vest', 10, 20);
    const brie = new Item('Aged Brie', 2, 0);

    new GildedRose([vest, brie]).updateQuality();

    expect(vest).toMatchObject({ sellIn: 9, quality: 19 });
    expect(brie).toMatchObject({ sellIn: 1, quality: 1 });
  });

  it('returns the inventory after updating it', () => {
    const items = [new Item('+5 Dexterity Vest', 10, 20)];
    const gildedRose = new GildedRose(items);

    expect(gildedRose.updateQuality()).toBe(items);
  });

  it('treats unknown item names like normal items', () => {
    const item = new Item('Elixir of the Mongoose', 5, 7);

    new GildedRose([item]).updateQuality();

    expect(item).toMatchObject({ sellIn: 4, quality: 6 });
  });
});
