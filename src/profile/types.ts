import type { StandardResumeProfile } from '@common/profile';

// JSON hobbies replace React icon nodes with keys understood by ./icons.
export type ResumeHobbyJson = {
    icon?: string;
    label: string;
};

// Reuse the complete standard model while making contact fields optional in JSON.
export type ResumeProfileJson = Omit<
    StandardResumeProfile,
    'phone' | 'email' | 'hobbies'
> & {
    phone?: string;
    email?: string;
    hobbies?: ResumeHobbyJson[];
};

// A selectable built-in profile; profile contains only JSON-serializable values.
export type ResumeProfileSample = {
    id: string;
    name: string;
    profile: ResumeProfileJson;
};
