import React from 'react';
import { Image, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowRight, Sparkle } from 'lucide-react-native';
import { COLORS } from '../../../theme/landingTokens';
import { GradientButton } from '../ui/GradientButton';
import { ScaledStage } from '../ui/ScaledStage';
import { Txt } from '../ui/Txt';
import type { SectionProps } from './types';

const HERO_IMAGE = require('../../../../assets/landing/hero_visual.png');
const FADE = ['#F8F8F8', 'rgba(248,248,248,0.85)', 'rgba(248,248,248,0)'] as const;
const STATS = [
    { value: '3만+', label: '수집 공고' },
    { value: '10분', label: '초안 완성' },
    { value: '무료', label: '체험 가능' },
];
const TITLE_SHADOW = { textShadowColor: 'rgba(0,0,0,0.25)', textShadowOffset: { width: 0, height: 4 }, textShadowRadius: 4 };

function Badge() {
    return (
        <View style={{ width: 210, height: 34, borderRadius: 10, backgroundColor: COLORS.backgroundAlt, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, boxShadow: '0px 2px 3px rgba(0,0,0,0.15)' }}>
            <Sparkle size={16} color={COLORS.accent} />
            <Txt size={16} weight="500" color={COLORS.accent}>맞춤형 지원사업 AI 솔루션</Txt>
        </View>
    );
}

function Title({ compact }: { compact: boolean }) {
    const size = compact ? 30 : 48;
    const line = compact ? 44 : 72;
    const accent = { color: COLORS.accent };
    return (
        <View accessibilityRole="header">
            <Txt size={size} weight="800" color="#111111" line={line} center style={TITLE_SHADOW}>
                <Txt size={size} weight="800" line={line} style={accent}>공고</Txt>는 찾았는데,
            </Txt>
            <Txt size={size} weight="800" color="#111111" line={line} center style={TITLE_SHADOW}>
                아직 한 줄도 <Txt size={size} weight="800" line={line} style={accent}>못 썼나요</Txt>?
            </Txt>
        </View>
    );
}

function Stats() {
    return (
        <View style={{ flexDirection: 'row', width: 250, alignItems: 'center', justifyContent: 'space-between' }}>
            {STATS.map((stat, i) => (
                <React.Fragment key={stat.label}>
                    {i > 0 && <View style={{ width: 1, height: 25, backgroundColor: '#999999' }} />}
                    <View style={{ alignItems: 'center', gap: 2 }}>
                        <Txt size={30} weight="700" color="#111111" line={34}>{stat.value}</Txt>
                        <Txt size={14} weight="600" color={COLORS.textSecondary}>{stat.label}</Txt>
                    </View>
                </React.Fragment>
            ))}
        </View>
    );
}

function StartButton({ onPress }: { onPress: () => void }) {
    return (
        <GradientButton width={300} height={42} onPress={onPress} label="지금 바로 작성하기">
            <Txt size={25} weight="600" color="#FFFFFF" line={30}>지금 바로 작성하기</Txt>
            <ArrowRight size={30} color="#FFFFFF" />
        </GradientButton>
    );
}

const at = (top: number) => ({ position: 'absolute' as const, top, left: 0, width: 490, alignItems: 'center' as const });

export function HeroSection({ compact, scale, width, onStart }: SectionProps & { onStart: () => void }) {
    if (compact) {
        return (
            <View style={{ alignItems: 'center', paddingTop: 112, paddingBottom: 48, paddingHorizontal: 20, gap: 24 }}>
                <Badge />
                <Title compact />
                <Txt size={16} weight="600" color={COLORS.textTertiary} center>AI가 대신 씁니다. 당신은 제출만 하세요</Txt>
                <Stats />
                <StartButton onPress={onStart} />
                <Image source={HERO_IMAGE} resizeMode="cover" style={{ width: width - 40, height: (width - 40) * 0.6, borderRadius: 20 }} />
            </View>
        );
    }
    return (
        <ScaledStage width={1420} height={900} scale={scale}>
            <View style={{ position: 'absolute', left: 287, top: 150, width: 1133, height: 680, borderRadius: 40, overflow: 'hidden' }}>
                {/* 사진을 2px 안쪽에 둬서 왼쪽 가장자리가 페이드 밖으로 비치는 세로줄을 막는다. */}
                <Image source={HERO_IMAGE} resizeMode="cover" style={{ marginLeft: 2, width: 1131, height: 680 }} />
                <LinearGradient colors={FADE} locations={[0, 0.45, 1]} start={{ x: 0, y: 0.5 }} end={{ x: 1, y: 0.5 }} style={{ position: 'absolute', left: -2, top: -2, bottom: -2, width: 272 }} />
            </View>
            <View style={at(277)}><Badge /></View>
            <View style={at(324)}><Title compact={false} /></View>
            <View style={at(488)}><Txt size={18} weight="600" color={COLORS.textTertiary}>AI가 대신 씁니다. 당신은 제출만 하세요</Txt></View>
            <View style={at(542)}><Stats /></View>
            <View style={at(651)}><StartButton onPress={onStart} /></View>
        </ScaledStage>
    );
}
