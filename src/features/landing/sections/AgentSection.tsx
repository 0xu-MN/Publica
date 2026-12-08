import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../../../theme/landingTokens';
import { AgentLiveMotion } from '../agentMotion/AgentLiveMotion';
import { GradientButton } from '../ui/GradientButton';
import { ScaledStage } from '../ui/ScaledStage';
import { SectionHeader } from '../ui/SectionHeader';
import { Txt } from '../ui/Txt';
import { Agent, AGENTS } from './agents';
import type { SectionProps } from './types';

const AGENT_MS = 4500; // 배포본의 전환 간격(모션이 끝까지 보이는 시간)
const HEADER = {
    badge: 'Key Agent',
    title: '어떤 에이전트가 있나요?',
    lines: ['각 에이전트는 독립적이면서도 서로 연결됩니다.', '처음부터 끝까지 하나의 흐름으로 작동합니다'],
};

/** AGENT_MS마다 다음 에이전트로. 직접 고르면 그 시점부터 다시 센다. */
function useAgentRotation() {
    const [active, setActive] = useState(0);
    const progress = useRef(new Animated.Value(0)).current;
    useEffect(() => {
        progress.setValue(0);
        const fill = Animated.timing(progress, { toValue: 1, duration: AGENT_MS, easing: Easing.linear, useNativeDriver: false });
        fill.start(({ finished }) => {
            if (finished) setActive((previous) => (previous + 1) % AGENTS.length);
        });
        return () => fill.stop();
    }, [active, progress]);
    return { active, setActive, progress };
}

function ProgressPill({ active, progress }: { active: number; progress: Animated.Value }) {
    const width = progress.interpolate({ inputRange: [0, 1], outputRange: [7, 82] });
    return (
        <View style={{ width: 127, height: 30, borderRadius: 15, backgroundColor: 'rgba(119,119,119,0.7)', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
            {AGENTS.map((agent, i) => (i === active ? (
                <View key={agent.name} style={{ width: 82, height: 7, borderRadius: 4, backgroundColor: '#D9D9D9', overflow: 'hidden' }}>
                    <Animated.View style={{ width, height: 7, borderRadius: 4, backgroundColor: '#555555' }} />
                </View>
            ) : (
                <View key={agent.name} style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: '#D9D9D9' }} />
            )))}
        </View>
    );
}

function AgentTabs({ active, onSelect }: { active: number; onSelect: (i: number) => void }) {
    return (
        <View style={{ flexDirection: 'row', gap: 12 }}>
            {AGENTS.map(({ Icon, name }, i) => (
                <TouchableOpacity
                    key={name}
                    onPress={() => onSelect(i)}
                    accessibilityRole="button"
                    accessibilityLabel={name}
                    accessibilityState={{ selected: i === active }}
                    style={{ width: 50, height: 50, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: i === active ? COLORS.backgroundAlt : '#F8F8F8', boxShadow: '0px 4px 4px rgba(0,0,0,0.12)' }}
                >
                    <Icon size={32} strokeWidth={1.5} color={i === active ? COLORS.accent : COLORS.textTertiary} />
                </TouchableOpacity>
            ))}
        </View>
    );
}

function AgentCopy({ agent, compact }: { agent: Agent; compact: boolean }) {
    return (
        <View style={{ gap: 24 }}>
            <View style={{ gap: 4 }}>
                <Txt size={12} weight="600" color={COLORS.accent}>{agent.tag}</Txt>
                <Txt size={22} weight="700">{agent.name}</Txt>
            </View>
            <View>
                {agent.tagline.map((line) => <Txt key={line} size={14} weight="600" color="rgba(124,58,237,0.8)" line={19}>{line}</Txt>)}
            </View>
            <View style={{ gap: compact ? 4 : 5 }}>
                {compact
                    ? <Txt size={14} weight="500" color={COLORS.textTertiary} line={22}>{agent.body.join(' ')}</Txt>
                    : agent.body.map((line) => <Txt key={line} size={14} weight="500" color={COLORS.textTertiary} line={21}>{line}</Txt>)}
            </View>
        </View>
    );
}

export function AgentSection({ compact, scale, onLearnMore }: SectionProps & { onLearnMore: () => void }) {
    const { active, setActive, progress } = useAgentRotation();
    const agent = AGENTS[active];
    const visual = (
        <View style={{ width: compact ? '100%' : 735, height: compact ? 420 : 550, borderRadius: compact ? 24 : 50, backgroundColor: 'rgba(118,118,118,0.14)', padding: compact ? 12 : 24, gap: compact ? 12 : 16, alignItems: 'center' }}>
            <View style={{ flex: 1, alignSelf: 'stretch' }}>
                <AgentLiveMotion activeIndex={active} />
            </View>
            <ProgressPill active={active} progress={progress} />
        </View>
    );
    const learnMore = (
        <GradientButton width={112} height={36} onPress={onLearnMore} label="Learn more">
            <Txt size={16} weight="500" color="#FFFFFF">Learn more</Txt>
        </GradientButton>
    );
    const cardStyle = { backgroundColor: '#FFFFFF', boxShadow: '10px 10px 30px rgba(0,0,0,0.06)' };

    if (compact) {
        return (
            <View style={{ paddingVertical: 64, paddingHorizontal: 20, gap: 32 }}>
                <SectionHeader {...HEADER} compact />
                <View style={[cardStyle, { borderRadius: 25, padding: 16, gap: 24 }]}>
                    {visual}
                    <AgentTabs active={active} onSelect={setActive} />
                    <AgentCopy agent={agent} compact />
                    <View style={{ alignItems: 'flex-end' }}>{learnMore}</View>
                </View>
            </View>
        );
    }
    return (
        <View style={{ paddingVertical: 100 }}>
            <ScaledStage width={1420} height={905} scale={scale}>
                <SectionHeader {...HEADER} compact={false} />
                <View style={[cardStyle, { position: 'absolute', top: 305, left: 90, width: 1240, height: 600, borderRadius: 50 }]}>
                    <View style={{ position: 'absolute', left: 24, top: 24 }}>{visual}</View>
                    <View style={{ position: 'absolute', left: 800, top: 132 }}><AgentTabs active={active} onSelect={setActive} /></View>
                    <View style={{ position: 'absolute', left: 800, top: 200, width: 420 }}><AgentCopy agent={agent} compact={false} /></View>
                    <View style={{ position: 'absolute', left: 1073, top: 525 }}>{learnMore}</View>
                </View>
            </ScaledStage>
        </View>
    );
}
