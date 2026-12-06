<?php

declare(strict_types=1);

namespace GildedRose\Updater;

use GildedRose\Item;

final class SulfurasUpdater extends BaseItemUpdater
{
    protected function updateSellIn(Item $item): void
    {
        // Sulfuras never has to be sold and never ages.
    }
}
