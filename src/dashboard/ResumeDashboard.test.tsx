import React from 'react';
import {
    cleanup,
    fireEvent,
    render,
    screen,
    waitFor,
    within
} from '@testing-library/react';
import {
    RESUME_SAMPLE_PROFILES,
    stringifyResumeProfile
} from '../profile';
import { RESUME_TEMPLATES } from '../registry';
import { ResumeDashboard } from './ResumeDashboard';
import {
    RESUME_DASHBOARD_PROFILE_STORAGE_KEY,
    RESUME_DASHBOARD_TEMPLATE_STORAGE_KEY
} from './storage';

const janeSample = RESUME_SAMPLE_PROFILES[0];
const tinaSample = RESUME_SAMPLE_PROFILES[1];
let originalClipboardDescriptor: PropertyDescriptor | undefined;
let originalPrintDescriptor: PropertyDescriptor | undefined;

function preview(): HTMLElement {
    return screen.getByTestId('resume-preview');
}

function profileEditor(): HTMLTextAreaElement {
    return screen.getByLabelText('Profile JSON') as HTMLTextAreaElement;
}

function templateButton(name: string): HTMLButtonElement {
    const gallery = screen.getByRole('complementary', {
        name: 'Resume templates'
    });

    return within(gallery).getByRole('button', {
        name: new RegExp(`^${name}`)
    }) as HTMLButtonElement;
}

function defineClipboard(value: unknown): void {
    Object.defineProperty(navigator, 'clipboard', {
        configurable: true,
        value
    });
}

function restoreProperty(
    target: object,
    key: PropertyKey,
    descriptor: PropertyDescriptor | undefined
): void {
    if (descriptor) {
        Object.defineProperty(target, key, descriptor);
    } else {
        Reflect.deleteProperty(target, key);
    }
}

beforeEach(() => {
    window.localStorage.clear();
    originalClipboardDescriptor = Object.getOwnPropertyDescriptor(
        navigator,
        'clipboard'
    );
    originalPrintDescriptor = Object.getOwnPropertyDescriptor(window, 'print');
});

afterEach(() => {
    cleanup();
    restoreProperty(navigator, 'clipboard', originalClipboardDescriptor);
    restoreProperty(window, 'print', originalPrintDescriptor);
    vi.restoreAllMocks();
});

