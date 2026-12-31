import { useState } from 'react';
import type React from 'react';
import { Global } from '@emotion/react';
import {
    RESUME_SAMPLE_PROFILES,
    parseResumeProfileJson,
    stringifyResumeProfile,
    toStandardResumeProfile
} from '../profile';
import {
    RESUME_TEMPLATES,
    getResumeTemplate
} from '../registry';
import { ProfileEditor } from './ProfileEditor';
import { TemplateGallery } from './TemplateGallery';
import {
    RESUME_DASHBOARD_PROFILE_STORAGE_KEY,
    RESUME_DASHBOARD_TEMPLATE_STORAGE_KEY,
    readDashboardState,
    writeStorageValue
} from './storage';
import type { ResumeDashboardState } from './storage';
import {
    DashboardHeader,
    DashboardRoot,
    DashboardWorkspace,
    HeaderSelection,
    HeaderSubtitle,
    HeaderTitle,
    PrintButton,
    PreviewSheet,
    PreviewStage,
    dashboardGlobalStyles
} from './styles';

// The dashboard owns one state snapshot so invalid drafts never displace the last valid profile.
export const ResumeDashboard: React.FC = () => {
    const [state, setState] = useState<ResumeDashboardState>(readDashboardState);
    const [sampleId, setSampleId] = useState('');
    const [clipboardError, setClipboardError] = useState<string | null>(null);
    const validation = parseResumeProfileJson(state.profileText);
    const previewProfile = validation.ok
        ? validation.profile
        : state.lastValidProfile;
    const selectedTemplate =
        getResumeTemplate(state.templateId) ?? RESUME_TEMPLATES[0];
    const TemplateComponent = selectedTemplate.component;

    // Every editor entry point shares the same validation and persistence transaction.
    const updateProfileText = (text: string): void => {
        const result = parseResumeProfileJson(text);

        setState((current) => ({
            ...current,
            profileText: text,
            lastValidProfile: result.ok
                ? result.profile
                : current.lastValidProfile
        }));
        setClipboardError(null);

        if (result.ok) {
            writeStorageValue(RESUME_DASHBOARD_PROFILE_STORAGE_KEY, text);
        }
    };

    const selectTemplate = (id: string): void => {
        const template = getResumeTemplate(id);

        if (!template) {
            return;
        }

        setState((current) => ({ ...current, templateId: template.id }));
        writeStorageValue(RESUME_DASHBOARD_TEMPLATE_STORAGE_KEY, template.id);
    };

    const loadSample = (id: string): void => {
        setSampleId('');
        const sample = RESUME_SAMPLE_PROFILES.find(
            (candidate) => candidate.id === id
        );

        if (sample) {
            updateProfileText(stringifyResumeProfile(sample.profile));
        }
    };

    const formatProfile = (): void => {
        if (validation.ok) {
            updateProfileText(stringifyResumeProfile(validation.profile));
        }
    };

    // Clipboard denial is non-fatal; native Ctrl+V remains available in the textarea.
    const pasteFromClipboard = async (): Promise<void> => {
        setClipboardError(null);

        try {
            if (
                typeof navigator === 'undefined' ||
                !navigator.clipboard ||
                typeof navigator.clipboard.readText !== 'function'
            ) {
                setClipboardError(
                    'Clipboard is unavailable in this browser; use Ctrl+V in the editor instead.'
                );
                return;
            }

            const text = await navigator.clipboard.readText();
            updateProfileText(text);
        } catch {
            setClipboardError(
                'Could not read the clipboard; use Ctrl+V in the editor instead.'
            );
        }
    };

    const printResume = (): void => {
        if (
            typeof window !== 'undefined' &&
            typeof window.print === 'function'
        ) {
            window.print();
        }
    };

    return (
        <>
            <Global styles={dashboardGlobalStyles} />
            <DashboardRoot
                className="resume-dashboard"
                data-dashboard-root="resume-dashboard"
            >
                <DashboardHeader
                    className="resume-dashboard__header resume-dashboard__chrome"
                    data-dashboard-chrome="header"
                >
                    <div>
                        <HeaderTitle>Resume Studio</HeaderTitle>
                        <HeaderSubtitle>
                            Design, edit, and print your next resume.
                        </HeaderSubtitle>
                        <HeaderSelection>
                            {`Design: ${selectedTemplate.name}`}
                        </HeaderSelection>
                    </div>
                    <PrintButton type="button" onClick={printResume}>
                        Print / Save PDF
                    </PrintButton>
                </DashboardHeader>

                <DashboardWorkspace className="resume-dashboard__workspace">
                    <TemplateGallery
                        selectedId={selectedTemplate.id}
                        onSelect={selectTemplate}
                    />

                    <PreviewStage
                        aria-label="Resume preview stage"
                        className="resume-dashboard__stage"
                        data-dashboard-stage="preview"
                    >
                        <PreviewSheet
                            aria-label={`${selectedTemplate.name} resume preview`}
                            className="resume-dashboard__sheet"
                            data-dashboard-sheet={selectedTemplate.id}
                            data-testid="resume-preview"
                            data-template-id={selectedTemplate.id}
                        >
                            <TemplateComponent
                                profile={toStandardResumeProfile(previewProfile)}
                            />
                        </PreviewSheet>
                    </PreviewStage>

                    <ProfileEditor
                        profileText={state.profileText}
                        validation={validation}
                        sampleId={sampleId}
                        clipboardError={clipboardError}
                        onProfileTextChange={updateProfileText}
                        onSampleChange={loadSample}
                        onFormat={formatProfile}
                        onPaste={() => void pasteFromClipboard()}
                    />
                </DashboardWorkspace>
            </DashboardRoot>
        </>
    );
};
