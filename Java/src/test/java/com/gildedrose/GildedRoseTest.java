package com.gildedrose;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class GildedRoseTest {

    @Test
    void normalItemLosesOneQualityPointPerDay() {
        Item item = updateOneDay(new Item("+5 Dexterity Vest", 10, 20));

        assertEquals(9, item.sellIn);
        assertEquals(19, item.quality);
    }

    @Test
    void normalItemLosesTwoQualityPointsAfterSellDate() {
        Item item = updateOneDay(new Item("+5 Dexterity Vest", 0, 20));

        assertEquals(-1, item.sellIn);
        assertEquals(18, item.quality);
    }

    @Test
    void normalItemQualityNeverGoesBelowZero() {
        Item item = updateOneDay(new Item("+5 Dexterity Vest", 5, 0));

        assertEquals(4, item.sellIn);
        assertEquals(0, item.quality);
    }

    @Test
    void agedBrieIncreasesInQuality() {
        Item item = updateOneDay(new Item("Aged Brie", 2, 0));

        assertEquals(1, item.sellIn);
        assertEquals(1, item.quality);
    }

    @Test
    void agedBrieIncreasesTwiceAsFastAfterSellDate() {
        Item item = updateOneDay(new Item("Aged Brie", 0, 0));

        assertEquals(-1, item.sellIn);
        assertEquals(2, item.quality);
    }

    @Test
    void agedBrieQualityIsCappedAtFifty() {
        Item item = updateOneDay(new Item("Aged Brie", 5, 50));

        assertEquals(4, item.sellIn);
        assertEquals(50, item.quality);
    }

    @Test
    void sulfurasNeverChanges() {
        Item item = updateOneDay(new Item("Sulfuras, Hand of Ragnaros", 0, 80));

        assertEquals(0, item.sellIn);
        assertEquals(80, item.quality);
    }

    @Test
    void backstagePassQualityIncreasesByOneWhenMoreThanTenDaysRemain() {
        Item item = updateOneDay(new Item("Backstage passes to a TAFKAL80ETC concert", 15, 20));

        assertEquals(14, item.sellIn);
        assertEquals(21, item.quality);
    }

    @Test
    void backstagePassQualityIncreasesByTwoWhenTenDaysOrLessRemain() {
        Item item = updateOneDay(new Item("Backstage passes to a TAFKAL80ETC concert", 10, 20));

        assertEquals(9, item.sellIn);
        assertEquals(22, item.quality);
    }

    @Test
    void backstagePassQualityIncreasesByThreeWhenFiveDaysOrLessRemain() {
        Item item = updateOneDay(new Item("Backstage passes to a TAFKAL80ETC concert", 5, 20));

        assertEquals(4, item.sellIn);
        assertEquals(23, item.quality);
    }

    @Test
    void backstagePassQualityDropsToZeroAfterConcert() {
        Item item = updateOneDay(new Item("Backstage passes to a TAFKAL80ETC concert", 0, 20));

        assertEquals(-1, item.sellIn);
        assertEquals(0, item.quality);
    }

    @Test
    void backstagePassQualityIsCappedAtFifty() {
        Item item = updateOneDay(new Item("Backstage passes to a TAFKAL80ETC concert", 5, 49));

        assertEquals(4, item.sellIn);
        assertEquals(50, item.quality);
    }

    @Test
    void conjuredItemLosesTwoQualityPointsPerDay() {
        Item item = updateOneDay(new Item("Conjured Mana Cake", 3, 6));

        assertEquals(2, item.sellIn);
        assertEquals(4, item.quality);
    }

    @Test
    void conjuredItemLosesFourQualityPointsAfterSellDate() {
        Item item = updateOneDay(new Item("Conjured Mana Cake", 0, 10));

        assertEquals(-1, item.sellIn);
        assertEquals(6, item.quality);
    }

    @Test
    void conjuredItemQualityNeverGoesBelowZero() {
        Item item = updateOneDay(new Item("Conjured Mana Cake", 3, 1));

        assertEquals(2, item.sellIn);
        assertEquals(0, item.quality);
    }

    private Item updateOneDay(Item item) {
        GildedRose app = new GildedRose(new Item[] { item });
        app.updateQuality();
        return item;
    }
}
