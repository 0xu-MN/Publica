import React from 'react';
import { Text, View } from 'react-native';
import { Zap } from 'lucide-react-native';
import { AnimatedFillBar, StaggerItem } from './parts';
import { styles } from './styles';

// 글자색만 배포본보다 밝게 했다(어두운 카드 위에서 안 보이던 문제).
export function GrantMotion() {
    return (
        <View style={styles.motionContentBox}>
            <View style={styles.motionTitleRow}>
                <Zap size={16} color="#7C3AED" />
                <Text style={styles.motionMainStatusText}>전국 30,000개 기관 공고 AI 스코어링 분석...</Text>
            </View>

            <View style={{ gap: 10 }}>
                {[
                    { name: '2026 청년창업사관학교 입교팀 모집', score: 98, tag: '중기부 · 강추' },
                    { name: '초기창업패키지 지원사업 공고', score: 92, tag: '창진원 · 적합' },
                    { name: 'TIPS 프로그램 연계 지원 공고', score: 86, tag: 'R&D 패스트트랙' },
                ].map((g, i) => (
                    <StaggerItem key={i} delay={i * 220}>
                        <View style={styles.grantMotionCard}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Text style={{ color: '#F4F4F5', fontSize: 12, fontWeight: '800', flex: 1 }} numberOfLines={1}>
                                    {g.name}
                                </Text>
                                <View style={styles.grantMatchBadge}>
                                    <Text style={{ color: '#7C3AED', fontSize: 11, fontWeight: '900' }}>{g.score}% 매칭</Text>
                                </View>
                            </View>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
                                <Text style={{ color: '#64748B', fontSize: 10 }}>{g.tag}</Text>
                                <View style={{ flex: 0.6 }}>
                                    <AnimatedFillBar toPercent={g.score} delay={i * 200} fillColor="#7C3AED" trackColor="#F1F5F9" />
                                </View>
                            </View>
                        </View>
                    </StaggerItem>
                ))}
            </View>
        </View>
    );
}
