import { createElement, Fragment } from 'react';
import { render } from '@testing-library/react';
import {
    HOBBY_ICON_KEYS,
    RESUME_SAMPLE_PROFILES,
    parseResumeProfileJson,
    resolveHobbyIcon,
    stringifyResumeProfile,
    toStandardResumeProfile
} from './index';
import type { ResumeProfileJson } from './index';

// Every built-in sample must survive the same stringify/parse path as editor input.
describe.each(RESUME_SAMPLE_PROFILES)('sample $id', (sample) => {
    it('parses and round-trips exact JSON data', () => {
        const source = stringifyResumeProfile(sample.profile);
        const result = parseResumeProfileJson(source);

        if (!result.ok) {
            throw new Error(`Expected a valid sample: ${JSON.stringify(result.errors)}`);
        }

        expect(result.profile).toEqual(sample.profile);
        expect(stringifyResumeProfile(result.profile)).toBe(source);
        expect(JSON.parse(source)).toEqual(sample.profile);
    });
});

describe('resume profile JSON parsing', () => {
    it('includes the required Jane Doe and Tina sample ids', () => {
        expect(
            RESUME_SAMPLE_PROFILES.some((sample) => sample.id === 'jane-doe')
        ).toBe(true);
        expect(
            RESUME_SAMPLE_PROFILES.some((sample) => sample.id === 'tina')
        ).toBe(true);
    });

    it('accepts a minimal profile and pretty-prints two-space JSON', () => {
        const profile: ResumeProfileJson = { name: 'Minimal' };
        const source = stringifyResumeProfile(profile);

        expect(source).toBe('{\n  "name": "Minimal"\n}');
        expect(parseResumeProfileJson(source)).toEqual({ ok: true, profile });
        expect(toStandardResumeProfile(profile)).toEqual({
            name: 'Minimal',
            phone: '',
            email: ''
        });
    });

    it('reports malformed JSON with the parser reason', () => {
        const result = parseResumeProfileJson('{not valid JSON');

        expect(result.ok).toBe(false);
        if (result.ok) {
            throw new Error('Expected malformed JSON to be rejected.');
        }
        expect(result.errors).toHaveLength(1);
        expect(result.errors[0].path).toBe('$');
        expect(result.errors[0].message).toMatch(/^Invalid JSON: .+/);
    });

    it('rejects a missing name with the exact issue', () => {
        expect(parseResumeProfileJson('{}')).toEqual({
            ok: false,
            errors: [{ path: 'name', message: 'Required field is missing.' }]
        });
    });

    it('rejects a blank name with the exact issue', () => {
        expect(parseResumeProfileJson('{"name":"   "}')).toEqual({
            ok: false,
            errors: [
                { path: 'name', message: 'Must be a non-empty string.' }
            ]
        });
    });

    it('rejects a non-object root', () => {
        expect(parseResumeProfileJson('[]')).toEqual({
            ok: false,
            errors: [{ path: '$', message: 'Expected a JSON object.' }]
        });
    });

    it('reports a wrong-typed nested field with its full path', () => {
        expect(
            parseResumeProfileJson(
                '{"name":"Jane","skills":[{"label":"React","level":"5"}]}'
            )
        ).toEqual({
            ok: false,
            errors: [
                {
                    path: 'skills[0].level',
                    message: 'Expected a finite number.'
                }
            ]
        });
    });

    it('rejects blank required item fields at their item paths', () => {
        expect(
            parseResumeProfileJson(
                '{"name":"Jane","experience":[{"title":" ","company":"Acme","startDate":"Jan 2021"}]}'
            )
        ).toEqual({
            ok: false,
            errors: [
                {
                    path: 'experience[0].title',
                    message: 'Must be a non-empty string.'
                }
            ]
        });
    });

    it('rejects non-finite levels produced by JSON overflow', () => {
        expect(
            parseResumeProfileJson(
                '{"name":"Jane","languages":[{"language":"English","level":1e400}]}'
            )
        ).toEqual({
            ok: false,
            errors: [
                {
                    path: 'languages[0].level',
                    message: 'Expected a finite number.'
                }
            ]
        });
    });

    it('checks string arrays and reference booleans', () => {
        expect(
            parseResumeProfileJson(
                '{"name":"Jane","experience":[{"title":"Engineer","company":"Acme","startDate":"Jan 2021","bullets":[42]}]}'
            )
        ).toEqual({
            ok: false,
            errors: [
                {
                    path: 'experience[0].bullets[0]',
                    message: 'Expected a string.'
                }
            ]
        });
        expect(
            parseResumeProfileJson(
                '{"name":"Jane","references":[{"name":"Reference","available":"yes"}]}'
            )
        ).toEqual({
            ok: false,
            errors: [
                {
                    path: 'references[0].available',
                    message: 'Expected a boolean.'
                }
            ]
        });
    });

    it('allows unknown extra keys without rejecting the profile', () => {
        const result = parseResumeProfileJson(
            '{"name":"Extra","unknown":{"anything":true}}'
        );

        expect(result.ok).toBe(true);
        if (result.ok) {
            expect(result.profile.name).toBe('Extra');
        }
    });

    it('accepts own constructor keys at the root and in nested items', () => {
        expect(
            parseResumeProfileJson(
                '{"name":"Jane","constructor":"shadowed","skills":[{"label":"React","constructor":"shadowed"}]}'
            )
        ).toEqual({
            ok: true,
            profile: {
                name: 'Jane',
                constructor: 'shadowed',
                skills: [{ label: 'React', constructor: 'shadowed' }]
            }
        });
    });

    it('accepts every optional field with its standard model type', () => {
        const profile: ResumeProfileJson = {
            name: 'Full Profile',
            position: 'Director',
            photo: 'data:image/png;base64,AA==',
            phone: '123',
            email: 'full@example.com',
            website: 'example.com',
            address: 'Remote',
            summary: 'Summary',
            socialLinks: [{ platform: 'linkedin', url: 'example.com/in/full' }],
            hobbies: [{ icon: 'book', label: 'Reading' }],
            experience: [
                {
                    title: 'Director',
                    company: 'Acme',
                    description: 'Description',
                    location: 'Remote',
                    startDate: 'Jan 2020',
                    endDate: 'Present',
                    bullets: ['Led the team.']
                }
            ],
            education: [
                {
                    degree: 'Degree',
                    institution: 'University',
                    description: 'Description',
                    location: 'Remote',
                    graduationDate: 'May 2019'
                }
            ],
            awards: [
                {
                    title: 'Award',
                    issuer: 'Issuer',
                    date: 'March 2022',
                    description: 'Description'
                }
            ],
            skills: [{ label: 'TypeScript', level: 5 }],
            languages: [{ language: 'English', level: 5 }],
            references: [
                {
                    name: 'Reference',
                    title: 'Manager',
                    company: 'Acme',
                    email: 'reference@example.com',
                    phone: '456',
                    available: true
                }
            ]
        };

        expect(
            parseResumeProfileJson(stringifyResumeProfile(profile))
        ).toEqual({ ok: true, profile });
    });
});

