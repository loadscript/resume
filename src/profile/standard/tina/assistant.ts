import { StandardResumeProfile } from '../type';

export const ResumeTinaRetails: StandardResumeProfile = {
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
};
