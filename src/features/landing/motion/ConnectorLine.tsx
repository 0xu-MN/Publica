import React from 'react';
import { View, ViewStyle } from 'react-native';
import Svg, { Line } from 'react-native-svg';
import type { Connector } from '../logic/connectors';

/** Figma 선의 가로 방향 그라데이션(보라 → 흰 심선)을 겹친 획으로 표현 */
const STROKES = [
    { width: 8, color: '#7C3AED', opacity: 0.5 },
    { width: 4, color: '#FFFFFF', opacity: 0.7 },
    { width: 2, color: '#FFFFFF', opacity: 1 },
];

interface ConnectorLineProps {
    connector: Connector;
    origin: [number, number];
    transition: ViewStyle;
}

export function ConnectorLine({ connector, origin, transition }: ConnectorLineProps) {
    const [x, y, width, height] = connector.b;
    const [startY, endY] = connector.rising ? ['100%', '0%'] : ['0%', '100%'];
    return (
        <View
            style={[
                // 가로선도 그려지도록 높이는 최소 1px
                {
                    position: 'absolute', left: x - origin[0], top: y - origin[1], width, height: Math.max(height, 1),
                    opacity: connector.visible ? 1 : 0,
                },
                transition,
            ]}
        >
            <Svg width="100%" height="100%" style={{ overflow: 'visible' }}>
                {STROKES.map((stroke) => (
                    <Line
                        key={stroke.width}
                        x1="0%" y1={startY} x2="100%" y2={endY}
                        stroke={stroke.color} strokeWidth={stroke.width} strokeOpacity={stroke.opacity}
                    />
                ))}
            </Svg>
        </View>
    );
}
