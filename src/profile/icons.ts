import { createElement } from 'react';
import type { ReactNode } from 'react';
import { svgIconComponents } from '@rightless/icons';

// Expose the icon registry keys so dashboard pickers can offer the same values.
export const HOBBY_ICON_KEYS: readonly string[] = Object.freeze(
    Object.keys(svgIconComponents)
);

const hobbyIconKeySet: ReadonlySet<string> = new Set(HOBBY_ICON_KEYS);

// Resolve known registry keys and use a text bullet for missing or unknown keys.
export function resolveHobbyIcon(icon?: string): ReactNode {
    if (icon === undefined || !hobbyIconKeySet.has(icon)) {
        return '•';
    }

    // Set membership guarantees that the registry contains this own key.
    return createElement(svgIconComponents[icon], { size: 16 });
}
