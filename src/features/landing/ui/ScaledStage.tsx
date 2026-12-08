import React from 'react';
import { View } from 'react-native';

interface ScaledStageProps {
    width: number;
    height: number;
    scale: number;
    children: React.ReactNode;
}

/** 디자인 픽셀 좌표 그대로 그린 뒤 통째로 축소한다. */
export function ScaledStage({ width, height, scale, children }: ScaledStageProps) {
    return (
        <View style={{ width: width * scale, height: height * scale, alignSelf: 'center' }}>
            <View style={{ width, height, transform: [{ scale }], transformOrigin: 'top left' }}>
                {children}
            </View>
        </View>
    );
}
