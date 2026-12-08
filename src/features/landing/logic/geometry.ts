/** Figma 레이어 좌표/그라데이션 변환 */

export type Box = [number, number, number, number];

export interface Point {
    x: number;
    y: number;
}

/** Figma GROUP의 자식 좌표는 그룹이 아닌 상위 프레임 기준이라 그룹 원점을 빼야 한다. */
export function childOrigin(node: { b: Box; g?: number }): [number, number] {
    return node.g ? [node.b[0], node.b[1]] : [0, 0];
}

/** Figma gradientTransform(노드 → 그라데이션 공간)을 LinearGradient start/end로 바꾼다. */
export function gradientPoints(transform: number[][]): { start: Point; end: Point } {
    const [a, b, c] = transform[0];
    const lengthSquared = a * a + b * b || 1;
    const atCentre = a * 0.5 + b * 0.5 + c;
    const start = { x: 0.5 - (a * atCentre) / lengthSquared, y: 0.5 - (b * atCentre) / lengthSquared };
    const end = { x: start.x + a / lengthSquared, y: start.y + b / lengthSquared };
    return { start, end };
}

export function layerKeys(names: readonly string[]): string[] {
    return names.map((name, index) => `${name}#${names.slice(0, index).filter((n) => n === name).length}`);
}

/** Figma의 트림된 텍스트 박스 안에 줄 상자를 세로 중앙 정렬하기 위한 top 오프셋 */
export function textTop(boxHeight: number, lineHeight: number, lines: number): number {
    return (boxHeight - lineHeight * lines) / 2;
}

/**
 * Figma의 회전 레이어는 x/y가 회전 전 원점이다. SVG는 회전이 반영된 경계 상자로 내보내지므로
 * 원점에서 경계 상자 좌상단까지의 거리를 구한다. rotation은 Figma 값(반시계 +).
 */
export function rotatedOffset(width: number, height: number, rotation: number): [number, number] {
    const radians = (rotation * Math.PI) / 180;
    const cos = Math.cos(radians);
    const sin = Math.sin(radians);
    const corners = [[0, 0], [width, 0], [0, height], [width, height]];
    const xs = corners.map(([x, y]) => x * cos + y * sin);
    const ys = corners.map(([x, y]) => y * cos - x * sin);
    const round = (value: number) => Math.round(value * 10) / 10 + 0;
    return [round(Math.min(...xs)), round(Math.min(...ys))];
}

/** 한 문서에 인라인 SVG가 여럿이면 같은 id(그라데이션 등)가 충돌하므로 접두어를 붙인다. */
export function uniqueSvgIds(xml: string, prefix: string): string {
    return xml.replace(/id="([^"]+)"/g, `id="${prefix}-$1"`).replace(/url\(#([^)]+)\)/g, `url(#${prefix}-$1)`);
}
