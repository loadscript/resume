import React from 'react';
import { createRoot } from 'react-dom/client';
import { ResumeDashboard } from './dashboard';

createRoot(document.getElementById('root') as HTMLElement).render(
    <React.StrictMode>
        <ResumeDashboard />
    </React.StrictMode>
);
