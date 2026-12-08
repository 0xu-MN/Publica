import React from 'react';
import { Platform, Text, TextProps, TextStyle } from 'react-native';

export const FONT_FAMILY = Platform.OS === 'web'
    ? '"Pretendard Variable", Pretendard, -apple-system, BlinkMacSystemFont, system-ui, sans-serif'
    : undefined;

const TRACKING = -0.025;

export type Weight = '400' | '500' | '600' | '700' | '800';

interface TxtProps extends TextProps {
    size: number;
    weight?: Weight;
    color?: string;
    line?: number;
    center?: boolean;
}

export function Txt({ size, weight = '400', color = '#000000', line, center, style, ...rest }: TxtProps) {
    const base: TextStyle = {
        fontFamily: FONT_FAMILY,
        fontSize: size,
        fontWeight: weight,
        color,
        lineHeight: line ?? Math.round(size * 1.4),
        letterSpacing: size * TRACKING,
        textAlign: center ? 'center' : 'left',
        ...(Platform.OS === 'web' ? ({ wordBreak: 'keep-all' } as TextStyle) : null),
    };
    return <Text {...rest} style={[base, style]} />;
}
