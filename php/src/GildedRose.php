<?php

declare(strict_types=1);

namespace GildedRose;

use GildedRose\Updater\ItemUpdaterFactory;
use InvalidArgumentException;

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
            // Runtime guard for callers that bypass the constructor docblock.
            if (! $item instanceof Item) {
                throw new InvalidArgumentException('Every item in the inventory must be an Item.');
            }

            $this->updaterFactory->updaterFor($item)->update($item);
        }
    }
}
