import React from 'react'

// ============================================
// BUTTON COMPONENT - Uzence UI Design System
// ============================================

/**
 * Button Props Interface
 * Defines all the customizable properties for the Button component
 */
export interface ButtonProps {
    /** The content inside the button */
    children: React.ReactNode

    /** Visual style variant of the button */
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost'

    /** Size of the button */
    size?: 'sm' | 'md' | 'lg'

    /** Whether the button is disabled */
    disabled?: boolean

    /** Whether the button is in loading state */
    loading?: boolean

    /** Icon to display on the left side */
    leftIcon?: React.ReactNode

    /** Icon to display on the right side */
    rightIcon?: React.ReactNode

    /** Click handler function */
    onClick?: () => void

    /** Button type attribute */
    type?: 'button' | 'submit' | 'reset'

    /** Additional CSS classes */
    className?: string
}

/**
 * Button Component
 * 
 * A reusable button component with multiple variants, sizes, and states.
 * Built with accessibility in mind and fully customizable via Tailwind CSS.
 * 
 * @example
 * <Button variant="primary" size="md">Click Me</Button>
 * <Button variant="outline" loading>Loading...</Button>
 */
export const Button: React.FC<ButtonProps> = ({
    children,
    variant = 'primary',
    size = 'md',
    disabled = false,
    loading = false,
    leftIcon,
    rightIcon,
    onClick,
    type = 'button',
    className = '',
}) => {
    // ==========================================
    // VARIANT STYLES
    // Each variant has different colors for normal, hover, and focus states
    // ==========================================
    const variantStyles = {
        primary: `
      bg-blue-600 text-white
      hover:bg-blue-700
      focus:ring-blue-500
      disabled:bg-blue-300
    `,
        secondary: `
      bg-gray-600 text-white
      hover:bg-gray-700
      focus:ring-gray-500
      disabled:bg-gray-300
    `,
        outline: `
      bg-transparent text-blue-600 border-2 border-blue-600
      hover:bg-blue-50
      focus:ring-blue-500
      disabled:text-blue-300 disabled:border-blue-300
    `,
        ghost: `
      bg-transparent text-blue-600
      hover:bg-blue-50
      focus:ring-blue-500
      disabled:text-blue-300
    `,
    }

    // ==========================================
    // SIZE STYLES
    // Different padding and text sizes for each size option
    // ==========================================
    const sizeStyles = {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-4 py-2 text-base',
        lg: 'px-6 py-3 text-lg',
    }

    // ==========================================
    // BASE STYLES
    // Common styles applied to all buttons
    // ==========================================
    const baseStyles = `
    inline-flex items-center justify-center
    font-medium rounded-lg
    transition-all duration-200 ease-in-out
    focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:cursor-not-allowed
  `

    // Combine all styles together
    const buttonStyles = `
    ${baseStyles}
    ${variantStyles[variant]}
    ${sizeStyles[size]}
    ${className}
  `

    return (
        <button
            type={type}
            className={buttonStyles}
            onClick={onClick}
            disabled={disabled || loading}
            aria-busy={loading}
            aria-disabled={disabled || loading}
        >
            {/* Loading Spinner */}
            {loading && (
                <svg
                    className="animate-spin -ml-1 mr-2 h-4 w-4"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                >
                    <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                    />
                    <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                </svg>
            )}

            {/* Left Icon */}
            {leftIcon && !loading && (
                <span className="mr-2" aria-hidden="true">
                    {leftIcon}
                </span>
            )}

            {/* Button Text/Children */}
            {children}

            {/* Right Icon */}
            {rightIcon && (
                <span className="ml-2" aria-hidden="true">
                    {rightIcon}
                </span>
            )}
        </button>
    )
}

export default Button
