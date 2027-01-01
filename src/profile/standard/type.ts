import React from 'react';

export type ResumeExperience = {
    // The job title held during this experience, e.g. "Senior Software Engineer"
    title: string;
    // The name of the company or organization
    company: string;
    // Optional short description of the role
    description?: string;
    // Optional location of the role, e.g. "San Francisco, CA"
    location?: string;
    // The start date of the role, e.g. "Jan 2021"
    startDate: string;
    // The end date of the role, e.g. "Dec 2023". Omit if currently employed here
    endDate?: string;
    // Optional list of bullet points describing responsibilities or achievements
    bullets?: string[];
};

export type ResumeEducation = {
    // The degree or qualification obtained, e.g. "B.S. Computer Science"
    degree: string;
    // The name of the school, university, or institution
    institution: string;
    // Optional short description of the education entry
    description?: string;
    // Optional location of the institution, e.g. "Austin, TX"
    location?: string;
    // Optional graduation date, e.g. "May 2018"
    graduationDate?: string;
};

export type ResumeSkill = {
    // The skill label, e.g. "TypeScript" or a longer description
    label: string;
    // Optional numeric proficiency level: 1 = Beginner, 2 = Intermediate, 3 = Proficient, 4 = Advanced, 5 = Expert
    level?: number;
};

export type ResumeSocialLink = {
    // The platform name, e.g. "facebook", "twitter", "instagram"
    platform: string;
    // The URL or handle for the platform
    url: string;
};

export type ResumeReference = {
    // Full name of the reference
    name: string;
    // Their job title
    title?: string;
    // Company or organization they work at
    company?: string;
    // Contact email
    email?: string;
    // Contact phone number
    phone?: string;
    // If true, the section will display "References available upon request" instead of contact details
    available?: boolean;
};

export type ResumeLanguage = {
    // The language name, e.g. "English", "French", "Mandarin"
    language: string;
    // Optional numeric level: 1 = Basic, 2 = Intermediate, 3 = Fluent, 4 = Advanced, 5 = Native
    level?: number;
};

export type ResumeAward = {
    // The name or title of the award, e.g. "Employee of the Year"
    title: string;
    // The organization or body that issued the award, e.g. "Acme Corp"
    issuer?: string;
    // The date the award was received, e.g. "March 2022"
    date?: string;
    // Optional short description of what the award was for
    description?: string;
};

export type ResumeHobby = {
    // Icon node to display alongside the hobby
    icon: React.ReactNode;
    // Display label for the hobby
    label: string;
};

export type StandardResumeProfile = {
    // The name of the person
    name: string;
    // Job title / position
    position?: string;
    // Optional profile photo as a data string (e.g. base64 data URL)
    photo?: string;
    // Phone number
    phone: string;
    // Email
    email: string;
    // Optional website or LinkedIn
    website?: string;
    // Optional address or location
    address?: string;
    // A brief professional summary or "about me"
    summary?: string;
    // Social links (e.g. Facebook, Twitter, Instagram)
    socialLinks?: ResumeSocialLink[];
    // Hobbies list
    hobbies?: ResumeHobby[];
    // Work experience entries
    experience?: ResumeExperience[];
    // Education entries
    education?: ResumeEducation[];
    // Awards and recognitions relevant to the job
    awards?: ResumeAward[];
    // List of skills
    skills?: ResumeSkill[];
    // Languages spoken and proficiency
    languages?: ResumeLanguage[];
    // References
    references?: ResumeReference[];
};
