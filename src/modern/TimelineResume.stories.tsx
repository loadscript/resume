import { Meta } from '@storybook/react';
import { asTestStory, configureStoryControls } from '@presource/test';
import { timelineResume } from '@loadscript/resume';
import { documentPrint } from '@reloaded/headless';
import React from 'react';

const TimelineResume = timelineResume();

// This is configuration
const meta: Meta = {
    title: 'React/Pages/Resume/Modern/Timeline',
    // Setting the component
    component: documentPrint({
        content: <TimelineResume />
    })
};

export default meta;

configureStoryControls(meta, {
    // No need
});

// Storybook
export const Timeline = asTestStory(async () => {
    // Add in test later
});
