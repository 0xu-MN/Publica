/** Figma 프로토타입의 Smart Animate 연쇄를 그대로 옮긴 표 */
import type { Chain, Step } from './types';

const EASE = 'ease-in-out';
const GENTLE = 'cubic-bezier(0.37, 0, 0.25, 1.15)';

const evenSteps = (ids: string[], hold: number, duration: number): Step[] =>
    ids.map((id) => ({ id, hold, duration }));

/** 탭(0~3)별 최상위 연쇄 */
export const TAB_CHAINS: Chain[] = [
    { easing: EASE, steps: [{ id: '1:149', hold: 2300, duration: 0 }, { id: '1:161', hold: 500, duration: 0 }, { id: '1:171', hold: 0, duration: 500 }] },
    { easing: EASE, steps: evenSteps(['5:717', '5:668', '5:619', '5:570'], 50, 1250) },
    { easing: GENTLE, steps: evenSteps(['1:382', '1:422', '1:462', '1:502', '1:402', '1:442', '1:482', '1:522', '1:542'], 0, 1020) },
    { easing: 'ease-out', steps: [{ id: '1:945', hold: 5400, duration: 0 }, { id: '1:969', hold: 4700, duration: 600 }, { id: '1:911', hold: 0, duration: 800 }] },
];

/** 인스턴스(메인 컴포넌트 id)별 내부 연쇄 */
export const NESTED_CHAINS: Record<string, Chain> = {
    '1:40': { easing: EASE, steps: [{ id: 'self', hold: 0, duration: 0 }, { id: '1:21', hold: 0, duration: 1000 }] },
    '1:8': { easing: EASE, loop: true, steps: evenSteps(['self', '1:12', '1:16'], 150, 100) },
    '1:60': { easing: EASE, loop: true, steps: evenSteps(['self', '1:64', '1:68'], 150, 100) },
    '1:88': { easing: EASE, steps: [{ id: 'self', hold: 500, duration: 0 }, { id: '1:119', hold: 0, duration: 800 }] },
    '1:563': { easing: EASE, steps: evenSteps(['self', '1:578', '1:593', '1:608', '1:623'], 300, 300) },
    '1:639': { easing: EASE, steps: evenSteps(['self', '1:676', '1:723', '1:773', '1:824', '1:873'], 300, 600) },
};
