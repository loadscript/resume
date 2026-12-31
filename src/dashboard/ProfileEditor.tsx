import type React from 'react';
import { RESUME_SAMPLE_PROFILES } from '../profile';
import type { ParseResumeProfileResult } from '../profile';
import {
    ActionButton,
    ClipboardError,
    EditorActions,
    EditorDescription,
    EditorHeading,
    EditorLabel,
    EditorPanel,
    EditorTextArea,
    SampleSelect,
    ValidationAlert,
    ValidationIssues,
    ValidationStatus
} from './styles';

export type ProfileEditorProps = {
    profileText: string;
    validation: ParseResumeProfileResult;
    sampleId: string;
    clipboardError: string | null;
    onProfileTextChange: (text: string) => void;
    onSampleChange: (id: string) => void;
    onFormat: () => void;
    onPaste: () => void;
};

// The editor keeps native paste intact while adding explicit validation and clipboard actions.
export const ProfileEditor: React.FC<ProfileEditorProps> = ({
    profileText,
    validation,
    sampleId,
    clipboardError,
    onProfileTextChange,
    onSampleChange,
    onFormat,
    onPaste
}) => (
    <EditorPanel
        aria-label="Profile JSON editor"
        className="resume-dashboard__editor resume-dashboard__chrome"
        data-dashboard-chrome="profile-editor"
    >
        <div>
            <EditorHeading>Profile JSON</EditorHeading>
            <EditorDescription>
                Paste or edit JSON directly. Valid changes appear in the preview immediately.
            </EditorDescription>
        </div>

        <div>
            <EditorLabel htmlFor="resume-profile-json">Profile JSON</EditorLabel>
            <EditorTextArea
                id="resume-profile-json"
                aria-label="Profile JSON"
                aria-describedby="resume-profile-validation"
                spellCheck={false}
                rows={18}
                value={profileText}
                onChange={(event) =>
                    onProfileTextChange(event.currentTarget.value)
                }
            />
        </div>

        {validation.ok ? (
            <ValidationStatus
                id="resume-profile-validation"
                role="status"
            >
                Valid profile JSON
            </ValidationStatus>
        ) : (
            <ValidationAlert
                id="resume-profile-validation"
                role="alert"
            >
                <strong>Invalid JSON</strong>
                <ValidationIssues>
                    {validation.errors.slice(0, 5).map((issue, index) => (
                        <li key={`${issue.path}-${index}`}>
                            {`${issue.path}: ${issue.message}`}
                        </li>
                    ))}
                </ValidationIssues>
                {validation.errors.length > 5 && (
                    <div>{`Showing 5 of ${validation.errors.length} issues.`}</div>
                )}
            </ValidationAlert>
        )}

        {clipboardError !== null && (
            <ClipboardError role="alert">{clipboardError}</ClipboardError>
        )}

        <EditorActions>
            <ActionButton
                type="button"
                emphasis={false}
                onClick={onPaste}
            >
                Paste from clipboard
            </ActionButton>
            <ActionButton
                type="button"
                emphasis
                disabled={!validation.ok}
                onClick={onFormat}
            >
                Format JSON
            </ActionButton>
        </EditorActions>

        <div>
            <EditorLabel htmlFor="resume-sample-profile">
                Load sample profile
            </EditorLabel>
            <SampleSelect
                id="resume-sample-profile"
                aria-label="Load sample profile"
                value={sampleId}
                onChange={(event) => onSampleChange(event.currentTarget.value)}
            >
                <option value="">Choose a sample…</option>
                {RESUME_SAMPLE_PROFILES.map((sample) => (
                    <option key={sample.id} value={sample.id}>
                        {sample.name}
                    </option>
                ))}
            </SampleSelect>
        </div>

        <EditorDescription>
            Tip: use Ctrl+V in the JSON editor for native paste, or load a built-in sample above.
        </EditorDescription>
    </EditorPanel>
);
