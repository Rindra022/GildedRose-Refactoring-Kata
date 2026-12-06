<?php

declare(strict_types=1);

namespace GildedRose\Updater;

use GildedRose\Item;

final class AgedBrieUpdater extends BaseItemUpdater
{
    protected function updateQuality(Item $item): void
    {
        $this->increaseQuality($item);
    }

    protected function updateQualityAfterExpiration(Item $item): void
    {
        $this->increaseQuality($item);
    }
}
