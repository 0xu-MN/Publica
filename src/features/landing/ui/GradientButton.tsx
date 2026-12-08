import React from 'react';
import { TouchableOpacity, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const BUTTON_COLORS = ['#7C3AED', 'rgba(124,58,237,0.8)', '#7C3AED'] as const;

interface GradientButtonProps {
    width: number;
    height: number;
    onPress: () => void;
    label: string;
    children: React.ReactNode;
    style?: ViewStyle;
}

export function GradientButton({ width, height, onPress, label, children, style }: GradientButtonProps) {
    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.85}
            accessibilityRole="button"
            accessibilityLabel={label}
            style={style}
        >
            <LinearGradient
                colors={BUTTON_COLORS}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
                style={{ width, height, borderRadius: 25, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 }}
            >
                {children}
            </LinearGradient>
        </TouchableOpacity>
    );
}
