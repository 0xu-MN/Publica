import React, { useEffect, useId, useState } from 'react';
import { Platform, View, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SvgXml } from 'react-native-svg';
import { connectorFor, stableOrder } from '../logic/connectors';
import { childOrigin, gradientPoints, layerKeys, rotatedOffset, textTop, uniqueSvgIds } from '../logic/geometry';
import { Txt, Weight } from '../ui/Txt';
import { NESTED_CHAINS } from './chains';
import { ConnectorLine } from './ConnectorLine';
import { boxStyle, gradientFill } from './layerStyle';
import data from './solutionMotion.json';
import type { Chain, Layer, MotionData } from './types';
import { useChain } from './useChain';

export const MOTION = data as unknown as MotionData;

const WEIGHTS: Record<string, Weight> = { Regu: '400', Medi: '500', Semi: '600', Bold: '700', Extr: '800' };

export interface Timing {
    duration: number;
    easing: string;
}

const transition = ({ duration, easing }: Timing): ViewStyle =>
    (Platform.OS === 'web'
        ? { transitionProperty: 'all', transitionDuration: `${duration}ms`, transitionTimingFunction: easing }
        : {}) as ViewStyle;

/** 새로 나타나는 레이어는 Smart Animate처럼 서서히 보이게 한다. */
function useFadeIn(): number {
    const [opacity, setOpacity] = useState(0);
    useEffect(() => {
        const timer = setTimeout(() => setOpacity(1), 20);
        return () => clearTimeout(timer);
    }, []);
    return opacity;
}

function TextContent({ layer }: { layer: Layer }) {
    const [, , width, height] = layer.b;
    const align = layer.al === 'C' ? 'center' : layer.al === 'R' ? 'flex-end' : 'flex-start';
    return (
        <>
            {(layer.tx ?? []).map(([chars, size, style, color]) => {
                const line = Math.round(size * 1.25);
                return (
                    <View key={chars} style={{ position: 'absolute', left: -20, width: width + 40, paddingHorizontal: 20, top: textTop(height, line, 1), alignItems: align }}>
                        <Txt size={size} weight={WEIGHTS[style] ?? '500'} color={color ?? '#FFFFFF'} line={line} numberOfLines={1}>{chars}</Txt>
                    </View>
                );
            })}
        </>
    );
}

function LayerList({ layer, timing }: { layer: Layer; timing: Timing }) {
    const children = stableOrder((layer.c ?? []).map((index) => MOTION.table[index]));
    const keys = layerKeys(children.map((child) => child.n));
    const origin = childOrigin(layer);
    return (
        <>
            {children.map((child, i) => {
                const connector = connectorFor(child.n, children);
                return connector
                    ? <ConnectorLine key={keys[i]} connector={connector} origin={origin} transition={transition(timing)} />
                    : <MotionLayer key={keys[i]} layer={child} origin={origin} timing={timing} />;
            })}
        </>
    );
}

function NestedContent({ layer, chain }: { layer: Layer; chain: Chain }) {
    const step = useChain(chain);
    const state = step.id === 'self' ? layer : MOTION.table[MOTION.roots[step.id]];
    return <LayerList layer={{ ...state, g: layer.g }} timing={{ duration: step.duration, easing: chain.easing }} />;
}

function SvgContent({ xml }: { xml: string }) {
    const prefix = useId().replace(/:/g, '');
    return <SvgXml xml={uniqueSvgIds(xml, prefix)} />;
}

function LayerContent({ layer, timing }: { layer: Layer; timing: Timing }) {
    if (layer.svg) return <SvgContent xml={layer.svg} />;
    if (layer.tx) return <TextContent layer={layer} />;
    const chain = layer.mc ? NESTED_CHAINS[layer.mc] : undefined;
    const gradient = gradientFill(layer.f);
    return (
        <>
            {gradient && (
                <LinearGradient
                    {...gradientPoints(gradient.t)}
                    colors={gradient.s.map(([color]) => color) as [string, string]}
                    locations={gradient.s.map(([, at]) => at) as [number, number]}
                    style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}
                />
            )}
            {chain ? <NestedContent layer={layer} chain={chain} /> : <LayerList layer={layer} timing={timing} />}
        </>
    );
}

interface MotionLayerProps {
    layer: Layer;
    origin: [number, number];
    timing: Timing;
}

export function MotionLayer({ layer, origin, timing }: MotionLayerProps) {
    const fade = useFadeIn();
    const [x, y, width, height] = layer.b;
    // SVG는 회전이 반영된 경계 상자 기준(rb)으로 내보내지므로 원점 보정까지 더한다.
    const [bx, by] = layer.svg && layer.rot ? rotatedOffset(width, height, layer.rot) : [0, 0];
    const [rx, ry] = layer.svg ? layer.rb ?? [0, 0] : [0, 0];
    const [dx, dy] = [bx + rx, by + ry];
    const rotate = !layer.svg && layer.rot ? [{ rotate: `${-layer.rot}deg` }] : undefined;
    return (
        <View
            style={[
                {
                    position: 'absolute',
                    left: x - origin[0] + dx,
                    top: y - origin[1] + dy,
                    width: layer.svg ? undefined : width,
                    height: layer.svg ? undefined : height,
                    opacity: fade * (layer.o ?? 1),
                    transform: rotate,
                    transformOrigin: 'top left',
                },
                layer.svg || layer.tx || layer.g ? null : boxStyle(layer),
                transition(timing),
            ]}
        >
            <LayerContent layer={layer} timing={timing} />
        </View>
    );
}
