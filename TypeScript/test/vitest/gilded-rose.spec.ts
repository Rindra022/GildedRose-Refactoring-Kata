import { Item, GildedRose } from '@/gilded-rose';

describe('Gilded Rose', () => {
  it('lets a normal item lose one quality point per day', () => {
    const item = updateOneDay(new Item('+5 Dexterity Vest', 10, 20));

    expect(item.sellIn).toBe(9);
    expect(item.quality).toBe(19);
  });

  it('lets a normal item lose two quality points after its sell date', () => {
    const item = updateOneDay(new Item('+5 Dexterity Vest', 0, 20));

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(18);
  });

  it('never lets a normal item quality go below zero', () => {
    const item = updateOneDay(new Item('+5 Dexterity Vest', 5, 0));

    expect(item.sellIn).toBe(4);
    expect(item.quality).toBe(0);
  });

  it('increases aged brie quality', () => {
    const item = updateOneDay(new Item('Aged Brie', 2, 0));

    expect(item.sellIn).toBe(1);
    expect(item.quality).toBe(1);
  });

  it('increases aged brie quality twice as fast after the sell date', () => {
    const item = updateOneDay(new Item('Aged Brie', 0, 0));

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(2);
  });

  it('caps aged brie quality at fifty', () => {
    const item = updateOneDay(new Item('Aged Brie', 5, 50));

    expect(item.sellIn).toBe(4);
    expect(item.quality).toBe(50);
  });

  it('never changes sulfuras', () => {
    const item = updateOneDay(new Item('Sulfuras, Hand of Ragnaros', 0, 80));

    expect(item.sellIn).toBe(0);
    expect(item.quality).toBe(80);
  });

  it('increases backstage pass quality by one when more than ten days remain', () => {
    const item = updateOneDay(new Item('Backstage passes to a TAFKAL80ETC concert', 15, 20));

    expect(item.sellIn).toBe(14);
    expect(item.quality).toBe(21);
  });

  it('increases backstage pass quality by two when ten days or less remain', () => {
    const item = updateOneDay(new Item('Backstage passes to a TAFKAL80ETC concert', 10, 20));

    expect(item.sellIn).toBe(9);
    expect(item.quality).toBe(22);
  });

  it('increases backstage pass quality by three when five days or less remain', () => {
    const item = updateOneDay(new Item('Backstage passes to a TAFKAL80ETC concert', 5, 20));

    expect(item.sellIn).toBe(4);
    expect(item.quality).toBe(23);
  });

  it('drops backstage pass quality to zero after the concert', () => {
    const item = updateOneDay(new Item('Backstage passes to a TAFKAL80ETC concert', 0, 20));

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(0);
  });

  it('caps backstage pass quality at fifty', () => {
    const item = updateOneDay(new Item('Backstage passes to a TAFKAL80ETC concert', 5, 49));

    expect(item.sellIn).toBe(4);
    expect(item.quality).toBe(50);
  });

  it('lets a conjured item lose two quality points per day', () => {
    const item = updateOneDay(new Item('Conjured Mana Cake', 3, 6));

    expect(item.sellIn).toBe(2);
    expect(item.quality).toBe(4);
  });

  it('lets a conjured item lose four quality points after its sell date', () => {
    const item = updateOneDay(new Item('Conjured Mana Cake', 0, 10));

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(6);
  });

  it('never lets a conjured item quality go below zero', () => {
    const item = updateOneDay(new Item('Conjured Mana Cake', 3, 1));

    expect(item.sellIn).toBe(2);
    expect(item.quality).toBe(0);
  });
});

function updateOneDay(item: Item): Item {
  const gildedRose = new GildedRose([item]);
  gildedRose.updateQuality();

  return item;
}
