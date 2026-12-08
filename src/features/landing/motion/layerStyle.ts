import type { ViewStyle } from 'react-native';
import type { GradientFill, Layer } from './types';

export function solidFill(fill: Layer['f']): string | undefined {
    if (typeof fill === 'string') return fill;
    if (Array.isArray(fill)) return fill.find((f): f is string => typeof f === 'string');
    return undefined;
}

export function gradientFill(fill: Layer['f']): GradientFill | undefined {
    const list = Array.isArray(fill) ? fill : [fill];
    return list.find((f): f is GradientFill => typeof f === 'object' && f !== null);
}

function shadow(effects: Layer['e']): string | undefined {
    return effects
        ?.map(([type, x, y, radius, color]) => `${type === 'I' ? 'inset ' : ''}${x}px ${y}px ${radius}px ${color}`)
        .join(', ');
}

function radii(r: Layer['r']): ViewStyle {
    if (Array.isArray(r)) {
        return { borderTopLeftRadius: r[0], borderTopRightRadius: r[1], borderBottomRightRadius: r[2], borderBottomLeftRadius: r[3] };
    }
    return { borderRadius: r };
}

export function boxStyle(layer: Layer): ViewStyle {
    return {
        ...radii(layer.r),
        backgroundColor: solidFill(layer.f),
        borderColor: layer.s?.[0],
        borderWidth: layer.s?.[1],
        boxShadow: shadow(layer.e),
        overflow: layer.clip ? 'hidden' : 'visible',
    };
}
