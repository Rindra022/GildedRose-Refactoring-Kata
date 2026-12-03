<?php

declare(strict_types=1);

namespace Tests;

use GildedRose\GildedRose;
use GildedRose\Item;
use PHPUnit\Framework\TestCase;

class GildedRoseTest extends TestCase
{
    public function testNormalItemLosesOneQualityPointPerDay(): void
    {
        $item = $this->updateOneDay(new Item('+5 Dexterity Vest', 10, 20));

        $this->assertSame(9, $item->sellIn);
        $this->assertSame(19, $item->quality);
    }

    public function testNormalItemLosesTwoQualityPointsAfterSellDate(): void
    {
        $item = $this->updateOneDay(new Item('+5 Dexterity Vest', 0, 20));

        $this->assertSame(-1, $item->sellIn);
        $this->assertSame(18, $item->quality);
    }

    public function testNormalItemQualityNeverGoesBelowZero(): void
    {
        $item = $this->updateOneDay(new Item('+5 Dexterity Vest', 5, 0));

        $this->assertSame(4, $item->sellIn);
        $this->assertSame(0, $item->quality);
    }

    public function testAgedBrieIncreasesInQuality(): void
    {
        $item = $this->updateOneDay(new Item('Aged Brie', 2, 0));

        $this->assertSame(1, $item->sellIn);
        $this->assertSame(1, $item->quality);
    }

    public function testAgedBrieIncreasesTwiceAsFastAfterSellDate(): void
    {
        $item = $this->updateOneDay(new Item('Aged Brie', 0, 0));

        $this->assertSame(-1, $item->sellIn);
        $this->assertSame(2, $item->quality);
    }

    public function testAgedBrieQualityIsCappedAtFifty(): void
    {
        $item = $this->updateOneDay(new Item('Aged Brie', 5, 50));

        $this->assertSame(4, $item->sellIn);
        $this->assertSame(50, $item->quality);
    }

    public function testSulfurasNeverChanges(): void
    {
        $item = $this->updateOneDay(new Item('Sulfuras, Hand of Ragnaros', 0, 80));

        $this->assertSame(0, $item->sellIn);
        $this->assertSame(80, $item->quality);
    }

    public function testBackstagePassQualityIncreasesByOneWhenMoreThanTenDaysRemain(): void
    {
        $item = $this->updateOneDay(new Item('Backstage passes to a TAFKAL80ETC concert', 15, 20));

        $this->assertSame(14, $item->sellIn);
        $this->assertSame(21, $item->quality);
    }

    public function testBackstagePassQualityIncreasesByTwoWhenTenDaysOrLessRemain(): void
    {
        $item = $this->updateOneDay(new Item('Backstage passes to a TAFKAL80ETC concert', 10, 20));

        $this->assertSame(9, $item->sellIn);
        $this->assertSame(22, $item->quality);
    }

    public function testBackstagePassQualityIncreasesByThreeWhenFiveDaysOrLessRemain(): void
    {
        $item = $this->updateOneDay(new Item('Backstage passes to a TAFKAL80ETC concert', 5, 20));

        $this->assertSame(4, $item->sellIn);
        $this->assertSame(23, $item->quality);
    }

    public function testBackstagePassQualityDropsToZeroAfterConcert(): void
    {
        $item = $this->updateOneDay(new Item('Backstage passes to a TAFKAL80ETC concert', 0, 20));

        $this->assertSame(-1, $item->sellIn);
        $this->assertSame(0, $item->quality);
    }

    public function testBackstagePassQualityIsCappedAtFifty(): void
    {
        $item = $this->updateOneDay(new Item('Backstage passes to a TAFKAL80ETC concert', 5, 49));

        $this->assertSame(4, $item->sellIn);
        $this->assertSame(50, $item->quality);
    }

    public function testConjuredItemLosesTwoQualityPointsPerDay(): void
    {
        $item = $this->updateOneDay(new Item('Conjured Mana Cake', 3, 6));

        $this->assertSame(2, $item->sellIn);
        $this->assertSame(4, $item->quality);
    }

    public function testConjuredItemLosesFourQualityPointsAfterSellDate(): void
    {
        $item = $this->updateOneDay(new Item('Conjured Mana Cake', 0, 10));

        $this->assertSame(-1, $item->sellIn);
        $this->assertSame(6, $item->quality);
    }

    public function testConjuredItemQualityNeverGoesBelowZero(): void
    {
        $item = $this->updateOneDay(new Item('Conjured Mana Cake', 3, 1));

        $this->assertSame(2, $item->sellIn);
        $this->assertSame(0, $item->quality);
    }

    private function updateOneDay(Item $item): Item
    {
        $gildedRose = new GildedRose([$item]);
        $gildedRose->updateQuality();

        return $item;
    }
}
