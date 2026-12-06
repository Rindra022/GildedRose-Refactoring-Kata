<?php

declare(strict_types=1);

namespace GildedRose\Updater;

use GildedRose\Item;
use GildedRose\ItemName;

final class BackstagePassUpdater extends BaseItemUpdater
{
    protected function updateQuality(Item $item): void
    {
        $this->increaseQuality($item);
        if ($item->sellIn < ItemName::BACKSTAGE_DOUBLE_INCREASE_THRESHOLD) {
            $this->increaseQuality($item);
        }
        if ($item->sellIn < ItemName::BACKSTAGE_TRIPLE_INCREASE_THRESHOLD) {
            $this->increaseQuality($item);
        }
    }

    protected function updateQualityAfterExpiration(Item $item): void
    {
        $item->quality = 0;
    }
}
