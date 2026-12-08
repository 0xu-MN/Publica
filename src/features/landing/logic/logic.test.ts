import { test } from 'node:test';
import assert from 'node:assert/strict';
import { detectPin, slideFromProgress, clamp, keyDelta, stepProgress, STEP_DISTANCE } from './scrollPin';
import { stageScale } from './scale';
import { childOrigin, gradientPoints, layerKeys, rotatedOffset, textTop, uniqueSvgIds } from './geometry';

test('pins when scrolling down across the target', () => {
    assert.equal(detectPin(900, 1100, 1000), 'down');
});

test('pins when scrolling up across the target', () => {
    assert.equal(detectPin(1100, 900, 1000), 'up');
});

test('does not re-pin right after release at the target', () => {
    assert.equal(detectPin(1000, 1040, 1000), null);
    assert.equal(detectPin(1000, 960, 1000), null);
});

test('maps wheel progress to a slide index inside range', () => {
    assert.equal(slideFromProgress(0, 4), 0);
    assert.equal(slideFromProgress(STEP_DISTANCE * 2, 4), 2);
    assert.equal(slideFromProgress(STEP_DISTANCE * 99, 4), 3);
    assert.equal(clamp(-5, 0, 10), 0);
});

test('scales a stage down to fit width and height but never up', () => {
    assert.equal(stageScale({ available: 2000, width: 1000 }), 1);
    assert.equal(stageScale({ available: 500, width: 1000 }), 0.5);
    assert.equal(stageScale({ available: 2000, width: 1000, availableHeight: 360, height: 900 }), 0.4);
});

test('never exceeds the given maximum scale', () => {
    assert.equal(stageScale({ available: 2000, width: 1000, maxScale: 0.8 }), 0.8);
    assert.equal(stageScale({ available: 500, width: 1000, maxScale: 0.8 }), 0.5);
});

test('keeps a stage visible when the viewport is not measured yet', () => {
    assert.equal(stageScale({ available: 0, width: 1000 }), 1);
});

test('positions group children relative to the group origin', () => {
    assert.deepEqual(childOrigin({ b: [90, 112, 20, 20], g: 1 }), [90, 112]);
    assert.deepEqual(childOrigin({ b: [90, 112, 20, 20] }), [0, 0]);
});

test('converts a vertical figma gradient transform to start and end points', () => {
    const { start, end } = gradientPoints([[0, 1, 0], [-1, 0, 1]]);
    assert.deepEqual(start, { x: 0.5, y: 0 });
    assert.deepEqual(end, { x: 0.5, y: 1 });
});

test('gives duplicate layer names stable unique keys', () => {
    assert.deepEqual(layerKeys(['a', 'b', 'a']), ['a#0', 'b#0', 'a#1']);
});

test('centres a text line inside a trimmed figma text box', () => {
    assert.equal(textTop(10, 20, 1), -5);
});

test('finds the bounding box offset of a layer rotated about its origin', () => {
    assert.deepEqual(rotatedOffset(100, 0, 0), [0, 0]);
    assert.deepEqual(rotatedOffset(100, 0, 90), [0, -100]);
    assert.deepEqual(rotatedOffset(100, 0, -90), [0, 0]);
    assert.deepEqual(rotatedOffset(20, 10, -90), [-10, 0]);
});

test('gives each inline svg its own definition ids', () => {
    const xml = '<path fill="url(#g)"/><linearGradient id="g"/>';
    assert.equal(uniqueSvgIds(xml, 'a1'), '<path fill="url(#a1-g)"/><linearGradient id="a1-g"/>');
});

test('ignores sub-pixel positions left over after release', () => {
    assert.equal(detectPin(999.4, 1040, 1000), null);
    assert.equal(detectPin(1000.6, 960, 1000), null);
});

test('maps scroll keys to one tab step', () => {
    assert.equal(keyDelta('ArrowDown', false), STEP_DISTANCE);
    assert.equal(keyDelta('PageUp', false), -STEP_DISTANCE);
    assert.equal(keyDelta(' ', true), -STEP_DISTANCE);
    assert.equal(keyDelta('a', false), null);
});

test('releases only when input pushes past the first or last tab', () => {
    assert.equal(stepProgress(0, -100, 660), null);
    assert.equal(stepProgress(660, 100, 660), null);
    assert.equal(stepProgress(0, 100, 660), 100);
    assert.equal(stepProgress(600, 100, 660), 660);
});
