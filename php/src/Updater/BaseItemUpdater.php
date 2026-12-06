<?php

declare(strict_types=1);

namespace GildedRose\Updater;

use GildedRose\Item;
use GildedRose\Quality;

/**
 * Template method: the order of the daily phases is fixed here, subclasses
 * only provide what differs.
 */
abstract class BaseItemUpdater implements ItemUpdater
{
    final public function update(Item $item): void
    {
        $this->updateQuality($item);
        $this->updateSellIn($item);
        if ($this->isExpired($item)) {
            $this->updateQualityAfterExpiration($item);
        }
    }

    protected function updateQuality(Item $item): void
    {
    }

    protected function updateSellIn(Item $item): void
    {
        $item->sellIn = $item->sellIn - 1;
    }

    protected function updateQualityAfterExpiration(Item $item): void
    {
    }

    protected function isExpired(Item $item): bool
    {
        return $item->sellIn < 0;
    }

    protected function increaseQuality(Item $item, int $amount = 1): void
    {
        Quality::increase($item, $amount);
    }

    protected function decreaseQuality(Item $item, int $amount = 1): void
    {
        Quality::decrease($item, $amount);
    }
}
