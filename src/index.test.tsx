import React from 'react';
import { cleanup, render } from '@testing-library/react';
import { ResumeJaneDoeSoftwareEngineer } from './profile/standard';
import {
    DEFAULT_RESUME_TEMPLATE_ID,
    RESUME_TEMPLATES,
    getResumeTemplate
} from './index';

// Registry metadata is pinned exactly so gallery cards cannot silently lose a definition.
const expectedDefinitions = [
    {
        id: 'standard',
        name: 'Standard',
        category: 'Modern',
        description:
            'A friendly blue two-column resume with clear skills and experience sections.',
        accent: '#2196f3'
    },
    {
        id: 'stream',
        name: 'Stream',
        category: 'Modern',
        description:
            'A bold navy sidebar with rose accents for a confident, structured layout.',
        accent: '#be3b5a'
    },
    {
        id: 'cobalt-edge',
        name: 'Cobalt Edge',
        category: 'Modern',
        description:
            'A deep cobalt and silver design with geometric details and compact metadata.',
        accent: '#1a2a4a'
    },
    {
        id: 'simplistic',
        name: 'Simplistic',
        category: 'Simplistic',
        description:
            'A clean blue-accented resume that keeps every section easy to scan.',
        accent: '#2563eb'
    },
    {
        id: 'simple-silver',
        name: 'Simple Silver',
        category: 'Simplistic',
        description:
            'A restrained silver-and-charcoal layout for understated professional resumes.',
        accent: '#6b6b6b'
    },
    {
        id: 'timeline',
        name: 'Timeline',
        category: 'Modern',
        description:
            'A teal timeline layout that gives career history a clear visual rhythm.',
        accent: '#0f766e'
    },
    {
        id: 'editorial',
        name: 'Editorial',
        category: 'Modern',
        description:
            'A burgundy magazine-style resume with warm cream panels and serif headlines.',
        accent: '#8b1e3f'
    },
    {
        id: 'classic-serif',
        name: 'Classic Serif',
        category: 'Classic',
        description:
            'A traditional navy and serif resume designed for conventional applications.',
        accent: '#1e3a5f'
    },
    {
        id: 'compact-mono',
        name: 'Compact Mono',
        category: 'Classic',
        description:
            'A dense monochrome resume with monospace metadata for maximum information density.',
        accent: '#111827'
    }
] as const;

afterEach(() => cleanup());

describe('resume template registry', () => {
    it('contains exactly nine complete and uniquely identified definitions', () => {
        expect(RESUME_TEMPLATES).toHaveLength(9);
        expect(
            RESUME_TEMPLATES.map((template) => ({
                id: template.id,
                name: template.name,
                category: template.category,
                description: template.description,
                accent: template.accent
            }))
        ).toEqual(expectedDefinitions);
        expect(new Set(RESUME_TEMPLATES.map((template) => template.id)).size).toBe(9);
        expect(
            RESUME_TEMPLATES.map((template) => Object.keys(template).sort())
        ).toEqual(
            Array.from({ length: 9 }, () => [
                'accent',
                'category',
                'component',
                'description',
                'id',
                'name'
            ])
        );
    });

    it('resolves known ids and rejects unknown ids', () => {
        expect(DEFAULT_RESUME_TEMPLATE_ID).toBe('standard');
        expect(getResumeTemplate('timeline')).toBe(RESUME_TEMPLATES[5]);
        expect(getResumeTemplate('not-a-template')).toBeUndefined();
    });
});

describe.each(RESUME_TEMPLATES)('$name registry template', ({ component: Component }) => {
    it('renders the supplied Jane Doe profile', () => {
        const { container } = render(
            <Component profile={ResumeJaneDoeSoftwareEngineer} />
        );

        expect(container.textContent).toContain('Jane Doe');
        expect(container.textContent).toContain('Senior Software Engineer');
        expect(container.textContent).toContain('Acme Corp');
    });
});
