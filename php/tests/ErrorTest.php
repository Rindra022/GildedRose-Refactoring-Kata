<?php

declare(strict_types=1);

namespace Tests;

use GildedRose\GildedRose;
use GildedRose\Item;
use InvalidArgumentException;
use PHPUnit\Framework\TestCase;
use TypeError;

final class ErrorTest extends TestCase
{
    public function testRejectsNullInventory(): void
    {
        $this->expectException(TypeError::class);

        // @phpstan-ignore-next-line
        new GildedRose(null);
    }

    public function testRejectsNullItemInInventory(): void
    {
        $this->expectException(InvalidArgumentException::class);
        $this->expectExceptionMessage('Every item in the inventory must be an Item.');

        // @phpstan-ignore-next-line
        (new GildedRose([null]))->updateQuality();
    }

    public function testRejectsItemWithNullName(): void
    {
        $this->expectException(TypeError::class);

        // @phpstan-ignore-next-line
        new Item(null, 5, 10);
    }
}
