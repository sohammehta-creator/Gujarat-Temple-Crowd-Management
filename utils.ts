import React from 'react';
import { SunIcon, CloudIcon, ZapIcon } from './components/icons';

/**
 * Maps an icon name string (from the database) to its actual React component.
 * @param {string} iconName - The name of the icon (e.g., 'SunIcon').
 * @returns {React.ComponentType} The corresponding icon component.
 */
export const getIcon = (iconName: string): React.ComponentType<{ className?: string }> => {
    switch (iconName) {
        case 'SunIcon':
            return SunIcon;
        case 'CloudIcon':
            return CloudIcon;
        case 'ZapIcon':
            return ZapIcon;
        default:
            return SunIcon; // Return a default icon as a fallback
    }
};
