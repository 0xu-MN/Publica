import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { ArrowRight } from 'lucide-react-native';
import { COLORS } from '../../../theme/landingTokens';
import { stageScale } from '../logic/scale';
import { GradientButton } from '../ui/GradientButton';
import { ScaledStage } from '../ui/ScaledStage';
import { Txt } from '../ui/Txt';
import { CtaGraphic, GRAPHIC_HEIGHT, GRAPHIC_WIDTH } from './CtaGraphic';
import type { SectionProps } from './types';

interface CtaSectionProps extends SectionProps {
    onStart: () => void;
    onPricing: () => void;
}

const SUB = ['PUBLICA와 함께라면 공고 탐색부터 완성본 출력까지,', '혼자 고민하던 시간이 사라집니다.'];

function Copy({ compact }: { compact: boolean }) {
    return (
        <View style={{ gap: compact ? 20 : 34 }}>
            <Txt size={compact ? 28 : 48} weight="700" color={COLORS.accent} line={compact ? 38 : 50} accessibilityRole="header">더 이상 밤새우지 않아도 됩니다.</Txt>
            <View style={{ gap: compact ? 4 : 5 }}>
                {SUB.map((line) => <Txt key={line} size={compact ? 15 : 24} color={COLORS.textTertiary} line={compact ? 22 : 29}>{line}</Txt>)}
            </View>
        </View>
    );
}

function Actions({ compact, onStart, onPricing }: Pick<CtaSectionProps, 'compact' | 'onStart' | 'onPricing'>) {
    return (
        <View style={{ gap: 14, alignItems: 'flex-start' }}>
            <GradientButton width={compact ? 295 : 369} height={50} onPress={onStart} label="지금 바로 사업계획서 초안 작성하기">
                <Txt size={compact ? 16 : 20} weight="800" color="#FFFFFF">지금 바로 사업계획서 초안 작성하기</Txt>
                <View style={{ transform: [{ rotate: '-43deg' }] }}><ArrowRight size={compact ? 18 : 22} color="#FFFFFF" /></View>
            </GradientButton>
            <TouchableOpacity onPress={onPricing} accessibilityRole="link" style={{ marginLeft: 31 }}>
                <Txt size={16} color={COLORS.textTertiary}>요금제 자세히 보기  &gt;</Txt>
            </TouchableOpacity>
        </View>
    );
}

export function CtaSection({ compact, scale, width, onStart, onPricing }: CtaSectionProps) {
    const card = { backgroundColor: '#FFFFFF', borderRadius: 25, boxShadow: '10px 10px 30px rgba(0,0,0,0.06)', overflow: 'hidden' as const };
    if (compact) {
        const graphicScale = stageScale({ available: width - 40, width: GRAPHIC_WIDTH });
        return (
            <View style={{ paddingVertical: 64, paddingHorizontal: 20 }}>
                <View style={[card, { paddingTop: 28, gap: 24 }]}>
                    <View style={{ paddingHorizontal: 20, gap: 24 }}>
                        <Copy compact />
                        <Actions compact onStart={onStart} onPricing={onPricing} />
                    </View>
                    <ScaledStage width={GRAPHIC_WIDTH} height={GRAPHIC_HEIGHT} scale={graphicScale}><CtaGraphic /></ScaledStage>
                </View>
            </View>
        );
    }
    return (
        <View style={{ paddingTop: 220, paddingBottom: 160 }}>
            <ScaledStage width={1420} height={450} scale={scale}>
                <View style={[card, { width: 1420, height: 450 }]}>
                    <View style={{ position: 'absolute', left: 50, top: 62 }}><Copy compact={false} /></View>
                    <View style={{ position: 'absolute', left: 50, top: 275 }}><Actions compact={false} onStart={onStart} onPricing={onPricing} /></View>
                    <View style={{ position: 'absolute', left: 769, top: 100 }}><CtaGraphic /></View>
                </View>
            </ScaledStage>
        </View>
    );
}
