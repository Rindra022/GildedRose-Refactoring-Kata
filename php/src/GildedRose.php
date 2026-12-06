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
            if ($item->name !== ItemName::AGED_BRIE && $item->name !== ItemName::BACKSTAGE_PASSES) {
                if ($item->quality > Quality::MIN) {
                    if ($item->name !== ItemName::SULFURAS) {
                        Quality::decrease($item);
                    }
                }
            } else {
                if ($item->quality < Quality::MAX) {
                    Quality::increase($item);
                    if ($item->name === ItemName::BACKSTAGE_PASSES) {
                        if ($item->sellIn < ItemName::BACKSTAGE_DOUBLE_INCREASE_THRESHOLD) {
                            Quality::increase($item);
                        }
                        if ($item->sellIn < ItemName::BACKSTAGE_TRIPLE_INCREASE_THRESHOLD) {
                            Quality::increase($item);
                        }
                    }
                }
            }

            if ($item->name !== ItemName::SULFURAS) {
                $item->sellIn = $item->sellIn - 1;
            }

            if ($item->sellIn < 0) {
                if ($item->name !== ItemName::AGED_BRIE) {
                    if ($item->name !== ItemName::BACKSTAGE_PASSES) {
                        if ($item->quality > Quality::MIN) {
                            if ($item->name !== ItemName::SULFURAS) {
                                Quality::decrease($item);
                            }
                        }
                    } else {
                        $item->quality = 0;
                    }
                } else {
                    Quality::increase($item);
                }
            }
        }
    }
}
