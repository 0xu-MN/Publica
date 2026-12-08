import React from 'react';
import { Text, View } from 'react-native';
import { CheckCircle, FileEdit } from 'lucide-react-native';
import { AnimatedFillBar, TypewriterText } from './parts';
import { styles } from './styles';

// 글자색만 배포본보다 밝게 했다(어두운 카드 위에서 안 보이던 문제).
export function DraftMotion() {
    return (
        <View style={styles.motionContentBox}>
            <View style={styles.motionTitleRow}>
                <FileEdit size={16} color="#7C3AED" />
                <TypewriterText
                    text="PSST 구조의 사업계획서 1. 문제 인식 초안 자동 생성 중..."
                    style={styles.motionMainStatusText}
                    speed={30}
                />
            </View>

            <View style={styles.draftSimBox}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                    <Text style={{ color: '#F4F4F5', fontSize: 13, fontWeight: '800' }}>[문항 1] 개발 동기 및 시장 문제점</Text>
                    <View style={styles.draftBadgeDone}>
                        <CheckCircle size={12} color="#10B981" />
                        <Text style={{ color: '#10B981', fontSize: 11, fontWeight: '700' }}>PSST 연동</Text>
                    </View>
                </View>

                {/* 라이브 타이핑 텍스트 모션 */}
                <View style={styles.typewritingLineBox}>
                    <TypewriterText
                        text="본 사업아이템은 기존 지원사업 신청 서류 작성 과정의 극심한 시간 소모 문제를 해결하기 위해 AI 역분석 엔진을 적용한 맞춤형 자가성장 솔루션입니다."
                        style={{ color: '#CBD5E1', fontSize: 12, lineHeight: 20, fontWeight: '500' }}
                        speed={25}
                    />
                </View>

                <View style={{ gap: 8, marginTop: 12 }}>
                    <AnimatedFillBar toPercent={100} delay={400} fillColor="#7C3AED" />
                    <AnimatedFillBar toPercent={85} delay={700} fillColor="#A78BFA" />
                </View>
            </View>
        </View>
    );
}
