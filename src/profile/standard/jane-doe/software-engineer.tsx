// This is specific to this design. Usually generate a new random one
// Inline SVG hobby glyphs (currentColor stroke) from the workspace icon package
import { BookIcon, MusicIcon, GamepadIcon } from '@rightless/icons';
import React from 'react';
import { StandardResumeProfile } from '../type';

export const ResumeJaneDoeSoftwareEngineer: StandardResumeProfile = {
    name: 'Jane Doe',
    position: 'Senior Software Engineer',
    phone: '(555) 123-4567',
    email: 'jane.doe@example.com',
    website: 'linkedin.com/in/janedoe',
    summary:
        'Passionate software engineer with 7+ years of experience building scalable web applications. Looking to transition into a principal engineering or engineering leadership role where I can drive technical strategy, shape product architecture, and grow high-performing teams. Eager to work in a mission-driven environment that values innovation, collaboration, and continuous learning.',
    experience: [
        {
            title: 'Senior Software Engineer',
            company: 'Acme Corp',
            location: 'San Francisco, CA',
            startDate: 'Jan 2021',
            endDate: 'Present',
            bullets: [
                'Led development of a microservices architecture serving 2M+ users.',
                'Mentored a team of 4 junior engineers and conducted regular code reviews.',
                'Reduced API response times by 35% through caching and query optimization.',
                'Championed adoption of TypeScript across 8 internal repositories.'
            ]
        },
        {
            title: 'Software Engineer',
            company: 'Beta Solutions',
            location: 'Austin, TX',
            startDate: 'Jun 2018',
            endDate: 'Dec 2020',
            bullets: [
                'Built and maintained React-based front-end applications used by 500K+ customers.',
                'Collaborated with product and design teams to deliver features on schedule.',
                'Introduced automated end-to-end testing, reducing regression bugs by 40%.'
            ]
        },
        {
            title: 'Junior Software Engineer',
            company: 'Greenfield Labs',
            location: 'Remote',
            startDate: 'Aug 2016',
            endDate: 'May 2018',
            bullets: [
                'Developed REST APIs using Node.js and Express for internal tooling.',
                'Assisted in migrating a legacy jQuery codebase to React.',
                'Participated in weekly design sprints and agile ceremonies.'
            ]
        },
        {
            title: 'Software Development Intern',
            company: 'TechStart Inc.',
            location: 'Austin, TX',
            startDate: 'May 2015',
            endDate: 'Aug 2016',
            bullets: [
                'Built a dashboard for real-time monitoring of server metrics.',
                'Wrote unit tests achieving 80% code coverage on the core reporting module.'
            ]
        }
    ],
    education: [
        {
            degree: 'B.S. Computer Science',
            institution: 'University of Texas',
            location: 'Austin, TX',
            graduationDate: 'May 2018'
        }
    ],
    languages: [
        { language: 'English', level: 5 },
        { language: 'French', level: 2 },
        { language: 'Spanish', level: 1 }
    ],
    references: [
        {
            name: 'John Smith',
            title: 'Engineering Manager',
            company: 'Acme Corp',
            email: 'john.smith@acme.com',
            phone: '(555) 987-6543'
        },
        {
            name: 'Maria Garcia',
            title: 'CTO',
            company: 'Beta Solutions',
            email: 'maria.garcia@beta.com'
        }
    ],
    socialLinks: [
        { platform: 'linkedin', url: 'linkedin.com/in/janedoe' },
        { platform: 'twitter', url: 'twitter.com/janedoe' },
        { platform: 'instagram', url: 'instagram.com/janedoe' }
    ],
    hobbies: [
        { icon: <BookIcon size={16} />, label: 'Reading' },
        { icon: <MusicIcon size={16} />, label: 'Playing Guitar' },
        { icon: <GamepadIcon size={16} />, label: 'Gaming' }
    ],
    skills: [
        { label: 'TypeScript', level: 5 },
        { label: 'React', level: 5 },
        { label: 'Node.js', level: 2 },
        { label: 'GraphQL' },
        { label: 'PostgreSQL' },
        { label: 'Docker', level: 2 },
        { label: 'AWS' },
        { label: 'CI/CD' }
    ]
};
