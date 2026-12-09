/**
 * 전략 트리의 연결선. Figma에서 내보낸 선 SVG는 장면마다 길이·각도가 고정돼 있어
 * 카드가 이동하는 동안 어긋나므로, 카드 좌표에서 직접 계산한다.
 */
import type { Box } from './geometry';

export interface Connector {
    /** 두 끝점을 대각으로 갖는 상자. 상자를 보간하면 끝점이 카드를 정확히 따라간다. */
    b: Box;
    /** true면 왼쪽 아래 → 오른쪽 위 */
    rising: boolean;
    visible: boolean;
}

interface Card {
    n: string;
    b: Box;
}

const LINKS: Record<string, [from: string, to: string]> = {
    선1: ['박스1', '박스2'],
    선2: ['박스1', '박스3'],
    선3: ['박스1', '박스4'],
    선4: ['박스3', '박스5'],
};

/**
 * 연결선을 이름순으로 맨 앞(카드 뒤)에 고정한다. 장면마다 순서가 바뀌면
 * DOM 노드가 옮겨지면서 진행 중인 CSS 전환이 끊긴다.
 */
export function stableOrder<T extends { n: string }>(layers: readonly T[]): T[] {
    const links = layers.filter((layer) => layer.n in LINKS);
    const others = layers.filter((layer) => !(layer.n in LINKS));
    return [...[...links].sort((a, b) => a.n.localeCompare(b.n)), ...others];
}

export function connectorFor(name: string, siblings: readonly Card[]): Connector | null {
    const link = LINKS[name];
    if (!link) return null;
    const [from, to] = link.map((n) => siblings.find((card) => card.n === n)?.b);
    if (!from || !to) return null;

    const x1 = from[0] + from[2];
    const y1 = from[1] + from[3] / 2;
    const x2 = to[0];
    const y2 = to[1] + to[3] / 2;

    return {
        b: [x1, Math.min(y1, y2), Math.max(x2 - x1, 0), Math.abs(y2 - y1)],
        // 수평은 상승으로 본다: 생겨나는 카드는 위쪽 점에서 내려오므로 전환 중 방향이 바뀌지 않는다.
        rising: y2 <= y1,
        // 아직 크기가 없는 카드로 향하는 선은 숨긴다(카드와 함께 나타난다).
        visible: to[2] > 0,
    };
}
