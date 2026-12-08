import React from 'react';
import { View } from 'react-native';
import { COLORS } from '../../../theme/landingTokens';
import { Txt } from './Txt';

interface SectionHeaderProps {
    badge: string;
    title: string;
    lines: readonly string[];
    compact: boolean;
}

/** 밝은 섹션 공통 머리말 (연보라 배지 + 제목 + 설명) */
export function SectionHeader({ badge, title, lines, compact }: SectionHeaderProps) {
    return (
        <View style={{ alignItems: 'center', gap: compact ? 20 : 45 }}>
            <View style={{ width: 215, height: 52, borderRadius: 10, backgroundColor: COLORS.backgroundAlt, alignItems: 'center', justifyContent: 'center', boxShadow: '0px 2px 3px rgba(0,0,0,0.15)' }}>
                <Txt size={22} weight="600" color={COLORS.accent}>{badge}</Txt>
            </View>
            <View style={{ alignItems: 'center', gap: compact ? 20 : 40 }}>
                <Txt size={compact ? 28 : 48} weight="800" line={compact ? 38 : 58} center accessibilityRole="header">{title}</Txt>
                <View style={{ alignItems: 'center', gap: compact ? 4 : 8 }}>
                    {lines.map((line) => (
                        <Txt key={line} size={compact ? 15 : 20} color={COLORS.textSecondary} line={compact ? 22 : 24} center>{line}</Txt>
                    ))}
                </View>
            </View>
        </View>
    );
}
