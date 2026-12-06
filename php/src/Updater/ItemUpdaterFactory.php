<?php

declare(strict_types=1);

namespace GildedRose\Updater;

use GildedRose\Item;
use GildedRose\ItemName;

final class ItemUpdaterFactory
{
    public function updaterFor(Item $item): ItemUpdater
    {
        if ($item->name === ItemName::AGED_BRIE) {
            return new AgedBrieUpdater();
        }
        if ($item->name === ItemName::BACKSTAGE_PASSES) {
            return new BackstagePassUpdater();
        }
        if ($item->name === ItemName::SULFURAS) {
            return new SulfurasUpdater();
        }
        if (str_starts_with($item->name, ItemName::CONJURED_PREFIX)) {
            return new DegradingItemUpdater(DegradingItemUpdater::CONJURED_DEGRADATION_RATE);
        }
        return new DegradingItemUpdater(DegradingItemUpdater::NORMAL_DEGRADATION_RATE);
    }
}
