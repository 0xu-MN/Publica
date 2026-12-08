import { useCallback, useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';
import { detectPin, keyDelta, slideFromProgress, stepProgress, STEP_DISTANCE } from './logic/scrollPin';

interface ScrollHandle {
    scrollTo: (options: { y: number; animated: boolean }) => void;
    getScrollableNode?: () => Node;
}

/** 휠이 없는 터치 기기에서는 고정을 풀 방법이 없으므로 마우스/트랙패드에서만 고정한다. */
const hasFinePointer = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const isModalOpen = () => document.querySelector('[aria-modal="true"]') !== null;

/**
 * SOLUTION 섹션이 헤더 바로 아래에 닿으면 페이지를 고정하고, 휠 입력으로 탭을 넘긴다.
 * 스크롤 키도 같은 방식으로 동작하고, Esc나 터치는 바로 푼다.
 * 첫/마지막 탭에서 같은 방향으로 더 돌리면 풀린다. enabled=false(좁은 화면)면 동작하지 않는다.
 */
export function useSolutionScrollLock(slideCount: number, headerHeight: number, enabled: boolean) {
    const scrollRef = useRef<ScrollHandle | null>(null);
    const sectionY = useRef(0);
    const previousY = useRef(0);
    const progress = useRef(0);
    const pinnedRef = useRef(false);
    const [pinned, setPinned] = useState(false);
    const [active, setActive] = useState(0);
    const maxProgress = (slideCount - 1) * STEP_DISTANCE;

    const release = useCallback(() => {
        pinnedRef.current = false;
        setPinned(false);
    }, []);

    const select = useCallback((index: number) => {
        progress.current = index * STEP_DISTANCE;
        setActive(index);
    }, []);

    const onScroll = useCallback((y: number) => {
        const target = sectionY.current - headerHeight;
        const direction = detectPin(previousY.current, y, target);
        previousY.current = y;
        if (!enabled || Platform.OS !== 'web' || pinnedRef.current || !direction || !hasFinePointer()) return;
        pinnedRef.current = true;
        previousY.current = target;
        select(direction === 'down' ? 0 : slideCount - 1);
        scrollRef.current?.scrollTo({ y: target, animated: false });
        setPinned(true);
    }, [enabled, headerHeight, select, slideCount]);

    const advance = useCallback((delta: number) => {
        const next = stepProgress(progress.current, delta, maxProgress);
        if (next === null) {
            release();
            return;
        }
        progress.current = next;
        setActive(slideFromProgress(next, slideCount));
    }, [maxProgress, release, slideCount]);

    useEffect(() => {
        if (Platform.OS !== 'web') return undefined;
        const onWheel = (event: WheelEvent) => {
            // ctrlKey = 확대/축소(핀치) 제스처. 모달이나 헤더 위의 휠도 건드리지 않는다.
            const page = scrollRef.current?.getScrollableNode?.();
            if (!pinnedRef.current || event.ctrlKey || !page?.contains(event.target as Node)) return;
            event.preventDefault();
            advance(event.deltaY);
        };
        const onKeyDown = (event: KeyboardEvent) => {
            if (!pinnedRef.current || isModalOpen()) return;
            if (event.key === 'Escape') {
                release();
                return;
            }
            const delta = keyDelta(event.key, event.shiftKey);
            if (delta === null) return;
            event.preventDefault();
            advance(delta);
        };
        window.addEventListener('wheel', onWheel, { passive: false });
        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('touchstart', release, { passive: true });
        return () => {
            window.removeEventListener('wheel', onWheel);
            window.removeEventListener('keydown', onKeyDown);
            window.removeEventListener('touchstart', release);
        };
    }, [advance, release]);

    useEffect(() => {
        if (!enabled) release();
    }, [enabled, release]);

    const setSectionY = useCallback((y: number) => { sectionY.current = y; }, []);

    return { scrollRef, pinned, active, select, onScroll, setSectionY };
}
