import type { ResumeProfileSample } from './types';

// Built-in JSON profiles transcribed from common/profile/resume samples.
// Hobby icons are registry keys rather than React elements, so every entry is
// safe to stringify, paste into the editor, and persist as JSON.
export const RESUME_SAMPLE_PROFILES: ResumeProfileSample[] = [
    {
        id: 'jane-doe',
        name: 'Jane Doe',
        profile: {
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
                { platform: 'linkedin', url: 'https://linkedin.com/in/janedoe' },
                { platform: 'twitter', url: 'https://twitter.com/janedoe' },
                { platform: 'instagram', url: 'https://instagram.com/janedoe' }
            ],
            hobbies: [
                { icon: 'book', label: 'Reading' },
                { icon: 'music', label: 'Playing Guitar' },
                { icon: 'gamepad', label: 'Gaming' }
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
        }
    },
    {
        id: 'tina',
        name: 'Tina',
        profile: {
            name: 'Thi Thu Thao Phan',
            position: 'Storeperson and customer support',
            phone: '0481 351 718',
            email: 'tinathaophan@gmail.com',
            summary:
                "I'm a dependable and people-oriented worker with a solid background in customer service and stock operations. I enjoy staying busy, keeping things organized, and making sure customers walk away with a good experience. I'm bilingual in Vietnamese and English, which comes in handy in diverse workplaces. I'm always keen to learn, adapt quickly to new environments, and take my responsibilities seriously.",
            experience: [
                {
                    title: 'Customer Support and Assistant',
                    company: 'Hampshire Dental Surgery',
                    startDate: 'Jan 2021',
                    endDate: 'Apr 2026',
                    bullets: [
                        'Delivered responsive customer support and front-desk service, including appointment coordination, general inquiries, and tailored assistance for Vietnamese-speaking customers.',
                        'Managed stock levels by receiving, organizing, and replenishing inventory, while supporting stocktakes to maintain accuracy and minimize discrepancies.',
                        'Coordinated tasks across customer service and back-of-house functions to keep daily operations running smoothly.',
                        'Upheld cleanliness, organization, and workplace standards to support a safe and efficient environment.'
                    ]
                },
                {
                    title: 'Stockperson',
                    company: 'VNVC - Vacxin Vietnam',
                    startDate: 'Jun 2016',
                    endDate: 'Dec 2020',
                    bullets: [
                        'Managed medical inventory including vaccines and medications using digital systems, performing regular stock counts, reconciliations, and audits to maintain accuracy.',
                        'Handled temperature-controlled stock with strict cold chain adherence, monitoring storage conditions, tracking expiry dates, and ensuring safe handling of regulated items.',
                        'Picked, packed, restocked, and distributed inventory efficiently to support daily operations and high-demand periods.',
                        'Maintained clean, well-organized storage with clear labeling systems and supported team workflows during busy periods.'
                    ]
                }
            ],
            skills: [
                { label: 'Inventory & Stock Management' },
                { label: 'Customer Service & Communication' },
                { label: 'Workplace Organisation' },
                { label: 'Attention to Detail' },
                { label: 'Team Collaboration' },
                { label: 'Stock Replenishment' },
                { label: 'Data Entry & Record Keeping' },
                { label: 'Health & Safety Compliance' }
            ],
            languages: [
                { language: 'Vietnamese', level: 5 },
                { language: 'English', level: 2 }
            ]
        }
    }
];
