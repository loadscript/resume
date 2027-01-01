import React from 'react';
import { cleanup, render, screen } from '@testing-library/react';
import { ResumeJaneDoeSoftwareEngineer } from '../profile/standard';
import type { StandardResumeProfile } from '../profile/standard';
import { EditorialResume, TimelineResume } from './index';

const templates = [
    { name: 'Timeline', Component: TimelineResume },
    { name: 'Editorial', Component: EditorialResume },
] as const;

const minimalProfile: StandardResumeProfile = {
    name: 'Minimal Person',
    phone: '',
    email: '',
};

const awardProfile: StandardResumeProfile = {
    ...ResumeJaneDoeSoftwareEngineer,
    awards: [
        {
            title: 'Engineering Excellence Award',
            issuer: 'Acme Corp',
            date: '2026',
        },
    ],
};

afterEach(() => cleanup());

describe.each(templates)('$name resume', ({ Component }) => {
    it('renders the supplied Jane Doe profile', () => {
        render(<Component profile={ResumeJaneDoeSoftwareEngineer} />);

        expect(screen.getByText('Jane Doe').textContent).toBe('Jane Doe');
        expect(
            screen
                .getAllByText('Senior Software Engineer')
                .map((element) => element.textContent),
        ).toEqual(['Senior Software Engineer', 'Senior Software Engineer']);
        expect(screen.getByText('Acme Corp').textContent).toBe('Acme Corp');
    });

    it('renders a minimal profile without crashing', () => {
        render(<Component profile={minimalProfile} />);

        expect(screen.getByText('Minimal Person').textContent).toBe('Minimal Person');
    });

    it('renders an award title from the profile', () => {
        render(<Component profile={awardProfile} />);

        expect(
            screen.getByText('Engineering Excellence Award').textContent,
        ).toBe('Engineering Excellence Award');
    });
});
