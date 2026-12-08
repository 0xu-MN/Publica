import React from 'react';
import { ScrollView, useWindowDimensions, View } from 'react-native';
import Footer from './Footer';
import { stageScale } from '../features/landing/logic/scale';
import { AgentSection } from '../features/landing/sections/AgentSection';
import { CtaSection } from '../features/landing/sections/CtaSection';
import { HeroSection } from '../features/landing/sections/HeroSection';
import { PainSection } from '../features/landing/sections/PainSection';
import { SOLUTION_HEIGHT, SOLUTION_TABS, SolutionSection } from '../features/landing/sections/SolutionSection';
import { WhySection } from '../features/landing/sections/WhySection';
import { useSolutionScrollLock } from '../features/landing/useSolutionScrollLock';
import { COLORS, LAYOUT } from '../theme/landingTokens';

const COMPACT_BELOW = 900;
const PAGE_GUTTER = 40;

interface LandingPageProps {
    onLoginPress: () => void;
    onStartFree: () => void;
    onNavigateToPricing: () => void;
}

export function LandingPage({ onStartFree, onNavigateToPricing }: LandingPageProps) {
    const { width, height } = useWindowDimensions();
    const compact = width < COMPACT_BELOW;
    const stage = { available: width - PAGE_GUTTER, width: LAYOUT.contentWidth };
    const scale = stageScale({ ...stage, maxScale: LAYOUT.desktopMaxScale });
    // 고정되는 SOLUTION 섹션은 헤더 아래 화면 높이 안에 통째로 들어와야 한다.
    const viewHeight = height - LAYOUT.headerHeight;
    const solutionScale = stageScale({
        ...stage, availableHeight: viewHeight, height: SOLUTION_HEIGHT, maxScale: LAYOUT.desktopMaxScale,
    });
    // 하단 CTA는 바로 위 WHY 섹션(배포본, 1420px)과 같은 폭을 유지한다.
    const ctaScale = stageScale(stage);
    const lock = useSolutionScrollLock(SOLUTION_TABS.length, LAYOUT.headerHeight, !compact);
    const section = { compact, scale, width };

    return (
        <ScrollView
            ref={lock.scrollRef as React.RefObject<ScrollView>}
            style={{ flex: 1, backgroundColor: COLORS.backgroundSoft }}
            showsVerticalScrollIndicator={false}
            scrollEnabled={!lock.pinned}
            scrollEventThrottle={16}
            onScroll={(event) => lock.onScroll(event.nativeEvent.contentOffset.y)}
        >
            <HeroSection {...section} onStart={onStartFree} />
            <PainSection {...section} />
            <View onLayout={(event) => lock.setSectionY(event.nativeEvent.layout.y)}>
                <SolutionSection {...section} scale={solutionScale} minHeight={viewHeight} active={lock.active} onSelect={lock.select} />
            </View>
            <AgentSection {...section} onLearnMore={onStartFree} />
            <WhySection {...section} />
            <CtaSection {...section} scale={ctaScale} onStart={onStartFree} onPricing={onNavigateToPricing} />
            <Footer />
        </ScrollView>
    );
}
