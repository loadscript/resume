import React from 'react';
import { createRoot } from 'react-dom/client';
import { ResumeJaneDoeSoftwareEngineer } from '@common/profile';
import { StandardResume } from './index';

createRoot(document.getElementById('root') as HTMLElement).render(
    <React.StrictMode>
        <StandardResume profile={ResumeJaneDoeSoftwareEngineer} />
    </React.StrictMode>
);
