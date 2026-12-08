import React, { useEffect, useRef, useState } from 'react';
import { Animated, Text, TextStyle, View, StyleProp } from 'react-native';

/* 공통: 0% → toPercent 로 채워지는 진행바 */
export function AnimatedFillBar({ toPercent, delay, trackColor = '#2D2D35', fillColor = '#7C3AED' }: { toPercent: number; delay: number; trackColor?: string; fillColor?: string }) {
    const anim = useRef(new Animated.Value(0)).current;
    useEffect(() => {
        anim.setValue(0);
        Animated.timing(anim, { toValue: toPercent, duration: 900, delay, useNativeDriver: false }).start();
    }, []);
    return (
        <View style={{ height: 8, borderRadius: 4, backgroundColor: trackColor, overflow: 'hidden' }}>
            <Animated.View style={{ height: '100%', borderRadius: 4, backgroundColor: fillColor, width: anim.interpolate({ inputRange: [0, 100], outputRange: ['0%', '100%'] }) }} />
        </View>
    );
}

export function StaggerItem({ children, delay }: { children: React.ReactNode; delay: number }) {
    const fade = useRef(new Animated.Value(0)).current;
    useEffect(() => {
        Animated.timing(fade, { toValue: 1, duration: 400, delay, useNativeDriver: true }).start();
    }, []);
    return (
        <Animated.View style={{ opacity: fade, transform: [{ translateX: fade.interpolate({ inputRange: [0, 1], outputRange: [-10, 0] }) }] }}>
            {children}
        </Animated.View>
    );
}

export function TypewriterText({ text, style, speed = 35 }: { text: string; style?: StyleProp<TextStyle>; speed?: number }) {
    const [shown, setShown] = useState('');
    useEffect(() => {
        setShown('');
        let i = 0;
        const id = setInterval(() => {
            i++;
            setShown(text.slice(0, i));
            if (i >= text.length) clearInterval(id);
        }, speed);
        return () => clearInterval(id);
    }, [text]);
    return <Text style={style}>{shown}<Text style={{ opacity: shown.length < text.length ? 1 : 0 }}>▍</Text></Text>;
}
