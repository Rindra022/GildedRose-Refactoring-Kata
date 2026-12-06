<?php

declare(strict_types=1);

namespace GildedRose;

final class GildedRose
{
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
            if ($item->name === ItemName::SULFURAS) {
                continue;
            }

            $this->updateQualityForToday($item);
            $this->updateSellIn($item);
            if ($item->sellIn < 0) {
                $this->updateQualityAfterExpiration($item);
            }
        }
    }

    private function updateQualityForToday(Item $item): void
    {
        switch ($item->name) {
            case ItemName::AGED_BRIE:
                Quality::increase($item);
                break;
            case ItemName::BACKSTAGE_PASSES:
                Quality::increase($item);
                if ($item->sellIn < ItemName::BACKSTAGE_DOUBLE_INCREASE_THRESHOLD) {
                    Quality::increase($item);
                }
                if ($item->sellIn < ItemName::BACKSTAGE_TRIPLE_INCREASE_THRESHOLD) {
                    Quality::increase($item);
                }
                break;
            default:
                Quality::decrease($item);
        }
    }

    private function updateSellIn(Item $item): void
    {
        $item->sellIn = $item->sellIn - 1;
    }

    private function updateQualityAfterExpiration(Item $item): void
    {
        switch ($item->name) {
            case ItemName::AGED_BRIE:
                Quality::increase($item);
                break;
            case ItemName::BACKSTAGE_PASSES:
                $item->quality = 0;
                break;
            default:
                Quality::decrease($item);
        }
    }
}
