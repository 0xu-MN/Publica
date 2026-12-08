import { FolderSearch, LucideIcon, NotebookPen, Route } from 'lucide-react-native';

export interface Agent {
    Icon: LucideIcon;
    tag: string;
    name: string;
    tagline: string[];
    body: string[];
}

export const AGENTS: Agent[] = [
    {
        Icon: Route, tag: '전략 수립', name: 'AI 전략 수립 에이전트',
        tagline: ['탈락의 이유는 “ 내용 부족"이 아닙니다.', '“전략의 부재" 입니다.'],
        body: ['Nexus Flow는 공고의 평가 지표를 역방향으로 분석합니다.', '심사위원이 실제로 점수를 주는 기준을 먼저 파악하고, 거기에 맞는 전략 트리를', '자동으로 구성해줍니다. “무엇을 써야 하는지"부터 명확해집니다.'],
    },
    {
        Icon: NotebookPen, tag: '전략 수립', name: 'AI 초안 작성 에이전트',
        tagline: ['전략이 완성되면, 글쓰기는', 'AI가 대신합니다'],
        body: ['Nexus Flow의 전략 결과를 그대로 이어받아 사업계획서 각 문항의 초안을', '자동으로 작성합니다. PSST구조로 논리적 흐름을 잡고,', '전문 컨설턴트 수준의 문체로 작성됩니다.'],
    },
    {
        Icon: FolderSearch, tag: '공고 탐색', name: '공고 탐색 & 맞춤 추천',
        tagline: ['3만개의 공고 중,', '당신에게 맞는 공고만 보여드립니다.'],
        body: ['전국 30,000개 이상 기관의 지원사업 공고를 실시간 수집하고,', '기업 프로필과 AI 매칭 스코어로 최적의 공고를 추천합니다.', 'D-Day알람부터 신청 자격 사전 진단까지, 기회를 놓치지 마세요.'],
    },
];
