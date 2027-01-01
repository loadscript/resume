import type React from 'react';
import type { StandardResumeProfile } from './profile/standard';
import { StandardResume } from './StandardResume';
import {
    CobaltEdgeResume,
    EditorialResume,
    StreamResume,
    TimelineResume
} from './modern';
import { ClassicSerifResume, CompactMonoResume } from './classic';
import { SimplisticResume, SimpleSilverResume } from './simplistic';

// Dashboard categories mirror the visual families exposed by the library barrels.
export type ResumeTemplateCategory = 'Modern' | 'Simplistic' | 'Classic';

// Every gallery entry shares the standard profile contract used by all nine designs.
export type ResumeTemplateDefinition = {
    id: string;
    name: string;
    category: ResumeTemplateCategory;
    description: string;
    accent: string;
    component: React.ComponentType<{ profile: StandardResumeProfile }>;
};

// Accents are sampled from each template's own palette so gallery swatches are truthful.
export const RESUME_TEMPLATES: readonly ResumeTemplateDefinition[] = Object.freeze([
    {
        id: 'standard',
        name: 'Standard',
        category: 'Modern',
        description: 'A friendly blue two-column resume with clear skills and experience sections.',
        accent: '#2196f3',
        component: StandardResume
    },
    {
        id: 'stream',
        name: 'Stream',
        category: 'Modern',
        description: 'A bold navy sidebar with rose accents for a confident, structured layout.',
        accent: '#be3b5a',
        component: StreamResume
    },
    {
        id: 'cobalt-edge',
        name: 'Cobalt Edge',
        category: 'Modern',
        description: 'A deep cobalt and silver design with geometric details and compact metadata.',
        accent: '#1a2a4a',
        component: CobaltEdgeResume
    },
    {
        id: 'simplistic',
        name: 'Simplistic',
        category: 'Simplistic',
        description: 'A clean blue-accented resume that keeps every section easy to scan.',
        accent: '#2563eb',
        component: SimplisticResume
    },
    {
        id: 'simple-silver',
        name: 'Simple Silver',
        category: 'Simplistic',
        description: 'A restrained silver-and-charcoal layout for understated professional resumes.',
        accent: '#6b6b6b',
        component: SimpleSilverResume
    },
    {
        id: 'timeline',
        name: 'Timeline',
        category: 'Modern',
        description: 'A teal timeline layout that gives career history a clear visual rhythm.',
        accent: '#0f766e',
        component: TimelineResume
    },
    {
        id: 'editorial',
        name: 'Editorial',
        category: 'Modern',
        description: 'A burgundy magazine-style resume with warm cream panels and serif headlines.',
        accent: '#8b1e3f',
        component: EditorialResume
    },
    {
        id: 'classic-serif',
        name: 'Classic Serif',
        category: 'Classic',
        description: 'A traditional navy and serif resume designed for conventional applications.',
        accent: '#1e3a5f',
        component: ClassicSerifResume
    },
    {
        id: 'compact-mono',
        name: 'Compact Mono',
        category: 'Classic',
        description: 'A dense monochrome resume with monospace metadata for maximum information density.',
        accent: '#111827',
        component: CompactMonoResume
    }
]);

export const DEFAULT_RESUME_TEMPLATE_ID = 'standard';

// Unknown or stale persisted ids safely resolve to no definition for fallback handling.
export function getResumeTemplate(
    id: string
): ResumeTemplateDefinition | undefined {
    return RESUME_TEMPLATES.find((template) => template.id === id);
}
