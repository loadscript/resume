import type { ResumeHobby, StandardResumeProfile } from '@common/profile';
import { resolveHobbyIcon } from './icons';
import type { ResumeHobbyJson, ResumeProfileJson } from './types';

export type ProfileValidationIssue = { path: string; message: string };

export type ParseResumeProfileResult =
    | { ok: true; profile: ResumeProfileJson }
    | { ok: false; errors: ProfileValidationIssue[] };

type FieldRuleBase = { required?: boolean };
type StringRule = FieldRuleBase & {
    kind: 'string';
    nonEmpty?: boolean;
};
type BooleanRule = FieldRuleBase & { kind: 'boolean' };
type LevelRule = FieldRuleBase & { kind: 'level' };
type StringArrayRule = FieldRuleBase & { kind: 'stringArray' };
type ObjectArrayRule = FieldRuleBase & {
    kind: 'objectArray';
    itemRules: FieldRules;
};
type FieldRule =
    | StringRule
    | BooleanRule
    | LevelRule
    | StringArrayRule
    | ObjectArrayRule;
type FieldRules = Record<string, FieldRule>;

// Shared rules keep optional fields type-checked without requiring their presence.
const OPTIONAL_STRING_RULE: FieldRule = { kind: 'string' };
const REQUIRED_STRING_RULE: FieldRule = {
    kind: 'string',
    required: true,
    nonEmpty: true
};
const BOOLEAN_RULE: FieldRule = { kind: 'boolean' };
const LEVEL_RULE: FieldRule = { kind: 'level' };
const STRING_ARRAY_RULE: FieldRule = { kind: 'stringArray' };

const addIssue = (
    errors: ProfileValidationIssue[],
    path: string,
    message: string
): void => {
    errors.push({ path, message });
};

// JSON objects are records even when an own `constructor` key shadows the prototype property.
function isJsonObject(value: unknown): value is Record<string, unknown> {
    return (
        typeof value === 'object' && value !== null && !Array.isArray(value)
    );
}

// Recursively validate known fields; unrecognized keys are intentionally ignored.
function validateFields(
    errors: ProfileValidationIssue[],
    source: Record<string, unknown>,
    parentPath: string,
    rules: FieldRules
): void {
    for (const [key, rule] of Object.entries(rules)) {
        const path = parentPath === '' ? key : `${parentPath}.${key}`;

        if (!Object.prototype.hasOwnProperty.call(source, key)) {
            if (rule.required) {
                addIssue(errors, path, 'Required field is missing.');
            }
            continue;
        }

        const value = source[key];

        switch (rule.kind) {
            case 'string':
                if (typeof value !== 'string') {
                    addIssue(errors, path, 'Expected a string.');
                } else if (rule.nonEmpty && value.trim().length === 0) {
                    addIssue(errors, path, 'Must be a non-empty string.');
                }
                break;
            case 'boolean':
                if (typeof value !== 'boolean') {
                    addIssue(errors, path, 'Expected a boolean.');
                }
                break;
            case 'level':
                // JSON can overflow to Infinity, so finiteness is part of validation.
                if (typeof value !== 'number' || !Number.isFinite(value)) {
                    addIssue(errors, path, 'Expected a finite number.');
                }
                break;
            case 'stringArray':
                if (!Array.isArray(value)) {
                    addIssue(errors, path, 'Expected an array.');
                    break;
                }
                for (const [index, item] of value.entries()) {
                    if (typeof item !== 'string') {
                        addIssue(
                            errors,
                            `${path}[${index}]`,
                            'Expected a string.'
                        );
                    }
                }
                break;
            case 'objectArray':
                if (!Array.isArray(value)) {
                    addIssue(errors, path, 'Expected an array.');
                    break;
                }
                for (const [index, item] of value.entries()) {
                    const itemPath = `${path}[${index}]`;
                    if (!isJsonObject(item)) {
                        addIssue(errors, itemPath, 'Expected an object.');
                        continue;
                    }
                    validateFields(errors, item, itemPath, rule.itemRules);
                }
                break;
        }
    }
}

// Item schemas mirror common/profile/resume/type.ts field-for-field.
const socialLinkRules: FieldRules = {
    platform: REQUIRED_STRING_RULE,
    url: REQUIRED_STRING_RULE
};

const hobbyRules: FieldRules = {
    icon: OPTIONAL_STRING_RULE,
    label: REQUIRED_STRING_RULE
};

