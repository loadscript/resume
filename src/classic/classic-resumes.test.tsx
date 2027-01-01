import React from 'react';
import { cleanup, render, screen, within } from '@testing-library/react';
import { ResumeJaneDoeSoftwareEngineer, StandardResumeProfile } from '../profile/standard';
import { ClassicSerifResume, CompactMonoResume } from './index';

const templates = [
    { name: 'Classic Serif', Component: ClassicSerifResume },
    { name: 'Compact Mono', Component: CompactMonoResume }
] as const;

const minimalProfile: StandardResumeProfile = {
    name: 'Minimal Person',
    phone: '',
    email: ''
};

afterEach(() => {
    cleanup();
});

describe.each(templates)('$name resume', ({ Component }) => {
    it('renders the Jane Doe sample identity and experience', () => {
        render(<Component profile={ResumeJaneDoeSoftwareEngineer} />);

        const header = screen.getByRole('banner');
        expect(within(header).getByRole('heading', { name: 'Jane Doe', level: 1 }).textContent).toBe('Jane Doe');
        expect(within(header).getByText('Senior Software Engineer').textContent).toBe('Senior Software Engineer');
        expect(screen.getByText('Acme Corp').textContent).toBe('Acme Corp');
    });

    it('renders a minimal profile without optional sections or contact values', () => {
        render(<Component profile={minimalProfile} />);

        expect(screen.getByRole('heading', { name: 'Minimal Person', level: 1 }).textContent).toBe('Minimal Person');
        expect(screen.getByText('Available upon request.').textContent).toBe('Available upon request.');
        expect(screen.queryByRole('heading', { name: 'Summary' })).toBeNull();
        expect(screen.queryByRole('heading', { name: 'Experience' })).toBeNull();
    });

    it('renders award profile data', () => {
        const profile: StandardResumeProfile = {
            ...minimalProfile,
            awards: [
                {
                    title: 'Engineering Excellence Award',
                    issuer: 'Example Institute',
                    date: 'March 2022'
                }
            ]
        };

        render(<Component profile={profile} />);

        expect(
            screen.getByRole('heading', { name: 'Engineering Excellence Award', level: 3 }).textContent
        ).toBe('Engineering Excellence Award');
    });
});
