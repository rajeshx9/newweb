import React from 'react';

const Button = ({ children, onClick, variant = 'primary', size = 'md', fullWidth = false, type = 'button' }) => {
    // Base styles for all buttons
    const baseStyles = "rounded-lg font-semibold tracking-wide transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900";

    // Styles for different variants
    const variantStyles = {
        primary: "bg-sky-500 text-white hover:bg-sky-600 focus:ring-sky-500",
        secondary: "bg-transparent border-2 border-sky-500 text-sky-400 hover:bg-sky-500 hover:text-white focus:ring-sky-500",
        danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
        rainbow: "text-white bg-gradient-to-r from-sky-500 to-gray-900 bg-[length:200%_auto] hover:bg-[right_center] focus:ring-sky-500 transition-all duration-500",
    };

    // Styles for different sizes
    const sizeStyles = {
        sm: 'px-4 py-1.5 text-sm',
        md: 'px-5 py-2',
        lg: 'px-8 py-3 text-lg',
    };

    // Combine all styles using template literals
    const combinedStyles = `
        ${baseStyles}
        ${sizeStyles[size] || sizeStyles.md}
        ${variantStyles[variant] || variantStyles.primary}
        ${fullWidth ? 'w-full' : ''}
    `;

    return (
        <button
            type={type}
            onClick={onClick}
            className={combinedStyles.trim()}
        >
            {children}
        </button>
    );
};

export default Button;
