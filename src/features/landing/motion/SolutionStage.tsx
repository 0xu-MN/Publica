import React from 'react';
import { View } from 'react-native';
import { layerKeys } from '../logic/geometry';
import { Txt } from '../ui/Txt';
import { TAB_CHAINS } from './chains';
import { MOTION, MotionLayer } from './MotionLayer';
import { useChain } from './useChain';

export const STAGE_WIDTH = 1000;
export const STAGE_HEIGHT = 550;

/** 탭별 상태 프레임이 무대(1000×550)에서 놓이는 위치 */
const OFFSETS: [number, number][] = [[0, 0], [0, 0], [102, 78], [0, 0]];
/** 자막/머리글은 앱 코드에서 그리므로 데이터의 해당 레이어는 제외 */
const SKIPPED = new Set(['Group 23', 'Frame 160']);

const CAPTIONS = [
    'AI가 나의 사업 규모, 분야,지역에 맞는 공고를 매칭 스코어로 자동 추천합니다',
    '공고의 평가기준과 사업 아이디어를 분석해, 맞춤 전략 트리를 자동으로 만듭니다.',
    '전략이 완성 되면, PSST 논리 구조 사업계획서 초안을 AI가 자동으로 작성합니다.',
    '완성된 초안은 즉시 다운로드 가능합니다.',
];
const HEADINGS: (string | null)[] = [null, null, '초안 작성 중', '양식 매핑 & 다운로드'];

/**
 * 탭 하나의 애니메이션 무대. 탭이 바뀌면 key로 다시 시작시킨다.
 * Figma 프레임처럼 무대 밖은 잘라낸다(확대 장면이 제목·탭 위로 넘치지 않게).
 */
export function SolutionStage({ tab }: { tab: number }) {
    const chain = TAB_CHAINS[tab];
    const step = useChain(chain);
    const state = MOTION.table[MOTION.roots[step.id]];
    const children = (state.c ?? []).map((index) => MOTION.table[index]).filter((layer) => !SKIPPED.has(layer.n));
    const keys = layerKeys(children.map((layer) => layer.n));
    const [left, top] = OFFSETS[tab];
    const heading = HEADINGS[tab];

    return (
        <View style={{ width: STAGE_WIDTH, height: STAGE_HEIGHT, overflow: 'hidden' }}>
            <View style={{ position: 'absolute', left, top }}>
                {children.map((layer, i) => (
                    <MotionLayer key={keys[i]} layer={layer} origin={[0, 0]} timing={{ duration: step.duration, easing: chain.easing }} />
                ))}
            </View>
            {heading && (
                <View style={{ position: 'absolute', left: 30, top: 32, flexDirection: 'row', alignItems: 'baseline', gap: 10 }}>
                    <Txt size={20} weight="500" color="#FFFFFF">PUBLICA NEXUS EDIT -</Txt>
                    <Txt size={16} weight="500" color="#767676">{heading}</Txt>
                </View>
            )}
            <View style={{ position: 'absolute', left: 0, right: 0, top: 480, alignItems: 'center' }}>
                <Txt size={24} weight="600" color="#FFFFFF" line={30} center>{CAPTIONS[tab]}</Txt>
            </View>
        </View>
    );
}
