import { test } from 'node:test';
import assert from 'node:assert/strict';
import { monthCells, shiftMonth, toggleDone } from './monthGrid';

test('pads days before the first weekday of the month', () => {
    const cells = monthCells({ year: 2026, month: 1 });
    assert.deepEqual(cells.slice(0, 5), [null, null, null, null, 1]);
    assert.equal(cells.filter(Boolean).length, 31);
});

test('counts 28 days for February 2026', () => {
    assert.equal(monthCells({ year: 2026, month: 2 }).filter(Boolean).length, 28);
});

test('rolls over to the previous and next year', () => {
    assert.deepEqual(shiftMonth({ year: 2026, month: 1 }, -1), { year: 2025, month: 12 });
    assert.deepEqual(shiftMonth({ year: 2026, month: 12 }, 1), { year: 2027, month: 1 });
});

test('toggles only the chosen event without mutating the input', () => {
    const events = [{ id: 1, done: false }, { id: 2, done: true }];
    assert.deepEqual(toggleDone(events, 1), [{ id: 1, done: true }, { id: 2, done: true }]);
    assert.equal(events[0].done, false);
});
