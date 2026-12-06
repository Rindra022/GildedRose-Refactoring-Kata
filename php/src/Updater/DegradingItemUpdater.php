<?php

declare(strict_types=1);

namespace GildedRose\Updater;

use GildedRose\Item;

final class DegradingItemUpdater extends BaseItemUpdater
{
    public const NORMAL_DEGRADATION_RATE = 1;

    public const CONJURED_DEGRADATION_RATE = 2;

    public function __construct(
        private int $degradationRate
    ) {
    }

    protected function updateQuality(Item $item): void
    {
        $this->decreaseQuality($item, $this->degradationRate);
    }

    protected function updateQualityAfterExpiration(Item $item): void
    {
        $this->decreaseQuality($item, $this->degradationRate);
    }
}
