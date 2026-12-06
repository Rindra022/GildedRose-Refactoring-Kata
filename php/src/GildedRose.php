<?php

declare(strict_types=1);

namespace GildedRose;

use GildedRose\Updater\ItemUpdaterFactory;

final class GildedRose
{
    private ItemUpdaterFactory $updaterFactory;

    /**
     * @param Item[] $items
     */
    public function __construct(
        private array $items
    ) {
        $this->updaterFactory = new ItemUpdaterFactory();
    }

    public function updateQuality(): void
    {
        foreach ($this->items as $item) {
            $this->updaterFactory->updaterFor($item)->update($item);
        }
    }
}
