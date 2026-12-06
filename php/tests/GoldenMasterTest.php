<?php

declare(strict_types=1);

namespace Tests;

use GildedRose\GildedRose;
use GildedRose\Item;
use PHPUnit\Framework\TestCase;

/**
 * Golden master: 1 230 initial items covering five item kinds, 41 sellIn values
 * and 6 quality values, each simulated for 3 days. That is 3 690 recorded day
 * states, generated from the original updateQuality() implementation.
 *
 * Conjured items are deliberately excluded: their behaviour is the one thing
 * Step 5 is allowed to change, so it is covered by dedicated tests instead.
 */
final class GoldenMasterTest extends TestCase
{
    public function testReproducesAll3690RecordedDayStates(): void
    {
        $json = file_get_contents(__DIR__ . '/fixtures/golden-master.json');
        $this->assertIsString($json);

        /** @var array{totals: array{scenarios: int, dayStates: int}, scenarios: list<array{kind: string, name: string, initial: array{sellIn: int, quality: int}, days: list<array{sellIn: int, quality: int}>}>} $fixture */
        $fixture = json_decode($json, true, 512, JSON_THROW_ON_ERROR);

        $this->assertSame([
            'scenarios' => 1230,
            'dayStates' => 3690,
        ], $fixture['totals']);

        $failures = [];
        $checkedDayStates = 0;

        foreach ($fixture['scenarios'] as $scenario) {
            $item = new Item(
                $scenario['name'],
                $scenario['initial']['sellIn'],
                $scenario['initial']['quality']
            );
            $gildedRose = new GildedRose([$item]);

            foreach ($scenario['days'] as $dayIndex => $expected) {
                $gildedRose->updateQuality();
                ++$checkedDayStates;

                if ($item->sellIn !== $expected['sellIn'] || $item->quality !== $expected['quality']) {
                    $failures[] = sprintf(
                        '%s (start sellIn=%d, quality=%d) day %d: expected sellIn=%d, quality=%d but got sellIn=%d, quality=%d',
                        $scenario['kind'],
                        $scenario['initial']['sellIn'],
                        $scenario['initial']['quality'],
                        $dayIndex + 1,
                        $expected['sellIn'],
                        $expected['quality'],
                        $item->sellIn,
                        $item->quality
                    );
                }
            }
        }

        $this->assertSame(3690, $checkedDayStates);
        $this->assertSame([], $failures);
    }
}
