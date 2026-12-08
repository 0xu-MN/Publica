import React from 'react';
import { Image, Platform, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FilePen, House, MessageSquareText, Minus, NotepadText, Sparkle, User, Zap } from 'lucide-react-native';
import Svg, { Path } from 'react-native-svg';
import { Txt } from '../ui/Txt';

const LOGO = require('../../../../assets/p_logo_test_5.png');
const FLOW_COLORS = ['#585FE8', '#7932AA', '#B332C8', '#F05AF3', '#FEE2FA'] as const;
const BANNER_PATH = 'M3.9 17.9C5.1 6.9 14.9 -1.0 25.9 0.1L390.8 38.5L390.8 115.8L17.9 76.4C6.9 75.3 -1.0 65.4 0.1 54.4L3.9 17.9Z';
const FOLDER_PATH = 'M10 5.5V13.5L12.7 10.5L15.4 13.5V5.5M17.2 19.5C17.6 19.5 18.1 19.2 18.4 18.9C18.8 18.5 19 18 19 17.5V7.5C19 6.9 18.8 6.4 18.4 6C18.1 5.7 17.6 5.5 17.2 5.5H10C9.7 5.5 9.4 5.4 9.2 5.2C8.9 5.1 8.7 4.8 8.5 4.6L7.8 3.4C7.6 3.1 7.4 2.8 7.1 2.7C6.9 2.5 6.6 2.5 6.3 2.5H2.8C2.3 2.5 1.8 2.7 1.5 3C1.1 3.4 1 3.9 1 4.5V17.5C1 18 1.1 18.5 1.5 18.9C1.8 19.2 2.3 19.5 2.8 19.5H17.2Z';
const RAIL_ICONS = [Sparkle, House, User, Minus, NotepadText];
const ICON_COLOR = 'rgba(80,80,80,0.7)';

export const GRAPHIC_WIDTH = 651;
export const GRAPHIC_HEIGHT = 350;

function FlowWord() {
    const textClip = { backgroundImage: `linear-gradient(90deg, ${FLOW_COLORS.join(', ')})`, backgroundClip: 'text', WebkitBackgroundClip: 'text' };
    return <Txt size={16} weight="600" color={Platform.OS === 'web' ? 'transparent' : FLOW_COLORS[1]} style={textClip as object}>Flow</Txt>;
}

function Sidebar() {
    return (
        <View style={{ position: 'absolute', left: 45, top: 64, width: 46, height: 286, backgroundColor: '#FFFFFF', borderTopLeftRadius: 15, borderTopRightRadius: 15, boxShadow: '10px 10px 30px rgba(0,0,0,0.05)', alignItems: 'center', paddingTop: 29, gap: 12 }}>
            {RAIL_ICONS.map((Icon, i) => <Icon key={i} size={20} color={ICON_COLOR} />)}
            <LinearGradient colors={['#7C3AED', '#7C3AED']} style={{ width: 30, height: 30, borderRadius: 4, alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '-15deg' }], marginVertical: -5 }}>
                <Zap size={20} color="#FFFFFF" />
            </LinearGradient>
            <FilePen size={20} color={ICON_COLOR} />
        </View>
    );
}

function Banner() {
    return (
        <View style={{ position: 'absolute', left: 260, top: 169 }}>
            <Svg width={391} height={116}><Path d={BANNER_PATH} fill="#7C3AED" /></Svg>
            <View style={{ position: 'absolute', left: 54, top: 31, flexDirection: 'row', alignItems: 'center', gap: 14, transform: [{ rotate: '6deg' }] }}>
                <View style={{ width: 26, height: 26, borderRadius: 6, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' }}>
                    <MessageSquareText size={18} color="#FFFFFF" />
                </View>
                <View>
                    <Txt size={18} weight="700" color="#FFFFFF" line={21}>AI 리서치 시작하기</Txt>
                    <Txt size={14} color="#FFFFFF" line={18}>브레인스톰과 시장 조사를 시작합니다</Txt>
                </View>
            </View>
        </View>
    );
}

/** CTA 카드 오른쪽 워크스페이스 미리보기 (카드 안 769,100 위치 기준) */
export function CtaGraphic() {
    return (
        <View style={{ width: GRAPHIC_WIDTH, height: GRAPHIC_HEIGHT, overflow: 'hidden' }}>
            <View style={{ position: 'absolute', left: 0, top: 0, width: 653, height: 350, backgroundColor: '#F2ECFE', borderTopLeftRadius: 25, borderBottomRightRadius: 25 }} />
            <Image source={LOGO} resizeMode="contain" style={{ position: 'absolute', left: 102, top: 8, width: 94, height: 44 }} />
            <View style={{ position: 'absolute', left: 102, top: 77, flexDirection: 'row', alignItems: 'center', gap: 5 }}>
                <Txt size={12} weight="600">PUBLICA NEXUS</Txt>
                <FlowWord />
            </View>
            <View style={{ position: 'absolute', left: 96, top: 100, width: 555, height: 0.5, backgroundColor: 'rgba(121,121,121,0.7)' }} />
            <Sidebar />
            <Banner />
            <View style={{ position: 'absolute', left: 267, top: 291, width: 384, height: 59, backgroundColor: '#FFFFFF', borderTopLeftRadius: 20, borderBottomRightRadius: 25, flexDirection: 'row', alignItems: 'center', paddingLeft: 36, gap: 17 }}>
                <Svg width={22} height={22} viewBox="0 0 22 22" fill="none"><Path d={FOLDER_PATH} stroke="#000000" strokeLinecap="round" strokeLinejoin="round" /></Svg>
                <Txt size={16} weight="700">진행중인 프로젝트</Txt>
            </View>
        </View>
    );
}
