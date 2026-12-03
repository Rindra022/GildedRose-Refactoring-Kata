<?php

declare(strict_types=1);

namespace GildedRose;

final class GildedRose
{
    private const MIN_QUALITY = 0;

    private const MAX_QUALITY = 50;

    private const AGED_BRIE = 'Aged Brie';

    private const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';

    private const SULFURAS = 'Sulfuras, Hand of Ragnaros';

    private const CONJURED_PREFIX = 'Conjured';

    /**
     * @param Item[] $items
     */
    public function __construct(
        private array $items
    ) {
    }

    public function updateQuality(): void
    {
        foreach ($this->items as $item) {
            $this->updateItem($item);
        }
    }

    private function updateItem(Item $item): void
    {
        if ($item->name === self::SULFURAS) {
            return;
        }

        if ($item->name === self::AGED_BRIE) {
            $this->updateAgedBrie($item);
        } elseif ($item->name === self::BACKSTAGE_PASSES) {
            $this->updateBackstagePass($item);
        } elseif ($this->isConjured($item)) {
            $this->updateConjuredItem($item);
        } else {
            $this->updateNormalItem($item);
        }
    }

    private function updateNormalItem(Item $item): void
    {
        $this->decreaseQuality($item, 1);
        $this->decrementSellIn($item);

        if ($item->sellIn < 0) {
            $this->decreaseQuality($item, 1);
        }
    }

    private function updateAgedBrie(Item $item): void
    {
        $this->increaseQuality($item, 1);
        $this->decrementSellIn($item);

        if ($item->sellIn < 0) {
            $this->increaseQuality($item, 1);
        }
    }

    private function updateBackstagePass(Item $item): void
    {
        $this->increaseQuality($item, 1);

        if ($item->sellIn < 11) {
            $this->increaseQuality($item, 1);
        }

        if ($item->sellIn < 6) {
            $this->increaseQuality($item, 1);
        }

        $this->decrementSellIn($item);

        if ($item->sellIn < 0) {
            $item->quality = self::MIN_QUALITY;
        }
    }

    private function updateConjuredItem(Item $item): void
    {
        $this->decreaseQuality($item, 2);
        $this->decrementSellIn($item);

        if ($item->sellIn < 0) {
            $this->decreaseQuality($item, 2);
        }
    }

    private function decrementSellIn(Item $item): void
    {
        $item->sellIn--;
    }

    private function increaseQuality(Item $item, int $amount): void
    {
        $item->quality = min(self::MAX_QUALITY, $item->quality + $amount);
    }

    private function decreaseQuality(Item $item, int $amount): void
    {
        $item->quality = max(self::MIN_QUALITY, $item->quality - $amount);
    }

    private function isConjured(Item $item): bool
    {
        return str_starts_with($item->name, self::CONJURED_PREFIX);
    }
}
