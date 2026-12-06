# Gilded Rose

This is the Gilded Rose kata in TypeScript. The original `updateQuality()` has
been refactored in six small, individually tested steps.

## Getting started

Install dependencies:

```sh
npm install
```

## Run the tests

The refactoring is protected by the Vitest suite:

```sh
npm run test:vitest
```

There are 27 tests:

- 19 named characterization tests describing the rules of the original code;
- 1 golden master replaying 3 690 recorded day states;
- 4 tests for the Conjured rule;
- 3 tests for the explicit error contract.

Jest and Mocha configurations are also present if you prefer them, but the
characterization/golden-master suite lives under `test/vitest`.

## Architecture

```
app/
  gilded-rose.ts              entry point, delegates to the factory
  item.ts                     Item, intentionally left unchanged and mutable
  item-updater.ts             ItemUpdater interface
  base-item-updater.ts        template method fixing the three daily phases
  degrading-item-updater.ts   normal and Conjured items, parameterised by rate
  aged-brie-updater.ts        Aged Brie
  backstage-pass-updater.ts   Backstage passes
  sulfuras-updater.ts         Sulfuras
  item-updater-factory.ts     chooses an updater from the item name
  item-names.ts               item name constants
  quality.ts                  quality bounds and increase/decrease helpers
```

Each day is applied in three phases, in this fixed order:

1. update the quality for today;
2. decrease `sellIn` (except for Sulfuras);
3. apply the adjustment that only happens after the sell date.

`GildedRose` only loops over the inventory:

```ts
for (const item of this.items) {
  this.updaterFactory.updaterFor(item).update(item);
}
```

Adding a new item type means writing one updater class and adding one line in
the factory. `Item` itself is never modified.

## The six steps

1. **Safety net** — 19 characterization tests plus a golden master generated
   from the original implementation.
2. **Mechanical cleanup** — named constants, a local `item` variable, quality
   helpers.
3. **Decomposition** — three explicit phases, a Sulfuras guard clause and a
   type switch.
4. **Polymorphism** — one updater class per behaviour, driven by a factory and
   a shared template method.
5. **Conjured** — tests first, then a dedicated updater recognised by the
   `Conjured` name prefix.
6. **Finishing touches** — normal and Conjured share one parameterised updater,
   invalid inputs are rejected explicitly, and this README documents the
   architecture.

## Run the TextTest fixture from the command line

_You may need to install `ts-node`_

```sh
npx ts-node test/golden-master-text-test.ts
```

Or with a number of days as argument:

```sh
npx ts-node test/golden-master-text-test.ts 10
```

You should make sure the command shown above works when you execute it in a
terminal before trying to use TextTest (see below).

## Run the TextTest approval test that comes with this project

There are instructions in the [TextTest Readme](../texttests/README.md) for
setting up TextTest. You will need to specify the Python executable and
interpreter in [config.gr](../texttests/config.gr). Uncomment these lines:

    executable:${TEXTTEST_HOME}/python/texttest_fixture.py
    interpreter:python
