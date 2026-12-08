interface StageScaleInput {
    available: number;
    width: number;
    availableHeight?: number;
    height?: number;
    maxScale?: number;
}

/** 디자인 좌표계 무대를 화면에 맞추는 배율(기본 상한 1 = 확대하지 않음). */
export function stageScale({ available, width, availableHeight, height, maxScale = 1 }: StageScaleInput): number {
    const byWidth = available > 0 ? available / width : 1;
    const byHeight = availableHeight && height ? availableHeight / height : 1;
    return Math.min(maxScale, byWidth, byHeight);
}
