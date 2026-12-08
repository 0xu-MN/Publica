import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { COLORS } from '../../../theme/landingTokens';
import { STAGE_HEIGHT, STAGE_WIDTH, SolutionStage } from '../motion/SolutionStage';
import { stageScale } from '../logic/scale';
import { ScaledStage } from '../ui/ScaledStage';
import { Txt } from '../ui/Txt';
import type { SectionProps } from './types';

export const SOLUTION_HEIGHT = 900;
export const SOLUTION_TABS = ['공고 탐색', '전략 수집', '초안 작성', '양식매핑 & 다운로드'];

/** 500px 탭 줄 안에서 활성 밑줄의 위치 */
const UNDERLINES = [{ left: 0, width: 100 }, { left: 105, width: 100 }, { left: 212, width: 100 }, { left: 336, width: 150 }];
const TAB_BOXES = [{ left: 12, width: 72 }, { left: 118, width: 72 }, { left: 226, width: 72 }, { left: 332, width: 156 }];
const DESCRIPTION = ['단순한 글쓰기 도구가 아닙니다. 공고 탐색 부터 초안완성까지,', '지원사업 성공의 전 과정을 PUBLICA가 함께 합니다.'];

interface SolutionSectionProps extends SectionProps {
    active: number;
    onSelect: (index: number) => void;
    /** 고정되는 동안 다음 섹션이 비치지 않도록 채울 높이(데스크톱) */
    minHeight: number;
}

function Heading({ compact }: { compact: boolean }) {
    return (
        <View style={{ alignItems: 'center', gap: compact ? 12 : 25 }}>
            <Txt size={20} weight="600" color={COLORS.accent} line={22}>SOLUTION</Txt>
            <Txt size={compact ? 28 : 48} weight="800" color="#FFFFFF" line={compact ? 38 : 50} center accessibilityRole="header">이렇게 해결하고자 합니다.</Txt>
            <View style={{ marginTop: compact ? 0 : 15 }}>
                {DESCRIPTION.map((line) => (
                    <Txt key={line} size={compact ? 14 : 20} color="rgba(255,255,255,0.5)" line={compact ? 22 : 30} center>{line}</Txt>
                ))}
            </View>
        </View>
    );
}

function Tabs({ active, onSelect }: Pick<SolutionSectionProps, 'active' | 'onSelect'>) {
    return (
        <View style={{ width: 500, height: 42 }} accessibilityRole="tablist">
            {SOLUTION_TABS.map((label, i) => (
                <TouchableOpacity
                    key={label}
                    onPress={() => onSelect(i)}
                    accessibilityRole="tab"
                    accessibilityState={{ selected: i === active }}
                    style={{ position: 'absolute', top: 0, left: TAB_BOXES[i].left - 8, width: TAB_BOXES[i].width + 16, paddingVertical: 7, alignItems: 'center' }}
                >
                    <Txt size={20} weight="600" color={i === active ? '#FFFFFF' : COLORS.textTertiary} line={26} numberOfLines={1}>{label}</Txt>
                </TouchableOpacity>
            ))}
            <View style={{ position: 'absolute', left: 0, top: 40, width: 500, height: 1, backgroundColor: '#505050' }} />
            <View style={{ position: 'absolute', top: 41, height: 1.5, backgroundColor: '#FFFFFF', ...UNDERLINES[active] }} />
        </View>
    );
}

export function SolutionSection({ compact, scale, width, active, onSelect, minHeight }: SolutionSectionProps) {
    if (compact) {
        const small = stageScale({ available: width - 16, width: STAGE_WIDTH });
        return (
            <View style={{ backgroundColor: '#000000', paddingVertical: 56, alignItems: 'center', gap: 24 }}>
                <View style={{ paddingHorizontal: 20 }}><Heading compact /></View>
                <ScaledStage width={STAGE_WIDTH} height={STAGE_HEIGHT} scale={small}>
                    <SolutionStage key={active} tab={active} />
                </ScaledStage>
                <ScaledStage width={500} height={42} scale={stageScale({ available: width - 16, width: 500 })}>
                    <Tabs active={active} onSelect={onSelect} />
                </ScaledStage>
            </View>
        );
    }
    return (
        <View style={{ backgroundColor: '#000000', minHeight, justifyContent: 'center' }}>
            <ScaledStage width={1420} height={SOLUTION_HEIGHT} scale={scale}>
                <View style={{ position: 'absolute', top: 40, left: 0, right: 0 }}><Heading compact={false} /></View>
                <View style={{ position: 'absolute', top: 237, left: 210 }}>
                    <SolutionStage key={active} tab={active} />
                </View>
                <View style={{ position: 'absolute', top: 823, left: 460 }}>
                    <Tabs active={active} onSelect={onSelect} />
                </View>
            </ScaledStage>
        </View>
    );
}
