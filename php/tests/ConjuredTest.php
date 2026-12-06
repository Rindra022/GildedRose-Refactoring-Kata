<?php

declare(strict_types=1);

namespace Tests;

use GildedRose\GildedRose;
use GildedRose\Item;
use PHPUnit\Framework\TestCase;

final class ConjuredTest extends TestCase
{
    public function testDegradesConjuredItemByTwoPerDayBeforeSellDate(): void
    {
        $item = new Item('Conjured Mana Cake', 5, 10);

        (new GildedRose([$item]))->updateQuality();

        $this->assertSame(4, $item->sellIn);
        $this->assertSame(8, $item->quality);
    }

    public function testDegradesConjuredItemByFourPerDayAfterSellDate(): void
    {
        $item = new Item('Conjured Mana Cake', -1, 10);

        (new GildedRose([$item]))->updateQuality();

        $this->assertSame(-2, $item->sellIn);
        $this->assertSame(6, $item->quality);
    }

    public function testNeverLetsConjuredQualityDropBelowZero(): void
    {
        // Before the rule exists this ends at 1; clamping the second decrease
        // to zero is what this test adds.
        $item = new Item('Conjured Mana Cake', -1, 3);

        (new GildedRose([$item]))->updateQuality();

        $this->assertSame(-2, $item->sellIn);
        $this->assertSame(0, $item->quality);
    }

    public function testRecognisesEveryItemWhoseNameStartsWithConjured(): void
    {
        $cake = new Item('Conjured Mana Cake', 5, 10);
        $blade = new Item('Conjured Dark Blade', 5, 10);

        (new GildedRose([$cake, $blade]))->updateQuality();

        $this->assertSame(8, $cake->quality);
        $this->assertSame(8, $blade->quality);
    }
}
