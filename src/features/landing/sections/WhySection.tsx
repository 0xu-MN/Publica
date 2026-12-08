import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SoftAurora } from '../../../components/ui/SoftAurora';
import type { SectionProps } from './types';

// 배포본(publica.ai.kr)의 레이아웃·문구를 그대로 유지한다.
const DESKTOP_FROM = 1024;
const WIDE_FROM = 1420;
const MAX_CONTENT = 1420;
const NARROW_PAD = 40;

const WHY_ITEMS = [
    { emoji: '🎯', title: '제출 후 "이게 맞나?" 불안이 없어집니다.', desc: '전문가 없이도 전문가 수준으로 PSST 프레임워크와 AI 가이드가 처음부터 끝까지 단계별로 안내하며 분석합니다. 탈락할 요인은 전략 단계에서 이미 제거됩니다.' },
    { emoji: '⚡', title: '마감 3일 전에 시작해도 완성본이 나옵니다', desc: '기존에는 퀄리티와 시간 중 하나를 포기해야 했습니다. PUBLICA는 AI 전략 엔진으로 두 가지를 동시에 해결합니다.' },
    { emoji: '📚', title: '쓸수록 더 강해지는 자산', desc: '모든 전략과 초안이 포트폴리오에 자동 저장됩니다. 성공한 전략을 다음 공고에 재사용하면서 지원사업 역량이 계속 쌓입니다.' },
];

function Heading() {
    return (
        <View style={styles.head}>
            <View style={styles.tagPill}><Text style={styles.tagPillText}>Why PUBLICA</Text></View>
            <Text style={styles.title} accessibilityRole="header">왜 PUBLICA여야 하는가</Text>
            <Text style={styles.sub}>경쟁 속에서 이기기 위해 필요한 것들,{'\n'}시간과 비용이 부족하다고 느낀다면</Text>
        </View>
    );
}

export function WhySection({ width }: SectionProps) {
    const isDesktop = width >= DESKTOP_FROM;
    const contentPad = width >= WIDE_FROM ? Math.max(0, (width - MAX_CONTENT) / 2) : NARROW_PAD;

    return (
        <SoftAurora
            color1="#f7f7f7"
            color2="#e100ff"
            brightness={0.8}
            mouseInfluence={0.1}
            noiseAmplitude={0.5}
            bandHeight={0.73}
            style={styles.aurora}
        >
            <View style={[styles.section, { paddingHorizontal: contentPad }]}>
                <Heading />
                <View style={[styles.row, !isDesktop && styles.column]}>
                    {WHY_ITEMS.map((item) => (
                        <View key={item.title} style={[styles.card, isDesktop && styles.cardGrow]}>
                            <Text style={styles.emoji}>{item.emoji}</Text>
                            <Text style={styles.cardTitle}>{item.title}</Text>
                            <Text style={styles.cardDesc}>{item.desc}</Text>
                        </View>
                    ))}
                </View>
            </View>
        </SoftAurora>
    );
}

const styles = StyleSheet.create({
    aurora: { backgroundColor: '#18181B', width: '100%' },
    section: { paddingVertical: 100 },
    head: { alignItems: 'center', marginBottom: 60, gap: 16 },
    tagPill: {
        paddingHorizontal: 14, paddingVertical: 6, borderRadius: 99, borderWidth: 1,
        backgroundColor: 'rgba(167,139,250,0.15)', borderColor: 'rgba(167,139,250,0.3)',
    },
    tagPillText: { color: '#A78BFA', fontSize: 12, fontWeight: '700', letterSpacing: 0.5 },
    title: { color: '#FFFFFF', fontSize: 38, fontWeight: '900', letterSpacing: -0.95, lineHeight: 53, textAlign: 'center' },
    sub: { color: '#94A3B8', fontSize: 16, lineHeight: 24, letterSpacing: -0.4, textAlign: 'center' },
    row: { flexDirection: 'row', gap: 20 },
    column: { flexDirection: 'column' },
    card: { backgroundColor: '#27272A', borderRadius: 20, padding: 28, gap: 10 },
    cardGrow: { flex: 1 },
    emoji: { fontSize: 28, marginBottom: 16 },
    cardTitle: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
    cardDesc: { color: '#94A3B8', fontSize: 13, lineHeight: 22 },
});
