package com.gildedrose;

class GildedRose {
    private static final int MIN_QUALITY = 0;
    private static final int MAX_QUALITY = 50;
    private static final String AGED_BRIE = "Aged Brie";
    private static final String BACKSTAGE_PASSES = "Backstage passes to a TAFKAL80ETC concert";
    private static final String SULFURAS = "Sulfuras, Hand of Ragnaros";
    private static final String CONJURED_PREFIX = "Conjured";

    Item[] items;

    public GildedRose(Item[] items) {
        this.items = items;
    }

    public void updateQuality() {
        for (Item item : items) {
            updateItem(item);
        }
    }

    private void updateItem(Item item) {
        if (isNamed(item, SULFURAS)) {
            return;
        }

        if (isNamed(item, AGED_BRIE)) {
            updateAgedBrie(item);
        } else if (isNamed(item, BACKSTAGE_PASSES)) {
            updateBackstagePass(item);
        } else if (isConjured(item)) {
            updateConjuredItem(item);
        } else {
            updateNormalItem(item);
        }
    }

    private void updateNormalItem(Item item) {
        decreaseQuality(item, 1);
        decrementSellIn(item);

        if (item.sellIn < 0) {
            decreaseQuality(item, 1);
        }
    }

    private void updateAgedBrie(Item item) {
        increaseQuality(item, 1);
        decrementSellIn(item);

        if (item.sellIn < 0) {
            increaseQuality(item, 1);
        }
    }

    private void updateBackstagePass(Item item) {
        increaseQuality(item, 1);

        if (item.sellIn < 11) {
            increaseQuality(item, 1);
        }

        if (item.sellIn < 6) {
            increaseQuality(item, 1);
        }

        decrementSellIn(item);

        if (item.sellIn < 0) {
            item.quality = MIN_QUALITY;
        }
    }

    private void updateConjuredItem(Item item) {
        decreaseQuality(item, 2);
        decrementSellIn(item);

        if (item.sellIn < 0) {
            decreaseQuality(item, 2);
        }
    }

    private void decrementSellIn(Item item) {
        item.sellIn--;
    }

    private void increaseQuality(Item item, int amount) {
        item.quality = Math.min(MAX_QUALITY, item.quality + amount);
    }

    private void decreaseQuality(Item item, int amount) {
        item.quality = Math.max(MIN_QUALITY, item.quality - amount);
    }

    private boolean isNamed(Item item, String name) {
        return name.equals(item.name);
    }

    private boolean isConjured(Item item) {
        return item.name.startsWith(CONJURED_PREFIX);
    }
}
