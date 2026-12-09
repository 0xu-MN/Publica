import assert from 'node:assert/strict';
import test from 'node:test';
import { connectorFor, stableOrder } from './connectors';
import type { Box } from './geometry';

const card = (n: string, b: Box) => ({ n, b });
// 전략 트리의 마지막 장면(5:570) 카드 좌표
const CARDS = [
    card('박스1', [163, 192, 162, 98]),
    card('박스2', [419, 38, 162, 98]),
    card('박스3', [419, 192, 162, 98]),
    card('박스4', [419, 346, 162, 98]),
    card('박스5', [675, 192, 162, 98]),
];

test('joins the right edge of the source card to the left edge of an upper card', () => {
    assert.deepEqual(connectorFor('선1', CARDS), { b: [325, 87, 94, 154], rising: true, visible: true });
});

test('draws straight and falling links between card centres', () => {
    assert.deepEqual(connectorFor('선2', CARDS), { b: [325, 241, 94, 0], rising: true, visible: true });
    assert.deepEqual(connectorFor('선3', CARDS), { b: [325, 241, 94, 154], rising: false, visible: true });
    assert.deepEqual(connectorFor('선4', CARDS), { b: [581, 241, 94, 0], rising: true, visible: true });
});

test('follows a card that has no size yet, but stays hidden until it appears', () => {
    // 끝점이 처음부터 카드를 따라가야 카드가 생겨날 때 선과 벌어지지 않는다.
    const cards = [card('박스3', [419, 192, 162, 98]), card('박스5', [900, 100, 0, 0])];
    assert.deepEqual(connectorFor('선4', cards), { b: [581, 100, 319, 141], rising: true, visible: false });
});

test('keeps connectors in one order across states so running transitions are not reset', () => {
    // 장면마다 데이터의 선 순서가 다르면 DOM 노드가 옮겨지며 CSS 전환이 끊긴다.
    const names = (list: string[]) => stableOrder(list.map((n) => ({ n }))).map((layer) => layer.n);
    assert.deepEqual(names(['선4', '선3', '선2', '선1', '박스5', '박스1']), ['선1', '선2', '선3', '선4', '박스5', '박스1']);
    assert.deepEqual(names(['선3', '선1', '선4', '선2', '박스5', '박스1']), ['선1', '선2', '선3', '선4', '박스5', '박스1']);
});

test('ignores layers that are not connectors or have no cards', () => {
    assert.equal(connectorFor('박스1', CARDS), null);
    assert.equal(connectorFor('선1', []), null);
});
