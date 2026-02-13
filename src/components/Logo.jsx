import React from 'react';
import WhiteLogo from './images/white logo.png';

/**
 * Logo Component
 * @param {string} variant - 'light' for light backgrounds (login page), 'dark' for dark backgrounds (sidebar)
 * @param {string} className - Additional CSS classes
 */
const Logo = ({ variant = 'dark', className = '', size }) => {
    // Use existing white logo image so the component always renders.
    const logoSrc = WhiteLogo;

    // Respect explicit Tailwind width classes in className. Otherwise map `size` prop.
    const hasSizeClass = className && /\bw-\d+\b/.test(className);
    const sizeMap = { sm: 'w-20', md: 'w-32', lg: 'w-48', xl: 'w-64' };
    const sizeClass = hasSizeClass ? '' : (size && sizeMap[size]) ? sizeMap[size] : (!className ? 'w-32' : '');

    return (
        <div className={`flex items-center justify-center ${sizeClass} ${className}`.trim()}>
            <img
                src={logoSrc}
                alt="MJ Trades Logo"
                className="w-full h-auto object-contain"
            />
        </div>
    );
};

export default Logo;
