import React from 'react';
import { View } from 'react-native';
import { FileText, LucideIcon, SearchAlert, TimerReset, Users } from 'lucide-react-native';
import { COLORS } from '../../../theme/landingTokens';
import { ScaledStage } from '../ui/ScaledStage';
import { SectionHeader } from '../ui/SectionHeader';
import { Txt } from '../ui/Txt';
import type { SectionProps } from './types';

interface Pain {
    color: string;
    tint: string;
    Icon: LucideIcon;
    title: string[];
    body: string[];
    who: string;
}

const PAINS: Pain[] = [
    {
        color: '#E21518', tint: 'rgba(226,21,24,0.1)', Icon: SearchAlert,
        title: ['“공고가 너무 많아서', '어디서 시작해야 할지 모르겠어요.”'],
        body: ['매년 3만 개 이상의 지원사업 공고가 올라옵니다.', '내 회사에 맞는 공고를 찾는 데만 수십 시간이 소요되고,그중에서', '진짜 우리가 받을 수 있는 공고는 어디일까요?'],
        who: '초기 스타트업, 예비창업자',
    },
    {
        color: '#F5A11B', tint: 'rgba(245,161,27,0.1)', Icon: FileText,
        title: ['“사업계획서를 어떻게 써야', '합격하는지 감이 안잡혀요.”'],
        body: ['지원사업 전문 컨설턴트에게 의뢰하면 건당 수백만원, 내부에서', '작성하면 수십 시간의 작업 끝에 탈락.', '심사위원이 진짜 원하는게 무엇인지 알아야 합니다.'],
        who: '중소기업, 연구소기업,예비창업자',
    },
    {
        color: '#7C3AED', tint: 'rgba(124,58,237,0.1)', Icon: TimerReset,
        title: ['“공고 마감이 2주 남았는데', '시간이 너무 부족합니다.”'],
        body: ['사업계획서 하나 완성하는데 평균2~3주. 대표가 직접 작성하면', '본업을 못합니다. 담당자가 작성하면 전문성이 떨어집니다.', '시간과 퀄리티, 둘 다 잡아야합니다.'],
        who: '초기 스타트업, 예비창업자, 퇴근한 직장인',
    },
];

const HEADER = {
    badge: 'WHY PUBLICA?',
    title: '혹시 이런 경험, 있으신가요?',
    lines: ['예비 창업자와 담당자들이 가장 많이 겪는 세가지 어려움입니다.', 'PUBLICA는 이 문제 들을 해결하기 위해 만들어졌습니다.'],
};

function PainCard({ pain, compact }: { pain: Pain; compact: boolean }) {
    const { Icon } = pain;
    return (
        <View style={{ width: compact ? '100%' : 455, minHeight: compact ? undefined : 300, backgroundColor: '#FFFFFF', borderRadius: 25, padding: 24, boxShadow: '10px 10px 30px rgba(0,0,0,0.06)' }}>
            <View style={{ width: 40, height: 40, borderRadius: 10, backgroundColor: pain.tint, alignItems: 'center', justifyContent: 'center', boxShadow: '0px 4px 4px rgba(0,0,0,0.25)' }}>
                <Icon size={22} color={pain.color} />
            </View>
            <View style={{ marginTop: 30 }}>
                {pain.title.map((line) => <Txt key={line} size={20} weight="600" color={pain.color} line={24}>{line}</Txt>)}
            </View>
            <View style={{ marginTop: 18 }}>
                {compact
                    ? <Txt size={14} color={COLORS.textSecondary} line={22}>{pain.body.join(' ')}</Txt>
                    : pain.body.map((line) => <Txt key={line} size={14} color={COLORS.textSecondary} line={21.5}>{line}</Txt>)}
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 20 }}>
                <Users size={20} color={COLORS.textTertiary} />
                <Txt size={12} color={COLORS.textTertiary}>{pain.who}</Txt>
            </View>
        </View>
    );
}

export function PainSection({ compact, scale }: SectionProps) {
    const cards = PAINS.map((pain) => <PainCard key={pain.who} pain={pain} compact={compact} />);
    if (compact) {
        return (
            <View style={{ paddingVertical: 64, paddingHorizontal: 20, gap: 32 }}>
                <SectionHeader {...HEADER} compact />
                <View style={{ gap: 16 }}>{cards}</View>
            </View>
        );
    }
    return (
        <View style={{ paddingVertical: 100 }}>
            <ScaledStage width={1420} height={615} scale={scale}>
                <SectionHeader {...HEADER} compact={false} />
                <View style={{ position: 'absolute', top: 315, left: 0, flexDirection: 'row', gap: 27.5 }}>{cards}</View>
            </ScaledStage>
        </View>
    );
}
