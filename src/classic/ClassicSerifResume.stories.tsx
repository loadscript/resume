import { Meta } from '@storybook/react';
import { asTestStory, configureStoryControls } from '@presource/test';
import { classicSerifResume } from '@loadscript/resume';
import { documentPrint } from '@reloaded/headless';
import React from 'react';

const ClassicSerifResume = classicSerifResume();

const meta: Meta = {
    title: 'React/Pages/Resume/Classic/ClassicSerif',
    component: documentPrint({
        content: <ClassicSerifResume />
    })
};

export default meta;

configureStoryControls(meta, {
    // No controls needed
});

export const ClassicSerif = asTestStory(async () => {
    // Add tests later
});
