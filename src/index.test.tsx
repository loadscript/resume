import React from 'react';
import { render } from '@testing-library/react';
import { ResumeJaneDoeSoftwareEngineer } from '@common/profile';
import {
    CobaltEdgeResume,
    SimplisticResume,
    SimpleSilverResume,
    StandardResume,
    StreamResume
} from './index';

const templates = [
    { name: 'Standard', Component: StandardResume },
    { name: 'Simplistic', Component: SimplisticResume },
    { name: 'Simple Silver', Component: SimpleSilverResume },
    { name: 'Stream', Component: StreamResume },
    { name: 'Cobalt Edge', Component: CobaltEdgeResume }
] as const;

describe.each(templates)('$name resume', ({ Component }) => {
    it('renders the supplied profile', () => {
        const { container } = render(<Component profile={ResumeJaneDoeSoftwareEngineer} />);

        expect(container.textContent).toContain('Jane Doe');
        expect(container.textContent).toContain('Senior Software Engineer');
        expect(container.textContent).toContain('Acme Corp');
    });
});
