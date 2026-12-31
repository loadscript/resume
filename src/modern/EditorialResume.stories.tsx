import { Meta } from '@storybook/react';
import { asTestStory, configureStoryControls } from '@presource/test';
import { editorialResume } from '@loadscript/resume';
import { documentPrint } from '@reloaded/headless';
import React from 'react';

const EditorialResume = editorialResume();

// This is configuration
const meta: Meta = {
    title: 'React/Pages/Resume/Modern/Editorial',
    // Setting the component
    component: documentPrint({
        content: <EditorialResume />
    })
};

export default meta;

configureStoryControls(meta, {
    // No need
});

// Storybook
export const Editorial = asTestStory(async () => {
    // Add in test later
});