const experienceRules: FieldRules = {
    title: REQUIRED_STRING_RULE,
    company: REQUIRED_STRING_RULE,
    description: OPTIONAL_STRING_RULE,
    location: OPTIONAL_STRING_RULE,
    startDate: REQUIRED_STRING_RULE,
    endDate: OPTIONAL_STRING_RULE,
    bullets: STRING_ARRAY_RULE
};

const educationRules: FieldRules = {
    degree: REQUIRED_STRING_RULE,
    institution: REQUIRED_STRING_RULE,
    description: OPTIONAL_STRING_RULE,
    location: OPTIONAL_STRING_RULE,
    graduationDate: OPTIONAL_STRING_RULE
};

const skillRules: FieldRules = {
    label: REQUIRED_STRING_RULE,
    level: LEVEL_RULE
};

const languageRules: FieldRules = {
    language: REQUIRED_STRING_RULE,
    level: LEVEL_RULE
};

const awardRules: FieldRules = {
    title: REQUIRED_STRING_RULE,
    issuer: OPTIONAL_STRING_RULE,
    date: OPTIONAL_STRING_RULE,
    description: OPTIONAL_STRING_RULE
};

const referenceRules: FieldRules = {
    name: REQUIRED_STRING_RULE,
    title: OPTIONAL_STRING_RULE,
    company: OPTIONAL_STRING_RULE,
    email: OPTIONAL_STRING_RULE,
    phone: OPTIONAL_STRING_RULE,
    available: BOOLEAN_RULE
};

const resumeProfileRules: FieldRules = {
    name: REQUIRED_STRING_RULE,
    position: OPTIONAL_STRING_RULE,
    photo: OPTIONAL_STRING_RULE,
    phone: OPTIONAL_STRING_RULE,
    email: OPTIONAL_STRING_RULE,
    website: OPTIONAL_STRING_RULE,
    address: OPTIONAL_STRING_RULE,
    summary: OPTIONAL_STRING_RULE,
    socialLinks: { kind: 'objectArray', itemRules: socialLinkRules },
    hobbies: { kind: 'objectArray', itemRules: hobbyRules },
    experience: { kind: 'objectArray', itemRules: experienceRules },
    education: { kind: 'objectArray', itemRules: educationRules },
    awards: { kind: 'objectArray', itemRules: awardRules },
    skills: { kind: 'objectArray', itemRules: skillRules },
    languages: { kind: 'objectArray', itemRules: languageRules },
    references: { kind: 'objectArray', itemRules: referenceRules }
};

// Parse JSON and accumulate all validation issues with precise nested paths.
export function parseResumeProfileJson(
    source: string
): ParseResumeProfileResult {
    let value: unknown;

    try {
        value = JSON.parse(source) as unknown;
    } catch (error) {
        const reason = error instanceof Error ? error.message : String(error);
        return {
            ok: false,
            errors: [{ path: '$', message: `Invalid JSON: ${reason}` }]
        };
    }

    if (!isJsonObject(value)) {
        return {
            ok: false,
            errors: [{ path: '$', message: 'Expected a JSON object.' }]
        };
    }

    const errors: ProfileValidationIssue[] = [];
    validateFields(errors, value, '', resumeProfileRules);

    if (errors.length > 0) {
        return { ok: false, errors };
    }

    // Unknown keys remain harmless extra data; known fields have been validated.
    return { ok: true, profile: value as ResumeProfileJson };
}

// Pretty-print the editable dashboard representation with deterministic indentation.
export function stringifyResumeProfile(profile: ResumeProfileJson): string {
    return JSON.stringify(profile, null, 2);
}

const adaptHobbies = (hobbies: ResumeHobbyJson[]): ResumeHobby[] => {
    const adapted: ResumeHobby[] = [];
    for (const hobby of hobbies) {
        adapted.push({
            icon: resolveHobbyIcon(hobby.icon),
            label: hobby.label
        });
    }
    return adapted;
};

// Adapt JSON contact defaults and hobby keys without mutating the source profile.
export function toStandardResumeProfile(
    profile: ResumeProfileJson
): StandardResumeProfile {
    const { hobbies, phone, email, ...standardFields } = profile;
    const standardProfile: StandardResumeProfile = {
        ...standardFields,
        phone: phone ?? '',
        email: email ?? ''
    };

    if (hobbies !== undefined) {
        standardProfile.hobbies = adaptHobbies(hobbies);
    }

    return standardProfile;
}
