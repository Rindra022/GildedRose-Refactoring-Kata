<?php

declare(strict_types=1);

namespace GildedRose;

final class Quality
{
    public const MIN = 0;

    public const MAX = 50;

    public static function increase(Item $item, int $amount = 1): void
    {
        if ($item->quality < self::MAX) {
            $item->quality = min(self::MAX, $item->quality + $amount);
        }
    }

    public static function decrease(Item $item, int $amount = 1): void
    {
        if ($item->quality > self::MIN) {
            $item->quality = max(self::MIN, $item->quality - $amount);
        }
    }
}
