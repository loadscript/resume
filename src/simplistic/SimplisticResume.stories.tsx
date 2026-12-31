import { Meta } from '@storybook/react';
import { asTestStory, configureStoryControls } from '@presource/test';
import { simplicticResume } from '@loadscript/resume';
import { documentPrint } from '@reloaded/headless';
import React from 'react';

const SimplisticResume = simplicticResume();

const meta: Meta = {
    title: 'React/Pages/Resume/Simplistic',
    component: documentPrint({
        content: <SimplisticResume />
    })
};

export default meta;

configureStoryControls(meta, {
    // No controls needed
});

export const Simplistic = asTestStory(async () => {
    // Add tests later
});
