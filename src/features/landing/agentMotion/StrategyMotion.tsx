import React from 'react';
import { Text, View } from 'react-native';
import { Sparkles } from 'lucide-react-native';
import { AnimatedFillBar, StaggerItem } from './parts';
import { styles } from './styles';

export function StrategyMotion() {
    return (
        <View style={styles.motionContentBox}>
            <View style={styles.motionTitleRow}>
                <Sparkles size={16} color="#7C3AED" />
                <Text style={styles.motionMainStatusText}>공고 평가 지표 역방향 스캔 중...</Text>
            </View>

            <View style={styles.strategyNodeGrid}>
                {[
                    { code: 'P', title: 'Problem 정의', score: '98점' },
                    { code: 'S', title: 'Solution 차별성', score: '95점' },
                    { code: 'S', title: 'Scale 비전', score: '92점' },
                    { code: 'T', title: 'Traction 실행안', score: '96점' },
                ].map((node, i) => (
                    <StaggerItem key={i} delay={i * 200}>
                        <View style={styles.strategyNodeCard}>
                            <View style={styles.nodeBadge}>
                                <Text style={styles.nodeBadgeText}>{node.code}</Text>
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.nodeTitle}>{node.title}</Text>
                                <View style={styles.nodeProgressTrack}>
                                    <AnimatedFillBar toPercent={90 + i * 2} delay={i * 250} fillColor="#7C3AED" trackColor="#E4E4E7" />
                                </View>
                            </View>
                            <Text style={styles.nodeScore}>{node.score}</Text>
                        </View>
                    </StaggerItem>
                ))}
            </View>
        </View>
    );
}
