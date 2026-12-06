import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { GildedRose, Item } from '@/gilded-rose';

interface DayState {
  sellIn: number;
  quality: number;
}

interface Scenario {
  kind: string;
  name: string;
  initial: DayState;
  days: DayState[];
}

interface GoldenMaster {
  totals: { scenarios: number; dayStates: number };
  scenarios: Scenario[];
}

const fixturePath = join(__dirname, '..', 'fixtures', 'golden-master.json');
const fixture: GoldenMaster = JSON.parse(readFileSync(fixturePath, 'utf8'));

/**
 * Golden master: 1 230 initial items covering five item kinds, 41 sellIn values
 * and 6 quality values, each simulated for 3 days. That is 3 690 recorded
 * day states, generated from the original `updateQuality()` implementation.
 *
 * Conjured items are deliberately excluded: their behaviour is the one thing
 * Step 5 is allowed to change, so it is covered by dedicated tests instead.
 */
describe('Gilded Rose golden master', () => {
  it('reproduces all 3690 recorded day states', () => {
    expect(fixture.totals).toEqual({ scenarios: 1230, dayStates: 3690 });

    const failures: string[] = [];
    let checkedDayStates = 0;

    for (const scenario of fixture.scenarios) {
      const item = new Item(scenario.name, scenario.initial.sellIn, scenario.initial.quality);
      const gildedRose = new GildedRose([item]);

      scenario.days.forEach((expected, day) => {
        gildedRose.updateQuality();
        checkedDayStates += 1;

        if (item.sellIn !== expected.sellIn || item.quality !== expected.quality) {
          failures.push(
            `${scenario.kind} (start sellIn=${scenario.initial.sellIn}, quality=${scenario.initial.quality}) ` +
              `day ${day + 1}: expected sellIn=${expected.sellIn}, quality=${expected.quality} ` +
              `but got sellIn=${item.sellIn}, quality=${item.quality}`,
          );
        }
      });
    }

    expect(checkedDayStates).toBe(3690);
    expect(failures).toEqual([]);
  });
});