describe('standard profile adaptation and hobby icons', () => {
    it('exports the sample hobby icon keys', () => {
        expect(HOBBY_ICON_KEYS.includes('book')).toBe(true);
        expect(HOBBY_ICON_KEYS.includes('music')).toBe(true);
        expect(HOBBY_ICON_KEYS.includes('gamepad')).toBe(true);
    });

    it('maps sample hobbies to rendered React icons and preserves labels', () => {
        const jane = RESUME_SAMPLE_PROFILES.find(
            (sample) => sample.id === 'jane-doe'
        )!;
        const standard = toStandardResumeProfile(jane.profile);
        const hobbies = standard.hobbies ?? [];

        expect(hobbies.map((hobby) => hobby.label)).toEqual([
            'Reading',
            'Playing Guitar',
            'Gaming'
        ]);

        const children = hobbies.map((hobby, index) =>
            createElement(Fragment, { key: index }, hobby.icon)
        );
        const { container } = render(createElement('div', null, ...children));

        expect(
            Array.from(
                container.querySelectorAll('svg'),
                (svg) => svg.getAttribute('data-icon')
            )
        ).toEqual(['book', 'music', 'gamepad']);
    });

    it('uses a bullet fallback for unknown and missing icon keys', () => {
        expect(resolveHobbyIcon('not-a-real-icon')).toBe('•');
        expect(resolveHobbyIcon()).toBe('•');

        const standard = toStandardResumeProfile({
            name: 'Unknown Icon',
            hobbies: [{ icon: 'not-a-real-icon', label: 'Chess' }]
        });

        expect(standard.hobbies?.[0].label).toBe('Chess');
        expect(standard.hobbies?.[0].icon).toBe('•');
    });

    it('leaves hobbies undefined when the JSON profile omits them', () => {
        const standard = toStandardResumeProfile({ name: 'No Hobbies' });

        expect(standard.hobbies).toBeUndefined();
        expect(standard.phone).toBe('');
        expect(standard.email).toBe('');
    });
});
