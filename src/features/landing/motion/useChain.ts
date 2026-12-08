import { useEffect, useState } from 'react';
import type { Chain, Step } from './types';

/** 연쇄를 시간에 맞춰 진행시키고 현재 단계를 돌려준다. */
export function useChain(chain: Chain): Step {
    const [index, setIndex] = useState(0);
    const step = chain.steps[Math.min(index, chain.steps.length - 1)];

    useEffect(() => {
        const isLast = index >= chain.steps.length - 1;
        if (isLast && !chain.loop) return undefined;
        const next = isLast ? 0 : index + 1;
        const wait = step.hold + (index === 0 ? 0 : step.duration);
        const timer = setTimeout(() => setIndex(next), Math.max(wait, 30));
        return () => clearTimeout(timer);
    }, [chain, index, step]);

    return step;
}
