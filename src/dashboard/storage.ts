import {
    DEFAULT_RESUME_TEMPLATE_ID,
    getResumeTemplate
} from '../registry';
import {
    RESUME_SAMPLE_PROFILES,
    parseResumeProfileJson,
    stringifyResumeProfile
} from '../profile';
import type { ResumeProfileJson } from '../profile';

// Stable keys let returning users restore their last valid design and editable draft.
export const RESUME_DASHBOARD_TEMPLATE_STORAGE_KEY =
    'loadscript.resume.dashboard.template';
export const RESUME_DASHBOARD_PROFILE_STORAGE_KEY =
    'loadscript.resume.dashboard.profile';

export type ResumeDashboardState = {
    templateId: string;
    profileText: string;
    lastValidProfile: ResumeProfileJson;
};

// A fresh fallback prevents malformed or unavailable storage from blanking the preview.
export function createFallbackDashboardState(): ResumeDashboardState {
    const sample = RESUME_SAMPLE_PROFILES[0];

    return {
        templateId: DEFAULT_RESUME_TEMPLATE_ID,
        profileText: stringifyResumeProfile(sample.profile),
        lastValidProfile: sample.profile
    };
}

// Storage access can throw in privacy modes, so each operation has its own guard.
function readStorageValue(key: string): string | null {
    try {
        if (typeof window === 'undefined') {
            return null;
        }

        return window.localStorage.getItem(key);
    } catch {
        return null;
    }
}

// Invalid drafts remain editable in memory but never overwrite the last valid JSON.
export function writeStorageValue(key: string, value: string): void {
    try {
        if (typeof window !== 'undefined') {
            window.localStorage.setItem(key, value);
        }
    } catch {
        // The dashboard remains fully usable when persistence is unavailable.
    }
}

// Lazy state initialization hydrates both fields without a second render or effect flash.
export function readDashboardState(): ResumeDashboardState {
    const fallback = createFallbackDashboardState();
    const storedTemplateId = readStorageValue(
        RESUME_DASHBOARD_TEMPLATE_STORAGE_KEY
    );
    const storedProfileText = readStorageValue(
        RESUME_DASHBOARD_PROFILE_STORAGE_KEY
    );
    const storedTemplate =
        storedTemplateId === null
            ? undefined
            : getResumeTemplate(storedTemplateId);
    const parsedProfile =
        storedProfileText === null
            ? null
            : parseResumeProfileJson(storedProfileText);

    if (parsedProfile?.ok) {
        return {
            templateId: storedTemplate?.id ?? fallback.templateId,
            profileText: storedProfileText as string,
            lastValidProfile: parsedProfile.profile
        };
    }

    return {
        ...fallback,
        templateId: storedTemplate?.id ?? fallback.templateId
    };
}
