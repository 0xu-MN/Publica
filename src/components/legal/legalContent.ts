export type LegalType = 'privacy' | 'terms' | 'policy';

export const LEGAL_DOCUMENTS: Record<LegalType, { title: string; body: string }> = {
    privacy: {
        title: '개인정보 처리방침',
        body: `
[개인정보 처리방침]
1. 수집 항목: 이메일, 이름, 프로필 사진
2. 수집 목적: 회원 식별 및 서비스 제공
3. 보유 기간: 회원 탈퇴 시 즉시 파기
4. 담당자: 홍수민 (contact@publica.ai)
`,
    },
    terms: {
        title: '이용약관',
        body: `
[서비스 이용약관]
1. 목적: Publica AI 서비스 이용 규정 안내
2. 회원 가입: 소셜 계정 연동을 통한 가입
3. 서비스 책임: AI 생성 결과의 최종 판단은 사용자에게 있음
4. 시행일: 2026년 3월 18일
`,
    },
    policy: {
        title: '운영정책',
        body: `
[운영정책]
1. 계정 관리: 1인 1계정 원칙
2. 금지 행위: 불법 데이터 생성 및 시스템 남용 금지
3. 제재 조치: 정책 위반 시 서비스 이용 제한 가능
`,
    },
};