describe('ResumeDashboard', () => {
    it('renders the standard Jane Doe preview and all nine template buttons', () => {
        render(<ResumeDashboard />);

        expect(preview().getAttribute('data-template-id')).toBe('standard');
        expect(preview().textContent).toContain('Jane Doe');
        expect(preview().textContent).toContain('Senior Software Engineer');
        expect(preview().textContent).toContain('Acme Corp');
        expect(profileEditor().value).toBe(
            stringifyResumeProfile(janeSample.profile)
        );
        expect(screen.getByRole('status').textContent).toBe(
            'Valid profile JSON'
        );

        const gallery = screen.getByRole('complementary', {
            name: 'Resume templates'
        });
        const cards = Array.from(
            gallery.querySelectorAll<HTMLButtonElement>('button[data-template-card]')
        );

        expect(cards).toHaveLength(9);
        expect(cards.map((card) => card.dataset.templateCard)).toEqual(
            RESUME_TEMPLATES.map((template) => template.id)
        );
        expect(cards.map((card) => card.getAttribute('aria-pressed'))).toEqual(
            RESUME_TEMPLATES.map((template) =>
                String(template.id === 'standard')
            )
        );
    });

    it('selects Timeline, updates the preview, and persists the template', () => {
        render(<ResumeDashboard />);

        fireEvent.click(templateButton('Timeline'));

        expect(preview().getAttribute('data-template-id')).toBe('timeline');
        expect(templateButton('Timeline').getAttribute('aria-pressed')).toBe('true');
        expect(templateButton('Standard').getAttribute('aria-pressed')).toBe('false');
        expect(preview().textContent).toContain('Jane Doe');
        expect(
            window.localStorage.getItem(RESUME_DASHBOARD_TEMPLATE_STORAGE_KEY)
        ).toBe('timeline');
        expect(screen.getByText('Design: Timeline')).toBeTruthy();
    });

    it('keeps the last valid preview and storage across invalid and valid edits', () => {
        render(<ResumeDashboard />);
        const adaProfile = {
            ...janeSample.profile,
            name: 'Ada Lovelace',
            position: 'Principal Engineer'
        };
        const adaText = JSON.stringify(adaProfile);

        fireEvent.change(profileEditor(), { target: { value: adaText } });

        expect(preview().textContent).toContain('Ada Lovelace');
        expect(preview().textContent).toContain('Principal Engineer');
        expect(screen.getByRole('status').textContent).toBe(
            'Valid profile JSON'
        );
        expect(
            window.localStorage.getItem(RESUME_DASHBOARD_PROFILE_STORAGE_KEY)
        ).toBe(adaText);

        fireEvent.change(profileEditor(), { target: { value: '{"name":' } });

        const alert = screen.getByRole('alert');
        expect(alert.textContent).toContain('Invalid JSON');
        expect(alert.textContent).toContain('$');
        expect(preview().textContent).toContain('Ada Lovelace');
        expect(preview().textContent).not.toContain('Jane Doe');
        expect(
            window.localStorage.getItem(RESUME_DASHBOARD_PROFILE_STORAGE_KEY)
        ).toBe(adaText);

        const graceProfile = { ...janeSample.profile, name: 'Grace Hopper' };
        const graceText = JSON.stringify(graceProfile);
        fireEvent.change(profileEditor(), { target: { value: graceText } });

        expect(preview().textContent).toContain('Grace Hopper');
        expect(screen.queryByRole('alert')).toBeNull();
        expect(screen.getByRole('status').textContent).toBe(
            'Valid profile JSON'
        );
        expect(
            window.localStorage.getItem(RESUME_DASHBOARD_PROFILE_STORAGE_KEY)
        ).toBe(graceText);
    });

    it('loads the Tina sample into both the editor and preview', () => {
        render(<ResumeDashboard />);
        const sampleSelect = screen.getByLabelText(
            'Load sample profile'
        ) as HTMLSelectElement;
        const expectedText = stringifyResumeProfile(tinaSample.profile);

        fireEvent.change(sampleSelect, { target: { value: 'tina' } });

        expect(profileEditor().value).toBe(expectedText);
        expect(preview().textContent).toContain('Thi Thu Thao Phan');
        expect(preview().textContent).toContain('Customer Support and Assistant');
        expect(sampleSelect.value).toBe('');
        expect(
            window.localStorage.getItem(RESUME_DASHBOARD_PROFILE_STORAGE_KEY)
        ).toBe(expectedText);
    });

    it('pastes clipboard JSON and updates the preview', async () => {
        const pastedProfile = { ...janeSample.profile, name: 'Pasted Candidate' };
        const pastedText = stringifyResumeProfile(pastedProfile);
        const readText = vi.fn().mockResolvedValue(pastedText);
        defineClipboard({ readText });
        render(<ResumeDashboard />);

        fireEvent.click(
            screen.getByRole('button', { name: 'Paste from clipboard' })
        );

        await waitFor(() =>
            expect(preview().textContent).toContain('Pasted Candidate')
        );
        expect(readText).toHaveBeenCalledTimes(1);
        expect(profileEditor().value).toBe(pastedText);
        expect(
            window.localStorage.getItem(RESUME_DASHBOARD_PROFILE_STORAGE_KEY)
        ).toBe(pastedText);
    });

    it('shows a non-fatal error when clipboard reading is rejected', async () => {
        defineClipboard({
            readText: vi.fn().mockRejectedValue(new Error('Permission denied'))
        });
        render(<ResumeDashboard />);

        fireEvent.click(
            screen.getByRole('button', { name: 'Paste from clipboard' })
        );

        expect(
            await screen.findByText(
                'Could not read the clipboard; use Ctrl+V in the editor instead.'
            )
        ).toBeTruthy();
        expect(preview().textContent).toContain('Jane Doe');
    });

    it('shows a non-fatal error when the clipboard API is missing', async () => {
        defineClipboard(undefined);
        render(<ResumeDashboard />);

        fireEvent.click(
            screen.getByRole('button', { name: 'Paste from clipboard' })
        );

        expect(
            await screen.findByText(
                'Clipboard is unavailable in this browser; use Ctrl+V in the editor instead.'
            )
        ).toBeTruthy();
        expect(preview().textContent).toContain('Jane Doe');
    });

    it('pretty-prints compact valid JSON with the format action', () => {
        const formattedProfile = { ...janeSample.profile, name: 'Format Candidate' };
        const compactText = JSON.stringify(formattedProfile);
        const expectedText = stringifyResumeProfile(formattedProfile);
        render(<ResumeDashboard />);
        fireEvent.change(profileEditor(), { target: { value: compactText } });

        fireEvent.click(screen.getByRole('button', { name: 'Format JSON' }));

        expect(profileEditor().value).toBe(expectedText);
        expect(profileEditor().value).toContain('\n');
        expect(
            window.localStorage.getItem(RESUME_DASHBOARD_PROFILE_STORAGE_KEY)
        ).toBe(expectedText);
    });

    it('invokes the guarded browser print action', () => {
        const printMock = vi.fn();
        Object.defineProperty(window, 'print', {
            configurable: true,
            value: printMock
        });
        render(<ResumeDashboard />);

        fireEvent.click(screen.getByRole('button', { name: 'Print / Save PDF' }));

        expect(printMock).toHaveBeenCalledTimes(1);
    });

    it('restores the selected template and valid profile after remounting', () => {
        const persistedProfile = {
            ...janeSample.profile,
            name: 'Persisted Candidate'
        };
        const persistedText = JSON.stringify(persistedProfile);
        const firstRender = render(<ResumeDashboard />);
        fireEvent.click(templateButton('Timeline'));
        fireEvent.change(profileEditor(), {
            target: { value: persistedText }
        });
        firstRender.unmount();

        render(<ResumeDashboard />);

        expect(preview().getAttribute('data-template-id')).toBe('timeline');
        expect(preview().textContent).toContain('Persisted Candidate');
        expect(profileEditor().value).toBe(persistedText);
        expect(templateButton('Timeline').getAttribute('aria-pressed')).toBe('true');
    });

    it('falls back safely for unknown stored ids and invalid stored JSON', () => {
        window.localStorage.setItem(
            RESUME_DASHBOARD_TEMPLATE_STORAGE_KEY,
            'removed-design'
        );
        window.localStorage.setItem(
            RESUME_DASHBOARD_PROFILE_STORAGE_KEY,
            '{invalid'
        );

        render(<ResumeDashboard />);

        expect(preview().getAttribute('data-template-id')).toBe('standard');
        expect(preview().textContent).toContain('Jane Doe');
        expect(profileEditor().value).toBe(
            stringifyResumeProfile(janeSample.profile)
        );
    });
});
