/** SOLUTION 섹션 스크롤 고정(세로 휠 → 탭 전환) 순수 로직 */

/** 탭 1개를 넘기는 데 필요한 누적 휠 델타 */
export const STEP_DISTANCE = 220;

/** 확대/배율에서 남는 소수점 오차 허용치(px) */
const PIN_TOLERANCE = 1;

const FORWARD_KEYS = ['ArrowDown', 'PageDown'];
const BACKWARD_KEYS = ['ArrowUp', 'PageUp'];

export type PinDirection = 'down' | 'up' | null;

export function clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
}

/** 이전/현재 스크롤 위치가 target을 "통과"한 경우에만 고정한다(빠른 스크롤도 놓치지 않음). */
export function detectPin(previousY: number, y: number, target: number): PinDirection {
    if (previousY < target - PIN_TOLERANCE && y >= target) return 'down';
    if (previousY > target + PIN_TOLERANCE && y <= target) return 'up';
    return null;
}

export function slideFromProgress(progress: number, slideCount: number): number {
    return clamp(Math.round(progress / STEP_DISTANCE), 0, slideCount - 1);
}

/** 스크롤 키 1번 = 탭 1칸. 스크롤 키가 아니면 null. */
export function keyDelta(key: string, shiftKey: boolean): number | null {
    if (key === ' ') return shiftKey ? -STEP_DISTANCE : STEP_DISTANCE;
    if (FORWARD_KEYS.includes(key)) return STEP_DISTANCE;
    if (BACKWARD_KEYS.includes(key)) return -STEP_DISTANCE;
    return null;
}

/** 다음 누적값. 첫/마지막 탭을 넘어서는 입력이면 null(고정 해제). */
export function stepProgress(progress: number, delta: number, maxProgress: number): number | null {
    const leaving = (progress <= 0 && delta < 0) || (progress >= maxProgress && delta > 0);
    return leaving ? null : clamp(progress + delta, 0, maxProgress);
}
