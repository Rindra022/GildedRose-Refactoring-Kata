# GildedRose Kata - PHP Version

This is the Gilded Rose kata in PHP. The original `updateQuality()` has been
refactored in six small, individually tested steps.

See the [top level readme](../README.md) for general information about the
exercise, and the [TypeScript version](../TypeScript/README.md) for the same
refactoring in another language.

## Installation

The kata uses:

- [PHP 8.0+](https://www.php.net/downloads.php)
- [Composer](https://getcomposer.org)

Install the dependencies:

```sh
cd php
composer install
```

## Testing

Run the PHPUnit suite:

```sh
composer tests
```

There are 27 tests:

- 19 named characterization tests describing the rules of the original code;
- 1 golden master replaying 3 690 recorded day states;
- 4 tests for the Conjured rule;
- 3 tests for the explicit error contract.

The tests are protected by a golden master covering 1 230 initial items
(five item kinds, 41 `sellIn` values, 6 quality values) simulated over 3 days.
Conjured items are excluded from the golden master because their behaviour is
changed on purpose in Step 5.

## Architecture

```
src/
  Item.php                    Item, intentionally left unchanged
  GildedRose.php              entry point, delegates to the factory
  ItemName.php                item name constants
  Quality.php                 quality bounds and increase/decrease helpers
  Updater/
    ItemUpdater.php           ItemUpdater interface
    BaseItemUpdater.php       template method fixing the three daily phases
    DegradingItemUpdater.php  normal and Conjured items, parameterised by rate
    AgedBrieUpdater.php       Aged Brie
    BackstagePassUpdater.php  Backstage passes
    SulfurasUpdater.php       Sulfuras
    ItemUpdaterFactory.php    chooses an updater from the item name
```

Each day is applied in three phases, in this fixed order:

1. update the quality for today;
2. decrease `sellIn` (except for Sulfuras);
3. apply the adjustment that only happens after the sell date.

`GildedRose` only loops over the inventory:

```php
foreach ($this->items as $item) {
    $this->updaterFactory->updaterFor($item)->update($item);
}
```

Adding a new item type means writing one updater class and adding one line in
the factory. `Item` itself is never modified.

## The six steps

1. **Safety net** — 19 characterization tests plus a golden master generated
   from the original implementation.
2. **Mechanical cleanup** — named constants (`ItemName`, `Quality`), a local
   `item` variable, quality helpers.
3. **Decomposition** — three explicit phases, a Sulfuras guard clause and a
   name switch.
4. **Polymorphism** — one updater class per behaviour, driven by a factory and
   a shared template method.
5. **Conjured** — tests first, then a dedicated updater recognised by the
   `Conjured` name prefix.
6. **Finishing touches** — normal and Conjured share one parameterised updater,
   invalid inputs are rejected explicitly, and this README documents the
   architecture.

## PHP-specific notes

Because `Item` declares typed public properties, some invalid values are
already rejected by the language:

- passing `null` as the inventory throws a `TypeError`;
- constructing an `Item` with a `null` name throws a `TypeError`.

The inventory is still a plain `array`, so `GildedRose::updateQuality()` adds an
explicit runtime guard that rejects a non-`Item` entry with an
`InvalidArgumentException`. `updateQuality()` returns `void`, unlike the
TypeScript version which returns the items.

## Fixture

To run the fixture from the `php` directory:

```sh
php ./fixtures/texttest_fixture.php 10
```

Change **10** to the required number of days.

## Code standard and static analysis

```sh
composer check-cs   # Easy Coding Standard (PSR-12)
composer phpstan    # PHPStan, level max
```

`composer phpstan` still reports pre-existing issues in
`fixtures/texttest_fixture.php`; `src` and `tests` are clean at level max.
