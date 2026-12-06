<?php

declare(strict_types=1);

namespace GildedRose\Updater;

use GildedRose\Item;

final class ConjuredItemUpdater extends BaseItemUpdater
{
    private const DEGRADATION_PER_DAY = 2;

    protected function updateQuality(Item $item): void
    {
        $this->decreaseQuality($item, self::DEGRADATION_PER_DAY);
    }

    protected function updateQualityAfterExpiration(Item $item): void
    {
        $this->decreaseQuality($item, self::DEGRADATION_PER_DAY);
    }
}
