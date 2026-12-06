<?php

declare(strict_types=1);

namespace Tests;

use GildedRose\GildedRose;
use GildedRose\Item;
use PHPUnit\Framework\TestCase;

/**
 * Characterization tests: they describe the behaviour of the original
 * updateQuality() implementation, not the behaviour we would like it to have.
 * They are the safety net for the refactoring that follows.
 */
final class CharacterizationTest extends TestCase
{
    public function testDegradesNormalItemByOneBeforeSellDate(): void
    {
        $item = new Item('+5 Dexterity Vest', 10, 20);

        (new GildedRose([$item]))->updateQuality();

        $this->assertSame(9, $item->sellIn);
        $this->assertSame(19, $item->quality);
    }

    public function testDecreasesSellInByOneForNormalItem(): void
    {
        $item = new Item('+5 Dexterity Vest', 10, 20);

        (new GildedRose([$item]))->updateQuality();

        $this->assertSame(9, $item->sellIn);
    }

    public function testDegradesNormalItemTwiceAsFastAfterSellDate(): void
    {
        $item = new Item('+5 Dexterity Vest', 0, 10);

        (new GildedRose([$item]))->updateQuality();

        $this->assertSame(-1, $item->sellIn);
        $this->assertSame(8, $item->quality);
    }

    public function testNeverLetsNormalItemQualityDropBelowZero(): void
    {
        $item = new Item('+5 Dexterity Vest', 5, 0);

        (new GildedRose([$item]))->updateQuality();

        $this->assertSame(0, $item->quality);
    }

    public function testIncreasesAgedBrieByOneBeforeSellDate(): void
    {
        $item = new Item('Aged Brie', 2, 0);

        (new GildedRose([$item]))->updateQuality();

        $this->assertSame(1, $item->sellIn);
        $this->assertSame(1, $item->quality);
    }

    public function testIncreasesAgedBrieByTwoAfterSellDate(): void
    {
        $item = new Item('Aged Brie', 0, 10);

        (new GildedRose([$item]))->updateQuality();

        $this->assertSame(-1, $item->sellIn);
        $this->assertSame(12, $item->quality);
    }

    public function testNeverLetsAgedBrieQualityExceedFifty(): void
    {
        $item = new Item('Aged Brie', 5, 49);

        (new GildedRose([$item]))->updateQuality();

        $this->assertSame(50, $item->quality);
    }

    public function testLeavesSulfurasQualityAndSellInUnchanged(): void
    {
        $item = new Item('Sulfuras, Hand of Ragnaros', 0, 80);

        (new GildedRose([$item]))->updateQuality();

        $this->assertSame(0, $item->sellIn);
        $this->assertSame(80, $item->quality);
    }

    public function testIncreasesBackstageQualityByOneWhenMoreThanTenDaysRemain(): void
    {
        $item = new Item('Backstage passes to a TAFKAL80ETC concert', 15, 20);

        (new GildedRose([$item]))->updateQuality();

        $this->assertSame(21, $item->quality);
    }

    public function testIncreasesBackstageQualityByTwoWhenSixToTenDaysRemain(): void
    {
        $item = new Item('Backstage passes to a TAFKAL80ETC concert', 10, 20);

        (new GildedRose([$item]))->updateQuality();

        $this->assertSame(22, $item->quality);
    }

    public function testIncreasesBackstageQualityByThreeWhenFiveDaysOrFewerRemain(): void
    {
        $item = new Item('Backstage passes to a TAFKAL80ETC concert', 5, 20);

        (new GildedRose([$item]))->updateQuality();

        $this->assertSame(23, $item->quality);
    }

    public function testDropsBackstageQualityToZeroAfterConcert(): void
    {
        $item = new Item('Backstage passes to a TAFKAL80ETC concert', 0, 20);

        (new GildedRose([$item]))->updateQuality();

        $this->assertSame(-1, $item->sellIn);
        $this->assertSame(0, $item->quality);
    }

    public function testNeverLetsBackstageQualityExceedFiftyFarFromConcert(): void
    {
        $item = new Item('Backstage passes to a TAFKAL80ETC concert', 11, 49);

        (new GildedRose([$item]))->updateQuality();

        $this->assertSame(50, $item->quality);
    }

    public function testNeverLetsBackstageQualityExceedFiftyNearConcert(): void
    {
        $item = new Item('Backstage passes to a TAFKAL80ETC concert', 5, 49);

        (new GildedRose([$item]))->updateQuality();

        $this->assertSame(50, $item->quality);
    }

    public function testDecreasesSellInByOneForBackstagePass(): void
    {
        $item = new Item('Backstage passes to a TAFKAL80ETC concert', 15, 20);

        (new GildedRose([$item]))->updateQuality();

        $this->assertSame(14, $item->sellIn);
    }

    public function testKeepsNormalItemAtZeroQualityAfterSellDate(): void
    {
        $item = new Item('+5 Dexterity Vest', -1, 0);

        (new GildedRose([$item]))->updateQuality();

        $this->assertSame(-2, $item->sellIn);
        $this->assertSame(0, $item->quality);
    }

    public function testUpdatesEveryItemInInventory(): void
    {
        $vest = new Item('+5 Dexterity Vest', 10, 20);
        $brie = new Item('Aged Brie', 2, 0);

        (new GildedRose([$vest, $brie]))->updateQuality();

        $this->assertSame(9, $vest->sellIn);
        $this->assertSame(19, $vest->quality);
        $this->assertSame(1, $brie->sellIn);
        $this->assertSame(1, $brie->quality);
    }

    public function testAppliesOneDayPerCall(): void
    {
        $item = new Item('+5 Dexterity Vest', 5, 10);
        $gildedRose = new GildedRose([$item]);

        $gildedRose->updateQuality();
        $this->assertSame(4, $item->sellIn);
        $this->assertSame(9, $item->quality);

        $gildedRose->updateQuality();
        $this->assertSame(3, $item->sellIn);
        $this->assertSame(8, $item->quality);
    }

    public function testTreatsUnknownItemNamesLikeNormalItems(): void
    {
        $item = new Item('Elixir of the Mongoose', 5, 7);

        (new GildedRose([$item]))->updateQuality();

        $this->assertSame(4, $item->sellIn);
        $this->assertSame(6, $item->quality);
    }
}
