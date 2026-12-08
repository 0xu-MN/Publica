import type { Box } from '../logic/geometry';

export interface GradientFill {
    g: string;
    t: number[][];
    s: [string, number][];
}

export interface Layer {
    n: string;
    b: Box;
    g?: number;
    o?: number;
    rot?: number;
    mc?: string;
    f?: string | GradientFill | (string | GradientFill)[];
    s?: [string, number];
    r?: number | number[];
    e?: [string, number, number, number, string][];
    clip?: number;
    c?: number[];
    tx?: [string, number, string, string | null][];
    al?: string;
    svg?: string;
    rb?: [number, number];
}

export interface MotionData {
    roots: Record<string, number>;
    table: Layer[];
}

export interface Step {
    /** 상태 노드 id. 'self'면 인스턴스 자신의 레이어를 사용 */
    id: string;
    /** 다음 상태로 넘어가기 전 머무는 시간(ms) */
    hold: number;
    /** 이 상태로 들어올 때의 전환 시간(ms) */
    duration: number;
}

export interface Chain {
    steps: Step[];
    loop?: boolean;
    easing: string;
}
