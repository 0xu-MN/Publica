import React, { useEffect, useRef } from 'react';
import { Animated, Text, View } from 'react-native';
import { DraftMotion } from './DraftMotion';
import { GrantMotion } from './GrantMotion';
import { StrategyMotion } from './StrategyMotion';
import { styles } from './styles';

/** AGENTS 순서와 같다: 전략 수립 → 초안 작성 → 공고 탐색 */
const SCENES = [StrategyMotion, DraftMotion, GrantMotion];

export function AgentLiveMotion({ activeIndex }: { activeIndex: number }) {
    const pulseAnim = useRef(new Animated.Value(0.4)).current;

    useEffect(() => {
        // 은은하게 반짝이는 펄스 애니메이션
        const pulse = Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, { toValue: 1, duration: 1200, useNativeDriver: true }),
                Animated.timing(pulseAnim, { toValue: 0.4, duration: 1200, useNativeDriver: true }),
            ])
        );
        pulse.start();
        return () => pulse.stop();
    }, [activeIndex]);

    const Scene = SCENES[activeIndex];

    return (
        <View style={styles.liveMotionContainer}>
            {/* 상단 윈도우 컨트롤 도트 */}
            <View style={styles.liveMotionHeader}>
                <View style={{ flexDirection: 'row', gap: 6 }}>
                    <View style={[styles.windowDot, { backgroundColor: '#FF5F56' }]} />
                    <View style={[styles.windowDot, { backgroundColor: '#FFBD2E' }]} />
                    <View style={[styles.windowDot, { backgroundColor: '#27C93F' }]} />
                </View>
                <View style={styles.liveBadge}>
                    <Animated.View style={[styles.liveDot, { opacity: pulseAnim }]} />
                    <Text style={styles.liveBadgeText}>AI AGENT ACTIVE</Text>
                </View>
            </View>

            <Scene key={activeIndex} />
        </View>
    );
}
